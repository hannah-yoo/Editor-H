/* ==========================================================================
   에디터 H 스토어 — app.js
   상품 목록 · 슬라이드쇼 · 배송 규칙(국내 4종 + 해외우편) · 주문서 전송
   화면 문구는 i18n.js 의 사전을 씁니다. (t('key'))
   ========================================================================== */

(function () {
  'use strict';

  var CONFIG = window.STORE_CONFIG || {};
  var BANK = CONFIG.BANK || { name: '우리은행', account: '1002-758-265291', holder: '유해나' };
  var CONTACT = CONFIG.CONTACT || { email: 'editor.h.books@gmail.com' };
  var CONTACT_EMAIL = CONTACT.email || 'editor.h.books@gmail.com';
  var PAY = CONFIG.PAY || {};
  var PORTONE = CONFIG.PORTONE || null;
  var APPS_SCRIPT_URL = (CONFIG.APPS_SCRIPT_URL || '').trim();

  var I18N = window.EditorHI18n || {
    t: function (key) { return key; },
    money: function (n) { return String(n); },
    lang: function () { return 'ko'; },
    apply: function () {},
    onChange: function () {}
  };

  function t(key, vars) { return I18N.t(key, vars); }
  function won(n) { return I18N.money(n); }
  function copyCount(n) { return t('meta.copiesValue', { n: n }); }
  function bankName() {
    var lang = I18N.lang();
    if (lang === 'en') return BANK.nameEn || BANK.name;
    if (lang === 'zh') return BANK.nameZh || BANK.name;
    if (lang === 'ja') return BANK.nameJa || BANK.name;
    return BANK.name;
  }
  function bankHolder() { return BANK.holder; }  /* 예금주명은 어느 언어에서도 통장 표기 그대로 */
  function bankLine() { return bankName() + ' ' + BANK.account; }

  /* ---------------------------------------------------------------------
     통화에 따른 결제 수단 — KRW 우리은행 · USD Zelle/Venmo/PayPal QR + Stripe 카드 · RMB 支付宝 QR
     화면의 [data-pay-show] / [data-pay-key] 자리를 현재 통화에 맞춥니다.
     --------------------------------------------------------------------- */
  function currencyCode() { return (I18N.currency && I18N.currency()) || 'KRW'; }
  function venmoId() { return String(PAY.VENMO || 'hannah.yoo.hy@gmail.com').trim(); }
  function venmoHandle() { return String(PAY.VENMO_HANDLE || '@hannah_yoo_hy').trim(); }
  function zelleName() { return String(PAY.ZELLE_NAME || 'HANNAH YOO').trim(); }
  function paypalName() { return String(PAY.PAYPAL_NAME || 'Hannah Yoo').trim(); }
  function alipayName() { return String(PAY.ALIPAY_NAME || 'Hannah Yoo').trim(); }
  function qrSrc() { return String(PAY.ALIPAY_QR || 'assets/pay/alipay-qr.png').trim(); }

  /* USD QR 3종 — 카드를 누르면 크게 보여 주는 모달([data-qr-zoom])의 정보 */
  var QR_BRANDS = {
    zelle: {
      name: 'Zelle',
      img: String(PAY.ZELLE_QR || 'assets/pay/zelle-qr.webp').trim(),
      altKey: 'pay.zelleQrAlt', noteKey: 'pay.zelleNote', id: zelleName, copy: false
    },
    venmo: {
      name: 'Venmo',
      img: String(PAY.VENMO_QR || 'assets/pay/venmo-qr.webp').trim(),
      altKey: 'pay.venmoQrAlt', noteKey: 'pay.venmoQrNote', id: venmoHandle, copy: true
    },
    paypal: {
      name: 'PayPal',
      img: String(PAY.PAYPAL_QR || 'assets/pay/paypal-qr.webp').trim(),
      altKey: 'pay.paypalQrAlt', noteKey: 'pay.paypalNote', id: paypalName, copy: false
    }
  };

  function payLine() {
    var cur = currencyCode();
    if (cur === 'USD') return t('pay.usdGroupLabel') + ' · Stripe';
    if (cur === 'RMB') return t('pay.alipayName') + ' · ' + alipayName();
    return bankLine() + ' (' + t('bank.holder') + ' ' + bankHolder() + ')';
  }

  function applyPayMethod() {
    var cur = currencyCode();
    var krw = cur === 'KRW';

    /* 지금 통화의 결제 수단만 보입니다 */
    $$('[data-pay-show]').forEach(function (el) {
      el.hidden = el.getAttribute('data-pay-show') !== cur;
    });
    document.documentElement.setAttribute('data-pay-mode', cur.toLowerCase());

    /* 통화에 따라 문구가 달라지는 자리 (라벨·플레이스홀더·안내문) */
    $$('[data-pay-key]').forEach(function (el) {
      var curKey = cur === 'USD' ? el.getAttribute('data-pay-key-usd')
        : (cur === 'RMB' ? el.getAttribute('data-pay-key-rmb') : null);
      var key = krw
        ? el.getAttribute('data-pay-key')
        : (curKey || el.getAttribute('data-pay-key-intl') || el.getAttribute('data-pay-key'));
      if (!key) return;
      if (el.hasAttribute('data-i18n-html')) {
        el.setAttribute('data-i18n-html', key);
        el.innerHTML = t(key);
      } else if (el.hasAttribute('data-i18n-ph')) {
        el.setAttribute('data-i18n-ph', key);
        el.setAttribute('placeholder', t(key));
      } else {
        el.setAttribute('data-i18n', key);
        el.textContent = t(key);
      }
    });

    /* 주문 요약 옆 패널 제목 — 무통장입금 / USD 결제 / 支付宝 */
    var title = document.getElementById('bank-panel-title');
    if (title) {
      var titleKey = krw ? 'bank.title' : (cur === 'USD' ? 'bank.titleUsd' : 'bank.titleAlipay');
      title.setAttribute('data-i18n', titleKey);
      title.textContent = t(titleKey);
    }

    /* Venmo 아이디·핸들 · 支付宝 계정 이름 */
    $$('[data-pay-venmo]').forEach(function (el) { el.textContent = venmoId(); });
    $$('[data-pay-venmo-handle]').forEach(function (el) { el.textContent = venmoHandle(); });
    $$('[data-pay-alipay-name]').forEach(function (el) { el.textContent = alipayName(); });

    /* 支付宝 QR 은 필요할 때 한 번만 불러옵니다 */
    if (!krw) loadQrImages();
  }

  /* ---------------------------------------------------------------------
     상품 목록은 data/items.js 에서 불러옵니다.
     (상품 추가·가격 수정은 그 파일만 고치면 됩니다)
     --------------------------------------------------------------------- */
  var STORE_ITEMS = Array.isArray(window.STORE_ITEMS) ? window.STORE_ITEMS : [];

  var PRODUCTS = STORE_ITEMS
    .filter(function (item) { return item.visible !== false; })  /* visible: false 는 사이트에서 숨김 */
    .map(function (item) {
    var images = Array.isArray(item.images) ? item.images : [];
    var cover = images.length ? null : (item.cover || null);

    /* 언어별 값(ko / en / zh / ja)을 한곳에 모읍니다.
       비어 있는 값은 한국어 값을 그대로 씁니다. */
    var loc = {
      ko: { series: item.series || '', title: item.title || '', desc: item.description || '', cover: cover }
    };
    ['en', 'zh', 'ja'].forEach(function (code) {
      var o = item[code] || {};
      var c = null;
      if (cover) {
        c = {};
        Object.keys(cover).forEach(function (k) { c[k] = cover[k]; });
        if (o.cover) Object.keys(o.cover).forEach(function (k) { c[k] = o.cover[k]; });
      }
      loc[code] = {
        series: o.series || loc.ko.series,
        title: o.title || loc.ko.title,
        desc: o.description || loc.ko.desc,
        cover: c
      };
    });

    return {
      id: item.id,
      bundle: item.bundle === true,
      comingSoon: item.comingSoon === true,
      price: Number(item.price) || 0,
      originalPrice: Number(item.originalPrice) || Number(item.price) || 0,
      slides: images,
      cover: cover,
      loc: loc
    };
  });

  /* 배송 방식 — 국내 4종 + 미국 K-Packet + 해외우편(이메일 문의) */
  var SHIPPING = {
    post: { id: 'post', fee: 1500, maxQty: 1 },
    registered: { id: 'registered', fee: 2500, maxQty: 3 },
    cu: { id: 'cu', fee: 2000, maxQty: Infinity },
    parcel: { id: 'parcel', fee: 4000, maxQty: Infinity },
    us: { id: 'us', fee: 0, maxQty: 14 },
    intl: { id: 'intl', fee: 0, maxQty: Infinity }
  };
  /* 화면과 같은 순서 — 낮은 요금부터 (미국 K-Packet은 해외우편 문의 바로 위) */
  var SHIP_IDS = ['post', 'cu', 'registered', 'parcel', 'us', 'intl'];
  /* 우편번호·주소·상세주소를 받는 방식 (미국 K-Packet은 별도 영문 주소 칸을 씁니다) */
  var SHIP_POSTAL_IDS = ['post', 'registered', 'parcel'];

  /* 배송 국가 — 1단계 선택(기본: 한국). 나라마다 쓸 수 있는 배송 방식이 다릅니다.
     한국: 한국 내 주소만 · 미국: 미국 주소만 · 그 외 국가: 해외우편(이메일 문의) */
  var SHIP_COUNTRY_METHODS = {
    kr: ['post', 'cu', 'registered', 'parcel'],
    us: ['us'],
    other: ['intl']
  };
  /* 국가를 바꿨을 때 자동으로 고를 기본 방식 (앞에서부터 쓸 수 있는 것) */
  var SHIP_COUNTRY_DEFAULT = {
    kr: ['registered', 'post', 'cu', 'parcel'],
    us: ['us'],
    other: ['intl']
  };
  var shipCountry = 'kr';

  /* 미국 K-Packet (우체국) — 무게 기준 요금
     무게 = 권당 130g + 포장 100g, 최대 2,000g(14권)
     100g 단위로 올림한 구간의 요금을 씁니다. (우체국 고시 미국 K-Packet 요금, 원) */
  var KPACKET_US = {
    perBookG: 130,
    packagingG: 100,
    maxG: 2000,
    stepG: 100,
    /* index 0 = 100g 구간 … index 19 = 2,000g 구간 */
    rates: [
      8090, 8980, 11060, 13170, 15280, 16910, 18530, 20160, 21780, 23430,
      25780, 28130, 30480, 32810, 35160, 37270, 39350, 41440, 43530, 45690
    ],
    /* 요금표의 달러 참고 환산 — 화면 표시 통화와 상관없이 1 USD = 1,450원 고정 */
    usdRate: 1450
  };

  function kpacketWeight(qty) { return qty * KPACKET_US.perBookG + KPACKET_US.packagingG; }
  function kpacketTierG(qty) {
    var weight = kpacketWeight(qty);
    if (weight > KPACKET_US.maxG) return 0;
    return Math.ceil(weight / KPACKET_US.stepG) * KPACKET_US.stepG;
  }
  function kpacketRateForTier(tierG) {
    var i = Math.round(tierG / KPACKET_US.stepG) - 1;
    return KPACKET_US.rates[i] || 0;
  }
  function usShippingFee(qty) {
    if (qty < 1 || qty > SHIPPING.us.maxQty) return 0;
    return kpacketRateForTier(kpacketTierG(qty));
  }

  /* 여러 권 할인 — 3권마다 2,000원 · 5권마다 3,000원, 가장 유리한 조합으로 계산 */
  /* 지금은 여러 권 할인 없음. 다시 켜려면 예: [{ qty: 5, off: 3000 }, { qty: 3, off: 2000 }] */
  var BUNDLE_RULES = [];

  function shipName(id) { return t('ship.' + id + '.name'); }
  function shipDesc(id) { return t('ship.' + id + '.desc'); }

  var prefersReducedMotion = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  /* 장바구니 상태: id -> 수량 */
  var cart = {};

  var els = {};
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function productById(id) {
    for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
    return null;
  }

  function productLoc(p) {
    return (p.loc && (p.loc[I18N.lang()] || p.loc.ko)) || {};
  }
  function productSeries(p) { return productLoc(p).series || ''; }
  function productTitle(p) { return productLoc(p).title || ''; }
  function productDesc(p) { return productLoc(p).desc || ''; }
  function productCover(p) { return productLoc(p).cover || p.cover; }

  function productLabel(p) {
    var title = productTitle(p);
    return title ? productSeries(p) + ' ' + title : productSeries(p);
  }

  function scrollToEl(node) {
    if (!node || !node.scrollIntoView) return;
    node.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: node === els.intlGuide ? 'start' : 'center' });
  }

  /* ---------------------------------------------------------------------
     1. 상품 카드 렌더링
     --------------------------------------------------------------------- */
  function renderProducts() {
    var grid = els.grid;
    if (!grid) return;
    var html = PRODUCTS.map(function (p) {
      var gallery = Array.isArray(p.slides) ? p.slides : [];
      var cover = productCover(p);
      var hasCoverArt = !gallery.length && !!cover;
      var isGallery = gallery.length > 1;
      var badge = p.comingSoon
        ? '<span class="badge badge-soon">' + esc(t('card.soon')) + '</span>'
        : '';
      var off = Math.round((1 - p.price / p.originalPrice) * 100);
      var label = productLabel(p);

      var dots = gallery.map(function (_, i) {
        return '<button type="button" class="ss-dot' + (i === 0 ? ' is-active' : '') +
          '" data-index="' + i + '" aria-label="' + esc(t('card.ariaDot', { i: i + 1 })) + '"></button>';
      }).join('');

      var nav = isGallery ?
        '<button type="button" class="ss-nav ss-prev" aria-label="' + esc(t('card.ariaPrev')) + '">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 5 8 12 15 19"></polyline></svg>' +
        '</button>' +
        '<button type="button" class="ss-nav ss-next" aria-label="' + esc(t('card.ariaNext')) + '">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 5 16 12 9 19"></polyline></svg>' +
        '</button>' : '';

      var slides = gallery.map(function (src, i) {
        return '<figure class="slide' + (i === 0 ? ' is-active' : '') + '">' +
          '<img src="' + esc(src) + '" alt="' + esc(t('card.alt', { name: label, i: i + 1 })) + '"' +
          (i === 0 ? '' : ' loading="lazy"') + ' decoding="async">' +
          '</figure>';
      }).join('');

      if (hasCoverArt) {
        var lines = String(cover.title || '').split('\n').map(function (line) {
          return '<span>' + esc(line) + '</span>';
        }).join('');
        slides = '<figure class="slide is-active">' +
            '<div class="cover-art cover-art-' + esc(cover.theme || 'paper') + (cover.big ? ' is-big' : '') + '">' +
              '<div class="cover-top"><span class="cover-kicker">' + esc(cover.kicker || '') + '</span></div>' +
              '<div class="cover-mid">' +
                '<p class="cover-title">' + lines + '</p>' +
                (cover.sub ? '<p class="cover-sub">' + esc(cover.sub) + '</p>' : '') +
              '</div>' +
              '<div class="cover-bottom"><span class="cover-note">' + esc(cover.note || t('card.coverNote')) + '</span></div>' +
            '</div>' +
          '</figure>';
      }

      return '' +
        '<article class="card" data-id="' + esc(p.id) + '">' +
          '<div class="card-media">' +
            '<div class="slideshow" data-slideshow role="group" aria-label="' + esc(t('card.group', { name: label })) + '">' +
              badge +
              '<div class="slides">' + slides + '</div>' +
              nav +
              (isGallery ? '<div class="ss-dots">' + dots + '</div>' : '') +
              (isGallery
                ? '<span class="ss-count">1 / ' + gallery.length + '</span>'
                : '<span class="ss-count">' + esc(hasCoverArt ? t('card.cover') : t('card.preview')) + '</span>') +
            '</div>' +
          '</div>' +
          '<div class="card-body">' +
            (productTitle(p) ? '<p class="card-series">' + esc(productSeries(p)) + '</p>' : '') +
            '<h3 class="card-title">' + esc(productTitle(p) || productSeries(p)) + '</h3>' +
            '<p class="card-desc">' + esc(productDesc(p)) + '</p>' +
            '<div class="card-price">' +
              '<span class="price-now">' + won(p.price) + '</span>' +
              (off > 0 ? '<span class="price-was">' + won(p.originalPrice) + '</span>' : '') +
            '</div>' +
            (p.comingSoon
              ? '<div class="card-buy card-buy-soon"><p class="card-soon">' + esc(t('card.soonNote')) + '</p></div>'
              : '<div class="card-buy">' +
                  '<div class="qty">' +
                    '<button type="button" class="qty-btn qty-minus" data-id="' + esc(p.id) + '" aria-label="' + esc(t('card.ariaMinus', { name: label })) + '" disabled>−</button>' +
                    '<span class="qty-value" data-qty-for="' + esc(p.id) + '" aria-live="polite">0</span>' +
                    '<button type="button" class="qty-btn qty-plus" data-id="' + esc(p.id) + '" aria-label="' + esc(t('card.ariaPlus', { name: label })) + '">+</button>' +
                  '</div>' +
                  '<p class="card-picked" data-picked-for="' + esc(p.id) + '"></p>' +
                '</div>') +
          '</div>' +
        '</article>';
    }).join('');

    grid.innerHTML = html;

    $$('.slideshow', grid).forEach(function (node) {
      initSlideshow(node);
    });
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ---------------------------------------------------------------------
     2. 슬라이드쇼 — 권호별 5장, 2초 자동 넘김
     --------------------------------------------------------------------- */
  function initSlideshow(root) {
    var slides = $$('.slide', root);
    var dots = $$('.ss-dot', root);
    var counter = $('.ss-count', root);
    var prev = $('.ss-prev', root);
    var next = $('.ss-next', root);
    var index = 0;
    var timer = null;
    var visible = false;
    var paused = false;
    var total = slides.length;
    var INTERVAL = 2000;

    if (total <= 1) return;

    function show(i) {
      index = (i + total) % total;
      slides.forEach(function (s, n) { s.classList.toggle('is-active', n === index); });
      dots.forEach(function (d, n) {
        d.classList.toggle('is-active', n === index);
        d.setAttribute('aria-current', n === index ? 'true' : 'false');
      });
      if (counter) counter.textContent = (index + 1) + ' / ' + total;
    }

    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    function start() {
      stop();
      if (prefersReducedMotion || paused || !visible) return;
      timer = setInterval(function () { show(index + 1); }, INTERVAL);
    }

    if (prev) prev.addEventListener('click', function () { show(index - 1); start(); });
    if (next) next.addEventListener('click', function () { show(index + 1); start(); });

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        show(parseInt(dot.getAttribute('data-index'), 10) || 0);
        start();
      });
    });

    root.addEventListener('mouseenter', function () { paused = true; stop(); });
    root.addEventListener('mouseleave', function () { paused = false; start(); });
    root.addEventListener('focusin', function () { paused = true; stop(); });
    root.addEventListener('focusout', function () { paused = false; start(); });

    /* 스와이프 */
    var startX = null, startY = null, tracking = false;
    root.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      tracking = true;
    }, { passive: true });
    root.addEventListener('touchend', function (e) {
      if (!tracking || startX === null) return;
      tracking = false;
      var tch = e.changedTouches[0];
      var dx = tch.clientX - startX;
      var dy = tch.clientY - startY;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) show(index + 1); else show(index - 1);
        start();
      }
      startX = startY = null;
    }, { passive: true });

    /* 화면에 보일 때만 재생 */
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          visible = entry.isIntersecting;
          if (visible) start(); else stop();
        });
      }, { threshold: 0.25 });
      io.observe(root);
    } else {
      visible = true;
      start();
    }

    /* 탭이 백그라운드일 때 정지 */
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else start();
    });
  }

  /* ---------------------------------------------------------------------
     3. 장바구니 · 금액 계산
     --------------------------------------------------------------------- */
  function totalQty() {
    return Object.keys(cart).reduce(function (sum, id) { return sum + cart[id]; }, 0);
  }

  function subtotal() {
    return Object.keys(cart).reduce(function (sum, id) {
      var p = productById(id);
      return p ? sum + p.price * cart[id] : sum;
    }, 0);
  }

  function selectedShippingId() {
    var checked = $('input[name="shipping"]:checked');
    return checked ? checked.value : null;
  }

  function shippingFee() {
    var id = selectedShippingId();
    if (!id) return 0;
    var ship = SHIPPING[id];
    if (!ship) return 0;
    if (totalQty() < 1) return 0;
    if (totalQty() > ship.maxQty) return 0;
    if (id === 'us') return usShippingFee(totalQty());
    return ship.fee;
  }

  /* 여러 권 할인 대상 권수 (장, 장, 장.처럼 bundle: true 인 상품만) */
  function bundleQty() {
    return PRODUCTS.reduce(function (sum, p) {
      return p.bundle ? sum + (cart[p.id] || 0) : sum;
    }, 0);
  }

  /* 3권 2,000원 · 5권 3,000원을 가장 유리하게 조합한 할인 금액 */
  function bundleDiscount() {
    var qty = bundleQty();
    if (qty < 3) return 0;
    var best = [0];
    for (var n = 1; n <= qty; n++) {
      var value = best[n - 1] || 0;
      BUNDLE_RULES.forEach(function (rule) {
        if (n >= rule.qty) value = Math.max(value, (best[n - rule.qty] || 0) + rule.off);
      });
      best[n] = value;
    }
    return Math.min(best[qty], subtotal());
  }

  function payableItems() { return subtotal() - bundleDiscount(); }

  function grandTotal() { return payableItems() + shippingFee(); }

  function setQty(id, qty) {
    var picked = productById(id);
    if (!picked || picked.comingSoon) return;  /* 오픈 예정 권호는 담기지 않습니다 */
    var hadShipping = !!selectedShippingId();
    var next = Math.max(0, Math.min(99, qty));
    if (next === 0) delete cart[id]; else cart[id] = next;
    updateAll();
    /* 처음 담아 배송 방식이 비어 있었다면 지금 국가의 기본 방식으로 채워 요약 금액을 바로 맞춥니다 */
    if (!hadShipping && !selectedShippingId() && totalQty() > 0) {
      if (selectDefaultShippingForCountry()) updateAll();
    }
  }

  function updateAll() {
    applyBank();
    applyPayMethod();
    updateCards();
    updatePrices();
    updateShippingState();
    updatePostAgree();
    updateSummary();
    updateCartBar();
    updateAddressBlocks();
  }

  /* 일반우편을 고를 때만 '분실·파손 책임' 동의 칸을 보입니다.
     다른 방식으로 바꾸면 칸을 숨기고 체크도 풀어, 동의가 따라가지 않게 합니다. */
  function updatePostAgree() {
    var wrap = els.postAgreeWrap;
    if (!wrap) return;
    var on = selectedShippingId() === 'post';
    wrap.hidden = !on;
    if (!on) {
      if (els.postAgree) els.postAgree.checked = false;
      if (els.errPostAgree) { els.errPostAgree.textContent = ''; els.errPostAgree.hidden = true; }
    }
  }

  function applyBank() {
    var bankLabel = document.getElementById('bank-label');
    if (bankLabel) bankLabel.textContent = bankName();
    var bankAccount = document.getElementById('bank-account');
    if (bankAccount) bankAccount.textContent = BANK.account;
    var holder = document.getElementById('bank-holder');
    if (holder) holder.textContent = bankHolder();
    if (els.payBank) els.payBank.textContent = bankLine();
  }

  function updateCards() {
    PRODUCTS.forEach(function (p) {
      if (p.comingSoon) return;
      var q = cart[p.id] || 0;
      var valueEl = $('[data-qty-for="' + p.id + '"]');
      var minusEl = $('.qty-minus[data-id="' + p.id + '"]');
      var plusEl = $('.qty-plus[data-id="' + p.id + '"]');
      var pickedEl = $('[data-picked-for="' + p.id + '"]');
      var card = $('.card[data-id="' + p.id + '"]');
      if (valueEl) valueEl.textContent = q;
      if (minusEl) minusEl.disabled = q <= 0;
      if (plusEl) plusEl.disabled = q >= 99;
      if (pickedEl) pickedEl.textContent = q > 0 ? t('card.picked', { n: q }) : '';
      if (card) card.classList.toggle('is-picked', q > 0);
    });
  }

  /* 통화를 바꾸면 카드의 가격도 그 통화로 다시 씁니다. */
  function updatePrices() {
    PRODUCTS.forEach(function (p) {
      var card = $('.card[data-id="' + p.id + '"]');
      if (!card) return;
      var now = $('.price-now', card);
      var was = $('.price-was', card);
      if (now) now.textContent = won(p.price);
      if (was) was.textContent = won(p.originalPrice);
    });
  }

  /* ------------------------- 배송 국가 ------------------------- */
  function methodAvailable(id) {
    var ship = SHIPPING[id];
    if (!ship) return false;
    var qty = totalQty();
    return qty >= 1 && qty <= ship.maxQty;
  }

  function setShipCountry(country, options) {
    var code = SHIP_COUNTRY_METHODS[country] ? country : 'kr';
    var opts = options || {};
    shipCountry = code;
    $$('[data-ship-group]').forEach(function (group) {
      group.hidden = group.getAttribute('data-ship-group') !== code;
    });
    $$('input[name="ship-country"]').forEach(function (input) {
      input.checked = input.value === code;
      var option = input.closest('.country-option');
      if (option) option.classList.toggle('is-selected', input.value === code);
    });
    document.documentElement.setAttribute('data-ship-country', code);
    if (opts.select !== false) selectDefaultShippingForCountry();
    if (opts.update !== false) updateAll();
  }

  /* 지금 국가에서 쓸 수 있는 기본 배송 방식을 고릅니다.
     이미 그 국가의 쓸 수 있는 방식을 골랐다면 그대로 둡니다. */
  function selectDefaultShippingForCountry() {
    var allowed = SHIP_COUNTRY_METHODS[shipCountry] || [];
    var current = selectedShippingId();
    if (current && allowed.indexOf(current) !== -1 && methodAvailable(current)) return true;
    var order = SHIP_COUNTRY_DEFAULT[shipCountry] || [];
    for (var i = 0; i < order.length; i++) {
      if (!methodAvailable(order[i])) continue;
      var input = $('input[name="shipping"][value="' + order[i] + '"]');
      if (input) { input.checked = true; return true; }
    }
    /* 쓸 수 있는 방식이 없으면 이 국가의 선택을 모두 풉니다 */
    allowed.forEach(function (id) {
      var input = $('input[name="shipping"][value="' + id + '"]');
      if (input) input.checked = false;
    });
    return false;
  }

  function updateShippingState() {
    var qty = totalQty();
    var current = selectedShippingId();
    var message = '';

    SHIP_IDS.forEach(function (id) {
      var ship = SHIPPING[id];
      var label = $('.ship-option[data-ship="' + id + '"]');
      if (!label) return;
      var input = $('input', label);
      var desc = $('[data-desc]', label);
      var blocked = qty < 1 || qty > ship.maxQty;
      label.classList.toggle('is-disabled', blocked);
      if (input) input.disabled = blocked;
      if (desc) {
        if (qty < 1) {
          desc.textContent = t('ship.need');
        } else if (qty > ship.maxQty) {
          desc.textContent = id === 'us'
            ? t('ship.us.over', { maxText: copyCount(ship.maxQty), qtyText: copyCount(qty) })
            : t('ship.max', {
                name: shipName(id), max: ship.maxQty, qty: qty,
                maxText: copyCount(ship.maxQty), qtyText: copyCount(qty)
              });
        } else if (id === 'us') {
          desc.textContent = t('ship.us.descDynamic', {
            qty: qty, qtyText: copyCount(qty),
            weight: kpacketWeight(qty), tier: kpacketTierG(qty)
          });
        } else {
          desc.textContent = shipDesc(id);
        }
      }
      /* 미국 K-Packet: 담은 권수에 맞는 요금을 바로 보여 줍니다 */
      if (id === 'us') {
        var feeEl = $('[data-us-fee]', label);
        if (feeEl) {
          var calculated = !blocked && qty >= 1;
          feeEl.textContent = calculated
            ? won(usShippingFee(qty))
            : t('ship.us.feeFrom', { fee: won(KPACKET_US.rates[0]) });
          feeEl.classList.toggle('is-calculated', calculated);
        }
      }
      label.classList.toggle('is-selected', current === id && !blocked);
      if (current === id && blocked) {
        if (qty > ship.maxQty) {
          message = id === 'us'
            ? t('ship.us.off', {
                qty: qty, name: shipName(id), qtyText: copyCount(qty), maxText: copyCount(ship.maxQty)
              })
            : t('ship.off', { qty: qty, name: shipName(id), qtyText: copyCount(qty) });
        }
        if (input) input.checked = false;
        label.classList.remove('is-selected');
      }
    });

    var note = els.errShipping;
    if (note) {
      if (message) { note.textContent = message; note.hidden = false; }
      else { note.textContent = ''; note.hidden = true; }
    }
  }

  function updateAddressBlocks() {
    var id = selectedShippingId();
    var postal = SHIP_POSTAL_IDS.indexOf(id) !== -1;
    if (els.postalFields) els.postalFields.hidden = !postal;
    if (els.cuFields) els.cuFields.hidden = id !== 'cu';
    if (els.usFields) els.usFields.hidden = id !== 'us';
    updateIntlState(id === 'intl');
    renderUsRatePanel();
  }

  /* ---------------------------------------------------------------------
     4-0. 미국 K-Packet 요금 기준 (접이식 details 안)
     무게 계산 공식 · 지금 장바구니의 무게와 구간 · 무게별 요금표(KRW·USD)
     --------------------------------------------------------------------- */
  function usdAt1450(krw) {
    var value = krw / KPACKET_US.usdRate;
    return '$' + value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function krwWithWon(n) {
    return '₩' + Number(n).toLocaleString('en-US');
  }

  function renderUsRatePanel() {
    var hosts = $$('[data-us-rate-body]');
    if (!hosts.length) return;
    var qty = totalQty();
    var currentTier = qty > 0 && qty <= SHIPPING.us.maxQty ? kpacketTierG(qty) : 0;

    var html = '';
    html += '<p class="us-rate-formula">' + esc(t('ship.us.rateFormula')) + '</p>';

    if (qty > 0 && qty <= SHIPPING.us.maxQty) {
      html += '<p class="us-rate-current">' + esc(t('ship.us.rateCurrent', {
        n: qty,
        weight: kpacketWeight(qty),
        tier: currentTier,
        fee: won(kpacketRateForTier(currentTier))
      })) + '</p>';
    } else if (qty > SHIPPING.us.maxQty) {
      html += '<p class="us-rate-current is-over">' + esc(t('ship.us.rateCurrentOver', { qtyText: copyCount(qty) })) + '</p>';
    } else {
      html += '<p class="us-rate-current is-empty">' + esc(t('ship.us.rateCurrentNone')) + '</p>';
    }

    var rows = KPACKET_US.rates.map(function (rate, i) {
      var tier = (i + 1) * KPACKET_US.stepG;
      return '<tr' + (tier === currentTier ? ' class="is-current"' : '') + '>' +
        '<td>≤ ' + tier.toLocaleString('en-US') + 'g</td>' +
        '<td>' + krwWithWon(rate) + '</td>' +
        '<td>' + usdAt1450(rate) + '</td>' +
      '</tr>';
    }).join('');

    html += '<div class="us-rate-table-wrap">' +
      '<table class="us-rate-table">' +
        '<caption>' + esc(t('ship.us.rateTableTitle')) +
          '<span class="us-rate-caption">' + esc(t('ship.us.rateCaption')) + '</span>' +
        '</caption>' +
        '<thead><tr>' +
          '<th scope="col">' + esc(t('ship.us.thWeight')) + '</th>' +
          '<th scope="col">KRW</th>' +
          '<th scope="col">USD</th>' +
        '</tr></thead>' +
        '<tbody>' + rows + '</tbody>' +
      '</table>' +
    '</div>';
    html += '<p class="us-rate-note">' + esc(t('ship.us.rateNote')) + '</p>';
    html += '<p class="us-rate-note">' + esc(t('ship.us.rateMaxNote')) + '</p>';

    hosts.forEach(function (host) { host.innerHTML = html; });
  }

  /* ---------------------------------------------------------------------
     4-1. 주소 검색 — 다음/카카오 우편번호 서비스
     무료·API 키 없음. 한국어 화면에서만 켜고, 다른 언어는 지금처럼
     우편번호와 주소를 직접 적습니다. (개인정보는 브라우저 안에서만 씁니다)
     --------------------------------------------------------------------- */
  var POSTCODE_SRC = 'https://t1.kakaocdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js';
  var postcodeLoading = null;
  var addressManual = false;

  function addressSearchAvailable() { return I18N.lang() === 'ko'; }

  function loadPostcodeScript() {
    if (window.daum && window.daum.Postcode) return Promise.resolve();
    if (postcodeLoading) return postcodeLoading;
    postcodeLoading = new Promise(function (resolve, reject) {
      var script = document.createElement('script');
      script.src = POSTCODE_SRC;
      script.async = true;
      script.onload = function () {
        if (window.daum && window.daum.Postcode) resolve();
        else reject(new Error('postcode_unavailable'));
      };
      script.onerror = function () { reject(new Error('postcode_load_failed')); };
      document.head.appendChild(script);
    }).catch(function (err) {
      postcodeLoading = null;
      throw err;
    });
    return postcodeLoading;
  }

  /* 한국어: 우편번호·주소는 검색으로만 채워지고(잠금), 필요하면 직접 입력으로 풉니다.
     다른 언어: 처음부터 직접 입력. */
  function syncAddressMode() {
    var ko = addressSearchAvailable();
    var locked = ko && !addressManual;
    if (els.findAddress) els.findAddress.hidden = !ko;
    if (els.postcode) {
      els.postcode.readOnly = locked;
      if (ko) els.postcode.setAttribute('maxlength', '5');
      else els.postcode.removeAttribute('maxlength');
      els.postcode.setAttribute('inputmode', ko ? 'numeric' : 'text');
    }
    if (els.address) els.address.readOnly = locked;
    if (els.addressManual) els.addressManual.hidden = !ko || addressManual;
  }

  function setPostcodeNote(message, isError) {
    var note = els.postcodeModalNote;
    if (!note) return;
    note.textContent = message || '';
    note.hidden = !message;
    note.classList.toggle('is-error', !!isError);
  }

  function openAddressSearch() {
    if (!els.postcodeModal) return;
    if (els.postcodeLayer) els.postcodeLayer.innerHTML = '';
    setPostcodeNote(t('form.addressLoading'), false);
    if (typeof els.postcodeModal.showModal === 'function') {
      if (!els.postcodeModal.open) els.postcodeModal.showModal();
    } else {
      els.postcodeModal.setAttribute('open', '');
    }

    loadPostcodeScript().then(function () {
      embedPostcode();
    }).catch(function () {
      setPostcodeNote(t('form.addressLoadError'), true);
      /* 검색을 못 불러오면 직접 입력으로 넘어갈 수 있게 풀어 둡니다 */
      addressManual = true;
      syncAddressMode();
    });
  }

  function embedPostcode() {
    if (!window.daum || !window.daum.Postcode || !els.postcodeLayer) return;
    els.postcodeLayer.innerHTML = '';
    var widget = new window.daum.Postcode({
      /* 에디터 H 팔레트 — 소프트 화이트 · 연브라운 · 소프트 블랙 */
      theme: {
        bgColor: '#FAF8F4',
        searchBgColor: '#F4F0E8',
        contentBgColor: '#FAF8F4',
        pageBgColor: '#EFE9DE',
        textColor: '#201E1B',
        queryTextColor: '#3C372F',
        postcodeTextColor: '#A8321F',
        emphTextColor: '#8C7A65',
        outlineColor: '#C9BCA7'
      },
      width: '100%',
      height: '100%',
      oncomplete: function (data) { applyAddressData(data); }
    });
    widget.embed(els.postcodeLayer);
    setPostcodeNote('', false);
  }

  function applyAddressData(data) {
    if (!data || !els.postcode || !els.address) return;
    var zone = String(data.zonecode || data.postcode || '').replace(/[^0-9]/g, '').slice(0, 5);
    var road = data.userSelectedType === 'J' ? data.jibunAddress : data.roadAddress;
    var base = String(road || data.roadAddress || data.jibunAddress || data.address || '').trim();
    var building = String(data.buildingName || '').trim();
    if (building && base.indexOf(building) === -1) base += ' (' + building + ')';

    els.postcode.value = zone;
    els.address.value = base;
    if (els.address2) els.address2.value = '';
    clearPostcodeError();
    closeAddressSearch();
    if (els.address2) { try { els.address2.focus(); } catch (e) { /* 무시 */ } }
  }

  function closeAddressSearch() {
    if (!els.postcodeModal) return;
    if (els.postcodeModal.open && typeof els.postcodeModal.close === 'function') {
      els.postcodeModal.close();
    } else {
      els.postcodeModal.removeAttribute('open');
    }
    if (els.postcodeLayer) els.postcodeLayer.innerHTML = '';
  }

  function clearPostcodeError() {
    if (els.postcode) {
      var wrap = els.postcode.closest('.field');
      if (wrap) wrap.classList.remove('has-error');
    }
    setError('Address', '');
  }

  /* ---------------------------------------------------------------------
     4-2. 미국 ZIP 자동 채우기 — 5자리 ZIP을 넣으면 Zippopotam.us(무료, 키 없음)로
     도시(City)와 주(State)를 채웁니다. 실패하면 직접 고를 수 있게 그대로 둡니다.
     --------------------------------------------------------------------- */
  var US_ZIP_API = 'https://api.zippopotam.us/us/';
  var usZipLookup = { seq: 0, lastZip: '', controller: null };

  function setUsZipStatus(message, isError) {
    var node = els.usZipStatus;
    if (!node) return;
    node.textContent = message || '';
    node.hidden = !message;
    node.classList.toggle('is-error', !!isError);
  }

  function lookupUsZip() {
    if (!els.usZip) return;
    var zip = String(els.usZip.value || '').replace(/[^0-9]/g, '').slice(0, 5);
    if (zip.length !== 5) {
      if (usZipLookup.lastZip) { usZipLookup.lastZip = ''; setUsZipStatus('', false); }
      return;
    }
    if (zip === usZipLookup.lastZip) return;
    usZipLookup.lastZip = zip;
    var seq = ++usZipLookup.seq;
    if (usZipLookup.controller) { try { usZipLookup.controller.abort(); } catch (e) { /* 무시 */ } }
    var controller = null;
    try { controller = new AbortController(); usZipLookup.controller = controller; } catch (e) { controller = null; }

    setUsZipStatus(t('form.usZipLooking'), false);

    fetch(US_ZIP_API + encodeURIComponent(zip), {
      method: 'GET',
      mode: 'cors',
      signal: controller ? controller.signal : undefined
    })
      .then(function (res) {
        if (!res.ok) throw new Error('zip_not_found');
        return res.json();
      })
      .then(function (data) {
        if (seq !== usZipLookup.seq) return;
        var place = data && data.places && data.places[0];
        if (!place) throw new Error('zip_not_found');
        var city = String(place['place name'] || '').trim();
        var state = String(place['state abbreviation'] || '').trim().toUpperCase();
        if (city && els.usCity) {
          els.usCity.value = city;
          setError('UsCity', '');
        }
        if (state && els.usState) {
          var exists = $$('option', els.usState).some(function (opt) { return opt.value === state; });
          if (exists) {
            els.usState.value = state;
            setError('UsState', '');
          }
        }
        if (seq !== usZipLookup.seq) return;
        setUsZipStatus(t('form.usZipFilled'), false);
      })
      .catch(function (err) {
        if (seq !== usZipLookup.seq) return;
        if (err && err.name === 'AbortError') return;
        setUsZipStatus(t('form.usZipNotFound'), true);
      });
  }

  /* 해외우편: 국내 주소·무통장입금 주문서를 감추고 이메일 안내 상자를 보여 줍니다 */
  function updateIntlState(on) {
    if (els.intlGuide) els.intlGuide.hidden = !on;
    (els.domesticOnly || []).forEach(function (node) { node.hidden = on; });
    if (on) renderIntlCart();
  }

  function intlItems() {
    return PRODUCTS.filter(function (p) { return (cart[p.id] || 0) > 0; });
  }

  function renderIntlCart() {
    var items = intlItems();
    if (els.intlCartList) {
      els.intlCartList.innerHTML = items.length
        ? items.map(function (p) {
            return '<li><span>' + esc(productLabel(p)) + ' ×' + cart[p.id] + '</span>' +
              '<span>' + won(p.price * cart[p.id]) + '</span></li>';
          }).join('')
        : '<li class="intl-cart-empty">' + esc(t('intl.cartEmpty')) + '</li>';
    }
    updateMailto(items);
  }

  /* 메일 앱으로 열기 — 제목·본문에 담은 권호와 수량을 채웁니다 */
  function updateMailto(items) {
    if (!els.intlMail) return;
    items = items || intlItems();
    if (!items.length) {
      els.intlMail.setAttribute('href', 'mailto:' + CONTACT_EMAIL);
      els.intlMail.setAttribute('aria-disabled', 'true');
      return;
    }
    els.intlMail.removeAttribute('aria-disabled');
    var lines = items.map(function (p) {
      return t('intl.itemLine', { name: productLabel(p), qty: cart[p.id] });
    }).join('\n');
    var subject = t('intl.mailSubject', {
      items: items.map(function (p) { return productTitle(p) + ' ×' + cart[p.id]; }).join(', ')
    });
    var body = t('intl.mailBody', {
      lines: lines,
      qty: t('summary.count', { n: totalQty() }),
      subtotal: won(subtotal())
    });
    els.intlMail.setAttribute('href', 'mailto:' + CONTACT_EMAIL +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body));
  }

  function updateSummary() {
    var items = intlItems();
    var html = items.length
      ? items.map(function (p) {
          return '<li>' +
            '<span class="summary-item-name">' + esc(productLabel(p)) + ' <span class="summary-item-qty">×' + cart[p.id] + '</span></span>' +
            '<span class="summary-item-amount">' + won(p.price * cart[p.id]) + '</span>' +
            '</li>';
        }).join('')
      : '<li class="summary-empty">' + esc(t('summary.empty')) + '</li>';

    var discount = bundleDiscount();
    if (els.summaryItems) els.summaryItems.innerHTML = html;
    if (els.sumSubtotal) els.sumSubtotal.textContent = won(subtotal());
    if (els.sumDiscountRow) els.sumDiscountRow.hidden = discount <= 0;
    if (els.sumDiscount) els.sumDiscount.textContent = '-' + won(discount);
    if (els.sumShipping) {
      var shipId = selectedShippingId();
      if (shipId === 'intl') els.sumShipping.textContent = t('summary.shipQuoted');
      else if (!shipId) els.sumShipping.textContent = t('summary.shipNone');
      else els.sumShipping.textContent = shippingFee() > 0 ? won(shippingFee()) : '—';
    }
    if (els.sumTotal) els.sumTotal.textContent = won(grandTotal());
    if (els.sumCount) els.sumCount.textContent = t('summary.count', { n: totalQty() });
    if (els.submitTotal) els.submitTotal.textContent = won(grandTotal());

    /* 입금 확인 블록 */
    if (els.payTotal) els.payTotal.textContent = won(grandTotal());
    if (els.payBreakdown) {
      if (selectedShippingId() === 'intl') {
        els.payBreakdown.textContent = t('summary.shipQuoted');
      } else if (discount > 0) {
        els.payBreakdown.textContent = t('form.payBreakdownSale', {
          gross: won(subtotal()), discount: won(discount), ship: won(shippingFee())
        });
      } else if (shippingFee() > 0) {
        els.payBreakdown.textContent = t('form.payBreakdown', { sub: won(subtotal()), ship: won(shippingFee()) });
      } else {
        els.payBreakdown.textContent = t('form.payBreakdownNone', { sub: won(subtotal()), ship: won(0) });
      }
    }
    if (els.agreeAmount) els.agreeAmount.textContent = won(grandTotal());
    /* 카드 결제는 카드 수수료 3%를 더한 금액 (서버 STRIPE_FEE_RATE 와 같게) */
    if (els.stripeTotal) els.stripeTotal.textContent = won(Math.round(grandTotal() * 1.03));
  }

  function updateCartBar() {
    if (!els.cartBar) return;
    var show = totalQty() > 0 && !els.confirmVisible;
    els.cartBar.hidden = !show;
    document.body.classList.toggle('has-cart-bar', show);
    if (els.barQty) els.barQty.textContent = t('bar.qty', { n: totalQty() });
    if (els.barTotal) els.barTotal.textContent = won(totalQty() > 0 ? grandTotal() : 0);
    positionCartBar();
  }

  /* ---------------------------------------------------------------------
     4. 입력 검증
     --------------------------------------------------------------------- */
  function setError(key, message) {
    var node = els['err' + key];
    if (node) {
      node.textContent = message || '';
      node.hidden = !message;
    }
    var field = el(key);
    if (field) {
      var wrap = field.closest('.field');
      if (wrap) wrap.classList.toggle('has-error', !!message);
    }
  }

  function el(key) {
    var map = {
      Postcode: 'postcode', Address: 'address', Cu: 'cu-store', Name: 'name', Phone: 'phone', Email: 'email',
      UsRecipient: 'us-recipient', UsAddress: 'us-address', UsCity: 'us-city', UsState: 'us-state', UsZip: 'us-zip'
    };
    return document.getElementById(map[key] || key.toLowerCase());
  }

  function digits(str) { return String(str || '').replace(/[^0-9]/g, ''); }

  function validate(options) {
    var opts = options || {};
    var stripePay = opts.stripe === true;   /* Stripe 카드 결제 — 입금자명·보낸 날·'보냈어요' 체크는 받지 않습니다 */
    var pgPay = opts.pg === true;           /* 포트원 카드 결제 — 입금자명·입금일·'입금했어요' 대신 이메일을 반드시 받습니다 */
    var ok = true;
    var firstBad = null;

    setError('Name', '');
    setError('Phone', '');
    setError('Email', '');
    setError('Shipping', '');
    setError('Address', '');
    setError('Cu', '');
    setError('UsRecipient', '');
    setError('UsAddress', '');
    setError('UsCity', '');
    setError('UsState', '');
    setError('UsZip', '');
    if (els.postcode) {
      var pcWrap0 = els.postcode.closest('.field');
      if (pcWrap0) pcWrap0.classList.remove('has-error');
    }
    setError('Form', '');
    if (els.errPostAgree) { els.errPostAgree.textContent = ''; els.errPostAgree.hidden = true; }
    if (els.errConsent) { els.errConsent.textContent = ''; els.errConsent.hidden = true; }
    if (els.consentWrap) els.consentWrap.classList.remove('is-error');
    if (els.errDepositor) { els.errDepositor.textContent = ''; els.errDepositor.hidden = true; }
    if (els.errDeposit) { els.errDeposit.textContent = ''; els.errDeposit.hidden = true; }
    if (els.depositor) { var dw = els.depositor.closest('.field'); if (dw) dw.classList.remove('has-error'); }
    if (els.depositDate) { var ddw = els.depositDate.closest('.field'); if (ddw) ddw.classList.remove('has-error'); }

    var name = els.name.value.trim();
    if (!name) { setError('Name', t('errors.name')); ok = false; firstBad = firstBad || els.name; }

    var phone = digits(els.phone.value);
    if (!phone) { setError('Phone', t('errors.phone')); ok = false; firstBad = firstBad || els.phone; }
    else if (phone.length < 9 || phone.length > 11) {
      setError('Phone', t('errors.phoneFormat')); ok = false; firstBad = firstBad || els.phone;
    }

    var email = els.email.value.trim();
    if (!email && pgPay) {
      /* KG이니시스 PC 결제는 구매자 이메일이 필수입니다 */
      setError('Email', t('errors.emailRequired')); ok = false; firstBad = firstBad || els.email;
    } else if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError('Email', t('errors.email')); ok = false; firstBad = firstBad || els.email;
    } else if (els.emailNotify && els.emailNotify.checked && !email) {
      /* 이메일 알림을 고른 경우에는 이메일을 반드시 적어야 합니다 */
      setError('Email', t('errors.emailNotify')); ok = false; firstBad = firstBad || els.email;
    }

    var shipId = selectedShippingId();
    if (!shipId) {
      setError('Shipping', totalQty() < 1 ? t('errors.itemFirst') : t('errors.shipPick'));
      ok = false;
      firstBad = firstBad || $('.ship-options');
    } else if (totalQty() > SHIPPING[shipId].maxQty) {
      setError('Shipping', t('errors.shipMatch')); ok = false;
    }

    /* 일반우편: 분실·파손 시 보상·재발송이 어렵다는 동의를 받았는지 */
    if (shipId === 'post' && els.postAgree && !els.postAgree.checked) {
      if (els.errPostAgree) { els.errPostAgree.textContent = t('errors.postAgree'); els.errPostAgree.hidden = false; }
      ok = false;
      firstBad = firstBad || els.postAgree;
    }

    if (SHIP_POSTAL_IDS.indexOf(shipId) !== -1) {
      var postcode = els.postcode.value.trim();
      var address = els.address.value.trim();
      if (!postcode) {
        setError('Address', t('errors.postcode'));
        ok = false; firstBad = firstBad || els.postcode;
      } else if (addressSearchAvailable() && !/^\d{5}$/.test(postcode)) {
        /* 한국 주소는 5자리 우편번호입니다 */
        setError('Address', t('errors.postcodeFormat'));
        var pcWrap = els.postcode.closest('.field');
        if (pcWrap) pcWrap.classList.add('has-error');
        ok = false; firstBad = firstBad || els.postcode;
      } else if (!address) {
        setError('Address', t('errors.address'));
        ok = false; firstBad = firstBad || els.address;
      }
      setError('Postcode', '');
    }

    if (shipId === 'cu') {
      if (!els.cuStore.value.trim()) {
        setError('Cu', t('errors.cu')); ok = false; firstBad = firstBad || els.cuStore;
      }
    }

    /* 미국 K-Packet: 영문 주소 (받는 분 · 주소 · 도시 · 주 · ZIP) */
    if (shipId === 'us') {
      var usRecipient = els.usRecipient ? els.usRecipient.value.trim() : '';
      var usAddress = els.usAddress ? els.usAddress.value.trim() : '';
      var usCity = els.usCity ? els.usCity.value.trim() : '';
      var usState = els.usState ? els.usState.value.trim() : '';
      var usZip = els.usZip ? els.usZip.value.trim() : '';
      if (!usRecipient) { setError('UsRecipient', t('errors.usRecipient')); ok = false; firstBad = firstBad || els.usRecipient; }
      if (!usAddress) { setError('UsAddress', t('errors.usAddress')); ok = false; firstBad = firstBad || els.usAddress; }
      if (!usCity) { setError('UsCity', t('errors.usCity')); ok = false; firstBad = firstBad || els.usCity; }
      if (!usState) { setError('UsState', t('errors.usState')); ok = false; firstBad = firstBad || els.usState; }
      if (!usZip) {
        setError('UsZip', t('errors.usZip')); ok = false; firstBad = firstBad || els.usZip;
      } else if (!/^\d{5}(-\d{4})?$/.test(usZip)) {
        setError('UsZip', t('errors.usZipFormat')); ok = false; firstBad = firstBad || els.usZip;
      }
    }

    /* 제작·교환·환불·변경/취소 안내 동의 — KRW·USD·RMB 모든 결제 방식에서 필수 */
    if (els.consent && !els.consent.checked) {
      if (els.errConsent) { els.errConsent.textContent = t('errors.consent'); els.errConsent.hidden = false; }
      if (els.consentWrap) els.consentWrap.classList.add('is-error');
      ok = false;
      firstBad = firstBad || els.consent;
    }

    if (!stripePay && !pgPay) {
      if (!els.depositor.value.trim()) {
        if (els.errDepositor) { els.errDepositor.textContent = t('errors.depositor'); els.errDepositor.hidden = false; }
        var dw2 = els.depositor.closest('.field'); if (dw2) dw2.classList.add('has-error');
        ok = false; firstBad = firstBad || els.depositor;
      }

      if (!els.depositDate.value) {
        if (els.errDeposit) { els.errDeposit.textContent = t('errors.depositDate'); els.errDeposit.hidden = false; }
        var ddw2 = els.depositDate.closest('.field'); if (ddw2) ddw2.classList.add('has-error');
        ok = false; firstBad = firstBad || els.depositDate;
      }

      if (!els.agree.checked) {
        setError('Form', t('errors.agree'));
        ok = false;
        firstBad = firstBad || els.agree;
      }
    }

    if (firstBad && firstBad.scrollIntoView) {
      firstBad.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
      if (firstBad.focus) try { firstBad.focus({ preventScroll: true }); } catch (e) {}
    }

    return ok;
  }

  /* ---------------------------------------------------------------------
     5. 주문 전송
     --------------------------------------------------------------------- */
  function pad2(n) { return n < 10 ? '0' + n : String(n); }

  function orderNumber() {
    var now = new Date();
    var ymd = String(now.getFullYear()) + pad2(now.getMonth() + 1) + pad2(now.getDate());
    var rand = String(Math.floor(Math.random() * 9000) + 1000);
    return 'EH-' + ymd + '-' + rand;
  }

  function stamp(date) {
    return date.getFullYear() + '-' + pad2(date.getMonth() + 1) + '-' + pad2(date.getDate()) +
      ' ' + pad2(date.getHours()) + ':' + pad2(date.getMinutes());
  }

  /* ---------------------------------------------------------------------
     날짜 표시 — Apps Script(doGet)가 시트의 날짜 칸을 그대로 돌려주면
     "Thu Dec 17 2026 00:00:00 GMT+0900 (Korean Standard Time)" 나
     "2026-12-16T15:00:00.000Z" 처럼 옵니다. 화면과 날짜 조회가 쓰는
     "YYYY-MM-DD HH:MM" (한국 시간) 으로 맞춥니다. (Code.gs 는 그대로 둡니다)
     --------------------------------------------------------------------- */
  var KST_OFFSET_MS = 9 * 60 * 60 * 1000;
  var MONTH_INDEX = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };

  function kstStamp(date) {
    var d = new Date(date.getTime() + KST_OFFSET_MS);
    return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate()) +
      ' ' + pad2(d.getUTCHours()) + ':' + pad2(d.getUTCMinutes());
  }

  function fmtDateTime(value) {
    var s = String(value === null || value === undefined ? '' : value).trim();
    if (!s) return '';
    /* 이미 "YYYY-MM-DD" / "YYYY-MM-DD HH:MM" 이면 그대로 */
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    if (/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}$/.test(s)) return s.replace('T', ' ');

    /* 시트가 Date 객체로 돌려준 경우: "Thu Dec 17 2026 00:00:00 GMT+0900 (...)" */
    var m = s.match(/^(?:[A-Za-z]{3},?\s+)?([A-Za-z]{3})\s+(\d{1,2})\s+(\d{4})\s+(\d{2}):(\d{2})(?::(\d{2}))?(?:\s+GMT([+-])(\d{2}):?(\d{2}))?/);
    if (m && MONTH_INDEX[m[1]] !== undefined) {
      /* GMT 표기가 없으면 한국 시간으로 적힌 값으로 봅니다 */
      var offsetMin = m[7] ? (m[7] === '-' ? -1 : 1) * (Number(m[8]) * 60 + Number(m[9] || 0)) : 540;
      var ms = Date.UTC(Number(m[3]), MONTH_INDEX[m[1]], Number(m[2]), Number(m[4]), Number(m[5]), Number(m[6] || 0)) -
        offsetMin * 60000;
      return kstStamp(new Date(ms));
    }

    /* ISO 문자열 ("2026-12-16T15:00:00.000Z" 등) */
    var d = new Date(s);
    if (!isNaN(d.getTime())) return kstStamp(d);

    var head = s.slice(0, 10);
    return /^\d{4}-\d{2}-\d{2}$/.test(head) ? head : s;
  }

  /* 날짜만 (YYYY-MM-DD) — 조회의 날짜 조건 비교용 */
  function fmtDate(value) { return fmtDateTime(value).slice(0, 10); }

  /* 화면에 쓸 값 — 비어 있으면 — */
  function shownDate(value) { return fmtDateTime(value) || '—'; }

  /* 미국 K-Packet 배송지 — 영문 주소를 한 줄로 정리합니다.
     예: Haena Yoo, 123 Main St, Apt 4, Los Angeles, CA 90001 */
  function usDropoffText() {
    var recipient = els.usRecipient ? els.usRecipient.value.trim() : '';
    var street = els.usAddress ? els.usAddress.value.trim() : '';
    var line2 = els.usAddress2 ? els.usAddress2.value.trim() : '';
    var city = els.usCity ? els.usCity.value.trim() : '';
    var state = els.usState ? els.usState.value.trim() : '';
    var zip = els.usZip ? els.usZip.value.trim() : '';
    var parts = [];
    if (recipient) parts.push(recipient);
    var streetFull = street + (line2 ? ', ' + line2 : '');
    if (streetFull) parts.push(streetFull);
    var cityState = [city, [state, zip].filter(Boolean).join(' ')].filter(Boolean).join(', ');
    if (cityState) parts.push(cityState);
    return parts.join(', ');
  }

  function buildPayload() {
    var shipId = selectedShippingId();
    var items = intlItems().map(function (p) {
      return {
        id: p.id,
        name: productLabel(p),
        qty: cart[p.id],
        unitPrice: p.price,
        amount: p.price * cart[p.id]
      };
    });

    var dropoff;
    var hasPostal = SHIP_POSTAL_IDS.indexOf(shipId) !== -1;
    if (shipId === 'cu') {
      dropoff = 'CU ' + els.cuStore.value.trim().replace(/^CU\s*/i, '');
    } else if (shipId === 'us') {
      dropoff = usDropoffText();
    } else {
      dropoff = '[' + els.postcode.value.trim() + '] ' + els.address.value.trim() +
        (els.address2.value.trim() ? ' ' + els.address2.value.trim() : '');
    }

    var gross = subtotal();
    var discount = bundleDiscount();
    var shipFee = shippingFee();
    var name = els.name.value.trim();
    return {
      orderNo: orderNumber(),
      orderedAt: stamp(new Date()),
      name: name,
      phone: els.phone.value.trim(),
      depositor: els.depositor.value.trim() || name,
      email: els.email.value.trim(),
      emailNotify: els.emailNotify && els.emailNotify.checked ? 'Y' : 'N',
      depositDate: els.depositDate.value || todayISO(),
      items: items,
      itemsText: items.map(function (it) { return it.name + ' ×' + it.qty; }).join(' / '),
      totalQty: totalQty(),
      subtotal: gross - discount,   /* 시트의 상품금액 = 여러 권 할인을 반영한 금액 */
      grossSubtotal: gross,
      discount: discount,
      shippingId: shipId,
      shippingMethod: shipName(shipId),
      shippingFee: shipFee,
      total: gross - discount + shipFee,
      dropoff: dropoff,
      /* 우편번호·주소를 나눠서도 보냅니다 (시트의 배송지 열은 지금처럼 dropoff 한 칸을 씁니다) */
      postcode: hasPostal ? els.postcode.value.trim() : (shipId === 'us' ? els.usZip.value.trim() : ''),
      address: hasPostal ? els.address.value.trim() : (shipId === 'us' ? els.usAddress.value.trim() : ''),
      address2: hasPostal ? els.address2.value.trim() : (shipId === 'us' && els.usAddress2 ? els.usAddress2.value.trim() : ''),
      memo: els.memo.value.trim(),
      website: (document.getElementById('order-hp') || { value: '' }).value
    };
  }

  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  /* ---------------------------------------------------------------------
     접수 요청 — Apps Script 응답이 늦거나 끊겨도 화면이 '보내는 중'에
     머물지 않도록 25초에서 끊고, 결과를 화면에 알립니다.
     --------------------------------------------------------------------- */
  var SUBMIT_TIMEOUT_MS = 25000;

  function postOrder(payload, done) {
    var finished = false;
    var controller = null;
    var timer = null;

    function finish(status, json) {
      if (finished) return;
      finished = true;
      if (timer) clearTimeout(timer);
      done(status, json || null);
    }

    try { controller = new AbortController(); } catch (e) { controller = null; }
    if (controller) {
      timer = setTimeout(function () {
        try { controller.abort(); } catch (e) { /* 무시 */ }
        finish('error');
      }, SUBMIT_TIMEOUT_MS);
    }

    fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'cors',
      redirect: 'follow',
      referrerPolicy: 'no-referrer',
      signal: controller ? controller.signal : undefined,
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    })
      .then(function (res) { return res.text(); })
      .then(function (text) {
        var json = null;
        try { json = JSON.parse(text); } catch (e) { json = null; }
        finish(json && json.ok === false ? 'error' : 'ok', json);
      })
      .catch(function () { finish('error'); });
  }

  /* ---------------------------------------------------------------------
     5-1. Stripe 카드 결제 (USD)
       · 카드 결제하기 → Apps Script(createStripeCheckout)가 주문을 판매내역에
         적고 Stripe Checkout 주소를 돌려주면 그리로 이동합니다.
       · 결제를 마치면 ?stripe_status=success&order_id=…&session_id=… 로 돌아와
         verifyStripeCheckout 으로 결제 완료를 확인합니다.
     --------------------------------------------------------------------- */
  var stripeBusy = false;

  function setStripeError(message) {
    var node = els.errStripe;
    if (!node) return;
    node.textContent = message || '';
    node.hidden = !message;
  }

  function startStripeCheckout() {
    if (stripeBusy) return;
    setStripeError('');
    if (els.stripeCancelNotice) els.stripeCancelNotice.hidden = true;
    if (currencyCode() !== 'USD') return;

    if (totalQty() < 1) {
      setError('Shipping', t('errors.itemFirst'));
      var shop = document.getElementById('shop');
      if (shop) shop.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      return;
    }
    if (selectedShippingId() === 'intl') {
      setError('Shipping', t('intl.blocked'));
      return;
    }

    /* 카드 결제는 입금자명·보낸 날·'보냈어요' 체크 없이 진행합니다 */
    if (!validate({ stripe: true })) return;

    var payload = buildPayload();
    payload.type = 'createStripeCheckout';
    payload.paymentMethod = 'stripe';
    payload.currency = 'USD';
    payload.lang = I18N.lang();
    if (!payload.depositor) payload.depositor = payload.name;
    payload.depositDate = todayISO();
    payload.memo = ('Stripe Checkout' + (payload.memo ? ' · ' + payload.memo : '')).trim();

    if (!APPS_SCRIPT_URL) {
      setStripeError(t('pay.stripeError'));
      return;
    }

    var btn = els.stripeBtn;
    var label = btn ? btn.querySelector('.pay-stripe-btn-label') : null;
    var originalLabel = label ? label.textContent : '';
    stripeBusy = true;
    if (btn) btn.disabled = true;
    if (label) label.textContent = t('pay.stripeSending');

    function restore() {
      stripeBusy = false;
      if (btn) btn.disabled = false;
      if (label) label.textContent = originalLabel;
    }

    postOrder(payload, function (status, json) {
      if (status === 'ok' && json && json.ok && json.checkoutUrl) {
        if (json.orderId) payload.orderNo = String(json.orderId);
        /* Stripe로 떠나기 전에 이 브라우저에도 주문번호를 남겨 둡니다 */
        try { saveLocalOrder(payload); } catch (e) { /* 무시 */ }
        window.location.assign(json.checkoutUrl);
        return;
      }
      restore();
      setStripeError(t('pay.stripeError'));
    });
  }

  function stripeParam(name) {
    try { return new URLSearchParams(window.location.search).get(name) || ''; }
    catch (e) { return ''; }
  }

  function clearStripeParams() {
    try {
      var url = new URL(window.location.href);
      ['stripe_status', 'order_id', 'session_id'].forEach(function (k) { url.searchParams.delete(k); });
      window.history.replaceState(null, '', url.toString());
    } catch (e) { /* 무시 */ }
  }

  function stripePayloadFromOrder(orderNo, order, paidCents) {
    order = order || {};
    return {
      stripe: true,
      orderNo: order.orderNo || orderNo || '—',
      orderedAt: order.orderedAt || '',
      name: order.name || '',
      email: order.email || '',
      items: [],
      itemsText: order.itemsText || '',
      totalQty: Number(order.totalQty) || 0,
      subtotal: Number(order.total) || 0,
      discount: 0,
      shippingFee: Number(order.shippingFee) || 0,
      shippingMethod: order.shippingMethod || '',
      total: Number(order.total) || 0,
      dropoff: order.dropoff || '',
      usdPaidCents: (typeof paidCents === 'number' && isFinite(paidCents)) ? paidCents : null,
      stripeSessionId: order.stripeSessionId || ''
    };
  }

  var stripeVerifySeq = 0;

  function verifyStripePayment(orderId, sessionId) {
    var seq = ++stripeVerifySeq;
    if (!orderId || !sessionId) {
      lastStatus = 'error';
      renderConfirm();
      return;
    }
    if (!lastOrder || !lastOrder.stripe) lastOrder = stripePayloadFromOrder(orderId, null, null);
    lastOrder.stripeSessionId = sessionId;
    lastStatus = 'checking';
    renderConfirm();

    postOrder({ type: 'verifyStripeCheckout', orderId: orderId, sessionId: sessionId }, function (status, json) {
      if (seq !== stripeVerifySeq) return;
      if (status === 'ok' && json && json.ok) {
        var order = json.order || null;
        if (order) {
          var merged = stripePayloadFromOrder(orderId, order, json.paid ? json.amountPaidCents : null);
          merged.stripeSessionId = sessionId;
          lastOrder = merged;
        }
        lastStatus = json.paid ? 'ok' : 'pending';
        if (json.paid) {
          saveLocalStripeOrder(lastOrder);
          clearStripeParams();
        }
      } else if (status === 'ok' && json && json.error === 'order_not_found') {
        lastStatus = 'notfound';
      } else {
        lastStatus = 'error';
      }
      renderConfirm();
    });
  }

  function saveLocalStripeOrder(payload) {
    if (!payload) return;
    saveLocal(LS_KEY, {
      orderNo: payload.orderNo,
      orderedAt: payload.orderedAt,
      depositDate: payload.orderedAt ? payload.orderedAt.slice(0, 10) : '',
      name: payload.name,
      depositor: payload.name,
      instagram: '',
      phone: '',
      email: payload.email || '',
      emailNotify: 'N',
      itemsText: payload.itemsText,
      totalQty: payload.totalQty,
      total: payload.total,
      shippingMethod: payload.shippingMethod,
      depositStatus: '확인완료',
      shippingStatus: '접수',
      tracking: ''
    }, 'orderNo');
  }

  /* Stripe 결제를 마치고 돌아온 주소(?stripe_status=…)를 처리합니다. */
  function handleStripeReturn() {
    var status = stripeParam('stripe_status');
    if (!status) return false;
    var orderId = stripeParam('order_id');
    var sessionId = stripeParam('session_id');

    if (status === 'cancel') {
      clearStripeParams();
      if (els.stripeCancelNotice) els.stripeCancelNotice.hidden = false;
      setTimeout(function () {
        var order = document.getElementById('order');
        if (order && order.scrollIntoView) {
          order.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
        }
      }, 60);
      return true;
    }

    if (status === 'success') {
      lastOrder = stripePayloadFromOrder(orderId, null, null);
      lastOrder.stripeSessionId = sessionId;
      lastStatus = 'checking';
      els.confirmVisible = true;
      els.main.hidden = true;
      els.footer.hidden = true;
      els.confirm.hidden = false;
      if (els.lookupResults) {
        els.lookupResults.innerHTML = '<p class="lookup-empty">' + esc(t('lookup.initial')) + '</p>';
        lastLookup = null;
      }
      updateCartBar();
      renderConfirm();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      verifyStripePayment(orderId, sessionId);
      return true;
    }

    clearStripeParams();
    return false;
  }

  /* ---------------------------------------------------------------------
     5-2. 포트원 V2 (KG이니시스) — 국내 신용카드·간편결제 테스트 연동
       · 지금은 KG이니시스 테스트 채널(INIpayTest)만 연결되어 실제 결제·출금되지 않습니다.
       · 결제를 마쳐도 구글 시트(판매내역)로 주문을 보내지 않고 화면 안내만 띄웁니다.
         정식 결제 오픈 전까지 주문 접수는 무통장입금 흐름을 그대로 씁니다.
     --------------------------------------------------------------------- */
  var portoneBusy = false;
  var portoneNotice = null;     /* { key, kind, vars } — 언어를 바꾸면 다시 그립니다 */
  var portoneErrorKey = '';

  function portoneConfigured() {
    return !!(PORTONE && String(PORTONE.storeId || '').trim() && String(PORTONE.channelKey || '').trim());
  }

  function setPortoneError(key) {
    portoneErrorKey = key || '';
    var node = els.errPortone;
    if (!node) return;
    node.textContent = portoneErrorKey ? t(portoneErrorKey) : '';
    node.hidden = !portoneErrorKey;
  }

  function renderPortoneNotice() {
    var node = els.portoneResult;
    if (!node) return;
    if (!portoneNotice) {
      node.hidden = true;
      node.textContent = '';
      node.className = 'pay-portone-result';
      return;
    }
    node.textContent = t(portoneNotice.key, portoneNotice.vars);
    node.className = 'pay-portone-result is-' + portoneNotice.kind;
    node.hidden = false;
  }

  function showPortoneNotice(key, kind, vars) {
    portoneNotice = key ? { key: key, kind: kind || 'ok', vars: vars || null } : null;
    renderPortoneNotice();
  }

  /* UTF-8 바이트 길이 — KG이니시스 orderName 은 40바이트까지입니다 */
  function utf8Length(str) {
    var s = String(str || '');
    if (typeof TextEncoder !== 'undefined') {
      try { return new TextEncoder().encode(s).length; } catch (e) { /* 아래로 */ }
    }
    return encodeURIComponent(s).replace(/%[0-9A-F]{2}|./g, 'x').length;
  }

  function cutUtf8(str, maxBytes) {
    var s = String(str || '');
    if (utf8Length(s) <= maxBytes) return s;
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (utf8Length(out + ch) > maxBytes) break;
      out += ch;
    }
    return out.replace(/[\s,·.\-]+$/, '');
  }

  function portonePaymentId() {
    var d = new Date();
    var ymd = String(d.getFullYear()) + pad2(d.getMonth() + 1) + pad2(d.getDate());
    var rand = Math.random().toString(36).slice(2, 8).toUpperCase();
    return 'test-EH-' + ymd + '-' + rand;
  }

  function portoneOrderName() {
    var items = intlItems();
    if (!items.length) return '';
    var first = productLabel(items[0]);
    var extra = totalQty() - 1;
    var label = extra > 0 ? first + ' ' + t('pay.portoneMore', { n: extra }) : first;
    return cutUtf8(label, 40);
  }

  function restorePortoneButton() {
    portoneBusy = false;
    if (els.portoneBtn) {
      els.portoneBtn.disabled = false;
      els.portoneBtn.innerHTML = '<span class="pay-opt" data-i18n="pay.opt2">' + esc(t('pay.opt2')) + '</span> <span data-i18n="pay.portoneButton">' + esc(t('pay.portoneButton')) + '</span>';
    }
  }

  function startPortonePayment() {
    if (portoneBusy) return;
    setPortoneError('');
    if (currencyCode() !== 'KRW') return;

    if (totalQty() < 1) {
      setError('Shipping', t('errors.itemFirst'));
      var shop = document.getElementById('shop');
      if (shop && shop.scrollIntoView) {
        shop.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
      return;
    }
    if (selectedShippingId() === 'intl') {
      setError('Shipping', t('intl.blocked'));
      return;
    }

    if (!portoneConfigured() || !window.PortOne || typeof window.PortOne.requestPayment !== 'function') {
      setPortoneError('pay.portoneUnavailable');
      return;
    }

    /* 입금자명·입금일·'입금했어요' 체크 대신 이메일을 반드시 받습니다 (KG이니시스 PC 결제 필수값) */
    if (!validate({ pg: true })) return;

    var amount = grandTotal();
    if (!(amount > 0)) { setPortoneError('pay.portoneError'); return; }

    var request = {
      storeId: String(PORTONE.storeId).trim(),
      channelKey: String(PORTONE.channelKey).trim(),
      paymentId: portonePaymentId(),
      orderName: portoneOrderName(),
      totalAmount: amount,
      currency: 'CURRENCY_KRW',
      payMethod: 'CARD',
      /* 도서 면세사업자 — 결제 금액 전액을 면세로 요청합니다.
         (배송비 과세 분리는 KG이니시스 별도 계약 사항이라 테스트 채널에선 전액 면세로 보냅니다) */
      taxFreeAmount: amount,
      customer: {
        fullName: els.name.value.trim(),
        phoneNumber: els.phone.value.trim(),
        email: els.email.value.trim()
      },
      /* 휴대폰에서는 결제 후 이 주소로 돌아옵니다 (PC 는 팝업에서 결과를 돌려받습니다) */
      redirectUrl: window.location.origin + window.location.pathname
    };

    var btn = els.portoneBtn;
    portoneBusy = true;
    if (btn) { btn.disabled = true; btn.textContent = t('pay.portoneSending'); }

    var pending;
    try {
      pending = window.PortOne.requestPayment(request);
    } catch (err) {
      restorePortoneButton();
      setPortoneError('pay.portoneError');
      return;
    }

    Promise.resolve(pending).then(function (response) {
      restorePortoneButton();
      if (!response || response.code || !response.paymentId) {
        showPortoneNotice('pay.portoneCancel', 'error');
        return;
      }
      /* 테스트 결제 — 구글 시트(판매내역)로 보내지 않고 화면 안내만 띄웁니다 */
      showPortoneNotice('pay.portoneSuccess', 'ok');
    }).catch(function () {
      restorePortoneButton();
      showPortoneNotice('pay.portoneError', 'error');
    });
  }

  /* 휴대폰에서 포트원 결제를 마치고 돌아온 주소(?paymentId=test-EH-…)를 처리합니다. */
  function handlePortoneReturn() {
    var params;
    try { params = new URLSearchParams(window.location.search); } catch (e) { return false; }
    var paymentId = params.get('paymentId') || '';
    if (paymentId.indexOf('test-EH-') !== 0) return false;

    var code = params.get('code') || '';
    try {
      var url = new URL(window.location.href);
      ['paymentId', 'txId', 'code', 'message', 'pgCode', 'pgMessage', 'transactionType'].forEach(function (k) {
        url.searchParams.delete(k);
      });
      window.history.replaceState(null, '', url.toString());
    } catch (e) { /* 무시 */ }

    if (code) showPortoneNotice('pay.portoneCancel', 'error');
    else showPortoneNotice('pay.portoneSuccess', 'ok');

    var order = document.getElementById('order');
    if (order && order.scrollIntoView) {
      setTimeout(function () {
        order.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      }, 80);
    }
    return true;
  }

  function submitOrder(event) {
    event.preventDefault();

    if (totalQty() < 1) {
      setError('Shipping', t('errors.itemFirst'));
      var shop = document.getElementById('shop');
      if (shop) shop.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      return;
    }

    /* 해외우편은 국내 주문서로 접수하지 않습니다 */
    if (selectedShippingId() === 'intl') {
      setError('Shipping', t('intl.blocked'));
      if (els.intlGuide) {
        els.intlGuide.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
        els.intlGuide.classList.add('is-flash');
        setTimeout(function () { els.intlGuide.classList.remove('is-flash'); }, 1200);
      }
      return;
    }

    if (!validate()) return;

    var payload = buildPayload();
    var btn = els.submitBtn;
    btn.disabled = true;
    var originalLabel = btn.innerHTML;
    btn.textContent = t('form.sending');

    function done(status, json) {
      /* 서버가 주문번호를 새로 정해 주면 그 번호로 안내합니다 */
      if (json && json.orderNo && /^EH-\d{8}-\d{4}$/.test(String(json.orderNo))) payload.orderNo = String(json.orderNo);
      btn.disabled = false;
      btn.innerHTML = originalLabel;
      /* innerHTML을 되살리면 버튼 안 금액 요소가 새로 생기므로 참조를 다시 잡습니다 */
      els.submitTotal = document.getElementById('submit-total');
      if (els.submitTotal) els.submitTotal.textContent = won(payload.total);
      showConfirm(payload, status);
    }
    if (!APPS_SCRIPT_URL) {
      /* config.js에 Apps Script 주소가 아직 없을 때 — 화면 확인용 */
      setTimeout(function () { done('demo'); }, 400);
      return;
    }

    postOrder(payload, done);
  }

  /* ---------------------------------------------------------------------
     6. 주문 완료 화면
     --------------------------------------------------------------------- */
  var lastOrder = null;
  var lastStatus = '';

  function showConfirm(payload, status) {
    lastOrder = payload;
    lastStatus = status;
    saveLocalOrder(payload);
    renderConfirm();

    els.confirmVisible = true;
    els.main.hidden = true;
    els.footer.hidden = true;
    els.confirm.hidden = false;
    if (els.lookupResults) {
      els.lookupResults.innerHTML = '<p class="lookup-empty">' + esc(t('lookup.initial')) + '</p>';
      lastLookup = null;
    }
    updateCartBar();
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });

    /* 확인 화면에서 주문번호가 다시 쓰이지 않도록 장바구니 비우기 (접수된 경우만) */
    if (status !== 'error') {
      cart = {};
      updateAll();
      els.confirmVisible = true;
      updateCartBar();
    }
  }

  /* 완료 화면의 문구 — 언어를 바꿔도 현재 언어로 다시 그립니다 */
  function renderConfirm() {
    if (!lastOrder) return;
    if (lastOrder.stripe) { renderStripeConfirm(); return; }
    var titleNode = document.getElementById('confirm-title');
    if (titleNode) {
      titleNode.setAttribute('data-pay-key', 'confirm.title');
      titleNode.setAttribute('data-pay-key-intl', 'confirm.titlePay');
    }
    applyPayMethod();
    if (els.confirmStripeBlock) els.confirmStripeBlock.hidden = true;
    if (els.copyOrderBtn) els.copyOrderBtn.hidden = false;
    if (els.stripeRetryBtn) els.stripeRetryBtn.hidden = true;
    var payload = lastOrder;
    var status = lastStatus;
    var sentLine = t('confirm.sentLine', {
      name: payload.depositor || '—',
      date: payload.depositDate || '—'
    });
    $$('[data-pay-sent-line]').forEach(function (el) { el.textContent = sentLine; });

    els.confirmOrderNo.textContent = payload.orderNo;
    els.confirmAmount.textContent = won(payload.total);
    var saving = Number(payload.discount) || 0;
    els.confirmBreakdown.textContent = saving > 0
      ? t('confirm.breakdownSale', {
          gross: won(payload.grossSubtotal || (payload.subtotal + saving)),
          discount: won(saving),
          ship: won(payload.shippingFee)
        })
      : t('confirm.breakdown', { sub: won(payload.subtotal), ship: won(payload.shippingFee) });
    els.confirmBank.textContent = bankLine();
    var depositorLine = els.confirmDepositorLine;
    if (depositorLine) {
      depositorLine.textContent = t('confirm.depositorLine', {
        depositor: payload.depositor || '—',
        date: payload.depositDate || '—'
      });
    }

    els.confirmItemsList.innerHTML = payload.items.map(function (it) {
      return '<li><span>' + esc(t('confirm.itemLine', { name: it.name, qty: it.qty })) + '</span><span>' + won(it.amount) + '</span></li>';
    }).join('');

    els.confirmShippingLine.textContent = t('confirm.shipLine', {
      method: payload.shippingMethod,
      fee: won(payload.shippingFee),
      dropoff: payload.dropoff
    });

    var notice = els.confirmNotice;
    if (status === 'demo') {
      notice.hidden = false;
      notice.textContent = t('confirm.noticeDemo');
    } else if (status === 'error') {
      notice.hidden = false;
      notice.textContent = t('confirm.noticeError');
    } else {
      notice.hidden = true;
      notice.textContent = '';
    }

    var payMode = currencyCode() === 'KRW';
    els.confirmLede.textContent = status === 'ok'
      ? t(payMode ? 'confirm.ledeOk' : 'confirm.ledeOkPay')
      : t(payMode ? 'confirm.ledeCheck' : 'confirm.ledeCheckPay');
  }

  /* Stripe 결제 확인 화면 — 확인 중 / 완료 / 확인 대기 / 오류를 완료 화면에 그립니다 */
  function renderStripeConfirm() {
    var payload = lastOrder;
    var status = lastStatus;

    $$('.confirm-bank[data-pay-show]').forEach(function (node) { node.hidden = true; });
    if (els.confirmStripeBlock) els.confirmStripeBlock.hidden = false;

    var titleKey = status === 'ok' ? 'confirm.stripeTitle'
      : status === 'pending' ? 'confirm.stripePendingTitle'
      : status === 'notfound' ? 'confirm.stripeErrorTitle'
      : status === 'error' ? 'confirm.stripeErrorTitle'
      : 'confirm.stripeCheckingTitle';
    var ledeKey = status === 'ok' ? 'confirm.stripeLede'
      : status === 'pending' ? 'confirm.stripePendingLede'
      : status === 'notfound' ? 'confirm.stripeErrorLede'
      : status === 'error' ? 'confirm.stripeErrorLede'
      : 'confirm.stripeCheckingLede';
    var titleNode = document.getElementById('confirm-title');
    if (titleNode) {
      titleNode.setAttribute('data-i18n', titleKey);
      titleNode.textContent = t(titleKey);
    }
    if (els.confirmLede) els.confirmLede.textContent = t(ledeKey);

    els.confirmOrderNo.textContent = payload.orderNo || '—';

    var usdText = (payload.usdPaidCents !== null && payload.usdPaidCents !== undefined)
      ? '$' + (Number(payload.usdPaidCents) / 100).toFixed(2)
      : '';
    if (status === 'ok') {
      els.confirmAmount.textContent = usdText || won(payload.total);
      els.confirmBreakdown.textContent = usdText ? t('confirm.stripePaidLine', { amount: usdText }) : '';
    } else if (payload.total > 0) {
      els.confirmAmount.textContent = won(payload.total);
      els.confirmBreakdown.textContent = t('confirm.stripePaidLine', { amount: won(payload.total) });
    } else {
      els.confirmAmount.textContent = '—';
      els.confirmBreakdown.textContent = '';
    }

    var stateNode = els.confirmStripeState;
    if (stateNode) {
      stateNode.textContent = status === 'ok'
        ? t('confirm.stripePaidLine', { amount: usdText || won(payload.total) })
        : (status === 'checking' ? t('confirm.stripeCheckingLine') : '');
      stateNode.hidden = !stateNode.textContent;
    }

    var lines = String(payload.itemsText || '').split(' / ').filter(function (line) { return !!line; });
    els.confirmItemsList.innerHTML = lines.length
      ? lines.map(function (line) { return '<li><span>' + esc(line) + '</span></li>'; }).join('')
      : '<li><span>—</span></li>';

    els.confirmShippingLine.textContent = payload.shippingMethod
      ? t('confirm.shipLine', { method: payload.shippingMethod, fee: won(payload.shippingFee), dropoff: payload.dropoff || '—' })
      : '';

    if (els.confirmNotice) { els.confirmNotice.hidden = true; els.confirmNotice.textContent = ''; }

    if (els.stripeRetryBtn) {
      els.stripeRetryBtn.hidden = !(status === 'pending' || status === 'error' || status === 'notfound') || !payload.stripeSessionId;
    }
    if (els.copyOrderBtn) els.copyOrderBtn.hidden = status !== 'ok';
  }

  function orderText() {
    if (!lastOrder) return '';
    var o = lastOrder;
    if (o.stripe) {
      return [
        '[' + t('brand.name') + '] ' + t('confirm.orderNo') + ': ' + (o.orderNo || '—'),
        t('confirm.items') + ': ' + (o.itemsText || '—'),
        t('confirm.total') + ': ' + won(o.total),
        t('confirm.payMethod') + ': ' + t('confirm.stripeMethod')
      ].join('\n');
    }
    var lines = [
      '[' + t('brand.name') + '] ' + t('confirm.orderNo') + ': ' + o.orderNo,
      t('meta.orderedAt') + ': ' + o.orderedAt,
      t('form.name') + ': ' + o.name,
      t('form.phone') + ': ' + o.phone,
      t('form.depositor') + ': ' + o.depositor,
      t('form.depositDate') + ': ' + (o.depositDate || '—'),
      '',
      t('confirm.items'),
      o.items.map(function (it) { return '· ' + it.name + ' ×' + it.qty + ' — ' + won(it.amount); }).join('\n'),
      '',
      t('meta.copies') + ': ' + t('meta.copiesValue', { n: o.totalQty }),
      t('summary.subtotal') + ': ' + won(o.grossSubtotal || (o.subtotal + (Number(o.discount) || 0))),
      Number(o.discount) > 0 ? t('summary.discount') + ': -' + won(o.discount) : null,
      t('meta.shipping') + ': ' + o.shippingMethod,
      t('summary.shipping') + ': ' + won(o.shippingFee),
      t('meta.total') + ': ' + won(o.total),
      t('meta.dropoff') + ': ' + o.dropoff,
      t('form.email') + ': ' + (o.email || '—'),
      t('form.emailNotify') + ': ' + (o.emailNotify === 'Y' ? 'Y' : 'N'),
      t('form.memo') + ': ' + (o.memo || '—'),
      '',
      t(currencyCode() === 'KRW' ? 'confirm.bank' : 'confirm.payMethod') + ': ' + payLine()
    ];
    return lines.filter(function (line) { return line !== null; }).join('\n');
  }

  /* ---------------------------------------------------------------------
     6-2. 비회원 주문·문의 조회 (서버가 없을 때는 이 브라우저에 저장된 기록으로)
     --------------------------------------------------------------------- */
  var LS_KEY = 'editorh-store-orders-v1';
  var LS_INQ_KEY = 'editorh-store-inquiries-v1';

  function loadLocal(key) {
    try {
      var raw = window.localStorage.getItem(key);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function saveLocal(key, record, idField) {
    try {
      var list = loadLocal(key).filter(function (o) { return o[idField] !== record[idField]; });
      list.unshift(record);
      window.localStorage.setItem(key, JSON.stringify(list.slice(0, 50)));
    } catch (e) { /* 저장할 수 없는 브라우저는 건너뜁니다 */ }
  }

  function loadLocalOrders() { return loadLocal(LS_KEY); }
  function loadLocalInquiries() { return loadLocal(LS_INQ_KEY); }

  function saveLocalOrder(payload) {
    saveLocal(LS_KEY, {
      orderNo: payload.orderNo,
      orderedAt: payload.orderedAt,
      depositDate: payload.depositDate,
      name: payload.name,
      depositor: payload.depositor,
      instagram: '',
      phone: payload.phone || '',
      email: payload.email || '',
      emailNotify: payload.emailNotify || 'N',
      itemsText: payload.itemsText,
      totalQty: payload.totalQty,
      total: payload.total,
      shippingMethod: payload.shippingMethod,
      depositStatus: '확인요청',
      shippingStatus: '접수',
      tracking: ''
    }, 'orderNo');
  }

  function saveLocalInquiry(payload) {
    saveLocal(LS_INQ_KEY, {
      inquiryNo: payload.inquiryNo,
      createdAt: payload.createdAt,
      name: payload.name,
      contact: payload.contact,
      relatedOrderNo: payload.relatedOrderNo || '',
      message: payload.message,
      answerStatus: '대기',
      answer: '',
      answeredAt: ''
    }, 'inquiryNo');
  }

  function normName(value) {
    return String(value || '').replace(/\s+/g, '').toLowerCase();
  }

  function normPhone(value) {
    return String(value || '').replace(/[^0-9]/g, '');
  }

  function contactEmail(value) {
    var s = String(value || '').trim().toLowerCase();
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s) ? s : '';
  }

  function contactPhone(value) {
    var s = String(value || '').trim();
    if (!s || contactEmail(s)) return '';
    var d = normPhone(s);
    return d.length >= 9 ? d : '';
  }

  function lookupQuery() {
    return {
      name: normName(els.lookupName.value),
      code: String(els.lookupOrder.value || '').replace(/\s+/g, '').toLowerCase(),
      phone: normPhone(els.lookupPhone.value),
      email: String(els.lookupEmail.value || '').trim().toLowerCase(),
      date: els.lookupDate.value || ''
    };
  }

  function lookupLocalOrders(q) {
    return loadLocalOrders().filter(function (o) {
      if (normName(o.name) !== q.name && normName(o.depositor) !== q.name) return false;
      var hits = [];
      if (q.code) hits.push(String(o.orderNo || '').replace(/\s+/g, '').toLowerCase() === q.code);
      if (q.phone) hits.push(normPhone(o.phone) === q.phone);
      if (q.email) hits.push(String(o.email || '').trim().toLowerCase() === q.email);
      if (q.date) hits.push(fmtDate(o.orderedAt) === q.date || fmtDate(o.depositDate) === q.date);
      return hits.length > 0 && hits.indexOf(true) !== -1;
    }).sort(function (a, b) {
      return String(b.orderedAt).localeCompare(String(a.orderedAt));
    });
  }

  function lookupLocalInquiries(q) {
    return loadLocalInquiries().filter(function (o) {
      if (normName(o.name) !== q.name) return false;
      var hits = [];
      if (q.code) {
        hits.push(String(o.inquiryNo || '').replace(/\s+/g, '').toLowerCase() === q.code);
        hits.push(String(o.relatedOrderNo || '').replace(/\s+/g, '').toLowerCase() === q.code);
      }
      if (q.phone) hits.push(contactPhone(o.contact) === q.phone);
      if (q.email) hits.push(contactEmail(o.contact) === q.email);
      if (q.date) hits.push(fmtDate(o.createdAt) === q.date);
      return hits.length > 0 && hits.indexOf(true) !== -1;
    }).sort(function (a, b) {
      return String(b.createdAt).localeCompare(String(a.createdAt));
    });
  }

  function setLookupError(message) {
    var node = els.errLookup;
    if (!node) return;
    node.textContent = message || '';
    node.hidden = !message;
  }

  var lastLookup = null;

  function handleLookup(event) {
    event.preventDefault();
    var q = lookupQuery();
    setLookupError('');

    if (!q.name) {
      setLookupError(t('lookup.errName'));
      els.lookupName.focus();
      return;
    }
    if (!q.code && !q.phone && !q.email) {
      setLookupError(t('lookup.errNeed'));
      els.lookupOrder.focus();
      return;
    }

    var btn = els.lookupBtn;
    var label = t('lookup.button');
    btn.disabled = true;
    btn.textContent = t('lookup.loading');

    function finish(orders, inquiries, note) {
      btn.disabled = false;
      btn.textContent = label;
      lastLookup = { orders: orders || [], inquiries: inquiries || [], note: note || '' };
      renderLookup(lastLookup.orders, lastLookup.inquiries, lastLookup.note);
    }

    if (!APPS_SCRIPT_URL) {
      finish(lookupLocalOrders(q), lookupLocalInquiries(q), t('lookup.noteDemo'));
      return;
    }

    lookupFromServer(q, finish);
  }

  /* ---------------------------------------------------------------------
     조회 요청 — 이름·연락처가 주소창(URL)에 남지 않도록 POST 로 보냅니다.
     서버가 예전 Code.gs 이면(?cap=1 확인) POST 를 삼가고, 꼭 필요한
     확인 항목 한 개만 GET 으로 보내는 예전 방식으로 물러납니다.
     --------------------------------------------------------------------- */
  var lookupApiMode = null;

  function detectLookupApi() {
    if (lookupApiMode) return Promise.resolve(lookupApiMode);
    var url = APPS_SCRIPT_URL + (APPS_SCRIPT_URL.indexOf('?') === -1 ? '?' : '&') + 'cap=1';
    return fetch(url, {
      method: 'GET', mode: 'cors', redirect: 'follow', referrerPolicy: 'no-referrer'
    })
      .then(function (res) { return res.text(); })
      .then(function (text) {
        var json = null;
        try { json = JSON.parse(text); } catch (e) { json = null; }
        lookupApiMode = json && Number(json.api) >= 2 ? 'post' : 'get';
        return lookupApiMode;
      })
      .catch(function () {
        /* 확인도 실패하면 아무 것도 보내지 않습니다 — 예전 서버에 조회 본문이
           주문으로 기록되는 일을 막고, 주소창에도 개인정보를 남기지 않습니다. */
        lookupApiMode = 'off';
        return lookupApiMode;
      });
  }

  function lookupFromServer(q, done) {
    var finished = false;
    function once(result) {
      if (finished) return;
      finished = true;
      if (!result) {
        done(lookupLocalOrders(q), lookupLocalInquiries(q), t('lookup.noteFail'));
        return;
      }
      done(result.orders, result.inquiries, '');
    }
    function fail() { once(null); }

    detectLookupApi().then(function (mode) {
      if (mode !== 'post' && mode !== 'get') {
        done(lookupLocalOrders(q), lookupLocalInquiries(q), t('lookup.noteFail'));
        return;
      }
      var request = mode === 'post' ? postLookup(q) : getLookupLegacy(q);
      return request.then(once).catch(fail);
    }).catch(fail);
  }

  /* JSON 본문을 읽어 {orders, inquiries} 로 — 응답이 예전 형식이면 null */
  function readLookupResponse(text) {
    var json = null;
    try { json = JSON.parse(text); } catch (e) { json = null; }
    if (!json || !json.ok) return null;
    if (!Array.isArray(json.orders) && !Array.isArray(json.inquiries)) return null;
    return { orders: json.orders || [], inquiries: json.inquiries || [] };
  }

  function postLookup(q) {
    return fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'cors',
      redirect: 'follow',
      referrerPolicy: 'no-referrer',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        type: 'lookup',
        name: q.name,
        code: q.code,
        phone: q.phone,
        email: q.email,
        date: q.date
      })
    })
      .then(function (res) { return res.text(); })
      .then(readLookupResponse);
  }

  /* 예전 Code.gs 와 이야기할 때만 쓰는 길 — 확인 항목 하나만 주소에 싣습니다.
     (서버가 이름 + 항목 하나를 OR 로 맞추므로 결과는 같습니다.) */
  function getLookupLegacy(q) {
    var params = ['name=' + encodeURIComponent(q.name)];
    if (q.code) params.push('code=' + encodeURIComponent(q.code));
    else if (q.date) params.push('date=' + encodeURIComponent(q.date));
    else if (q.email) params.push('email=' + encodeURIComponent(q.email));
    else if (q.phone) params.push('phone=' + encodeURIComponent(q.phone));

    var url = APPS_SCRIPT_URL + (APPS_SCRIPT_URL.indexOf('?') === -1 ? '?' : '&') + params.join('&');
    return fetch(url, {
      method: 'GET', mode: 'cors', redirect: 'follow', referrerPolicy: 'no-referrer'
    })
      .then(function (res) { return res.text(); })
      .then(readLookupResponse);
  }


  function metaRow(label, value, opts) {
    opts = opts || {};
    return '<div' + (opts.wide ? ' class="order-meta-wide"' : '') + '>' +
      '<dt>' + esc(label) + '</dt>' +
      '<dd' + (opts.cls ? ' class="' + opts.cls + '"' : '') + '>' + esc(value) + '</dd></div>';
  }

  function orderItemHtml(o) {
    var deposit = String(o.depositStatus || t('status.unconfirmed'));
    var ship = String(o.shippingStatus || t('status.received'));
    var isShipped = /발송|배송|완료|shipped|delivered|sent/i.test(ship);
    var isPacking = isShipped || /포장|packing|preparing/i.test(ship);
    var isPaid = isPacking ||
      (/입금확인|확인|완료|paid|confirmed|^o$|^y$/i.test(deposit) &&
        !/요청|대기|미입금|unconfirmed|pending/i.test(deposit)) ||
      /입금확인/.test(ship);
    var stage = isShipped ? 4 : isPacking ? 3 : isPaid ? 2 : 1;
    var steps = [
      { n: 1, label: t('step.received') },
      { n: 2, label: t('step.paid') },
      { n: 3, label: t('step.packing') },
      { n: 4, label: t('step.shipped') }
    ];
    var stepsHtml = '<ol class="order-steps">' + steps.map(function (s) {
      var cls = 'order-step';
      if (s.n < stage) cls += ' is-done';
      else if (s.n === stage) cls += ' is-current';
      return '<li class="' + cls + '"><span class="order-step-dot" aria-hidden="true"></span><span class="order-step-label">' + esc(s.label) + '</span></li>';
    }).join('') + '</ol>';
    return '<article class="order-item">' +
      '<div class="order-item-head">' +
        '<p class="order-no">' + esc(o.orderNo || '') + '</p>' +
        '<span class="order-status ' + (isShipped ? 'is-done' : 'is-wait') + '">' + esc(ship) + '</span>' +
      '</div>' +
      stepsHtml +
      '<dl class="order-meta">' +
        metaRow(t('meta.orderedAt'), shownDate(o.orderedAt)) +
        metaRow(t('meta.depositDate'), shownDate(o.depositDate)) +
        metaRow(t('meta.copies'), t('meta.copiesValue', { n: o.totalQty || 0 })) +
        metaRow(t('meta.shipping'), o.shippingMethod || '—') +
        metaRow(t('meta.total'), won(o.total || 0), { cls: 'order-amount' }) +
        metaRow(t('meta.depositStatus'), deposit, { cls: deposit === '확인' ? 'order-amount' : '' }) +
        metaRow(t('meta.tracking'), o.tracking || '—') +
        metaRow(t('meta.items'), o.itemsText || '—', { wide: true }) +
      '</dl>' +
    '</article>';
  }

  function inquiryItemHtml(o) {
    var answered = !!(o.answer && String(o.answer).trim());
    var answerDate = o.answeredAt ? fmtDateTime(o.answeredAt) : '';
    return '<article class="order-item inquiry-item">' +
      '<div class="order-item-head">' +
        '<p class="order-no">' + esc(o.inquiryNo || '') + '</p>' +
        '<span class="order-status ' + (answered ? 'is-done' : 'is-wait') + '">' + esc(answered ? t('lookup.answered') : t('lookup.waiting')) + '</span>' +
      '</div>' +
      '<dl class="order-meta">' +
        metaRow(t('meta.receivedAt'), shownDate(o.createdAt)) +
        metaRow(t('meta.relatedOrder'), o.relatedOrderNo || '—') +
      '</dl>' +
      '<p class="inquiry-message">' + esc(o.message || '') + '</p>' +
      (answered
        ? '<div class="inquiry-answer">' +
            '<span class="inquiry-answer-label">' + esc(t('meta.answerLabel')) + '</span>' +
            '<span class="inquiry-answer-text">' + esc(o.answer) + '</span>' +
            (answerDate ? '<span class="inquiry-answer-label">' + esc(answerDate) + '</span>' : '') +
          '</div>'
        : '<p class="inquiry-answer-wait">' + t('meta.answerWait') + '</p>') +
    '</article>';
  }

  function renderLookup(orders, inquiries, note) {
    var box = els.lookupResults;
    if (!box) return;
    var o = orders || [];
    var n = inquiries || [];

    if (!o.length && !n.length) {
      box.innerHTML = '<p class="lookup-empty">' +
        (note ? esc(note) + '<br><br>' : '') +
        t('lookup.empty') +
        '</p>';
      return;
    }

    var html = (note ? '<p class="lookup-hint">' + esc(note) + '</p>' : '') +
      '<p class="lookup-count">' + esc(t('lookup.count', { orders: o.length, inquiries: n.length, n: o.length + n.length })) + '</p>';

    if (o.length) {
      html += '<div class="lookup-group">' +
        '<h3 class="lookup-subtitle">' + esc(t('lookup.orders')) + '</h3>' +
        o.map(orderItemHtml).join('') +
        '</div>';
    }
    if (n.length) {
      html += '<div class="lookup-group">' +
        '<h3 class="lookup-subtitle">' + esc(t('lookup.inquiries')) + '</h3>' +
        n.map(inquiryItemHtml).join('') +
        '</div>';
    }

    box.innerHTML = html;
  }

  /* ---------------------------------------------------------------------
     6-3. 문의 접수 (모달 폼)
     --------------------------------------------------------------------- */
  function inquiryNumber() {
    var now = new Date();
    var ymd = String(now.getFullYear()) + pad2(now.getMonth() + 1) + pad2(now.getDate());
    var rand = String(Math.floor(Math.random() * 9000) + 1000);
    return 'EHQ-' + ymd + '-' + rand;
  }

  function setInquiryError(message) {
    var node = els.errInquiry;
    if (!node) return;
    node.textContent = message || '';
    node.hidden = !message;
  }

  var lastInquiry = null;

  /* ---------------------------------------------------------------------
     문의 도배·중복 방지
     · 숨긴 빈칸(honeypot)이 채워지면 조용히 접수하지 않습니다.
     · 같은 내용을 3번까지 보내면 그 뒤로는 막습니다.
     · 연속 전송은 30초 쉬게 합니다. (브라우저에 해시만 저장 — 내용은 저장 안 함)
     --------------------------------------------------------------------- */
  var INQ_GUARD_KEY = 'editorh-inquiry-guard-v1';
  var INQ_COOLDOWN_MS = 30000;
  var INQ_DUPLICATE_LIMIT = 3;
  var INQ_HASH_KEEP = 12;

  function hashText(text) {
    var h = 0x811c9dc5;
    for (var i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return ('0000000' + h.toString(16)).slice(-8);
  }

  function inquirySignature(payload) {
    var body = [payload.name, payload.email, payload.message].join('|')
      .replace(/\s+/g, ' ').trim().toLowerCase();
    return hashText(body);
  }

  function loadInquiryGuard() {
    try {
      var raw = window.localStorage.getItem(INQ_GUARD_KEY);
      var data = raw ? JSON.parse(raw) : null;
      return data && typeof data === 'object' ? data : { at: 0, hashes: [] };
    } catch (e) {
      return { at: 0, hashes: [] };
    }
  }

  function saveInquiryGuard(guard) {
    try { window.localStorage.setItem(INQ_GUARD_KEY, JSON.stringify(guard)); } catch (e) { /* 무시 */ }
  }

  /* 막아야 하면 이유('cooldown' | 'duplicate')를, 보낼 수 있으면 '' 를 돌려줍니다 */
  function inquiryBlockReason(payload) {
    var guard = loadInquiryGuard();
    if (guard.at && Date.now() - Number(guard.at) < INQ_COOLDOWN_MS) return 'cooldown';
    var hashes = Array.isArray(guard.hashes) ? guard.hashes : [];
    var sig = inquirySignature(payload);
    var same = hashes.filter(function (h) { return h === sig; }).length;
    if (same >= INQ_DUPLICATE_LIMIT) return 'duplicate';
    return '';
  }

  function rememberInquiry(payload) {
    var guard = loadInquiryGuard();
    var hashes = (Array.isArray(guard.hashes) ? guard.hashes : []).slice(-(INQ_HASH_KEEP - 1));
    hashes.push(inquirySignature(payload));
    saveInquiryGuard({ at: Date.now(), hashes: hashes });
  }

  /* '답변 알림 받기' 를 체크하면 이메일 칸이 필수가 됩니다 — 표시(선택 ↔ 필수)도 함께 바꿉니다. */
  function syncInquiryEmailRequired() {
    var notify = !!(els.inqNotify && els.inqNotify.checked);
    if (els.inqEmail) els.inqEmail.setAttribute('aria-required', notify ? 'true' : 'false');
    if (els.inqEmailMark) {
      var key = notify ? 'form.required' : 'form.optional';
      els.inqEmailMark.setAttribute('data-i18n', key);
      els.inqEmailMark.textContent = t(key);
      els.inqEmailMark.classList.toggle('req', notify);
      els.inqEmailMark.classList.toggle('opt', !notify);
    }
  }

  function renderInquiryDone() {
    if (!lastInquiry || !els.inquiryDoneHint) return;
    if (lastInquiry.status === 'ok') els.inquiryDoneHint.innerHTML = t('inquiry.doneOk');
    else if (lastInquiry.status === 'error') els.inquiryDoneHint.textContent = t('inquiry.doneError');
    else els.inquiryDoneHint.textContent = t('inquiry.doneDemo');
  }

  function submitInquiry(event) {
    event.preventDefault();
    setInquiryError('');

    var name = els.inqName.value.trim();
    var email = els.inqEmail.value.trim();
    var notify = !!(els.inqNotify && els.inqNotify.checked);
    var related = els.inqOrder.value.trim();
    var message = els.inqMessage.value.trim();

    if (!name) {
      setInquiryError(t('inquiry.errName'));
      els.inqName.focus();
      return;
    }
    /* 이메일은 선택 — 다만 적었다면 형식을 확인하고,
       알림을 받기로 했다면 꼭 있어야 합니다. */
    if (email && !contactEmail(email)) {
      setInquiryError(t('inquiry.errEmail'));
      els.inqEmail.focus();
      return;
    }
    if (notify && !contactEmail(email)) {
      setInquiryError(t('inquiry.errEmailRequired'));
      els.inqEmail.focus();
      return;
    }
    if (message.length < 2) {
      setInquiryError(t('inquiry.errMessage'));
      els.inqMessage.focus();
      return;
    }

    /* 숨긴 빈칸이 채워졌다면 사람이 쓴 문의가 아닙니다 — 조용히 넘깁니다 */
    if (els.inqHp && els.inqHp.value.trim()) {
      els.inquiryForm.hidden = true;
      els.inquiryDone.hidden = false;
      els.inquiryDoneNo.textContent = '—';
      lastInquiry = { status: 'demo', no: '—' };
      renderInquiryDone();
      return;
    }

    var payload = {
      type: 'inquiry',
      inquiryNo: inquiryNumber(),
      createdAt: stamp(new Date()),
      name: name,
      email: email,
      /* 시트의 '연락처' 열은 그대로 쓰므로 이메일을 여기에도 닿습니다 */
      contact: email,
      relatedOrderNo: related,
      message: message,
      emailNotify: notify ? 'Y' : 'N'
    };

    /* 도배·중복 방지 */
    var blocked = inquiryBlockReason(payload);
    if (blocked === 'cooldown') {
      setInquiryError(t('inquiry.errCooldown'));
      return;
    }
    if (blocked === 'duplicate') {
      setInquiryError(t('inquiry.errDuplicate'));
      return;
    }

    saveLocalInquiry(payload);

    var btn = els.inqSubmit;
    btn.disabled = true;
    btn.textContent = t('inquiry.sending');

    function done(status, json) {
      btn.disabled = false;
      btn.textContent = t('inquiry.submit');

      /* 서버가 중복·도배로 막았다면 그 자리에서 안내합니다 */
      if (status === 'error' && json && json.error) {
        if (json.error === 'duplicate_inquiry') { setInquiryError(t('inquiry.errDuplicate')); return; }
        if (json.error === 'too_many_requests') { setInquiryError(t('inquiry.errFlood')); return; }
      }

      if (status !== 'error') rememberInquiry(payload);

      els.inquiryForm.hidden = true;
      els.inquiryDone.hidden = false;
      els.inquiryDoneNo.textContent = payload.inquiryNo;
      lastInquiry = { status: status, no: payload.inquiryNo };
      renderInquiryDone();
    }

    if (!APPS_SCRIPT_URL) {
      setTimeout(function () { done('demo'); }, 300);
      return;
    }

    postOrder(payload, done);
  }

  function resetInquiryForm() {
    if (!els.inquiryForm) return;
    els.inquiryForm.reset();
    setInquiryError('');
    lastInquiry = null;
    syncInquiryEmailRequired();
    els.inquiryForm.hidden = false;
    els.inquiryDone.hidden = true;
  }

  /* ---------------------------------------------------------------------
     7. 복사 버튼
     --------------------------------------------------------------------- */
  function copyText(text, button) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
    }

    function mark() {
      if (!button) return;
      var original = button.getAttribute('data-label') || button.textContent;
      button.setAttribute('data-label', original);
      button.textContent = t('ui.copied');
      button.classList.add('is-done');
      setTimeout(function () {
        button.textContent = original;
        button.classList.remove('is-done');
      }, 1600);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(mark, function () { fallback(); mark(); });
    } else {
      fallback();
      mark();
    }
  }

  function bindCopyButtons() {
    $$('.copy-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-copy-target');
        var node = target ? document.getElementById(target) : null;
        if (!node) return;
        var text = node.textContent.trim();
        if (target === 'confirm-bank' || target === 'bank-account' || target === 'pay-bank') text = BANK.account;
        copyText(text, btn);
      });
    });

    var orderBtn = document.getElementById('copy-order-btn');
    if (orderBtn) orderBtn.addEventListener('click', function () { copyText(orderText(), orderBtn); });

    $$('[data-copy-text]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        copyText(btn.getAttribute('data-copy-text') || '', btn);
      });
    });
  }

  /* ---------------------------------------------------------------------
     7-1. 해외 결제 (Venmo · 支付宝) — 누르면 상세가 열립니다
     --------------------------------------------------------------------- */
  function applyPay() {
    var src = qrSrc();
    if (src) $$('img[data-qr-kind="alipay"]').forEach(function (img) { img.setAttribute('data-qr-src', src); });
  }

  /* 支付宝 QR — [data-qr-src] 가 붙은 이미지를 한 번만 불러오고, 실패하면 자리 표시를 보입니다. */
  var qrImagesLoaded = false;
  function loadQrImages() {
    if (qrImagesLoaded) return;
    qrImagesLoaded = true;
    $$('img[data-qr-src]').forEach(function (img) {
      var figure = img.closest('figure') || img.parentNode;
      var empty = figure ? figure.querySelector('[data-qr-empty]') : null;
      img.addEventListener('load', function () {
        img.hidden = false;
        if (empty) empty.hidden = true;
      });
      img.addEventListener('error', function () {
        img.hidden = true;
        if (empty) empty.hidden = false;
      });
      var src = img.getAttribute('data-qr-src') || qrSrc();
      if (src) img.src = src;
    });
  }

  function bindPayMethods() {
    var wrap = document.querySelector('[data-pay-methods]');
    if (!wrap) return;
    var buttons = $$('[data-pay-toggle]', wrap);
    var panels = $$('[data-pay-panel]', wrap);

    function setOpen(name) {
      buttons.forEach(function (btn) {
        var on = btn.getAttribute('data-pay-toggle') === name;
        btn.classList.toggle('is-open', on);
        btn.setAttribute('aria-expanded', on ? 'true' : 'false');
      });
      panels.forEach(function (panel) {
        panel.hidden = panel.getAttribute('data-pay-panel') !== name;
      });
      if (name === 'alipay') loadQrImages();
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var name = btn.getAttribute('data-pay-toggle');
        var isOpen = btn.getAttribute('aria-expanded') === 'true';
        setOpen(isOpen ? null : name);   /* 다시 누르면 접히고, 다른 로고를 누르면 그쪽으로 바뀝니다 */
      });
    });
  }

  /* ---------------------------------------------------------------------
     7-1-2. USD QR 크게 보기 — [data-qr-zoom="zelle|venmo|paypal"] 카드를 누르면
     큰 QR과 안내를 보여 줍니다. (모바일에서 화면을 아끼려고 카드는 작게 둡니다)
     --------------------------------------------------------------------- */
  function bindQrZoom() {
    var dlg = document.getElementById('qr-modal');
    if (!dlg) return;
    var title = document.getElementById('qr-modal-title');
    var img = document.getElementById('qr-modal-img');
    var idNode = document.getElementById('qr-modal-id');
    var note = document.getElementById('qr-modal-note');
    var copyBtn = document.getElementById('qr-modal-copy');
    var copyValue = '';

    function close() {
      if (typeof dlg.close === 'function') { if (dlg.open) dlg.close(); }
      else dlg.removeAttribute('open');
    }

    function open(brand) {
      var info = QR_BRANDS[brand];
      if (!info) return;
      if (title) title.textContent = info.name;
      if (img) {
        img.src = info.img;
        img.alt = t(info.altKey);
      }
      var idText = typeof info.id === 'function' ? info.id() : String(info.id || '');
      if (idNode) { idNode.textContent = idText; idNode.hidden = !idText; }
      if (note) note.textContent = t(info.noteKey);
      copyValue = info.copy ? idText : '';
      if (copyBtn) copyBtn.hidden = !copyValue;
      if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); }
      else dlg.setAttribute('open', '');
    }

    document.addEventListener('click', function (e) {
      if (!e.target.closest) return;
      var trigger = e.target.closest('[data-qr-zoom]');
      if (trigger) {
        e.preventDefault();
        open(trigger.getAttribute('data-qr-zoom'));
        return;
      }
      if (e.target.closest('[data-qr-modal-close]')) { e.preventDefault(); close(); return; }
      if (e.target === dlg) close();
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (copyValue) copyText(copyValue, copyBtn);
      });
    }
  }

  /* ---------------------------------------------------------------------
     7-1-3. 통신판매업 신고 면제 안내 — 푸터의 '신고 면제 대상'을 누르면
     왜 면제 대상인지와 근거 법령을 보여 줍니다.
     --------------------------------------------------------------------- */
  function bindReportModal() {
    var dlg = document.getElementById('report-modal');
    if (!dlg) return;

    function close() {
      if (typeof dlg.close === 'function') { if (dlg.open) dlg.close(); }
      else dlg.removeAttribute('open');
    }

    function open() {
      if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); }
      else dlg.setAttribute('open', '');
    }

    document.addEventListener('click', function (e) {
      if (!e.target.closest) return;
      if (e.target.closest('[data-report-open]')) { e.preventDefault(); open(); return; }
      if (e.target.closest('[data-report-close]')) { e.preventDefault(); close(); return; }
      if (e.target === dlg) close();
    });
  }

  /* ---------------------------------------------------------------------
     7-2. 문의하기 모달
     --------------------------------------------------------------------- */
  function bindInquiry() {
    var dialog = document.getElementById('inquiry');
    if (!dialog) return;

    function open() {
      if (typeof dialog.showModal === 'function') {
        if (!dialog.open) dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
      document.body.classList.add('inquiry-open');
    }

    function close() {
      if (typeof dialog.close === 'function') dialog.close();
      else dialog.removeAttribute('open');
      document.body.classList.remove('inquiry-open');
    }

    $$('[data-inquiry-open]').forEach(function (btn) { btn.addEventListener('click', open); });
    $$('[data-inquiry-close]').forEach(function (btn) { btn.addEventListener('click', close); });

    if (els.inqNotify) els.inqNotify.addEventListener('change', syncInquiryEmailRequired);
    syncInquiryEmailRequired();

    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) close();
    });
    dialog.addEventListener('close', function () {
      document.body.classList.remove('inquiry-open');
    });
  }

  /* ---------------------------------------------------------------------
     8. 초기화
     --------------------------------------------------------------------- */
  function cacheEls() {
    els.grid = document.getElementById('product-grid');
    els.summaryItems = document.getElementById('summary-items');
    els.sumSubtotal = document.getElementById('sum-subtotal');
    els.sumShipping = document.getElementById('sum-shipping');
    els.sumTotal = document.getElementById('sum-total');
    els.sumCount = document.getElementById('sum-count');
    els.sumDiscountRow = document.getElementById('sum-discount-row');
    els.sumDiscount = document.getElementById('sum-discount');
    els.submitTotal = document.getElementById('submit-total');
    els.cartBar = document.getElementById('cart-bar');
    els.barQty = document.getElementById('bar-qty');
    els.barTotal = document.getElementById('bar-total');
    els.main = document.querySelector('main');
    els.footer = document.querySelector('.site-footer');
    els.confirm = document.getElementById('confirm');
    els.confirmOrderNo = document.getElementById('confirm-order-no');
    els.confirmAmount = document.getElementById('confirm-amount');
    els.confirmBreakdown = document.getElementById('confirm-breakdown');
    els.confirmBank = document.getElementById('confirm-bank');
    els.confirmDepositorLine = document.getElementById('confirm-depositor-line');
    els.confirmItemsList = document.getElementById('confirm-items-list');
    els.confirmShippingLine = document.getElementById('confirm-shipping-line');
    els.confirmNotice = document.getElementById('confirm-notice');
    els.confirmLede = document.getElementById('confirm-lede');
    els.postalFields = document.getElementById('postal-fields');
    els.cuFields = document.getElementById('cu-fields');
    els.usFields = document.getElementById('us-fields');
    els.usRecipient = document.getElementById('us-recipient');
    els.usAddress = document.getElementById('us-address');
    els.usAddress2 = document.getElementById('us-address2');
    els.usCity = document.getElementById('us-city');
    els.usState = document.getElementById('us-state');
    els.usZip = document.getElementById('us-zip');
    els.errUsRecipient = document.getElementById('err-us-recipient');
    els.errUsAddress = document.getElementById('err-us-address');
    els.errUsCity = document.getElementById('err-us-city');
    els.errUsState = document.getElementById('err-us-state');
    els.errUsZip = document.getElementById('err-us-zip');
    els.usRateDetails = document.getElementById('us-rate-details');
    els.intlGuide = document.getElementById('intl-guide');
    els.intlCartList = document.getElementById('intl-cart-list');
    els.intlMail = document.getElementById('intl-mail-btn');
    els.domesticOnly = $$('[data-domestic]');
    els.name = document.getElementById('name');
    els.phone = document.getElementById('phone');
    els.depositor = document.getElementById('depositor');
    els.email = document.getElementById('email');
    els.depositDate = document.getElementById('deposit-date');
    els.postcode = document.getElementById('postcode');
    els.address = document.getElementById('address');
    els.address2 = document.getElementById('address2');
    els.findAddress = document.getElementById('find-address');
    els.addressManual = document.getElementById('address-manual');
    els.addressHint = document.getElementById('address-hint');
    els.postcodeModal = document.getElementById('postcode-modal');
    els.postcodeLayer = document.getElementById('postcode-layer');
    els.postcodeModalNote = document.getElementById('postcode-modal-note');
    els.cuStore = document.getElementById('cu-store');
    els.memo = document.getElementById('memo');
    els.agree = document.getElementById('agree');
    els.consentWrap = document.getElementById('consent-wrap');
    els.consent = document.getElementById('consent-notice');
    els.errConsent = document.getElementById('err-consent');
    els.emailNotify = document.getElementById('email-notify');
    els.postAgreeWrap = document.querySelector('[data-post-agree]');
    els.postAgree = document.getElementById('post-agree');
    els.errPostAgree = document.getElementById('err-post-agree');
    els.submitBtn = document.getElementById('submit-btn');
    els.errName = document.getElementById('err-name');
    els.errPhone = document.getElementById('err-phone');
    els.errEmail = document.getElementById('err-email');
    els.errShipping = document.getElementById('err-shipping');
    els.errAddress = document.getElementById('err-address');
    els.errCu = document.getElementById('err-cu');
    els.errForm = document.getElementById('err-form');
    els.errDepositor = document.getElementById('err-depositor');
    els.errDeposit = document.getElementById('err-deposit');
    els.payTotal = document.getElementById('pay-total');
    els.payBreakdown = document.getElementById('pay-breakdown');
    els.payBank = document.getElementById('pay-bank');
    els.agreeAmount = document.getElementById('agree-amount');
    els.stripeBtn = document.getElementById('stripe-btn');
    els.stripeTotal = document.getElementById('stripe-total');
    els.errStripe = document.getElementById('err-stripe');
    els.portoneBtn = document.getElementById('portone-btn');
    els.errPortone = document.getElementById('err-portone');
    els.portoneResult = document.getElementById('portone-result');
    els.stripeCancelNotice = document.getElementById('stripe-cancel-notice');
    els.usZipStatus = document.getElementById('us-zip-status');
    els.confirmStripeBlock = document.getElementById('confirm-stripe-block');
    els.confirmStripeState = document.getElementById('confirm-stripe-state');
    els.stripeRetryBtn = document.getElementById('stripe-retry-btn');
    els.copyOrderBtn = document.getElementById('copy-order-btn');
    els.lookupForm = document.getElementById('lookup-form');
    els.lookupName = document.getElementById('lookup-name');
    els.lookupOrder = document.getElementById('lookup-order');
    els.lookupPhone = document.getElementById('lookup-phone');
    els.lookupEmail = document.getElementById('lookup-email');
    els.lookupDate = document.getElementById('lookup-date');
    els.lookupResults = document.getElementById('lookup-results');
    els.lookupBtn = document.getElementById('lookup-btn');
    els.errLookup = document.getElementById('err-lookup');
    els.inquiryForm = document.getElementById('inquiry-form');
    els.inqName = document.getElementById('inq-name');
    els.inqEmail = document.getElementById('inq-email');
    els.inqEmailMark = document.getElementById('inq-email-mark');
    els.inqNotify = document.getElementById('inq-notify');
    els.inqOrder = document.getElementById('inq-order');
    els.inqMessage = document.getElementById('inq-message');
    els.inqHp = document.getElementById('inq-hp');
    els.errInquiry = document.getElementById('err-inquiry');
    els.inqSubmit = document.getElementById('inquiry-submit');
    els.inquiryDone = document.getElementById('inquiry-done');
    els.inquiryDoneNo = document.getElementById('inquiry-done-no');
    els.inquiryDoneHint = document.getElementById('inquiry-done-hint');
    els.confirmVisible = false;
  }

  function init() {
    cacheEls();
    renderProducts();

    /* 수량 버튼 — 이벤트 위임 */
    els.grid.addEventListener('click', function (e) {
      var plus = e.target.closest('.qty-plus');
      var minus = e.target.closest('.qty-minus');
      if (plus) {
        var id = plus.getAttribute('data-id');
        setQty(id, (cart[id] || 0) + 1);
      } else if (minus) {
        var id2 = minus.getAttribute('data-id');
        setQty(id2, (cart[id2] || 0) - 1);
      }
    });

    /* 배송 방식 변경 */
    $$('input[name="shipping"]').forEach(function (input) {
      input.addEventListener('change', function () {
        setError('Shipping', '');
        updateAll();
      });
    });

    /* 배송 국가 변경 — 그 나라에서 쓸 수 있는 배송 방식만 보여 주고, 기본 방식을 자동으로 고릅니다 */
    $$('input[name="ship-country"]').forEach(function (input) {
      input.addEventListener('change', function () {
        if (!input.checked) return;
        setError('Shipping', '');
        setShipCountry(input.value);
      });
    });

    /* 미국 ZIP(5자리) → 도시·주 자동 채우기 */
    if (els.usZip) els.usZip.addEventListener('input', lookupUsZip);

    /* Stripe 카드 결제 · 결제 확인 다시 시도 */
    if (els.stripeBtn) els.stripeBtn.addEventListener('click', startStripeCheckout);
    /* 포트원 V2 (KG이니시스) 카드·간편결제 테스트 */
    if (els.portoneBtn) els.portoneBtn.addEventListener('click', startPortonePayment);
    if (els.stripeRetryBtn) els.stripeRetryBtn.addEventListener('click', function () {
      if (!lastOrder || !lastOrder.stripe || !lastOrder.stripeSessionId) return;
      verifyStripePayment(lastOrder.orderNo, lastOrder.stripeSessionId);
    });

    /* 입력 시 오류 지우기 */
    [['name', 'Name'], ['phone', 'Phone'], ['email', 'Email'], ['cu-store', 'Cu'], ['postcode', 'Address'], ['address', 'Address'], ['agree', 'Form'],
     ['us-recipient', 'UsRecipient'], ['us-address', 'UsAddress'], ['us-city', 'UsCity'], ['us-state', 'UsState'], ['us-zip', 'UsZip']]
      .forEach(function (pair) {
        var node = document.getElementById(pair[0]);
        if (!node) return;
        var evt = (pair[0] === 'agree' || pair[0] === 'us-state') ? 'change' : 'input';
        node.addEventListener(evt, function () {
          if (pair[0] === 'postcode') clearPostcodeError();
          else setError(pair[1], '');
        });
      });

    /* 주소 검색 (한국어 화면) */
    syncAddressMode();
    if (els.findAddress) els.findAddress.addEventListener('click', openAddressSearch);
    if (els.addressManual) {
      els.addressManual.addEventListener('click', function () {
        addressManual = true;
        syncAddressMode();
        if (els.postcode) { try { els.postcode.focus(); } catch (e) { /* 무시 */ } }
      });
    }
    $$('[data-postcode-close]').forEach(function (node) {
      node.addEventListener('click', closeAddressSearch);
    });
    if (els.postcodeModal) {
      els.postcodeModal.addEventListener('close', function () {
        if (els.postcodeLayer) els.postcodeLayer.innerHTML = '';
      });
      els.postcodeModal.addEventListener('click', function (event) {
        if (event.target === els.postcodeModal) closeAddressSearch();
      });
    }
    I18N.onChange(function () {
      syncAddressMode();
      if (!addressSearchAvailable()) closeAddressSearch();
    });

    /* 입금자명 — 주문자 이름을 미리 채우고, 손님이 입금자명을 직접 고치기 전까지 따라 바꿉니다 */
    if (els.name && els.depositor) {
      var depositorTouched = !!els.depositor.value.trim();
      els.depositor.addEventListener('input', function () {
        depositorTouched = els.depositor.value.trim() !== '' && els.depositor.value !== els.name.value;
      });
      els.name.addEventListener('input', function () {
        if (depositorTouched) return;
        els.depositor.value = els.name.value;
        if (els.errDepositor && els.depositor.value.trim()) { els.errDepositor.textContent = ''; els.errDepositor.hidden = true; }
        var dw = els.depositor.closest('.field'); if (dw && els.depositor.value.trim()) dw.classList.remove('has-error');
      });
    }

    ['depositor', 'deposit-date'].forEach(function (id) {
      var node = document.getElementById(id);
      if (!node) return;
      node.addEventListener('input', function () {
        var err = id === 'depositor' ? els.errDepositor : els.errDeposit;
        if (err) { err.textContent = ''; err.hidden = true; }
        var wrap = node.closest('.field');
        if (wrap) wrap.classList.remove('has-error');
      });
    });

    document.getElementById('order-form').addEventListener('submit', submitOrder);

    /* 이메일 알림 체크를 바꾸면 이메일 오류 표시를 다시 맞춥니다 */
    if (els.emailNotify) {
      els.emailNotify.addEventListener('change', function () {
        if (!els.emailNotify.checked) setError('Email', '');
      });
    }

    /* 일반우편 동의를 체크하면 동의 오류를 바로 지웁니다 */
    if (els.postAgree) {
      els.postAgree.addEventListener('change', function () {
        if (els.postAgree.checked && els.errPostAgree) {
          els.errPostAgree.textContent = '';
          els.errPostAgree.hidden = true;
        }
      });
    }

    /* 안내 동의를 체크하면 동의 오류를 바로 지웁니다 */
    if (els.consent) {
      els.consent.addEventListener('change', function () {
        if (els.consent.checked) {
          if (els.errConsent) { els.errConsent.textContent = ''; els.errConsent.hidden = true; }
          if (els.consentWrap) els.consentWrap.classList.remove('is-error');
        }
      });
    }

    /* 입금 예정일 기본값: 오늘 (필요하면 바꿀 수 있음) */
    if (els.depositDate && !els.depositDate.value) els.depositDate.value = todayISO();

    /* 비회원 주문·문의 조회 */
    if (els.lookupForm) els.lookupForm.addEventListener('submit', handleLookup);

    /* 문의 폼 */
    if (els.inquiryForm) els.inquiryForm.addEventListener('submit', submitInquiry);
    $$('[data-inquiry-reset]').forEach(function (btn) {
      btn.addEventListener('click', resetInquiryForm);
    });

    /* 새 주문서 */
    var newOrder = document.getElementById('new-order-btn');
    if (newOrder) {
      newOrder.addEventListener('click', function (e) {
        e.preventDefault();
        els.confirm.hidden = true;
        els.main.hidden = false;
        els.footer.hidden = false;
        els.confirmVisible = false;
        document.getElementById('order-form').reset();
        if (els.errConsent) { els.errConsent.textContent = ''; els.errConsent.hidden = true; }
        if (els.consentWrap) els.consentWrap.classList.remove('is-error');
        if (els.depositDate) els.depositDate.value = todayISO();
        updateAll();
        var shop = document.getElementById('shop');
        if (shop) shop.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      });
    }

    /* 주문 완료 화면에서 주문 조회로 이동 */
    var confirmLookup = document.getElementById('confirm-lookup-btn');
    if (confirmLookup) {
      confirmLookup.addEventListener('click', function () {
        els.confirm.hidden = true;
        els.main.hidden = false;
        els.footer.hidden = false;
        els.confirmVisible = false;
        updateAll();
      });
    }

    applyPay();
    bindCopyButtons();
    bindPayMethods();
    bindQrZoom();
    bindReportModal();
    bindInquiry();
    setShipCountry('kr', { select: false, update: false });
    updateAll();
    handleStripeReturn();
    handlePortoneReturn();

    /* 통화가 바뀌면 금액을 그 통화로 다시 그립니다. */
    I18N.onCurrency(function () {
      updatePrices();
      updateAll();
      if (els.confirmVisible && lastOrder) renderConfirm();
    });

    /* 언어가 바뀌면 사전으로 다시 그리는 부분 */
    I18N.onChange(function () {
      renderProducts();
      updateAll();
      if (lastLookup) {
        renderLookup(lastLookup.orders, lastLookup.inquiries, lastLookup.note);
      } else if (els.lookupResults) {
        els.lookupResults.innerHTML = '<p class="lookup-empty">' + esc(t('lookup.initial')) + '</p>';
      }
      if (els.confirmVisible && lastOrder) renderConfirm();
      renderInquiryDone();
      renderPortoneNotice();
      if (portoneErrorKey) setPortoneError(portoneErrorKey);
    });

    /* 하단 바: 주문서 구간에서는 숨김 */
    window.addEventListener('scroll', positionCartBar, { passive: true });
    window.addEventListener('resize', positionCartBar);
    positionCartBar();
  }

  function positionCartBar() {
    if (!els.cartBar) return;
    if (els.cartBar.hidden) {
      els.cartBar.classList.remove('is-visible');
      return;
    }
    var order = document.getElementById('order');
    var inOrder = false;
    if (order) {
      var rect = order.getBoundingClientRect();
      inOrder = rect.top < window.innerHeight * 0.78 && rect.bottom > window.innerHeight * 0.2;
    }
    els.cartBar.classList.toggle('is-visible', !inOrder);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
