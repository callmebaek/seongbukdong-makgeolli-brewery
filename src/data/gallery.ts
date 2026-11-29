export type GalleryCategory = 'all' | 'brewery' | 'food' | 'space' | 'neighborhood';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  image: string;
  title: string;
  caption: string;
  alt: string;
}

export const galleryItems: GalleryItem[] = [
  // 양조장 · 막걸리
  {
    id: 'brewery-bottles',
    category: 'brewery',
    image: '/images/brewery/seongbukdong-makgeolli-bottles-lineup.jpg',
    title: '성북동막걸리',
    caption: '성북동의 풍경을 한지 라벨에 담은 성북동양조장의 하우스 막걸리',
    alt: '성북동양조장 테이블 위에 가지런히 놓인 성북동막걸리',
  },
  {
    id: 'brewery-tanks',
    category: 'brewery',
    image: '/images/brewery/seongbukdong-brewery-fermentation-tanks.jpg',
    title: '1.8평 양조장 내부',
    caption: '95L 스테인리스 발효조 3기가 자리한 세상에서 가장 작은 1.8평 양조장',
    alt: '성북동양조장 1.8평 양조장 내부 탁주 발효조',
  },
  {
    id: 'brewery-tasting',
    category: 'brewery',
    image: '/images/brewery/seongbukdong-brewery-tasting-from-tank.jpg',
    title: '발효조 직접 시음·점검',
    caption: '탁주 발효조 제 1호에서 막걸리 상태를 직접 확인하는 양조 과정',
    alt: '탁주 발효조에서 성북동막걸리를 직접 추출해 점검하는 모습',
  },
  {
    id: 'brewery-measurement',
    category: 'brewery',
    image: '/images/brewery/seongbukdong-brewery-alcohol-measurement.jpg',
    title: '9도 품질 측정',
    caption: '배치마다 일정한 도수와 균형을 유지하기 위한 측정 과정',
    alt: '성북동양조장 메스실린더로 막걸리 도수와 상태를 측정하는 모습',
  },
  {
    id: 'makgeolli-hangari',
    category: 'brewery',
    image: '/images/menu/seongbukdong-makgeolli-hangari.jpg',
    title: '성북동막걸리 9도 항아리 1200ml',
    caption: '나무 국자로 사발에 떠 마시는 백자 항아리 서빙',
    alt: '성북동막걸리 9도 항아리 1200ml와 백자 사발',
  },
  {
    id: 'makgeolli-dondekman',
    category: 'brewery',
    image: '/images/menu/seongbukdong-makgeolli-dondekman.jpg',
    title: '성북동막걸리 9도 돈데크만 1000ml',
    caption: '성북동양조장의 유쾌한 시그니처 주전자',
    alt: '선글라스를 쓴 돈데크만 주전자와 막걸리 잔',
  },

  // 음식
  {
    id: 'food-kimchi-jjim',
    category: 'food',
    image: '/images/menu/kimchi-jjim-small.jpg',
    title: '김치찜 소(2인)',
    caption: '잘 익은 묵은지와 국내산 통돼지전지를 푹 끓여낸 대표 메뉴',
    alt: '성북동양조장 묵은지 통전지 김치찜',
  },
  {
    id: 'food-eonyang',
    category: 'food',
    image: '/images/menu/eonyang-crispy-bulgogi.jpg',
    title: '언양식 바싹 불고기(2인)',
    caption: '불향 가득 바싹 구워낸 담백한 소고기 불고기',
    alt: '성북동양조장 언양식 바싹 불고기 2인',
  },
  {
    id: 'food-jeyuk',
    category: 'food',
    image: '/images/menu/jeyuk-bokkeum.jpg',
    title: '제육볶음 (2인)',
    caption: '셀프바 밥·반찬과 가장 잘 어울리는 불맛 제육볶음',
    alt: '성북동양조장 제육볶음 2인',
  },
  {
    id: 'food-nakji',
    category: 'food',
    image: '/images/menu/nakji-bokkeum.jpg',
    title: '낙지볶음',
    caption: '과일을 갈아 넣은 칼칼한 양념에 콩나물과 깻잎을 더한 낙지볶음',
    alt: '성북동양조장 낙지볶음 소 2인',
  },
  {
    id: 'food-golbaengi',
    category: 'food',
    image: '/images/menu/baek-golbaengi.jpg',
    title: '백골뱅이 (2인)',
    caption: '고춧가루 없이 새콤짭잘한 소스에 무친 쫄깃한 백골뱅이',
    alt: '고춧가루 없는 새콤짭잘한 성북동양조장 백골뱅이',
  },
  {
    id: 'food-buchujeon',
    category: 'food',
    image: '/images/menu/buchujeon.jpg',
    title: '부추전 (1인)',
    caption: '부추를 듬뿍 넣어 바삭하게 부쳐낸 막걸리 단짝 안주',
    alt: '성북동양조장 바삭한 부추전',
  },

  // 공간
  {
    id: 'space-exterior',
    category: 'space',
    image: '/images/hero/seongbukdong-makgeolli-brewery-exterior.jpg',
    title: '성북로 64 외관',
    caption: '적벽돌 건물과 버건디 어닝, 여섯 글자 간판이 반기는 성북동양조장',
    alt: '서울 성북구 성북로 64 성북동양조장 외관 전경',
  },
  {
    id: 'space-interior-wide',
    category: 'space',
    image: '/images/space/seongbukdong-brewery-interior-wide.jpg',
    title: '매장 홀 전경',
    caption: '월넛 원목 테이블과 구리 펜던트 조명이 어우러진 편안한 공간',
    alt: '성북동양조장 매장 내부 홀과 원목 테이블',
  },
  {
    id: 'space-blackboard',
    category: 'space',
    image: '/images/space/seongbukdong-brewery-interior-blackboard.jpg',
    title: '이용 안내와 주류 냉장고',
    caption: '1인 1메뉴 셀프바 무제한, 평일 점심 막걸리 1잔, 전국 엄선 막걸리 쇼케이스',
    alt: '성북동양조장 이용법 안내 칠판과 내부 좌석',
  },
  {
    id: 'space-hours-sign',
    category: 'space',
    image: '/images/space/seongbukdong-brewery-hours-sign.jpg',
    title: '매장 입구 안내판',
    caption: '오전 11시 오픈, 오후 10시 마감, 쉬는 시간 오후 3~5시, 강아지 물 무료',
    alt: '성북동양조장 영업시간 입간판과 정면 간판',
  },

  // 성북동 주변
  {
    id: 'nb-park',
    category: 'neighborhood',
    image: '/images/neighborhood/seongbuk-history-culture-park.jpg',
    title: '성북역사문화공원',
    caption: '한양도성 성곽길을 따라 산책하기 좋은 성북동 인근 공원',
    alt: '성북동양조장 인근 성북역사문화공원 전경',
  },
  {
    id: 'nb-art-museum',
    category: 'neighborhood',
    image: '/images/neighborhood/seongbuk-museum-of-art.jpg',
    title: '성북구립미술관',
    caption: '성북동 전시 관람 후 식사 코스로 이어지는 성북구립미술관',
    alt: '성북동 성북구립미술관 외관',
  },
  {
    id: 'nb-seonjam',
    category: 'neighborhood',
    image: '/images/neighborhood/seongbuk-seonjam-museum.jpg',
    title: '성북선잠박물관',
    caption: '성북로 산책길에서 만나는 성북선잠박물관',
    alt: '성북동 성북선잠박물관 외관',
  },
  {
    id: 'nb-literature',
    category: 'neighborhood',
    image: '/images/neighborhood/seongbuk-modern-literature-museum.jpg',
    title: '성북근현대문학관',
    caption: '성북동 문인들의 흔적이 담긴 성북근현대문학관과 성곽',
    alt: '성북동 성북근현대문학관과 한양도성 성곽',
  },
  {
    id: 'nb-bookstore',
    category: 'neighborhood',
    image: '/images/neighborhood/leedaeki-bookstore.jpg',
    title: '이대기서가',
    caption: '성북로 인근의 아늑한 동네 서점 이대기서가',
    alt: '성북동 이대기서가 외관',
  },
];
