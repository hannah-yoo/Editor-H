/* ==========================================================================
   에디터 H 스토어 — 사이트 설정
   여기 값만 고치면 사이트 전체에 반영됩니다.
   ========================================================================== */

window.STORE_CONFIG = {
  /* 주문 접수용 Google Apps Script 웹 앱 주소.
     README.md의 3단계를 따라 배포한 뒤 아래 따옴표 안에 붙여넣고 저장하세요.
     비어 있으면 주문서는 "미리보기 모드"로 동작합니다(시트에 기록되지 않음). */
  APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbzdY02hdLDtIGFxrf0ZapkKaMYg68wU0CXwIjp7rls0XyNTG2iJ8lwxyHKDbX37pkcS/exec',

  /* 무통장입금 계좌 — bank.name 은 언어별 이름(ko / en / zh / ja)을 씁니다 */
  BANK: {
    name: '우리은행',
    nameEn: 'Woori Bank',
    nameZh: '友利银行',
    nameJa: 'ウリ銀行',
    account: '1002-758-265291',
    holder: '유해나'
  },

  /* 화면 표시용 참고 환율 — 1 USD = 1,450원, 1 RMB = 200원.
     아래 숫자는 '1단위 외화 = 몇 원' 인지를 적는 곳입니다. (KRW 는 1 고정)
     실제 결제는 언제나 원화(KRW) 기준이고, 이 환율은 화면에 참고 금액을 보여 줄 때만 씁니다.
     미국 K-Packet 요금표의 달러 참고 금액도 같은 1,450원으로 환산합니다. */
  CURRENCY_RATES: {
    KRW: 1,
    USD: 1450,
    RMB: 200
  },

  /* 해외 결제 안내 — USD(Zelle · Venmo · PayPal QR + Stripe 카드), RMB(支付宝 QR)
     QR 이미지는 assets/pay/ 아래에 있고, 여기 경로를 바꾸면 사이트에 바로 반영됩니다.
     Stripe 공개(publishable) 키는 공개해도 안전한 값입니다. 비밀 키(STRIPE_SECRET_KEY)는
     Apps Script 스크립트 속성에만 두고, 이 저장소에는 절대 넣지 않습니다. */
  PAY: {
    VENMO: 'hannah.yoo.hy@gmail.com',
    VENMO_HANDLE: '@hannah_yoo_hy',
    ZELLE_NAME: 'HANNAH YOO',
    ZELLE_QR: 'assets/pay/zelle-qr.webp',
    VENMO_QR: 'assets/pay/venmo-qr.webp',
    PAYPAL_NAME: 'Hannah Yoo',
    PAYPAL_QR: 'assets/pay/paypal-qr.webp',
    ALIPAY_QR: 'assets/pay/alipay-qr.png',
    /* 支付宝 화면에 보이는 계정 이름 — QR 에 찍힌 이름과 같게 둡니다 */
    ALIPAY_NAME: 'Hannah Yoo'
  },

  /* Stripe 공개 키 — Stripe 대시보드 → 개발자 → API 키의 Publishable key.
     Checkout 세션은 Apps Script(createStripeCheckout)가 서버에서 만들고,
     사이트는 돌려받은 Checkout 주소로 이동합니다. */
  STRIPE_PUBLISHABLE_KEY: 'pk_live_51T9OwNR3NNvwf9nhoRsLsZ8r10NZ1vzIC0Qq7rGmapGVyi4QrYlASurhw3Ysj8yCPBugwRMaOXp28zxX40jHqbGw00E8WPpIf9',

  /* 포트원 V2 (KG이니시스) — 국내 신용카드·간편결제 테스트 채널.
     storeId·channelKey 는 공개 식별자이고, 비밀 키(API Secret)는 이 저장소에 넣지 않습니다.
     지금은 KG이니시스 테스트 채널(INIpayTest)이라 실제 결제·출금되지 않습니다.
     정식 결제 오픈 전에는 무통장입금 흐름을 그대로 씁니다. */
  PORTONE: {
    storeId: 'store-950d953e-ab37-4540-b619-126a482420a1',
    channelKey: 'channel-key-f2e063cf-058a-4c15-b44d-decd7aaec9df',
    testMode: true
  },

  /* 문의처 */
  CONTACT: {
    instagram: '@hannah.yoo.hy',
    instagramUrl: 'https://instagram.com/hannah.yoo.hy',
    email: 'editor.h.books@gmail.com'
  }
};
