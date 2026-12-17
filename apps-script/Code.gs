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

    var data = JSON.parse(e.postData.contents);
    return data.type === 'inquiry' ? appendInquiry_(data) : appendOrder_(data);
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
    row[O.orderedAt] = data.orderedAt || formatNow_();
    row[O.orderNo] = data.orderNo || '';
    row[O.name] = data.name || '';
    row[O.phone] = data.phone || '';
    row[O.depositor] = data.depositor || data.name || '';
    row[O.items] = data.itemsText || itemsToText_(data.items);
    row[O.qty] = data.totalQty || 0;
    row[O.subtotal] = data.subtotal || 0;
    row[O.shippingMethod] = data.shippingMethod || '';
    row[O.shippingFee] = data.shippingFee || 0;
    row[O.total] = data.total || 0;
    row[O.dropoff] = data.dropoff || '';
    row[O.email] = data.email || '';
    row[O.depositDate] = data.depositDate || '';
    row[O.memo] = data.memo || '';
    row[O.discount] = data.discount || 0;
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

  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    if (data.inquiryNo && hasValue_(sheet, Q.inquiryNo + 1, data.inquiryNo)) {
      return json_({ ok: true, duplicate: true, inquiryNo: data.inquiryNo });
    }

    var row = [];
    row[Q.createdAt] = data.createdAt || formatNow_();
    row[Q.inquiryNo] = data.inquiryNo || '';
    row[Q.name] = data.name || '';
    row[Q.contact] = data.contact || '';
    row[Q.relatedOrderNo] = data.relatedOrderNo || '';
    row[Q.message] = data.message || '';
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
 * 이름은 필수, 확인 정보는 하나 이상 필요합니다. */
function doGet(e) {
  try {
    var p = (e && e.parameter) || {};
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
        message: '에디터 H 스토어 접수기가 작동 중입니다.',
        orders: oh ? Math.max(oh.getLastRow() - 1, 0) : 0,
        inquiries: qh ? Math.max(qh.getLastRow() - 1, 0) : 0
      });
    }

    if (!name) return json_({ ok: false, error: 'name_required' });
    if (!code && !email && !phone && !date) {
      return json_({ ok: false, error: 'identifier_required' });
    }

    var orders = findOrders_(name, code, email, phone, date);
    var inquiries = findInquiries_(name, code, email, phone, date);

    orders.sort(function (a, b) { return String(b.orderedAt).localeCompare(String(a.orderedAt)); });
    inquiries.sort(function (a, b) { return String(b.createdAt).localeCompare(String(a.createdAt)); });

    return json_({
      ok: true,
      count: orders.length + inquiries.length,
      orders: orders.slice(0, 100),
      inquiries: inquiries.slice(0, 100)
    });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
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
    return it.name + ' ×' + it.qty;
  }).join(' / ');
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
