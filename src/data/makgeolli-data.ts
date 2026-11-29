export interface TastingProfileItem {
  label: string;
  enLabel: string;
  score: number; // 1~5
  note: string;
}

export interface VesselOption {
  id: string;
  name: string;
  volume: string;
  price: string;
  recommendedFor: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface PairingGuideItem {
  dishId: string;
  dishName: string;
  price: string;
  tag: string;
  reason: string;
  tip: string;
  href: string;
}

export const makgeolliData = {
  houseBrew: {
    name: '성북동막걸리 9도',
    enName: 'Seongbukdong House Makgeolli 9.0%',
    abv: '9.0%',
    brewerySize: '1.8평 (소규모 주류제조면허)',
    tanks: '95L 스테인리스 발효조 직접 관리',
    additiveFree: '아스파탐 무첨가',
    ingredients: [
      { name: '국내산 쌀', desc: '인공 감미료 대신 곡물 자체의 깊은 단맛과 바디감을 만듭니다.' },
      { name: '정수된 아리수', desc: '깨끗하게 정수한 물로 잡미 없는 정갈한 목넘김을 빚습니다.' },
      { name: '누룩', desc: '전통 발효의 은은한 향과 복합적인 산미를 이끌어냅니다.' },
      { name: '성북동의 공기와 시간', desc: '1.8평 양조장 안 발효조에서 서두르지 않고 일정한 온도로 숙성합니다.' },
    ],
    originStory: [
      '성북동막걸리는 대학로 혜화도담 양조장에서 시작했습니다. 예산 골목막걸리의 박유덕님과 파주 운정양조장 송인식님의 도움을 받아 탄생한 막걸리입니다.',
      '처음 혜화도담에서는 항아리를 사용해 막걸리를 빚다 보니 계절과 기온에 따라 품질을 일정하게 유지하는 데 많은 어려움이 있었습니다.',
      '더 좋은 공기와 공간을 찾아 이곳 성북동에 자리 잡았고, 매장 안에 세상에서 가장 작은 1.8평 양조장을 만들었습니다. 소규모 주류제조면허로 제조되어 외부 판매 없이 오직 성북동양조장에서만 드실 수 있습니다.',
    ],
    whySingleBrew:
      '여러 종류의 술을 얇게 늘리기보다, 단 하나의 9도 성북동막걸리가 매일 같은 깊이와 깔끔함을 유지하도록 1.8평 양조장의 모든 공력을 집중합니다. 대신 마시는 자리의 인원과 분위기에 맞춘 3가지 용기(한주전자·항아리·돈데크만)와 전국 엄선 6도 막걸리 큐레이션으로 선택의 즐거움을 더합니다.',
  },

  tastingProfile: [
    {
      label: '단맛',
      enLabel: 'Sweetness',
      score: 3,
      note: '아스파탐 없이 쌀에서 우러난 은은하고 깔끔한 곡물 단맛',
    },
    {
      label: '산미',
      enLabel: 'Acidity',
      score: 3,
      note: '한식 양념의 기름기와 감칠맛을 정리해 주는 균형 잡힌 산미',
    },
    {
      label: '바디감',
      enLabel: 'Body',
      score: 4,
      note: '일반 6도 막걸리보다 진하고 밀도 높은 9도 특유의 묵직함',
    },
    {
      label: '탄산감',
      enLabel: 'Sparkle',
      score: 2,
      note: '과한 탄산 대신 부드럽고 차분하게 넘어가는 생막걸리 질감',
    },
  ] satisfies TastingProfileItem[],

  vessels: [
    {
      id: 'kettle',
      name: '성북동막걸리 9도 한주전자',
      volume: '600ml',
      price: '7,000원',
      recommendedFor: '1~2인 식사 반주 · 첫 방문 시음',
      description:
        '성북동막걸리 9도를 가장 부담 없이 경험할 수 있는 기본 주전자 구성입니다. 김치찜이나 제육볶음에 가볍게 반주를 곁들이기 좋습니다.',
      image: '/images/menu/seongbukdong-makgeolli-9.jpg',
      imageAlt: '성북동막걸리 9도 한주전자 600ml',
    },
    {
      id: 'hangari',
      name: '성북동막걸리 9도 항아리',
      volume: '1200ml',
      price: '13,000원',
      recommendedFor: '2~4인 테이블 · 넉넉하게 나눠 마실 때',
      description:
        '백자 항아리에 나무 국자와 사발을 함께 내어드리는 1200ml 구성입니다. 국자로 천천히 저어 떠 마실수록 9도 막걸리의 깊은 질감이 살아납니다.',
      image: '/images/menu/seongbukdong-makgeolli-hangari.jpg',
      imageAlt: '성북동막걸리 9도 항아리 1200ml와 나무 국자',
    },
    {
      id: 'dondekman',
      name: '성북동막걸리 9도 돈데크만',
      volume: '1000ml',
      price: '13,000원',
      recommendedFor: '성북동 데이트 · 즐거운 모임 자리',
      description:
        '선글라스를 쓴 개성 있는 돈데크만 주전자에 담아드리는 1000ml 구성입니다. 사진으로 남기기 좋고 대화의 물꼬를 자연스럽게 열어 줍니다.',
      image: '/images/menu/seongbukdong-makgeolli-dondekman.jpg',
      imageAlt: '성북동막걸리 9도 돈데크만 주전자 1000ml',
    },
  ] satisfies VesselOption[],

  curatedRegional: [
    {
      name: '김포막걸리 750ml 6도',
      price: '6,000원',
      origin: '경기도 김포',
      feature: '김포금쌀 100%, 아스파탐 무첨가 선호 생막걸리. 9도보다 가볍고 산뜻하게 즐기고 싶을 때 추천합니다.',
      image: '/images/menu/gimpo-makgeolli.jpg',
      imageAlt: '김포막걸리 750ml 6도',
    },
    {
      name: '골목막걸리 750ml 6도',
      price: '6,000원',
      origin: '충남 예산',
      feature: '성북동막걸리 탄생을 함께한 예산 박유덕님의 오리지널 생막걸리. 깔끔하고 부드러운 밸런스가 특징입니다.',
      image: '/images/menu/golmok-makgeolli.jpg',
      imageAlt: '예산 골목막걸리 750ml 6도',
    },
    {
      name: '개도막걸리 750ml 6도',
      price: '6,000원',
      origin: '전남 여수 개도',
      feature: '시원하고 개운한 목넘김이 매력적인 지역 막걸리. 백골뱅이나 낙지볶음 같은 해물 요리와 잘 맞습니다.',
      image: '/images/menu/horangi-makgeolli.jpg',
      imageAlt: '성북동양조장 전국 엄선 막걸리',
    },
    {
      name: '이달의 막걸리',
      price: '종류 가격 문의',
      origin: '전국 양조장 엄선',
      feature: '전통 명인 막걸리 등 시기에 맞춰 엄선한 특별 막걸리를 소개합니다. 방문 시 매장 직원에게 문의해 주세요.',
      image: '/images/menu/songmyeongseop-makgeolli.jpg',
      imageAlt: '이달의 막걸리 예시 송명섭 생막걸리',
    },
  ],

  pairingGuide: [
    {
      dishId: 'kimchi-jjim',
      dishName: '김치찜 소(2인) / 중(3인)',
      price: '23,000원 / 35,000원',
      tag: '성북동양조장 베스트 조합',
      reason:
        '잘 익은 묵은지의 깊은 산미와 국내산 통돼지전지의 고소한 육즙을, 9도 성북동막걸리의 묵직하고 깔끔한 곡물 단맛이 부드럽게 받아줍니다.',
      tip: '두부한모(4,000원)를 추가하면 김치찜 국물과 막걸리 조합이 한층 풍성해집니다.',
      href: '/menu/kimchi-jjim',
    },
    {
      dishId: 'eonyang-bulgogi',
      dishName: '언양식 바싹 불고기 (2인)',
      price: '33,000원',
      tag: '아스파탐 없는 쌀향 강조',
      reason:
        '자극적인 매운맛 없이 바싹 구워낸 소고기 불향 덕분에 9도 성북동막걸리 본연의 쌀 단맛과 누룩 향이 가장 또렷하게 느껴집니다.',
      tip: '첫 잔은 안주 없이 한 모금 마신 뒤 언양식 불고기 한 점과 함께 드셔보세요.',
      href: '/menu/eonyang-bulgogi',
    },
    {
      dishId: 'jeyuk-bokkeum',
      dishName: '제육볶음 · 카레제육 · 매운김치제육',
      price: '24,000원 ~ 26,000원',
      tag: '든든한 식사 + 반주',
      reason:
        '매콤달콤한 불맛 제육의 여운을 차가운 9도 생막걸리가 말끔하게 정리해 줍니다. 평일 점심에는 1인 제육(11,000원)에 무료 막걸리 1잔을 곁들일 수 있습니다.',
      tip: '매운김치제육을 고르셨다면 항아리(1200ml)로 넉넉하게 곁들이는 것을 추천합니다.',
      href: '/menu/jeyuk-bokkeum',
    },
    {
      dishId: 'baek-golbaengi',
      dishName: '백골뱅이 (고춧가루 X) & 부추전',
      price: '33,000원 / 16,000원',
      tag: '저녁 술자리 페어링',
      reason:
        '고춧가루 없는 새콤짭잘한 백골뱅이와 바삭한 부추전은 9도 성북동막걸리는 물론 6도 김포·골목·개도막걸리와도 두루 잘 어울립니다.',
      tip: '2인 데이트라면 백골뱅이 또는 부추전 + 돈데크만(1000ml) 조합이 인기가 많습니다.',
      href: '/menu/baek-golbaengi',
    },
  ] satisfies PairingGuideItem[],

  faqs: [
    {
      question: '성북동막걸리는 어디서 살 수 있나요? 마트나 온라인에서도 판매하나요?',
      answer:
        '성북동막걸리는 소규모 주류제조면허로 1.8평 양조장에서 직접 제조하므로 마트나 온라인에서는 판매하지 않으며, 성북동양조장 매장에서만 드실 수 있습니다.',
    },
    {
      question: '성북동막걸리를 포장해서 집으로 가져갈 수 있나요?',
      answer:
        '주전자나 깨끗한 개인 용기를 직접 가져오시면 100ml당 1,000원에 성북동막걸리를 담아드립니다. 병입 막걸리는 현재 준비 중입니다. 시판 막걸리(김포·골목·개도 등)는 포장 시 병당 1,000원 할인됩니다.',
    },
    {
      question: '도수가 9도면 많이 독한가요?',
      answer:
        '일반 시판 막걸리(6도)보다 도수가 조금 높고 바디감이 진하지만, 아스파탐을 넣지 않고 쌀과 누룩으로 천천히 빚어 목넘김이 부드럽고 뒤끝이 깔끔합니다. 처음이시라면 한주전자(600ml)나 평일 점심 무료 1잔(요청 시)으로 먼저 맛보시는 것을 추천합니다.',
    },
    {
      question: '돈데크만 1000ml는 어떤 메뉴인가요?',
      answer:
        '성북동막걸리 9도 1000ml를 매장 특유의 돈데크만 주전자에 담아 내어드리는 메뉴입니다. 술의 맛은 한주전자·항아리와 동일한 9도 하우스 막걸리입니다.',
    },
    {
      question: '김치찜과 막걸리를 점심시간에도 함께 먹을 수 있나요?',
      answer:
        '네, 점심시간(11:00–15:00)에도 성북동막걸리와 김치찜·제육볶음·언양식 바싹 불고기 등 모든 요리 메뉴를 주문할 수 있습니다. 평일 점심에는 요청 시 성북동막걸리 한 잔을 무료로 제공합니다.',
    },
  ],
} as const;
