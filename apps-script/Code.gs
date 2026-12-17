/**
 * 에디터 H 스토어 — 주문 접수 Google Apps Script
 * --------------------------------------------------------------
 * 주문서(웹사이트)에서 보낸 JSON을 받아
 * 스프레드시트 "인디 잡지 주문 관리"의 `판매내역` 탭에 한 줄씩 추가합니다.
 *
 * 설치 방법은 저장소의 README.md "Apps Script 연결" 부분을 보세요.
 */

/* ===== 설정 ===== */
var SHEET_ID = '1ChJ5RmJT-QskmwfUseEF-6MJxuJdUOChishqufoKcS0'; // 인디 잡지 주문 관리
var SHEET_NAME = '판매내역';

var HEADERS = [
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
  '요청사항',
  '입금확인',
  '배송상태',
  '운송장번호'
];

/* ===== 주문 접수 ===== */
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

      sheet.appendRow([
        data.orderedAt || formatNow_(),
        data.orderNo || '',
        data.name || '',
        data.phone || '',
        data.depositor || data.name || '',
        data.itemsText || itemsToText_(data.items),
        data.totalQty || 0,
        data.subtotal || 0,
        data.shippingMethod || '',
        data.shippingFee || 0,
        data.total || 0,
        data.dropoff || '',
        data.email || '',
        data.memo || '',
        '미확인',        // 입금확인
        '접수',          // 배송상태
        ''               // 운송장번호
      ]);
    } finally {
      lock.releaseLock();
    }

    return json_({ ok: true, orderNo: data.orderNo });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

/* 브라우저에서 주소를 열어 확인할 때 쓰는 응답 (배포 확인용) */
function doGet() {
  var ss = SpreadsheetApp.openById(SHEET_ID);
  var sheet = ss.getSheetByName(SHEET_NAME);
  return json_({
    ok: true,
    message: '에디터 H 스토어 주문 접수기가 작동 중입니다.',
    sheet: SHEET_NAME,
    existing: sheet ? Math.max(sheet.getLastRow() - 1, 0) : 0
  });
}

/* 주문이 들어왔을 때 잔여 재고를 보고 싶다면 재고관리 탭에서 직접 관리하세요.
   (재고관리: 상품코드 / 잡지명 / 권호 / 정가 / 연말세일가 / 초기재고 / 판매수량 / 남은재고 / 비고) */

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
  var values = sheet.getRange(2, 2, lastRow - 1, 1).getValues();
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

function formatNow_() {
  var now = new Date();
  return Utilities.formatDate(now, 'Asia/Seoul', 'yyyy-MM-dd HH:mm');
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
