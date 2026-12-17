/**
 * 에디터 H 스토어 — 주문 접수 · 문의 접수 · 비회원 조회
 * --------------------------------------------------------------
 * · doPost  : 사이트에서 보낸 JSON을 받아
 *              - type: 'inquiry' → `문의내역` 탭에 한 줄 추가
 *              - 그 외(주문)     → `판매내역` 탭에 한 줄 추가
 * · doGet   : 이름 + 확인 정보(이메일·연락처·주문일/입금예정일·주문번호/문의번호)로
 *              본인의 주문 내역과 문의·답변을 돌려줍니다.
 *              주소·연락처 같은 민감 정보는 응답에 넣지 않습니다.
 *
 * 설치 방법은 저장소의 README.md "Apps Script 연결" 부분을 보세요.
 */

/* ===== 설정 ===== */
var SHEET_ID = '1ChJ5RmJT-QskmwfUseEF-6MJxuJdUOChishqufoKcS0'; // 인디 잡지 주문 관리
var ORDER_SHEET = '판매내역';
var INQUIRY_SHEET = '문의내역';

/* 판매내역 (20열)
 * 주문 상태 흐름: 접수 → 입금확인 → 포장준비 → 발송완료
 *   `입금확인` 열: 확인요청 → 확인
 *   `배송상태` 열: 접수 → 포장준비 → 발송완료
 *   `이메일알림` 열: 사이트에서 이메일 알림을 신청한 주문이면 Y, 아니면 N */
var ORDER_HEADERS = [
  '주문일시',
  '주문번호',
  '주문자명',
  '연락처',
  '입금자명',
  '주문상품',
  '총권수',
  '상품금액',
  '배송방식',
  '배송비',
  '총결제금액',
  '배송지/CU지점',
  '이메일',
  '입금일',
  '요청사항',
  '입금확인',
  '배송상태',
  '운송장번호',
  '묶음할인',
  '이메일알림'
];

var O = {
  orderedAt: 0,
  orderNo: 1,
  name: 2,
  phone: 3,
  depositor: 4,
  items: 5,
  qty: 6,
  subtotal: 7,
  shippingMethod: 8,
  shippingFee: 9,
  total: 10,
  dropoff: 11,
  email: 12,
  depositDate: 13,
  memo: 14,
  depositStatus: 15,
  shippingStatus: 16,
  tracking: 17,
  discount: 18,
  emailNotify: 19
};

/* 문의내역 (9열) */
var INQUIRY_HEADERS = [
  '접수일시',
  '문의번호',
  '이름',
  '연락처(이메일/전화)',
  '주문번호(선택)',
  '문의내용',
  '답변상태',
  '답변내용',
  '답변일시'
];

var Q = {
  createdAt: 0,
  inquiryNo: 1,
  name: 2,
  contact: 3,
  relatedOrderNo: 4,
  message: 5,
  answerStatus: 6,
  answer: 7,
  answeredAt: 8
};

/* ===== 접수 (사이트 → 시트) ===== */
function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return json_({ ok: false, error: 'empty_request' });
    }
    if (e.postData.contents.length > 100000) {
      return json_({ ok: false, error: 'too_large' });
    }

    var data = JSON.parse(e.postData.contents);
    if (!data || typeof data !== 'object') {
      return json_({ ok: false, error: 'bad_request' });
    }

    /* 문의 · 조회 · 관리자 요청은 type 으로 구분합니다. 주문은 지금처럼 type 없이 옵니다. */
    if (data.type === 'inquiry') return appendInquiry_(data);
    if (data.type === 'lookup') return lookup_(data);
    if (data.type === 'admin') return adminOrders_(data);
    if (data.type && data.type !== 'order') return json_({ ok: false, error: 'unknown_type' });

    return appendOrder_(data);
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function appendOrder_(data) {
  var sheet = getSheet_(ORDER_SHEET);
  ensureHeader_(sheet, ORDER_HEADERS);

  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    if (data.orderNo && hasValue_(sheet, O.orderNo + 1, data.orderNo)) {
      return json_({ ok: true, duplicate: true, orderNo: data.orderNo });
    }

    var row = [];
    row[O.orderedAt] = cell_(data.orderedAt || formatNow_(), 40);
    row[O.orderNo] = cell_(data.orderNo, 40);
    row[O.name] = cell_(data.name, 60);
    row[O.phone] = cell_(data.phone, 30);
    row[O.depositor] = cell_(data.depositor || data.name, 60);
    row[O.items] = cell_(data.itemsText || itemsToText_(data.items), 300);
    row[O.qty] = Number(data.totalQty) || 0;
    row[O.subtotal] = Number(data.subtotal) || 0;
    row[O.shippingMethod] = cell_(data.shippingMethod, 30);
    row[O.shippingFee] = Number(data.shippingFee) || 0;
    row[O.total] = Number(data.total) || 0;
    row[O.dropoff] = cell_(data.dropoff, 300);
    row[O.email] = cell_(data.email, 120);
    row[O.depositDate] = cell_(data.depositDate, 20);
    row[O.memo] = cell_(data.memo, 1000);
    row[O.discount] = Number(data.discount) || 0;
    row[O.depositStatus] = '확인요청';
    row[O.shippingStatus] = '접수';
    row[O.tracking] = '';
    row[O.emailNotify] = data.emailNotify === 'Y' ? 'Y' : 'N';

    sheet.appendRow(row);
    return json_({ ok: true, orderNo: data.orderNo });
  } finally {
    lock.releaseLock();
  }
}

function appendInquiry_(data) {
  var sheet = getSheet_(INQUIRY_SHEET);
  ensureHeader_(sheet, INQUIRY_HEADERS);

  /* 도배·중복 방지 — 짧은 시간에 몰리거나, 같은 내용이 이미 3번 접수되면 받지 않습니다 */
  var guard = inquiryGuard_(data);
  if (!guard.ok) return json_({ ok: false, error: guard.error });

  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    if (data.inquiryNo && hasValue_(sheet, Q.inquiryNo + 1, data.inquiryNo)) {
      return json_({ ok: true, duplicate: true, inquiryNo: data.inquiryNo });
    }

    var row = [];
    row[Q.createdAt] = cell_(data.createdAt || formatNow_(), 40);
    row[Q.inquiryNo] = cell_(data.inquiryNo, 40);
    row[Q.name] = cell_(data.name, 60);
    row[Q.contact] = cell_(data.contact, 120);
    row[Q.relatedOrderNo] = cell_(data.relatedOrderNo, 40);
    row[Q.message] = cell_(data.message, 2000);
    row[Q.answerStatus] = '대기';
    row[Q.answer] = '';
    row[Q.answeredAt] = '';

    sheet.appendRow(row);
    return json_({ ok: true, inquiryNo: data.inquiryNo });
  } finally {
    lock.releaseLock();
  }
}

/* ===== 비회원 조회 (사이트 → 시트 읽기) =====
 * 예) {URL}?name=홍길동&email=a@b.com
 *     {URL}?name=홍길동&phone=01012345678
 *     {URL}?name=홍길동&code=EH-20261217-1234
 *     {URL}?name=홍길동&date=2026-12-17
 * 이름은 필수, 확인 정보는 하나 이상 필요합니다.
 * 사이트는 이제 POST(type: 'lookup') 로 물어봅니다 — 이름·연락처가 주소창에 남지 않게.
 * 위 GET 주소는 예전 링크와 직접 확인용으로 그대로 둡니다.
 * 조회 응답에는 주소·연락처를 넣지 않습니다. */
var API_VERSION = 3;

function doGet(e) {
  try {
    var p = (e && e.parameter) || {};

    /* 0) 기능 확인 — 개인정보 없이 서버 버전만 묻습니다 */
    if (String(p.cap || '') === '1') {
      return json_({ ok: true, api: API_VERSION, message: '에디터 H 스토어 접수기가 작동 중입니다.' });
    }

    /* 1) 비회원 조회 */
    return lookup_(p);
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

/* 조회 — GET 파라미터와 POST 본문(JSON)을 같은 모양으로 받습니다. */
function lookup_(p) {
  var name = normName_(p.name || '');
  var code = String(p.code || p.orderNo || p.inquiryNo || '').replace(/\s+/g, '').toLowerCase();
  var email = String(p.email || '').trim().toLowerCase();
  var phone = digits_(p.phone || '');
  var date = String(p.date || '').trim();

  var hasQuery = !!(name || code || email || phone || date);

  /* 파라미터가 없으면 배포 확인용 응답 */
  if (!hasQuery) {
    var ss0 = SpreadsheetApp.openById(SHEET_ID);
    var oh = ss0.getSheetByName(ORDER_SHEET);
    var qh = ss0.getSheetByName(INQUIRY_SHEET);
    return json_({
      ok: true,
      api: API_VERSION,
      message: '에디터 H 스토어 접수기가 작동 중입니다.',
      orders: oh ? Math.max(oh.getLastRow() - 1, 0) : 0,
      inquiries: qh ? Math.max(qh.getLastRow() - 1, 0) : 0
    });
  }

  if (!name) return json_({ ok: false, error: 'name_required' });
  if (!code && !email && !phone && !date) {
    return json_({ ok: false, error: 'identifier_required' });
  }
  if (!lookupAllowed_(name)) {
    return json_({ ok: false, error: 'too_many_requests' });
  }

  var orders = findOrders_(name, code, email, phone, date);
  var inquiries = findInquiries_(name, code, email, phone, date);

  orders.sort(function (a, b) { return String(b.orderedAt).localeCompare(String(a.orderedAt)); });
  inquiries.sort(function (a, b) { return String(b.createdAt).localeCompare(String(a.createdAt)); });

  return json_({
    ok: true,
    api: API_VERSION,
    count: orders.length + inquiries.length,
    orders: orders.slice(0, 100),
    inquiries: inquiries.slice(0, 100)
  });
}

/* ===== 관리자: 발송 라벨용 주문 목록 =====
 * POST { type: 'admin', key: ADMIN_KEY, only: 'unshipped' | 'all' }
 * POST { type: 'admin', key: ADMIN_KEY, orderNo: 'EH-20261218-0001' }  ← 한 건만
 * ADMIN_KEY 는 Apps Script 편집 → 프로젝트 설정 → 스크립트 속성에 넣습니다.
 * 키가 맞지 않으면 아무 것도 돌려주지 않습니다. */
function adminOrders_(data) {
  var key = String((data && data.key) || '').trim();
  var saved = '';
  try {
    saved = String(PropertiesService.getScriptProperties().getProperty('ADMIN_KEY') || '').trim();
  } catch (e) {
    saved = '';
  }
  if (!saved || key.length < 12 || !sameSecret_(key, saved)) {
    return json_({ ok: false, error: 'unauthorized' });
  }

  var sheet = getSheet_(ORDER_SHEET, true);
  if (!sheet || sheet.getLastRow() < 2) {
    return json_({ ok: true, api: API_VERSION, count: 0, orders: [] });
  }

  /* 주문번호를 하나 지정하면 그 주문만 — 입금·발송 상태와 상관없이 돌려줍니다.
     라벨 페이지에서 주문번호를 직접 넣어 한 건을 만들 때 씁니다. */
  var wanted = normOrderNo_(data && data.orderNo);
  if (wanted) {
    var found = [];
    var numbers = sheet.getRange(2, O.orderNo + 1, sheet.getLastRow() - 1, 1).getValues();
    for (var n = 0; n < numbers.length && found.length < 5; n++) {
      if (normOrderNo_(numbers[n][0]) !== wanted) continue;
      found.push(adminOrderJson_(sheet.getRange(n + 2, 1, 1, ORDER_HEADERS.length).getValues()[0]));
    }
    return json_({ ok: true, api: API_VERSION, count: found.length, orders: found });
  }

  var only = String((data && data.only) || 'unshipped');
  var firstRow = Math.max(2, sheet.getLastRow() - 499);
  var values = sheet.getRange(firstRow, 1, sheet.getLastRow() - firstRow + 1, ORDER_HEADERS.length).getValues();
  var out = [];

  for (var i = 0; i < values.length; i++) {
    var r = values[i];
    var deposit = String(r[O.depositStatus] || '');
    var shipStatus = String(r[O.shippingStatus] || '');
    var paid = deposit.indexOf('확인') !== -1 && deposit.indexOf('요청') === -1;

    if (only !== 'all') {
      if (!paid) continue;
      if (shipStatus.indexOf('발송완료') !== -1) continue;
    }

    out.push(adminOrderJson_(r));
  }

  out.sort(function (a, b) { return String(a.orderedAt).localeCompare(String(b.orderedAt)); });
  return json_({ ok: true, api: API_VERSION, count: out.length, orders: out });
}

/* 관리자 응답 한 줄 — 라벨을 그리는 데 필요한 값만 담습니다 */
function adminOrderJson_(r) {
  return {
    orderNo: String(r[O.orderNo] || ''),
    orderedAt: String(r[O.orderedAt] || ''),
    depositDate: formatDateCell_(r[O.depositDate]),
    name: String(r[O.name] || ''),
    phone: String(r[O.phone] || ''),
    email: String(r[O.email] || ''),
    itemsText: String(r[O.items] || ''),
    totalQty: Number(r[O.qty] || 0),
    total: Number(r[O.total] || 0),
    shippingMethod: String(r[O.shippingMethod] || ''),
    dropoff: String(r[O.dropoff] || ''),
    memo: String(r[O.memo] || ''),
    depositStatus: String(r[O.depositStatus] || ''),
    shippingStatus: String(r[O.shippingStatus] || ''),
    tracking: String(r[O.tracking] || '')
  };
}

/* 주문번호 비교 — 공백·대소문자 차이를 없앱니다 */
function normOrderNo_(value) {
  return String(value === undefined || value === null ? '' : value).replace(/\s+/g, '').toLowerCase();
}

function findOrders_(name, code, email, phone, date) {
  var sheet = getSheet_(ORDER_SHEET, true);
  if (!sheet || sheet.getLastRow() < 2) return [];
  var values = sheet.getRange(2, 1, sheet.getLastRow() - 1, ORDER_HEADERS.length).getValues();
  var out = [];

  for (var i = 0; i < values.length; i++) {
    var r = values[i];
    if (normName_(r[O.name]) !== name && normName_(r[O.depositor]) !== name) continue;

    var hit = false;
    if (!hit && code && String(r[O.orderNo] || '').replace(/\s+/g, '').toLowerCase() === code) hit = true;
    if (!hit && email && String(r[O.email] || '').trim().toLowerCase() === email) hit = true;
    if (!hit && phone && digits_(r[O.phone]) === phone) hit = true;
    if (!hit && date) {
      if (String(r[O.orderedAt] || '').slice(0, 10) === date) hit = true;
      if (formatDateCell_(r[O.depositDate]) === date) hit = true;
    }
    if (!hit) continue;

    out.push({
      orderNo: String(r[O.orderNo] || ''),
      orderedAt: String(r[O.orderedAt] || ''),
      depositDate: formatDateCell_(r[O.depositDate]),
      itemsText: String(r[O.items] || ''),
      totalQty: Number(r[O.qty] || 0),
      total: Number(r[O.total] || 0),
      shippingMethod: String(r[O.shippingMethod] || ''),
      depositStatus: String(r[O.depositStatus] || '미확인'),
      shippingStatus: String(r[O.shippingStatus] || '접수'),
      tracking: String(r[O.tracking] || '')
    });
  }
  return out;
}

function findInquiries_(name, code, email, phone, date) {
  var sheet = getSheet_(INQUIRY_SHEET, true);
  if (!sheet || sheet.getLastRow() < 2) return [];
  var values = sheet.getRange(2, 1, sheet.getLastRow() - 1, INQUIRY_HEADERS.length).getValues();
  var out = [];

  for (var i = 0; i < values.length; i++) {
    var r = values[i];
    if (normName_(r[Q.name]) !== name) continue;

    var contact = String(r[Q.contact] || '');
    var hit = false;
    if (!hit && code) {
      var inqNo = String(r[Q.inquiryNo] || '').replace(/\s+/g, '').toLowerCase();
      var relNo = String(r[Q.relatedOrderNo] || '').replace(/\s+/g, '').toLowerCase();
      if (inqNo === code || relNo === code) hit = true;
    }
    if (!hit && email && String(contact).trim().toLowerCase() === email) hit = true;
    if (!hit && phone && digits_(contact) === phone && digits_(contact).length >= 9) hit = true;
    if (!hit && date && String(r[Q.createdAt] || '').slice(0, 10) === date) hit = true;
    if (!hit) continue;

    var answer = String(r[Q.answer] || '');
    out.push({
      inquiryNo: String(r[Q.inquiryNo] || ''),
      createdAt: String(r[Q.createdAt] || ''),
      relatedOrderNo: String(r[Q.relatedOrderNo] || ''),
      message: String(r[Q.message] || ''),
      answerStatus: answer ? '완료' : String(r[Q.answerStatus] || '대기'),
      answer: answer,
      answeredAt: formatDateCell_(r[Q.answeredAt])
    });
  }
  return out;
}

/* ===== 도우미 ===== */
function getSheet_(name, createIfMissing) {
  var ss = SpreadsheetApp.openById(SHEET_ID);
  var sheet = ss.getSheetByName(name);
  if (!sheet && createIfMissing !== true) {
    sheet = ss.insertSheet(name);
  }
  return sheet;
}

function ensureHeader_(sheet, headers) {
  var firstRow = sheet.getRange(1, 1, 1, headers.length).getValues()[0];
  if (firstRow.join('') === '') {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
    return;
  }
  /* 이미 쓰던 시트에 열이 늘어난 경우(예: 묶음할인) 빈 머리글만 채웁니다 */
  for (var c = 0; c < headers.length; c++) {
    if (!String(firstRow[c] || '').trim()) sheet.getRange(1, c + 1).setValue(headers[c]);
  }
}

function hasValue_(sheet, column, value) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return false;
  var values = sheet.getRange(2, column, lastRow - 1, 1).getValues();
  var target = String(value).trim();
  for (var i = 0; i < values.length; i++) {
    if (String(values[i][0]).trim() === target) return true;
  }
  return false;
}

function itemsToText_(items) {
  if (!items || !items.length) return '';
  return items.map(function (it) {
    return cell_(it && it.name, 120) + ' ×' + (Number(it && it.qty) || 0);
  }).join(' / ');
}

/* 시트 셀에 넣을 문자열 정리
 *   · 보이지 않는 제어 문자를 지우고 앞뒤 공백을 없앱니다
 *   · 길이를 제한합니다
 *   · '=' '+' '-' '@' 로 시작하면 수식으로 해석될 수 있어 앞에 작은따옴표를 붙입니다 */
function cell_(value, max) {
  var s = String(value === undefined || value === null ? '' : value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
    .trim();
  if (max && s.length > max) s = s.slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

/* 문의 도배·중복 막기
 *   1) 같은 사람(이메일, 없으면 이름)이 10분에 3건을 넘기면 잠시 막습니다
 *   2) 같은 내용(공백·대소문자만 다른 같은 글)이 이미 3번 접수됐으면 받지 않습니다
 *   시트를 읽을 수 없으면 막지 않고 그대로 받습니다(문의를 놓치지 않도록). */
function inquiryGuard_(data) {
  var message = normText_(data && data.message).slice(0, 1000);
  var email = String((data && data.email) || '').trim().toLowerCase();
  var name = normName_(data && data.name);

  try {
    var cache = CacheService.getScriptCache();
    var who = digestHex_((email || name || 'unknown') + '|inq').slice(0, 24);
    var key = 'inq_' + who;
    var recent = Number(cache.get(key) || 0);
    if (recent >= 3) return { ok: false, error: 'too_many_requests' };
    cache.put(key, String(recent + 1), 600);
  } catch (err) {
    /* 캐시를 못 쓰면 이 검사만 건너뜁니다 */
  }

  if (!message) return { ok: true };

  try {
    var sheet = getSheet_(INQUIRY_SHEET, true);
    if (!sheet || sheet.getLastRow() < 2) return { ok: true };
    var first = Math.max(2, sheet.getLastRow() - 199);
    var values = sheet.getRange(first, 1, sheet.getLastRow() - first + 1, INQUIRY_HEADERS.length).getValues();
    var same = 0;
    for (var i = 0; i < values.length; i++) {
      if (normText_(values[i][Q.message]).slice(0, 1000) !== message) continue;
      var rowContact = String(values[i][Q.contact] || '').trim().toLowerCase();
      if (email && rowContact && rowContact !== email) continue;
      if (!email && !rowContact && normName_(values[i][Q.name]) !== name) continue;
      same++;
      if (same >= 3) return { ok: false, error: 'duplicate_inquiry' };
    }
  } catch (err) {
    return { ok: true };
  }

  return { ok: true };
}

/* 줄바꿈·중복 공백·대소문자를 맞춘 비교용 문자열 */
function normText_(value) {
  return String(value === undefined || value === null ? '' : value)
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function digestHex_(value) {
  var bytes = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256, String(value), Utilities.Charset.UTF_8
  );
  var out = '';
  for (var i = 0; i < bytes.length; i++) {
    var b = bytes[i] & 0xff;
    out += (b < 16 ? '0' : '') + b.toString(16);
  }
  return out;
}

/* 비밀 값 비교 — 길이가 같아도 끝까지 비교해 시간 차이를 없앱니다 */
function sameSecret_(given, saved) {
  return digestHex_(given) === digestHex_(saved);
}

/* 같은 이름으로 짧은 시간에 너무 많이 물어보면 잠시 막습니다 (대입 공격 완화) */
function lookupAllowed_(name) {
  try {
    var cache = CacheService.getScriptCache();
    var perName = 'lk_' + digestHex_(name).slice(0, 24);
    var byName = Number(cache.get(perName) || 0);
    if (byName >= 20) return false;
    var all = Number(cache.get('lk_all') || 0);
    if (all >= 400) return false;
    cache.put(perName, String(byName + 1), 600);
    cache.put('lk_all', String(all + 1), 600);
    return true;
  } catch (err) {
    return true;
  }
}

/* 이름 비교: 공백 제거 + 소문자 */
function normName_(value) {
  return String(value || '').replace(/\s+/g, '').toLowerCase();
}

function digits_(value) {
  return String(value || '').replace(/[^0-9]/g, '');
}

/* 시트의 날짜 셀이 Date로 들어와도 YYYY-MM-DD로 맞춰 줌 */
function formatDateCell_(value) {
  if (!value) return '';
  if (Object.prototype.toString.call(value) === '[object Date]') {
    return Utilities.formatDate(value, 'Asia/Seoul', 'yyyy-MM-dd');
  }
  return String(value).trim();
}

function formatNow_() {
  return Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyy-MM-dd HH:mm');
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
