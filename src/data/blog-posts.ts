export type BlogCategory = 'brewery' | 'food' | 'guide' | 'seongbuk';

export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  categoryLabel: string;
  targetKeyword: string;
  excerpt: string;
  date: string;
  readTime: number;
  image: string;
  imageAlt: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'seongbukdong-restaurant-guide',
    title: '성북동맛집 성북동양조장에서 실제로 내는 음식과 9도 막걸리 정리',
    category: 'seongbuk',
    categoryLabel: '성북동 안내',
    targetKeyword: '성북동맛집',
    excerpt:
      '성북로 64에서 직접 빚는 9도 성북동막걸리와 김치찜·제육볶음·언양식 바싹 불고기, 셀프바 이용법까지 방문 전에 알아두면 편한 사실만 정리했습니다.',
    date: '2026-11-24',
    readTime: 5,
    image: '/images/space/seongbukdong-brewery-exterior-corner.jpg',
    imageAlt: '서울 성북구 성북로 64 성북동양조장 적벽돌 건물 외관',
  },
  {
    slug: 'hanseongdae-station-restaurant',
    title: '한성대입구역맛집, 5번 출구에서 성북동양조장까지 오는 길과 시간대별 이용법',
    category: 'guide',
    categoryLabel: '방문 가이드',
    targetKeyword: '한성대입구역맛집',
    excerpt:
      '4호선 한성대입구역 5번 출구에서 도보 11분, 6번 출구 마을버스 이용법, 브레이크타임과 주차 안내까지 실제로 많이 묻는 이동 정보를 적었습니다.',
    date: '2026-11-21',
    readTime: 4,
    image: '/images/space/seongbukdong-brewery-hours-sign.jpg',
    imageAlt: '성북동양조장 영업시간 입간판과 정면 간판',
  },
  {
    slug: 'seongbuk-korean-food-kimchi-jjim',
    title: '성북동한식 · 성북맛집, 묵은지 통전지 김치찜과 셀프바 밥·반찬 무제한 이야기',
    category: 'food',
    categoryLabel: '한식 이야기',
    targetKeyword: '성북동한식',
    excerpt:
      '국내산 돼지전지와 묵은지로 끓이는 김치찜 구성, 1인 1메뉴 주문 시 셀프바 밥·반찬을 무제한으로 두는 이유, 그리고 두부 추가 팁을 정리합니다.',
    date: '2026-11-18',
    readTime: 5,
    image: '/images/space/seongbukdong-brewery-interior-selfbar.jpg',
    imageAlt: '성북동양조장 내부 셀프바와 원목 테이블 전경',
  },
  {
    slug: 'seongbukdong-makgeolli-brewery',
    title: '성북동막걸리, 1.8평 양조장에서 아스파탐 없이 9도 생막걸리를 빚는 이유',
    category: 'brewery',
    categoryLabel: '양조장 기록',
    targetKeyword: '성북동막걸리',
    excerpt:
      '혜화도담 항아리 양조에서 출발해 성북동 1.8평 양조장에 발효조를 들인 배경과, 왜 여러 종류 대신 9도 막걸리 한 가지에 집중하는지 설명합니다.',
    date: '2026-11-15',
    readTime: 6,
    image: '/images/brewery/seongbukdong-brewery-fermentation-tanks-closeup.jpg',
    imageAlt: '성북동양조장 1.8평 양조장 내부 95L 탁주 발효조',
  },
  {
    slug: 'seongbukdong-date-course',
    title: '성북동데이트 코스, 미술관·박물관·성곽길 걷고 양조장에서 저녁 한 끼',
    category: 'seongbuk',
    categoryLabel: '성북동 안내',
    targetKeyword: '성북동데이트',
    excerpt:
      '성북구립미술관, 성북선잠박물관, 성북역사문화공원, 성북근현대문학관, 이대기서가까지 성북로 일대 도보 동선과 2인 추천 메뉴 조합을 정리했습니다.',
    date: '2026-11-12',
    readTime: 5,
    image: '/images/neighborhood/seongbuk-modern-literature-museum.jpg',
    imageAlt: '성북동 성북근현대문학관과 한양도성 성곽길 풍경',
  },
  {
    slug: 'hanseongdae-korean-lunch',
    title: '한성대입구역한식 점심 안내: 평일 1인 제육·김치찜과 요청 시 막걸리 한 잔',
    category: 'food',
    categoryLabel: '한식 이야기',
    targetKeyword: '한성대입구역한식',
    excerpt:
      '평일 점심에 11,000원 제육볶음과 12,000원 김치찜을 혼자서도 편하게 드시는 방법, 그리고 점심시간 요리 주문 및 막걸리 1잔 혜택을 정리합니다.',
    date: '2026-11-09',
    readTime: 4,
    image: '/images/space/seongbukdong-brewery-interior-dining.jpg',
    imageAlt: '점심 식사가 가능한 성북동양조장 원목 테이블 공간',
  },
  {
    slug: 'eonyang-bulgogi-and-nakji',
    title: '언양식 바싹 불고기, 낙지볶음, 고춧가루 없는 백골뱅이 — 인원별 주문 가이드',
    category: 'food',
    categoryLabel: '한식 이야기',
    targetKeyword: '성북맛집',
    excerpt:
      '2인·3인·4인 이상 방문했을 때 매운 메뉴와 안 매운 메뉴를 어떻게 조합하면 좋은지, 실제 메뉴판 기준으로 정리했습니다.',
    date: '2026-11-06',
    readTime: 4,
    image: '/images/space/seongbukdong-brewery-interior-lighting.jpg',
    imageAlt: '구리 펜던트 조명이 켜진 성북동양조장 저녁 홀 분위기',
  },
  {
    slug: 'makgeolli-pairing-and-takeout',
    title: '한주전자·항아리·돈데크만 차이와 용기 지참 막걸리 포장(100ml 1,000원) 안내',
    category: 'brewery',
    categoryLabel: '양조장 기록',
    targetKeyword: '성북동막걸리',
    excerpt:
      '성북동막걸리 9도 세 가지 용기 차이, 주전자나 개인 용기를 가져오셨을 때의 포장 방식, 남은 요리·시판 막걸리 포장 규정을 한 번에 정리했습니다.',
    date: '2026-11-03',
    readTime: 4,
    image: '/images/brewery/seongbukdong-brewery-bottling-valves.jpg',
    imageAlt: '성북동양조장 1.8평 양조장 내부 주입 밸브 설비',
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getRelatedPosts(currentSlug: string, count = 3): BlogPost[] {
  const current = getPostBySlug(currentSlug);
  if (!current) return blogPosts.slice(0, count);
  const same = blogPosts.filter((p) => p.category === current.category && p.slug !== currentSlug);
  const others = blogPosts.filter((p) => p.category !== current.category && p.slug !== currentSlug);
  return [...same, ...others].slice(0, count);
}
