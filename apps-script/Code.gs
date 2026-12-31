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

    /* 문의 · 조회 · 관리자 · Stripe 요청은 type 으로 구분합니다. 주문은 지금처럼 type 없이 옵니다. */
    if (data.type === 'inquiry') return appendInquiry_(data);
    if (data.type === 'lookup') return lookup_(data);
    if (data.type === 'admin') return adminOrders_(data);
    if (data.type === 'createStripeCheckout') return createStripeCheckout_(data);
    if (data.type === 'verifyStripeCheckout') return verifyStripeCheckout_(data);
    if (data.type && data.type !== 'order') return json_({ ok: false, error: 'unknown_type' });

    return appendOrder_(data);
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function appendOrder_(data) {
  /* 숨긴 빈칸(honeypot)이 채워졌으면 봇으로 보고 조용히 접수하지 않습니다 */
  if (String(data.website || '').trim()) return json_({ ok: true, orderNo: cell_(data.orderNo, 40) });

  /* 같은 연락처로 10분에 5건이 넘으면 잠시 막습니다 */
  if (!orderAllowed_(data)) return json_({ ok: false, error: 'too_many_requests' });

  /* 금액은 서버가 상품·권수·배송 방식으로 다시 계산합니다. 화면 금액과 다르면 받지 않습니다. */
  var calc_ = computeOrderTotals_(data);
  if (!calc_) return json_({ ok: false, error: 'invalid_order' });
  if (Number(data.total) !== calc_.total) return json_({ ok: false, error: 'total_mismatch' });

  var sheet = getSheet_(ORDER_SHEET);
  ensureHeader_(sheet, ORDER_HEADERS);

  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    /* 주문번호는 서버가 확정합니다. 같은 번호가 이미 있으면
       같은 사람의 재전송일 때만 '이미 접수됨', 다른 사람이면 새 번호를 줍니다. */
    var existing = data.orderNo ? findOrderRow_(sheet, data.orderNo) : null;
    if (existing) {
      if (sameCustomer_(existing.row, data)) {
        return json_({ ok: true, duplicate: true, orderNo: String(existing.row[O.orderNo] || '') });
      }
      data.orderNo = freshOrderNo_(sheet);
    } else if (!/^EH-\d{8}-\d{4}$/.test(String(data.orderNo || ''))) {
      data.orderNo = freshOrderNo_(sheet);
    }

    var row = [];
    row[O.orderedAt] = cell_(data.orderedAt || formatNow_(), 40);
    row[O.orderNo] = cell_(data.orderNo, 40);
    row[O.name] = cell_(data.name, 60);
    row[O.phone] = cell_(data.phone, 30);
    row[O.depositor] = cell_(data.depositor || data.name, 60);
    row[O.items] = cell_(data.itemsText || itemsToText_(data.items), 300);
    row[O.qty] = calc_.qty;
    row[O.subtotal] = calc_.gross - calc_.discount;
    row[O.shippingMethod] = cell_(data.shippingMethod, 30);
    row[O.shippingFee] = calc_.shipFee;
    row[O.total] = calc_.total;
    row[O.dropoff] = cell_(data.dropoff, 300);
    row[O.email] = cell_(data.email, 120);
    row[O.depositDate] = cell_(data.depositDate, 20);
    row[O.memo] = cell_(data.memo, 1000);
    row[O.discount] = calc_.discount;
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

/* ===== Stripe 카드 결제 (USD) =====
 * · createStripeCheckout_ : 주문을 서버에서 다시 계산·검증해 판매내역에 적고
 *                            Stripe Checkout 세션을 만들어 그 주소를 돌려줍니다.
 * · verifyStripeCheckout_ : 결제를 마치고 돌아온 주문의 세션을 Stripe에 물어
 *                            결제 완료(paid)면 판매내역 입금확인을 '확인완료'로 바꿉니다.
 *
 * Stripe 비밀 키는 스크립트 속성 STRIPE_SECRET_KEY 에만 둡니다. (저장소에 넣지 않습니다)
 * 화면의 금액은 1 USD = 1,450원 — config.js CURRENCY_RATES.USD 와 같은 값입니다. */
var STRIPE_API = 'https://api.stripe.com/v1';
var USD_KRW_RATE = 1450;
var USD_MIN_CENTS = 50;
/* 카드(Stripe) 결제 수수료 — 손님 부담. Visa 상한 3% 이하로 둡니다 */
var STRIPE_FEE_RATE = 0.03;
function stripeFeeCents_(baseCents) { return Math.round(baseCents * STRIPE_FEE_RATE); }
var STORE_URL = 'https://hannah-yoo.github.io/Editor-H/';

/* 판매 중인 상품 가격 (원) — data/items.js 와 같게 둡니다.
 * Stripe 금액은 클라이언트가 보낸 금액을 믿지 않고 여기서 다시 계산합니다. */
var PRODUCT_PRICES = {
  'jang-1': 9000,
  'jang-2': 9000,
  'jang-3': 9000,
  'jang-4': 9000,
  'blue-things': 5000
};
var BUNDLE_PRICE_IDS = { 'jang-1': true, 'jang-2': true, 'jang-3': true, 'jang-4': true };
var BUNDLE_RULES = []; // 여러 권 할인 없음

/* 배송 방식 — app.js SHIPPING 과 같게 둡니다 */
var SHIPPING_RULES = {
  post: { fee: 1500, maxQty: 1 },
  registered: { fee: 2500, maxQty: 3 },
  cu: { fee: 2000, maxQty: Infinity },
  parcel: { fee: 4000, maxQty: Infinity },
  us: { fee: 0, maxQty: 14 },
  intl: { fee: 0, maxQty: Infinity }
};
/* 미국 K-Packet 요금 (우체국 고시, 원) — 100g 구간 20단계 (100g~2,000g) */
var KPACKET_RATES = [8090, 8980, 11060, 13170, 15280, 16910, 18530, 20160, 21780, 23430,
  25780, 28130, 30480, 32810, 35160, 37270, 39350, 41440, 43530, 45690];

function kpacketFee_(qty) {
  var weight = qty * 130 + 100;            /* 권당 130g + 포장 100g */
  if (weight > 2000) return 0;
  var tier = Math.ceil(weight / 100) * 100;
  return KPACKET_RATES[Math.round(tier / 100) - 1] || 0;
}

function bundleDiscount_(qty, gross) {
  if (qty < 3) return 0;
  var best = [0];
  for (var n = 1; n <= qty; n++) {
    var value = best[n - 1] || 0;
    for (var i = 0; i < BUNDLE_RULES.length; i++) {
      var rule = BUNDLE_RULES[i];
      if (n >= rule.qty) value = Math.max(value, (best[n - rule.qty] || 0) + rule.off);
    }
    best[n] = value;
  }
  return Math.min(best[qty], gross);
}

/* 클라이언트 주문서를 서버에서 다시 계산합니다. 알 수 없는 상품·방식이면 null */
function computeOrderTotals_(data) {
  if (!data || !Array.isArray(data.items) || !data.items.length || data.items.length > 30) return null;
  var gross = 0, bundleQty = 0, count = 0;
  for (var i = 0; i < data.items.length; i++) {
    var it = data.items[i] || {};
    var id = String(it.id || '').trim();
    var price = PRODUCT_PRICES[id];
    var qty = Number(it.qty);
    if (price === undefined) return null;
    if (!(qty >= 1) || Math.floor(qty) !== qty || qty > 99) return null;
    if (it.unitPrice !== undefined && Number(it.unitPrice) !== price) return null;
    gross += price * qty;
    count += qty;
    if (BUNDLE_PRICE_IDS[id]) bundleQty += qty;
  }
  var discount = bundleDiscount_(bundleQty, gross);
  var shipId = String(data.shippingId || '');
  var rule = SHIPPING_RULES[shipId];
  if (!rule) return null;
  if (count < 1 || count > rule.maxQty) return null;
  var shipFee = shipId === 'us' ? kpacketFee_(count) : rule.fee;
  if (shipId === 'us' && !shipFee) return null;
  var total = gross - discount + shipFee;
  if (!(total > 0)) return null;
  return { gross: gross, discount: discount, shipFee: shipFee, total: total, qty: count };
}

/* 판매내역에서 주문번호가 같은 줄 찾기 — { index: 0부터 시작하는 데이터 행 번호, row: 값 } */
function findOrderRow_(sheet, orderNo) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return null;
  var values = sheet.getRange(2, 1, lastRow - 1, ORDER_HEADERS.length).getValues();
  var target = normOrderNo_(orderNo);
  for (var i = 0; i < values.length; i++) {
    if (normOrderNo_(values[i][O.orderNo]) === target) return { index: i, row: values[i] };
  }
  return null;
}

function createStripeCheckout_(data) {
  var secret = stripeSecret_();
  if (!secret) return json_({ ok: false, error: 'stripe_not_configured' });

  var calc = computeOrderTotals_(data);
  if (!calc) return json_({ ok: false, error: 'invalid_order' });

  /* 클라이언트가 보여 준 금액과 서버 계산이 다르면 결제를 만들지 않습니다 */
  if (Number(data.total) !== calc.total ||
      Number(data.shippingFee) !== calc.shipFee ||
      Number(data.subtotal) !== (calc.gross - calc.discount)) {
    return json_({ ok: false, error: 'total_mismatch' });
  }

  var name = cell_(data.name, 60);
  var phone = cell_(data.phone, 30);
  var orderNo = cell_(data.orderNo, 40);
  if (!name || !phone || !/^EH-\d{8}-\d{4}$/.test(orderNo)) {
    return json_({ ok: false, error: 'invalid_order' });
  }

  var sheet = getSheet_(ORDER_SHEET);
  ensureHeader_(sheet, ORDER_HEADERS);

  /* 이미 결제가 끝난 주문번호라면 다시 결제하지 않습니다 */
  var existing = findOrderRow_(sheet, orderNo);
  if (existing && !sameCustomer_(existing.row, data)) {
    /* 다른 손님의 주문번호와 겹치면 새 번호를 씁니다 (남의 주문을 덮어쓰지 않게) */
    orderNo = freshOrderNo_(sheet);
    existing = null;
  }
  if (existing && String(existing.row[O.depositStatus] || '').indexOf('확인완료') !== -1) {
    return json_({ ok: false, error: 'already_paid', orderNo: orderNo });
  }

  var cents = Math.max(USD_MIN_CENTS, Math.round(calc.total / USD_KRW_RATE * 100));
  var feeCents = stripeFeeCents_(cents);
  var itemsText = cell_(data.itemsText || itemsToText_(data.items), 300);
  var productName = 'Editor H — ' + itemsText;
  if (productName.length > 220) productName = productName.slice(0, 217) + '…';

  var successUrl = STORE_URL + '?lang=en&stripe_status=success&order_id=' +
    encodeURIComponent(orderNo) + '&session_id={CHECKOUT_SESSION_ID}';
  var cancelUrl = STORE_URL + '?lang=en&stripe_status=cancel';

  var params = {
    mode: 'payment',
    'payment_method_types[0]': 'card',
    'line_items[0][quantity]': '1',
    'line_items[0][price_data][currency]': 'usd',
    'line_items[0][price_data][unit_amount]': String(cents),
    'line_items[0][price_data][product_data][name]': productName,
    'line_items[0][price_data][product_data][description]': 'Order ' + orderNo + ' · ' + itemsText,
    'line_items[1][quantity]': '1',
    'line_items[1][price_data][currency]': 'usd',
    'line_items[1][price_data][unit_amount]': String(feeCents),
    'line_items[1][price_data][product_data][name]': 'Card processing fee (3%)',
    success_url: successUrl,
    cancel_url: cancelUrl,
    client_reference_id: orderNo,
    'metadata[order_id]': orderNo,
    'metadata[total_krw]': String(calc.total),
    'metadata[card_fee_cents]': String(feeCents)
  };
  var email = String(data.email || '').trim();
  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) params.customer_email = email;

  var res = stripeRequest_(secret, 'POST', '/checkout/sessions', params);
  if (!res.ok || !res.body || !res.body.url) {
    return json_({ ok: false, error: 'stripe_error' });
  }

  /* 세션이 만들어졌을 때만 주문을 판매내역에 적습니다 (Stripe 실패 시 빈 주문을 남기지 않음) */
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var again = findOrderRow_(sheet, orderNo);
    if (again && !sameCustomer_(again.row, data)) again = null;
    var row = [];
    row[O.orderedAt] = cell_(data.orderedAt || formatNow_(), 40);
    row[O.orderNo] = orderNo;
    row[O.name] = name;
    row[O.phone] = phone;
    row[O.depositor] = cell_(data.depositor || name, 60);
    row[O.items] = itemsText;
    row[O.qty] = calc.qty;
    row[O.subtotal] = calc.gross - calc.discount;
    row[O.shippingMethod] = cell_(data.shippingMethod, 30);
    row[O.shippingFee] = calc.shipFee;
    row[O.total] = calc.total;
    row[O.dropoff] = cell_(data.dropoff, 300);
    row[O.email] = cell_(email, 120);
    row[O.depositDate] = cell_(data.depositDate || formatNow_().slice(0, 10), 20);
    row[O.memo] = cell_(data.memo || 'Stripe Checkout', 1000);
    row[O.discount] = calc.discount;
    row[O.depositStatus] = '확인요청';
    row[O.shippingStatus] = '접수';
    row[O.tracking] = '';
    row[O.emailNotify] = data.emailNotify === 'Y' ? 'Y' : 'N';

    if (again) {
      /* 같은 주문번호로 다시 시도(예: 결제 페이지를 닫고 다시) — 새 줄을 만들지 않고 갱신 */
      sheet.getRange(again.index + 2, 1, 1, ORDER_HEADERS.length).setValues([row]);
    } else {
      sheet.appendRow(row);
    }
  } finally {
    lock.releaseLock();
  }

  return json_({
    ok: true,
    orderId: orderNo,
    checkoutUrl: res.body.url,
    sessionId: res.body.id,
    amountUsd: cents / 100
  });
}

function verifyStripeCheckout_(data) {
  var secret = stripeSecret_();
  if (!secret) return json_({ ok: false, error: 'stripe_not_configured' });

  var orderNo = cell_(data && data.orderId, 40);
  var sessionId = String((data && data.sessionId) || '').trim();
  if (!/^EH-\d{8}-\d{4}$/.test(orderNo) || !/^cs_[A-Za-z0-9_]+$/.test(sessionId)) {
    return json_({ ok: false, error: 'invalid_request' });
  }

  var res = stripeRequest_(secret, 'GET', '/checkout/sessions/' + encodeURIComponent(sessionId), null);
  if (!res.ok || !res.body) return json_({ ok: false, error: 'stripe_error' });
  var session = res.body;

  /* 이 세션이 이 주문의 세션인지 확인합니다 (다른 주문번호로 남의 결제를 쓸 수 없게) */
  var metaOrder = String((session.metadata && session.metadata.order_id) || '').trim();
  if (metaOrder !== orderNo || String(session.client_reference_id || '') !== orderNo) {
    return json_({ ok: false, error: 'session_mismatch' });
  }

  var sheet = getSheet_(ORDER_SHEET, true);
  if (!sheet) return json_({ ok: false, error: 'order_not_found' });
  var found = findOrderRow_(sheet, orderNo);
  if (!found) return json_({ ok: false, error: 'order_not_found' });

  var orderOut = {
    orderNo: String(found.row[O.orderNo] || ''),
    orderedAt: String(found.row[O.orderedAt] || ''),
    itemsText: String(found.row[O.items] || ''),
    totalQty: Number(found.row[O.qty] || 0),
    total: Number(found.row[O.total] || 0),
    shippingMethod: String(found.row[O.shippingMethod] || ''),
    shippingFee: Number(found.row[O.shippingFee] || 0),
    dropoff: String(found.row[O.dropoff] || ''),
    name: String(found.row[O.name] || ''),
    email: String(found.row[O.email] || ''),
    depositStatus: String(found.row[O.depositStatus] || ''),
    stripeSessionId: sessionId
  };

  var paid = session.status === 'complete' && session.payment_status === 'paid';
  if (!paid) {
    return json_({
      ok: true, paid: false,
      status: String(session.payment_status || session.status || ''),
      order: orderOut
    });
  }

  /* Stripe가 받은 금액이 이 주문의 달러 환산 금액과 같은지 확인 */
  var expected = Math.max(USD_MIN_CENTS, Math.round(Number(found.row[O.total]) / USD_KRW_RATE * 100));
  /* 카드 수수료(3%)를 더한 금액, 또는 수수료 도입 전 세션의 원래 금액 */
  var paidCents = Number(session.amount_total);
  if (paidCents !== expected + stripeFeeCents_(expected) && paidCents !== expected) {
    return json_({ ok: false, error: 'amount_mismatch' });
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var fresh = findOrderRow_(sheet, orderNo);
    if (fresh) {
      sheet.getRange(fresh.index + 2, O.depositStatus + 1).setValue('확인완료');
    }
  } finally {
    lock.releaseLock();
  }

  orderOut.depositStatus = '확인완료';
  return json_({
    ok: true, paid: true,
    amountPaidCents: Number(session.amount_total),
    currency: String(session.currency || 'usd'),
    order: orderOut
  });
}

/* Stripe 비밀 키 — 보통은 STRIPE_SECRET_KEY 하나에 두지만, 입력칸 길이 제한 때문에
   두 조각(STRIPE_SECRET_KEY_1 · STRIPE_SECRET_KEY_2 · …)으로 나눠 둘 수도 있습니다.
   조각이 하나라도 있으면 그 조각들을 이어 붙인 값을 씁니다. */
function stripeSecret_() {
  try {
    var props = PropertiesService.getScriptProperties();
    var whole = String(props.getProperty('STRIPE_SECRET_KEY') || '').trim();
    var parts = '';
    for (var i = 1; i <= 4; i++) {
      parts += String(props.getProperty('STRIPE_SECRET_KEY_' + i) || '').trim();
    }
    if (parts) return parts;
    return whole;
  } catch (e) {
    return '';
  }
}

/* Stripe API 호출 — JSON 본문을 돌려줍니다. 오류 응답에도 비밀 키는 담지 않습니다 */
function stripeRequest_(secret, method, path, params) {
  var options = {
    method: method === 'GET' ? 'get' : 'post',
    headers: { Authorization: 'Bearer ' + secret },
    muteHttpExceptions: true
  };
  if (options.method === 'post') {
    options.contentType = 'application/x-www-form-urlencoded';
    options.payload = formEncode_(params || {});
  }
  try {
    var response = UrlFetchApp.fetch(STRIPE_API + path, options);
    var code = response.getResponseCode();
    var text = response.getContentText();
    var body = null;
    try { body = JSON.parse(text); } catch (e) { body = null; }
    if (code < 200 || code >= 300) {
      /* 오류 코드만 기록합니다 (Stripe는 비밀 키를 응답에 담지 않습니다) */
      try { console.error('Stripe API ' + code + ': ' + JSON.stringify(body && body.error ? body.error : text)); } catch (e) { /* 무시 */ }
      return { ok: false, code: code, body: body };
    }
    return { ok: true, code: code, body: body };
  } catch (err) {
    try { console.error('stripeRequest failed: ' + String(err)); } catch (e) { /* 무시 */ }
    return { ok: false, code: 0, body: null };
  }
}

/* Stripe 결제 자동 확인 — 시간 기반 트리거(10분마다)로 돌립니다.
 * 손님이 결제 후 사이트로 돌아오지 않고 창을 닫아도, 최근 3일 안에 결제가 끝난
 * Checkout 세션을 Stripe에서 직접 읽어 판매내역 입금확인을 '확인완료'로 바꿉니다.
 * 웹 앱 경로로는 불리지 않고, 금액이 주문 금액과 맞을 때만 바꿉니다. */
function syncStripePayments() {
  var secret = stripeSecret_();
  if (!secret) { console.error('STRIPE_SECRET_KEY is not set'); return; }
  var sheet = getSheet_(ORDER_SHEET, true);
  if (!sheet || sheet.getLastRow() < 2) return;

  var since = Math.floor(Date.now() / 1000) - 3 * 24 * 3600;
  var startingAfter = '';
  var updated = 0;
  for (var page = 0; page < 10; page++) {
    var path = '/checkout/sessions?limit=100&status=complete&created[gte]=' + since +
      (startingAfter ? '&starting_after=' + encodeURIComponent(startingAfter) : '');
    var res = stripeRequest_(secret, 'GET', path, null);
    if (!res.ok || !res.body || !Array.isArray(res.body.data)) return;
    var list = res.body.data;
    for (var i = 0; i < list.length; i++) {
      var session = list[i];
      if (session.payment_status !== 'paid') continue;
      var orderNo = String((session.metadata && session.metadata.order_id) || '').trim();
      if (!/^EH-\d{8}-\d{4}$/.test(orderNo) || String(session.client_reference_id || '') !== orderNo) continue;

      var lock = LockService.getScriptLock();
      lock.waitLock(30000);
      try {
        var found = findOrderRow_(sheet, orderNo);
        if (!found) continue;
        if (String(found.row[O.depositStatus] || '').indexOf('확인완료') !== -1) continue;
        var expected = Math.max(USD_MIN_CENTS, Math.round(Number(found.row[O.total]) / USD_KRW_RATE * 100));
        var paidCents = Number(session.amount_total);
        if (paidCents !== expected + stripeFeeCents_(expected) && paidCents !== expected) {
          console.error('Stripe amount mismatch for ' + orderNo);
          continue;
        }
        sheet.getRange(found.index + 2, O.depositStatus + 1).setValue('확인완료');
        updated++;
      } finally {
        lock.releaseLock();
      }
    }
    if (!res.body.has_more || !list.length) break;
    startingAfter = list[list.length - 1].id;
  }
  if (updated) console.log('syncStripePayments: ' + updated + ' order(s) marked 확인완료');
}

/* 관리자 확인용 — 편집기에서 실행해 Stripe 연결을 점검합니다 (웹 앱 경로로는 불리지 않음) */
function stripeProbe() {
  var secret = stripeSecret_();
  if (!secret) { console.error('STRIPE_SECRET_KEY is not set'); return; }
  console.log('STRIPE_SECRET_KEY set (length ' + secret.length + ')');
  var res = stripeRequest_(secret, 'GET', '/account', null);
  console.log('probe code=' + res.code + ' ok=' + res.ok + ' body=' + JSON.stringify(res.body && res.body.id ? { id: res.body.id, country: res.body.country, charges_enabled: res.body.charges_enabled } : (res.body && res.body.error ? res.body.error : res.body)));
}

/* a[b][c]=value 형태의 form-urlencoded 문자열 */
function formEncode_(params) {
  var parts = [];
  Object.keys(params).forEach(function (key) {
    if (params[key] === undefined || params[key] === null) return;
    parts.push(encodeURIComponent(key) + '=' + encodeURIComponent(String(params[key])));
  });
  return parts.join('&');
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
var API_VERSION = 4;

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
  /* 이름 + 주문번호·연락처·이메일 중 하나가 꼭 있어야 합니다. 날짜는 더 좁히는 조건으로만 씁니다. */
  if (!code && !email && !phone) {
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

/* ===== 주문번호 · 주문 도배 방지 ===== */
/* 오늘 날짜의 아직 안 쓴 주문번호 (EH-YYYYMMDD-NNNN) */
function freshOrderNo_(sheet) {
  var ymd = Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyyMMdd');
  var used = {};
  if (sheet && sheet.getLastRow() >= 2) {
    var nums = sheet.getRange(2, O.orderNo + 1, sheet.getLastRow() - 1, 1).getValues();
    for (var i = 0; i < nums.length; i++) used[normOrderNo_(nums[i][0])] = true;
  }
  for (var t = 0; t < 200; t++) {
    var no = 'EH-' + ymd + '-' + String(Math.floor(Math.random() * 9000) + 1000);
    if (!used[normOrderNo_(no)]) return no;
  }
  throw new Error('order_no_exhausted');
}

/* 시트의 주문 줄과 들어온 주문이 같은 손님인지 — 이름과 연락처 숫자가 모두 같을 때 */
function sameCustomer_(row, data) {
  return normName_(row[O.name]) === normName_(data && data.name) &&
    digits_(row[O.phone]) === digits_(data && data.phone);
}

/* 같은 연락처(없으면 이름)로 10분에 5건까지만 받습니다 */
function orderAllowed_(data) {
  try {
    var cache = CacheService.getScriptCache();
    var who = digits_(data && data.phone) || normName_(data && data.name) || 'unknown';
    var key = 'ord_' + digestHex_(who + '|ord').slice(0, 24);
    var recent = Number(cache.get(key) || 0);
    if (recent >= 5) return false;
    cache.put(key, String(recent + 1), 600);
    return true;
  } catch (err) {
    return true;
  }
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
    if (!hit) continue;
    if (date && String(r[O.orderedAt] || '').slice(0, 10) !== date &&
        formatDateCell_(r[O.depositDate]) !== date) continue;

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
    if (!hit) continue;
    if (date && String(r[Q.createdAt] || '').slice(0, 10) !== date) continue;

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
    if (all >= 5000) return false;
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
