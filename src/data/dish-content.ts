import type { DetailSlug } from './menu';

export interface DishDetailData {
  slug: DetailSlug;
  name: string;
  subName: string;
  metaTitle: string;
  metaDescription: string;
  priceLabel: string;
  primaryPrice: number;
  servingLabel: string;
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  summary: string;
  ingredients: string[];
  tasteNotes: string[];
  recommendedFor: string[];
  whySpecial: string[];
  pairingNote: string;
  pairingLinks: { label: string; href: string }[];
  faqs: { question: string; answer: string }[];
}

export const dishDetails: Record<DetailSlug, DishDetailData> = {
  'seongbukdong-makgeolli': {
    slug: 'seongbukdong-makgeolli',
    name: '성북동막걸리 9도',
    subName: 'Seongbukdong House Makgeolli 9.0%',
    metaTitle: '성북동막걸리 9도 | 성북동양조장 1.8평 양조장 직접 양조',
    metaDescription:
      '서울 성북동 1.8평 양조장에서 아스파탐 없이 쌀·정수된 아리수·누룩·시간만으로 직접 빚은 9도 성북동막걸리. 한주전자 7,000원, 항아리 13,000원, 돈데크만 13,000원.',
    priceLabel: '한주전자(600ml) 7,000원 · 항아리(1200ml) 13,000원 · 돈데크만(1000ml) 13,000원',
    primaryPrice: 7000,
    servingLabel: '600ml / 1000ml / 1200ml · 도수 9도',
    image: '/images/menu/seongbukdong-makgeolli-9.jpg',
    imageAlt: '성북동양조장에서 직접 빚은 9도 성북동막걸리',
    secondaryImage: '/images/brewery/seongbukdong-brewery-fermentation-tanks.jpg',
    secondaryImageAlt: '성북동양조장 1.8평 양조장 내부 95L 스테인리스 발효조',
    summary:
      '소규모 주류제조면허를 받아 성북동양조장 안 1.8평 양조장에서 직접 빚는 9도 생막걸리입니다. 외부 유통 없이 성북동양조장에서만 드실 수 있습니다.',
    ingredients: ['국내산 쌀', '정수된 아리수', '누룩', '시간과 성북동의 공기', '아스파탐 무첨가'],
    tasteNotes: [
      '일반 6도 막걸리보다 도수가 높은 9도 특유의 묵직하고 진한 곡물 바디감',
      '인공 감미료(아스파탐) 없이 쌀 자체에서 올라오는 은은하고 깔끔한 단맛',
      '발효조에서 직접 관리해 뒤끝이 텁텁하지 않고 정갈한 마무리',
    ],
    recommendedFor: [
      '아스파탐 없는 깔끔한 생막걸리를 찾는 분',
      '성북동·한성대입구역에서만 맛볼 수 있는 로컬 양조장 막걸리를 경험하고 싶은 분',
      '김치찜·제육볶음·언양식 바싹 불고기 등 깊은 양념 한식과 어울리는 술을 찾는 분',
    ],
    whySpecial: [
      '성북동막걸리는 대학로 혜화도담 양조장에서 항아리로 빚던 시절에서 시작해, 예산 골목막걸리 박유덕님과 파주 운정양조장 송인식님의 도움을 받아 완성되었습니다.',
      '항아리 발효에서 겪었던 온도·품질 유지의 어려움을 해결하기 위해 성북동 매장에 1.8평 전용 양조장을 갖추고 95L 발효조에서 일정한 품질로 직접 양조합니다.',
      '한주전자(600ml), 도자기 항아리(1200ml), 유쾌한 돈데크만 주전자(1000ml) 중 인원과 분위기에 맞춰 골라 즐길 수 있습니다.',
    ],
    pairingNote:
      '9도의 묵직한 곡물감이 묵은지 김치찜의 깊은 산미, 제육볶음의 불맛, 언양식 바싹 불고기의 육향과 균형을 이룹니다.',
    pairingLinks: [
      { label: '성북동막걸리 전용 가이드 보기', href: '/makgeolli' },
      { label: '김치찜 상세 보기', href: '/menu/kimchi-jjim' },
      { label: '언양식 바싹 불고기 보기', href: '/menu/eonyang-bulgogi' },
    ],
    faqs: [
      {
        question: '성북동막걸리에 아스파탐이나 인공 감미료가 들어가나요?',
        answer: '아스파탐을 일절 사용하지 않습니다. 쌀, 정수된 아리수, 누룩, 시간으로만 빚습니다.',
      },
      {
        question: '성북동막걸리는 포장해서 가져갈 수 있나요?',
        answer:
          '주전자 또는 용기를 직접 가져오시면 100ml당 1,000원에 담아드립니다. 병입 막걸리는 현재 준비 중입니다.',
      },
      {
        question: '평일 점심에 무료로 맛볼 수 있나요?',
        answer: '네. 평일 점심시간에 식사 주문 후 요청하시면 9도 성북동막걸리 한 잔을 무료로 제공합니다.',
      },
    ],
  },

  'kimchi-jjim': {
    slug: 'kimchi-jjim',
    name: '김치찜',
    subName: 'Braised Aged Kimchi with Korean Pork',
    metaTitle: '성북동 김치찜 · 한성대입구역 김치찜 | 성북동양조장',
    metaDescription:
      '성북동·한성대입구역에서 묵은지와 국내산 통돼지전지로 푹 끓인 김치찜. 소(2인) 23,000원, 중(3인) 35,000원, 평일점심 1인 12,000원. 셀프바 밥·반찬 무제한.',
    priceLabel: '소(2인) 23,000원 · 중(3인) 35,000원 · 평일점심(1인) 12,000원',
    primaryPrice: 23000,
    servingLabel: '소(2인) / 중(3인) / 평일점심(1인)',
    image: '/images/menu/kimchi-jjim-small.jpg',
    imageAlt: '성북동양조장 묵은지 국내산 통전지 김치찜 소 2인',
    secondaryImage: '/images/menu/kimchi-jjim-medium.jpg',
    secondaryImageAlt: '성북동양조장 김치찜 중 3인',
    summary:
      '잘 익은 묵은지와 젓가락으로 부드럽게 찢어지는 국내산 통돼지전지, 택대리네 비법 양념을 함께 푹 쪄낸 성북동양조장의 대표 한식입니다.',
    ingredients: ['잘 익은 묵은지', '국내산 돼지전지(통고기)', '택대리네 비법 양념', '대파'],
    tasteNotes: [
      '묵은지의 깊고 시원한 감칠맛이 고기 속까지 배어드는 진한 국물',
      '국내산 돼지전지를 푹 익혀 퍽퍽하지 않고 결대로 부드럽게 풀리는 식감',
      '셀프바의 따뜻한 국내산 쌀밥, 두부한모(추가 4,000원)와 궁합이 뛰어남',
    ],
    recommendedFor: [
      '성북동·한성대입구역에서 제대로 된 김치찜 한 끼를 찾는 분',
      '점심에 혼자서도 든든하게 김치찜과 밥·반찬을 즐기고 싶은 직장인·학생',
      '묵은지 김치찜에 직접 빚은 9도 성북동막걸리를 곁들이고 싶은 분',
    ],
    whySpecial: [
      '혜화도담·종로도담·숭례도담 등 택대리네 여러 한식 매장에서 오랜 기간 다듬어 온 김치찜 레시피를 성북동양조장만의 9도 막걸리에 맞춰 선보입니다.',
      '1인 1메뉴 주문 시 셀프바에서 밥과 반찬을 눈치 보지 않고 무제한으로 드실 수 있으며, 평일 점심에는 1인용 김치찜(12,000원)도 주문 가능합니다.',
      '식은 음식은 요청하시면 다시 따뜻하게 데워 드려 천천히 막걸리를 곁들이며 식사하기 좋습니다.',
    ],
    pairingNote:
      '묵은지 김치찜의 칼칼하고 깊은 산미를 아스파탐 없는 9도 성북동막걸리의 묵직한 쌀 단맛이 부드럽게 감싸 줍니다. 두부한모(4,000원)를 추가하면 안주로도 손색없습니다.',
    pairingLinks: [
      { label: '성북동막걸리 9도 자세히 보기', href: '/makgeolli' },
      { label: '제육볶음 보기', href: '/menu/jeyuk-bokkeum' },
      { label: '전체 메뉴판 보기', href: '/menu' },
    ],
    faqs: [
      {
        question: '혼자 방문해도 김치찜을 먹을 수 있나요?',
        answer:
          '평일 점심시간에는 1인용 평일점심 김치찜(12,000원)을 주문하실 수 있으며, 셀프바 밥·반찬 무제한과 요청 시 성북동막걸리 1잔이 함께 제공됩니다.',
      },
      {
        question: '김치찜 소(2인)와 중(3인)의 차이는 무엇인가요?',
        answer: '인원수에 맞춘 고기와 묵은지 양의 차이입니다. 2인이 방문하시거나 다른 안주(부추전 등)를 함께 시키실 때는 소(23,000원), 3~4인 메인으로 드실 때는 중(35,000원)을 추천합니다.',
      },
      {
        question: '김치찜 포장도 가능한가요?',
        answer: '네, 메인 메뉴 포장이 가능합니다(밥만 제공). 드시다 남은 요리도 포장 가능하며 비닐은 무료, 전자렌지 용기는 1,000원입니다.',
      },
    ],
  },

  'jeyuk-bokkeum': {
    slug: 'jeyuk-bokkeum',
    name: '제육볶음',
    subName: 'Korean Spicy Stir-fried Pork (Original / Curry / Spicy Kimchi)',
    metaTitle: '성북동 제육볶음 · 카레제육 · 매운김치제육 | 성북동양조장',
    metaDescription:
      '성북동양조장 제육볶음 3종(제육볶음 24,000원, 카레제육 26,000원, 매운김치제육볶음 26,000원)과 평일점심 1인 제육볶음(11,000원). 셀프바 밥·반찬 무제한.',
    priceLabel: '제육(2인) 24,000원 · 카레/매운김치(2인) 26,000원 · 평일점심(1인) 11,000원',
    primaryPrice: 24000,
    servingLabel: '2인 / 평일점심(1인)',
    image: '/images/menu/jeyuk-bokkeum.jpg',
    imageAlt: '성북동양조장 불맛 제육볶음 2인',
    secondaryImage: '/images/menu/curry-jeyuk.jpg',
    secondaryImageAlt: '성북동양조장 카레제육 2인',
    summary:
      '기본 제육볶음부터 향긋한 카레제육(약간매움), 화끈한 매운김치제육볶음(매움)까지 입맛에 맞게 고를 수 있는 성북동양조장의 인기 한식 메뉴입니다.',
    ingredients: ['목전지(미국산)', '양배추·양파·청양고추', '비법 제육 양념', '카레(카레제육) / 묵은지(매운김치제육)'],
    tasteNotes: [
      '기본 제육볶음: 지나치게 달지 않고 짭조름하게 감기는 정통 밥반찬·안주 스타일',
      '카레제육(약간매움): 은은한 카레 향이 돼지고기 풍미를 끌어올리는 별미 메뉴',
      '매운김치제육볶음(매움): 아삭한 김치와 강한 매운맛으로 막걸리 안주에 제격',
    ],
    recommendedFor: [
      '한성대입구역·성북동에서 푸짐한 제육볶음 점심 식사를 찾는 분',
      '셀프바 밥·반찬과 함께 든든한 한 끼를 원하는 분',
      '매운 정도에 따라 기본·카레·매운김치 중 취향껏 고르고 싶은 분',
    ],
    whySpecial: [
      '같은 제육이라도 세 가지 결(기본·카레·매운김치)로 준비해 식사 목적과 술안주 목적 모두를 만족시킵니다.',
      '평일 점심에는 11,000원에 1인 제육볶음과 셀프바 밥·반찬 무제한, 요청 시 9도 막걸리 한 잔까지 경험할 수 있어 인근 직장인과 성북동 방문객에게 인기가 높습니다.',
    ],
    pairingNote:
      '기본 제육과 카레제육에는 9도 성북동막걸리 한주전자(600ml)를, 매운김치제육볶음에는 묵직한 항아리(1200ml)나 달콤한 이천쌀 식혜를 곁들이면 균형이 좋습니다.',
    pairingLinks: [
      { label: '성북동막걸리 9도 보기', href: '/makgeolli' },
      { label: '김치찜 보기', href: '/menu/kimchi-jjim' },
      { label: '전체 메뉴판 보기', href: '/menu' },
    ],
    faqs: [
      {
        question: '제육볶음 3종 중 가장 덜 매운 메뉴는 무엇인가요?',
        answer: '기본 제육볶음(24,000원)이 가장 무난하며, 카레제육(26,000원)은 약간 매운 편, 매운김치제육볶음(26,000원)이 가장 매콤합니다.',
      },
      {
        question: '평일 점심 1인 제육볶음은 주말에도 주문할 수 있나요?',
        answer: '평일점심 제육볶음(11,000원)은 평일 점심 전용 1인 메뉴입니다. 주말이나 저녁에는 2인 기준 제육볶음(24,000원)으로 주문하실 수 있습니다.',
      },
    ],
  },

  'eonyang-bulgogi': {
    slug: 'eonyang-bulgogi',
    name: '언양식 바싹 불고기',
    subName: 'Eonyang-style Crispy Beef Bulgogi (2 Servings)',
    metaTitle: '언양식 바싹 불고기 | 성북동맛집 성북동양조장 대표 메뉴',
    metaDescription:
      '얇게 저민 소고기를 불향 가득 바싹 구워낸 성북동양조장 대표 메뉴 언양식 바싹 불고기(2인 33,000원). 9도 성북동막걸리와 최고의 궁합.',
    priceLabel: '2인 33,000원',
    primaryPrice: 33000,
    servingLabel: '2인',
    image: '/images/menu/eonyang-crispy-bulgogi.jpg',
    imageAlt: '놋접시에 담긴 성북동양조장 언양식 바싹 불고기 2인',
    summary:
      '얇게 다진 소고기를 언양식으로 납작하게 구워 겉은 바싹하고 속은 육즙이 살아 있는 성북동양조장의 대표 요리입니다.',
    ingredients: ['소고기(미국산·호주산)', '간장 기반 특제 불고기 양념', '대파·마늘'],
    tasteNotes: [
      '국물 없이 바싹 구워내 씹을수록 고소한 불향과 진한 소고기 육향',
      '매운맛이 없어 아이 동반 가족, 외국인, 부모님 모시고 오는 자리에도 무난',
      '김치찜이나 낙지볶음 같은 매콤한 메뉴와 함께 시키면 완벽한 단짠·매콤 조합',
    ],
    recommendedFor: [
      '성북동 데이트나 가족 외식에서 호불호 없는 대표 메뉴를 찾는 분',
      '매운 음식과 곁들일 담백한 고기 요리가 필요한 테이블',
      '아스파탐 없는 9도 성북동막걸리의 곡물 향을 방해하지 않는 안주를 찾는 분',
    ],
    whySpecial: [
      '택대리네 브랜드 전반에서 사랑받는 시그니처 레시피로, 국물 있는 일반 서울식 불고기와 달리 젓가락으로 집어 막걸리와 곁들이기 좋은 바싹한 식감이 특징입니다.',
      '점심시간에도 주문 가능해 성북동 나들이 후 든든한 점심 한 상으로 즐기기에 좋습니다.',
    ],
    pairingNote:
      '양념이 과하게 자극적이지 않아 9도 성북동막걸리 본연의 쌀 단맛과 누룩 향을 가장 선명하게 느낄 수 있는 페어링입니다.',
    pairingLinks: [
      { label: '성북동막걸리 9도 페어링 보기', href: '/makgeolli' },
      { label: '낙지볶음 보기', href: '/menu/nakji-bokkeum' },
      { label: '전체 메뉴판 보기', href: '/menu' },
    ],
    faqs: [
      {
        question: '언양식 바싹 불고기는 맵나요?',
        answer: '전혀 맵지 않은 간장 베이스 소고기 불고기입니다. 매운 음식을 못 드시는 분이나 부모님·아이와 함께 오셔도 편하게 드실 수 있습니다.',
      },
      {
        question: '점심시간에도 주문할 수 있나요?',
        answer: '네. 성북동양조장은 점심시간(11:00–15:00)에도 언양식 바싹 불고기를 포함한 모든 요리 메뉴 주문이 가능합니다.',
      },
    ],
  },

  'nakji-bokkeum': {
    slug: 'nakji-bokkeum',
    name: '낙지볶음',
    subName: 'Spicy Stir-fried Octopus with Bean Sprouts',
    metaTitle: '성북동 낙지볶음 | 성북동양조장 불맛 매콤 안주·식사',
    metaDescription:
      '과일을 갈아 넣어 칼칼하고 부드러운 양념에 통통한 낙지와 불맛을 더한 성북동양조장 낙지볶음. 소(2인) 33,000원, 중(3인) 45,000원.',
    priceLabel: '소(2인) 33,000원 · 중(3인) 45,000원',
    primaryPrice: 33000,
    servingLabel: '소(2인) / 중(3인)',
    image: '/images/menu/nakji-bokkeum.jpg',
    imageAlt: '콩나물과 깻잎을 얹은 성북동양조장 낙지볶음',
    summary:
      '매콤한 고춧가루와 과일을 갈아 만든 칼칼하면서도 부드러운 양념에 통통한 낙지와 불맛을 입혀 낸 메뉴입니다.',
    ingredients: ['절단낙지(베트남산)', '과일·고춧가루 특제 양념', '아삭한 콩나물', '향긋한 깻잎'],
    tasteNotes: [
      '캡사이신 같은 날카로운 매운맛이 아니라 과일로 부드럽게 잡은 칼칼한 양념',
      '통통하게 씹히는 낙지와 아삭한 콩나물, 향긋한 깻잎의 조화',
      '셀프바의 따뜻한 밥에 슥슥 비벼 먹기 좋고 막걸리 안주로도 인기',
    ],
    recommendedFor: [
      '칼칼한 불맛 한식과 시원한 생막걸리 조합을 즐기는 분',
      '언양식 바싹 불고기나 부추전과 함께 매콤한 메뉴를 하나 더하고 싶은 모임',
    ],
    whySpecial: [
      '양념을 과일과 함께 갈아 숙성해 매콤하면서도 뒷맛이 부드럽고, 위에 듬뿍 올라간 콩나물과 깻잎이 식감과 향을 살려 줍니다.',
    ],
    pairingNote:
      '매콤한 낙지볶음 뒤에는 9도 성북동막걸리나 시원한 6도 개도막걸리, 또는 구수한 뚝배기황태계란탕(12,000원)을 함께 두면 궁합이 아주 좋습니다.',
    pairingLinks: [
      { label: '언양식 바싹 불고기 보기', href: '/menu/eonyang-bulgogi' },
      { label: '성북동막걸리 9도 보기', href: '/makgeolli' },
      { label: '전체 메뉴판 보기', href: '/menu' },
    ],
    faqs: [
      {
        question: '낙지볶음은 많이 매운가요?',
        answer: '칼칼하게 매콤한 편이지만 과일을 갈아 넣어 자극적이지 않고 부드럽게 넘어갑니다. 콩나물이나 밥, 뚝배기황태계란탕과 함께 드시면 더욱 편하게 즐길 수 있습니다.',
      },
    ],
  },

  'baek-golbaengi': {
    slug: 'baek-golbaengi',
    name: '백골뱅이',
    subName: 'White Sea Snail with Tangy Savory Dressing (No Chili Powder)',
    metaTitle: '성북동 백골뱅이 (고추가루X) | 성북동양조장 시그니처 막걸리 안주',
    metaDescription:
      '고춧가루 없이 새콤짭잘한 맑은 소스에 쫄깃한 백골뱅이와 부추·오이를 곁들인 성북동양조장 별미 안주(2인 33,000원). 막걸리와 최고의 페어링.',
    priceLabel: '2인 33,000원',
    primaryPrice: 33000,
    servingLabel: '2인 · 새콤짭잘소스 · 고춧가루 X',
    image: '/images/menu/baek-golbaengi.jpg',
    imageAlt: '고춧가루 없이 새콤짭잘한 소스에 무친 성북동양조장 백골뱅이',
    summary:
      '빨간 고춧가루 양념 대신 새콤짭잘한 맑은 소스에 쫄깃한 백골뱅이와 신선한 부추·오이를 버무린 성북동양조장의 인기 안주입니다.',
    ingredients: ['백골뱅이', '새콤짭잘 맑은 특제 소스(고춧가루 무첨가)', '부추', '오이·양파'],
    tasteNotes: [
      '고춧가루가 들어가지 않아 깔끔하고 산뜻한 새콤짭잘 감칠맛',
      '쫄깃한 백골뱅이 식감과 아삭한 부추·오이의 청량한 밸런스',
      '김치찜·제육볶음 등 묵직한 메뉴 사이에서 입안을 환기해 주는 역할',
    ],
    recommendedFor: [
      '빨간 양념 대신 담백하고 산뜻한 막걸리 안주를 찾는 분',
      '성북동 데이트·저녁 술자리에서 부담 없이 오래 즐길 안주를 고르는 분',
    ],
    whySpecial: [
      '기존 빨간 골뱅이무침과 전혀 다른 맑은 새콤짭잘 소스 덕분에 9도 성북동막걸리의 은은한 쌀 향과 부딪히지 않고 오히려 청량감을 높여 줍니다.',
    ],
    pairingNote:
      '9도 성북동막걸리 한주전자·항아리는 물론, 6도 김포막걸리·개도막걸리와도 깔끔하게 어우러집니다.',
    pairingLinks: [
      { label: '성북동막걸리 9도 보기', href: '/makgeolli' },
      { label: '김치찜 보기', href: '/menu/kimchi-jjim' },
      { label: '전체 메뉴판 보기', href: '/menu' },
    ],
    faqs: [
      {
        question: '백골뱅이는 맵지 않나요?',
        answer: '고춧가루가 전혀 들어가지 않은 새콤짭잘한 맑은 소스 메뉴입니다. 매운 음식을 드시지 못하는 분께 가장 추천하는 안주입니다.',
      },
    ],
  },
};
