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

  /* 해외 결제 안내 — Venmo 아이디(이메일)와 支付宝 QR 이미지 경로.
     QR 은 assets/pay/alipay-qr.png 에 이미지를 넣으면 자동으로 나타납니다. */
  PAY: {
    VENMO: 'hannah.yoo.hy@gmail.com',
    ALIPAY_QR: 'assets/pay/alipay-qr.png',
    /* 支付宝 화면에 보이는 계정 이름 — QR 에 찍힌 이름과 같게 둡니다 */
    ALIPAY_NAME: 'Hannah Yoo'
  },

  /* 문의처 */
  CONTACT: {
    instagram: '@hannah.yoo.hy',
    instagramUrl: 'https://instagram.com/hannah.yoo.hy',
    email: 'editor.h.books@gmail.com'
  }
};
