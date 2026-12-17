/* ==========================================================================
   에디터 H 스토어 — app.js
   상품 목록 · 슬라이드쇼 · 배송 규칙 · 주문서 전송
   ========================================================================== */

(function () {
  'use strict';

  var CONFIG = window.STORE_CONFIG || {};
  var BANK = CONFIG.BANK || { name: '우리은행', account: '1002-758-265291', holder: '유해나' };
  var APPS_SCRIPT_URL = (CONFIG.APPS_SCRIPT_URL || '').trim();

  /* ---------------------------------------------------------------------
     상품 목록은 data/items.js 에서 불러옵니다.
     (상품 추가·가격 수정은 그 파일만 고치면 됩니다)
     --------------------------------------------------------------------- */
  var STORE_ITEMS = Array.isArray(window.STORE_ITEMS) ? window.STORE_ITEMS : [];

  var PRODUCTS = STORE_ITEMS
    .filter(function (item) { return item.visible !== false; })  /* visible: false 는 사이트에서 숨김 */
    .map(function (item) {
    var images = Array.isArray(item.images) ? item.images : [];
    return {
      id: item.id,
      series: item.series || '',
      title: item.title || '',
      desc: item.description || '',
      price: Number(item.price) || 0,
      originalPrice: Number(item.originalPrice) || Number(item.price) || 0,
      slides: images,
      cover: images.length ? null : (item.cover || null)
    };
  });

  /* 배송 방식 */
  var SHIPPING = {
    post: { id: 'post', label: '일반우편', fee: 1200, maxQty: 1 },
    registered: { id: 'registered', label: '준등기', fee: 1800, maxQty: 3 },
    cu: { id: 'cu', label: 'CU끼리택배', fee: 1800, maxQty: Infinity }
  };

  var WON = new Intl.NumberFormat('ko-KR');
  var prefersReducedMotion = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  /* 장바구니 상태: id -> 수량 */
  var cart = {};

  var els = {};
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function won(n) { return WON.format(n) + '원'; }

  function productById(id) {
    for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
    return null;
  }

  function productLabel(p) {
    return p.title ? p.series + ' ' + p.title : p.series;
  }

  /* ---------------------------------------------------------------------
     1. 상품 카드 렌더링
     --------------------------------------------------------------------- */
  function renderProducts() {
    var grid = els.grid;
    var html = PRODUCTS.map(function (p) {
      var gallery = Array.isArray(p.slides) ? p.slides : [];
      var hasCoverArt = !gallery.length && !!p.cover;
      var isGallery = gallery.length > 1;
      var badge = isGallery
        ? '<span class="badge">연말 세일</span>'
        : '<span class="badge badge-quiet">연말 세일</span>';
      var off = Math.round((1 - p.price / p.originalPrice) * 1000) / 10;

      var dots = gallery.map(function (_, i) {
        return '<button type="button" class="ss-dot' + (i === 0 ? ' is-active' : '') +
          '" data-index="' + i + '" aria-label="' + (i + 1) + '번째 미리보기"></button>';
      }).join('');

      var nav = isGallery ?
        '<button type="button" class="ss-nav ss-prev" aria-label="이전 미리보기">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 5 8 12 15 19"></polyline></svg>' +
        '</button>' +
        '<button type="button" class="ss-nav ss-next" aria-label="다음 미리보기">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 5 16 12 9 19"></polyline></svg>' +
        '</button>' : '';

      var slides = gallery.map(function (src, i) {
        return '<figure class="slide' + (i === 0 ? ' is-active' : '') + '">' +
          '<img src="' + src + '" alt="' + esc(productLabel(p)) + ' 미리보기 ' + (i + 1) + '"' +
          (i === 0 ? '' : ' loading="lazy"') + ' decoding="async">' +
          '</figure>';
      }).join('');

      if (hasCoverArt) {
        var lines = String(p.cover.title || '').split('\n').map(function (line) {
          return '<span>' + esc(line) + '</span>';
        }).join('');
        slides = '<figure class="slide is-active">' +
            '<div class="cover-art cover-art-' + esc(p.cover.theme || 'paper') + '">' +
              '<div class="cover-top"><span class="cover-kicker">' + esc(p.cover.kicker || '') + '</span></div>' +
              '<div class="cover-mid">' +
                '<p class="cover-title">' + lines + '</p>' +
                (p.cover.sub ? '<p class="cover-sub">' + esc(p.cover.sub) + '</p>' : '') +
              '</div>' +
              '<div class="cover-bottom"><span class="cover-note">' + esc(p.cover.note || '표지 준비 중') + '</span></div>' +
            '</div>' +
          '</figure>';
      }

      return '' +
        '<article class="card" data-id="' + p.id + '">' +
          '<div class="card-media">' +
            '<div class="slideshow" data-slideshow role="group" aria-label="' + esc(productLabel(p)) + ' 미리보기">' +
              badge +
              '<div class="slides">' + slides + '</div>' +
              nav +
              (isGallery ? '<div class="ss-dots">' + dots + '</div>' : '') +
              (isGallery
                ? '<span class="ss-count">1 / ' + gallery.length + '</span>'
                : '<span class="ss-count">' + (hasCoverArt ? '표지' : '미리보기') + '</span>') +
            '</div>' +
          '</div>' +
          '<div class="card-body">' +
            (p.title ? '<p class="card-series">' + esc(p.series) + '</p>' : '') +
            '<h3 class="card-title">' + esc(p.title || p.series) + '</h3>' +
            '<p class="card-desc">' + esc(p.desc) + '</p>' +
            '<div class="card-price">' +
              '<span class="price-now">' + won(p.price) + '</span>' +
              '<span class="price-was">' + won(p.originalPrice) + '</span>' +
              '<span class="price-off">' + off + '% 할인</span>' +
            '</div>' +
            '<div class="card-buy">' +
              '<div class="qty">' +
                '<button type="button" class="qty-btn qty-minus" data-id="' + p.id + '" aria-label="' + esc(productLabel(p)) + ' 수량 줄이기" disabled>−</button>' +
                '<span class="qty-value" data-qty-for="' + p.id + '" aria-live="polite">0</span>' +
                '<button type="button" class="qty-btn qty-plus" data-id="' + p.id + '" aria-label="' + esc(productLabel(p)) + ' 수량 늘리기">+</button>' +
              '</div>' +
              '<p class="card-picked" data-picked-for="' + p.id + '"></p>' +
            '</div>' +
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
      .replace(/"/g, '&quot;');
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

    function restart() { show(index + 1); start(); }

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
      var t = e.changedTouches[0];
      var dx = t.clientX - startX;
      var dy = t.clientY - startY;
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
    return ship.fee;
  }

  function grandTotal() { return subtotal() + shippingFee(); }

  function setQty(id, qty) {
    var next = Math.max(0, Math.min(99, qty));
    if (next === 0) delete cart[id]; else cart[id] = next;
    updateAll();
  }

  function updateAll() {
    updateCards();
    updateShippingState();
    updateSummary();
    updateCartBar();
    updateAddressBlocks();
  }

  function updateCards() {
    PRODUCTS.forEach(function (p) {
      var q = cart[p.id] || 0;
      var valueEl = $('[data-qty-for="' + p.id + '"]');
      var minusEl = $('.qty-minus[data-id="' + p.id + '"]');
      var plusEl = $('.qty-plus[data-id="' + p.id + '"]');
      var pickedEl = $('[data-picked-for="' + p.id + '"]');
      var card = $('.card[data-id="' + p.id + '"]');
      if (valueEl) valueEl.textContent = q;
      if (minusEl) minusEl.disabled = q <= 0;
      if (plusEl) plusEl.disabled = q >= 99;
      if (pickedEl) pickedEl.textContent = q > 0 ? q + '권 담김' : '';
      if (card) card.classList.toggle('is-picked', q > 0);
    });
  }

  function updateShippingState() {
    var qty = totalQty();
    var current = selectedShippingId();
    var message = '';

    ['post', 'registered', 'cu'].forEach(function (id) {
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
          desc.textContent = '매거진을 1권 이상 담으면 고를 수 있습니다';
        } else if (qty > ship.maxQty) {
          desc.textContent = ship.label + ' — ' + ship.maxQty + '권까지만 고를 수 있습니다 (지금 ' + qty + '권)';
        } else {
          desc.textContent = id === 'post'
            ? '추적 불가 · 1권까지만 선택할 수 있습니다'
            : id === 'registered'
              ? '추적 가능 · 3권까지 선택할 수 있습니다'
              : '권수 제한 없음 · 받으실 CU 지점으로 배송';
        }
      }
      label.classList.toggle('is-selected', current === id && !blocked);
      if (current === id && blocked) {
        if (qty > ship.maxQty) {
          message = '담은 권수가 ' + qty + '권이 되어 ' + ship.label + '을(를) 쓸 수 없습니다. 다른 배송 방식을 골라 주세요.';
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
    var postal = (id === 'post' || id === 'registered');
    if (els.postalFields) els.postalFields.hidden = !postal;
    if (els.cuFields) els.cuFields.hidden = id !== 'cu';
  }

  function updateSummary() {
    var items = PRODUCTS.filter(function (p) { return (cart[p.id] || 0) > 0; });
    var html = items.length
      ? items.map(function (p) {
          return '<li>' +
            '<span class="summary-item-name">' + esc(productLabel(p)) + ' <span class="summary-item-qty">×' + cart[p.id] + '</span></span>' +
            '<span class="summary-item-amount">' + won(p.price * cart[p.id]) + '</span>' +
            '</li>';
        }).join('')
      : '<li class="summary-empty">아직 담은 매거진이 없습니다.</li>';

    if (els.summaryItems) els.summaryItems.innerHTML = html;
    if (els.sumSubtotal) els.sumSubtotal.textContent = won(subtotal());
    if (els.sumShipping) {
      var fee = shippingFee();
      els.sumShipping.textContent = selectedShippingId() && fee > 0 ? won(fee) : (selectedShippingId() ? '—' : '배송 방식 선택 전');
    }
    if (els.sumTotal) els.sumTotal.textContent = won(grandTotal());
    if (els.sumQty) els.sumQty.textContent = totalQty();
    if (els.submitTotal) els.submitTotal.textContent = won(grandTotal());

    /* 입금 확인 블록 */
    if (els.payTotal) els.payTotal.textContent = won(grandTotal());
    if (els.payBreakdown) {
      els.payBreakdown.textContent = '상품 ' + won(subtotal()) + ' + 배송비 ' +
        (shippingFee() > 0 ? won(shippingFee()) : '0원 (배송 방식 미선택)');
    }
    if (els.agreeAmount) els.agreeAmount.textContent = won(grandTotal());
  }

  function updateCartBar() {
    if (!els.cartBar) return;
    var show = totalQty() > 0 && !els.confirmVisible;
    els.cartBar.hidden = !show;
    document.body.classList.toggle('has-cart-bar', show);
    if (els.barQty) els.barQty.textContent = totalQty();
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
      Postcode: 'postcode', Address: 'address', Cu: 'cu-store', Name: 'name', Phone: 'phone', Email: 'email'
    };
    return document.getElementById(map[key] || key.toLowerCase());
  }

  function digits(str) { return String(str || '').replace(/[^0-9]/g, ''); }

  function validate() {
    var ok = true;
    var firstBad = null;

    setError('Name', '');
    setError('Phone', '');
    setError('Email', '');
    setError('Shipping', '');
    setError('Address', '');
    setError('Cu', '');
    setError('Form', '');
    if (els.errDepositor) { els.errDepositor.textContent = ''; els.errDepositor.hidden = true; }
    if (els.errDeposit) { els.errDeposit.textContent = ''; els.errDeposit.hidden = true; }
    if (els.depositor) { var dw = els.depositor.closest('.field'); if (dw) dw.classList.remove('has-error'); }
    if (els.depositDate) { var ddw = els.depositDate.closest('.field'); if (ddw) ddw.classList.remove('has-error'); }

    var name = els.name.value.trim();
    if (!name) { setError('Name', '주문자명을 입력해 주세요.'); ok = false; firstBad = firstBad || els.name; }

    var phone = digits(els.phone.value);
    if (!phone) { setError('Phone', '연락처를 입력해 주세요.'); ok = false; firstBad = firstBad || els.phone; }
    else if (phone.length < 9 || phone.length > 11) {
      setError('Phone', '연락처를 정확히 입력해 주세요. (예: 010-0000-0000)'); ok = false; firstBad = firstBad || els.phone;
    }

    var email = els.email.value.trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError('Email', '이메일 주소를 확인해 주세요.'); ok = false; firstBad = firstBad || els.email;
    }

    var shipId = selectedShippingId();
    if (!shipId) {
      setError('Shipping', totalQty() < 1 ? '매거진을 1권 이상 담아 주세요.' : '배송 방식을 골라 주세요.');
      ok = false;
      firstBad = firstBad || $('.ship-options');
    } else if (totalQty() > SHIPPING[shipId].maxQty) {
      setError('Shipping', '담은 권수에 맞는 배송 방식을 골라 주세요.'); ok = false;
    }

    if (shipId === 'post' || shipId === 'registered') {
      var postcode = els.postcode.value.trim();
      var address = els.address.value.trim();
      if (!postcode) { setError('Address', '우편번호를 입력해 주세요.'); ok = false; firstBad = firstBad || els.postcode; }
      else if (!address) { setError('Address', '주소를 입력해 주세요.'); ok = false; firstBad = firstBad || els.address; }
      setError('Postcode', '');
    }

    if (shipId === 'cu') {
      if (!els.cuStore.value.trim()) {
        setError('Cu', '수령하실 CU 지점명을 입력해 주세요.'); ok = false; firstBad = firstBad || els.cuStore;
      }
    }

    if (!els.depositor.value.trim()) {
      if (els.errDepositor) { els.errDepositor.textContent = '입금자명을 입력해 주세요. (통장에 찍히는 이름)'; els.errDepositor.hidden = false; }
      var dw2 = els.depositor.closest('.field'); if (dw2) dw2.classList.add('has-error');
      ok = false; firstBad = firstBad || els.depositor;
    }

    if (!els.depositDate.value) {
      if (els.errDeposit) { els.errDeposit.textContent = '입금한 날짜를 선택해 주세요.'; els.errDeposit.hidden = false; }
      var ddw2 = els.depositDate.closest('.field'); if (ddw2) ddw2.classList.add('has-error');
      ok = false; firstBad = firstBad || els.depositDate;
    }

    if (!els.agree.checked) {
      setError('Form', '위 계좌로 입금을 완료한 뒤 확인란에 체크해 주세요.');
      ok = false;
      firstBad = firstBad || els.agree;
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

  function buildPayload() {
    var shipId = selectedShippingId();
    var ship = SHIPPING[shipId];
    var items = PRODUCTS.filter(function (p) { return (cart[p.id] || 0) > 0; }).map(function (p) {
      return {
        name: productLabel(p),
        qty: cart[p.id],
        unitPrice: p.price,
        amount: p.price * cart[p.id]
      };
    });

    var dropoff;
    if (shipId === 'cu') {
      dropoff = 'CU ' + els.cuStore.value.trim().replace(/^CU\s*/i, '');
    } else {
      dropoff = '[' + els.postcode.value.trim() + '] ' + els.address.value.trim() +
        (els.address2.value.trim() ? ' ' + els.address2.value.trim() : '');
    }

    var name = els.name.value.trim();
    return {
      orderNo: orderNumber(),
      orderedAt: stamp(new Date()),
      name: name,
      phone: els.phone.value.trim(),
      depositor: els.depositor.value.trim() || name,
      email: els.email.value.trim(),
      depositDate: els.depositDate.value || todayISO(),
      items: items,
      itemsText: items.map(function (it) { return it.name + ' ×' + it.qty; }).join(' / '),
      totalQty: totalQty(),
      subtotal: subtotal(),
      shippingId: shipId,
      shippingMethod: ship.label,
      shippingFee: ship.fee,
      total: subtotal() + ship.fee,
      dropoff: dropoff,
      memo: els.memo.value.trim()
    };
  }

  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function submitOrder(event) {
    event.preventDefault();

    if (totalQty() < 1) {
      setError('Shipping', '매거진을 1권 이상 담아 주세요.');
      var shop = document.getElementById('shop');
      if (shop) shop.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      return;
    }

    if (!validate()) return;

    var payload = buildPayload();
    var btn = els.submitBtn;
    btn.disabled = true;
    var originalLabel = btn.innerHTML;
    btn.textContent = '주문서 보내는 중…';

    function done(status) {
      btn.disabled = false;
      btn.innerHTML = originalLabel;
      /* innerHTML을 되살리면 버튼 안 금액 요소가 새로 생기므로 참조를 다시 잡습니다 */
      els.submitTotal = document.getElementById('submit-total');
      showConfirm(payload, status);
    }
    if (!APPS_SCRIPT_URL) {
      /* config.js에 Apps Script 주소가 아직 없을 때 — 화면 확인용 */
      setTimeout(function () { done('demo'); }, 400);
      return;
    }

    fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'cors',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    })
      .then(function (res) { return res.text(); })
      .then(function (text) {
        var json = null;
        try { json = JSON.parse(text); } catch (e) {}
        if (json && json.ok === false) done('error');
        else done('ok');
      })
      .catch(function () { done('error'); });
  }

  /* ---------------------------------------------------------------------
     6. 주문 완료 화면
     --------------------------------------------------------------------- */
  var lastOrder = null;

  function showConfirm(payload, status) {
    lastOrder = payload;
    saveLocalOrder(payload);
    els.confirmOrderNo.textContent = payload.orderNo;
    els.confirmAmount.textContent = won(payload.total);
    els.confirmBreakdown.textContent = '상품 ' + won(payload.subtotal) + ' + 배송비 ' + won(payload.shippingFee);
    els.confirmBank.textContent = BANK.name + ' ' + BANK.account;
    els.confirmDepositor.textContent = payload.depositor;
    if (els.confirmDepositDate) els.confirmDepositDate.textContent = payload.depositDate || '—';

    els.confirmItemsList.innerHTML = payload.items.map(function (it) {
      return '<li><span>' + esc(it.name) + ' ×' + it.qty + '</span><span>' + won(it.amount) + '</span></li>';
    }).join('');

    els.confirmShippingLine.textContent = payload.shippingMethod + ' · 배송비 ' + won(payload.shippingFee) + ' · ' + payload.dropoff;

    var notice = els.confirmNotice;
    if (status === 'demo') {
      notice.hidden = false;
      notice.textContent = '미리보기 모드입니다. config.js에 Apps Script 웹 앱 주소가 아직 없어서 주문이 시트에 기록되지 않았습니다. 아래 주문 내용을 복사해 hannah.yoo.hy@gmail.com으로 보내 주세요.';
    } else if (status === 'error') {
      notice.hidden = false;
      notice.textContent = '자동 접수가 확인되지 않았습니다. 주문번호를 보관하고, 아래 주문 내용을 복사해 hannah.yoo.hy@gmail.com으로 보내 주세요.';
    } else {
      notice.hidden = true;
      notice.textContent = '';
    }

    els.confirmLede.textContent = status === 'ok'
      ? '입금하신 내용으로 접수되었습니다. 입금이 확인되면 주문 순서대로 발송합니다.'
      : '아래 주문 내용을 확인해 주세요. 입금이 확인되면 발송합니다.';

    els.confirmVisible = true;
    els.main.hidden = true;
    els.footer.hidden = true;
    els.confirm.hidden = false;
    if (els.lookupResults) {
      els.lookupResults.innerHTML = '<p class="lookup-empty">조회 결과가 여기에 표시됩니다.</p>';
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

  function orderText() {
    if (!lastOrder) return '';
    var o = lastOrder;
    var lines = [
      '[에디터 H 스토어 주문]',
      '주문번호: ' + o.orderNo,
      '주문일시: ' + o.orderedAt,
      '주문자명: ' + o.name,
      '연락처: ' + o.phone,
      '입금자명: ' + o.depositor,
      '입금일: ' + (o.depositDate || '—'),
      '',
      '주문 상품',
      o.items.map(function (it) { return '· ' + it.name + ' ×' + it.qty + ' — ' + won(it.amount); }).join('\n'),
      '',
      '총 권수: ' + o.totalQty + '권',
      '상품금액: ' + won(o.subtotal),
      '배송방식: ' + o.shippingMethod,
      '배송비: ' + won(o.shippingFee),
      '총 결제금액: ' + won(o.total),
      '배송지: ' + o.dropoff,
      '이메일: ' + (o.email || '—'),
      '요청사항: ' + (o.memo || '—'),
      '',
      '입금 계좌: ' + BANK.name + ' ' + BANK.account + ' (예금주 ' + BANK.holder + ')'
    ];
    return lines.join('\n');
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
      email: payload.email || '',      itemsText: payload.itemsText,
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
      if (q.date) hits.push(String(o.orderedAt || '').slice(0, 10) === q.date || String(o.depositDate || '') === q.date);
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
      if (q.date) hits.push(String(o.createdAt || '').slice(0, 10) === q.date);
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

  function handleLookup(event) {
    event.preventDefault();
    var q = lookupQuery();
    setLookupError('');

    if (!q.name) {
      setLookupError('이름을 입력해 주세요.');
      els.lookupName.focus();
      return;
    }
    if (!q.code && !q.phone && !q.email && !q.date) {
      setLookupError('이름 외에 주문번호·문의번호·이메일·연락처·날짜 중 하나 이상을 입력해 주세요.');
      els.lookupOrder.focus();
      return;
    }

    var btn = els.lookupBtn;
    var label = btn.textContent;
    btn.disabled = true;
    btn.textContent = '조회 중…';

    function finish(orders, inquiries, note) {
      btn.disabled = false;
      btn.textContent = label;
      renderLookup(orders, inquiries, note);
    }

    if (!APPS_SCRIPT_URL) {
      finish(lookupLocalOrders(q), lookupLocalInquiries(q),
        '미리보기 모드입니다. Apps Script를 연결하기 전에는 이 브라우저에서 남긴 주문·문의만 조회됩니다.');
      return;
    }

    var params = ['name=' + encodeURIComponent(els.lookupName.value.trim())];
    if (els.lookupOrder.value.trim()) params.push('code=' + encodeURIComponent(els.lookupOrder.value.trim()));
    if (els.lookupPhone.value.trim()) params.push('phone=' + encodeURIComponent(els.lookupPhone.value.trim()));
    if (els.lookupEmail.value.trim()) params.push('email=' + encodeURIComponent(els.lookupEmail.value.trim()));
    if (q.date) params.push('date=' + encodeURIComponent(q.date));

    var url = APPS_SCRIPT_URL + (APPS_SCRIPT_URL.indexOf('?') === -1 ? '?' : '&') + params.join('&');

    fetch(url, { method: 'GET', mode: 'cors', redirect: 'follow' })
      .then(function (res) { return res.text(); })
      .then(function (text) {
        var json = null;
        try { json = JSON.parse(text); } catch (e) {}
        if (json && json.ok && (Array.isArray(json.orders) || Array.isArray(json.inquiries))) {
          finish(json.orders || [], json.inquiries || [], '');
        } else {
          finish(lookupLocalOrders(q), lookupLocalInquiries(q),
            '주문·문의를 불러오지 못했습니다. 이 브라우저에 남아 있는 기록만 보여 줍니다.');
        }
      })
      .catch(function () {
        finish(lookupLocalOrders(q), lookupLocalInquiries(q),
          '주문·문의를 불러오지 못했습니다. 이 브라우저에 남아 있는 기록만 보여 줍니다.');
      });
  }

  function metaRow(label, value, opts) {
    opts = opts || {};
    return '<div' + (opts.wide ? ' class="order-meta-wide"' : '') + '>' +
      '<dt>' + esc(label) + '</dt>' +
      '<dd' + (opts.cls ? ' class="' + opts.cls + '"' : '') + '>' + esc(value) + '</dd></div>';
  }

  function orderItemHtml(o) {
    var deposit = String(o.depositStatus || '미확인');
    var ship = String(o.shippingStatus || '접수');
    var shippingDone = /발송|배송|완료/.test(ship);
    return '<article class="order-item">' +
      '<div class="order-item-head">' +
        '<p class="order-no">' + esc(o.orderNo || '') + '</p>' +
        '<span class="order-status ' + (shippingDone ? 'is-done' : 'is-wait') + '">' + esc(ship) + '</span>' +
      '</div>' +
      '<dl class="order-meta">' +
        metaRow('주문일시', o.orderedAt || '—') +
        metaRow('입금예정일', o.depositDate || '—') +
        metaRow('총권수', (o.totalQty || 0) + '권') +
        metaRow('배송방식', o.shippingMethod || '—') +
        metaRow('총 결제금액', won(o.total || 0), { cls: 'order-amount' }) +
        metaRow('입금확인', deposit, { cls: deposit === '확인' ? 'order-amount' : '' }) +
        metaRow('운송장번호', o.tracking || '—') +
        metaRow('주문상품', o.itemsText || '—', { wide: true }) +
      '</dl>' +
    '</article>';
  }

  function inquiryItemHtml(o) {
    var answered = !!(o.answer && String(o.answer).trim());
    var answerDate = o.answeredAt ? String(o.answeredAt) : '';
    return '<article class="order-item inquiry-item">' +
      '<div class="order-item-head">' +
        '<p class="order-no">' + esc(o.inquiryNo || '') + '</p>' +
        '<span class="order-status ' + (answered ? 'is-done' : 'is-wait') + '">' + (answered ? '답변완료' : '답변대기') + '</span>' +
      '</div>' +
      '<dl class="order-meta">' +
        metaRow('접수일시', o.createdAt || '—') +
        metaRow('관련 주문', o.relatedOrderNo || '—') +
      '</dl>' +
      '<p class="inquiry-message">' + esc(o.message || '') + '</p>' +
      (answered
        ? '<div class="inquiry-answer">' +
            '<span class="inquiry-answer-label">답변</span>' +
            '<span class="inquiry-answer-text">' + esc(o.answer) + '</span>' +
            (answerDate ? '<span class="inquiry-answer-label">' + esc(answerDate) + '</span>' : '') +
          '</div>'
        : '<p class="inquiry-answer-wait">아직 답변이 등록되지 않았습니다. 답변이 달리면 이 화면에 표시되고, 급한 문의는 <a href="mailto:hannah.yoo.hy@gmail.com">hannah.yoo.hy@gmail.com</a>으로도 보내 주세요.</p>') +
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
        '일치하는 주문이나 문의를 찾지 못했습니다. 이름 표기와 확인 정보를 다시 확인해 주세요.<br>' +
        '계속 찾기 어려우면 <a href="mailto:hannah.yoo.hy@gmail.com">hannah.yoo.hy@gmail.com</a>으로 문의해 주세요.' +
        '</p>';
      return;
    }

    var html = (note ? '<p class="lookup-hint">' + esc(note) + '</p>' : '') +
      '<p class="lookup-count">주문 ' + o.length + '건 · 문의 ' + n.length + '건</p>';

    if (o.length) {
      html += '<div class="lookup-group">' +
        '<h3 class="lookup-subtitle">주문 내역</h3>' +
        o.map(orderItemHtml).join('') +
        '</div>';
    }
    if (n.length) {
      html += '<div class="lookup-group">' +
        '<h3 class="lookup-subtitle">문의 및 답변</h3>' +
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

  function submitInquiry(event) {
    event.preventDefault();
    setInquiryError('');

    var name = els.inqName.value.trim();
    var contact = els.inqContact.value.trim();
    var related = els.inqOrder.value.trim();
    var message = els.inqMessage.value.trim();

    if (!name) {
      setInquiryError('이름을 입력해 주세요.');
      els.inqName.focus();
      return;
    }
    if (!contact) {
      setInquiryError('답변받을 이메일이나 연락처를 적어 주세요.');
      els.inqContact.focus();
      return;
    }
    if (!contactEmail(contact) && normPhone(contact).length < 9) {
      setInquiryError('연락처를 이메일 주소나 휴대폰 번호로 적어 주세요.');
      els.inqContact.focus();
      return;
    }
    if (message.length < 2) {
      setInquiryError('문의 내용을 적어 주세요.');
      els.inqMessage.focus();
      return;
    }

    var payload = {
      type: 'inquiry',
      inquiryNo: inquiryNumber(),
      createdAt: stamp(new Date()),
      name: name,
      contact: contact,
      relatedOrderNo: related,
      message: message
    };

    saveLocalInquiry(payload);

    var btn = els.inqSubmit;
    var label = '문의 보내기';
    btn.disabled = true;
    btn.textContent = '보내는 중…';

    function done(status) {
      btn.disabled = false;
      btn.textContent = label;
      els.inquiryForm.hidden = true;
      els.inquiryDone.hidden = false;
      els.inquiryDoneNo.textContent = payload.inquiryNo;
      if (status === 'ok') {
        els.inquiryDoneHint.innerHTML = '문의가 접수되었습니다. 답변이 등록되면 아래 <strong>내 주문·문의 조회</strong>에서 확인할 수 있습니다.';
      } else if (status === 'error') {
        els.inquiryDoneHint.textContent = '자동 접수가 확인되지 않았습니다. 문의번호를 보관하고 hannah.yoo.hy@gmail.com으로도 알려 주세요.';
      } else {
        els.inquiryDoneHint.textContent = '미리보기 모드입니다. 이 브라우저에만 저장되었고, Apps Script를 연결하면 시트(문의내역)로 접수됩니다.';
      }
    }

    if (!APPS_SCRIPT_URL) {
      setTimeout(function () { done('demo'); }, 300);
      return;
    }

    fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'cors',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    })
      .then(function (res) { return res.text(); })
      .then(function (text) {
        var json = null;
        try { json = JSON.parse(text); } catch (e) {}
        done(json && json.ok === true ? 'ok' : 'error');
      })
      .catch(function () { done('error'); });
  }

  function resetInquiryForm() {
    if (!els.inquiryForm) return;
    els.inquiryForm.reset();
    setInquiryError('');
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
      button.textContent = '복사됨';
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
        if (target === 'confirm-bank') text = BANK.account;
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
    els.sumQty = document.getElementById('sum-qty');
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
    els.confirmDepositor = document.getElementById('confirm-depositor');
    els.confirmDepositDate = document.getElementById('confirm-deposit-date');
    els.confirmItemsList = document.getElementById('confirm-items-list');
    els.confirmShippingLine = document.getElementById('confirm-shipping-line');
    els.confirmNotice = document.getElementById('confirm-notice');
    els.confirmLede = document.getElementById('confirm-lede');
    els.postalFields = document.getElementById('postal-fields');
    els.cuFields = document.getElementById('cu-fields');
    els.name = document.getElementById('name');
    els.phone = document.getElementById('phone');
    els.depositor = document.getElementById('depositor');
    els.email = document.getElementById('email');
    els.depositDate = document.getElementById('deposit-date');
    els.postcode = document.getElementById('postcode');
    els.address = document.getElementById('address');
    els.address2 = document.getElementById('address2');
    els.cuStore = document.getElementById('cu-store');
    els.memo = document.getElementById('memo');
    els.agree = document.getElementById('agree');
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
    els.inqContact = document.getElementById('inq-contact');
    els.inqOrder = document.getElementById('inq-order');
    els.inqMessage = document.getElementById('inq-message');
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

    /* 브랜드 정보 */
    var bankName = document.getElementById('bank-label');
    if (bankName) bankName.textContent = BANK.name;
    var bankAccount = document.getElementById('bank-account');
    if (bankAccount) bankAccount.textContent = BANK.account;
    var bankHolder = document.getElementById('bank-holder');
    if (bankHolder) bankHolder.textContent = BANK.holder;
    if (els.payBank) els.payBank.textContent = BANK.name + ' ' + BANK.account;
    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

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

    /* 입력 시 오류 지우기 */
    [['name', 'Name'], ['phone', 'Phone'], ['email', 'Email'], ['cu-store', 'Cu'], ['postcode', 'Address'], ['address', 'Address'], ['agree', 'Form']]
      .forEach(function (pair) {
        var node = document.getElementById(pair[0]);
        if (!node) return;
        var evt = pair[0] === 'agree' ? 'change' : 'input';
        node.addEventListener(evt, function () { setError(pair[1], ''); });
      });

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

    bindCopyButtons();
    bindInquiry();
    updateAll();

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
