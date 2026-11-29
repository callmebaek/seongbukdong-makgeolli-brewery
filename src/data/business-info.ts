export const businessInfo = {
  name: {
    ko: '성북동양조장',
    fullKo: '택대리네 성북동양조장',
    en: 'Seongbukdong Makgeolli Brewery',
  },
  type: 'Korean Restaurant & Craft Makgeolli Brewery',
  cuisine: 'Korean',
  shortDescription: {
    ko: '서울 성북동 1.8평 양조장에서 직접 빚은 아스파탐 무첨가 9도 성북동막걸리와 김치찜·제육볶음·언양식 바싹 불고기를 즐길 수 있는 한식당 겸 막걸리 양조장.',
    en: 'A 1.8-pyeong craft makgeolli brewery and Korean restaurant in Seongbuk-dong, Seoul, serving house-brewed 9% additive-free makgeolli alongside kimchi-jjim, jeyuk-bokkeum, and Eonyang-style crispy bulgogi.',
  },
  description: {
    ko: '서울 성북구 성북로 64(성북동), 한성대입구역 5번 출구 도보 11분 거리의 성북동양조장. 세상에서 가장 작은 1.8평 양조장에서 쌀·정수된 아리수·누룩·시간만으로 빚은 9도 성북동막걸리와 김치찜, 제육볶음, 언양식 바싹 불고기, 낙지볶음, 백골뱅이, 부추전을 제공합니다. 1인 1메뉴 주문 시 셀프바 밥·반찬 무제한, 평일 점심 요청 시 성북동막걸리 1잔 제공. 매일 11:00–22:00, 브레이크타임 15:00–17:00, 라스트오더 21:00.',
    en: 'Seongbukdong Makgeolli Brewery is a craft makgeolli brewery and Korean restaurant at 64 Seongbuk-ro, Seongbuk-gu, Seoul (11-minute walk from Hansung Univ. Station Exit 5). Enjoy house-brewed 9% Seongbukdong Makgeolli without aspartame, kimchi-jjim, jeyuk-bokkeum, Eonyang crispy bulgogi, spicy octopus, and buchujeon. Open daily 11:00–22:00 (break 15:00–17:00, last order 21:00).',
  },

  specialties: [
    '성북동막걸리 9도',
    '김치찜',
    '제육볶음',
    '언양식 바싹 불고기',
    '낙지볶음',
    '백골뱅이',
    '부추전',
  ],

  signatureMenus: [
    { id: 'seongbukdong-makgeolli', price: 7000 },
    { id: 'kimchi-jjim', price: 23000 },
    { id: 'jeyuk-bokkeum', price: 24000 },
    { id: 'eonyang-bulgogi', price: 33000 },
    { id: 'nakji-bokkeum', price: 33000 },
    { id: 'baek-golbaengi', price: 33000 },
  ],

  // 로고는 추후 확정 시 교체 예정
  logo: '',
  mainImage: '/images/hero/seongbukdong-makgeolli-brewery-exterior.jpg',
  ogImage: '/images/og/seongbukdong-brewery-og.jpg',
  restaurantImages: [
    '/images/hero/seongbukdong-makgeolli-brewery-exterior.jpg',
    '/images/brewery/seongbukdong-makgeolli-bottles-lineup.jpg',
    '/images/menu/kimchi-jjim-small.jpg',
    '/images/menu/eonyang-crispy-bulgogi.jpg',
    '/images/menu/jeyuk-bokkeum.jpg',
    '/images/space/seongbukdong-brewery-interior-wide.jpg',
  ],

  address: {
    street: '서울 성북구 성북로 64 1층',
    lotAddress: '서울 성북구 성북동 161-4',
    streetEn: '1F, 64 Seongbuk-ro, Seongbuk-gu, Seoul',
    neighborhood: '성북동',
    neighborhoodEn: 'Seongbuk-dong',
    city: '서울',
    cityEn: 'Seoul',
    region: '서울특별시',
    postalCode: '02835',
    country: 'KR',
  },

  geo: {
    latitude: 37.593248,
    longitude: 127.001925,
  },

  nearestStation: {
    nameKo: '한성대입구역',
    nameEn: 'Hansung Univ. Station',
    lineKo: '4호선',
    lineEn: 'Line 4',
    exitKo: '5번 출구',
    exitEn: 'Exit 5',
    walkingMinutes: 11,
    distanceMeters: 635,
    busInfoKo: '한성대입구역 6번 출구 앞 정류장에서 성북02·성북03 마을버스 탑승 후 성북동 방면 이동 가능',
  },

  contact: {
    phone: '+82-2-742-1008',
    phoneDisplay: '02-742-1008',
    safetyPhone: '0507-1468-1008',
    safetyPhoneTel: '+82-507-1468-1008',
    email: '',
  },

  hours: {
    daily: {
      open: '11:00',
      close: '22:00',
      breakStart: '15:00',
      breakEnd: '17:00',
      lastOrder: '21:00',
    },
    closedDaysKo: '연중무휴 (명절 연휴 등 변동 시 네이버 플레이스·전화 확인)',
  },

  links: {
    naverPlace: 'https://naver.me/G1px10ZE',
    googleBusinessProfile: 'https://maps.app.goo.gl/m8SQpR24HLimfSMK7',
    googleMaps: 'https://maps.app.goo.gl/m8SQpR24HLimfSMK7',
    kakaoMap: 'https://place.map.kakao.com/27900155',
    // 추후 확장 슬롯 (확정 시 URL 입력하면 sameAs 및 예약 CTA 자동 연동)
    reservationUrl: '',
    instagram: '',
    youtube: '',
    facebook: '',
  },

  parking: {
    availableOnSite: false,
    noteKo:
      '매장 전용 주차장은 없습니다. 대중교통(4호선 한성대입구역) 또는 인근 유료 공영주차장(성북동길 공영주차장 등)을 이용해 주세요.',
    nearbyLots: [
      {
        name: '성북동길 공영주차장',
        address: '서울 성북구 성북동 237-3',
        note: '성북로 인근 공영주차장 (요금 및 운영시간은 주차장 사정에 따름)',
      },
      {
        name: '삼선동 공영주차장',
        address: '서울 성북구 삼선교로4길 71',
        note: '한성대입구역 방면 공영주차장',
      },
    ],
  },

  reservations: {
    acceptsReservations: true,
    walkInFriendly: true,
    methodsKo: ['전화 문의 (02-742-1008)', '현장 방문'],
    noteKo: '일반 방문은 별도 예약 없이 바로 이용 가능하며, 단체 방문이나 좌석 문의는 매장 전화(02-742-1008)로 연락해 주세요.',
  },

  policies: {
    selfBar: '1인 1메뉴 주문 후 셀프바 밥·반찬 무제한 이용',
    weekdayLunchMakgeolli: '평일 점심 성북동막걸리 9도 한 잔 무료 제공 (요청 시)',
    lunchMainOrder: '점심시간에도 모든 요리 메뉴 주문 가능',
    reheatService: '식은 음식은 요청하시면 다시 데워 드립니다',
    dogWater: '강아지 물 무료 제공',
    wifi: false,
    wifiNote: '와이파이가 없습니다. 함께 온 분들과 대화에 집중해 보세요.',
    makgeolliTakeout: '주전자 또는 용기를 가져오시면 성북동막걸리 100ml당 1,000원에 담아드립니다. (병입 막걸리는 준비중)',
    foodTakeout: '메인 메뉴 포장 가능(밥만 제공) / 남은 요리 포장 가능(밥·반찬 불가, 전자렌지 용기 1,000원 · 비닐 무료)',
    bottleDiscount: '시판 막걸리 포장 시 병당 1,000원 할인',
  },

  priceRange: '₩₩',

  // 원산지 표시 (매장 공식 안내 기준)
  origins: [
    { item: '쌀', origin: '국내산' },
    { item: '잡곡', origin: '국내산' },
    { item: '김치찜 (돼지전지)', origin: '국내산' },
    { item: '언양식 바싹 불고기 (소고기)', origin: '미국산, 호주산' },
    { item: '제육볶음 (목전지)', origin: '미국산' },
    { item: '낙지볶음 (절단낙지)', origin: '베트남산' },
    { item: '뚝배기황태계란탕 (황태채)', origin: '러시아산' },
    { item: '김치', origin: '중국산' },
    { item: '고춧가루', origin: '중국산' },
    { item: '두부 (대두)', origin: '외국산' },
  ],

  // 택대리네 자매 매장 (매장 공식 스토리보드 기준)
  sisterStores: [
    { name: '성북동양조장', area: '성북동 · 한성대입구역', dishes: '김치찜 · 성북동막걸리 · 제육볶음' },
    { name: '혜화도담', area: '혜화역 · 대학로', dishes: '김치찜 · 갈비찜 · 대파전' },
    { name: '인사도담', area: '인사동 · 안국역', dishes: '낙지볶음 · 언양불고기 · 비빔밥' },
    { name: '인사동 마늘보쌈', area: '인사동 · 안국역', dishes: '마늘보쌈 · 부추전 · 막걸리' },
    { name: '종로도담', area: '종각역 · 광화문', dishes: '보쌈 · 김치찜 · 부추전 · 우리술 막걸리' },
    { name: '숭례도담', area: '시청역 · 덕수궁', dishes: '보쌈 · 김치찜 · 대파전 · 우리술 막걸리' },
    { name: '삼봉도담', area: '종각역 · 광화문', dishes: '뚱땡이수육 · 사골닭칼국수' },
    { name: '종로 반상회', area: '보신각 · 종각역', dishes: '보쌈 · 김치찜 · 제육볶음' },
    { name: '달막달막', area: '인사동 · 안국역', dishes: '막걸리 · 우리술 · 감자전' },
    { name: '운종가', area: '종각역 · 광화문', dishes: '한정식 코스요리' },
  ],

  // 성북동 주변 산책 명소 (실제 촬영 사진 5곳 기반)
  nearbySpots: [
    {
      id: 'seongbuk-history-culture-park',
      name: '성북역사문화공원',
      category: '공원 · 성곽길',
      image: '/images/neighborhood/seongbuk-history-culture-park.jpg',
      description: '한양도성 성곽과 성북동의 옛 이야기를 함께 둘러볼 수 있는 도심 속 공원입니다. 가볍게 걸은 뒤 성북로를 따라 양조장으로 내려오기 좋습니다.',
    },
    {
      id: 'seongbuk-museum-of-art',
      name: '성북구립미술관',
      category: '미술관 · 전시',
      image: '/images/neighborhood/seongbuk-museum-of-art.jpg',
      description: '성북동에 머물렀던 근현대 미술가들의 작품과 기획 전시를 만날 수 있는 공간입니다. 오후 전시 관람 후 저녁 식사 코스로 많이 찾습니다.',
    },
    {
      id: 'seongbuk-seonjam-museum',
      name: '성북선잠박물관',
      category: '박물관 · 문화유산',
      image: '/images/neighborhood/seongbuk-seonjam-museum.jpg',
      description: '조선시대 양잠과 선잠제의 역사를 전시하는 성북동 대표 박물관입니다. 성북로 변에 있어 양조장과 도보로 자연스럽게 이어집니다.',
    },
    {
      id: 'seongbuk-modern-literature-museum',
      name: '성북근현대문학관',
      category: '문학관 · 산책',
      image: '/images/neighborhood/seongbuk-modern-literature-museum.jpg',
      description: '한용운, 이태준 등 성북동을 배경으로 활동한 문인들의 발자취를 만나는 공간입니다. 성곽길 아래 고즈넉한 분위기가 인상적입니다.',
    },
    {
      id: 'leedaeki-bookstore',
      name: '이대기서가',
      category: '동네 서점',
      image: '/images/neighborhood/leedaeki-bookstore.jpg',
      description: '성북로 가까이 자리한 차분한 분위기의 서점입니다. 책을 구경하고 성북동 골목을 거닐다 저녁 한 끼와 막걸리를 곁들이기 좋습니다.',
    },
  ],
} as const;
