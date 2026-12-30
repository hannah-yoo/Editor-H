/* ==========================================================================
   에디터 H 스토어 — i18n.js
   한국어 / English / 简体中文 / 日本語 문구 사전과 언어 전환
   (KR / EN / 中文 / JP, ?lang=ko|en|zh|jp — ?lang=ja 는 예전 주소 호환)
   --------------------------------------------------------------------------
   · 모든 화면 문구는 이 파일의 사전에 모아 두었습니다.
   · HTML의 정적 문구는 data-i18n / data-i18n-html / data-i18n-ph / data-i18n-aria
     속성으로, app.js가 만드는 문구는 EditorHI18n.t('key') 로 불러옵니다.
   · 문구를 고칠 때는 아래 STRINGS 의 같은 key 를 ko / en / zh / ja 네 곳에서 함께 고치세요.
   · 첫 방문에 브라우저(휴대폰) 언어가 en·zh·ja 이면 그 언어로 자동 전환하고
     화면 오른쪽 위에 안내 팝업(data-lang-notice)을 띄웁니다.
   ========================================================================== */

(function () {
  'use strict';

  var STRINGS = {
    /* ======================= 한국어 ======================= */
    ko: {
      'meta.title': '에디터 H',
      'meta.description': '독립출판물 장, 장, 장. 제1–4권호를 권당 9,000원에 보내드려요. 국내는 무통장입금, 해외는 이메일 문의로 주문해요.',
      'meta.ogTitle': '에디터 H (Editor H)',
      'meta.ogDescription': '장, 장, 장. 제1–4권호 — 권당 9,000원',

      'a11y.skip': '본문으로 바로 가기',
      'a11y.nav': '주요 메뉴',
      'a11y.lang': '언어 선택',
      'a11y.brand': '에디터 H 출판 홈으로',

      'brand.name': '장, 장, 장.',
      'brand.header': '에디터 H 출판',

      'nav.magazine': '독립출판물',
      'nav.order': '주문서',
      'nav.lookup': '주문•문의 조회',
      'nav.guide': '안내',
      'nav.inquiry': '문의',

      'hero.eyebrow': 'INDEPENDENT MAGAZINE',
      'hero.title': '장, 장, 장.',
      'hero.tagline': '장롱 속 라이프스타일을, 마당으로.',
      'hero.lede': '유별난 행동에도 저마다의 이야기가 있는 법. 장롱 장(欌), 마당 장(場), 문서 장(狀)을 쓰는 독립출판물 <strong class="title-heavy">장, 장, 장.</strong> 매 권호마다 장롱처럼 깊숙한 곳에 숨어있는 독특한 라이프스타일을 발굴해 모두가 보는 마당으로 끌어낸 뒤 문서화합니다.',
      'hero.cta1': '독립출판물 보기',
      'hero.cta2': '배송·입금 안내',
      'hero.priceLabel': '가격',
      'hero.price': '<strong class="title-heavy">장, 장, 장.</strong> 제1–4권호 · 권당 <span class="money" data-krw="9000">9,000원</span>',
      'hero.bankLabel': '입금 계좌',
      'hero.payLabel': '결제 수단',
      'hero.bank': '우리은행 1002-758-265291 (예금주 유해나)',

      'shop.title': '독립출판물 장, 장, 장.',
      'shop.note': '권호별로 수량을 담아 주세요. 담은 수량에 따라 고를 수 있는 배송 방식이 달라져요.',
      'shop.noscript': '주문서를 사용하려면 브라우저에서 자바스크립트를 켜 주세요. 문의: <a href="mailto:editor.h.books@gmail.com">editor.h.books@gmail.com</a>',

      'order.title': '주문서',
      'order.note': '금액과 계좌를 확인해 <strong>먼저 입금</strong>한 뒤 주문서를 보내 주세요. 주문번호가 발급되고, 입금이 확인되면 발송해요.',
      'order.notePay': '금액과 결제 수단을 확인해 <strong>먼저 결제</strong>한 뒤 주문서를 보내 주세요. 주문번호가 발급되고, 결제가 확인되면 발송해요.',

      'summary.title': '주문 요약',
      'summary.empty': '아직 담은 독립출판물이 없어요.',
      'summary.subtotal': '상품금액',
      'summary.shipping': '포장·배송비',
      'summary.total': '총 결제금액',
      'summary.discount': '여러 권 할인',
      'summary.count': { one: '총 {n}권', other: '총 {n}권' },
      'summary.shipNone': '배송 방식 선택 전',
      'summary.shipQuoted': '별도 안내',

      'bank.title': '무통장입금',
      'bank.titleVenmo': 'Venmo',
      'bank.titleAlipay': '支付宝 (Alipay)',
      'bank.venmoHint': '보내실 때 주문자명을 메모에 적어 주세요.',
      'bank.alipayHint': '支付宝 앱에서 QR을 스캔해 보내 주세요.',
      'bank.holder': '예금주',
      'bank.role': '장, 장, 장. 디자이너',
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
      'form.emailNotify': '이메일로 주문·입금·배송 진행 상황 알림 받기',
      'form.emailPh': 'example@mail.com',

      'form.shipTitle': '배송 방식',
      'form.shipNote': '배송 국가를 먼저 골라 주세요. 나라마다 쓸 수 있는 배송 방식이 달라요.',
      'ship.post.name': '일반우편',
      'ship.post.fee': '<span class="money" data-krw="1200">1,200원</span>',
      'ship.post.desc': '추적 불가 · 1권까지만 선택할 수 있어요',
      'ship.post.agree': '일반우편은 혹시 모를 분실·파손 시 추적 및 보상·재발송이 어렵다는 점을 확인하고 동의해요',
      'ship.registered.name': '준등기',
      'ship.registered.fee': '<span class="money" data-krw="2000">2,000원</span>',
      'ship.registered.desc': '추적 가능 · 3권까지 선택할 수 있어요',
      'ship.parcel.name': '일반택배',
      'ship.parcel.fee': '<span class="money" data-krw="3500">3,500원</span>',
      'ship.parcel.desc': '권수 제한 없음 · 우편번호·주소로 집까지 배송',
      'ship.cu.name': 'CU끼리택배',
      'ship.cu.fee': '<span class="money" data-krw="2000">2,000원</span>',
      'ship.cu.desc': '권수 제한 없음 · 받으실 CU 지점으로 배송',
      'ship.intl.name': '해외우편',
      'ship.intl.fee': '문의 후 진행',
      'ship.intl.desc': '권수 제한 없음 · 포장·배송비는 이메일로 안내',
      'ship.us.name': '미국 K-Packet',
      'ship.us.feeFrom': '{fee}부터',
      'ship.us.desc': 'Korea Post · 권당 130g + 포장 100g · 최대 14권(2kg)',
      'ship.us.descDynamic': 'Korea Post · {qtyText} · {weight}g → {tier}g 구간',
      'ship.us.over': '최대 {maxText}(2kg)까지만 고를 수 있어요 (지금 {qtyText}) — 15권 이상은 해외우편 이메일로 문의해 주세요',
      'ship.us.off': '담은 권수가 {qtyText}이 되어 {name}을 쓸 수 없어요. 15권 이상은 해외우편 이메일로 문의해 주세요.',
      'ship.us.rateSummary': 'K-Packet 요금 기준 보기 (무게·요금표)',
      'ship.us.rateFormula': '무게는 권당 130g + 포장 100g으로 계산해요. 100g 단위로 올림한 구간의 요금을 매겨요.',
      'ship.us.rateCurrentNone': '독립출판물을 담으면 지금 장바구니의 무게와 해당 구간을 여기서 바로 보여 드려요.',
      'ship.us.rateCurrent': '{n}권 × 130g + 포장 100g = {weight}g → {tier}g 구간 · {fee}',
      'ship.us.rateCurrentOver': '담은 권수가 {qtyText}이라 미국 K-Packet(최대 14권·2,000g)을 쓸 수 없어요. 15권 이상은 해외우편 이메일로 문의해 주세요.',
      'ship.us.rateTableTitle': '미국 K-Packet 무게별 요금',
      'ship.us.rateCaption': '우체국 고시 요금 · 1 USD = 1,450원 환산',
      'ship.us.thWeight': '무게 구간',
      'ship.us.rateNote': '원화는 우체국 고시 요금이고, 달러는 1 USD = 1,450원으로 환산한 참고 금액이에요.',
      'ship.us.rateMaxNote': 'K-Packet은 최대 2,000g(14권)까지 보낼 수 있어요. 15권 이상은 해외우편 이메일로 문의해 주세요.',
      'ship.need': '독립출판물을 1권 이상 담으면 고를 수 있어요',
      'ship.max': '{name} — {maxText}까지만 고를 수 있어요 (지금 {qtyText})',
      'ship.off': '담은 권수가 {qtyText}이 되어 {name}을(를) 쓸 수 없어요. 다른 배송 방식을 골라 주세요.',

      'form.postcode': '우편번호',
      'form.postcodePh': '00000',
      'form.address': '주소',
      'form.addressPh': '도로명 주소',
      'form.address2': '상세주소',
      'form.address2Ph': '동·호수 (있을 경우)',
      'form.addressSearch': '주소 검색',
      'form.addressSearchTitle': '주소 검색',
      'form.addressSearchDesc': '도로명·지번 주소를 찾아 우편번호와 기본주소를 채워 드려요.',
      'form.addressSearchFoot': '주소를 고르면 창이 닫히고 상세주소 칸으로 넘어가요.',
      'form.addressSearchClose': '주소 검색 창 닫기',
      'form.addressHint': '한국 내 주소로만 배송돼요. 주소 검색으로 우편번호와 주소를 채우고, 동·호수는 직접 적어 주세요.',
      'form.addressManual': '직접 입력',
      'form.addressLoading': '주소 검색을 불러오는 중이에요…',
      'form.addressLoadError': '주소 검색을 불러오지 못했어요. 잠시 뒤 다시 시도하거나 우편번호와 주소를 직접 적어 주세요.',
      'form.cuStore': '수령하실 CU 편의점 지점명',
      'form.cuStorePh': '예: CU 홍대점',
      'form.cuStoreHint': '받으실 지점 이름을 정확히 적어 주세요. 지점을 잘 모르면 가장 가까운 CU 지점명을 적어 주시면 확인 후 안내해 드려요.',
      'form.usAddressHint': '미국 주소만 받아요. 미국 주소는 영문으로 적어 주세요. K-Packet은 영문 주소로 발송해요.',
      'form.usRecipient': '받는 분 (영문)',
      'form.usAddress': '주소 (Street address)',
      'form.usAddress2': '상세주소',
      'form.usCity': '도시 (City)',
      'form.usState': '주 (State)',
      'form.usStatePh': '주 선택',
      'form.usZip': 'ZIP 코드',

      'form.requestTitle': '요청사항',
      'form.memo': '에디터 H에게 남기고 싶은 말…',
      'form.memoPh': '응원이나 전하고 싶은 말이 있다면 자유롭게 적어 주세요.',

      'form.payTitle': '입금 확인',
      'form.payTitlePay': '결제 확인',
      'form.payLabel': '입금하실 금액',
      'form.paySendLabel': '보내실 금액',
      'form.payHolder': '예금주 유해나',
      'form.copyAccount': '계좌번호 복사',
      'form.payNote': '<strong>위 계좌로 먼저 입금</strong>한 뒤 주문서를 보내 주세요.',
      'form.payNoteVenmo': '<strong>위 Venmo 계정으로 먼저 보내</strong> 주신 뒤 주문서를 보내 주세요. 보내실 때 주문자명을 메모에 적어 주세요.',
      'form.payNoteAlipay': '<strong>위 支付宝 QR로 먼저 보내</strong> 주신 뒤 주문서를 보내 주세요. 보내신 뒤 주문자명을 메모로 알려 주세요.',
      'form.depositor': '입금자명',
      'form.sender': '보내는 분 이름',
      'form.depositorPh': '보낸 사람 이름',
      'form.senderPh': 'Zelle·Venmo·PayPal·支付宝에 표시되는 이름',
      'form.senderPhUsd': 'Zelle·Venmo·PayPal에 표시되는 이름',
      'form.senderPhRmb': '支付宝에 표시되는 이름',
      'form.depositDate': '입금일',
      'form.sentDate': '보낸 날',
      'form.agreePrefix': '위 계좌로 총 결제 금액',
      'form.agreeSuffix': '입금을 완료했어요.',
      'form.agreePrefixPay': '위 결제 수단으로 총 결제 금액',
      'form.agreeSuffixPay': '보냈어요.',
      'form.noRefundNote': '수작업으로 제작되는 독립출판물 특성상 권호마다 미세한 차이나 공정상의 자연스러운 어긋남이 있을 수 있으며, 이로 인한 교환·환불은 어렵습니다. 권호 추가 등 주문 수정은 입금확인 단계까지만 가능하며, 포장중 단계부터는 변경·취소가 불가능합니다.',
      'form.consentNotice': '위 안내를 확인했으며 이에 동의합니다.',
      'step.received': '주문접수',
      'step.paid': '입금확인',
      'step.packing': '포장중',
      'step.shipped': '발송완료',
      'form.submitLabel': '입금 완료 · 주문서 보내기',
      'form.submitLabelPay': '결제 완료 · 주문서 보내기',
      'form.sending': '주문서 보내는 중…',
      'form.submitNote': '입금이 확인되면 주문 순서대로 포장해 발송해요.',
      'form.submitNotePay': '결제가 확인되면 주문 순서대로 포장해 발송해요.',
      'form.payBreakdown': '상품 {sub} + 포장·배송비 {ship}',
      'form.payBreakdownNone': '상품 {sub} + 포장·배송비 {ship} (배송 방식 미선택)',
      'form.payBreakdownSale': '상품 {gross} − 여러 권 할인 {discount} + 포장·배송비 {ship}',

      'lookup.title': '내 주문·문의 조회',
      'lookup.note': '회원가입 없이 주문 내역과 문의 답변을 확인할 수 있어요. 이름과 확인 정보가 맞을 때만 보이고, 최근 글이 위에 나와요.',
      'lookup.name': '이름',
      'lookup.namePh': '주문자명 또는 입금자명',
      'lookup.tip': '이름(필수) + 아래 중 1개 이상 입력하면 조회돼요',
      'lookup.code': '주문번호 / 문의번호',
      'lookup.phone': '연락처',
      'lookup.email': '이메일',
      'lookup.date': '주문일 / 입금예정일',
      'lookup.hint': '이름과 함께 위 항목 중 <strong>하나 이상</strong>을 입력해 주세요. 입력한 정보가 일치하는 주문과 문의만 보여 줘요.',
      'lookup.button': '조회하기',
      'lookup.loading': '조회 중…',
      'lookup.initial': '조회 결과가 여기에 표시돼요.',
      'lookup.empty': '일치하는 주문이나 문의를 찾지 못했어요. 이름 표기와 확인 정보를 다시 확인해 주세요.<br>계속 찾기 어려우면 <a href="mailto:editor.h.books@gmail.com">editor.h.books@gmail.com</a>으로 문의해 주세요.',
      'lookup.noteDemo': '미리보기 모드예요. Apps Script를 연결하기 전에는 이 브라우저에서 남긴 주문·문의만 조회돼요.',
      'lookup.noteFail': '주문·문의를 불러오지 못했어요. 이 브라우저에 남아 있는 기록만 보여 줘요.',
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
      'meta.answerWait': '아직 답변이 등록되지 않았어요. 답변이 달리면 이 화면에 표시되고, 급한 문의는 <a href="mailto:editor.h.books@gmail.com">editor.h.books@gmail.com</a>으로도 보내 주세요.',
      'status.unconfirmed': '미확인',
      'status.received': '접수',

      'guide.title': '안내',
      'guide.shipTitle': '배송 방식과 포장·배송비',
      'guide.payTitle': '입금과 발송',
      'guide.saleTitle': '가격',
      'guide.postK': '일반우편',
      'guide.postV': '<span class="money" data-krw="1200">1,200원</span>',
      'guide.postD': '추적 불가 · 1권까지만 · 분실·파손 시 책임 불가',
      'guide.regK': '준등기',
      'guide.regV': '<span class="money" data-krw="2000">2,000원</span>',
      'guide.regD': '추적 가능 · 3권까지',
      'guide.parcelK': '일반택배',
      'guide.parcelV': '<span class="money" data-krw="3500">3,500원</span>',
      'guide.parcelD': '권수 제한 없음 · 집으로 배송',
      'guide.cuK': 'CU끼리택배',
      'guide.cuV': '<span class="money" data-krw="2000">2,000원</span>',
      'guide.cuD': '권수 제한 없음 · CU 지점 수령',
      'guide.intlK': '해외우편',
      'guide.intlV': '문의 후 진행',
      'guide.intlD': '해외 포장·배송비·결제 방법은 이메일로 안내해 드려요',
      'guide.usK': '미국 K-Packet',
      'guide.usV': '<span class="money" data-krw="8090">8,090원</span>부터',
      'guide.usD': 'Korea Post · 무게 기준(130g/권 + 100g) · 최대 14권',
      'guide.shipHint': '배송 국가에 따라 쓸 수 있는 방법이 달라져요. 담은 권수가 방식을 넘어서면 그 방식은 선택할 수 없게 바뀌어요.',
      'guide.step1': '주문서를 보내면 <strong>주문번호</strong>가 발급돼요.',
      'guide.step2': '<strong>우리은행 1002-758-265291</strong> (예금주 유해나 <span class="holder-role">· 장, 장, 장. 디자이너</span>)로 총 결제금액을 입금해요.',
      'guide.step2Venmo': 'USD는 <strong>Zelle · Venmo · PayPal</strong>로 보내거나 <strong>카드(Stripe)</strong>로 결제해요.',
      'guide.step2Alipay': '<strong>支付宝</strong> QR을 스캔해 총 결제금액을 보내요.',
      'guide.step3': '입금이 확인되면 주문 순서대로 포장해 발송해요.',
      'guide.step3Pay': '결제가 확인되면 주문 순서대로 포장해 발송해요.',
      'guide.payHint': '입금자명이 주문자명과 다르면 주문서의 입금자명 칸에 적어 주세요.',
      'guide.saleK': '장, 장, 장.',
      'guide.saleV': '<span class="money" data-krw="9000">9,000원</span>',
      'guide.saleD': '권당',

      'footer.title': '장, 장, 장.',
      'footer.sub': '에디터 H 스토어 · EDITOR H STORE',
      'footer.contact': '문의',
      'footer.inquire': '문의하기',
      'footer.copy': '© {year} 에디터 H 스토어. 모든 이미지와 글의 저작권은 디자이너에게 있어요.',
      'footer.instagram': 'Instagram @hannah.yoo.hy',
      'footer.terms': '이용약관',
      'footer.privacy': '개인정보처리방침',
      'footer.refund': '교환·환불 정책',
      'a11y.legal': '약관 및 정책',
      'footer.bizLabel': '사업자 정보',
      'footer.bizNameK': '상호',
      'footer.bizName': '에디터 에이치 (Editor H)',
      'footer.bizCeoK': '대표',
      'footer.bizCeo': '박준영',
      'footer.bizRegK': '사업자등록번호',
      'footer.bizReg': '636-91-02386',
      'footer.bizHostK': '호스팅',
      'footer.bizHost': 'GitHub Pages',
      'footer.bizAddrK': '주소',
      'footer.bizAddr': '서울특별시 관악구 신림로3길 40',
      'footer.bizEmailK': '문의',
      'footer.bizEmail': 'editor.h.books@gmail.com',
      'footer.bizPhoneK': '연락처',
      'footer.bizReportK': '통신판매업 신고',
      'footer.bizReport': '전자상거래법 제12조 제1항에 따른 신고 면제 대상',

      'reportModal.title': '통신판매업 신고 면제 안내',
      'reportModal.lede': '에디터 에이치 (Editor H)는 1인 독립출판사 면세사업자로, 직전년도 온라인 통신판매 거래횟수가 50회 미만이라 통신판매업 신고 면제 대상에 해당해요.',
      'reportModal.lawsLabel': '관련 법령',
      'reportModal.law1': '전자상거래 등에서의 소비자보호에 관한 법률 제12조 제1항 단서',
      'reportModal.law2': '공정거래위원회고시 제2022-4호 (통신판매업 신고 면제 기준에 대한 고시) 제2조 제1항 제1호',
      'reportModal.law2Note': '직전년도 통신판매 거래횟수 50회 미만',
      'reportModal.nextNote': '거래횟수가 50회 이상이 되면 다음 해부터 통신판매업 신고 후 신고번호를 표기합니다.',
      'reportModal.source': '국가법령정보센터에서 원문 보기',
      'reportModal.close': '닫기',

      'bar.qty': { one: '총 {n}권', other: '총 {n}권' },
      'bar.cta': '주문서 작성',

      'confirm.eyebrow': 'ORDER RECEIVED',
      'confirm.title': '입금 완료 주문을 접수했어요',
      'confirm.titlePay': '결제 완료 주문을 접수했어요',
      'confirm.ledeOk': '입금하신 내용으로 접수했어요. 입금이 확인되면 주문 순서대로 발송해요.',
      'confirm.ledeOkPay': '보내신 내용으로 접수했어요. 결제가 확인되면 주문 순서대로 발송해요.',
      'confirm.ledeCheck': '아래 주문 내용을 확인해 주세요. 입금이 확인되면 발송해요.',
      'confirm.ledeCheckPay': '아래 주문 내용을 확인해 주세요. 결제가 확인되면 발송해요.',
      'confirm.orderNo': '주문번호',
      'confirm.total': '총 결제금액',
      'confirm.bank': '입금 계좌',
      'confirm.payMethod': '결제 수단',
      'confirm.sentLine': '보낸 사람 {name} · 보낸 날 {date}',
      'confirm.qrHint': '支付宝 앱으로 QR을 스캔해 보내 주세요.',
      'confirm.items': '주문 내용',
      'confirm.copyOrderNo': '주문번호 복사',
      'confirm.copyAccount': '계좌 복사',
      'confirm.copyOrder': '주문 내용 복사',
      'confirm.newOrder': '새 주문서 작성',
      'confirm.lookup': '내 주문·문의 조회',
      'confirm.keep': '주문번호를 캡처하거나 복사해 두시면 나중에 더 빠르게 조회할 수 있어요. (잊으셨더라도 이름과 연락처/이메일로 조회하실 수 있어요!)',
      'confirm.help': '입금 확인이나 배송에 대해 궁금한 점은 <a href="mailto:editor.h.books@gmail.com">editor.h.books@gmail.com</a> 또는 사이트의 <strong>문의하기</strong>로 알려 주세요.',
      'confirm.noticeDemo': '미리보기 모드예요. config.js에 Apps Script 웹 앱 주소가 아직 없어서 주문이 시트에 기록되지 않았어요. 아래 주문 내용을 복사해 editor.h.books@gmail.com으로 보내 주세요.',
      'confirm.noticeError': '자동 접수가 확인되지 않았어요. 주문번호를 보관하고, 아래 주문 내용을 복사해 editor.h.books@gmail.com으로 보내 주세요.',
      'confirm.shipLine': '{method} · 포장·배송비 {fee} · {dropoff}',
      'confirm.breakdown': '상품 {sub} + 포장·배송비 {ship}',
      'confirm.breakdownSale': '상품 {gross} − 여러 권 할인 {discount} + 포장·배송비 {ship}',
      'confirm.depositorLine': '예금주 유해나 (장, 장, 장. 디자이너) · 입금자명 {depositor} · 입금일 {date}',
      'confirm.itemLine': '{name} ×{qty}',

      'inquiry.title': '문의하기',
      'inquiry.lede': '주문·입금·배송에 대한 문의는 아래 <strong>문의 폼</strong>으로 남겨 주세요. 답변은 <strong>내 주문·문의 조회</strong>에서 확인할 수 있어요.',
      'inquiry.emailLabel': '이메일',
      'inquiry.copyAddr': '주소 복사',
      'inquiry.formTitle': '사이트에서 문의 남기기',
      'inquiry.name': '이름',
      'inquiry.email': '이메일',
      'inquiry.emailPh': 'example@mail.com',
      'inquiry.emailHint': '답변을 확인하고 알림을 받을 곳이에요. 비워 두면 조회에서만 답변을 볼 수 있어요.',
      'inquiry.notify': '답변이 등록되면 이메일로 알림 받기',
      'inquiry.contact': '이메일 또는 연락처',
      'inquiry.contactPh': 'example@mail.com / 010-0000-0000',
      'inquiry.contactHint': '답변 확인에 쓰여요. 이메일을 적으면 이메일로도 답변드려요.',
      'inquiry.orderNo': '관련 주문번호',
      'inquiry.orderNoPh': '예) EH-00000000-0000 (선택 입력)',
      'inquiry.message': '문의 내용',
      'inquiry.messagePh': '궁금한 점을 적어 주세요.',
      'inquiry.submit': '문의 보내기',
      'inquiry.sending': '보내는 중…',
      'inquiry.note': '문의번호가 발급되고, 답변이 등록되면 <strong>내 주문·문의 조회</strong>에서 확인할 수 있어요.',
      'inquiry.doneTitle': '문의를 접수했어요',
      'inquiry.keep': '문의번호를 캡처하거나 복사해 두시면 나중에 더 빠르게 조회할 수 있어요. (잊으셨더라도 이름과 연락처/이메일로 조회하실 수 있어요!)',
      'inquiry.doneOk': '문의를 접수했어요. 답변이 등록되면 <strong>내 주문·문의 조회</strong>에서 확인할 수 있어요.',
      'inquiry.doneError': '자동 접수가 확인되지 않았어요. 문의번호를 보관하고, 잠시 뒤 내 주문·문의 조회에서 확인해 주세요.',
      'inquiry.doneDemo': '미리보기 모드예요. 이 브라우저에만 저장되었고, Apps Script를 연결하면 시트(문의내역)로 접수돼요.',
      'inquiry.reset': '새 문의 남기기',
      'inquiry.close': '닫기',
      'inquiry.ariaClose': '문의 창 닫기',
      'inquiry.errName': '이름을 입력해 주세요.',
      'inquiry.errEmail': '이메일 주소를 정확히 적어 주세요.',
      'inquiry.errEmailRequired': '이메일 알림을 받으시려면 이메일 주소를 적어 주세요.',
      'inquiry.errContact': '답변받을 이메일이나 연락처를 적어 주세요.',
      'inquiry.errContactFormat': '연락처를 이메일 주소나 휴대폰 번호로 적어 주세요.',
      'inquiry.errMessage': '문의 내용을 적어 주세요.',
      'inquiry.errCooldown': '방금 문의를 보내셨네요. 도배를 막기 위해 30초 뒤에 다시 보내 주세요.',
      'inquiry.errDuplicate': '같은 내용의 문의가 이미 세 번 접수되어 더 보내지 않았어요. 이미 보내신 문의는 ‘내 주문·문의 조회’에서 확인하실 수 있어요.',
      'inquiry.errFlood': '짧은 시간에 문의가 많았어요. 잠시 뒤에 다시 보내 주세요.',

      'errors.name': '주문자명을 입력해 주세요.',
      'errors.phone': '연락처를 입력해 주세요.',
      'errors.phoneFormat': '연락처를 정확히 입력해 주세요. (예: 010-0000-0000)',
      'errors.email': '이메일 주소를 확인해 주세요.',
      'errors.emailNotify': '이메일 알림을 받으려면 이메일을 적어 주세요.',
      'errors.emailRequired': '이메일을 적어 주세요. 카드 결제 확인에 필요해요.',
      'errors.itemFirst': '독립출판물을 1권 이상 담아 주세요.',
      'errors.shipPick': '배송 방식을 골라 주세요.',
      'errors.shipMatch': '담은 권수에 맞는 배송 방식을 골라 주세요.',
      'errors.postcode': '우편번호를 입력해 주세요.',
      'errors.postcodeFormat': '우편번호 5자리를 확인해 주세요.',
      'errors.address': '주소를 입력해 주세요.',
      'errors.cu': '수령하실 CU 지점명을 입력해 주세요.',
      'errors.depositor': '입금자명을 입력해 주세요. (보낸 사람 이름)',
      'errors.depositDate': '입금한 날짜를 선택해 주세요.',
      'errors.agree': '위 계좌로 입금을 완료한 뒤 확인란에 체크해 주세요.',
      'errors.postAgree': '일반우편의 분실·파손 안내를 확인하고 동의란에 체크해 주세요.',
      'errors.consent': '위 안내에 동의해 주세요.',
      'errors.usRecipient': '받는 분 성함을 적어 주세요.',
      'errors.usAddress': '영문 주소를 적어 주세요.',
      'errors.usCity': '도시를 적어 주세요.',
      'errors.usState': '주를 선택해 주세요.',
      'errors.usZip': 'ZIP 코드를 적어 주세요.',
      'errors.usZipFormat': 'ZIP 코드 5자리를 확인해 주세요.',

      'card.preview': '미리보기',
      'card.cover': '표지',
      'card.picked': { one: '{n}권 담았어요', other: '{n}권 담았어요' },
      'card.soon': '오픈 예정',
      'card.soonNote': '발매 후 주문할 수 있어요.',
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
      'intl.lede': '해외 배송은 이메일로 문의해 주세요. 담은 권호와 수량을 함께 보내 주시면 해외 포장·배송비와 결제 방법을 안내해 드려요. 이 경우 국내 계좌이체 주문서는 쓰지 않아요.',
      'intl.payLabel': '해외 결제',
      'intl.pay': 'Zelle · Venmo · PayPal · 支付宝 결제가 가능해요 — 메일로 배송지와 원하시는 결제 수단을 알려주시면 배송비 포함 금액을 안내해 드려요.',
      'intl.alipayAlias': 'Alipay',
      'intl.cartLabel': '담은 독립출판물',
      'intl.cartEmpty': '아직 담은 독립출판물이 없어요.',
      'intl.copyEmail': '이메일 복사',
      'intl.sendEmail': '메일 앱으로 열기',
      'intl.note': '메일 앱이 열리지 않으면 editor.h.books@gmail.com 으로 직접 보내 주세요.',
      'intl.blocked': '해외우편은 사이트 주문서 대신 이메일로 진행해요. 아래 안내를 확인해 주세요.',
      'intl.mailSubject': '해외우편 문의 — 장, 장, 장. ({items})',
      'intl.mailBody': '안녕하세요,\n해외우편으로 장, 장, 장. 독립출판물을 받고 싶어요.\n\n[담은 독립출판물]\n{lines}\n{qty} · 상품금액 {subtotal}\n\n[배송 정보]\n받는 분 성함:\n배송 국가:\n주소 (영문):\n연락처:\n이메일:\n\n[결제]\n원하시는 결제 수단 (Zelle · Venmo · PayPal · 支付宝 · 카드):\n\n배송비까지 포함한 금액과 결제 방법을 안내해 주세요.\n감사해요.',
      'intl.itemLine': '· {name} ×{qty}',

      'langNotice.aria': '언어 안내',
      'langNotice.text': '브라우저 언어에 맞춰 한국어로 보여 드려요.',
      'langNotice.keep': '한국어로 보기',

      /* 통화 선택 · 해외 결제 안내 */
      'a11y.currency': '통화 선택',
      'currency.note': '기준: KRW · 참고용 환산 금액 · 실제 해외 결제 시 최종 금액 안내',

      /* 언어를 바꿀 때 통화·결제 수단을 함께 바꿀지 묻는 팝업 */
      'payPrompt.aria': '통화·결제 수단 전환 안내',
      'payPrompt.titleUsd': 'USD 결제로 바꿀까요?',
      'payPrompt.ledeUsd': '지금은 다른 통화로 금액을 보여 드리고 있어요. 표시 통화를 달러($)로, 결제 수단을 Zelle · Venmo · PayPal · 카드(Stripe)로 함께 바꿀까요?',
      'payPrompt.switchUsd': 'USD 결제로 바꾸기',
      'payPrompt.titleRmb': 'RMB와 支付宝으로 바꿀까요?',
      'payPrompt.ledeRmb': '지금은 다른 통화로 금액을 보여 드리고 있어요. 표시 통화를 RMB(¥)로, 결제 수단을 支付宝으로 함께 바꿀까요?',
      'payPrompt.switchRmb': 'RMB · 支付宝으로 바꾸기',
      'payPrompt.keep': '그대로 두기',
      'payPrompt.mute': '이 팝업 다시 보지 않기',
      'payPrompt.close': '닫기',
      'pay.label': '해외 결제',
      'pay.venmoId': 'Venmo 아이디',
      'pay.venmoNote': 'Venmo로 보내실 때는 금액과 주문자명을 메모에 적어 주세요. 해외 배송은 받으실 주소도 이메일로 함께 알려 주세요.',
      'pay.alipayQr': '支付宝 QR',
      'pay.alipayNote': '支付宝 앱에서 QR을 스캔해 보내 주세요. 보내신 뒤 주문자명을 메모로 알려 주시면 확인이 빨라요.',
      'pay.qrPending': 'QR 이미지 준비 중',
      'pay.qrAlt': '支付宝 송금 QR 코드',
      'pay.alipayName': '支付宝 (Alipay)',
      'pay.venmoAccount': 'Venmo 계정',
      'pay.qrJump': 'QR 보기',
      'pay.qrScan': '支付宝 앱으로 QR을 스캔해 보내 주세요.',

      /* 배송 국가 선택 · 주소 권역 안내 */
      'ship.countryLabel': '배송 국가',
      'ship.countryKr': '한국',
      'ship.countryKrSub': '한국 내 주소만',
      'ship.countryUs': '미국',
      'ship.countryUsSub': '미국 주소만',
      'ship.countryOther': '그 외 국가',
      'ship.countryOtherSub': '미국 외 기타 해외',
      'ship.groupKr': '한국 내 배송',
      'ship.regionKr': '한국 내 주소만',
      'ship.groupUs': '미국 배송',
      'ship.regionUs': '미국 주소만',
      'ship.groupIntl': '그 외 해외',
      'ship.regionIntl': '미국 외 기타 해외 (이메일 문의)',
      'form.usZipLooking': 'ZIP으로 도시·주를 찾는 중…',
      'form.usZipFilled': 'ZIP으로 도시·주를 채웠어요.',
      'form.usZipNotFound': '이 ZIP을 찾지 못했어요. 도시와 주를 직접 골라 주세요.',

      /* USD 결제 — Zelle · Venmo · PayPal QR + Stripe 카드 */
      'bank.titleUsd': 'USD 결제',
      'bank.usdHint': 'QR을 누르면 크게 볼 수 있어요. 카드 결제(Stripe)는 주문서 04 결제 확인에서 할 수 있어요.',
      'pay.usdGroupLabel': 'Zelle · Venmo · PayPal',
      'pay.usdGroupNote': 'QR을 스캔해 보내 주세요. 보내신 뒤 아래 보내는 분 이름·보낸 날을 적고 주문서를 보내요.',
      'pay.zelleLabel': 'Zelle QR',
      'pay.zelleName': 'HANNAH YOO',
      'pay.zelleNote': 'Zelle 앱에서 QR을 스캔해 보내 주세요.',
      'pay.zelleQrAlt': 'Zelle 송금 QR 코드',
      'pay.venmoHandle': '@hannah_yoo_hy',
      'pay.venmoQrAlt': 'Venmo 송금 QR 코드',
      'pay.venmoQrNote': 'Venmo 앱에서 QR을 스캔하거나 아이디로 보내 주세요.',
      'pay.paypalQr': 'PayPal QR',
      'pay.paypalName': 'Hannah Yoo',
      'pay.paypalQrAlt': 'PayPal 송금 QR 코드',
      'pay.paypalNote': 'PayPal 앱에서 QR을 스캔해 보내 주세요.',
      'pay.zoom': '탭해서 크게 보기',
      'pay.zoomClose': '닫기',
      'pay.zoomZelleAria': 'Zelle QR 코드 크게 보기',
      'pay.zoomVenmoAria': 'Venmo QR 코드 크게 보기',
      'pay.zoomPaypalAria': 'PayPal QR 코드 크게 보기',
      'pay.stripeTitle': '카드 결제 (Stripe)',
      'pay.stripeFee': '카드로 결제하면 카드 수수료 3%가 더해져요. Zelle · Venmo · PayPal은 수수료가 없어요.',
      'pay.opt1': '방법 ①',
      'pay.opt2': '방법 ②',
      'pay.or': '또는',
      'pay.stripeNote': 'Visa · Mastercard · Amex 등 카드로 바로 결제해요. Stripe 결제 페이지로 이동해요.',
      'pay.stripeButton': '카드로 결제하기',
      'pay.stripeSending': 'Stripe 결제 페이지로 이동 중…',
      'pay.stripeSecure': '카드 정보는 Stripe에서만 처리되고 사이트에 저장되지 않아요.',
      'pay.stripeError': 'Stripe 결제 페이지를 열지 못했어요. 잠시 뒤 다시 시도하거나 Zelle · Venmo · PayPal로 보내 주세요.',
      /* 포트원 V2 (KG이니시스) 국내 카드·간편결제 테스트 */
      'pay.portoneButton': '신용카드 · 간편결제 (테스트)',
      'pay.portoneNote': 'PG 심사 연동 테스트 중 (실제 결제·출금되지 않음)',
      'pay.portoneSending': '결제창을 여는 중…',
      'pay.portoneSuccess': '테스트 결제가 확인되었어요. 실제 출금되지 않은 테스트 건이며, 정식 결제 오픈 전까지는 무통장입금으로 주문해 주세요.',
      'pay.portoneCancel': '결제를 완료하지 않았어요. 다시 시도하거나 무통장입금으로 주문해 주세요.',
      'pay.portoneError': '결제를 진행하지 못했어요. 잠시 후 다시 시도하거나 무통장입금으로 주문해 주세요.',
      'pay.portoneUnavailable': '결제 모듈을 불러오지 못했어요. 잠시 후 다시 시도하거나 무통장입금으로 주문해 주세요.',
      'pay.portoneMore': '외 {n}건',
      'form.payNoteUsd': '<strong>Zelle · Venmo · PayPal</strong>로 먼저 보내 주신 뒤 주문서를 보내 주세요. 또는 위의 <strong>카드 결제(Stripe)</strong>를 바로 할 수 있어요.',
      'confirm.stripeTitle': '카드 결제가 완료됐어요',
      'confirm.stripeCheckingTitle': '결제 확인 중…',
      'confirm.stripeCheckingLede': '카드 결제를 확인하고 있어요. 잠시만 기다려 주세요.',
      'confirm.stripeLede': '카드 결제가 확인됐어요. 주문 순서대로 포장해 발송해요.',
      'confirm.stripePendingTitle': '결제 확인을 기다리고 있어요',
      'confirm.stripePendingLede': '아직 결제가 확인되지 않았어요. 잠시 뒤 다시 확인해 주세요. 계속 안 되면 이메일로 알려 주세요.',
      'confirm.stripeErrorTitle': '결제 확인을 마치지 못했어요',
      'confirm.stripeErrorLede': '결제는 됐을 수 있어요. 잠시 뒤 다시 확인하거나 주문번호를 보관하고 이메일로 알려 주세요.',
      'confirm.stripeMethod': 'Stripe · 카드 결제',
      'confirm.stripePaidLine': '결제 완료 · {amount}',
      'confirm.stripeCheckingLine': 'Stripe에서 확인 중…',
      'confirm.stripeRetry': '다시 확인',
      'stripe.cancelNotice': '카드 결제를 취소하셨어요. 주문을 다시 보내거나, 아래 주문서에서 카드 결제를 다시 시도해 주세요.',
      'guide.stripeGuide': '카드 결제는 주문서에서 USD를 고르면 Stripe로 바로 할 수 있어요.'
    },

    /* ======================= English ======================= */
    en: {
      'meta.title': 'Editor H',
      'meta.description': 'Issues 01–04 of the independent magazine Wardrobes, Yards, Records, ₩9,000 each. Bank transfer in Korea, email inquiry for international orders.',
      'meta.ogTitle': 'Editor H (에디터 H)',
      'meta.ogDescription': 'Wardrobes, Yards, Records — Issues 01–04, ₩9,000 each',

      'a11y.skip': 'Skip to content',
      'a11y.nav': 'Main menu',
      'a11y.lang': 'Language',
      'a11y.brand': 'Editor H Publishing, back to top',

      'brand.name': 'Wardrobes, Yards, Records',
      'brand.header': 'Editor H Publishing',

      'nav.magazine': 'Magazine',
      'nav.order': 'Order',
      'nav.lookup': 'Order & Inquiry',
      'nav.guide': 'Guide',
      'nav.inquiry': 'Contact',

      'hero.eyebrow': 'INDEPENDENT MAGAZINE · STORE LAUNCH',
      'hero.title': 'Wardrobes, Yards, Records',
      'hero.tagline': 'Lifestyles kept in the wardrobe, brought out into the yard.',
      'hero.lede': 'Every peculiar habit has a story of its own. Named after its three meanings—wardrobe (欌), yard (場), and record (狀)—the independent magazine <strong class="title-heavy">Wardrobes, Yards, Records</strong> uncovers lifestyles tucked deep inside like a wardrobe, brings them out into a shared yard, and documents them.',
      'hero.cta1': 'Browse the issues',
      'hero.cta2': 'Shipping & payment',
      'hero.priceLabel': 'Price',
      'hero.price': '<strong class="title-heavy">Wardrobes, Yards, Records</strong> Issues 01–04 · <span class="money" data-krw="9000">₩9,000</span> each',
      'hero.bankLabel': 'Bank transfer',
      'hero.payLabel': 'Payment method',
      'hero.bank': 'Woori Bank 1002-758-265291 (account holder 유해나)',

      'shop.title': 'Independent Publication Wardrobes, Yards, Records',
      'shop.note': 'Add copies issue by issue. The shipping methods you can choose depend on how many copies you add.',
      'shop.noscript': 'Please turn on JavaScript in your browser to use the order form. Contact: <a href="mailto:editor.h.books@gmail.com">editor.h.books@gmail.com</a>',

      'order.title': 'Order Form',
      'order.note': 'Check the amount and the account, <strong>transfer the payment first</strong>, then send the order form. You will get an order number, and we ship once the deposit is confirmed.',
      'order.notePay': 'Check the amount and the payment method, <strong>send the payment first</strong>, then send the order form. You will get an order number, and we ship once the payment is confirmed.',

      'summary.title': 'Order Summary',
      'summary.empty': 'No magazines added yet.',
      'summary.subtotal': 'Items',
      'summary.shipping': 'Packaging & Shipping',
      'summary.total': 'Total',
      'summary.discount': 'Multi-Copy Discount',
      'summary.count': { one: '{n} copy', other: '{n} copies' },
      'summary.shipNone': 'Select a method',
      'summary.shipQuoted': 'Quoted by email',

      'bank.title': 'Bank Transfer',
      'bank.titleVenmo': 'Venmo',
      'bank.titleAlipay': '支付宝 (Alipay)',
      'bank.venmoHint': 'Add your order name in the note when you send.',
      'bank.alipayHint': 'Scan the QR in the 支付宝 app to send.',
      'bank.holder': 'Account holder',
      'bank.role': 'Designer, Wardrobes, Yards, Records',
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
      'form.emailNotify': 'Receive order, payment & shipping updates by email',
      'form.emailPh': 'example@mail.com',

      'form.shipTitle': 'Shipping',
      'form.shipNote': 'Choose the shipping country first. The methods you can choose depend on the country and how many copies you add.',
      'ship.post.name': 'Standard Mail',
      'ship.post.fee': '<span class="money" data-krw="1200">₩1,200</span>',
      'ship.post.desc': 'No tracking · up to 1 copy',
      'ship.post.agree': 'I understand and agree that ordinary post is untracked and not covered for loss or damage',
      'ship.registered.name': 'Registered Mail',
      'ship.registered.fee': '<span class="money" data-krw="2000">₩2,000</span>',
      'ship.registered.desc': 'Tracked · up to 3 copies',
      'ship.parcel.name': 'Standard Parcel',
      'ship.parcel.fee': '<span class="money" data-krw="3500">₩3,500</span>',
      'ship.parcel.desc': 'No limit · delivered to your postal address',
      'ship.cu.name': 'CU Parcel',
      'ship.cu.fee': '<span class="money" data-krw="2000">₩2,000</span>',
      'ship.cu.desc': 'No limit · pickup at a CU store',
      'ship.intl.name': 'International',
      'ship.intl.fee': 'Email inquiry',
      'ship.intl.desc': 'No limit · packaging & shipping quoted by email',
      'ship.us.name': 'US K-Packet',
      'ship.us.feeFrom': 'From {fee}',
      'ship.us.desc': 'Korea Post · 130g per book + 100g packaging · up to 14 copies (2 kg)',
      'ship.us.descDynamic': 'Korea Post · {qtyText} · {weight}g → {tier}g tier',
      'ship.us.over': 'Up to {maxText} (2 kg) only (you have {qtyText}) — for 15 or more, please enquire by email via International',
      'ship.us.off': 'With {qtyText}, {name} is not available. For 15 or more copies, please enquire by email via International.',
      'ship.us.rateSummary': 'How US K-Packet rates are calculated (weight & rate table)',
      'ship.us.rateFormula': 'Weight is 130g per book plus 100g for packaging, rounded up to the next 100g tier.',
      'ship.us.rateCurrentNone': 'Add magazines and your cart weight and tier will appear here.',
      'ship.us.rateCurrent': {
        one: '{n} book × 130g + 100g packaging = {weight}g → {tier}g tier · {fee}',
        other: '{n} books × 130g + 100g packaging = {weight}g → {tier}g tier · {fee}'
      },
      'ship.us.rateCurrentOver': 'You have {qtyText}, so US K-Packet (up to 14 copies · 2,000g) is not available. For 15 or more, please enquire by email via International.',
      'ship.us.rateTableTitle': 'US K-Packet rates by weight',
      'ship.us.rateCaption': 'Korea Post published rates · USD converted at 1 USD = 1,450 KRW',
      'ship.us.thWeight': 'Weight tier',
      'ship.us.rateNote': 'KRW are the Korea Post published rates; USD is a reference conversion at 1 USD = 1,450 KRW.',
      'ship.us.rateMaxNote': 'K-Packet carries up to 2,000g (14 copies). For 15 or more, please enquire by email via International.',
      'ship.need': 'Add at least one copy to choose a method',
      'ship.max': '{name} — up to {maxText} only (you have {qtyText})',
      'ship.off': 'With {qtyText}, {name} is no longer available. Please choose another method.',

      'form.postcode': 'Postcode',
      'form.postcodePh': '00000',
      'form.address': 'Address',
      'form.addressPh': 'Street address',
      'form.address2': 'Address line 2',
      'form.address2Ph': 'Unit, floor (if any)',
      'form.addressSearch': 'Search address',
      'form.addressSearchTitle': 'Search address',
      'form.addressSearchDesc': 'Find your road or lot address and fill in the postcode and street address.',
      'form.addressSearchFoot': 'Choosing an address closes this window and moves to the address line 2 field.',
      'form.addressSearchClose': 'Close address search',
      'form.addressHint': 'We ship to Korea domestic addresses only. Enter your street address and postcode; we use them only for delivery.',
      'form.addressManual': 'Enter manually',
      'form.addressLoading': 'Loading the address search…',
      'form.addressLoadError': 'Could not load the address search. Try again, or enter the postcode and address yourself.',
      'form.cuStore': 'CU store for pickup',
      'form.cuStorePh': 'e.g. CU Hongdae',
      'form.cuStoreHint': 'Write the store name exactly. If you are not sure, give the nearest CU store and we will confirm it with you.',
      'form.usAddressHint': 'US addresses only. Enter your US address in English — K-Packet is addressed in English.',
      'form.usRecipient': 'Recipient',
      'form.usAddress': 'Street address',
      'form.usAddress2': 'Apt, suite, unit',
      'form.usCity': 'City',
      'form.usState': 'State',
      'form.usStatePh': 'Select state',
      'form.usZip': 'ZIP code',

      'form.requestTitle': 'Requests',
      'form.memo': 'A note for Editor H…',
      'form.memoPh': 'A word of encouragement or anything you would like to say — write freely.',

      'form.payTitle': 'Deposit',
      'form.payTitlePay': 'Payment',
      'form.payLabel': 'Amount to transfer',
      'form.paySendLabel': 'Amount to send',
      'form.payHolder': 'Account holder 유해나',
      'form.copyAccount': 'Copy account number',
      'form.payNote': '<strong>Transfer the payment first</strong>, then send the order form.',
      'form.payNoteVenmo': '<strong>Send the payment to the Venmo account above first</strong>, then send the order form. Add your order name in the note.',
      'form.payNoteAlipay': '<strong>Scan the 支付宝 QR above and send first</strong>, then send the order form. Add your order name in the note.',
      'form.depositor': 'Depositor name',
      'form.sender': 'Sender name',
      'form.depositorPh': 'Name shown on your transfer',
      'form.senderPh': 'Name shown on Zelle, Venmo, PayPal or 支付宝',
      'form.senderPhUsd': 'Name shown on Zelle, Venmo, or PayPal',
      'form.senderPhRmb': 'Name shown on Alipay',
      'form.depositDate': 'Deposit date',
      'form.sentDate': 'Date sent',
      'form.agreePrefix': 'I have transferred the total of',
      'form.agreeSuffix': 'to the account above.',
      'form.agreePrefixPay': 'I have sent the total of',
      'form.agreeSuffixPay': 'via the method above.',
      'form.noRefundNote': 'As a hand-crafted independent publication, slight variations or natural imperfections from the production process may occur and are not eligible for exchange or refund. Order changes (such as adding issues) are only possible before packing begins.',
      'form.consentNotice': 'I have read and agree to the notice above.',
      'step.received': 'Ordered',
      'step.paid': 'Paid',
      'step.packing': 'Packing',
      'step.shipped': 'Shipped',
      'form.submitLabel': 'Deposit complete · Send order',
      'form.submitLabelPay': 'Payment complete · Send order',
      'form.sending': 'Sending…',
      'form.submitNote': 'Once the deposit is confirmed, orders are packed and shipped in order.',
      'form.submitNotePay': 'Once the payment is confirmed, orders are packed and shipped in order.',
      'form.payBreakdown': 'Items {sub} + packaging & shipping {ship}',
      'form.payBreakdownNone': 'Items {sub} + packaging & shipping {ship} (no method chosen)',
      'form.payBreakdownSale': 'Items {gross} − multi-copy discount {discount} + packaging & shipping {ship}',

      'lookup.title': 'Orders & Inquiries',
      'lookup.note': 'Check your orders and inquiry answers without signing up. Results appear only when the name and one confirmation detail match, newest first.',
      'lookup.name': 'Name',
      'lookup.namePh': 'Orderer or depositor name',
      'lookup.tip': 'Enter your name + 1 or more fields below',
      'lookup.code': 'Order no. / Inquiry no.',
      'lookup.phone': 'Phone',
      'lookup.email': 'Email',
      'lookup.date': 'Order date / deposit date',
      'lookup.hint': 'Enter <strong>one or more</strong> of the fields above along with your name. Only orders and inquiries that match are shown.',
      'lookup.button': 'Look up',
      'lookup.loading': 'Looking up…',
      'lookup.initial': 'Results will appear here.',
      'lookup.empty': 'No matching order or inquiry was found. Please check the spelling of your name and the details.<br>If it is still hard to find, write to <a href="mailto:editor.h.books@gmail.com">editor.h.books@gmail.com</a>.',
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
      'meta.answerWait': 'No answer yet. Once it is posted it appears on this screen; for anything urgent write to <a href="mailto:editor.h.books@gmail.com">editor.h.books@gmail.com</a>.',
      'status.unconfirmed': 'Unconfirmed',
      'status.received': 'Received',

      'guide.title': 'Guide',
      'guide.shipTitle': 'Packaging & shipping rates',
      'guide.payTitle': 'Payment & dispatch',
      'guide.saleTitle': 'Price',
      'guide.postK': 'Standard Mail',
      'guide.postV': '<span class="money" data-krw="1200">₩1,200</span>',
      'guide.postD': 'No tracking · 1 copy only · Not covered for loss or damage',
      'guide.regK': 'Registered Mail',
      'guide.regV': '<span class="money" data-krw="2000">₩2,000</span>',
      'guide.regD': 'Tracked · up to 3 copies',
      'guide.parcelK': 'Standard Parcel',
      'guide.parcelV': '<span class="money" data-krw="3500">₩3,500</span>',
      'guide.parcelD': 'No limit · delivered to your door',
      'guide.cuK': 'CU Parcel',
      'guide.cuV': '<span class="money" data-krw="2000">₩2,000</span>',
      'guide.cuD': 'No limit · pickup at a CU store',
      'guide.intlK': 'International',
      'guide.intlV': 'Email inquiry',
      'guide.intlD': 'Packaging, shipping and payment options sent by email',
      'guide.usK': 'US K-Packet',
      'guide.usV': 'From <span class="money" data-krw="8090">₩8,090</span>',
      'guide.usD': 'Korea Post · by weight (130g/book + 100g) · up to 14 copies',
      'guide.shipHint': 'The available methods depend on the shipping country. When your copy count passes a method limit, that method can no longer be chosen.',
      'guide.step1': 'Send the order form and you get an <strong>order number</strong>.',
      'guide.step2': 'Transfer the total to <strong>Woori Bank 1002-758-265291</strong> (account holder 유해나 <span class="holder-role">· Designer, Wardrobes, Yards, Records</span>).',
      'guide.step2Venmo': 'For USD, send the total via <strong>Zelle · Venmo · PayPal</strong> or pay by <strong>card (Stripe)</strong>.',
      'guide.step2Alipay': 'Scan the <strong>支付宝</strong> QR below and send the total.',
      'guide.step3': 'Once the deposit is confirmed, orders are packed and shipped in order.',
      'guide.step3Pay': 'Once the payment is confirmed, orders are packed and shipped in order.',
      'guide.payHint': 'If the depositor name differs from the orderer, add it in the depositor field.',
      'guide.saleK': 'Wardrobes, Yards, Records',
      'guide.saleV': '<span class="money" data-krw="9000">₩9,000</span>',
      'guide.saleD': 'per copy',

      'footer.title': 'Wardrobes, Yards, Records',
      'footer.sub': 'Editor H Store',
      'footer.contact': 'Contact',
      'footer.inquire': 'Inquire',
      'footer.copy': '© {year} Editor H Store. All images and text belong to the designer.',
      'footer.instagram': 'Instagram @hannah.yoo.hy',
      'footer.terms': 'Terms of Service',
      'footer.privacy': 'Privacy Policy',
      'footer.refund': 'Returns & Refunds',
      'a11y.legal': 'Terms and policies',
      'footer.bizLabel': 'Business info',
      'footer.bizNameK': 'Business name',
      'footer.bizName': 'Editor H (에디터 에이치)',
      'footer.bizCeoK': 'Representative',
      'footer.bizCeo': 'Park Jun-young (박준영)',
      'footer.bizRegK': 'Business reg. no.',
      'footer.bizReg': '636-91-02386',
      'footer.bizHostK': 'Hosting',
      'footer.bizHost': 'GitHub Pages',
      'footer.bizAddrK': 'Address',
      'footer.bizAddr': '40 Sillim-ro 3-gil, Gwanak-gu, Seoul',
      'footer.bizEmailK': 'Contact',
      'footer.bizEmail': 'editor.h.books@gmail.com',
      'footer.bizPhoneK': 'Phone',
      'footer.bizReportK': 'Telecommunications sales report',
      'footer.bizReport': 'Exempt from reporting under Article 12(1) of the Act on Consumer Protection in Electronic Commerce (small-scale seller)',

      'reportModal.title': 'Mail-order sales reporting exemption',
      'reportModal.lede': 'Editor H is a one-person independent publisher and a tax-exempt sole proprietor. With fewer than 50 online mail-order transactions in the previous year, it is exempt from filing a mail-order sales business report.',
      'reportModal.lawsLabel': 'Legal basis',
      'reportModal.law1': 'Act on Consumer Protection in Electronic Commerce, etc., Article 12(1) proviso',
      'reportModal.law2': 'Fair Trade Commission Notice No. 2022-4 (Notice on Criteria for Exemption from Mail-Order Sales Reporting), Article 2(1)1',
      'reportModal.law2Note': 'Fewer than 50 mail-order transactions in the previous year',
      'reportModal.nextNote': 'If transactions reach 50 or more in a year, we will file the report the following year and display the report number.',
      'reportModal.source': 'View the original text on the Korean Law Information Center',
      'reportModal.close': 'Close',

      'bar.qty': { one: '{n} copy', other: '{n} copies' },
      'bar.cta': 'Go to order form',

      'confirm.eyebrow': 'ORDER RECEIVED',
      'confirm.title': 'Your order has been received',
      'confirm.titlePay': 'Your order has been received',
      'confirm.ledeOk': 'Your deposit details are on file. We ship in order once the deposit is confirmed.',
      'confirm.ledeOkPay': 'Your payment details are on file. We ship in order once the payment is confirmed.',
      'confirm.ledeCheck': 'Please check the order below. We ship once the deposit is confirmed.',
      'confirm.ledeCheckPay': 'Please check the order below. We ship once the payment is confirmed.',
      'confirm.orderNo': 'Order no.',
      'confirm.total': 'Total',
      'confirm.bank': 'Bank account',
      'confirm.payMethod': 'Payment method',
      'confirm.sentLine': 'Sent by {name} · {date}',
      'confirm.qrHint': 'Scan the QR in the 支付宝 app to send.',
      'confirm.items': 'Items',
      'confirm.copyOrderNo': 'Copy order no.',
      'confirm.copyAccount': 'Copy account',
      'confirm.copyOrder': 'Copy order',
      'confirm.newOrder': 'New order',
      'confirm.lookup': 'Orders & inquiries',
      'confirm.keep': 'Capture or copy your order number — it makes looking up your order faster later. (If it slips your mind, you can still find it with your name and phone/email!)',
      'confirm.help': 'For anything about the deposit or delivery, write to <a href="mailto:editor.h.books@gmail.com">editor.h.books@gmail.com</a> or use <strong>Inquire</strong> on this site.',
      'confirm.noticeDemo': 'Preview mode. The Apps Script URL is not set in config.js, so the order was not recorded in the sheet. Copy the order below and send it to editor.h.books@gmail.com.',
      'confirm.noticeError': 'Automatic receipt was not confirmed. Keep the order number and copy the order below to editor.h.books@gmail.com.',
      'confirm.shipLine': '{method} · packaging & shipping {fee} · {dropoff}',
      'confirm.breakdown': 'Items {sub} + packaging & shipping {ship}',
      'confirm.breakdownSale': 'Items {gross} − multi-copy discount {discount} + packaging & shipping {ship}',
      'confirm.depositorLine': 'Holder 유해나 (designer) · depositor {depositor} · deposit date {date}',
      'confirm.itemLine': '{name} ×{qty}',

      'inquiry.title': 'Contact',
      'inquiry.lede': 'For questions about orders, payment or shipping, leave a note in the <strong>form</strong> below. Answers appear under <strong>Orders & inquiries</strong>.',
      'inquiry.emailLabel': 'Email',
      'inquiry.copyAddr': 'Copy address',
      'inquiry.formTitle': 'Send a message from this site',
      'inquiry.name': 'Name',
      'inquiry.email': 'Email',
      'inquiry.emailPh': 'example@mail.com',
      'inquiry.emailHint': 'Where you can check the answer and get a notification. Leave it empty to read the answer under Orders & inquiries only.',
      'inquiry.notify': 'Notify me by email when a reply is posted',
      'inquiry.contact': 'Email or phone',
      'inquiry.contactPh': 'example@mail.com / 010-0000-0000',
      'inquiry.contactHint': 'Used to reach you. If you give an email, we answer by email too.',
      'inquiry.orderNo': 'Related order no.',
      'inquiry.orderNoPh': 'e.g. EH-00000000-0000 (optional)',
      'inquiry.message': 'Message',
      'inquiry.messagePh': 'What would you like to know?',
      'inquiry.submit': 'Send message',
      'inquiry.sending': 'Sending…',
      'inquiry.note': 'You get an inquiry number, and once an answer is posted you can read it under <strong>Orders & inquiries</strong>.',
      'inquiry.doneTitle': 'Your inquiry has been received',
      'inquiry.keep': 'Capture or copy your inquiry number — it makes checking the answer faster later. (If it slips your mind, you can still find it with your name and contact.)',
      'inquiry.doneOk': 'The inquiry is on file. When an answer is posted you can read it under <strong>Orders & inquiries</strong>.',
      'inquiry.doneError': 'Automatic receipt was not confirmed. Keep the inquiry number and check Orders & inquiries in a moment.',
      'inquiry.doneDemo': 'Preview mode. It was saved only in this browser; once Apps Script is connected it is recorded in the sheet.',
      'inquiry.reset': 'Send another',
      'inquiry.close': 'Close',
      'inquiry.ariaClose': 'Close inquiry window',
      'inquiry.errName': 'Please enter your name.',
      'inquiry.errEmail': 'Please enter a valid email address.',
      'inquiry.errEmailRequired': 'Please enter your email address to get the notification.',
      'inquiry.errContact': 'Please give an email or phone number for the answer.',
      'inquiry.errContactFormat': 'Please enter an email address or a mobile number.',
      'inquiry.errMessage': 'Please write your message.',
      'inquiry.errCooldown': 'You just sent an inquiry. To prevent flooding, please try again in 30 seconds.',
      'inquiry.errDuplicate': 'This exact inquiry has already been sent three times, so we did not send it again. You can check the answer in “Look up my order / inquiry”.',
      'inquiry.errFlood': 'Quite a few inquiries arrived at once. Please try again in a little while.',

      'errors.name': 'Please enter your name.',
      'errors.phone': 'Please enter your phone number.',
      'errors.phoneFormat': 'Please enter a valid phone number. (e.g. 010-0000-0000)',
      'errors.email': 'Please check the email address.',
      'errors.emailNotify': 'Add your email address to receive email updates.',
      'errors.emailRequired': 'Please enter your email address. It is needed to confirm card payment.',
      'errors.itemFirst': 'Please add at least one magazine.',
      'errors.shipPick': 'Please choose a shipping method.',
      'errors.shipMatch': 'Please choose a shipping method that fits your copy count.',
      'errors.postcode': 'Please enter your postcode.',
      'errors.postcodeFormat': 'Please check that your postcode has 5 digits.',
      'errors.address': 'Please enter your address.',
      'errors.cu': 'Please enter the CU store where you will collect.',
      'errors.depositor': 'Please enter the depositor name. (the name shown on your transfer)',
      'errors.depositDate': 'Please choose the date you transferred.',
      'errors.agree': 'Transfer to the account above first, then tick the box.',
      'errors.postAgree': 'Please confirm the note on ordinary post and tick the agreement box.',
      'errors.consent': 'Please agree to the notice above.',
      'errors.usRecipient': 'Please enter the recipient’s name.',
      'errors.usAddress': 'Please enter the street address.',
      'errors.usCity': 'Please enter the city.',
      'errors.usState': 'Please select a state.',
      'errors.usZip': 'Please enter the ZIP code.',
      'errors.usZipFormat': 'Please check that your ZIP code has 5 digits.',

      'card.preview': 'Preview',
      'card.cover': 'Cover',
      'card.picked': { one: '{n} copy added', other: '{n} copies added' },
      'card.soon': 'Coming Soon',
      'card.soonNote': "Orders open once it's released.",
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
      'intl.pay': 'Zelle, Venmo, PayPal & 支付宝 (Alipay) accepted — include your shipping address and preferred payment method in your email, and we\'ll reply with the total including shipping.',
      'intl.alipayAlias': '(Alipay)',
      'intl.cartLabel': 'In your cart',
      'intl.cartEmpty': 'No magazines added yet.',
      'intl.copyEmail': 'Copy Email',
      'intl.sendEmail': 'Send Email',
      'intl.note': 'If your mail app does not open, write to editor.h.books@gmail.com directly.',
      'intl.blocked': 'International orders are handled by email instead of this form. See the guide below.',
      'intl.mailSubject': 'International shipping inquiry — Wardrobes, Yards, Records ({items})',
      'intl.mailBody': 'Hello,\nI would like to order Jang, Jang, Jang. with international shipping.\n\n[Issues]\n{lines}\n{qty} · {subtotal}\n\n[Delivery details]\nName:\nCountry:\nAddress (in English):\nPhone:\nEmail:\n\n[Payment]\nPreferred payment method (Zelle · Venmo · PayPal · 支付宝 · card):\n\nPlease reply with the total including shipping and how to pay.\nThank you.',
      'intl.itemLine': '· {name} ×{qty}',

      'langNotice.aria': 'Language notice',
      'langNotice.text': 'We switched this page to English based on your browser language.',
      'langNotice.keep': 'Keep English',

      /* Currency · international payment */
      'a11y.currency': 'Currency',
      'currency.note': 'Base: KRW · Reference conversion only · Final amount confirmed at payment',

      /* Ask whether to switch currency and payment method together */
      'payPrompt.aria': 'Currency and payment switch',
      'payPrompt.titleUsd': 'Switch to USD and pay in dollars?',
      'payPrompt.ledeUsd': 'Prices are shown in another currency right now. Switch the display to US dollars ($) and the payment method to Zelle, Venmo, PayPal and card (Stripe)?',
      'payPrompt.switchUsd': 'Switch to USD',
      'payPrompt.titleRmb': 'Switch to RMB and pay with 支付宝?',
      'payPrompt.ledeRmb': 'Prices are shown in another currency right now. Switch the display to RMB (¥) and the payment method to 支付宝 (Alipay)?',
      'payPrompt.switchRmb': 'Switch to RMB · 支付宝',
      'payPrompt.keep': 'Keep current',
      'payPrompt.mute': "Don't show this again",
      'payPrompt.close': 'Close',
      'pay.label': 'International payment',
      'pay.venmoId': 'Venmo ID',
      'pay.venmoNote': 'When you pay with Venmo, note the amount and your name. For international shipping, email us your address as well.',
      'pay.alipayQr': '支付宝 QR',
      'pay.alipayNote': 'Scan the QR in the 支付宝 app to send. Add your name in the note and we can confirm faster.',
      'pay.qrPending': 'QR image coming soon',
      'pay.qrAlt': '支付宝 transfer QR code',
      'pay.alipayName': '支付宝 (Alipay)',
      'pay.venmoAccount': 'Venmo account',
      'pay.qrJump': 'View QR',
      'pay.qrScan': 'Scan the QR in the 支付宝 app to send.',

      /* Shipping country · address region labels */
      'ship.countryLabel': 'Shipping country',
      'ship.countryKr': 'South Korea',
      'ship.countryKrSub': 'Korea addresses only',
      'ship.countryUs': 'United States',
      'ship.countryUsSub': 'US addresses only',
      'ship.countryOther': 'Other countries',
      'ship.countryOtherSub': 'Outside Korea & US',
      'ship.groupKr': 'Shipping within Korea',
      'ship.regionKr': 'Korea domestic addresses only',
      'ship.groupUs': 'Shipping to the US',
      'ship.regionUs': 'US addresses only',
      'ship.groupIntl': 'Other countries',
      'ship.regionIntl': 'Other countries outside Korea & US (email inquiry)',
      'form.usZipLooking': 'Looking up city and state by ZIP…',
      'form.usZipFilled': 'Filled in city and state from your ZIP.',
      'form.usZipNotFound': 'ZIP not found. Please choose your city and state manually.',

      /* USD payment — Zelle · Venmo · PayPal QR + Stripe card */
      'bank.titleUsd': 'Pay in USD',
      'bank.usdHint': 'Tap a QR to enlarge it. Card payment (Stripe) is in section 04 Payment of the order form.',
      'pay.usdGroupLabel': 'Zelle · Venmo · PayPal',
      'pay.usdGroupNote': 'Scan a QR to send. After sending, add your sender name and date below and send the order form.',
      'pay.zelleLabel': 'Zelle QR',
      'pay.zelleName': 'HANNAH YOO',
      'pay.zelleNote': 'Scan the QR in the Zelle app to send.',
      'pay.zelleQrAlt': 'Zelle transfer QR code',
      'pay.venmoHandle': '@hannah_yoo_hy',
      'pay.venmoQrAlt': 'Venmo transfer QR code',
      'pay.venmoQrNote': 'Scan the QR in the Venmo app, or send to the ID above.',
      'pay.paypalQr': 'PayPal QR',
      'pay.paypalName': 'Hannah Yoo',
      'pay.paypalQrAlt': 'PayPal transfer QR code',
      'pay.paypalNote': 'Scan the QR in the PayPal app to send.',
      'pay.zoom': 'Tap to enlarge',
      'pay.zoomClose': 'Close',
      'pay.zoomZelleAria': 'Enlarge the Zelle QR code',
      'pay.zoomVenmoAria': 'Enlarge the Venmo QR code',
      'pay.zoomPaypalAria': 'Enlarge the PayPal QR code',
      'pay.stripeTitle': 'Pay by card (Stripe)',
      'pay.stripeFee': 'Paying by card adds a 3% card processing fee. Zelle, Venmo and PayPal have no fee.',
      'pay.opt1': 'Option ①',
      'pay.opt2': 'Option ②',
      'pay.or': 'or',
      'pay.stripeNote': 'Pay directly with Visa, Mastercard, Amex and more on the secure Stripe checkout page.',
      'pay.stripeButton': 'Pay by card',
      'pay.stripeSending': 'Opening Stripe checkout…',
      'pay.stripeSecure': 'Card details are handled only by Stripe and never stored on this site.',
      'pay.stripeError': 'Could not open Stripe checkout. Please try again shortly, or send via Zelle · Venmo · PayPal.',
      /* 포트원 V2 (KG이니시스) 국내 카드·간편결제 테스트 */
      'pay.portoneButton': 'Credit card · Easy pay (Test)',
      'pay.portoneNote': 'PG review integration test (no real charge or withdrawal)',
      'pay.portoneSending': 'Opening the payment window…',
      'pay.portoneSuccess': 'Test payment confirmed. This is a test and no money was taken. Until card payments open officially, please order by bank transfer.',
      'pay.portoneCancel': 'The payment was not completed. Please try again or order by bank transfer.',
      'pay.portoneError': 'Could not proceed with the payment. Please try again shortly or order by bank transfer.',
      'pay.portoneUnavailable': 'Could not load the payment module. Please try again shortly or order by bank transfer.',
      'pay.portoneMore': '+ {n} more',
      'form.payNoteUsd': 'Send the total via <strong>Zelle · Venmo · PayPal</strong>, then send the order form. Or pay by <strong>card (Stripe)</strong> right above.',
      'confirm.stripeTitle': 'Card payment complete',
      'confirm.stripeCheckingTitle': 'Confirming your payment…',
      'confirm.stripeCheckingLede': 'We are confirming your card payment. One moment, please.',
      'confirm.stripeLede': 'Your card payment is confirmed. We pack and ship in order.',
      'confirm.stripePendingTitle': 'Waiting for payment confirmation',
      'confirm.stripePendingLede': 'The payment is not confirmed yet. Please check again in a moment, or email us if it continues.',
      'confirm.stripeErrorTitle': 'We could not finish confirming the payment',
      'confirm.stripeErrorLede': 'Your payment may have gone through. Try again shortly, or keep your order number and email us.',
      'confirm.stripeMethod': 'Stripe · Card',
      'confirm.stripePaidLine': 'Paid · {amount}',
      'confirm.stripeCheckingLine': 'Confirming with Stripe…',
      'confirm.stripeRetry': 'Check again',
      'stripe.cancelNotice': 'Card payment was cancelled. Send your order again, or try card payment again in the order form below.',
      'guide.stripeGuide': 'To pay by card, choose USD in the order form and use Stripe right there.'
    },

    /* ======================= 简体中文 ======================= */
    zh: {
      'meta.title': '编辑 H',
      'meta.description': '独立杂志“藏, 场, 状.”第1–4期，每本₩9,000。韩国国内使用银行转账，海外请通过邮件咨询下单。',
      'meta.ogTitle': 'Editor H（에디터 H）',
      'meta.ogDescription': '藏, 场, 状. — 第1–4期 每本 ₩9,000',

      'a11y.skip': '跳到正文',
      'a11y.nav': '主菜单',
      'a11y.lang': '语言选择',
      'a11y.brand': '编辑 H 出版 返回首页',

      'brand.name': '藏, 场, 状.',
      'brand.header': '编辑 H 出版',

      'nav.magazine': '杂志',
      'nav.order': '订单',
      'nav.lookup': '订单与咨询查询',
      'nav.guide': '指南',
      'nav.inquiry': '咨询',

      'hero.eyebrow': 'INDEPENDENT MAGAZINE',
      'hero.title': '藏, 场, 状.',
      'hero.tagline': '把衣橱里的生活方式，带到庭院中来。',
      'hero.lede': '每一种与众不同的习惯都有自己的故事。独立杂志 <strong class="title-heavy">藏, 场, 状.</strong> 的名字取自三个汉字——藏（收进衣橱）、场（众人相聚的庭院）、状（记录下来的文书），韩语读作「장, 장, 장」。每一期都从衣橱般幽深的角落挖掘独特的生活方式，把它们带到众人共享的庭院，并记录成册。',
      'hero.cta1': '查看杂志',
      'hero.cta2': '配送·付款指南',
      'hero.priceLabel': '价格',
      'hero.price': '<strong class="title-heavy">藏, 场, 状.</strong> 第1–4期 · 每本 <span class="money" data-krw="9000">₩9,000</span>',
      'hero.bankLabel': '汇款账户',
      'hero.payLabel': '支付方式',
      'hero.bank': '友利银行 1002-758-265291（户名 유해나）',

      'shop.title': '独立出版物 藏, 场, 状.',
      'shop.note': '请按期刊选择数量。可选的配送方式会随加入的数量而变化。',
      'shop.noscript': '请开启浏览器 JavaScript 以使用订单。咨询：<a href="mailto:editor.h.books@gmail.com">editor.h.books@gmail.com</a>',

      'order.title': '订单',
      'order.note': '请核对金额和账户后<strong>先完成汇款</strong>，再提交订单。系统会发放订单号，确认到款后将安排寄出。',
      'order.notePay': '请核对金额和支付方式后<strong>先完成付款</strong>，再提交订单。系统会发放订单号，确认付款后将安排寄出。',

      'summary.title': '订单汇总',
      'summary.empty': '还没有加入杂志。',
      'summary.subtotal': '商品金额',
      'summary.shipping': '包装·运费',
      'summary.total': '应付总额',
      'summary.discount': '多本优惠',
      'summary.count': { one: '共 {n}本', other: '共 {n}本' },
      'summary.shipNone': '尚未选择配送方式',
      'summary.shipQuoted': '另行通知',

      'bank.title': '银行转账',
      'bank.titleVenmo': 'Venmo',
      'bank.titleAlipay': '支付宝 (Alipay)',
      'bank.venmoHint': '付款时请在备注中填写下单人姓名。',
      'bank.alipayHint': '请在支付宝 App 中扫码付款。',
      'bank.holder': '户名',
      'bank.role': '《藏, 场, 状.》设计师',
      'bank.hint': '如汇款人姓名与订户不同，请在订单中注明。',
      'ui.copy': '复制',
      'ui.copied': '已复制',

      'form.orderer': '订户信息',
      'form.name': '订户姓名',
      'form.namePh': '姓名',
      'form.required': '必填',
      'form.optional': '选填',
      'form.phone': '联系电话',
      'form.phonePh': '010-0000-0000',
      'form.email': '邮箱',
      'form.emailNotify': '通过电子邮件接收订单·汇款·发货进度通知',
      'form.emailPh': 'example@mail.com',

      'form.shipTitle': '配送方式',
      'form.shipNote': '请先选择配送国家。可选的配送方式会因国家及加入的数量而变化。',
      'ship.post.name': '普通邮件',
      'ship.post.fee': '<span class="money" data-krw="1200">₩1,200</span>',
      'ship.post.desc': '无法查询 · 限1本',
      'ship.post.agree': '我已了解并同意普通平邮无法追踪，遗失或破损恕不负责',
      'ship.registered.name': '准挂号',
      'ship.registered.fee': '<span class="money" data-krw="2000">₩2,000</span>',
      'ship.registered.desc': '可查询 · 最多3本',
      'ship.parcel.name': '普通快递',
      'ship.parcel.fee': '<span class="money" data-krw="3500">₩3,500</span>',
      'ship.parcel.desc': '不限本数 · 按邮编地址送到家',
      'ship.cu.name': 'CU便利店取件',
      'ship.cu.fee': '<span class="money" data-krw="2000">₩2,000</span>',
      'ship.cu.desc': '不限本数 · 送至指定CU门店',
      'ship.intl.name': '海外邮寄',
      'ship.intl.fee': '需邮件咨询',
      'ship.intl.desc': '不限本数 · 包装·运费由邮件告知',
      'ship.us.name': '美国 K-Packet',
      'ship.us.feeFrom': '{fee} 起',
      'ship.us.desc': '韩国邮政 · 每本 130g + 包装 100g · 最多 14 本（2kg）',
      'ship.us.descDynamic': '韩国邮政 · {qtyText} · {weight}g → {tier}g 区间',
      'ship.us.over': '最多只能选 {maxText}（2kg）（当前 {qtyText}）— 15 本以上请通过海外邮寄邮件咨询',
      'ship.us.off': '当前共 {qtyText}，无法使用{name}。15 本以上请通过海外邮寄邮件咨询。',
      'ship.us.rateSummary': '查看美国 K-Packet 资费标准（重量·价目表）',
      'ship.us.rateFormula': '重量按每本 130g + 包装 100g 计算，并以 100g 为单位向上取整计费。',
      'ship.us.rateCurrentNone': '加入杂志后，这里会显示当前购物车的重量和对应区间。',
      'ship.us.rateCurrent': '{n} 本 × 130g + 包装 100g = {weight}g → {tier}g 区间 · {fee}',
      'ship.us.rateCurrentOver': '当前共 {qtyText}，无法使用美国 K-Packet（最多 14 本·2,000g）。15 本以上请通过海外邮寄邮件咨询。',
      'ship.us.rateTableTitle': '美国 K-Packet 重量资费表',
      'ship.us.rateCaption': '韩国邮政公布资费 · 按 1 USD = 1,450 韩元换算',
      'ship.us.thWeight': '重量区间',
      'ship.us.rateNote': '韩元为韩国邮政公布资费，美元按 1 USD = 1,450 韩元换算，仅供参考。',
      'ship.us.rateMaxNote': 'K-Packet 最多可寄 2,000g（14 本）。15 本以上请通过海外邮寄邮件咨询。',
      'ship.need': '加入1本以上杂志后即可选择',
      'ship.max': '{name} — 最多只能选 {maxText}（当前 {qtyText}）',
      'ship.off': '当前共 {qtyText}，无法使用{name}。请选择其他配送方式。',

      'form.postcode': '邮编',
      'form.postcodePh': '00000',
      'form.address': '地址',
      'form.addressPh': '街道地址',
      'form.address2': '详细地址',
      'form.address2Ph': '楼栋·房间号（如适用）',
      'form.addressSearch': '搜索地址',
      'form.addressSearchTitle': '搜索地址',
      'form.addressSearchDesc': '查找道路名·地番地址，自动填写邮编和基本地址。',
      'form.addressSearchFoot': '选择地址后窗口关闭，并跳到详细地址栏。',
      'form.addressSearchClose': '关闭地址搜索',
      'form.addressHint': '仅限韩国境内地址配送。请填写街道地址与邮编，仅用于配送。',
      'form.addressManual': '手动输入',
      'form.addressLoading': '正在加载地址搜索…',
      'form.addressLoadError': '地址搜索加载失败。请稍后再试，或直接填写邮编与地址。',
      'form.cuStore': '取件的CU门店名称',
      'form.cuStorePh': '例：CU 弘大店',
      'form.cuStoreHint': '请准确填写取件门店名称。如果不确定，填写最近的CU门店即可，我们确认后会告知您。',
      'form.usAddressHint': '仅限美国地址。请用英文填写美国地址，K-Packet 按英文地址寄送。',
      'form.usRecipient': '收件人（英文）',
      'form.usAddress': '街道地址',
      'form.usAddress2': '公寓/单元',
      'form.usCity': '城市',
      'form.usState': '州',
      'form.usStatePh': '选择州',
      'form.usZip': 'ZIP 邮编',

      'form.requestTitle': '备注',
      'form.memo': '想对 Editor H 说的话…',
      'form.memoPh': '想说的话或鼓励，都可以自由写在这里。',

      'form.payTitle': '汇款确认',
      'form.payTitlePay': '支付确认',
      'form.payLabel': '汇款金额',
      'form.paySendLabel': '支付金额',
      'form.payHolder': '户名 유해나',
      'form.copyAccount': '复制账号',
      'form.payNote': '请<strong>先向上述账户汇款</strong>，再提交订单。',
      'form.payNoteVenmo': '请<strong>先通过上方的 Venmo 账户付款</strong>，再提交订单。付款时请在备注中填写下单人姓名。',
      'form.payNoteAlipay': '请<strong>先扫描上方的支付宝二维码付款</strong>，再提交订单。付款后请在备注中填写下单人姓名。',
      'form.depositor': '汇款人姓名',
      'form.sender': '付款人姓名',
      'form.depositorPh': '银行流水上显示的名字',
      'form.senderPh': 'Zelle、Venmo、PayPal 或支付宝显示的名字',
      'form.senderPhUsd': 'Zelle·Venmo·PayPal 上显示的姓名',
      'form.senderPhRmb': '支付宝上显示的姓名',
      'form.depositDate': '汇款日期',
      'form.sentDate': '付款日期',
      'form.agreePrefix': '我已向上述账户汇出应付总额',
      'form.agreeSuffix': '。',
      'form.agreePrefixPay': '我已通过上述方式支付总额',
      'form.agreeSuffixPay': '。',
      'form.noRefundNote': '本刊为手工制作的独立出版物，制作过程中可能出现细微差异或工艺偏差，恕不因此办理退换货。加购刊号等订单修改仅限在确认收款阶段前申请，进入打包阶段后无法变更或取消。',
      'form.consentNotice': '我已阅读并同意上述说明。',
      'step.received': '已下单',
      'step.paid': '已确认收款',
      'step.packing': '打包中',
      'step.shipped': '已发货',
      'form.submitLabel': '已汇款 · 提交订单',
      'form.submitLabelPay': '已支付 · 提交订单',
      'form.sending': '正在发送…',
      'form.submitNote': '确认到款后，将按订单顺序包装寄出。',
      'form.submitNotePay': '确认付款后，将按订单顺序包装寄出。',
      'form.payBreakdown': '商品 {sub} + 包装·运费 {ship}',
      'form.payBreakdownNone': '商品 {sub} + 包装·运费 {ship}（未选配送方式）',
      'form.payBreakdownSale': '商品 {gross} − 多本优惠 {discount} + 包装·运费 {ship}',

      'lookup.title': '我的订单·咨询查询',
      'lookup.note': '无需注册即可查询订单记录和咨询答复。只有姓名与确认信息相符时才会显示，最新的排在最前。',
      'lookup.name': '姓名',
      'lookup.namePh': '订户姓名或汇款人姓名',
      'lookup.tip': '填写姓名 + 以下任填1项以上即可查询',
      'lookup.code': '订单号 / 咨询号',
      'lookup.phone': '联系电话',
      'lookup.email': '邮箱',
      'lookup.date': '下单日 / 汇款日',
      'lookup.hint': '请填写姓名，并在上方项目中<strong>至少填写一项</strong>。只会显示信息相符的订单和咨询。',
      'lookup.button': '查询',
      'lookup.loading': '查询中…',
      'lookup.initial': '查询结果将显示在这里。',
      'lookup.empty': '没有找到相符的订单或咨询。请再次确认姓名写法和查询信息。<br>如果仍然找不到，请来信 <a href="mailto:editor.h.books@gmail.com">editor.h.books@gmail.com</a>。',
      'lookup.noteDemo': '当前为预览模式。连接 Apps Script 之前，只能查询在本浏览器留下的订单和咨询。',
      'lookup.noteFail': '无法载入订单和咨询。仅显示本浏览器中保存的记录。',
      'lookup.count': { one: '订单 {orders} 笔 · 咨询 {inquiries} 条', other: '订单 {orders} 笔 · 咨询 {inquiries} 条' },
      'lookup.orders': '订单记录',
      'lookup.inquiries': '咨询与答复',
      'lookup.errName': '请输入姓名。',
      'lookup.errNeed': '除姓名外，请至少填写订单号、咨询号、邮箱、电话、日期中的一项。',
      'lookup.answered': '已答复',
      'lookup.waiting': '待答复',

      'meta.orderedAt': '下单时间',
      'meta.depositDate': '汇款日期',
      'meta.copies': '总本数',
      'meta.copiesValue': { one: '{n}本', other: '{n}本' },
      'meta.shipping': '配送方式',
      'meta.total': '应付总额',
      'meta.depositStatus': '汇款确认',
      'meta.tracking': '快递单号',
      'meta.items': '订购商品',
      'meta.receivedAt': '受理时间',
      'meta.relatedOrder': '相关订单',
      'meta.dropoff': '配送地点',
      'meta.answerLabel': '答复',
      'meta.answerWait': '答复尚未登记。答复发布后会显示在此页面；如有急事，也可来信 <a href="mailto:editor.h.books@gmail.com">editor.h.books@gmail.com</a>。',
      'status.unconfirmed': '未确认',
      'status.received': '已受理',

      'guide.title': '指南',
      'guide.shipTitle': '配送方式与包装·运费',
      'guide.payTitle': '汇款与寄出',
      'guide.saleTitle': '价格',
      'guide.postK': '普通邮件',
      'guide.postV': '<span class="money" data-krw="1200">₩1,200</span>',
      'guide.postD': '无法查询 · 限1本 · 遗失或破损恕不负责',
      'guide.regK': '准挂号',
      'guide.regV': '<span class="money" data-krw="2000">₩2,000</span>',
      'guide.regD': '可查询 · 最多3本',
      'guide.parcelK': '普通快递',
      'guide.parcelV': '<span class="money" data-krw="3500">₩3,500</span>',
      'guide.parcelD': '不限本数 · 送到家',
      'guide.cuK': 'CU便利店取件',
      'guide.cuV': '<span class="money" data-krw="2000">₩2,000</span>',
      'guide.cuD': '不限本数 · CU门店取件',
      'guide.intlK': '海外邮寄',
      'guide.intlV': '需邮件咨询',
      'guide.intlD': '海外包装·运费·支付方式由邮件告知',
      'guide.usK': '美国 K-Packet',
      'guide.usV': '<span class="money" data-krw="8090">₩8,090</span> 起',
      'guide.usD': '韩国邮政 · 按重量（每本 130g + 100g）· 最多 14 本',
      'guide.shipHint': '可选的配送方式因配送国家而异。当加入的数量超过某方式上限时，该方式将无法选择。',
      'guide.step1': '提交订单后会获得<strong>订单号</strong>。',
      'guide.step2': '向<strong>友利银行 1002-758-265291</strong>（户名 유해나 <span class="holder-role">· 《藏, 场, 状.》设计师</span>）汇出应付总额。',
      'guide.step2Venmo': 'USD 请通过 <strong>Zelle · Venmo · PayPal</strong> 付款，或使用<strong>银行卡（Stripe）</strong>支付。',
      'guide.step2Alipay': '扫描下方<strong>支付宝</strong>二维码支付应付总额。',
      'guide.step3': '确认到款后，将按订单顺序包装寄出。',
      'guide.step3Pay': '确认付款后，将按订单顺序包装寄出。',
      'guide.payHint': '如汇款人姓名与订户不同，请填写订单中的汇款人姓名一栏。',
      'guide.saleK': '藏, 场, 状.',
      'guide.saleV': '<span class="money" data-krw="9000">₩9,000</span>',
      'guide.saleD': '每本',

      'footer.title': '藏, 场, 状.',
      'footer.sub': 'Editor H 商店 · EDITOR H STORE',
      'footer.contact': '联系',
      'footer.inquire': '联系我们',
      'footer.copy': '© {year} Editor H 商店。所有图片与文字的著作权归设计师所有。',
      'footer.instagram': 'Instagram @hannah.yoo.hy',
      'footer.terms': '使用条款',
      'footer.privacy': '隐私政策',
      'footer.refund': '退换货·退款政策',
      'a11y.legal': '条款与政策',
      'footer.bizLabel': '商户信息',
      'footer.bizNameK': '商号',
      'footer.bizName': 'Editor H（에디터 에이치）',
      'footer.bizCeoK': '代表',
      'footer.bizCeo': '박준영（Park Jun-young）',
      'footer.bizRegK': '营业登记号',
      'footer.bizReg': '636-91-02386',
      'footer.bizHostK': '托管',
      'footer.bizHost': 'GitHub Pages',
      'footer.bizAddrK': '地址',
      'footer.bizAddr': '首尔特别市 冠岳区 新林路3街 40（40 Sillim-ro 3-gil, Gwanak-gu, Seoul）',
      'footer.bizEmailK': '联系',
      'footer.bizEmail': 'editor.h.books@gmail.com',
      'footer.bizPhoneK': '联系电话',
      'footer.bizReportK': '通信销售业申报',
      'footer.bizReport': '根据韩国《电子商务法》第12条第1款属于申报豁免对象',

      'reportModal.title': '通信销售业申报豁免说明',
      'reportModal.lede': 'Editor H（에디터 에이치）是个人独立出版社、免税事业者。上一年度线上通信销售交易次数不足 50 次，属于通信销售业申报豁免对象。',
      'reportModal.lawsLabel': '相关法令',
      'reportModal.law1': '《电子商务等消费者保护法》第12条第1款但书',
      'reportModal.law2': '公平交易委员会告示第2022-4号（通信销售业申报豁免标准告示）第2条第1款第1项',
      'reportModal.law2Note': '上一年度通信销售交易次数不足 50 次',
      'reportModal.nextNote': '交易次数达到 50 次以上时，将从下一年度起进行通信销售业申报并标注申报编号。',
      'reportModal.source': '在国家法令信息中心查看原文',
      'reportModal.close': '关闭',

      'bar.qty': { one: '共 {n}本', other: '共 {n}本' },
      'bar.cta': '填写订单',

      'confirm.eyebrow': 'ORDER RECEIVED',
      'confirm.title': '已收到您的汇款订单',
      'confirm.titlePay': '已收到您的付款订单',
      'confirm.ledeOk': '已按您提交的汇款信息受理。确认到款后，将按订单顺序寄出。',
      'confirm.ledeOkPay': '已按您提交的付款信息受理。确认付款后，将按订单顺序寄出。',
      'confirm.ledeCheck': '请确认以下订单内容。确认到款后即安排寄出。',
      'confirm.ledeCheckPay': '请确认以下订单内容。确认付款后即安排寄出。',
      'confirm.orderNo': '订单号',
      'confirm.total': '应付总额',
      'confirm.bank': '汇款账户',
      'confirm.payMethod': '支付方式',
      'confirm.sentLine': '付款人 {name} · 付款日 {date}',
      'confirm.qrHint': '请在支付宝 App 中扫码付款。',
      'confirm.items': '订单内容',
      'confirm.copyOrderNo': '复制订单号',
      'confirm.copyAccount': '复制账户',
      'confirm.copyOrder': '复制订单内容',
      'confirm.newOrder': '填写新订单',
      'confirm.lookup': '我的订单·咨询查询',
      'confirm.keep': '截图或复制订单号保存下来，之后查询会更快。（就算忘了，也可以用姓名和电话/邮箱查询！）',
      'confirm.help': '关于到款确认或配送的疑问，请来信 <a href="mailto:editor.h.books@gmail.com">editor.h.books@gmail.com</a> 或使用本站的<strong>联系我们</strong>。',
      'confirm.noticeDemo': '当前为预览模式。config.js 中尚未填写 Apps Script 网址，订单没有被记录到表格。请复制下面的订单内容并发送至 editor.h.books@gmail.com。',
      'confirm.noticeError': '未能确认自动受理。请保存订单号，并复制下面的订单内容发送至 editor.h.books@gmail.com。',
      'confirm.shipLine': '{method} · 包装·运费 {fee} · {dropoff}',
      'confirm.breakdown': '商品 {sub} + 包装·运费 {ship}',
      'confirm.breakdownSale': '商品 {gross} − 多本优惠 {discount} + 包装·运费 {ship}',
      'confirm.depositorLine': '户名 유해나（设计师）· 汇款人 {depositor} · 汇款日 {date}',
      'confirm.itemLine': '{name} ×{qty}',

      'inquiry.title': '联系我们',
      'inquiry.lede': '关于订单、汇款或配送的疑问，请在下方<strong>咨询表单</strong>留言。答复可在<strong>我的订单·咨询查询</strong>中查看。',
      'inquiry.emailLabel': '邮箱',
      'inquiry.copyAddr': '复制地址',
      'inquiry.formTitle': '在本站留言咨询',
      'inquiry.name': '姓名',
      'inquiry.email': '邮箱',
      'inquiry.emailPh': 'example@mail.com',
      'inquiry.emailHint': '用于查看回复和接收通知。留空时只能在“我的订单·咨询查询”中查看回复。',
      'inquiry.notify': '回复发布时通过电子邮件通知我',
      'inquiry.contact': '邮箱或电话',
      'inquiry.contactPh': 'example@mail.com / 010-0000-0000',
      'inquiry.contactHint': '用于联系和回复。填写邮箱时，我们也会通过邮件答复。',
      'inquiry.orderNo': '相关订单号',
      'inquiry.orderNoPh': '例：EH-00000000-0000（选填）',
      'inquiry.message': '咨询内容',
      'inquiry.messagePh': '请写下您的疑问。',
      'inquiry.submit': '发送咨询',
      'inquiry.sending': '发送中…',
      'inquiry.note': '提交后会获得咨询号，答复登记后可在<strong>我的订单·咨询查询</strong>中查看。',
      'inquiry.doneTitle': '咨询已受理',
      'inquiry.keep': '截图或复制咨询号保存下来，之后查询答复会更快。（就算忘了，也可以用姓名和联系方式查询。）',
      'inquiry.doneOk': '咨询已受理。答复登记后可在<strong>我的订单·咨询查询</strong>中查看。',
      'inquiry.doneError': '未能确认自动受理。请保存咨询号，稍后在“我的订单·咨询查询”中查看。',
      'inquiry.doneDemo': '当前为预览模式。内容只保存在本浏览器；连接 Apps Script 后将记录到表格（咨询记录）中。',
      'inquiry.reset': '再写一条咨询',
      'inquiry.close': '关闭',
      'inquiry.ariaClose': '关闭咨询窗口',
      'inquiry.errName': '请输入姓名。',
      'inquiry.errEmail': '请填写正确的邮箱地址。',
      'inquiry.errEmailRequired': '如需邮件通知，请填写邮箱地址。',
      'inquiry.errContact': '请填写用于接收答复的邮箱或电话。',
      'inquiry.errContactFormat': '请填写邮箱地址或手机号码。',
      'inquiry.errMessage': '请填写咨询内容。',
      'inquiry.errCooldown': '刚刚已经提交过咨询。为防止刷屏，请30秒后再提交。',
      'inquiry.errDuplicate': '相同内容的咨询已提交过三次，本次没有发送。已提交的咨询可在“我的订单·咨询查询”中查看。',
      'inquiry.errFlood': '短时间内咨询较多，请稍后再试。',

      'errors.name': '请输入订户姓名。',
      'errors.phone': '请输入联系电话。',
      'errors.phoneFormat': '请填写正确的联系电话。（例：010-0000-0000）',
      'errors.email': '请确认邮箱地址。',
      'errors.emailNotify': '如要接收邮件通知，请填写邮箱地址。',
      'errors.emailRequired': '请填写邮箱地址。信用卡支付确认需要邮箱。',
      'errors.itemFirst': '请加入至少1本杂志。',
      'errors.shipPick': '请选择配送方式。',
      'errors.shipMatch': '请选择与数量相符的配送方式。',
      'errors.postcode': '请输入邮编。',
      'errors.postcodeFormat': '请确认邮编为5位数字。',
      'errors.address': '请输入地址。',
      'errors.cu': '请输入取件的CU门店名称。',
      'errors.depositor': '请输入汇款人姓名。（银行流水上显示的名字）',
      'errors.depositDate': '请选择汇款日期。',
      'errors.agree': '请先向上述账户汇款，然后勾选确认框。',
      'errors.postAgree': '请确认普通邮件的遗失·破损说明，并勾选同意框。',
      'errors.consent': '请同意上述说明。',
      'errors.usRecipient': '请填写收件人姓名。',
      'errors.usAddress': '请填写街道地址。',
      'errors.usCity': '请填写城市。',
      'errors.usState': '请选择州。',
      'errors.usZip': '请填写 ZIP 邮编。',
      'errors.usZipFormat': '请确认 ZIP 邮编为 5 位数字。',

      'card.preview': '预览',
      'card.cover': '封面',
      'card.picked': { one: '已加入 {n}本', other: '已加入 {n}本' },
      'card.soon': '即将上架',
      'card.soonNote': '上架后即可下单。',
      'card.ariaPrev': '上一张预览',
      'card.ariaNext': '下一张预览',
      'card.ariaDot': '第{i}张预览',
      'card.ariaMinus': '{name} 减少数量',
      'card.ariaPlus': '{name} 增加数量',
      'card.group': '{name} 预览',
      'card.alt': '{name} 预览 {i}',
      'card.coverNote': '封面准备中',

      'intl.eyebrow': 'INTERNATIONAL SHIPPING',
      'intl.title': '海外邮寄（需先咨询）',
      'intl.lede': '海外配送请通过邮件咨询。请一并将您选择的期刊和数量告知我们，我们会回复海外包装·运费与支付方式。此类订单不使用韩国国内的转账订单表。',
      'intl.payLabel': '海外支付',
      'intl.pay': '可使用 Zelle · Venmo · PayPal · 支付宝 — 请通过邮件告知收货地址和希望使用的支付方式，我们会回复含运费的总金额。',
      'intl.alipayAlias': 'Alipay',
      'intl.cartLabel': '已加入的杂志',
      'intl.cartEmpty': '还没有加入杂志。',
      'intl.copyEmail': '复制邮箱',
      'intl.sendEmail': '用邮件应用打开',
      'intl.note': '如果邮件应用没有打开，请直接发送至 editor.h.books@gmail.com。',
      'intl.blocked': '海外邮寄不使用本站订单表，而是通过邮件进行。请查看下方说明。',
      'intl.mailSubject': '海外邮寄咨询 — 藏, 场, 状.（{items}）',
      'intl.mailBody': '您好，\n我想通过海外邮寄购买 藏, 场, 状. 杂志。\n\n[已选杂志]\n{lines}\n{qty} · 商品金额 {subtotal}\n\n[配送信息]\n收件人姓名：\n配送国家/地区：\n地址（英文）：\n联系电话：\n邮箱：\n\n[支付]\n希望使用的支付方式（Zelle · Venmo · PayPal · 支付宝 · 银行卡）：\n\n请告知含运费的总金额和支付方式。\n谢谢。',
      'intl.itemLine': '· {name} ×{qty}',

      'langNotice.aria': '语言提示',
      'langNotice.text': '已根据浏览器语言切换为中文。',
      'langNotice.keep': '继续使用中文',

      /* 货币选择 · 海外支付 */
      'a11y.currency': '选择货币',
      'currency.note': '基准：KRW · 仅供参考的换算金额 · 实际支付时以最终金额为准',

      /* 切换语言时询问是否一并切换货币与支付方式 */
      'payPrompt.aria': '货币与支付方式提示',
      'payPrompt.titleUsd': '是否切换为 USD 并以美元支付？',
      'payPrompt.ledeUsd': '目前价格以其他货币显示。是否将显示货币切换为美元（$），并将支付方式切换为 Zelle · Venmo · PayPal · 银行卡（Stripe）？',
      'payPrompt.switchUsd': '切换为 USD',
      'payPrompt.titleRmb': '是否切换为 RMB 并以支付宝支付？',
      'payPrompt.ledeRmb': '目前价格以其他货币显示。是否将显示货币切换为 RMB（¥），并将支付方式切换为支付宝？',
      'payPrompt.switchRmb': '切换为 RMB · 支付宝',
      'payPrompt.keep': '保持当前设置',
      'payPrompt.mute': '不再提示',
      'payPrompt.close': '关闭',
      'pay.label': '海外支付',
      'pay.venmoId': 'Venmo 账号',
      'pay.venmoNote': '使用 Venmo 付款时，请在备注中填写金额和下单人姓名。海外配送请一并邮件告知收货地址。',
      'pay.alipayQr': '支付宝 QR',
      'pay.alipayNote': '请在支付宝 App 中扫码付款。付款后在备注中填写下单人姓名，确认会更快。',
      'pay.qrPending': 'QR 图片准备中',
      'pay.qrAlt': '支付宝转账二维码',
      'pay.alipayName': '支付宝 (Alipay)',
      'pay.venmoAccount': 'Venmo 账号',
      'pay.qrJump': '查看二维码',
      'pay.qrScan': '请在支付宝 App 中扫码付款。',

      /* 配送国家 · 地址区域说明 */
      'ship.countryLabel': '配送国家',
      'ship.countryKr': '韩国',
      'ship.countryKrSub': '仅限韩国境内地址',
      'ship.countryUs': '美国',
      'ship.countryUsSub': '仅限美国地址',
      'ship.countryOther': '其他国家',
      'ship.countryOtherSub': '韩国、美国以外的海外',
      'ship.groupKr': '韩国境内配送',
      'ship.regionKr': '仅限韩国境内地址',
      'ship.groupUs': '美国配送',
      'ship.regionUs': '仅限美国地址',
      'ship.groupIntl': '其他海外地区',
      'ship.regionIntl': '韩国、美国以外的其他海外地区（邮件咨询）',
      'form.usZipLooking': '正在根据 ZIP 查找城市和州…',
      'form.usZipFilled': '已根据 ZIP 填写城市和州。',
      'form.usZipNotFound': '未找到该 ZIP。请手动选择城市和州。',

      /* USD 支付 — Zelle · Venmo · PayPal QR + Stripe 银行卡 */
      'bank.titleUsd': '美元支付',
      'bank.usdHint': '点击二维码可放大查看。银行卡支付（Stripe）请在订单第 04 项“支付确认”中使用。',
      'pay.usdGroupLabel': 'Zelle · Venmo · PayPal',
      'pay.usdGroupNote': '扫码付款后，在下方填写付款人姓名和付款日期并提交订单。',
      'pay.zelleLabel': 'Zelle QR',
      'pay.zelleName': 'HANNAH YOO',
      'pay.zelleNote': '请在 Zelle App 中扫码付款。',
      'pay.zelleQrAlt': 'Zelle 转账二维码',
      'pay.venmoHandle': '@hannah_yoo_hy',
      'pay.venmoQrAlt': 'Venmo 转账二维码',
      'pay.venmoQrNote': '请在 Venmo App 中扫码，或通过上方账号付款。',
      'pay.paypalQr': 'PayPal QR',
      'pay.paypalName': 'Hannah Yoo',
      'pay.paypalQrAlt': 'PayPal 转账二维码',
      'pay.paypalNote': '请在 PayPal App 中扫码付款。',
      'pay.zoom': '点击放大',
      'pay.zoomClose': '关闭',
      'pay.zoomZelleAria': '放大 Zelle 二维码',
      'pay.zoomVenmoAria': '放大 Venmo 二维码',
      'pay.zoomPaypalAria': '放大 PayPal 二维码',
      'pay.stripeTitle': '银行卡支付（Stripe）',
      'pay.stripeFee': '刷卡支付需另加 3% 刷卡手续费。Zelle · Venmo · PayPal 无手续费。',
      'pay.opt1': '方式 ①',
      'pay.opt2': '方式 ②',
      'pay.or': '或',
      'pay.stripeNote': '直接使用 Visa、Mastercard、Amex 等银行卡支付，将跳转到 Stripe 安全支付页面。',
      'pay.stripeButton': '银行卡支付',
      'pay.stripeSending': '正在前往 Stripe 支付页面…',
      'pay.stripeSecure': '银行卡信息仅由 Stripe 处理，不会保存在本站。',
      'pay.stripeError': '未能打开 Stripe 支付页面。请稍后重试，或使用 Zelle · Venmo · PayPal 付款。',
      /* 포트원 V2 (KG이니시스) 국내 카드·간편결제 테스트 */
      'pay.portoneButton': '信用卡 · 快捷支付（测试）',
      'pay.portoneNote': 'PG 审核联调测试中（不会实际扣款或出账）',
      'pay.portoneSending': '正在打开支付窗口…',
      'pay.portoneSuccess': '测试支付已确认。这是测试订单，未实际扣款；在正式开放支付前，请通过银行转账下单。',
      'pay.portoneCancel': '支付未完成。请重试或通过银行转账下单。',
      'pay.portoneError': '未能进行支付。请稍后重试或通过银行转账下单。',
      'pay.portoneUnavailable': '支付模块加载失败。请稍后重试或通过银行转账下单。',
      'pay.portoneMore': '等 {n} 件',
      'form.payNoteUsd': '请先通过 <strong>Zelle · Venmo · PayPal</strong> 付款后提交订单；也可以直接使用上方的<strong>银行卡（Stripe）</strong>支付。',
      'confirm.stripeTitle': '银行卡支付已完成',
      'confirm.stripeCheckingTitle': '正在确认支付…',
      'confirm.stripeCheckingLede': '正在确认您的银行卡支付，请稍候。',
      'confirm.stripeLede': '银行卡支付已确认，我们将按订单顺序打包寄出。',
      'confirm.stripePendingTitle': '正在等待支付确认',
      'confirm.stripePendingLede': '暂时还未确认支付，请稍后再试；如仍无法确认，请邮件告知我们。',
      'confirm.stripeErrorTitle': '未能完成支付确认',
      'confirm.stripeErrorLede': '款项可能已经支付成功。请稍后重试，或保存订单号并邮件告知我们。',
      'confirm.stripeMethod': 'Stripe · 银行卡',
      'confirm.stripePaidLine': '已支付 · {amount}',
      'confirm.stripeCheckingLine': '正在向 Stripe 确认…',
      'confirm.stripeRetry': '再次确认',
      'stripe.cancelNotice': '已取消银行卡支付。请重新提交订单，或在下方订单中再次尝试银行卡支付。',
      'guide.stripeGuide': '在订单中选择 USD 后，即可直接用 Stripe 进行银行卡支付。'
    },

    /* ======================= 日本語 ======================= */
    ja: {
      'meta.title': 'エディター H',
      'meta.description': '独立系マガジン「蔵, 場, 状.」第1–4号を1冊₩9,000でお届けします。韓国内は銀行振込、海外はメールでのお問い合わせでご注文ください。',
      'meta.ogTitle': 'Editor H（에디터 H）',
      'meta.ogDescription': '蔵, 場, 状. — 第1–4号 1冊 ₩9,000',

      'a11y.skip': '本文へスキップ',
      'a11y.nav': 'メインメニュー',
      'a11y.lang': '言語選択',
      'a11y.brand': 'エディター H 出版 ホームへ',

      'brand.name': '蔵, 場, 状.',
      'brand.header': 'エディター H 出版',

      'nav.magazine': 'マガジン',
      'nav.order': '注文',
      'nav.lookup': '注文・お問い合わせ',
      'nav.guide': 'ご案内',
      'nav.inquiry': 'お問い合わせ',

      'hero.eyebrow': 'INDEPENDENT MAGAZINE',
      'hero.title': '蔵, 場, 状.',
      'hero.tagline': '箪笥の中のライフスタイルを、庭へ。',
      'hero.lede': '変わった癖にも、それぞれの物語がある。独立系マガジン <strong class="title-heavy">蔵, 場, 状.</strong> の名は、蔵（箪笥に収める）、場（みんなが集う庭）、状（記録する文書）という三つの漢字から。韓国語では「장, 장, 장（ジャン、ジャン、ジャン）」と読みます。号ごとに、箪笥のように奥深くに隠れた独特なライフスタイルを掘り起こし、みんなの庭へ引き出して記録します。',
      'hero.cta1': 'マガジンを見る',
      'hero.cta2': '配送・お支払いのご案内',
      'hero.priceLabel': '価格',
      'hero.price': '<strong class="title-heavy">蔵, 場, 状.</strong> 第1–4号 · 1冊 <span class="money" data-krw="9000">₩9,000</span>',
      'hero.bankLabel': '振込先',
      'hero.payLabel': 'お支払い方法',
      'hero.bank': 'ウリ銀行 1002-758-265291（口座名義 유해나）',

      'shop.title': '独立出版物 蔵, 場, 状.',
      'shop.note': '号ごとに数量を入れてください。入れた冊数によって選べる配送方法が変わります。',
      'shop.noscript': '注文フォームを使うには、ブラウザのJavaScriptを有効にしてください。お問い合わせ：<a href="mailto:editor.h.books@gmail.com">editor.h.books@gmail.com</a>',

      'order.title': '注文フォーム',
      'order.note': '金額と口座をご確認のうえ<strong>先にご入金</strong>いただき、注文フォームを送信してください。注文番号が発行され、入金確認後に発送します。',
      'order.notePay': '金額とお支払い方法をご確認のうえ<strong>先にお支払い</strong>いただき、注文フォームを送信してください。注文番号が発行され、お支払い確認後に発送します。',

      'summary.title': '注文内容',
      'summary.empty': 'まだマガジンが入っていません。',
      'summary.subtotal': '商品金額',
      'summary.shipping': '梱包・送料',
      'summary.total': 'お支払い合計',
      'summary.discount': 'まとめ買い割引',
      'summary.count': { one: '全 {n}冊', other: '全 {n}冊' },
      'summary.shipNone': '配送方法未選択',
      'summary.shipQuoted': '別途ご案内',

      'bank.title': '銀行振込',
      'bank.titleVenmo': 'Venmo',
      'bank.titleAlipay': '支付宝 (Alipay)',
      'bank.venmoHint': '送金時はメモにご注文者名をご記入ください。',
      'bank.alipayHint': '支付宝アプリで QR を読み取ってお送りください。',
      'bank.holder': '口座名義',
      'bank.role': '『蔵, 場, 状.』デザイナー',
      'bank.hint': '振込人名義が注文者と異なる場合は、注文フォームにご記入ください。',
      'ui.copy': 'コピー',
      'ui.copied': 'コピーしました',

      'form.orderer': '注文者情報',
      'form.name': '注文者名',
      'form.namePh': 'お名前',
      'form.required': '必須',
      'form.optional': '任意',
      'form.phone': '電話番号',
      'form.phonePh': '010-0000-0000',
      'form.email': 'メールアドレス',
      'form.emailNotify': '注文・入金・配送状況のメール通知を受け取る',
      'form.emailPh': 'example@mail.com',

      'form.shipTitle': '配送方法',
      'form.shipNote': '配送国を先にお選びください。国と入れた冊数によって選べる方法が変わります。',
      'ship.post.name': '普通郵便',
      'ship.post.fee': '<span class="money" data-krw="1200">₩1,200</span>',
      'ship.post.desc': '追跡なし · 1冊のみ',
      'ship.post.agree': '普通郵便は追跡不可のため、紛失・破損時の補償・再送が難しいことに同意します',
      'ship.registered.name': '準書留',
      'ship.registered.fee': '<span class="money" data-krw="2000">₩2,000</span>',
      'ship.registered.desc': '追跡あり · 3冊まで',
      'ship.parcel.name': '宅配便',
      'ship.parcel.fee': '<span class="money" data-krw="3500">₩3,500</span>',
      'ship.parcel.desc': '冊数制限なし · 郵便番号・住所へお届け',
      'ship.cu.name': 'CUコンビニ受け取り',
      'ship.cu.fee': '<span class="money" data-krw="2000">₩2,000</span>',
      'ship.cu.desc': '冊数制限なし · ご指定のCU店舗へ',
      'ship.intl.name': '海外郵便',
      'ship.intl.fee': 'メールにてご案内',
      'ship.intl.desc': '冊数制限なし · 梱包・送料はメールでご案内',
      'ship.us.name': '米国 K-Packet',
      'ship.us.feeFrom': '{fee}〜',
      'ship.us.desc': '韓国郵便 · 1冊 130g + 梱包 100g · 最大 14冊（2kg）',
      'ship.us.descDynamic': '韓国郵便 · {qtyText} · {weight}g → {tier}g 帯',
      'ship.us.over': '最大 {maxText}（2kg）まで選択できます（現在 {qtyText}）— 15冊以上は海外郵便へメールでお問い合わせください',
      'ship.us.off': '合計 {qtyText} のため{name}はご利用いただけません。15冊以上は海外郵便へメールでお問い合わせください。',
      'ship.us.rateSummary': '米国 K-Packet 料金の基準を見る（重量・料金表）',
      'ship.us.rateFormula': '重量は1冊 130g + 梱包 100g で計算し、100g 単位で切り上げた帯の料金を適用します。',
      'ship.us.rateCurrentNone': '雑誌を追加すると、現在のカートの重量と該当する帯をここに表示します。',
      'ship.us.rateCurrent': '{n}冊 × 130g + 梱包 100g = {weight}g → {tier}g 帯 · {fee}',
      'ship.us.rateCurrentOver': '合計 {qtyText} のため米国 K-Packet（最大 14冊・2,000g）はご利用いただけません。15冊以上は海外郵便へメールでお問い合わせください。',
      'ship.us.rateTableTitle': '米国 K-Packet 重量別料金',
      'ship.us.rateCaption': '韓国郵便の公示料金 · 1 USD = 1,450 ウォン換算',
      'ship.us.thWeight': '重量帯',
      'ship.us.rateNote': 'ウォンは韓国郵便の公示料金、ドルは 1 USD = 1,450 ウォンで換算した参考金額です。',
      'ship.us.rateMaxNote': 'K-Packet は最大 2,000g（14冊）まで。15冊以上は海外郵便へメールでお問い合わせください。',
      'ship.need': 'マガジンを1冊以上入れると選べます',
      'ship.max': '{name} — {maxText}まで選択できます（現在 {qtyText}）',
      'ship.off': '冊数が {qtyText} になったため{name}は選べません。別の配送方法をお選びください。',

      'form.postcode': '郵便番号',
      'form.postcodePh': '00000',
      'form.address': '住所',
      'form.addressPh': '番地・通り名',
      'form.address2': '建物名・部屋番号',
      'form.address2Ph': '建物名・号室（ある場合）',
      'form.addressSearch': '住所検索',
      'form.addressSearchTitle': '住所検索',
      'form.addressSearchDesc': '道路名・地番住所を検索して、郵便番号と住所を入力します。',
      'form.addressSearchFoot': '住所を選ぶとこの窓が閉じ、建物名・号室欄に移ります。',
      'form.addressSearchClose': '住所検索を閉じる',
      'form.addressHint': '韓国国内の住所のみ配送できます。番地・通り名と郵便番号をご記入ください。配送にのみ使います。',
      'form.addressManual': '直接入力',
      'form.addressLoading': '住所検索を読み込んでいます…',
      'form.addressLoadError': '住所検索を読み込めませんでした。しばらくしてから再度お試しいただくか、郵便番号と住所を直接ご記入ください。',
      'form.cuStore': '受け取り先のCU店舗名',
      'form.cuStorePh': '例：CU 弘大店',
      'form.cuStoreHint': '受け取り先の店舗名を正確にご記入ください。店舗がわからない場合は最寄りのCU店舗名をお書きいただければ、確認してご案内します。',
      'form.usAddressHint': '米国の住所のみ承ります。米国のご住所は英語でご記入ください。K-Packet は英語の住所で発送します。',
      'form.usRecipient': '受取人（英語）',
      'form.usAddress': '番地・通り名',
      'form.usAddress2': '建物名・部屋番号',
      'form.usCity': '都市',
      'form.usState': '州',
      'form.usStatePh': '州を選択',
      'form.usZip': 'ZIP コード',

      'form.requestTitle': 'ご要望',
      'form.memo': 'Editor H へのメッセージ…',
      'form.memoPh': '応援メッセージなど、自由にお書きください。',

      'form.payTitle': '入金確認',
      'form.payTitlePay': 'お支払い確認',
      'form.payLabel': 'ご入金額',
      'form.paySendLabel': 'お送りいただく金額',
      'form.payHolder': '口座名義 유해나',
      'form.copyAccount': '口座番号をコピー',
      'form.payNote': '<strong>上記口座へ先にお振り込み</strong>のうえ、注文フォームを送信してください。',
      'form.payNoteVenmo': '<strong>上記の Venmo アカウントへ先にお送り</strong>いただいたうえで、注文フォームを送信してください。送金時はメモにご注文者名をご記入ください。',
      'form.payNoteAlipay': '<strong>上記の支付宝 QR で先にお送り</strong>いただいたうえで、注文フォームを送信してください。送金後、メモにご注文者名をご記入ください。',
      'form.depositor': '振込人名義',
      'form.sender': '送金者名義',
      'form.depositorPh': '通帳に表示されるお名前',
      'form.senderPh': 'Zelle・Venmo・PayPal・支付宝に表示されるお名前',
      'form.senderPhUsd': 'Zelle・Venmo・PayPalに表示される名前',
      'form.senderPhRmb': 'Alipayに表示される名前',
      'form.depositDate': '振込日',
      'form.sentDate': '送金日',
      'form.agreePrefix': '上記口座へ合計',
      'form.agreeSuffix': 'を振り込みました。',
      'form.agreePrefixPay': '上記の方法で合計',
      'form.agreeSuffixPay': 'をお送りしました。',
      'form.noRefundNote': '手作業で制作される独立出版物の特性上、製本工程によるわずかな個体差やズレが生じる場合があり、これらを理由とした交換・返品はいたしかねます。号の追加などのご注文変更は入金確認段階まで可能で、梱包開始後の変更・キャンセルはお受けできません。',
      'form.consentNotice': '上記の内容を確認し、同意します。',
      'step.received': '注文受付',
      'step.paid': '入金確認',
      'step.packing': '梱包中',
      'step.shipped': '発送完了',
      'form.submitLabel': '入金完了 · 注文を送信',
      'form.submitLabelPay': 'お支払い完了 · 注文を送信',
      'form.sending': '送信中…',
      'form.submitNote': '入金確認後、ご注文順に梱包して発送します。',
      'form.submitNotePay': 'お支払い確認後、ご注文順に梱包して発送します。',
      'form.payBreakdown': '商品 {sub} + 梱包・送料 {ship}',
      'form.payBreakdownNone': '商品 {sub} + 梱包・送料 {ship}（配送方法未選択）',
      'form.payBreakdownSale': '商品 {gross} − まとめ買い割引 {discount} + 梱包・送料 {ship}',

      'lookup.title': '注文・お問い合わせ照会',
      'lookup.note': '会員登録なしで注文履歴とお問い合わせの回答を確認できます。お名前と確認情報が一致する場合のみ表示され、新しいものが上に並びます。',
      'lookup.name': 'お名前',
      'lookup.namePh': '注文者名または振込人名義',
      'lookup.tip': 'お名前 + 下の項目から1つ以上入力すれば照会できます',
      'lookup.code': '注文番号 / お問い合わせ番号',
      'lookup.phone': '電話番号',
      'lookup.email': 'メールアドレス',
      'lookup.date': '注文日 / 振込日',
      'lookup.hint': 'お名前とあわせて、上の項目から<strong>1つ以上</strong>ご入力ください。情報が一致する注文とお問い合わせのみ表示されます。',
      'lookup.button': '照会する',
      'lookup.loading': '照会中…',
      'lookup.initial': '照会結果がここに表示されます。',
      'lookup.empty': '一致する注文・お問い合わせが見つかりませんでした。お名前の表記と確認情報をもう一度ご確認ください。<br>それでも見つからない場合は <a href="mailto:editor.h.books@gmail.com">editor.h.books@gmail.com</a> までご連絡ください。',
      'lookup.noteDemo': 'プレビューモードです。Apps Script を接続するまでは、このブラウザに残した注文・お問い合わせのみ照会できます。',
      'lookup.noteFail': '注文・お問い合わせを読み込めませんでした。このブラウザに残っている記録のみ表示します。',
      'lookup.count': { one: '注文 {orders}件 · お問い合わせ {inquiries}件', other: '注文 {orders}件 · お問い合わせ {inquiries}件' },
      'lookup.orders': '注文履歴',
      'lookup.inquiries': 'お問い合わせと回答',
      'lookup.errName': 'お名前をご入力ください。',
      'lookup.errNeed': 'お名前のほか、注文番号・お問い合わせ番号・メールアドレス・電話番号・日付のうち1つ以上をご入力ください。',
      'lookup.answered': '回答済み',
      'lookup.waiting': '回答待ち',

      'meta.orderedAt': '注文日時',
      'meta.depositDate': '振込日',
      'meta.copies': '合計冊数',
      'meta.copiesValue': { one: '{n}冊', other: '{n}冊' },
      'meta.shipping': '配送方法',
      'meta.total': 'お支払い合計',
      'meta.depositStatus': '入金確認',
      'meta.tracking': '追跡番号',
      'meta.items': '注文商品',
      'meta.receivedAt': '受付日時',
      'meta.relatedOrder': '関連注文',
      'meta.dropoff': '届け先',
      'meta.answerLabel': '回答',
      'meta.answerWait': 'まだ回答が登録されていません。回答が付くとこの画面に表示されます。お急ぎの場合は <a href="mailto:editor.h.books@gmail.com">editor.h.books@gmail.com</a> へもお送りください。',
      'status.unconfirmed': '未確認',
      'status.received': '受付済み',

      'guide.title': 'ご案内',
      'guide.shipTitle': '配送方法と梱包・送料',
      'guide.payTitle': '入金と発送',
      'guide.saleTitle': '価格',
      'guide.postK': '普通郵便',
      'guide.postV': '<span class="money" data-krw="1200">₩1,200</span>',
      'guide.postD': '追跡なし · 1冊のみ · 紛失・破損時の補償なし',
      'guide.regK': '準書留',
      'guide.regV': '<span class="money" data-krw="2000">₩2,000</span>',
      'guide.regD': '追跡あり · 3冊まで',
      'guide.parcelK': '宅配便',
      'guide.parcelV': '<span class="money" data-krw="3500">₩3,500</span>',
      'guide.parcelD': '冊数制限なし · ご自宅へお届け',
      'guide.cuK': 'CUコンビニ受け取り',
      'guide.cuV': '<span class="money" data-krw="2000">₩2,000</span>',
      'guide.cuD': '冊数制限なし · CU店舗で受け取り',
      'guide.intlK': '海外郵便',
      'guide.intlV': 'メールにてご案内',
      'guide.intlD': '海外の梱包・送料・お支払い方法はメールでご案内',
      'guide.usK': '米国 K-Packet',
      'guide.usV': '<span class="money" data-krw="8090">₩8,090</span>〜',
      'guide.usD': '韓国郵便 · 重量制（1冊 130g + 100g）· 最大 14冊',
      'guide.shipHint': '配送国によって選べる方法が異なります。入れた冊数が上限を超えると、その方法は選べなくなります。',
      'guide.step1': '注文フォームを送信すると<strong>注文番号</strong>が発行されます。',
      'guide.step2': '<strong>ウリ銀行 1002-758-265291</strong>（口座名義 유해나 <span class="holder-role">· 『蔵, 場, 状.』デザイナー</span>）へ合計金額をお振り込みください。',
      'guide.step2Venmo': 'USD は <strong>Zelle · Venmo · PayPal</strong> でお送りいただくか、<strong>カード（Stripe）</strong>でお支払いください。',
      'guide.step2Alipay': '下の<strong>支付宝</strong> QR を読み取って合計金額をお送りください。',
      'guide.step3': '入金確認後、ご注文順に梱包して発送します。',
      'guide.step3Pay': 'お支払い確認後、ご注文順に梱包して発送します。',
      'guide.payHint': '振込人名義が注文者と異なる場合は、注文フォームの振込人名義欄にご記入ください。',
      'guide.saleK': '蔵, 場, 状.',
      'guide.saleV': '<span class="money" data-krw="9000">₩9,000</span>',
      'guide.saleD': '1冊',

      'footer.title': '蔵, 場, 状.',
      'footer.sub': 'Editor H ストア · EDITOR H STORE',
      'footer.contact': 'お問い合わせ',
      'footer.inquire': 'お問い合わせ',
      'footer.copy': '© {year} Editor H ストア。すべての画像と文章の著作権はデザイナーにあります。',
      'footer.instagram': 'Instagram @hannah.yoo.hy',
      'footer.terms': '利用規約',
      'footer.privacy': 'プライバシーポリシー',
      'footer.refund': '返品・返金ポリシー',
      'a11y.legal': '規約とポリシー',
      'footer.bizLabel': '事業者情報',
      'footer.bizNameK': '商号',
      'footer.bizName': 'Editor H（에디터 에이치）',
      'footer.bizCeoK': '代表者',
      'footer.bizCeo': 'パク・ジュンヨン（박준영）',
      'footer.bizRegK': '事業者登録番号',
      'footer.bizReg': '636-91-02386',
      'footer.bizHostK': 'ホスティング',
      'footer.bizHost': 'GitHub Pages',
      'footer.bizAddrK': '住所',
      'footer.bizAddr': 'ソウル特別市 冠岳区 新林路3キル 40（서울특별시 관악구 신림로3길 40）',
      'footer.bizEmailK': 'お問い合わせ',
      'footer.bizEmail': 'editor.h.books@gmail.com',
      'footer.bizPhoneK': '連絡先',
      'footer.bizReportK': '通信販売業の届出',
      'footer.bizReport': '電子商取引法第12条第1項に基づく届出免除対象',

      'reportModal.title': '通信販売業の届出免除について',
      'reportModal.lede': 'Editor H（에디터 에이치）は一人の独立出版社で、免税事業者です。前年のオンライン通信販売の取引回数が50回未満のため、通信販売業の届出免除対象に該当します。',
      'reportModal.lawsLabel': '関連法令',
      'reportModal.law1': '「電子商取引等における消費者保護に関する法律」第12条第1項ただし書',
      'reportModal.law2': '公正取引委員会告示第2022-4号（通信販売業の届出免除基準に関する告示）第2条第1項第1号',
      'reportModal.law2Note': '前年の通信販売の取引回数が50回未満',
      'reportModal.nextNote': '取引回数が50回以上になると、翌年から通信販売業の届出を行い、届出番号を表示します。',
      'reportModal.source': '国家法令情報センターで原文を見る',
      'reportModal.close': '閉じる',

      'bar.qty': { one: '全 {n}冊', other: '全 {n}冊' },
      'bar.cta': '注文フォームへ',

      'confirm.eyebrow': 'ORDER RECEIVED',
      'confirm.title': 'お支払い済みのご注文を受け付けました',
      'confirm.titlePay': 'お支払い済みのご注文を受け付けました',
      'confirm.ledeOk': 'ご入金内容で受け付けました。入金確認後にご注文順に発送します。',
      'confirm.ledeOkPay': 'お支払い内容で受け付けました。お支払い確認後にご注文順に発送します。',
      'confirm.ledeCheck': '以下のご注文内容をご確認ください。入金確認後に発送します。',
      'confirm.ledeCheckPay': '以下のご注文内容をご確認ください。お支払い確認後に発送します。',
      'confirm.orderNo': '注文番号',
      'confirm.total': 'お支払い合計',
      'confirm.bank': '振込先',
      'confirm.payMethod': 'お支払い方法',
      'confirm.sentLine': '送金者 {name} · 送金日 {date}',
      'confirm.qrHint': '支付宝アプリで QR を読み取ってお送りください。',
      'confirm.items': 'ご注文内容',
      'confirm.copyOrderNo': '注文番号をコピー',
      'confirm.copyAccount': '口座をコピー',
      'confirm.copyOrder': '注文内容をコピー',
      'confirm.newOrder': '新しい注文フォームへ',
      'confirm.lookup': '注文・お問い合わせ照会',
      'confirm.keep': '注文番号をスクリーンショットするかコピーしておくと、あとでより早く照会できます。（忘れてしまっても、お名前と電話番号／メールアドレスで照会できます！）',
      'confirm.help': '入金確認や配送についてご不明な点は <a href="mailto:editor.h.books@gmail.com">editor.h.books@gmail.com</a> またはサイトの<strong>お問い合わせ</strong>までお知らせください。',
      'confirm.noticeDemo': 'プレビューモードです。config.js に Apps Script のURLがまだないため、注文はシートに記録されていません。下の注文内容をコピーして editor.h.books@gmail.com へお送りください。',
      'confirm.noticeError': '自動受付を確認できませんでした。注文番号を保管し、下の注文内容をコピーして editor.h.books@gmail.com へお送りください。',
      'confirm.shipLine': '{method} · 梱包・送料 {fee} · {dropoff}',
      'confirm.breakdown': '商品 {sub} + 梱包・送料 {ship}',
      'confirm.breakdownSale': '商品 {gross} − まとめ買い割引 {discount} + 梱包・送料 {ship}',
      'confirm.depositorLine': '口座名義 유해나（デザイナー）· 振込人 {depositor} · 振込日 {date}',
      'confirm.itemLine': '{name} ×{qty}',

      'inquiry.title': 'お問い合わせ',
      'inquiry.lede': 'ご注文・入金・配送についてのご質問は、下の<strong>お問い合わせフォーム</strong>からお寄せください。回答は<strong>注文・お問い合わせ照会</strong>で確認できます。',
      'inquiry.emailLabel': 'メールアドレス',
      'inquiry.copyAddr': 'アドレスをコピー',
      'inquiry.formTitle': 'サイトからお問い合わせ',
      'inquiry.name': 'お名前',
      'inquiry.email': 'メールアドレス',
      'inquiry.emailPh': 'example@mail.com',
      'inquiry.emailHint': '回答の確認とお知らせに使います。空欄の場合は照会画面でのみ回答を確認できます。',
      'inquiry.notify': '返信が登録されたらメールで通知を受け取る',
      'inquiry.contact': 'メールアドレスまたは電話番号',
      'inquiry.contactPh': 'example@mail.com / 010-0000-0000',
      'inquiry.contactHint': 'ご連絡に使用します。メールアドレスをご記入いただくと、メールでも回答します。',
      'inquiry.orderNo': '関連注文番号',
      'inquiry.orderNoPh': '例：EH-00000000-0000（任意）',
      'inquiry.message': 'お問い合わせ内容',
      'inquiry.messagePh': 'ご不明な点をご記入ください。',
      'inquiry.submit': '送信する',
      'inquiry.sending': '送信中…',
      'inquiry.note': 'お問い合わせ番号が発行され、回答が登録されると<strong>注文・お問い合わせ照会</strong>で確認できます。',
      'inquiry.doneTitle': 'お問い合わせを受け付けました',
      'inquiry.keep': 'お問い合わせ番号をスクリーンショットするかコピーしておくと、あとでより早く確認できます。（忘れてしまっても、お名前とご連絡先で確認できます。）',
      'inquiry.doneOk': 'お問い合わせを受け付けました。回答が登録されると<strong>注文・お問い合わせ照会</strong>で確認できます。',
      'inquiry.doneError': '自動受付を確認できませんでした。お問い合わせ番号を保管し、しばらくしてから注文・お問い合わせ照会でご確認ください。',
      'inquiry.doneDemo': 'プレビューモードです。このブラウザにのみ保存され、Apps Script を接続するとシート（お問い合わせ履歴）に記録されます。',
      'inquiry.reset': '新しくお問い合わせする',
      'inquiry.close': '閉じる',
      'inquiry.ariaClose': 'お問い合わせ画面を閉じる',
      'inquiry.errName': 'お名前をご入力ください。',
      'inquiry.errEmail': 'メールアドレスを正しくご記入ください。',
      'inquiry.errEmailRequired': 'メール通知を受け取るにはメールアドレスをご記入ください。',
      'inquiry.errContact': '回答をお受け取りになるメールアドレスまたは電話番号をご記入ください。',
      'inquiry.errContactFormat': 'メールアドレスまたは携帯電話番号をご記入ください。',
      'inquiry.errMessage': 'お問い合わせ内容をご記入ください。',
      'inquiry.errCooldown': 'たった今お問い合わせを送信しました。連投防止のため30秒後にもう一度お試しください。',
      'inquiry.errDuplicate': '同じ内容のお問い合わせがすでに3回届いているため、今回は送信しませんでした。送信済みのお問い合わせは「注文・お問い合わせ照会」で確認できます。',
      'inquiry.errFlood': '短時間に多くのお問い合わせが届きました。しばらくしてから再度お試しください。',

      'errors.name': '注文者名をご入力ください。',
      'errors.phone': '電話番号をご入力ください。',
      'errors.phoneFormat': '正しい電話番号をご入力ください。（例：010-0000-0000）',
      'errors.email': 'メールアドレスをご確認ください。',
      'errors.emailNotify': 'メール通知を受け取るにはメールアドレスをご入力ください。',
      'errors.emailRequired': 'メールアドレスを入力してください。カード決済の確認に必要です。',
      'errors.itemFirst': 'マガジンを1冊以上入れてください。',
      'errors.shipPick': '配送方法をお選びください。',
      'errors.shipMatch': '冊数に合った配送方法をお選びください。',
      'errors.postcode': '郵便番号をご入力ください。',
      'errors.postcodeFormat': '郵便番号5桁をご確認ください。',
      'errors.address': '住所をご入力ください。',
      'errors.cu': '受け取り先のCU店舗名をご入力ください。',
      'errors.depositor': '振込人名義をご入力ください。（通帳に表示されるお名前）',
      'errors.depositDate': '振込日をお選びください。',
      'errors.agree': '上記口座へお振り込みのうえ、確認欄にチェックしてください。',
      'errors.postAgree': '普通郵便の紛失・破損についての注意をご確認のうえ、同意欄にチェックしてください。',
      'errors.consent': '上記の内容に同意してください。',
      'errors.usRecipient': '受取人のお名前をご記入ください。',
      'errors.usAddress': '番地・通り名をご記入ください。',
      'errors.usCity': '都市をご記入ください。',
      'errors.usState': '州をお選びください。',
      'errors.usZip': 'ZIP コードをご記入ください。',
      'errors.usZipFormat': 'ZIP コード 5 桁をご確認ください。',

      'card.preview': 'プレビュー',
      'card.cover': '表紙',
      'card.picked': { one: '{n}冊追加', other: '{n}冊追加' },
      'card.soon': '近日発売',
      'card.soonNote': '発売後、ご注文いただけます。',
      'card.ariaPrev': '前のプレビュー',
      'card.ariaNext': '次のプレビュー',
      'card.ariaDot': '{i}枚目のプレビュー',
      'card.ariaMinus': '{name}の数量を減らす',
      'card.ariaPlus': '{name}の数量を増やす',
      'card.group': '{name}のプレビュー',
      'card.alt': '{name} プレビュー {i}',
      'card.coverNote': '表紙準備中',

      'intl.eyebrow': 'INTERNATIONAL SHIPPING',
      'intl.title': '海外郵便（お問い合わせ後に手続き）',
      'intl.lede': '海外への配送はメールでお問い合わせください。ご希望の号と数量をあわせてお知らせいただければ、海外の梱包・送料とお支払い方法をご案内します。この場合は韓国内の振込用注文フォームは使用しません。',
      'intl.payLabel': '海外のお支払い',
      'intl.pay': 'Zelle · Venmo · PayPal · 支付宝 でのお支払いが可能です — メールでお届け先とご希望のお支払い方法をお知らせください。送料込みの金額をご案内します。',
      'intl.alipayAlias': 'Alipay',
      'intl.cartLabel': '入れたマガジン',
      'intl.cartEmpty': 'まだマガジンが入っていません。',
      'intl.copyEmail': 'メールアドレスをコピー',
      'intl.sendEmail': 'メールアプリで開く',
      'intl.note': 'メールアプリが開かない場合は editor.h.books@gmail.com へ直接お送りください。',
      'intl.blocked': '海外郵便はサイトの注文フォームではなくメールで承ります。下のご案内をご確認ください。',
      'intl.mailSubject': '海外郵便のお問い合わせ — 蔵, 場, 状.（{items}）',
      'intl.mailBody': 'こんにちは。\n海外郵便で 蔵, 場, 状. のマガジンを受け取りたいです。\n\n[入れたマガジン]\n{lines}\n{qty} · 商品金額 {subtotal}\n\n[配送情報]\nお名前：\n配送国・地域：\n住所（英語）：\n電話番号：\nメールアドレス：\n\n[お支払い]\nご希望のお支払い方法（Zelle · Venmo · PayPal · 支付宝 · カード）：\n\n送料込みの合計金額とお支払い方法をご案内ください。\nよろしくお願いいたします。',
      'intl.itemLine': '· {name} ×{qty}',

      'langNotice.aria': '言語のお知らせ',
      'langNotice.text': 'ブラウザの言語に合わせて日本語に切り替えました。',
      'langNotice.keep': '日本語のまま見る',

      /* 通貨の選択 · 海外のお支払い */
      'a11y.currency': '通貨の選択',
      'currency.note': '基準：KRW · 参考換算額 · 実際のお支払い時の最終金額をご案内します',

      /* 言語を切り替えたときに通貨・お支払い方法をそろえるか尋ねるポップアップ */
      'payPrompt.aria': '通貨とお支払い方法のご案内',
      'payPrompt.titleUsd': 'USD でのお支払いに切り替えますか？',
      'payPrompt.ledeUsd': '現在は別の通貨で金額を表示しています。表示通貨を米ドル（$）に、お支払い方法を Zelle · Venmo · PayPal · カード（Stripe）に切り替えますか？',
      'payPrompt.switchUsd': 'USD に切り替える',
      'payPrompt.titleRmb': 'RMB と 支付宝 に切り替えますか？',
      'payPrompt.ledeRmb': '現在は別の通貨で金額を表示しています。表示通貨を RMB（¥）に、お支払い方法を 支付宝 に切り替えますか？',
      'payPrompt.switchRmb': 'RMB · 支付宝 に切り替える',
      'payPrompt.keep': 'そのままにする',
      'payPrompt.mute': 'このポップアップを今後表示しない',
      'payPrompt.close': '閉じる',
      'pay.label': '海外のお支払い',
      'pay.venmoId': 'Venmo ID',
      'pay.venmoNote': 'Venmoでお送りいただく際は、金額とご注文者名をメモにご記入ください。海外配送はお届け先の住所もメールでお知らせください。',
      'pay.alipayQr': '支付宝 QR',
      'pay.alipayNote': '支付宝アプリでQRを読み取ってお送りください。お名前をメモに添えていただくと確認が早くなります。',
      'pay.qrPending': 'QR画像を準備中です',
      'pay.qrAlt': '支付宝送金QRコード',
      'pay.alipayName': '支付宝 (Alipay)',
      'pay.venmoAccount': 'Venmo アカウント',
      'pay.qrJump': 'QR を表示',
      'pay.qrScan': '支付宝アプリで読み取ってお送りください。',

      /* 配送国 · 住所地域の表示 */
      'ship.countryLabel': '配送国',
      'ship.countryKr': '韓国',
      'ship.countryKrSub': '韓国国内の住所のみ',
      'ship.countryUs': '米国',
      'ship.countryUsSub': '米国の住所のみ',
      'ship.countryOther': 'その他の国',
      'ship.countryOtherSub': '韓国・米国以外の海外',
      'ship.groupKr': '韓国国内配送',
      'ship.regionKr': '韓国国内の住所のみ',
      'ship.groupUs': '米国配送',
      'ship.regionUs': '米国の住所のみ',
      'ship.groupIntl': 'その他の海外',
      'ship.regionIntl': '韓国・米国以外の海外（メール問い合わせ）',
      'form.usZipLooking': 'ZIPから都市・州を検索中…',
      'form.usZipFilled': 'ZIPから都市・州を入力しました。',
      'form.usZipNotFound': 'このZIPは見つかりませんでした。都市と州を手動で選択してください。',

      /* USD のお支払い — Zelle · Venmo · PayPal QR + Stripe カード */
      'bank.titleUsd': 'USD でのお支払い',
      'bank.usdHint': 'QRをタップすると拡大できます。カード決済（Stripe）は注文フォーム 04「お支払い確認」からご利用ください。',
      'pay.usdGroupLabel': 'Zelle · Venmo · PayPal',
      'pay.usdGroupNote': 'QRを読み取ってお送りください。送金後、下の送金者名・送金日をご記入のうえ注文フォームを送信してください。',
      'pay.zelleLabel': 'Zelle QR',
      'pay.zelleName': 'HANNAH YOO',
      'pay.zelleNote': 'ZelleアプリでQRを読み取ってお送りください。',
      'pay.zelleQrAlt': 'Zelle送金QRコード',
      'pay.venmoHandle': '@hannah_yoo_hy',
      'pay.venmoQrAlt': 'Venmo送金QRコード',
      'pay.venmoQrNote': 'VenmoアプリでQRを読み取るか、上のIDにお送りください。',
      'pay.paypalQr': 'PayPal QR',
      'pay.paypalName': 'Hannah Yoo',
      'pay.paypalQrAlt': 'PayPal送金QRコード',
      'pay.paypalNote': 'PayPalアプリでQRを読み取ってお送りください。',
      'pay.zoom': 'タップして拡大',
      'pay.zoomClose': '閉じる',
      'pay.zoomZelleAria': 'ZelleのQRコードを拡大',
      'pay.zoomVenmoAria': 'VenmoのQRコードを拡大',
      'pay.zoomPaypalAria': 'PayPalのQRコードを拡大',
      'pay.stripeTitle': 'カード決済（Stripe）',
      'pay.stripeFee': 'カード払いはカード手数料 3% が加算されます。Zelle · Venmo · PayPal は手数料無料です。',
      'pay.opt1': '方法 ①',
      'pay.opt2': '方法 ②',
      'pay.or': 'または',
      'pay.stripeNote': 'Visa・Mastercard・Amex などのカードでそのまま決済できます。Stripe の安全な決済ページに移動します。',
      'pay.stripeButton': 'カードで支払う',
      'pay.stripeSending': 'Stripe 決済ページを開いています…',
      'pay.stripeSecure': 'カード情報は Stripe のみで処理され、このサイトには保存されません。',
      'pay.stripeError': 'Stripe 決済ページを開けませんでした。しばらくしてから再度お試しいただくか、Zelle · Venmo · PayPal でお送りください。',
      /* 포트원 V2 (KG이니시스) 국내 카드·간편결제 테스트 */
      'pay.portoneButton': 'クレジットカード · かんたん決済（テスト）',
      'pay.portoneNote': 'PG審査連携テスト中（実際の決済・出金はありません）',
      'pay.portoneSending': '決済画面を開いています…',
      'pay.portoneSuccess': 'テスト決済を確認しました。実際の引き落としはないテスト件です。正式なカード決済開始までは銀行振込でご注文ください。',
      'pay.portoneCancel': '決済が完了しませんでした。もう一度お試しいただくか、銀行振込でご注文ください。',
      'pay.portoneError': '決済を進められませんでした。しばらくしてから再度お試しいただくか、銀行振込でご注文ください。',
      'pay.portoneUnavailable': '決済モジュールを読み込めませんでした。しばらくしてから再度お試しいただくか、銀行振込でご注文ください。',
      'pay.portoneMore': 'ほか {n} 件',
      'form.payNoteUsd': '<strong>Zelle · Venmo · PayPal</strong> で送金後、注文フォームを送信してください。上記の<strong>カード決済（Stripe）</strong>もご利用いただけます。',
      'confirm.stripeTitle': 'カード決済が完了しました',
      'confirm.stripeCheckingTitle': '決済を確認中…',
      'confirm.stripeCheckingLede': 'カード決済を確認しています。少々お待ちください。',
      'confirm.stripeLede': 'カード決済を確認しました。ご注文順に梱包して発送します。',
      'confirm.stripePendingTitle': '決済の確認をお待ちしています',
      'confirm.stripePendingLede': 'まだ決済が確認できていません。しばらくしてから再度ご確認ください。続く場合はメールでお知らせください。',
      'confirm.stripeErrorTitle': '決済の確認を完了できませんでした',
      'confirm.stripeErrorLede': '決済は完了している可能性があります。しばらくしてから再確認するか、注文番号を控えてメールでお知らせください。',
      'confirm.stripeMethod': 'Stripe · カード決済',
      'confirm.stripePaidLine': 'お支払い完了 · {amount}',
      'confirm.stripeCheckingLine': 'Stripe で確認中…',
      'confirm.stripeRetry': '再確認',
      'stripe.cancelNotice': 'カード決済がキャンセルされました。もう一度注文を送信するか、下の注文フォームから再度カード決済をお試しください。',
      'guide.stripeGuide': 'カード決済は、注文フォームで USD を選ぶと Stripe でそのままご利用いただけます。'
    }
  };

  var SUPPORTED = ['ko', 'en', 'zh', 'ja'];
  var LANG_KEY = 'editorh-lang-v1';
  var LANG_META = {
    ko: { html: 'ko', locale: 'ko_KR', label: '한국어' },
    en: { html: 'en', locale: 'en_US', label: 'English' },
    zh: { html: 'zh-Hans', locale: 'zh_CN', label: '中文' },
    ja: { html: 'ja', locale: 'ja_JP', label: '日本語' }
  };
  var current = 'ko';
  var autoDetected = false;
  var listeners = [];
  var numberFormats = {};

  /* ---------- 통화 (KRW · USD · RMB) ----------
     화면에 보이는 금액은 모두 이 파일의 money() 를 거칩니다.
     환율은 config.js 의 CURRENCY_RATES — '1단위 외화 = 몇 원' 입니다. */
  var CURRENCIES = ['KRW', 'USD', 'RMB'];
  var CURRENCY_KEY = 'editorh-currency-v1';
  var RATE_FALLBACK = { KRW: 1, USD: 1450, RMB: 200 };
  var currency = 'KRW';
  var currencyListeners = [];

  function rates() {
    var conf = (window.STORE_CONFIG && window.STORE_CONFIG.CURRENCY_RATES) || {};
    var out = { KRW: 1 };
    ['USD', 'RMB'].forEach(function (code) {
      var v = Number(conf[code]);
      /* 예전 설정 이름(CNY)으로 적어 둔 config.js 도 그대로 읽힙니다. */
      if (!(isFinite(v) && v > 0) && code === 'RMB') v = Number(conf.CNY);
      out[code] = (isFinite(v) && v > 0) ? v : RATE_FALLBACK[code];
    });
    return out;
  }

  function normalizeCurrency(value) {
    if (!value) return null;
    var v = String(value).trim().toUpperCase();
    if (v === 'KR' || v === 'WON' || v === 'KRW') return 'KRW';
    if (v === 'US' || v === 'DOLLAR' || v === 'USD') return 'USD';
    /* ?currency=cny 는 예전 주소 호환용 — 조용히 RMB 로 받습니다. */
    if (v === 'CN' || v === 'RMB' || v === 'YUAN' || v === 'CNY') return 'RMB';
    return null;
  }

  /* 통화 정하기: 주소의 ?currency= → 저장된 선택 → KRW */
  function detectCurrency() {
    var fromUrl = null;
    try {
      fromUrl = normalizeCurrency(new URLSearchParams(window.location.search).get('currency'));
    } catch (e) { fromUrl = null; }
    if (fromUrl) return fromUrl;
    var stored = null;
    try { stored = normalizeCurrency(window.localStorage.getItem(CURRENCY_KEY)); } catch (e) { stored = null; }
    return stored || 'KRW';
  }

  /* 'ko' / 'ko-KR' / 'kr' / 'korean' 같은 표기를 ko·en·zh·ja 중 하나로 정리합니다. */
  function normalize(value) {
    if (!value) return null;
    var v = String(value).trim().toLowerCase();
    if (!v) return null;
    if (v.indexOf('ko') === 0 || v === 'kr' || v === 'korean') return 'ko';
    if (v.indexOf('en') === 0 || v === 'english') return 'en';
    if (v.indexOf('zh') === 0 || v === 'cn' || v === 'chinese' || v === '中文') return 'zh';
    if (v.indexOf('ja') === 0 || v === 'jp' || v === 'japanese' || v === '日本語') return 'ja';
    return null;
  }

  /* 브라우저(휴대폰) 언어 목록에서 지원하는 언어를 찾습니다. */
  function browserLang() {
    var list = [];
    try {
      if (navigator.languages && navigator.languages.length) {
        list = Array.prototype.slice.call(navigator.languages);
      }
      if (!list.length && navigator.language) list = [navigator.language];
    } catch (e) { list = []; }
    for (var i = 0; i < list.length; i++) {
      var code = normalize(list[i]);
      if (code) return code;
    }
    return null;
  }

  /* 언어 정하기: 주소의 ?lang= → 저장된 선택 → 브라우저 언어 → 한국어 */
  function detect() {
    var fromUrl = null;
    try {
      fromUrl = normalize(new URLSearchParams(window.location.search).get('lang'));
    } catch (e) { fromUrl = null; }
    if (fromUrl) return { lang: fromUrl, auto: false };

    var stored = null;
    try { stored = normalize(window.localStorage.getItem(LANG_KEY)); } catch (e) { stored = null; }
    if (stored) return { lang: stored, auto: false };

    var fromBrowser = browserLang();
    if (fromBrowser && fromBrowser !== 'ko') return { lang: fromBrowser, auto: true };

    return { lang: 'ko', auto: false };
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

  /* 금액 표시 — 통화가 KRW 면 기존 그대로, USD·RMB 면 참고 환산 금액을 보여 줍니다. */
  function money(n) {
    var value = Number(n) || 0;
    if (currency === 'USD') {
      if (!numberFormats.usd) {
        numberFormats.usd = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      }
      return '$' + numberFormats.usd.format(value / (rates().USD || RATE_FALLBACK.USD));
    }
    if (currency === 'RMB') {
      if (!numberFormats.rmb) numberFormats.rmb = new Intl.NumberFormat('en-US');
      return '¥' + numberFormats.rmb.format(Math.round(value / (rates().RMB || RATE_FALLBACK.RMB)));
    }
    var ko = current === 'ko';
    var key = ko ? 'ko' : 'intl';
    if (!numberFormats[key]) numberFormats[key] = new Intl.NumberFormat(ko ? 'ko-KR' : 'en-US');
    var shown = numberFormats[key].format(value);
    return ko ? shown + '원' : '₩' + shown;
  }

  /* [data-krw="6000"] 가 붙은 자리는 현재 통화로 다시 씁니다.
     [data-currency-note] 는 KRW 일 때 숨깁니다. */
  function applyCurrency() {
    each('[data-krw]', function (el) {
      var raw = parseFloat(el.getAttribute('data-krw'));
      el.textContent = money(isFinite(raw) ? raw : 0);
    });
    each('[data-currency-note]', function (el) { el.hidden = currency === 'KRW'; });
    each('button[data-currency]', function (btn) {
      var active = btn.getAttribute('data-currency') === currency;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    document.documentElement.setAttribute('data-currency-mode', currency.toLowerCase());
  }

  function each(selector, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), fn);
  }

  function apply() {
    var meta = LANG_META[current] || LANG_META.ko;
    document.documentElement.lang = meta.html;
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
    each('[data-i18n-alt]', function (el) {
      var key = el.getAttribute('data-i18n-alt');
      if (STRINGS[current][key] !== undefined || STRINGS.ko[key] !== undefined) el.setAttribute('alt', t(key));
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
    setMeta('property', 'og:locale', meta.locale);

    each('button[data-lang]', function (btn) {
      var active = btn.getAttribute('data-lang') === current;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    /* 사전을 다시 그리면 [data-krw] 자리가 원화 표기로 돌아오므로 통화를 다시 입힙니다. */
    applyCurrency();
  }

  function setMeta(attr, value, content) {
    var node = document.head.querySelector('meta[' + attr + '="' + value + '"]');
    if (node) node.setAttribute('content', content);
  }

  /* 주소에 쓰는 언어 표기 — 일본어는 jp 를 씁니다. (ja 로 들어온 예전 주소도 계속 받습니다) */
  function langParam(lang) { return lang === 'ja' ? 'jp' : lang; }

  function updateUrl() {
    try {
      var url = new URL(window.location.href);
      if (current === 'ko') url.searchParams.delete('lang');
      else url.searchParams.set('lang', langParam(current));
      window.history.replaceState(null, '', url.toString());
    } catch (e) { /* 주소를 바꿀 수 없는 환경은 건너뜁니다 */ }
  }

  /* ?lang=ja 로 들어온 예전 주소를 ?lang=jp 로 정리합니다. */
  function canonicalizeLangParam() {
    try {
      var url = new URL(window.location.href);
      var raw = String(url.searchParams.get('lang') || '').toLowerCase();
      if (raw === 'ja') {
        url.searchParams.set('lang', 'jp');
        window.history.replaceState(null, '', url.toString());
      }
    } catch (e) { /* 무시 */ }
  }

  /* ?currency=cny 로 들어온 예전 주소를 ?currency=rmb 로 정리합니다. */
  function canonicalizeCurrencyParam() {
    try {
      var url = new URL(window.location.href);
      var raw = String(url.searchParams.get('currency') || '').toLowerCase();
      if (raw && raw !== 'rmb' && normalizeCurrency(raw) === 'RMB') {
        url.searchParams.set('currency', 'rmb');
        window.history.replaceState(null, '', url.toString());
      }
    } catch (e) { /* 무시 */ }
  }

  /* 사용자가 직접 고른 언어만 저장합니다. (자동 감지만으로는 저장하지 않음) */
  function setLang(lang, options) {
    var next = normalize(lang) || 'ko';
    var opts = options || {};
    current = next;
    autoDetected = false;
    if (opts.persist !== false) {
      try { window.localStorage.setItem(LANG_KEY, current); } catch (e) { /* 무시 */ }
    }
    if (opts.updateUrl !== false) updateUrl();
    apply();
    listeners.forEach(function (fn) {
      try { fn(current); } catch (e) { /* 한 곳이 실패해도 나머지는 계속 */ }
    });
  }

  function onChange(fn) {
    if (typeof fn === 'function') listeners.push(fn);
  }

  /* ---------- 통화 바꾸기 ---------- */
  function setCurrency(next, options) {
    var code = normalizeCurrency(next);
    if (!code) return;
    currency = code;
    var opts = options || {};
    if (opts.persist !== false) {
      try { window.localStorage.setItem(CURRENCY_KEY, currency); } catch (e) { /* 무시 */ }
    }
    if (opts.updateUrl !== false) {
      try {
        var url = new URL(window.location.href);
        if (currency === 'KRW') url.searchParams.delete('currency');
        else url.searchParams.set('currency', currency.toLowerCase());
        window.history.replaceState(null, '', url.toString());
      } catch (e) { /* 주소를 바꿀 수 없는 환경은 건너뜁니다 */ }
    }
    applyCurrency();
    currencyListeners.forEach(function (fn) {
      try { fn(currency); } catch (e) { /* 한 곳이 실패해도 나머지는 계속 */ }
    });
  }

  function onCurrency(fn) {
    if (typeof fn === 'function') currencyListeners.push(fn);
  }

  /* ---------- 언어를 바꿀 때 통화·결제 수단 전환 안내 ----------
     영어로 바꿨는데 통화가 USD 가 아니거나, 중국어로 바꿨는데 통화가 RMB 가
     아닐 때 한 번 묻습니다. '다시 보지 않기' 를 체크하면 localStorage 에
     저장하고 그 뒤로는 묻지 않습니다. */
  var PAY_PROMPT_KEY = 'editorh-pay-prompt-off-v1';

  function payPromptEl() { return document.querySelector('[data-pay-prompt]'); }

  function payPromptMuted() {
    try { return window.localStorage.getItem(PAY_PROMPT_KEY) === '1'; } catch (e) { return false; }
  }

  function mutePayPrompt() {
    try { window.localStorage.setItem(PAY_PROMPT_KEY, '1'); } catch (e) { /* 무시 */ }
  }

  function unmutePayPrompt() {
    try { window.localStorage.removeItem(PAY_PROMPT_KEY); } catch (e) { /* 무시 */ }
  }

  /* 그 언어에서 권하는 통화 — 이미 그 통화면 null (묻지 않음) */
  function payPromptTarget(lang) {
    if (lang === 'en') return currency === 'USD' ? null : 'USD';
    if (lang === 'zh') return currency === 'RMB' ? null : 'RMB';
    return null;
  }

  function showPayPrompt(target) {
    var box = payPromptEl();
    if (!box) return;
    var usd = target === 'USD';

    /* 새로 고른 언어의 문구로 채웁니다 (setLang → apply 다음에 불리므로 t() 는 그 언어) */
    var title = box.querySelector('[data-pay-prompt-title]');
    if (title) {
      var tk = usd ? 'payPrompt.titleUsd' : 'payPrompt.titleRmb';
      title.setAttribute('data-i18n', tk);
      title.textContent = t(tk);
    }
    var lede = box.querySelector('[data-pay-prompt-lede]');
    if (lede) {
      var lk = usd ? 'payPrompt.ledeUsd' : 'payPrompt.ledeRmb';
      lede.setAttribute('data-i18n', lk);
      lede.textContent = t(lk);
    }
    var switchBtn = box.querySelector('[data-pay-prompt-switch]');
    if (switchBtn) {
      var sk = usd ? 'payPrompt.switchUsd' : 'payPrompt.switchRmb';
      switchBtn.setAttribute('data-i18n', sk);
      switchBtn.setAttribute('data-pay-prompt-target', target);
      switchBtn.textContent = t(sk);
    }
    var mute = box.querySelector('[data-pay-prompt-mute]');
    if (mute) mute.checked = false;

    if (typeof box.showModal === 'function') {
      if (!box.open) box.showModal();
    } else {
      box.setAttribute('open', '');
    }
    if (switchBtn) { try { switchBtn.focus({ preventScroll: true }); } catch (e) { /* 무시 */ } }
  }

  function hidePayPrompt() {
    var box = payPromptEl();
    if (!box) return;
    if (typeof box.close === 'function') { if (box.open) box.close(); }
    else box.removeAttribute('open');
  }

  /* 언어를 바꾼 직후 — 조건에 맞을 때만 묻습니다. */
  function maybeAskCurrency(lang) {
    if (payPromptMuted()) return;
    var target = payPromptTarget(lang);
    if (!target) return;
    showPayPrompt(target);
  }

  function bindPayPrompt() {
    var box = payPromptEl();
    if (!box) return;

    var mute = box.querySelector('[data-pay-prompt-mute]');
    if (mute) {
      mute.addEventListener('change', function () {
        /* 체크하는 순간 저장하고, 다시 풀면 저장을 지웁니다. */
        if (mute.checked) mutePayPrompt();
        else unmutePayPrompt();
      });
    }

    box.addEventListener('click', function (e) {
      if (!e.target.closest) return;

      /* 통화·결제 수단 바꾸기 */
      var switchBtn = e.target.closest('[data-pay-prompt-switch]');
      if (switchBtn) {
        e.preventDefault();
        var target = normalizeCurrency(switchBtn.getAttribute('data-pay-prompt-target'));
        hidePayPrompt();
        if (target) setCurrency(target);
        return;
      }

      /* 그대로 두기 · 닫기 버튼 */
      if (e.target.closest('[data-pay-prompt-keep]') || e.target.closest('[data-pay-prompt-close]')) {
        e.preventDefault();
        hidePayPrompt();
        return;
      }

      /* 바깥(배경)을 누르면 닫힙니다 */
      if (e.target === box) hidePayPrompt();
    });
  }

  /* ---------- 자동 언어 전환 안내 팝업 ----------
     브라우저 언어로 자동 전환된 경우에만 한 번 띄우고,
     버튼을 누르면 그 선택을 저장하고 닫습니다. */
  function noticeEl() { return document.querySelector('[data-lang-notice]'); }

  function showLangNotice() {
    var box = noticeEl();
    if (!box) return;
    /* 헤더 높이는 화면 폭에 따라 달라집니다(좁은 화면에서는 두 줄).
       실제 높이를 재서 그 아래에 띄웁니다. */
    var narrow = window.matchMedia && window.matchMedia('(max-width: 620px)').matches;
    var header = document.querySelector('.site-header');
    if (narrow) {
      box.style.top = '';                       /* 좁은 화면: CSS의 아래쪽 배치를 씁니다 */
    } else if (header) {
      var bottom = Math.round(header.getBoundingClientRect().bottom);
      if (bottom > 0) box.style.top = (bottom + 12) + 'px';
    }
    box.hidden = false;
    /* 다음 프레임에 붙여야 전환 애니메이션이 보입니다 */
    window.requestAnimationFrame(function () { box.classList.add('is-visible'); });
  }

  function hideLangNotice() {
    var box = noticeEl();
    if (!box) return;
    box.classList.remove('is-visible');
    box.hidden = true;
  }

  function isAuto() { return autoDetected; }

  function bindToggle() {
    document.addEventListener('click', function (e) {
      if (!e.target.closest) return;

      /* 팝업: 이 언어 그대로 보기 */
      if (e.target.closest('[data-lang-notice-keep]')) {
        e.preventDefault();
        setLang(current);
        hideLangNotice();
        return;
      }

      /* 팝업: 한국어로 다시 보기 */
      if (e.target.closest('[data-lang-notice-ko]')) {
        e.preventDefault();
        setLang('ko');
        hideLangNotice();
        return;
      }

      /* 헤더의 KRW / USD / RMB 버튼 */
      var curBtn = e.target.closest('button[data-currency]');
      if (curBtn) {
        e.preventDefault();
        var pickCur = normalizeCurrency(curBtn.getAttribute('data-currency'));
        if (pickCur && pickCur !== currency) setCurrency(pickCur);
        return;
      }

      /* 헤더의 KR / EN / 中文 / JP 버튼 */
      var btn = e.target.closest('button[data-lang]');
      if (!btn) return;
      e.preventDefault();
      var lang = normalize(btn.getAttribute('data-lang'));
      hideLangNotice();
      if (!lang || lang === current) return;
      setLang(lang);
      /* EN(통화가 USD 가 아닐 때) · 中文(통화가 RMB 가 아닐 때) 이면 묻습니다 */
      maybeAskCurrency(lang);
    });
  }

  /* 시작: 주소의 ?lang= → 저장된 선택 → 브라우저 언어 → 한국어 */
  var picked = detect();
  current = picked.lang;
  autoDetected = picked.auto;
  /* 시작: 주소의 ?currency= → 저장된 선택 → KRW */
  currency = detectCurrency();

  window.EditorHI18n = {
    t: t,
    money: money,
    apply: apply,
    lang: function () { return current; },
    setLang: setLang,
    onChange: onChange,
    autoDetected: isAuto,
    hideNotice: hideLangNotice,
    supported: SUPPORTED.slice(),
    currency: function () { return currency; },
    setCurrency: setCurrency,
    onCurrency: onCurrency,
    currencies: CURRENCIES.slice(),
    rates: rates
  };

  function boot() {
    canonicalizeLangParam();
    canonicalizeCurrencyParam();
    apply();
    bindToggle();
    bindPayPrompt();
    if (autoDetected) showLangNotice();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
