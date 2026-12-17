/* ==========================================================================
   에디터 H — 발송 라벨 (관리자용, labels.html)
   --------------------------------------------------------------------------
   · 이 파일에는 고객 정보도, 보내는 사람의 주소·연락처도 들어 있지 않습니다.
     보내는 사람 정보와 비밀번호는 브라우저(localStorage)에만 저장되고,
     주문 목록은 탭을 닫으면 사라집니다.
   · 비밀번호는 SHA-256 해시로만 비교합니다. (초기 비밀번호의 해시만 코드에 있음)
   · 모든 글자는 SVG/HTML 로 넣기 전에 이스케이프합니다.
   ========================================================================== */

(function () {
  'use strict';

  /* ---------------------------------------------------------------------
     0. 상수 · 상태
     --------------------------------------------------------------------- */
  var DEFAULT_PASS_HASH = 'c8aa47d2cd994615d9ddd850e46ba79b6475e3c79c50ed3528fb5fa076b2bf2b';
  var PASS_KEY = 'eh-label-pass-v1';
  var SENDER_KEY = 'eh-label-sender-v1';
  var PREFS_KEY = 'eh-label-prefs-v1';
  var OPEN_KEY = 'eh-label-open-v1';       /* sessionStorage — 탭을 닫으면 잠깁니다 */
  var ADMIN_KEY_KEY = 'eh-label-admin-key-v1'; /* sessionStorage — 탭에서만 기억 */
  var IDLE_MS = 30 * 60 * 1000;

  var W = 105;
  var H = 42.43;
  var ROWS = 7;
  var COLS = 2;
  var PER_SHEET = ROWS * COLS;

  /* 인쇄 잉크 — 연한 커피색 라벨지에서도 대비가 서도록 짙게 씁니다.
     라벨 바탕은 칠하지 않아(투명) 종이색이 그대로 비칩니다. */
  var INK = '#111111';        /* 이름·주소 같은 본문 */
  var INK_SOFT = '#2D2924';   /* 작은 안내 글자 */
  var ZIP_INK = '#181816';    /* 우편번호 상자 테두리·글자 */
  var RULE = '#6E675C';       /* 칸을 나누는 선 */
  var CUT = '#D8D8D8';        /* 재단선 — 거의 보이지 않을 만큼 연하게 */

  var state = {
    orders: [],
    sender: { name: '', phone: '', postcode: '', address: '', detail: '' },
    prefs: { showPhone: true, showTag: true, guide: true, coffee: false, offsetX: 0, offsetY: 0 },
    hasDepositCol: false,
    hasStatusCol: false,
    lockTimer: null
  };

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function n(v) { return Math.round(Number(v) * 1000) / 1000; }

  function escXml(value) {
    return String(value === undefined || value === null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function store(key, value) {
    try {
      if (value === undefined) return window.localStorage.getItem(key);
      if (value === null) window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, String(value));
    } catch (e) { /* 저장이 막힌 브라우저 */ }
    return null;
  }

  function session(key, value) {
    try {
      if (value === undefined) return window.sessionStorage.getItem(key);
      if (value === null) window.sessionStorage.removeItem(key);
      else window.sessionStorage.setItem(key, String(value));
    } catch (e) { /* 무시 */ }
    return null;
  }

  /* ---------------------------------------------------------------------
     1. SHA-256 (동기) — 비밀번호 비교용
     --------------------------------------------------------------------- */
  var SHA_K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];

  function rotr(x, bits) { return (x >>> bits) | (x << (32 - bits)); }

  function sha256Hex(text) {
    var bytes = new TextEncoder().encode(String(text));
    var len = bytes.length;
    var total = Math.ceil((len + 9) / 64) * 64;
    var buf = new Uint8Array(total);
    buf.set(bytes);
    buf[len] = 0x80;

    var dv = new DataView(buf.buffer);
    var bitHi = Math.floor(len * 8 / 4294967296);
    var bitLo = (len * 8) >>> 0;
    dv.setUint32(total - 8, bitHi);
    dv.setUint32(total - 4, bitLo);

    var h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
    var h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    var w = new Uint32Array(64);

    for (var off = 0; off < total; off += 64) {
      for (var i = 0; i < 16; i++) w[i] = dv.getUint32(off + i * 4);
      for (i = 16; i < 64; i++) {
        var x15 = w[i - 15], x2 = w[i - 2];
        var s0 = (rotr(x15, 7) ^ rotr(x15, 18) ^ (x15 >>> 3)) >>> 0;
        var s1 = (rotr(x2, 17) ^ rotr(x2, 19) ^ (x2 >>> 10)) >>> 0;
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }

      var a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, hh = h7;
      for (i = 0; i < 64; i++) {
        var S1 = (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) >>> 0;
        var ch = ((e & f) ^ (~e & g)) >>> 0;
        var t1 = (hh + S1 + ch + SHA_K[i] + w[i]) >>> 0;
        var S0 = (rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) >>> 0;
        var maj = ((a & b) ^ (a & c) ^ (b & c)) >>> 0;
        var t2 = (S0 + maj) >>> 0;
        hh = g; g = f; f = e; e = (d + t1) >>> 0;
        d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }

      h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
      h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + hh) >>> 0;
    }

    return [h0, h1, h2, h3, h4, h5, h6, h7].map(function (x) {
      return ('00000000' + x.toString(16)).slice(-8);
    }).join('');
  }

  /* ---------------------------------------------------------------------
     2. 잠금 화면
     --------------------------------------------------------------------- */
  function passHash() { return store(PASS_KEY) || DEFAULT_PASS_HASH; }

  function showLockError(message) {
    var box = $('#lock-error');
    if (!box) return;
    box.textContent = message || '';
    box.hidden = !message;
  }

  function openApp() {
    var lock = $('#lock');
    var app = $('#app');
    if (lock) lock.hidden = true;
    if (app) app.hidden = false;
    session(OPEN_KEY, '1');
    var pass = $('#lock-pass');
    if (pass) pass.value = '';
    showLockError('');
    resetIdle();
    renderAll();
    var first = $('#sender-name');
    if (first) { try { first.focus(); } catch (e) { /* 무시 */ } }
  }

  function lockApp() {
    var lock = $('#lock');
    var app = $('#app');
    if (app) app.hidden = true;
    if (lock) lock.hidden = false;
    session(OPEN_KEY, null);
    session(ADMIN_KEY_KEY, null);
    var key = $('#sync-key');
    if (key) key.value = '';
    var pass = $('#lock-pass');
    if (pass) { try { pass.focus(); } catch (e) { /* 무시 */ } }
  }

  function resetIdle() {
    if (state.lockTimer) clearTimeout(state.lockTimer);
    state.lockTimer = setTimeout(function () {
      var app = $('#app');
      if (app && !app.hidden) lockApp();
    }, IDLE_MS);
  }

  function unlockWith(value) {
    var pass = String(value || '').trim();
    if (!pass) { showLockError('비밀번호를 넣어 주세요.'); return; }
    if (sha256Hex(pass) !== passHash()) {
      showLockError('비밀번호가 맞지 않아요. 다시 확인해 주세요.');
      var input = $('#lock-pass');
      if (input) { input.value = ''; input.focus(); }
      return;
    }
    openApp();
  }

  function initLock() {
    var form = $('#lock-form');
    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        unlockWith($('#lock-pass').value);
      });
    }

    var reset = $('#lock-reset');
    if (reset) {
      reset.addEventListener('click', function () {
        store(PASS_KEY, null);
        var msg = document.createElement('p');
        msg.className = 'lock-foot';
        msg.textContent = '저장된 비밀번호를 지웠어요. 처음 비밀번호로 열 수 있습니다.';
        reset.parentNode.appendChild(msg);
        reset.disabled = true;
      });
    }

    var now = $('#lock-now');
    if (now) now.addEventListener('click', lockApp);

    ['pointerdown', 'keydown'].forEach(function (name) {
      document.addEventListener(name, function () {
        var app = $('#app');
        if (app && !app.hidden) resetIdle();
      }, true);
    });

    if (session(OPEN_KEY) === '1') openApp();
    else { var pass = $('#lock-pass'); if (pass) { try { pass.focus(); } catch (e) {} } }
  }

  function initPassChange() {
    var btn = $('#pass-save');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var msg = $('#pass-msg');
      function say(text, isError) {
        if (!msg) return;
        msg.textContent = text;
        msg.hidden = !text;
        msg.classList.toggle('is-error', !!isError);
      }
      var now = $('#pass-now').value;
      var next = $('#pass-new').value;
      var again = $('#pass-new2').value;

      if (sha256Hex(String(now).trim()) !== passHash()) { say('지금 비밀번호가 맞지 않아요.', true); return; }
      if (String(next).length < 8) { say('새 비밀번호는 8자 이상으로 정해 주세요.', true); return; }
      if (next !== again) { say('새 비밀번호 두 칸이 서로 달라요.', true); return; }

      store(PASS_KEY, sha256Hex(String(next)));
      $('#pass-now').value = '';
      $('#pass-new').value = '';
      $('#pass-new2').value = '';
      say('비밀번호를 바꿨어요. 이 브라우저에서만 쓰입니다.', false);
    });
  }

  /* ---------------------------------------------------------------------
     3. 보내는 사람 · 옵션 (브라우저에만 저장)
     --------------------------------------------------------------------- */
  var SENDER_FIELDS = [
    ['sender-name', 'name'],
    ['sender-phone', 'phone'],
    ['sender-postcode', 'postcode'],
    ['sender-address', 'address'],
    ['sender-detail', 'detail']
  ];

  function loadSettings() {
    try {
      var sender = JSON.parse(store(SENDER_KEY) || '{}');
      if (sender && typeof sender === 'object') {
        SENDER_FIELDS.forEach(function (pair) {
          if (typeof sender[pair[1]] === 'string') state.sender[pair[1]] = sender[pair[1]];
        });
      }
    } catch (e) { /* 무시 */ }

    try {
      var prefs = JSON.parse(store(PREFS_KEY) || '{}');
      if (prefs && typeof prefs === 'object') {
        ['showPhone', 'showTag', 'guide', 'coffee'].forEach(function (key) {
          if (typeof prefs[key] === 'boolean') state.prefs[key] = prefs[key];
        });
        ['offsetX', 'offsetY'].forEach(function (key) {
          var num = Number(prefs[key]);
          if (isFinite(num)) state.prefs[key] = num;
        });
      }
    } catch (e) { /* 무시 */ }

    SENDER_FIELDS.forEach(function (pair) {
      var input = document.getElementById(pair[0]);
      if (input) input.value = state.sender[pair[1]] || '';
    });
    syncPrefInputs();
  }

  function syncPrefInputs() {
    setCheck('#opt-phone', state.prefs.showPhone);
    setCheck('#opt-tag', state.prefs.showTag);
    setCheck('#opt-guide', state.prefs.guide);
    setCheck('#opt-coffee', state.prefs.coffee);
    document.body.classList.toggle('coffee-preview', !!state.prefs.coffee);
    var ox = $('#opt-offset-x');
    var oy = $('#opt-offset-y');
    if (ox) ox.value = state.prefs.offsetX;
    if (oy) oy.value = state.prefs.offsetY;
  }

  function setCheck(sel, on) {
    var node = $(sel);
    if (node) node.checked = !!on;
  }

  var saveTimer = null;
  function scheduleSave() {
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      store(SENDER_KEY, JSON.stringify(state.sender));
      store(PREFS_KEY, JSON.stringify(state.prefs));
    }, 250);
  }

  function initSettings() {
    SENDER_FIELDS.forEach(function (pair) {
      var input = document.getElementById(pair[0]);
      if (!input) return;
      input.addEventListener('input', function () {
        state.sender[pair[1]] = input.value;
        scheduleSave();
        scheduleRender();
      });
    });

    bindCheck('#opt-phone', function (on) { state.prefs.showPhone = on; });
    bindCheck('#opt-tag', function (on) { state.prefs.showTag = on; });
    bindCheck('#opt-guide', function (on) { state.prefs.guide = on; });
    bindCheck('#opt-coffee', function (on) {
      state.prefs.coffee = on;
      document.body.classList.toggle('coffee-preview', on);
    });

    [['#opt-offset-x', 'offsetX'], ['#opt-offset-y', 'offsetY']].forEach(function (pair) {
      var input = $(pair[0]);
      if (!input) return;
      input.addEventListener('input', function () {
        var num = Number(input.value);
        state.prefs[pair[1]] = isFinite(num) ? num : 0;
        scheduleSave();
        scheduleRender();
      });
    });
  }

  function bindCheck(sel, apply) {
    var node = $(sel);
    if (!node) return;
    node.addEventListener('change', function () {
      apply(!!node.checked);
      scheduleSave();
      scheduleRender();
    });
  }

  /* ---------------------------------------------------------------------
     4. 주소 · 배송 방식 정리
     --------------------------------------------------------------------- */
  function parseAddress(raw) {
    var text = String(raw || '').trim();
    if (!text) return { postcode: '', address: '', cu: '' };
    if (/^CU\b/i.test(text)) {
      return { postcode: '', address: text.replace(/^CU\s*/i, 'CU ').trim(), cu: text };
    }
    var m = text.match(/^\[\s*(\d{5})\s*\]\s*([\s\S]*)$/)
      || text.match(/^\(\s*(\d{5})\s*\)\s*([\s\S]*)$/)
      || text.match(/^(\d{5})[\s,]+([\s\S]*)$/);
    if (m) return { postcode: m[1], address: String(m[2] || '').trim(), cu: '' };
    return { postcode: '', address: text, cu: '' };
  }

  function normalizeMethod(raw) {
    var text = String(raw || '').trim();
    if (!text) return '일반우편';
    if (/끼리|cu\s*끼리|편의점/i.test(text)) return 'CU끼리택배';
    if (/준등기|등기/.test(text)) return '준등기';
    if (/택배/.test(text)) return '일반택배';
    if (/우편/.test(text)) return '일반우편';
    return text.slice(0, 16);
  }

  function isPaid(order) {
    var value = String(order.deposit || '');
    if (!value) return true;              /* 입금 열이 없으면 숨기지 않습니다 */
    return value.indexOf('확인') !== -1 && value.indexOf('요청') === -1;
  }

  function isShipped(order) {
    return /발송완료|배송완료|shipped|delivered/i.test(String(order.status || ''));
  }

  /* ---------------------------------------------------------------------
     5. 붙여넣기 · CSV 읽기
     --------------------------------------------------------------------- */
  function parseDelimited(text) {
    var raw = String(text || '').replace(/\r\n?/g, '\n').replace(/\u00a0/g, ' ').trim();
    if (!raw) return [];
    return raw.indexOf('\t') !== -1 ? parseTSV(raw) : parseCSV(raw);
  }

  function parseTSV(raw) {
    return raw.split('\n')
      .filter(function (line) { return line.trim() !== ''; })
      .map(function (line) {
        return line.split('\t').map(function (cell) {
          var value = cell.trim();
          if (value.length > 1 && value.charAt(0) === '"' && value.charAt(value.length - 1) === '"') {
            value = value.slice(1, -1).replace(/""/g, '"');
          }
          return value;
        });
      });
  }

  function parseCSV(raw) {
    var rows = [], row = [], cell = '', quoted = false;
    for (var i = 0; i < raw.length; i++) {
      var ch = raw[i];
      if (quoted) {
        if (ch === '"') {
          if (raw[i + 1] === '"') { cell += '"'; i++; }
          else quoted = false;
        } else cell += ch;
      } else if (ch === '"') quoted = true;
      else if (ch === ',') { row.push(cell); cell = ''; }
      else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
      else cell += ch;
    }
    if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
    return rows
      .filter(function (r) { return r.some(function (v) { return String(v).trim() !== ''; }); })
      .map(function (r) { return r.map(function (v) { return String(v).trim(); }); });
  }

  var COLUMNS = [
    { key: 'orderNo', names: ['주문번호', '주문 번호', '주문id', '주문코드', 'orderno', 'order id'] },
    { key: 'orderedAt', names: ['주문일시', '입금일시', '주문일', '입금일', '날짜', 'date', 'orderedat', 'paidat'] },
    { key: 'name', names: ['주문자명', '이름', '성명', '받는사람', '받는분', '수령인', 'name', 'recipient'] },
    { key: 'phone', names: ['연락처', '전화번호', '전화', '휴대폰', 'phone', 'tel', 'mobile'] },
    { key: 'email', names: ['이메일', '메일', 'email', 'e-mail'] },
    { key: 'method', names: ['배송방식', '배송방법', '배송', 'shipping', 'method'] },
    { key: 'dropoff', names: ['배송지/cu지점', '배송지', '주소', '배송주소', '주소/우편번호', 'address', 'dropoff'] },
    { key: 'postcode', names: ['우편번호', 'postcode', 'zip', 'zipcode'] },
    { key: 'items', names: ['주문상품', '상품', '권호', '상품명', '품목', 'items'] },
    { key: 'qty', names: ['총권수', '권수', '수량', 'qty', 'quantity'] },
    { key: 'deposit', names: ['입금확인', '결제확인', '입금상태', 'deposit'] },
    { key: 'status', names: ['배송상태', '발송상태', '상태', 'shippingstatus', 'status'] },
    { key: 'memo', names: ['요청사항', '메모', '비고', 'memo', 'note'] }
  ];

  /* 머리글 줄이 없는 붙여넣기에는 이 순서로 맞춥니다 */
  var HEADERLESS_ORDER = ['orderNo', 'orderedAt', 'name', 'email', 'phone', 'method', 'dropoff', 'items', 'qty', 'deposit', 'status', 'memo'];

  function normHeader(value) {
    return String(value || '').toLowerCase().replace(/[\s()\[\]{}·_\-.:]/g, '');
  }

  function mapColumns(headerRow) {
    var normalized = headerRow.map(normHeader);
    var map = {};
    var used = {};

    /* 1차: 이름이 정확히 같은 열 */
    COLUMNS.forEach(function (col) {
      for (var i = 0; i < normalized.length; i++) {
        if (used[i] || !normalized[i]) continue;
        if (col.names.some(function (name) { return normHeader(name) === normalized[i]; })) {
          map[col.key] = i;
          used[i] = true;
          return;
        }
      }
    });
    /* 2차: 이름을 품고 있는 열 (세 글자 이상 별칭만) */
    COLUMNS.forEach(function (col) {
      if (map[col.key] !== undefined) return;
      for (var i = 0; i < normalized.length; i++) {
        if (used[i] || !normalized[i]) continue;
        var hit = col.names.some(function (name) {
          var alias = normHeader(name);
          return alias.length >= 3 && normalized[i].indexOf(alias) !== -1;
        });
        if (hit) { map[col.key] = i; used[i] = true; return; }
      }
    });
    return map;
  }

  function after(ms, fn) { setTimeout(fn, ms || 0); }

  function buildOrders(rows) {
    var result = { orders: [], headerFound: false, missingName: 0 };
    if (!rows.length) return result;

    var map = mapColumns(rows[0]);
    var headerLikely = rows[0].some(function (cell) {
      var normalized = normHeader(cell);
      if (!normalized) return false;
      return COLUMNS.some(function (col) {
        return col.names.some(function (name) { return normHeader(name) === normalized; });
      });
    });
    var headerFound = Object.keys(map).length >= 3 || headerLikely;
    var body = headerFound ? rows.slice(1) : rows;
    if (!headerFound) {
      map = {};
      HEADERLESS_ORDER.forEach(function (key, index) { map[key] = index; });
    }

    body.forEach(function (row) {
      if (!row.some(function (cell) { return String(cell).trim() !== ''; })) return;
      function pick(key) {
        var index = map[key];
        return index === undefined || index < 0 ? '' : String(row[index] === undefined ? '' : row[index]).trim();
      }

      var name = pick('name');
      var dropoff = pick('dropoff');
      var address = parseAddress(dropoff);
      var postcode = pick('postcode').replace(/\D/g, '').slice(0, 5) || address.postcode;
      var method = normalizeMethod(pick('method'));
      var items = pick('items');
      var qty = parseInt(String(pick('qty')).replace(/[^0-9]/g, ''), 10);
      if (!qty) qty = countFromItems(items);

      if (!name && !address.address && !pick('orderNo')) return;

      result.orders.push({
        id: 'row-' + Math.random().toString(36).slice(2, 9),
        orderNo: pick('orderNo'),
        orderedAt: pick('orderedAt'),
        name: name,
        phone: pick('phone'),
        email: pick('email'),
        method: method,
        dropoff: dropoff,
        postcode: postcode,
        address: method === 'CU끼리택배' ? (address.cu || address.address) : address.address,
        detail: '',
        items: items,
        qty: qty || 1,
        deposit: pick('deposit'),
        status: pick('status'),
        memo: pick('memo'),
        selected: true
      });
      if (!name) result.missingName++;
    });

    result.headerFound = headerFound;
    return result;
  }

  function countFromItems(text) {
    var sum = 0;
    String(text || '').replace(/[×xX*]\s*(\d+)/g, function (all, num) { sum += parseInt(num, 10) || 0; return all; });
    return sum;
  }

  /* ---------------------------------------------------------------------
     6. 목록 · 미리보기
     --------------------------------------------------------------------- */
  function setMessage(sel, text, isError) {
    var node = $(sel);
    if (!node) return;
    node.textContent = text || '';
    node.hidden = !text;
    node.classList.toggle('is-error', !!isError);
  }

  function addOrders(list, merge) {
    var base = merge ? state.orders : [];
    if (!merge) state.orders = [];
    list.forEach(function (order) {
      order.selected = true;
      base.push(order);
    });
    state.orders = base;
    state.hasDepositCol = state.orders.some(function (o) { return !!o.deposit; });
    state.hasStatusCol = state.orders.some(function (o) { return !!o.status; });
    renderAll();
  }

  function visibleOrders() {
    var paidOnly = $('#filter-paid') && $('#filter-paid').checked;
    var hideShipped = $('#filter-unshipped') && $('#filter-unshipped').checked;
    var query = String(($('#filter-search') || {}).value || '').replace(/\s+/g, '').toLowerCase();

    return state.orders.filter(function (order) {
      if (paidOnly && !isPaid(order)) return false;
      if (hideShipped && isShipped(order)) return false;
      if (query) {
        var hay = (order.name + '|' + order.orderNo + '|' + order.phone).replace(/\s+/g, '').toLowerCase();
        if (hay.indexOf(query) === -1) return false;
      }
      return true;
    });
  }

  function selectedOrders() {
    return visibleOrders().filter(function (order) { return order.selected; });
  }

  function renderTable() {
    var body = $('#order-body');
    if (!body) return;
    var rows = visibleOrders();
    body.textContent = '';

    rows.forEach(function (order) {
      var tr = document.createElement('tr');
      if (!order.selected) tr.className = 'is-off';

      var checkCell = document.createElement('td');
      var box = document.createElement('input');
      box.type = 'checkbox';
      box.checked = !!order.selected;
      box.setAttribute('aria-label', (order.name || '주문') + ' 선택');
      box.addEventListener('change', function () {
        order.selected = box.checked;
        tr.classList.toggle('is-off', !order.selected);
        scheduleRender();
      });
      checkCell.appendChild(box);
      tr.appendChild(checkCell);

      tr.appendChild(cellText(order.orderNo || '—', 'cell-no'));
      tr.appendChild(cellText(order.name || '(이름 없음)', 'cell-name'));

      var methodCell = document.createElement('td');
      var tag = document.createElement('span');
      tag.className = 'tag ' + methodClass(order.method);
      tag.textContent = order.method || '—';
      methodCell.appendChild(tag);
      tr.appendChild(methodCell);

      var addrCell = document.createElement('td');
      addrCell.className = 'cell-addr';
      addrCell.appendChild(document.createTextNode(order.address || '—'));
      if (order.postcode) {
        var zip = document.createElement('span');
        zip.textContent = '우 ' + order.postcode;
        addrCell.appendChild(zip);
      }
      if (order.phone) {
        var phone = document.createElement('span');
        phone.textContent = order.phone;
        addrCell.appendChild(phone);
      }
      tr.appendChild(addrCell);
      tr.appendChild(cellText(order.items || '—'));

      var stateCell = document.createElement('td');
      var stateTag = document.createElement('span');
      stateTag.className = 'tag';
      stateTag.textContent = [order.deposit, order.status].filter(Boolean).join(' · ') || '—';
      stateCell.appendChild(stateTag);
      tr.appendChild(stateCell);

      var removeCell = document.createElement('td');
      var remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'icon-btn';
      remove.textContent = '×';
      remove.setAttribute('aria-label', '이 주문 지우기');
      remove.addEventListener('click', function () {
        state.orders = state.orders.filter(function (item) { return item !== order; });
        renderAll();
      });
      removeCell.appendChild(remove);
      tr.appendChild(removeCell);

      body.appendChild(tr);
    });

    var empty = $('#list-empty');
    if (empty) empty.hidden = rows.length > 0;

    var paid = $('#filter-paid');
    var ship = $('#filter-unshipped');
    if (paid) {
      paid.disabled = !state.hasDepositCol;
      paid.parentNode.style.opacity = state.hasDepositCol ? '' : '.45';
    }
    if (ship) {
      ship.disabled = !state.hasStatusCol;
      ship.parentNode.style.opacity = state.hasStatusCol ? '' : '.45';
    }
  }

  function cellText(text, cls) {
    var td = document.createElement('td');
    if (cls) td.className = cls;
    td.textContent = text;
    return td;
  }

  function methodClass(method) {
    if (method === 'CU끼리택배') return 'tag-cu';
    if (method === '준등기') return 'tag-registered';
    if (method === '일반택배') return 'tag-parcel';
    return '';
  }

  function renderLabels() {
    var grid = $('#label-grid');
    if (!grid) return;
    grid.textContent = '';
    var orders = selectedOrders();

    orders.forEach(function (order) {
      var card = document.createElement('div');
      card.className = 'label-card';

      var frame = document.createElement('div');
      frame.className = 'label-frame';
      frame.appendChild(svgNode(labelSvg(order)));
      card.appendChild(frame);

      var meta = document.createElement('div');
      meta.className = 'label-meta';
      var info = document.createElement('div');
      var strong = document.createElement('b');
      strong.textContent = order.name || '(이름 없음)';
      var small = document.createElement('small');
      small.textContent = ' ' + (order.orderNo || '') + ' · ' + (order.method || '');
      info.appendChild(strong);
      info.appendChild(small);
      meta.appendChild(info);

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-line btn-sm';
      btn.textContent = 'SVG';
      btn.addEventListener('click', function () {
        download(fileName(order) + '.svg', labelSvg(order));
      });
      meta.appendChild(btn);
      card.appendChild(meta);
      grid.appendChild(card);
    });

    var empty = $('#labels-empty');
    if (empty) empty.hidden = orders.length > 0;

    var count = $('#app-count');
    if (count) count.textContent = '라벨 ' + orders.length + '장';
  }

  function svgNode(text) {
    var doc = new DOMParser().parseFromString(text, 'image/svg+xml');
    var node = doc.documentElement;
    if (!node || node.nodeName === 'parsererror') {
      var box = document.createElement('div');
      box.className = 'hint';
      box.textContent = '라벨을 그리지 못했어요. 받는 분 이름과 주소를 확인해 주세요.';
      return box;
    }
    return document.importNode(node, true);
  }

  function renderSenderPreview() {
    var frame = $('#sender-preview');
    if (!frame) return;
    frame.textContent = '';
    frame.appendChild(svgNode(senderLabelSvg(state.sender)));
  }

  var renderTimer = null;
  function scheduleRender() {
    if (renderTimer) clearTimeout(renderTimer);
    renderTimer = setTimeout(function () {
      renderLabels();
      renderTable();
      renderSenderPreview();
    }, 120);
  }

  function renderAll() {
    renderTable();
    renderLabels();
    renderSenderPreview();
  }

  /* ---------------------------------------------------------------------
     7. 라벨 SVG 만들기 (105 × 42.43 mm)
     --------------------------------------------------------------------- */
  function charWidth(ch) {
    var code = ch.charCodeAt(0);
    if (ch === ' ') return 0.29;
    if (ch === '\t') return 0.6;
    if (code >= 0x1100 && code <= 0x11ff) return 1;
    if (code >= 0x3130 && code <= 0x318f) return 1;
    if (code >= 0xac00 && code <= 0xd7a3) return 1;
    if (code >= 0x2e80 && code <= 0x9fff) return 1;
    if (code >= 0xff00 && code <= 0xff60) return 1;
    if (code >= 0x3000 && code <= 0x303f) return 0.6;
    if (/[A-Z]/.test(ch)) return 0.66;
    if (/[0-9]/.test(ch)) return 0.58;
    if (/[a-z]/.test(ch)) return 0.54;
    if (/[.·:,;!'"]/.test(ch)) return 0.3;
    if (ch === '-') return 0.34;
    return 0.5;
  }

  function measure(text, size, spacing) {
    var value = String(text || '');
    var width = 0;
    for (var i = 0; i < value.length; i++) width += charWidth(value.charAt(i)) * size + (spacing || 0);
    return width;
  }

  function wrap(text, maxWidth, size, spacing) {
    var value = String(text || '').replace(/\s+/g, ' ').trim();
    if (!value) return [];
    var words = value.split(' ');
    var lines = [];
    var line = '';

    words.forEach(function (word) {
      var test = line ? line + ' ' + word : word;
      if (measure(test, size, spacing) <= maxWidth) { line = test; return; }
      if (line) { lines.push(line); line = ''; }
      if (measure(word, size, spacing) <= maxWidth) { line = word; return; }
      var chunk = '';
      for (var i = 0; i < word.length; i++) {
        var next = chunk + word.charAt(i);
        if (chunk && measure(next, size, spacing) > maxWidth) { lines.push(chunk); chunk = word.charAt(i); }
        else chunk = next;
      }
      line = chunk;
    });
    if (line) lines.push(line);
    return lines;
  }

  function fitSize(text, maxWidth, sizes, spacing) {
    for (var i = 0; i < sizes.length; i++) {
      if (measure(text, sizes[i], spacing) <= maxWidth) return sizes[i];
    }
    return sizes[sizes.length - 1];
  }

  function trimTo(text, maxWidth, size) {
    var value = String(text || '');
    while (value.length > 1 && measure(value, size, 0) > maxWidth) {
      value = value.slice(0, -2) + '…';
    }
    return value;
  }

  function shortItems(text) {
    return String(text || '')
      .replace(/장,\s*장,\s*장\.\s*/g, '')
      .replace(/제\s*(\d+)\s*[-–~]\s*(\d+)\s*권호/g, '$1–$2권호')
      .replace(/제\s*(\d+)\s*권호/g, '$1권호')
      .replace(/\s*\/\s*/g, ' · ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function txt(value, x, y, size, opts) {
    opts = opts || {};
    var attrs = ' x="' + n(x) + '" y="' + n(y) + '" font-size="' + n(size) + '"';
    if (opts.weight) attrs += ' font-weight="' + opts.weight + '"';
    if (opts.fill) attrs += ' fill="' + opts.fill + '"';
    if (opts.spacing) attrs += ' letter-spacing="' + n(opts.spacing) + '"';
    if (opts.anchor) attrs += ' text-anchor="' + opts.anchor + '"';
    return '<text' + attrs + '>' + escXml(value) + '</text>';
  }

  var SVG_STYLE = '<style>' +
    '@import url("https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;800;900&amp;display=swap");' +
    'text{font-family:\'Noto Sans KR\',\'Apple SD Gothic Neo\',\'Malgun Gothic\',\'맑은 고딕\',\'NanumGothic\',sans-serif;}' +
    '</style>';

  function labelAria(order) {
    return '발송 라벨 — ' + (order.name || '받는 분') + ' ' + (order.orderNo || '');
  }

  function labelBody(order, sender, prefs) {
    var out = [];

    if (prefs.guide) {
      out.push('<rect x="0.15" y="0.15" width="' + n(W - 0.3) + '" height="' + n(H - 0.3) +
        '" rx="1.6" fill="none" stroke="' + CUT + '" stroke-width="0.15" stroke-opacity="0.55" stroke-dasharray="1.4 1.4"/>');
    }

    /* ---------- 보내는 사람 ---------- */
    var senderName = String(sender.name || '').trim();
    var senderPhone = String(sender.phone || '').trim();
    var senderPost = String(sender.postcode || '').trim();
    var senderAddress = [String(sender.address || '').trim(), String(sender.detail || '').trim()]
      .filter(Boolean).join(' ');

    out.push(txt('보내는 사람', 4, 6.5, 1.75, { fill: INK_SOFT, weight: 700, spacing: 0.22 }));
    out.push(txt(senderName || '보내는 사람', 4, 11.3,
      fitSize(senderName || '보내는 사람', 32.5, [3, 2.7, 2.4, 2.1], 0), { weight: 800 }));

    var senderLines = wrap(senderAddress, 33.4, 2.05, 0).slice(0, 3);
    var sy = 15.2;
    senderLines.forEach(function (line) {
      out.push(txt(line, 4, sy, 2.05, { fill: INK_SOFT }));
      sy += 2.6;
    });
    if (senderPhone) { out.push(txt(senderPhone, 4, sy + 1.3, 2, { fill: INK_SOFT })); sy += 3.8; }
    if (senderPost) out.push(txt('우 ' + senderPost, 4, sy + 1.1, 1.85, { fill: INK_SOFT }));

    out.push(txt('장, 장, 장.', 4, 36.9, 2.3, { weight: 900 }));
    out.push(txt('EDITOR H · 발송 라벨', 4, 39.7, 1.3, { fill: INK_SOFT, spacing: 0.1 }));

    out.push('<line x1="42.2" y1="3.6" x2="42.2" y2="39.2" stroke="' + RULE + '" stroke-width="0.22"/>');

    /* ---------- 받는 사람 ---------- */
    var method = String(order.method || '').trim() || '우편';
    var badgeWidth = Math.min(measure(method, 1.95, 0.12) + 5.2, 30);
    var badgeX = 101.2 - badgeWidth;
    out.push('<rect x="' + n(badgeX) + '" y="2.6" width="' + n(badgeWidth) + '" height="4.6" rx="2.3" fill="' + INK + '"/>');
    out.push(txt(method, badgeX + badgeWidth / 2, 5.9, 1.95,
      { fill: '#FFFFFF', weight: 700, anchor: 'middle', spacing: 0.04 }));

    out.push(txt('받는 사람', 45, 6.5, 1.75, { fill: INK_SOFT, weight: 700, spacing: 0.22 }));

    var name = String(order.name || '').trim() || '받는 분';
    var nameSize = fitSize(name, 40, [5.4, 4.9, 4.4, 3.9, 3.4], 0);
    out.push(txt(name, 45, 14, nameSize, { weight: 800 }));
    out.push(txt('귀하', 45 + measure(name, nameSize, 0) + 1.3, 13.9, 2.9, { weight: 500, fill: INK_SOFT }));

    var addressText = String(order.address || '').trim();
    if (order.detail) addressText += (addressText ? ' ' : '') + order.detail;
    if (!addressText) addressText = '—';

    var size = 2.6, lineHeight = 2.9;
    var lines = wrap(addressText, 55.4, size, 0);
    if (lines.length > 4) {
      size = 2.35; lineHeight = 2.75;
      lines = wrap(addressText, 55.4, size, 0);
    }
    if (lines.length > 4) {
      size = 2.15; lineHeight = 2.5;
      lines = wrap(addressText, 55.4, size, 0);
    }
    if (lines.length > 4) {
      lines = lines.slice(0, 4);
      lines[3] = trimTo(lines[3] + '…', 55.4, size);
    }
    var ay = 18.2;
    lines.forEach(function (line) {
      out.push(txt(line, 45, ay, size, { fill: INK }));
      ay += lineHeight;
    });

    if (prefs.showPhone && order.phone) {
      out.push(txt('☎ ' + order.phone, 45, 30.4, 2.35, { weight: 500, fill: INK_SOFT }));
    }

    if (prefs.showTag) {
      var tags = [];
      if (order.orderNo) tags.push('주문 ' + order.orderNo);
      if (order.items) tags.push(shortItems(order.items));
      if (order.qty) tags.push('총 ' + order.qty + '권');

      var ty = 33.4;
      tags.forEach(function (entry) {
        wrap(entry, 22.2, 1.8, 0).slice(0, 2).forEach(function (line) {
          if (ty > 39.6) return;
          out.push(txt(line, 45, ty, 1.8, { fill: INK_SOFT }));
          ty += 2;
        });
      });
    }

    /* ---------- 우편번호 ---------- */
    out.push('<rect x="67.8" y="27.4" width="33.4" height="11.6" rx="1.2" fill="none" stroke="' + ZIP_INK + '" stroke-width="0.35"/>');
    out.push(txt('우편번호', 69.6, 30.9, 1.65, { fill: ZIP_INK, weight: 700, spacing: 0.16 }));
    var zip = String(order.postcode || '').replace(/\D/g, '').slice(0, 5);
    if (zip) {
      out.push(txt(zip, 84.5, 37.7, 6.2, { weight: 800, anchor: 'middle', spacing: 1 }));
    } else if (String(order.method || '').indexOf('CU') !== -1) {
      out.push(txt('CU', 84.5, 37.4, 5.2, { weight: 800, anchor: 'middle', spacing: 1.2 }));
    } else {
      out.push(txt('—', 84.5, 37.7, 5.4, { weight: 700, anchor: 'middle', fill: INK_SOFT }));
    }

    return '<g fill="' + INK + '">' + out.join('') + '</g>';
  }

  function labelSvg(order, sender, prefs) {
    var who = sender && typeof sender === 'object' ? sender : state.sender;
    var opts = prefs && typeof prefs === 'object' ? prefs : state.prefs;
    return '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<svg xmlns="http://www.w3.org/2000/svg" width="105mm" height="42.43mm" viewBox="0 0 105 42.43" ' +
      'role="img" aria-label="' + escXml(labelAria(order)) + '">' +
      SVG_STYLE + labelBody(order, who, opts) + '</svg>';
  }

  /* ---------------------------------------------------------------------
     7-1. 보내는 사람만 있는 라벨 (반송지용, 같은 105 × 42.43 mm)
     --------------------------------------------------------------------- */
  function senderLabelBody(sender, prefs) {
    var out = [];
    var opts = prefs || state.prefs;

    if (opts.guide) {
      out.push('<rect x="0.15" y="0.15" width="' + n(W - 0.3) + '" height="' + n(H - 0.3) +
        '" rx="1.6" fill="none" stroke="' + CUT + '" stroke-width="0.15" stroke-opacity="0.55" stroke-dasharray="1.4 1.4"/>');
    }

    var name = String(sender.name || '').trim() || '보내는 사람';
    var phone = String(sender.phone || '').trim();
    var post = String(sender.postcode || '').replace(/\D/g, '').slice(0, 5);
    var address = [String(sender.address || '').trim(), String(sender.detail || '').trim()]
      .filter(Boolean).join(' ');

    out.push(txt('보내는 사람', 5, 7.2, 2, { fill: INK_SOFT, weight: 700, spacing: 0.26 }));
    out.push(txt(name, 5, 15.6, fitSize(name, 63, [6.2, 5.6, 5, 4.4, 3.8], 0), { weight: 800 }));

    var addrLines = wrap(address, 63, 2.9, 0);
    if (addrLines.length > 3) {
      addrLines = wrap(address, 63, 2.5, 0);
    }
    if (addrLines.length > 3) {
      addrLines = addrLines.slice(0, 3);
      addrLines[2] = trimTo(addrLines[2] + '…', 63, 2.5);
    }
    var ly = 21.6;
    addrLines.forEach(function (line) {
      out.push(txt(line, 5, ly, addrLines.length > 2 ? 2.5 : 2.9, { fill: INK }));
      ly += 3.4;
    });

    if (phone) {
      var phoneY = Math.min(21.6 + 3.4 * Math.max(addrLines.length, 1) + 2.6, 35.5);
      out.push(txt('☎ ' + phone, 5, phoneY, 2.4, { weight: 500, fill: INK }));
    }

    out.push(txt('장, 장, 장.', 5, 39.2, 2.1, { weight: 900 }));
    out.push(txt('EDITOR H · 반송지', 26.5, 39.1, 1.3, { fill: INK_SOFT, spacing: 0.1 }));

    out.push('<rect x="73.5" y="18" width="27" height="11" rx="1.2" fill="none" stroke="' + ZIP_INK + '" stroke-width="0.35"/>');
    out.push(txt('우편번호', 75.3, 21.5, 1.65, { fill: ZIP_INK, weight: 700, spacing: 0.16 }));
    if (post) {
      out.push(txt(post, 87, 27.9, 5.8, { weight: 800, anchor: 'middle', spacing: 1 }));
    } else {
      out.push(txt('—', 87, 27.9, 5.2, { weight: 700, anchor: 'middle', fill: INK_SOFT }));
    }

    return '<g fill="' + INK + '">' + out.join('') + '</g>';
  }

  function senderLabelSvg(sender, prefs) {
    var who = sender && typeof sender === 'object' ? sender : state.sender;
    var opts = prefs && typeof prefs === 'object' ? prefs : state.prefs;
    var name = String(who.name || '').trim();
    return '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<svg xmlns="http://www.w3.org/2000/svg" width="105mm" height="42.43mm" viewBox="0 0 105 42.43" ' +
      'role="img" aria-label="' + escXml('보내는 사람 라벨 — ' + (name || '반송지')) + '">' +
      SVG_STYLE + senderLabelBody(who, opts) + '</svg>';
  }

  function sheetSvg(orders, sender, prefs) {
    var who = sender && typeof sender === 'object' ? sender : state.sender;
    var opts = prefs && typeof prefs === 'object' ? prefs : state.prefs;
    var pitchX = W;
    var pitchY = 297 / ROWS;
    var offsetX = Number(opts.offsetX) || 0;
    var offsetY = Number(opts.offsetY) || 0;

    var out = ['<?xml version="1.0" encoding="UTF-8"?>\n',
      '<svg xmlns="http://www.w3.org/2000/svg" width="210mm" height="297mm" viewBox="0 0 210 297" ' +
      'role="img" aria-label="에디터 H 발송 라벨 A4 14장">',
      SVG_STYLE
      /* 용지 바탕은 칠하지 않습니다 — 라벨지 색(연한 커피색)이 그대로 나가도록 */
    ];

    for (var i = 0; i < PER_SHEET; i++) {
      var order = orders[i];
      if (!order) continue;
      var x = (i % COLS) * pitchX + offsetX;
      var y = Math.floor(i / COLS) * pitchY + offsetY;
      out.push('<g transform="translate(' + n(x) + ' ' + n(y) + ')">' + labelBody(order, who, opts) + '</g>');
    }
    out.push('</svg>');
    return out.join('');
  }

  /* ---------------------------------------------------------------------
     8. 내려받기 · 인쇄
     --------------------------------------------------------------------- */
  function fileName(order) {
    var base = String(order.orderNo || '').trim();
    if (!base) base = (order.name || 'label') + '-' + String(order.orderedAt || '').slice(0, 10);
    return 'label-' + base.replace(/[\\/:*?"<>|\s]+/g, '-');
  }

  function download(name, text) {
    var blob = new Blob([text], { type: 'image/svg+xml;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = name;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    setTimeout(function () {
      URL.revokeObjectURL(url);
      if (link.parentNode) link.parentNode.removeChild(link);
    }, 1500);
  }

  function todayStamp() {
    var now = new Date();
    function pad(v) { return (v < 10 ? '0' : '') + v; }
    return now.getFullYear() + pad(now.getMonth() + 1) + pad(now.getDate()) + '-' + pad(now.getHours()) + pad(now.getMinutes());
  }

  function downloadAll() {
    var orders = selectedOrders();
    if (!orders.length) { setMessage('#parse-msg', '', false); return; }
    orders.forEach(function (order, index) {
      setTimeout(function () { download(fileName(order) + '.svg', labelSvg(order)); }, index * 350);
    });
  }

  function downloadSheet() {
    var orders = selectedOrders().slice(0, PER_SHEET);
    if (!orders.length) return;
    download('labels-a4-14up-' + todayStamp() + '.svg', sheetSvg(orders));
  }

  function printSheet() {
    var orders = selectedOrders().slice(0, PER_SHEET);
    if (!orders.length) return;
    var root = document.getElementById('print-root');
    if (!root) return;
    root.textContent = '';
    root.appendChild(svgNode(sheetSvg(orders)));
    window.print();
  }

  /* ---------------------------------------------------------------------
     9. Apps Script에서 가져오기 (ADMIN_KEY · POST 본문)
     --------------------------------------------------------------------- */
  function normOrderNo(value) {
    return String(value === undefined || value === null ? '' : value).replace(/[\s\u00a0]+/g, '').toLowerCase();
  }

  /* 웹 앱 주소와 ADMIN_KEY를 확인하고 키를 이 탭에 기억합니다 */
  function adminTarget(msgSel) {
    var url = String(($('#sync-url') || {}).value || '').trim();
    var key = String(($('#sync-key') || {}).value || '').trim();
    if (!url || !/^https:\/\/script\.google\.com\//.test(url)) {
      setMessage(msgSel, 'Apps Script 웹 앱 주소(https://script.google.com/…)를 넣어 주세요.', true);
      return null;
    }
    if (key.length < 12) {
      setMessage(msgSel, 'ADMIN_KEY는 12자 이상으로 정해 주세요.', true);
      return null;
    }
    session(ADMIN_KEY_KEY, key);
    return { url: url, key: key };
  }

  /* 서버 버전 확인 — 개인정보 없이 api 번호만 물어봅니다 */
  function checkServerApi(url, minApi) {
    return fetch(url + (url.indexOf('?') === -1 ? '?' : '&') + 'cap=1', {
      method: 'GET', mode: 'cors', redirect: 'follow', referrerPolicy: 'no-referrer'
    })
      .then(function (res) { return res.text(); })
      .then(function (text) {
        var json = null;
        try { json = JSON.parse(text); } catch (e) { json = null; }
        if (!json || Number(json.api) < minApi) {
          throw new Error(minApi >= 3
            ? '주문번호로 찾기는 Code.gs 새 버전(api 3)이 필요해요. 아래 관리자 코드를 배포해 주세요.'
            : 'Code.gs 를 먼저 새 버전으로 배포해 주세요. (아래 관리자 코드 참고)');
        }
        return json;
      });
  }

  function postAdmin(url, payload) {
    return fetch(url, {
      method: 'POST',
      mode: 'cors',
      redirect: 'follow',
      referrerPolicy: 'no-referrer',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    })
      .then(function (res) { return res.text(); })
      .then(function (text) {
        var json = null;
        try { json = JSON.parse(text); } catch (e) { json = null; }
        if (!json || !json.ok) {
          if (json && json.error === 'unauthorized') throw new Error('ADMIN_KEY가 맞지 않아요.');
          throw new Error('가져오지 못했어요. 주소와 배포 상태를 확인해 주세요.');
        }
        return json;
      });
  }

  /* 시트에서 온 한 줄을 화면에서 쓰는 모양으로 */
  function mapServerOrder(item) {
    var address = parseAddress(item.dropoff);
    var method = normalizeMethod(item.shippingMethod);
    return {
      id: 'sync-' + Math.random().toString(36).slice(2, 9),
      orderNo: String(item.orderNo || ''),
      orderedAt: String(item.orderedAt || ''),
      name: String(item.name || ''),
      phone: String(item.phone || ''),
      email: String(item.email || ''),
      method: method,
      dropoff: String(item.dropoff || ''),
      postcode: address.postcode,
      address: method === 'CU끼리택배' ? (address.cu || address.address) : address.address,
      detail: '',
      items: String(item.itemsText || ''),
      qty: Number(item.totalQty) || 1,
      deposit: String(item.depositStatus || ''),
      status: String(item.shippingStatus || ''),
      memo: String(item.memo || ''),
      selected: true
    };
  }

  function refreshStatusCols() {
    state.hasDepositCol = state.orders.some(function (o) { return !!o.deposit; });
    state.hasStatusCol = state.orders.some(function (o) { return !!o.status; });
  }

  function findLoadedOrder(orderNo) {
    var target = normOrderNo(orderNo);
    if (!target) return null;
    for (var i = 0; i < state.orders.length; i++) {
      if (normOrderNo(state.orders[i].orderNo) === target) return state.orders[i];
    }
    return null;
  }

  function hiddenNote(order) {
    return visibleOrders().indexOf(order) === -1
      ? ' (‘입금 확인만’·‘발송완료 제외’에 걸러져 표에 안 보여요. 위 체크를 풀면 보입니다.)'
      : '';
  }

  function syncFromSheet() {
    var includeAll = !!($('#sync-all') && $('#sync-all').checked);
    var btn = $('#btn-sync');
    var target = adminTarget('#sync-msg');
    if (!target) return;

    if (btn) btn.disabled = true;
    setMessage('#sync-msg', '가져오는 중이에요…', false);

    checkServerApi(target.url, 2)
      .then(function () {
        return postAdmin(target.url, { type: 'admin', key: target.key, only: includeAll ? 'all' : 'unshipped' });
      })
      .then(function (json) {
        var list = (json.orders || []).map(mapServerOrder);
        addOrders(list, false);
        setMessage('#sync-msg', list.length + '건을 가져왔어요.' +
          (list.length === 0 ? ' (입금확인·미발송 주문이 없습니다)' : ''), false);
      })
      .catch(function (err) {
        setMessage('#sync-msg', (err && err.message) || '가져오지 못했어요.', true);
      })
      .then(function () {
        if (btn) btn.disabled = false;
      });
  }

  /* 주문번호를 직접 넣어 한 건만 가져오기 (입금·발송 상태와 상관없이) */
  function lookupOrderNo() {
    var input = $('#order-no');
    var raw = String((input || {}).value || '').trim();
    var btn = $('#btn-order-add');

    if (!raw) {
      setMessage('#order-msg', '주문번호를 넣어 주세요. 예: EH-20261218-0001', true);
      return;
    }

    /* 이미 불러온 목록에 있으면 서버에 묻지 않고 그 줄을 체크합니다 */
    var loaded = findLoadedOrder(raw);
    if (loaded) {
      loaded.selected = true;
      renderAll();
      setMessage('#order-msg', '이미 목록에 있는 주문이라 그 줄을 체크했어요.' + hiddenNote(loaded), false);
      if (input) input.value = '';
      return;
    }

    var target = adminTarget('#order-msg');
    if (!target) return;
    if (btn) btn.disabled = true;
    setMessage('#order-msg', '주문번호 ' + raw + ' 를 찾는 중이에요…', false);

    checkServerApi(target.url, 3)
      .then(function () {
        return postAdmin(target.url, { type: 'admin', key: target.key, orderNo: raw });
      })
      .then(function (json) {
        var wanted = normOrderNo(raw);
        /* 서버가 주문번호를 무시하고 목록을 돌려줘도 다른 주문을 라벨로 만들지 않도록 걸러냅니다 */
        var list = (json.orders || []).map(mapServerOrder).filter(function (order) {
          return normOrderNo(order.orderNo) === wanted;
        });
        if (!list.length) {
          setMessage('#order-msg', '주문번호 ' + raw + ' 인 주문을 찾지 못했어요. 번호를 다시 확인해 주세요.', true);
          return;
        }

        var order = list[0];
        var existing = findLoadedOrder(order.orderNo);
        if (existing) {
          existing.selected = true;
        } else {
          state.orders.push(order);
          refreshStatusCols();
        }
        renderAll();
        setMessage('#order-msg', (order.name || '이름 없음') + ' · ' + order.orderNo + ' 라벨을 목록에 더했어요.' +
          hiddenNote(existing || order), false);
        if (input) input.value = '';
      })
      .catch(function (err) {
        setMessage('#order-msg', (err && err.message) || '가져오지 못했어요.', true);
      })
      .then(function () {
        if (btn) btn.disabled = false;
      });
  }

  /* ---------------------------------------------------------------------
     10. 붙여넣기 · 직접 추가 · 목록 도구
     --------------------------------------------------------------------- */
  function handlePaste(merge) {
    var area = $('#paste-area');
    if (!area) return;
    var rows = parseDelimited(area.value);
    if (!rows.length) {
      setMessage('#parse-msg', '붙여넣은 내용이 비어 있어요. 시트에서 주문 줄을 복사해 주세요.', true);
      return;
    }
    var result = buildOrders(rows);
    if (!result.orders.length) {
      setMessage('#parse-msg', '주문 줄을 찾지 못했어요. 머리글 줄까지 함께 복사해 보세요.', true);
      return;
    }
    addOrders(result.orders, merge);
    var note = result.orders.length + '건을 ' + (merge ? '목록에 더했어요.' : '표로 만들었어요.');
    if (!result.headerFound) note += ' 머리글이 없어 정해진 열 순서로 읽었어요.';
    if (result.missingName) note += ' 이름이 빈 줄 ' + result.missingName + '건은 받는 분을 직접 채워 주세요.';
    setMessage('#parse-msg', note, false);
    area.value = '';
  }

  function handleFile(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      var area = $('#paste-area');
      if (area) area.value = String(reader.result || '');
      handlePaste(false);
    };
    reader.readAsText(file, 'utf-8');
  }

  function addManual() {
    var name = String(($('#m-name') || {}).value || '').trim();
    var address = String(($('#m-address') || {}).value || '').trim();
    if (!name || !address) {
      setMessage('#manual-msg', '받는 분 이름과 주소를 넣어 주세요.', true);
      return;
    }
    var postcode = String(($('#m-postcode') || {}).value || '').replace(/\D/g, '').slice(0, 5);
    var qty = parseInt(($('#m-qty') || {}).value, 10) || 1;

    addOrders([{
      id: 'manual-' + Math.random().toString(36).slice(2, 9),
      orderNo: String(($('#m-order') || {}).value || '').trim(),
      orderedAt: '',
      name: name,
      phone: String(($('#m-phone') || {}).value || '').trim(),
      email: '',
      method: normalizeMethod(($('#m-method') || {}).value),
      dropoff: (postcode ? '[' + postcode + '] ' : '') + address,
      postcode: postcode,
      address: address,
      detail: '',
      items: String(($('#m-items') || {}).value || '').trim(),
      qty: qty,
      deposit: '확인',
      status: '접수',
      memo: '',
      selected: true
    }], true);

    ['m-name', 'm-phone', 'm-order', 'm-postcode', 'm-address', 'm-items'].forEach(function (id) {
      var node = document.getElementById(id);
      if (node) node.value = '';
    });
    var qtyNode = $('#m-qty');
    if (qtyNode) qtyNode.value = '1';
    setMessage('#manual-msg', '라벨을 하나 더했어요.', false);
  }

  function selectAllVisible() {
    var rows = visibleOrders();
    var allOn = rows.length > 0 && rows.every(function (order) { return order.selected; });
    rows.forEach(function (order) { order.selected = !allOn; });
    renderAll();
  }

  function initTools() {
    var parseBtn = $('#btn-parse');
    if (parseBtn) parseBtn.addEventListener('click', function () { handlePaste(false); });

    var mergeBtn = $('#btn-merge');
    if (mergeBtn) mergeBtn.addEventListener('click', function () { handlePaste(true); });

    var file = $('#file-csv');
    if (file) {
      file.addEventListener('change', function () {
        handleFile(file.files && file.files[0]);
        file.value = '';
      });
    }

    var syncBtn = $('#btn-sync');
    if (syncBtn) syncBtn.addEventListener('click', syncFromSheet);

    var orderBtn = $('#btn-order-add');
    if (orderBtn) orderBtn.addEventListener('click', lookupOrderNo);

    var orderInput = $('#order-no');
    if (orderInput) {
      orderInput.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); lookupOrderNo(); }
      });
    }

    var senderBtn = $('#btn-sender-svg');
    if (senderBtn) {
      senderBtn.addEventListener('click', function () {
        var who = state.sender;
        if (!String(who.name || '').trim() && !String(who.address || '').trim()) {
          setMessage('#sender-msg', '이름이나 주소를 먼저 넣어 주세요. 라벨에 담을 내용이 있어야 해요.', true);
          return;
        }
        download('label-sender.svg', senderLabelSvg(who));
        setMessage('#sender-msg', 'label-sender.svg 를 내려받았어요. 105 × 42.43 mm · 바탕 투명 · Noto Sans KR', false);
      });
    }

    var manual = $('#btn-manual-add');
    if (manual) manual.addEventListener('click', addManual);

    var all = $('#btn-select-all');
    if (all) all.addEventListener('click', selectAllVisible);

    var clear = $('#btn-clear');
    if (clear) {
      clear.addEventListener('click', function () {
        state.orders = [];
        renderAll();
        setMessage('#parse-msg', '목록을 비웠어요.', false);
      });
    }

    ['#filter-paid', '#filter-unshipped'].forEach(function (sel) {
      var node = $(sel);
      if (node) node.addEventListener('change', renderAll);
    });

    var search = $('#filter-search');
    if (search) {
      search.addEventListener('input', function () {
        if (renderTimer) clearTimeout(renderTimer);
        renderTimer = setTimeout(renderTable, 120);
      });
    }

    var dlAll = $('#btn-download-all');
    if (dlAll) dlAll.addEventListener('click', downloadAll);

    var dlSheet = $('#btn-download-sheet');
    if (dlSheet) dlSheet.addEventListener('click', downloadSheet);

    var print = $('#btn-print');
    if (print) print.addEventListener('click', printSheet);
  }

  /* ---------------------------------------------------------------------
     11. Code.gs 관리자 코드 (복사용)
     --------------------------------------------------------------------- */
  /* 화면에 보여 주는 관리자 코드 — apps-script/Code.gs 의 관리자 부분과 같은 내용 */
  var CODE_SNIPPET = `/* ===== 에디터 H 발송 라벨 · 관리자 코드 (api 3) =====
   1) Apps Script 편집기에서 파일을 하나 더 만들고(예: Admin.gs) 아래를 붙여넣습니다.
   2) 프로젝트 설정 → 스크립트 속성에 ADMIN_KEY 를 추가합니다.
      값은 12자 이상의 긴 문자열(영문+숫자)로 정하세요. labels.html 의 같은 칸에 넣습니다.
   3) Code.gs 의 var API_VERSION = 2; 를 3 으로 바꿉니다.
      (cap 응답이 3이어야 주문번호로 찾기가 열립니다)
   4) Code.gs 의 doPost 안에 아래 한 줄을 넣습니다.
        if (data.type === 'admin') return adminOrders_(data);
      doGet 맨 앞에는 아래를 넣습니다.
        if (String((e && e.parameter && e.parameter.cap) || '') === '1') {
          return json_({ ok: true, api: 3, message: 'ok' });
        }
   5) 배포 → 새 배포(또는 기존 배포 관리 → 새 버전)로 웹 앱을 다시 배포합니다.

   ※ 저장소의 apps-script/Code.gs 에는 이미 들어 있습니다. 이미 붙여넣은 코드가
      있다면 중복해서 넣지 말고 이 코드로 바꿔 주세요. */
var ADMIN_API = 3;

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
    return json_({ ok: true, api: ADMIN_API, count: 0, orders: [] });
  }

  /* 주문번호를 하나 지정하면 그 주문만 — 입금·발송 상태와 상관없이 돌려줍니다 */
  var wanted = normOrderNo_(data && data.orderNo);
  if (wanted) {
    var found = [];
    var numbers = sheet.getRange(2, O.orderNo + 1, sheet.getLastRow() - 1, 1).getValues();
    for (var n = 0; n < numbers.length && found.length < 5; n++) {
      if (normOrderNo_(numbers[n][0]) !== wanted) continue;
      found.push(adminOrderJson_(sheet.getRange(n + 2, 1, 1, ORDER_HEADERS.length).getValues()[0]));
    }
    return json_({ ok: true, api: ADMIN_API, count: found.length, orders: found });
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
  return json_({ ok: true, api: ADMIN_API, count: out.length, orders: out });
}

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
  return String(value === undefined || value === null ? '' : value).replace(/\\s+/g, '').toLowerCase();
}

function digestHex_(value) {
  var bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(value), Utilities.Charset.UTF_8);
  var hex = '';
  for (var i = 0; i < bytes.length; i++) {
    var b = bytes[i] & 0xff;
    hex += (b < 16 ? '0' : '') + b.toString(16);
  }
  return hex;
}

function sameSecret_(given, saved) {
  return digestHex_(given) === digestHex_(saved);
}`;

  function initSnippet() {
    var pre = $('#code-snippet');
    if (pre) pre.textContent = CODE_SNIPPET;

    var copy = $('#btn-copy-code');
    if (copy) {
      copy.addEventListener('click', function () {
        function done() {
          copy.textContent = '복사했어요';
          setTimeout(function () { copy.textContent = '코드 복사'; }, 1600);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(CODE_SNIPPET).then(done).catch(function () { fallbackCopy(CODE_SNIPPET); done(); });
        } else {
          fallbackCopy(CODE_SNIPPET);
          done();
        }
      });
    }
  }

  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    document.body.appendChild(area);
    area.select();
    try { document.execCommand('copy'); } catch (e) { /* 무시 */ }
    document.body.removeChild(area);
  }

  /* ---------------------------------------------------------------------
     12. 시작
     --------------------------------------------------------------------- */
  function initDefaults() {
    var urlInput = $('#sync-url');
    if (urlInput && !urlInput.value) {
      var configured = (window.STORE_CONFIG && window.STORE_CONFIG.APPS_SCRIPT_URL) || '';
      if (configured) urlInput.value = configured;
    }
    var keyInput = $('#sync-key');
    var savedKey = session(ADMIN_KEY_KEY);
    if (keyInput && savedKey) keyInput.value = savedKey;
  }

  function init() {
    initLock();
    initPassChange();
    loadSettings();
    initSettings();
    initTools();
    initSnippet();
    initDefaults();

    var app = $('#app');
    if (app && !app.hidden) renderAll();
  }

  /* 자동 점검용 — 화면에서 쓰는 것과 같은 계산을 밖에서 확인할 수 있게 (개인정보 없음) */
  function labelSvgForTest(order, sender, prefs) { return labelSvg(order || {}, sender || null, prefs || null); }

  window.EHLabel = {
    sha256Hex: sha256Hex,
    labelSvg: labelSvgForTest,
    senderLabelSvg: function (sender, prefs) { return senderLabelSvg(sender || null, prefs || null); },
    sheetSvg: function (orders, sender, prefs) { return sheetSvg(orders || [], sender || null, prefs || null); },
    parseDelimited: parseDelimited,
    buildOrders: buildOrders,
    normOrderNo: normOrderNo,
    version: 2
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
