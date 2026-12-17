/**
 * 에디터 H 스토어 — 주문 접수 · 주문 조회 Google Apps Script
 * --------------------------------------------------------------
 * · doPost : 웹사이트 주문서(JSON)를 받아 스프레드시트 `판매내역` 탭에 한 줄 추가
 * · doGet  : 이름 + 확인 정보(인스타 아이디·이메일·주문일·주문번호)로
 *            본인 주문 내역을 조회 (주소·연락처 같은 민감 정보는 돌려주지 않음)
 *
 * 설치 방법은 저장소의 README.md "Apps Script 연결" 부분을 보세요.
 */

/* ===== 설정 ===== */
var SHEET_ID = '1ChJ5RmJT-QskmwfUseEF-6MJxuJdUOChishqufoKcS0'; // 인디 잡지 주문 관리
var SHEET_NAME = '판매내역';

var HEADERS = [
  '주문일시',        // 1
  '주문번호',        // 2
  '주문자명',        // 3
  '연락처',          // 4
  '입금자명',        // 5
  '주문상품',        // 6
  '총권수',          // 7
  '상품금액',        // 8
  '배송방식',        // 9
  '배송비',          // 10
  '총결제금액',      // 11
  '배송지/CU지점',   // 12
  '이메일',          // 13
  '인스타아이디',    // 14
  '입금예정일',      // 15
  '요청사항',        // 16
  '입금확인',        // 17
  '배송상태',        // 18
  '운송장번호'       // 19
];

/* 열 번호 (0부터 시작) */
var COL = {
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
  instagram: 13,
  depositDate: 14,
  memo: 15,
  depositStatus: 16,
  shippingStatus: 17,
  tracking: 18
};

/* ===== 주문 접수 (사이트 → 시트) ===== */
function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return json_({ ok: false, error: 'empty_request' });
    }

    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.openById(SHEET_ID);
    var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    ensureHeader_(sheet);

    var lock = LockService.getScriptLock();
    lock.waitLock(30000);
    try {
      // 같은 주문번호가 이미 있으면 중복으로 쓰지 않습니다.
      if (data.orderNo && hasOrderNo_(sheet, data.orderNo)) {
        return json_({ ok: true, duplicate: true, orderNo: data.orderNo });
      }

      var row = [];
      row[COL.orderedAt] = data.orderedAt || formatNow_();
      row[COL.orderNo] = data.orderNo || '';
      row[COL.name] = data.name || '';
      row[COL.phone] = data.phone || '';
      row[COL.depositor] = data.depositor || data.name || '';
      row[COL.items] = data.itemsText || itemsToText_(data.items);
      row[COL.qty] = data.totalQty || 0;
      row[COL.subtotal] = data.subtotal || 0;
      row[COL.shippingMethod] = data.shippingMethod || '';
      row[COL.shippingFee] = data.shippingFee || 0;
      row[COL.total] = data.total || 0;
      row[COL.dropoff] = data.dropoff || '';
      row[COL.email] = data.email || '';
      row[COL.instagram] = data.instagram || '';
      row[COL.depositDate] = data.depositDate || '';
      row[COL.memo] = data.memo || '';
      row[COL.depositStatus] = '미확인';
      row[COL.shippingStatus] = '접수';
      row[COL.tracking] = '';

      sheet.appendRow(row);
    } finally {
      lock.releaseLock();
    }

    return json_({ ok: true, orderNo: data.orderNo });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

/* ===== 주문 조회 (사이트 → 시트 읽기) =====
 * 예) {URL}?name=홍길동&instagram=@hannah.yoo.hy
 *     {URL}?name=홍길동&orderNo=EH-20261217-1234
 *     {URL}?name=홍길동&email=a@b.com
 *     {URL}?name=홍길동&date=2026-12-17
 * 이름은 필수, 확인 정보는 하나 이상 필요합니다.
 * 돌려주는 값에 주소·연락처는 포함하지 않습니다. */
function doGet(e) {
  try {
    var p = (e && e.parameter) || {};
    var name = normName_(p.name || '');
    var orderNo = String(p.orderNo || '').replace(/\s+/g, '').toLowerCase();
    var instagram = normIg_(p.instagram || '');
    var email = String(p.email || '').trim().toLowerCase();
    var date = String(p.date || '').trim();

    var hasQuery = !!(name || orderNo || instagram || email || date);

    /* 파라미터가 없으면 배포 확인용 응답 */
    if (!hasQuery) {
      var ss0 = SpreadsheetApp.openById(SHEET_ID);
      var sh0 = ss0.getSheetByName(SHEET_NAME);
      return json_({
        ok: true,
        message: '에디터 H 스토어 주문 접수기가 작동 중입니다.',
        sheet: SHEET_NAME,
        existing: sh0 ? Math.max(sh0.getLastRow() - 1, 0) : 0
      });
    }

    if (!name) return json_({ ok: false, error: 'name_required' });
    if (!orderNo && !instagram && !email && !date) {
      return json_({ ok: false, error: 'identifier_required' });
    }

    var ss = SpreadsheetApp.openById(SHEET_ID);
    var sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet || sheet.getLastRow() < 2) {
      return json_({ ok: true, orders: [], count: 0 });
    }

    var values = sheet.getRange(2, 1, sheet.getLastRow() - 1, HEADERS.length).getValues();
    var orders = [];

    for (var i = 0; i < values.length; i++) {
      var r = values[i];
      var rowName = normName_(r[COL.name]);
      var rowDepositor = normName_(r[COL.depositor]);
      if (rowName !== name && rowDepositor !== name) continue;

      var hit = false;
      if (orderNo && String(r[COL.orderNo] || '').replace(/\s+/g, '').toLowerCase() === orderNo) hit = true;
      if (!hit && instagram && normIg_(r[COL.instagram]) === instagram) hit = true;
      if (!hit && email && String(r[COL.email] || '').trim().toLowerCase() === email) hit = true;
      if (!hit && date) {
        var orderedDate = String(r[COL.orderedAt] || '').slice(0, 10);
        var depositDate = String(r[COL.depositDate] || '').trim();
        if (orderedDate === date || depositDate === date) hit = true;
      }
      if (!hit) continue;

      orders.push({
        orderNo: String(r[COL.orderNo] || ''),
        orderedAt: String(r[COL.orderedAt] || ''),
        depositDate: formatDateCell_(r[COL.depositDate]),
        itemsText: String(r[COL.items] || ''),
        totalQty: Number(r[COL.qty] || 0),
        total: Number(r[COL.total] || 0),
        shippingMethod: String(r[COL.shippingMethod] || ''),
        depositStatus: String(r[COL.depositStatus] || '미확인'),
        shippingStatus: String(r[COL.shippingStatus] || '접수'),
        tracking: String(r[COL.tracking] || '')
      });
    }

    /* 최근 주문이 위로 */
    orders.sort(function (a, b) {
      return String(b.orderedAt).localeCompare(String(a.orderedAt));
    });

    return json_({ ok: true, count: orders.length, orders: orders.slice(0, 100) });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

/* ===== 도우미 ===== */
function ensureHeader_(sheet) {
  var firstRow = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  var isEmpty = firstRow.join('') === '';
  if (isEmpty) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
}

function hasOrderNo_(sheet, orderNo) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return false;
  var values = sheet.getRange(2, COL.orderNo + 1, lastRow - 1, 1).getValues();
  for (var i = 0; i < values.length; i++) {
    if (String(values[i][0]).trim() === String(orderNo).trim()) return true;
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

/* 인스타 아이디 비교: @ 제거, 주소 형태에서 아이디만, 소문자 */
function normIg_(value) {
  var v = String(value || '').trim().toLowerCase();
  if (v.indexOf('instagram.com/') !== -1) {
    v = v.split('instagram.com/').pop();
  }
  v = v.replace(/^@+/, '').replace(/\/+$/, '').replace(/\s+/g, '');
  return v;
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
