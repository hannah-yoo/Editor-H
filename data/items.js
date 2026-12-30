/* ==========================================================================
   에디터 H 스토어 — 상품 목록 (data/items.js)

   상품을 고치거나 새로 넣을 때 이 파일만 보면 됩니다.

   ■ 새 상품 넣는 2단계
     1) `assets/items/<아이디>/` 폴더를 만들고 미리보기 이미지를 넣습니다.
        - 파일 이름은 01.jpg, 02.jpg … 처럼 순서대로 (3:4 세로 비율 권장)
     2) 아래 목록에 같은 모양의 항목을 하나 추가합니다. `id`는 폴더 이름과 같게.

   ■ 값 설명
     id            폴더 이름 (assets/items/<id>/)
     series        시리즈 이름 — 카드 위 작은 글씨
     title         권호/제목 — 카드 큰 제목 (없으면 series가 제목이 됩니다)
     description   카드에 보이는 한 줄 설명
     price         판매 가격 (원)
     originalPrice 정가 (원). price 보다 클 때만 취소선·할인율이 보입니다
     images        미리보기 이미지 경로 목록 (2초마다 자동으로 넘어갑니다)
     cover         이미지가 없을 때 보여 줄 글자 표지 (images가 비어 있을 때만 사용)
                   theme: 'paper'(모눈 종이) · 'white'(흰 바탕) · 'blue'(푸른 표지)
                   cover.big: true → 표지 제목을 크게 (신간 예고용)
     bundle        true → 여러 권 할인 대상 (지금은 할인 규칙이 비어 있어 적용 안 됨)
     comingSoon    true → 주문 불가. 카드에 '오픈 예정' 배지와 안내 문구가 붙고 수량 버튼이 나오지 않습니다
                   (문구는 i18n.js 의 card.soon · card.soonNote 에서 네 개 언어로 고칩니다)
     restockSoon   true → 주문 불가. 카드에 '입고 예정' 배지와 안내 문구가 붙고 수량 버튼이 나오지 않습니다
                   (문구는 i18n.js 의 card.restockSoon · card.restockSoonNote 에서 네 개 언어로 고칩니다)
     en            영문 페이지(?lang=en)에서 쓸 값. 비워 두면 위 한글 값이 그대로 쓰입니다.
                   en: { series, title, description, cover: { title, sub, note } }
     zh / ja       중국어(?lang=zh) · 일본어(?lang=ja) 페이지에서 쓸 값. 모양은 en 과 같고,
                   비워 둔 값은 위 한글 값이 그대로 쓰입니다.
   ========================================================================== */

window.STORE_ITEMS = [
  {
    id: 'jang-1',
    series: '장, 장, 장.',
    title: '제1권호',
    description: '실물 내지는 저작권 문제상 아직 볼 수 없어요.',
    price: 9000,
    originalPrice: 9000,
    bundle: true,
    restockSoon: true,
    images: [
      'assets/items/jang-1/01.webp',
      'assets/items/jang-1/02.webp',
      'assets/items/jang-1/03.webp',
      'assets/items/jang-1/04.webp',
      'assets/items/jang-1/05.webp',
      'assets/items/jang-1/06.webp'
    ],
    en: {
      series: 'Wardrobes, Yards, Records',
      title: 'Issue 01',
      description: 'Full interior pages are not shown here due to copyright.'
    },
    zh: {
      series: '藏, 场, 状.',
      title: '第1期',
      description: '因版权原因，暂不公开内页实拍。'
    },
    ja: {
      series: '蔵, 場, 状.',
      title: '第1号',
      description: '著作権の関係上、実物ページはまだ公開していません。'
    }
  },
  {
    id: 'jang-2',
    series: '장, 장, 장.',
    title: '제2권호',
    description: '실물 내지는 저작권 문제상 아직 볼 수 없어요.',
    price: 9000,
    originalPrice: 9000,
    bundle: true,
    restockSoon: true,
    images: [
      'assets/items/jang-2/01.webp',
      'assets/items/jang-2/02.webp',
      'assets/items/jang-2/03.webp',
      'assets/items/jang-2/04.webp',
      'assets/items/jang-2/05.webp',
      'assets/items/jang-2/06.webp'
    ],
    en: {
      series: 'Wardrobes, Yards, Records',
      title: 'Issue 02',
      description: 'Full interior pages are not shown here due to copyright.'
    },
    zh: {
      series: '藏, 场, 状.',
      title: '第2期',
      description: '因版权原因，暂不公开内页实拍。'
    },
    ja: {
      series: '蔵, 場, 状.',
      title: '第2号',
      description: '著作権の関係上、実物ページはまだ公開していません。'
    }
  },
  {
    id: 'jang-3',
    series: '장, 장, 장.',
    title: '제3권호',
    description: '실물 내지는 저작권 문제상 아직 볼 수 없어요.',
    price: 9000,
    originalPrice: 9000,
    bundle: true,
    restockSoon: true,
    images: [
      'assets/items/jang-3/01.webp',
      'assets/items/jang-3/02.webp',
      'assets/items/jang-3/03.webp',
      'assets/items/jang-3/04.webp',
      'assets/items/jang-3/05.webp',
      'assets/items/jang-3/06.webp'
    ],
    en: {
      series: 'Wardrobes, Yards, Records',
      title: 'Issue 03',
      description: 'Full interior pages are not shown here due to copyright.'
    },
    zh: {
      series: '藏, 场, 状.',
      title: '第3期',
      description: '因版权原因，暂不公开内页实拍。'
    },
    ja: {
      series: '蔵, 場, 状.',
      title: '第3号',
      description: '著作権の関係上、実物ページはまだ公開していません。'
    }
  },
  {
    id: 'jang-4',
    series: '장, 장, 장.',
    title: '제4권호',
    description: '2027년 1월 31일 발매 예정.',
    price: 9000,
    originalPrice: 9000,
    bundle: true,
    comingSoon: true,
    images: [
      'assets/items/jang-4/01.webp',
      'assets/items/jang-4/02.webp',
      'assets/items/jang-4/03.webp',
      'assets/items/jang-4/04.webp',
      'assets/items/jang-4/05.webp',
      'assets/items/jang-4/06.webp',
      'assets/items/jang-4/07.webp'
    ],
    cover: {
      theme: 'white',
      big: true,
      kicker: 'ISSUE 04',
      title: '홈마로 살아남기',
      sub: '',
      note: ''
    },
    en: {
      series: 'Wardrobes, Yards, Records',
      title: 'Issue 04',
      description: 'Releasing January 31, 2027.',
      cover: {
        kicker: 'ISSUE 04',
        title: '홈마로 살아남기',
        sub: '',
        note: ''
      }
    },
    zh: {
      series: '藏, 场, 状.',
      title: '第4期',
      description: '预定2027年1月31日发售。',
      cover: {
        kicker: 'ISSUE 04',
        title: '홈마로 살아남기',
        sub: '',
        note: ''
      }
    },
    ja: {
      series: '蔵, 場, 状.',
      title: '第4号',
      description: '2027年1月31日発売予定。',
      cover: {
        kicker: 'ISSUE 04',
        title: '홈마로 살아남기',
        sub: '',
        note: ''
      }
    }
  },
  {
    id: 'blue-things',
    series: '《내가 믿지 못한 푸른 것들》',
    title: '',
    description: '한동안 판매를 쉬고 있어요.',
    price: 5000,
    originalPrice: 6000,
    /* 지금은 사이트에 보이지 않게 해 둡니다.
       다시 판매하려면 아래 visible: false 를 지우거나 visible: true 로 바꾸세요.
       (이미지가 준비되면 assets/items/blue-things/ 에 넣고 images 를 채우면 됩니다.)
       images: ['assets/items/blue-things/01.webp']  */
    visible: false,
    images: [],
    cover: {
      theme: 'blue',
      kicker: 'EDITOR H',
      title: '내가 믿지 못한\n푸른 것들',
      sub: '',
      note: ''
    },
    en: {
      series: '《Blue Things I Couldn’t Believe》',
      title: '',
      description: 'Not on sale for a while.',
      cover: {
        title: 'Blue Things\nI Couldn’t Believe',
        note: ''
      }
    },
    zh: {
      series: '我无法相信的蓝色事物',
      title: '',
      description: '暂时停止销售。',
      cover: {
        title: '我无法相信的\n蓝色事物',
        note: ''
      }
    },
    ja: {
      series: '信じられなかった青いものたち',
      title: '',
      description: 'しばらく販売を休んでいます。',
      cover: {
        title: '信じられなかった\n青いものたち',
        note: ''
      }
    }
  }
];
