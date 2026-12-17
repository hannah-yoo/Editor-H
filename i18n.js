/* ==========================================================================
   에디터 H 스토어 — i18n.js
   한국어 / English 문구 사전과 언어 전환 (KR / EN, ?lang=en)
   --------------------------------------------------------------------------
   · 모든 화면 문구는 이 파일의 사전에 모아 두었습니다.
   · HTML의 정적 문구는 data-i18n / data-i18n-html / data-i18n-ph / data-i18n-aria
     속성으로, app.js가 만드는 문구는 EditorHI18n.t('key') 로 불러옵니다.
   · 문구를 고칠 때는 아래 STRINGS 의 같은 key 를 ko / en 양쪽에서 함께 고치세요.
   ========================================================================== */

(function () {
  'use strict';

  var STRINGS = {
    /* ======================= 한국어 ======================= */
    ko: {
      'meta.title': '장, 장, 장. — 독립 매거진',
      'meta.description': '독립 매거진 장, 장, 장. 제1–3권호를 연말 기념 25% 할인가로 보내드립니다. 3권마다 2,000원, 5권마다 3,000원 묶음 할인. 국내는 무통장입금, 해외는 이메일 문의로 주문합니다.',
      'meta.ogTitle': '장, 장, 장.',
      'meta.ogDescription': '장, 장, 장. 제1–3권호 — 연말 기념 25% 할인',

      'a11y.skip': '본문으로 바로 가기',
      'a11y.nav': '주요 메뉴',
      'a11y.lang': '언어 선택',
      'a11y.brand': '장, 장, 장. 홈으로',

      'brand.name': '장, 장, 장.',
      'brand.sub': '에디터 H 스토어',

      'nav.magazine': '매거진',
      'nav.order': '주문서',
      'nav.lookup': '주문·문의',
      'nav.guide': '주문 안내',
      'nav.inquiry': '문의',

      'hero.eyebrow': 'INDEPENDENT MAGAZINE · 연말 세일',
      'hero.title': '장, 장, 장.',
      'hero.tagline': '장롱 속 라이프스타일을,<br>마당으로.',
      'hero.lede': '유별난 행동에도 저마다의 이야기가 있는 법. 장롱 장(欌), 마당 장(場), 문서 장(狀)을 쓰는 독립 매거진 <strong class="title-heavy">장, 장, 장.</strong> 매 권호마다 장롱처럼 깊숙한 곳에 숨어있는 독특한 라이프스타일을 발굴해 모두가 보는 마당으로 끌어낸 뒤 문서화한다.',
      'hero.cta1': '매거진 보기',
      'hero.cta2': '배송·입금 안내',
      'hero.priceLabel': '세일 가격',
      'hero.price': '<strong class="title-heavy">장, 장, 장.</strong> 제1~3권호 · 권당 6,000원 (정가 8,000원)',
      'hero.bankLabel': '입금 계좌',
      'hero.bank': '우리은행 1002-758-265291 (예금주 유해나)',

      'shop.title': '매거진',
      'shop.note': '권호별로 수량을 담아 주세요. 담은 수량에 따라 고를 수 있는 배송 방식이 달라집니다.',
      'shop.bundle': '3권마다 2,000원 · 5권마다 3,000원 추가 할인',
      'shop.noscript': '주문서를 사용하려면 브라우저에서 자바스크립트를 켜 주세요. 문의: <a href="mailto:hannah.yoo.hy@gmail.com">hannah.yoo.hy@gmail.com</a>',

      'order.title': '주문서',
      'order.note': '금액과 계좌를 확인해 <strong>먼저 입금</strong>한 뒤 주문서를 보내 주세요. 주문번호가 발급되고, 입금이 확인되면 발송됩니다.',

      'summary.title': '주문 요약',
      'summary.empty': '아직 담은 매거진이 없습니다.',
      'summary.subtotal': '상품금액',
      'summary.shipping': '포장·배송비',
      'summary.total': '총 결제금액',
      'summary.discount': '묶음 할인',
      'summary.count': { one: '총 {n}권', other: '총 {n}권' },
      'summary.shipNone': '배송 방식 선택 전',
      'summary.shipQuoted': '별도 안내',

      'bank.title': '무통장입금',
      'bank.holder': '예금주',
      'bank.hint': '입금자명이 주문자명과 다르면 주문서에 적어 주세요.',
      'ui.copy': '복사',
      'ui.copied': '복사됨',

      'form.orderer': '주문자 정보',
      'form.name': '주문자명',
      'form.namePh': '이름',
      'form.required': '필수',
      'form.optional': '선택',
      'form.phone': '연락처',
      'form.phonePh': '010-0000-0000',
      'form.email': '이메일',
      'form.emailPh': 'example@mail.com',

      'form.shipTitle': '배송 방식',
      'form.shipNote': '담은 수량에 따라 고를 수 있는 방식이 달라집니다.',
      'ship.post.name': '일반우편',
      'ship.post.fee': '1,200원',
      'ship.post.desc': '추적 불가 · 1권까지만 선택할 수 있습니다',
      'ship.registered.name': '준등기',
      'ship.registered.fee': '2,000원',
      'ship.registered.desc': '추적 가능 · 3권까지 선택할 수 있습니다',
      'ship.parcel.name': '일반택배',
      'ship.parcel.fee': '3,500원',
      'ship.parcel.desc': '권수 제한 없음 · 우편번호·주소로 집까지 배송',
      'ship.cu.name': 'CU끼리택배',
      'ship.cu.fee': '2,000원',
      'ship.cu.desc': '권수 제한 없음 · 받으실 CU 지점으로 배송',
      'ship.intl.name': '해외우편',
      'ship.intl.fee': '문의 후 진행',
      'ship.intl.desc': '권수 제한 없음 · 포장·배송비는 이메일로 안내',
      'ship.need': '매거진을 1권 이상 담으면 고를 수 있습니다',
      'ship.max': '{name} — {maxText}까지만 고를 수 있습니다 (지금 {qtyText})',
      'ship.off': '담은 권수가 {qtyText}이 되어 {name}을(를) 쓸 수 없습니다. 다른 배송 방식을 골라 주세요.',

      'form.postcode': '우편번호',
      'form.postcodePh': '00000',
      'form.address': '주소',
      'form.addressPh': '도로명 주소',
      'form.address2': '상세주소',
      'form.address2Ph': '동·호수 (있을 경우)',
      'form.cuStore': '수령하실 CU 편의점 지점명',
      'form.cuStorePh': '예: CU 홍대점',
      'form.cuStoreHint': '받으실 지점 이름을 정확히 적어 주세요. 지점을 잘 모르면 가장 가까운 CU 지점명을 적어 주시면 확인 후 안내드립니다.',

      'form.requestTitle': '요청사항',
      'form.memo': '요청사항',
      'form.memoPh': '포장, 배송 관련 요청을 적어 주세요.',

      'form.payTitle': '입금 확인',
      'form.payLabel': '입금하실 금액',
      'form.payHolder': '예금주 유해나',
      'form.copyAccount': '계좌번호 복사',
      'form.payNote': '<strong>위 계좌로 먼저 입금</strong>한 뒤 주문서를 보내 주세요.',
      'form.depositor': '입금자명',
      'form.depositorPh': '통장에 찍히는 이름',
      'form.depositDate': '입금일',
      'form.agreePrefix': '위 계좌로 총 결제 금액',
      'form.agreeSuffix': '입금을 완료했습니다.',
      'form.submitLabel': '입금 완료 · 주문서 보내기',
      'form.submitNote': '입금이 확인되면 주문 순서대로 포장해 발송합니다.',
      'form.payBreakdown': '상품 {sub} + 포장·배송비 {ship}',
      'form.payBreakdownNone': '상품 {sub} + 포장·배송비 0원 (배송 방식 미선택)',
      'form.payBreakdownSale': '상품 {gross} − 묶음 할인 {discount} + 포장·배송비 {ship}',

      'lookup.title': '내 주문·문의 조회',
      'lookup.note': '회원가입 없이 주문 내역과 문의 답변을 확인할 수 있습니다. 이름과 확인 정보가 맞을 때만 보이고, 최근 글이 위에 나옵니다.',
      'lookup.name': '이름',
      'lookup.namePh': '주문자명 또는 입금자명',
      'lookup.code': '주문번호 / 문의번호',
      'lookup.phone': '연락처',
      'lookup.email': '이메일',
      'lookup.date': '주문일 / 입금예정일',
      'lookup.hint': '이름과 함께 위 항목 중 <strong>하나 이상</strong>을 입력해 주세요. 입력한 정보가 일치하는 주문과 문의만 보여 줍니다.',
      'lookup.button': '조회하기',
      'lookup.loading': '조회 중…',
      'lookup.initial': '조회 결과가 여기에 표시됩니다.',
      'lookup.empty': '일치하는 주문이나 문의를 찾지 못했습니다. 이름 표기와 확인 정보를 다시 확인해 주세요.<br>계속 찾기 어려우면 <a href="mailto:hannah.yoo.hy@gmail.com">hannah.yoo.hy@gmail.com</a>으로 문의해 주세요.',
      'lookup.noteDemo': '미리보기 모드입니다. Apps Script를 연결하기 전에는 이 브라우저에서 남긴 주문·문의만 조회됩니다.',
      'lookup.noteFail': '주문·문의를 불러오지 못했습니다. 이 브라우저에 남아 있는 기록만 보여 줍니다.',
      'lookup.count': { one: '주문 {orders}건 · 문의 {inquiries}건', other: '주문 {orders}건 · 문의 {inquiries}건' },
      'lookup.orders': '주문 내역',
      'lookup.inquiries': '문의 및 답변',
      'lookup.errName': '이름을 입력해 주세요.',
      'lookup.errNeed': '이름 외에 주문번호·문의번호·이메일·연락처·날짜 중 하나 이상을 입력해 주세요.',
      'lookup.answered': '답변완료',
      'lookup.waiting': '답변대기',

      'meta.orderedAt': '주문일시',
      'meta.depositDate': '입금예정일',
      'meta.copies': '총권수',
      'meta.copiesValue': { one: '{n}권', other: '{n}권' },
      'meta.shipping': '배송방식',
      'meta.total': '총 결제금액',
      'meta.depositStatus': '입금확인',
      'meta.tracking': '운송장번호',
      'meta.items': '주문상품',
      'meta.receivedAt': '접수일시',
      'meta.relatedOrder': '관련 주문',
      'meta.dropoff': '배송지',
      'meta.answerLabel': '답변',
      'meta.answerWait': '아직 답변이 등록되지 않았습니다. 답변이 달리면 이 화면에 표시되고, 급한 문의는 <a href="mailto:hannah.yoo.hy@gmail.com">hannah.yoo.hy@gmail.com</a>으로도 보내 주세요.',

      'guide.title': '주문 안내',
      'guide.shipTitle': '배송 방식과 포장·배송비',
      'guide.payTitle': '입금과 발송',
      'guide.saleTitle': '세일 가격',
      'guide.postK': '일반우편',
      'guide.postV': '1,200원',
      'guide.postD': '추적 불가 · 1권까지만',
      'guide.regK': '준등기',
      'guide.regV': '2,000원',
      'guide.regD': '추적 가능 · 3권까지',
      'guide.parcelK': '일반택배',
      'guide.parcelV': '3,500원',
      'guide.parcelD': '권수 제한 없음 · 집으로 배송',
      'guide.cuK': 'CU끼리택배',
      'guide.cuV': '2,000원',
      'guide.cuD': '권수 제한 없음 · CU 지점 수령',
      'guide.intlK': '해외우편',
      'guide.intlV': '문의 후 진행',
      'guide.intlD': '해외 포장·배송비·결제 방법은 이메일로 안내',
      'guide.shipHint': '담은 권수가 방식을 넘어서면 그 방식은 선택할 수 없게 바뀝니다.',
      'guide.step1': '주문서를 보내면 <strong>주문번호</strong>가 발급됩니다.',
      'guide.step2': '<strong>우리은행 1002-758-265291</strong> (예금주 유해나)로 총 결제금액을 입금합니다.',
      'guide.step3': '입금이 확인되면 주문 순서대로 포장해 발송합니다.',
      'guide.payHint': '입금자명이 주문자명과 다르면 주문서의 입금자명 칸에 적어 주세요.',
      'guide.saleK': '장, 장, 장.',
      'guide.saleV': '6,000원',
      'guide.saleD': '정가 8,000원 · 권당',
      'guide.saleHint': '권호를 섞어 담아도 권당 가격 그대로 적용됩니다.',
      'guide.bundleK': '묶음 할인',
      'guide.bundleV': '3권 −2,000원 · 5권 −3,000원',
      'guide.bundleD': '가장 유리한 조합으로 자동 계산',

      'footer.title': '장, 장, 장.',
      'footer.sub': '에디터 H 스토어 · EDITOR H STORE',
      'footer.contact': '문의',
      'footer.inquire': '문의하기',
      'footer.copy': '© {year} 에디터 H 스토어. 모든 이미지와 글의 저작권은 작가에게 있습니다.',
      'footer.instagram': 'Instagram @hannah.yoo.hy',

      'bar.qty': { one: '총 {n}권', other: '총 {n}권' },
      'bar.cta': '주문서 작성',

      'confirm.eyebrow': 'ORDER RECEIVED',
      'confirm.title': '입금 완료 주문이 접수되었습니다',
      'confirm.ledeOk': '입금하신 내용으로 접수되었습니다. 입금이 확인되면 주문 순서대로 발송합니다.',
      'confirm.ledeCheck': '아래 주문 내용을 확인해 주세요. 입금이 확인되면 발송합니다.',
      'confirm.orderNo': '주문번호',
      'confirm.total': '총 결제금액',
      'confirm.bank': '입금 계좌',
      'confirm.items': '주문 내용',
      'confirm.copyOrderNo': '주문번호 복사',
      'confirm.copyAccount': '계좌 복사',
      'confirm.copyOrder': '주문 내용 복사',
      'confirm.newOrder': '새 주문서 작성',
      'confirm.lookup': '내 주문·문의 조회',
      'confirm.help': '입금 확인이나 배송에 대해 궁금한 점은 <a href="mailto:hannah.yoo.hy@gmail.com">hannah.yoo.hy@gmail.com</a> 또는 사이트의 <strong>문의하기</strong>로 알려 주세요.',
      'confirm.noticeDemo': '미리보기 모드입니다. config.js에 Apps Script 웹 앱 주소가 아직 없어서 주문이 시트에 기록되지 않았습니다. 아래 주문 내용을 복사해 hannah.yoo.hy@gmail.com으로 보내 주세요.',
      'confirm.noticeError': '자동 접수가 확인되지 않았습니다. 주문번호를 보관하고, 아래 주문 내용을 복사해 hannah.yoo.hy@gmail.com으로 보내 주세요.',
      'confirm.shipLine': '{method} · 포장·배송비 {fee} · {dropoff}',
      'confirm.breakdown': '상품 {sub} + 포장·배송비 {ship}',
      'confirm.breakdownSale': '상품 {gross} − 묶음 할인 {discount} + 포장·배송비 {ship}',
      'confirm.depositorLine': '예금주 유해나 · 입금자명 {depositor} · 입금일 {date}',
      'confirm.itemLine': '{name} ×{qty}',

      'inquiry.title': '문의하기',
      'inquiry.lede': '주문·입금·배송에 대한 문의는 아래 <strong>문의 폼</strong>으로 남겨 주세요. 답변은 <strong>내 주문·문의 조회</strong>에서 확인할 수 있습니다.',
      'inquiry.emailLabel': '이메일',
      'inquiry.copyAddr': '주소 복사',
      'inquiry.formTitle': '사이트에서 문의 남기기',
      'inquiry.name': '이름',
      'inquiry.contact': '이메일 또는 연락처',
      'inquiry.contactPh': 'example@mail.com / 010-0000-0000',
      'inquiry.contactHint': '답변 확인에 쓰입니다. 이메일을 적으면 이메일로도 답변드립니다.',
      'inquiry.orderNo': '관련 주문번호',
      'inquiry.message': '문의 내용',
      'inquiry.messagePh': '궁금한 점을 적어 주세요.',
      'inquiry.submit': '문의 보내기',
      'inquiry.sending': '보내는 중…',
      'inquiry.note': '문의번호가 발급되고, 답변이 등록되면 <strong>내 주문·문의 조회</strong>에서 확인할 수 있습니다.',
      'inquiry.doneTitle': '문의가 접수되었습니다',
      'inquiry.doneOk': '문의가 접수되었습니다. 답변이 등록되면 <strong>내 주문·문의 조회</strong>에서 확인할 수 있습니다.',
      'inquiry.doneError': '자동 접수가 확인되지 않았습니다. 문의번호를 보관하고 hannah.yoo.hy@gmail.com으로도 알려 주세요.',
      'inquiry.doneDemo': '미리보기 모드입니다. 이 브라우저에만 저장되었고, Apps Script를 연결하면 시트(문의내역)로 접수됩니다.',
      'inquiry.reset': '새 문의 남기기',
      'inquiry.close': '닫기',
      'inquiry.ariaClose': '문의 창 닫기',
      'inquiry.errName': '이름을 입력해 주세요.',
      'inquiry.errContact': '답변받을 이메일이나 연락처를 적어 주세요.',
      'inquiry.errContactFormat': '연락처를 이메일 주소나 휴대폰 번호로 적어 주세요.',
      'inquiry.errMessage': '문의 내용을 적어 주세요.',

      'errors.name': '주문자명을 입력해 주세요.',
      'errors.phone': '연락처를 입력해 주세요.',
      'errors.phoneFormat': '연락처를 정확히 입력해 주세요. (예: 010-0000-0000)',
      'errors.email': '이메일 주소를 확인해 주세요.',
      'errors.itemFirst': '매거진을 1권 이상 담아 주세요.',
      'errors.shipPick': '배송 방식을 골라 주세요.',
      'errors.shipMatch': '담은 권수에 맞는 배송 방식을 골라 주세요.',
      'errors.postcode': '우편번호를 입력해 주세요.',
      'errors.address': '주소를 입력해 주세요.',
      'errors.cu': '수령하실 CU 지점명을 입력해 주세요.',
      'errors.depositor': '입금자명을 입력해 주세요. (통장에 찍히는 이름)',
      'errors.depositDate': '입금한 날짜를 선택해 주세요.',
      'errors.agree': '위 계좌로 입금을 완료한 뒤 확인란에 체크해 주세요.',

      'card.badge': '연말 세일',
      'card.preview': '미리보기',
      'card.cover': '표지',
      'card.picked': { one: '{n}권 담김', other: '{n}권 담김' },
      'card.off': '연말 기념 {n}% 할인',
      'card.comingSoon': '2027 Coming Soon',
      'card.comingSoonNote': '지금은 주문할 수 없습니다.',
      'card.ariaPrev': '이전 미리보기',
      'card.ariaNext': '다음 미리보기',
      'card.ariaDot': '{i}번째 미리보기',
      'card.ariaMinus': '{name} 수량 줄이기',
      'card.ariaPlus': '{name} 수량 늘리기',
      'card.group': '{name} 미리보기',
      'card.alt': '{name} 미리보기 {i}',
      'card.coverNote': '표지 준비 중',

      'intl.eyebrow': 'INTERNATIONAL SHIPPING',
      'intl.title': '해외우편 (문의 후 진행)',
      'intl.lede': '해외 배송은 이메일로 문의해 주세요. 담은 권호와 수량을 함께 보내 주시면 해외 포장·배송비와 결제 방법을 안내드립니다. 이 경우 국내 계좌이체 주문서는 쓰지 않습니다.',
      'intl.payLabel': '해외 결제',
      'intl.pay': 'Venmo · 支付宝 결제 가능 — 메일로 배송지와 원하시는 결제 수단을 알려주시면 배송비 포함 금액을 안내해 드립니다.',
      'intl.alipayAlias': 'Alipay',
      'intl.cartLabel': '담은 매거진',
      'intl.cartEmpty': '아직 담은 매거진이 없습니다.',
      'intl.copyEmail': '이메일 복사',
      'intl.sendEmail': '메일 앱으로 열기',
      'intl.note': '메일 앱이 열리지 않으면 hannah.yoo.hy@gmail.com 으로 직접 보내 주세요.',
      'intl.blocked': '해외우편은 사이트 주문서 대신 이메일로 진행합니다. 아래 안내를 확인해 주세요.',
      'intl.mailSubject': '해외우편 문의 — 장, 장, 장. ({items})',
      'intl.mailBody': '안녕하세요,\n해외우편으로 장, 장, 장. 매거진을 받고 싶습니다.\n\n[담은 매거진]\n{lines}\n{qty} · 상품금액 {subtotal}\n\n[배송 정보]\n받는 분 성함:\n배송 국가:\n주소 (영문):\n연락처:\n이메일:\n\n[결제]\n원하시는 결제 수단 (Venmo · 支付宝):\n\n배송비까지 포함한 금액과 결제 방법을 안내해 주세요.\n감사합니다.',
      'intl.itemLine': '· {name} ×{qty}',
    },

    /* ======================= English ======================= */
    en: {
      'meta.title': 'Wardrobes, Yards, Records — Independent Magazine',
      'meta.description': 'Issues 01–03 of the independent magazine Wardrobes, Yards, Records at a year-end 25% off, with ₩2,000 off per 3 issues and ₩3,000 per 5. Bank transfer in Korea, email inquiry for international orders.',
      'meta.ogTitle': 'Wardrobes, Yards, Records',
      'meta.ogDescription': 'Wardrobes, Yards, Records — Issues 01–03, Year-End Special 25% Off',

      'a11y.skip': 'Skip to content',
      'a11y.nav': 'Main menu',
      'a11y.lang': 'Language',
      'a11y.brand': 'Wardrobes, Yards, Records, back to top',

      'brand.name': 'Wardrobes, Yards, Records',
      'brand.sub': 'Editor H Store',

      'nav.magazine': 'Magazine',
      'nav.order': 'Order',
      'nav.lookup': 'Inquiries',
      'nav.guide': 'Guide',
      'nav.inquiry': 'Contact',

      'hero.eyebrow': 'INDEPENDENT MAGAZINE · YEAR-END SALE',
      'hero.title': 'Wardrobes, Yards, Records',
      'hero.tagline': 'Lifestyles kept in the wardrobe,<br>brought out into the yard.',
      'hero.lede': 'Every peculiar habit has a story of its own. Named after its three meanings—wardrobe (欌), yard (場), and record (狀)—the independent magazine <strong class="title-heavy">Wardrobes, Yards, Records</strong> uncovers lifestyles tucked deep inside like a wardrobe, brings them out into a shared yard, and documents them.',
      'hero.cta1': 'Browse the issues',
      'hero.cta2': 'Shipping & payment',
      'hero.priceLabel': 'Sale price',
      'hero.price': '<strong class="title-heavy">Wardrobes, Yards, Records</strong> Issues 01–03 · ₩6,000 each (list ₩8,000)',
      'hero.bankLabel': 'Bank transfer',
      'hero.bank': 'Woori Bank 1002-758-265291 (account holder 유해나)',

      'shop.title': 'Magazine',
      'shop.note': 'Add copies issue by issue. The shipping methods you can choose depend on how many copies you add.',
      'shop.bundle': 'Save ₩2,000 per 3 issues · ₩3,000 per 5 issues',
      'shop.noscript': 'Please turn on JavaScript in your browser to use the order form. Contact: <a href="mailto:hannah.yoo.hy@gmail.com">hannah.yoo.hy@gmail.com</a>',

      'order.title': 'Order Form',
      'order.note': 'Check the amount and the account, <strong>transfer the payment first</strong>, then send the order form. You will get an order number, and we ship once the deposit is confirmed.',

      'summary.title': 'Order Summary',
      'summary.empty': 'No magazines added yet.',
      'summary.subtotal': 'Items',
      'summary.shipping': 'Packaging & Shipping',
      'summary.total': 'Total',
      'summary.discount': 'Bundle discount',
      'summary.count': { one: '{n} copy', other: '{n} copies' },
      'summary.shipNone': 'Select a method',
      'summary.shipQuoted': 'Quoted by email',

      'bank.title': 'Bank Transfer',
      'bank.holder': 'Account holder',
      'bank.hint': 'If the depositor name differs from the orderer, add it in the order form.',
      'ui.copy': 'Copy',
      'ui.copied': 'Copied',

      'form.orderer': 'Orderer',
      'form.name': 'Name',
      'form.namePh': 'Name',
      'form.required': 'Required',
      'form.optional': 'Optional',
      'form.phone': 'Phone',
      'form.phonePh': '010-0000-0000',
      'form.email': 'Email',
      'form.emailPh': 'example@mail.com',

      'form.shipTitle': 'Shipping',
      'form.shipNote': 'The methods you can choose depend on how many copies you add.',
      'ship.post.name': 'Standard Mail',
      'ship.post.fee': '₩1,200',
      'ship.post.desc': 'No tracking · up to 1 copy',
      'ship.registered.name': 'Registered Mail',
      'ship.registered.fee': '₩2,000',
      'ship.registered.desc': 'Tracked · up to 3 copies',
      'ship.parcel.name': 'Standard Parcel',
      'ship.parcel.fee': '₩3,500',
      'ship.parcel.desc': 'No limit · delivered to your postal address',
      'ship.cu.name': 'CU Parcel',
      'ship.cu.fee': '₩2,000',
      'ship.cu.desc': 'No limit · pickup at a CU store',
      'ship.intl.name': 'International',
      'ship.intl.fee': 'Email inquiry',
      'ship.intl.desc': 'No limit · packaging & shipping quoted by email',
      'ship.need': 'Add at least one copy to choose a method',
      'ship.max': '{name} — up to {maxText} only (you have {qtyText})',
      'ship.off': 'With {qtyText}, {name} is no longer available. Please choose another method.',

      'form.postcode': 'Postcode',
      'form.postcodePh': '00000',
      'form.address': 'Address',
      'form.addressPh': 'Street address',
      'form.address2': 'Address line 2',
      'form.address2Ph': 'Unit, floor (if any)',
      'form.cuStore': 'CU store for pickup',
      'form.cuStorePh': 'e.g. CU Hongdae',
      'form.cuStoreHint': 'Write the store name exactly. If you are not sure, give the nearest CU store and we will confirm it with you.',

      'form.requestTitle': 'Requests',
      'form.memo': 'Requests',
      'form.memoPh': 'Packaging or delivery notes.',

      'form.payTitle': 'Deposit',
      'form.payLabel': 'Amount to transfer',
      'form.payHolder': 'Account holder 유해나',
      'form.copyAccount': 'Copy account number',
      'form.payNote': '<strong>Transfer the payment first</strong>, then send the order form.',
      'form.depositor': 'Depositor name',
      'form.depositorPh': 'Name shown on your transfer',
      'form.depositDate': 'Deposit date',
      'form.agreePrefix': 'I have transferred the total of',
      'form.agreeSuffix': 'to the account above.',
      'form.submitLabel': 'Deposit complete · Send order',
      'form.submitNote': 'Once the deposit is confirmed, orders are packed and shipped in order.',
      'form.payBreakdown': 'Items {sub} + packaging & shipping {ship}',
      'form.payBreakdownNone': 'Items {sub} + packaging & shipping ₩0 (no method chosen)',
      'form.payBreakdownSale': 'Items {gross} − bundle discount {discount} + packaging & shipping {ship}',

      'lookup.title': 'Orders & Inquiries',
      'lookup.note': 'Check your orders and inquiry answers without signing up. Results appear only when the name and one confirmation detail match, newest first.',
      'lookup.name': 'Name',
      'lookup.namePh': 'Orderer or depositor name',
      'lookup.code': 'Order no. / Inquiry no.',
      'lookup.phone': 'Phone',
      'lookup.email': 'Email',
      'lookup.date': 'Order date / deposit date',
      'lookup.hint': 'Enter <strong>one or more</strong> of the fields above along with your name. Only orders and inquiries that match are shown.',
      'lookup.button': 'Look up',
      'lookup.loading': 'Looking up…',
      'lookup.initial': 'Results will appear here.',
      'lookup.empty': 'No matching order or inquiry was found. Please check the spelling of your name and the details.<br>If it is still hard to find, write to <a href="mailto:hannah.yoo.hy@gmail.com">hannah.yoo.hy@gmail.com</a>.',
      'lookup.noteDemo': 'Preview mode. Until Apps Script is connected, only orders and inquiries left in this browser are found.',
      'lookup.noteFail': 'Orders and inquiries could not be loaded. Only the records left in this browser are shown.',
      'lookup.count': { one: '{orders} order · {inquiries} inquiry', other: '{orders} orders · {inquiries} inquiries' },
      'lookup.orders': 'Orders',
      'lookup.inquiries': 'Inquiries & answers',
      'lookup.errName': 'Please enter your name.',
      'lookup.errNeed': 'Along with your name, enter at least one of: order number, inquiry number, email, phone, date.',
      'lookup.answered': 'Answered',
      'lookup.waiting': 'Awaiting reply',

      'meta.orderedAt': 'Ordered',
      'meta.depositDate': 'Deposit date',
      'meta.copies': 'Copies',
      'meta.copiesValue': { one: '{n} copy', other: '{n} copies' },
      'meta.shipping': 'Shipping',
      'meta.total': 'Total',
      'meta.depositStatus': 'Deposit',
      'meta.tracking': 'Tracking',
      'meta.items': 'Items',
      'meta.receivedAt': 'Received',
      'meta.relatedOrder': 'Related order',
      'meta.dropoff': 'Delivery',
      'meta.answerLabel': 'Answer',
      'meta.answerWait': 'No answer yet. Once it is posted it appears on this screen; for anything urgent write to <a href="mailto:hannah.yoo.hy@gmail.com">hannah.yoo.hy@gmail.com</a>.',

      'guide.title': 'Order Guide',
      'guide.shipTitle': 'Packaging & shipping rates',
      'guide.payTitle': 'Payment & dispatch',
      'guide.saleTitle': 'Sale price',
      'guide.postK': 'Standard Mail',
      'guide.postV': '₩1,200',
      'guide.postD': 'No tracking · 1 copy only',
      'guide.regK': 'Registered Mail',
      'guide.regV': '₩2,000',
      'guide.regD': 'Tracked · up to 3 copies',
      'guide.parcelK': 'Standard Parcel',
      'guide.parcelV': '₩3,500',
      'guide.parcelD': 'No limit · delivered to your door',
      'guide.cuK': 'CU Parcel',
      'guide.cuV': '₩2,000',
      'guide.cuD': 'No limit · pickup at a CU store',
      'guide.intlK': 'International',
      'guide.intlV': 'Email inquiry',
      'guide.intlD': 'Packaging, shipping and payment options sent by email',
      'guide.shipHint': 'When your copy count passes a method limit, that method can no longer be chosen.',
      'guide.step1': 'Send the order form and you get an <strong>order number</strong>.',
      'guide.step2': 'Transfer the total to <strong>Woori Bank 1002-758-265291</strong> (account holder 유해나).',
      'guide.step3': 'Once the deposit is confirmed, orders are packed and shipped in order.',
      'guide.payHint': 'If the depositor name differs from the orderer, add it in the depositor field.',
      'guide.saleK': 'Wardrobes, Yards, Records',
      'guide.saleV': '₩6,000',
      'guide.saleD': 'List ₩8,000 · per copy',
      'guide.saleHint': 'Mixing issues still applies the per-copy price.',
      'guide.bundleK': 'Bundle discount',
      'guide.bundleV': '3 issues −₩2,000 · 5 issues −₩3,000',
      'guide.bundleD': 'Calculated automatically with the best combination',

      'footer.title': 'Wardrobes, Yards, Records',
      'footer.sub': 'Editor H Store',
      'footer.contact': 'Contact',
      'footer.inquire': 'Inquire',
      'footer.copy': '© {year} Editor H Store. All images and text belong to the artist.',
      'footer.instagram': 'Instagram @hannah.yoo.hy',

      'bar.qty': { one: '{n} copy', other: '{n} copies' },
      'bar.cta': 'Go to order form',

      'confirm.eyebrow': 'ORDER RECEIVED',
      'confirm.title': 'Your order has been received',
      'confirm.ledeOk': 'Your deposit details are on file. We ship in order once the deposit is confirmed.',
      'confirm.ledeCheck': 'Please check the order below. We ship once the deposit is confirmed.',
      'confirm.orderNo': 'Order no.',
      'confirm.total': 'Total',
      'confirm.bank': 'Bank account',
      'confirm.items': 'Items',
      'confirm.copyOrderNo': 'Copy order no.',
      'confirm.copyAccount': 'Copy account',
      'confirm.copyOrder': 'Copy order',
      'confirm.newOrder': 'New order',
      'confirm.lookup': 'Orders & inquiries',
      'confirm.help': 'For anything about the deposit or delivery, write to <a href="mailto:hannah.yoo.hy@gmail.com">hannah.yoo.hy@gmail.com</a> or use <strong>Inquire</strong> on this site.',
      'confirm.noticeDemo': 'Preview mode. The Apps Script URL is not set in config.js, so the order was not recorded in the sheet. Copy the order below and send it to hannah.yoo.hy@gmail.com.',
      'confirm.noticeError': 'Automatic receipt was not confirmed. Keep the order number and copy the order below to hannah.yoo.hy@gmail.com.',
      'confirm.shipLine': '{method} · packaging & shipping {fee} · {dropoff}',
      'confirm.breakdown': 'Items {sub} + packaging & shipping {ship}',
      'confirm.breakdownSale': 'Items {gross} − bundle discount {discount} + packaging & shipping {ship}',
      'confirm.depositorLine': 'Holder 유해나 · depositor {depositor} · deposit date {date}',
      'confirm.itemLine': '{name} ×{qty}',

      'inquiry.title': 'Contact',
      'inquiry.lede': 'For questions about orders, payment or shipping, leave a note in the <strong>form</strong> below. Answers appear under <strong>Orders & inquiries</strong>.',
      'inquiry.emailLabel': 'Email',
      'inquiry.copyAddr': 'Copy address',
      'inquiry.formTitle': 'Send a message from this site',
      'inquiry.name': 'Name',
      'inquiry.contact': 'Email or phone',
      'inquiry.contactPh': 'example@mail.com / 010-0000-0000',
      'inquiry.contactHint': 'Used to reach you. If you give an email, we answer by email too.',
      'inquiry.orderNo': 'Related order no.',
      'inquiry.message': 'Message',
      'inquiry.messagePh': 'What would you like to know?',
      'inquiry.submit': 'Send message',
      'inquiry.sending': 'Sending…',
      'inquiry.note': 'You get an inquiry number, and once an answer is posted you can read it under <strong>Orders & inquiries</strong>.',
      'inquiry.doneTitle': 'Your inquiry has been received',
      'inquiry.doneOk': 'The inquiry is on file. When an answer is posted you can read it under <strong>Orders & inquiries</strong>.',
      'inquiry.doneError': 'Automatic receipt was not confirmed. Keep the inquiry number and also let us know at hannah.yoo.hy@gmail.com.',
      'inquiry.doneDemo': 'Preview mode. It was saved only in this browser; once Apps Script is connected it is recorded in the sheet.',
      'inquiry.reset': 'Send another',
      'inquiry.close': 'Close',
      'inquiry.ariaClose': 'Close inquiry window',
      'inquiry.errName': 'Please enter your name.',
      'inquiry.errContact': 'Please give an email or phone number for the answer.',
      'inquiry.errContactFormat': 'Please enter an email address or a mobile number.',
      'inquiry.errMessage': 'Please write your message.',

      'errors.name': 'Please enter your name.',
      'errors.phone': 'Please enter your phone number.',
      'errors.phoneFormat': 'Please enter a valid phone number. (e.g. 010-0000-0000)',
      'errors.email': 'Please check the email address.',
      'errors.itemFirst': 'Please add at least one magazine.',
      'errors.shipPick': 'Please choose a shipping method.',
      'errors.shipMatch': 'Please choose a shipping method that fits your copy count.',
      'errors.postcode': 'Please enter your postcode.',
      'errors.address': 'Please enter your address.',
      'errors.cu': 'Please enter the CU store where you will collect.',
      'errors.depositor': 'Please enter the depositor name. (the name shown on your transfer)',
      'errors.depositDate': 'Please choose the date you transferred.',
      'errors.agree': 'Transfer to the account above first, then tick the box.',

      'card.badge': 'Year-End Sale',
      'card.preview': 'Preview',
      'card.cover': 'Cover',
      'card.picked': { one: '{n} copy added', other: '{n} copies added' },
      'card.off': 'Year-End Special {n}% Off',
      'card.comingSoon': '2027 Coming Soon',
      'card.comingSoonNote': 'Not available to order yet.',
      'card.ariaPrev': 'Previous preview',
      'card.ariaNext': 'Next preview',
      'card.ariaDot': 'Preview {i}',
      'card.ariaMinus': 'Decrease {name}',
      'card.ariaPlus': 'Increase {name}',
      'card.group': '{name} preview',
      'card.alt': '{name} preview {i}',
      'card.coverNote': 'Cover coming soon',

      'intl.eyebrow': 'INTERNATIONAL SHIPPING',
      'intl.title': 'International Shipping (Email Inquiry)',
      'intl.lede': 'For delivery outside Korea, write to us by email. Send the issues and quantities in your cart and we will reply with the international packaging and shipping rate and payment options. The domestic bank-transfer form is not used for these orders.',
      'intl.payLabel': 'International Payment',
      'intl.pay': 'Venmo & 支付宝 (Alipay) accepted — please include your shipping address and preferred payment method in your email, and we\'ll reply with the total including shipping.',
      'intl.alipayAlias': '(Alipay)',
      'intl.cartLabel': 'In your cart',
      'intl.cartEmpty': 'No magazines added yet.',
      'intl.copyEmail': 'Copy Email',
      'intl.sendEmail': 'Send Email',
      'intl.note': 'If your mail app does not open, write to hannah.yoo.hy@gmail.com directly.',
      'intl.blocked': 'International orders are handled by email instead of this form. See the guide below.',
      'intl.mailSubject': 'International shipping inquiry — Wardrobes, Yards, Records ({items})',
      'intl.mailBody': 'Hello,\nI would like to order Jang, Jang, Jang. with international shipping.\n\n[Issues]\n{lines}\n{qty} · {subtotal}\n\n[Delivery details]\nName:\nCountry:\nAddress (in English):\nPhone:\nEmail:\n\n[Payment]\nPreferred payment method (Venmo · 支付宝):\n\nPlease reply with the total including shipping and how to pay.\nThank you.',
      'intl.itemLine': '· {name} ×{qty}',
    }
  };

  var SUPPORTED = ['ko', 'en'];
  var LANG_KEY = 'editorh-lang-v1';
  var current = 'ko';
  var listeners = [];
  var numberFormats = {};

  function normalize(value) {
    if (!value) return null;
    var v = String(value).trim().toLowerCase();
    if (v.indexOf('ko') === 0 || v === 'kr' || v === 'korean') return 'ko';
    if (v.indexOf('en') === 0 || v === 'english') return 'en';
    return null;
  }

  function detect() {
    var fromUrl = null;
    try {
      fromUrl = normalize(new URLSearchParams(window.location.search).get('lang'));
    } catch (e) { fromUrl = null; }
    if (fromUrl) return fromUrl;

    var stored = null;
    try { stored = normalize(window.localStorage.getItem(LANG_KEY)); } catch (e) { stored = null; }
    if (stored) return stored;

    return 'ko';
  }

  function pick(value, vars) {
    if (value && typeof value === 'object') {
      var n = vars && vars.n;
      if (n === 1 && value.one) return value.one;
      return value.other || value.one || '';
    }
    return value;
  }

  function t(key, vars) {
    var lang = STRINGS[current] ? current : 'ko';
    var value = STRINGS[lang][key];
    if (value === undefined) value = STRINGS.ko[key];
    if (value === undefined) return key;
    var text = String(pick(value, vars));
    if (!vars) return text;
    return text.replace(/\{(\w+)\}/g, function (match, name) {
      return vars[name] !== undefined && vars[name] !== null ? String(vars[name]) : match;
    });
  }

  function money(n) {
    var lang = current === 'en' ? 'en' : 'ko';
    if (!numberFormats[lang]) numberFormats[lang] = new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'ko-KR');
    var value = numberFormats[lang].format(Number(n) || 0);
    return lang === 'en' ? '₩' + value : value + '원';
  }

  function each(selector, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), fn);
  }

  function apply() {
    document.documentElement.lang = current === 'en' ? 'en' : 'ko';
    document.documentElement.setAttribute('data-lang-mode', current);

    each('[data-i18n]', function (el) {
      var key = el.getAttribute('data-i18n');
      if (STRINGS[current][key] !== undefined || STRINGS.ko[key] !== undefined) el.textContent = t(key);
    });
    each('[data-i18n-html]', function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (STRINGS[current][key] !== undefined || STRINGS.ko[key] !== undefined) el.innerHTML = t(key);
    });
    each('[data-i18n-ph]', function (el) {
      var key = el.getAttribute('data-i18n-ph');
      if (STRINGS[current][key] !== undefined || STRINGS.ko[key] !== undefined) el.setAttribute('placeholder', t(key));
    });
    each('[data-i18n-aria]', function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (STRINGS[current][key] !== undefined || STRINGS.ko[key] !== undefined) el.setAttribute('aria-label', t(key));
    });

    var year = new Date().getFullYear();
    each('[data-i18n-year]', function (el) {
      var key = el.getAttribute('data-i18n-year');
      el.textContent = t(key, { n: year, year: year });
    });

    document.title = t('meta.title');
    setMeta('name', 'description', t('meta.description'));
    setMeta('property', 'og:title', t('meta.ogTitle'));
    setMeta('property', 'og:description', t('meta.ogDescription'));
    setMeta('property', 'og:locale', current === 'en' ? 'en_US' : 'ko_KR');

    each('button[data-lang]', function (btn) {
      var active = btn.getAttribute('data-lang') === current;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function setMeta(attr, value, content) {
    var node = document.head.querySelector('meta[' + attr + '="' + value + '"]');
    if (node) node.setAttribute('content', content);
  }

  function updateUrl() {
    try {
      var url = new URL(window.location.href);
      if (current === 'en') url.searchParams.set('lang', 'en');
      else url.searchParams.delete('lang');
      window.history.replaceState(null, '', url.toString());
    } catch (e) { /* 주소를 바꿀 수 없는 환경은 건너뜁니다 */ }
  }

  function setLang(lang, options) {
    var next = normalize(lang) || 'ko';
    var opts = options || {};
    current = next;
    try { window.localStorage.setItem(LANG_KEY, current); } catch (e) { /* 무시 */ }
    if (opts.updateUrl !== false) updateUrl();
    apply();
    listeners.forEach(function (fn) {
      try { fn(current); } catch (e) { /* 한 곳이 실패해도 나머지는 계속 */ }
    });
  }

  function onChange(fn) {
    if (typeof fn === 'function') listeners.push(fn);
  }

  function bindToggle() {
    document.addEventListener('click', function (e) {
      /* 헤더의 KR / EN 버튼만 — <html data-lang-mode> 는 건드리지 않습니다 */
      var btn = e.target.closest ? e.target.closest('button[data-lang]') : null;
      if (!btn) return;
      e.preventDefault();
      var lang = normalize(btn.getAttribute('data-lang'));
      if (!lang || lang === current) return;
      setLang(lang);
    });
  }

  /* 시작: 주소의 ?lang= → 저장된 선택 → 한국어 */
  current = detect();
  try { window.localStorage.setItem(LANG_KEY, current); } catch (e) { /* 무시 */ }
  document.documentElement.lang = current === 'en' ? 'en' : 'ko';
  document.documentElement.setAttribute('data-lang-mode', current);

  window.EditorHI18n = {
    t: t,
    money: money,
    apply: apply,
    lang: function () { return current; },
    setLang: setLang,
    onChange: onChange,
    supported: SUPPORTED.slice()
  };

  function boot() {
    apply();
    bindToggle();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
