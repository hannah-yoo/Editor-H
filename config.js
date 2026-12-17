/* ==========================================================================
   에디터 H 스토어 — 사이트 설정
   여기 값만 고치면 사이트 전체에 반영됩니다.
   ========================================================================== */

window.STORE_CONFIG = {
  /* 주문 접수용 Google Apps Script 웹 앱 주소.
     README.md의 3단계를 따라 배포한 뒤 아래 따옴표 안에 붙여넣고 저장하세요.
     비어 있으면 주문서는 "미리보기 모드"로 동작합니다(시트에 기록되지 않음). */
  APPS_SCRIPT_URL: '',

  /* 무통장입금 계좌 — bank.name 은 언어별 이름(ko / en / zh / ja)을 씁니다 */
  BANK: {
    name: '우리은행',
    nameEn: 'Woori Bank',
    nameZh: '友利银行',
    nameJa: 'ウリ銀行',
    account: '1002-758-265291',
    holder: '유해나'
  },

  /* 문의처 */
  CONTACT: {
    instagram: '@hannah.yoo.hy',
    instagramUrl: 'https://instagram.com/hannah.yoo.hy',
    email: 'editor.h.books@gmail.com'
  }
};
