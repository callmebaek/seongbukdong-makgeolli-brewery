export type MenuCategoryId =
  | 'house-makgeolli'
  | 'dishes'
  | 'weekday-lunch'
  | 'curated-alcohol'
  | 'drinks';

export type MenuTag =
  | 'house-brew'
  | 'signature'
  | 'popular'
  | 'spicy'
  | 'mild-spicy'
  | 'non-spicy'
  | 'weekday-lunch'
  | 'addon';

export interface MenuItemData {
  id: string;
  category: MenuCategoryId;
  name: string;
  subLabel?: string;
  price: number | null;
  priceText?: string;
  serving?: string;
  description: string;
  image?: string;
  imageAlt?: string;
  tags: MenuTag[];
  detailSlug?: string;
  featuredOnHome?: boolean;
}

export interface MenuSectionData {
  id: MenuCategoryId;
  title: string;
  subtitle: string;
  notice?: string;
  items: MenuItemData[];
}

export const DETAIL_SLUGS = [
  'seongbukdong-makgeolli',
  'kimchi-jjim',
  'jeyuk-bokkeum',
  'eonyang-bulgogi',
  'nakji-bokkeum',
  'baek-golbaengi',
] as const;

export type DetailSlug = (typeof DETAIL_SLUGS)[number];

/**
 * 실제 매장 메뉴판(메뉴판0.png, 메뉴판1.png)의 메뉴명·구성·가격을 그대로 반영한 데이터입니다.
 */
export const menuSections: MenuSectionData[] = [
  {
    id: 'house-makgeolli',
    title: '성북동막걸리 (1.8평 양조장 직접 양조)',
    subtitle: '아스파탐 없이 쌀·정수된 아리수·누룩·시간만으로 빚은 9도 하우스 생막걸리',
    notice: '주전자 또는 용기 가져오시면 막걸리 담아 드려요 (100ml 당 1,000원, 병입 막걸리는 준비중입니다.)',
    items: [
      {
        id: 'seongbukdong-makgeolli-kettle',
        category: 'house-makgeolli',
        name: '성북동막걸리 9도 한주전자 600ml',
        subLabel: '하우스 생막걸리 · 9.0%',
        price: 7000,
        serving: '600ml',
        description:
          '성북동양조장 1.8평 양조장에서 직접 빚은 9도 생막걸리입니다. 1~2인이 식사와 함께 깔끔하게 즐기기 좋은 기본 주전자 용량입니다.',
        image: '/images/menu/seongbukdong-makgeolli-9.jpg',
        imageAlt: '성북동양조장에서 직접 빚은 9도 성북동막걸리',
        tags: ['house-brew', 'signature'],
        detailSlug: 'seongbukdong-makgeolli',
        featuredOnHome: true,
      },
      {
        id: 'seongbukdong-makgeolli-hangari',
        category: 'house-makgeolli',
        name: '성북동막걸리 9도 항아리 1200ml',
        subLabel: '도자기 항아리 · 나무 국자 제공',
        price: 13000,
        serving: '1200ml',
        description:
          '백자 항아리에 담아 나무 국자로 떠 마시는 넉넉한 용량의 성북동막걸리입니다. 2~4인이 여럿이 나눠 마시기에 가장 좋습니다.',
        image: '/images/menu/seongbukdong-makgeolli-hangari.jpg',
        imageAlt: '성북동막걸리 9도 항아리 1200ml와 막걸리 사발',
        tags: ['house-brew', 'popular'],
        detailSlug: 'seongbukdong-makgeolli',
      },
      {
        id: 'seongbukdong-makgeolli-dondekman',
        category: 'house-makgeolli',
        name: '성북동막걸리 9도 돈데크만 1000ml',
        subLabel: '돈데크만 주전자에 담아드리는 시그니처 서빙',
        price: 13000,
        serving: '1000ml',
        description:
          '성북동양조장만의 개성 있는 돈데크만 주전자에 담아드리는 1000ml 구성입니다. 자리의 분위기를 유쾌하게 열어 주는 인기 용기입니다.',
        image: '/images/menu/seongbukdong-makgeolli-dondekman.jpg',
        imageAlt: '성북동막걸리 9도 돈데크만 주전자 1000ml',
        tags: ['house-brew', 'popular'],
        detailSlug: 'seongbukdong-makgeolli',
      },
    ],
  },
  {
    id: 'dishes',
    title: '요리 메뉴',
    subtitle: '점심시간에도 주문 가능한 성북동양조장의 한식 요리와 막걸리 페어링 안주',
    notice: '1인 1메뉴 주문 후 셀프바 밥·반찬 무제한 이용 가능 · 식은 음식은 요청하시면 데워 드립니다.',
    items: [
      {
        id: 'eonyang-bulgogi',
        category: 'dishes',
        name: '언양식 바싹 불고기(2인)',
        subLabel: 'Eonyang-style Crispy Bulgogi',
        price: 33000,
        serving: '2인',
        description:
          '얇게 저민 소고기를 양념해 불향 가득 바싹 구워낸 대표 메뉴입니다. 자극적이지 않고 고소해 9도 성북동막걸리와 담백하게 어울립니다.',
        image: '/images/menu/eonyang-crispy-bulgogi.jpg',
        imageAlt: '성북동양조장 대표 메뉴 언양식 바싹 불고기 2인',
        tags: ['signature', 'popular', 'non-spicy'],
        detailSlug: 'eonyang-bulgogi',
        featuredOnHome: true,
      },
      {
        id: 'kimchi-jjim-small',
        category: 'dishes',
        name: '김치찜 소(2인)',
        subLabel: 'Braised Aged Kimchi & Pork',
        price: 23000,
        serving: '2인',
        description:
          '잘 익은 묵은지와 부드럽게 찢어지는 국내산 통돼지전지, 택대리네 비법 양념을 푹 끓여낸 성북동양조장의 시그니처 김치찜입니다.',
        image: '/images/menu/kimchi-jjim-small.jpg',
        imageAlt: '성북동양조장 묵은지 통전지 김치찜 소 2인',
        tags: ['signature', 'popular'],
        detailSlug: 'kimchi-jjim',
        featuredOnHome: true,
      },
      {
        id: 'kimchi-jjim-medium',
        category: 'dishes',
        name: '김치찜 중(3인)',
        subLabel: 'Braised Aged Kimchi & Pork (Medium)',
        price: 35000,
        serving: '3인',
        description:
          '3인 이상이 넉넉하게 나누기 좋은 중 사이즈 김치찜입니다. 두부한모를 추가해 국물과 함께 곁들이면 더욱 풍성합니다.',
        image: '/images/menu/kimchi-jjim-medium.jpg',
        imageAlt: '성북동양조장 김치찜 중 3인',
        tags: ['signature'],
        detailSlug: 'kimchi-jjim',
      },
      {
        id: 'tofu-addon',
        category: 'dishes',
        name: '두부한모 (추가메뉴)',
        subLabel: 'Whole Tofu Add-on',
        price: 4000,
        serving: '추가메뉴',
        description:
          '김치찜이나 매운 제육볶음과 함께 곁들이기 좋은 담백한 두부 한 모 추가 메뉴입니다.',
        image: '/images/menu/tofu-addon.jpg',
        imageAlt: '김치찜과 곁들이는 두부한모 추가메뉴',
        tags: ['addon', 'non-spicy'],
      },
      {
        id: 'jeyuk-bokkeum',
        category: 'dishes',
        name: '제육볶음 (2인)',
        subLabel: 'Spicy Stir-fried Pork',
        price: 24000,
        serving: '2인',
        description:
          '불맛과 균형 잡힌 양념이 살아 있는 성북동양조장의 대표 밥도둑이자 막걸리 안주입니다. 셀프바 밥·반찬과 함께 든든하게 즐기세요.',
        image: '/images/menu/jeyuk-bokkeum.jpg',
        imageAlt: '성북동양조장 제육볶음 2인',
        tags: ['signature', 'popular'],
        detailSlug: 'jeyuk-bokkeum',
        featuredOnHome: true,
      },
      {
        id: 'curry-jeyuk',
        category: 'dishes',
        name: '카레제육 (2인) (약간매움)',
        subLabel: 'Curry Stir-fried Pork',
        price: 26000,
        serving: '2인',
        description:
          '향긋한 카레 풍미와 은근한 매콤함이 어우러진 별미 제육볶음입니다. 밥과 비벼 먹거나 묵직한 9도 막걸리에 곁들이기 좋습니다.',
        image: '/images/menu/curry-jeyuk.jpg',
        imageAlt: '성북동양조장 카레제육 2인 약간매움',
        tags: ['mild-spicy'],
        detailSlug: 'jeyuk-bokkeum',
      },
      {
        id: 'spicy-kimchi-jeyuk',
        category: 'dishes',
        name: '매운김치제육볶음 (2인) (매움)',
        subLabel: 'Extra Spicy Kimchi Pork Stir-fry',
        price: 26000,
        serving: '2인',
        description:
          '잘 익은 김치와 매콤한 양념으로 화끈하게 볶아낸 제육볶음입니다. 얼얼한 맛을 성북동막걸리의 부드러운 곡물감이 잡아줍니다.',
        image: '/images/menu/spicy-kimchi-jeyuk.jpg',
        imageAlt: '성북동양조장 매운김치제육볶음 2인',
        tags: ['spicy'],
        detailSlug: 'jeyuk-bokkeum',
      },
      {
        id: 'nakji-bokkeum-small',
        category: 'dishes',
        name: '낙지볶음 소(2인)',
        subLabel: 'Spicy Stir-fried Octopus',
        price: 33000,
        serving: '2인',
        description:
          '매콤한 고춧가루와 과일을 갈아 만든 칼칼하고 부드러운 양념에 통통한 낙지와 불맛을 입혔습니다. 콩나물·깻잎을 얹어 식감이 살아 있습니다.',
        image: '/images/menu/nakji-bokkeum.jpg',
        imageAlt: '성북동양조장 낙지볶음 소 2인',
        tags: ['popular', 'spicy'],
        detailSlug: 'nakji-bokkeum',
        featuredOnHome: true,
      },
      {
        id: 'nakji-bokkeum-medium',
        category: 'dishes',
        name: '낙지볶음 중(3인)',
        subLabel: 'Spicy Stir-fried Octopus (Medium)',
        price: 45000,
        serving: '3인',
        description:
          '3인 이상 모임 테이블에 넉넉하게 올려 나누기 좋은 중 사이즈 낙지볶음입니다.',
        image: '/images/menu/nakji-bokkeum.jpg',
        imageAlt: '성북동양조장 낙지볶음 중 3인',
        tags: ['spicy'],
        detailSlug: 'nakji-bokkeum',
      },
      {
        id: 'baek-golbaengi',
        category: 'dishes',
        name: '백골뱅이 (2인) (새콤짭잘소스, 고추가루x)',
        subLabel: 'White Sea Snail Salad (No Chili Powder)',
        price: 33000,
        serving: '2인',
        description:
          '고춧가루 없이 새콤짭잘한 맑은 소스에 쫄깃한 백골뱅이와 아삭한 부추·오이를 버무린 별미 안주입니다. 매운 음식을 못 드시는 분께도 인기가 많습니다.',
        image: '/images/menu/baek-golbaengi.jpg',
        imageAlt: '고춧가루 없이 새콤짭잘한 성북동양조장 백골뱅이 2인',
        tags: ['popular', 'non-spicy'],
        detailSlug: 'baek-golbaengi',
        featuredOnHome: true,
      },
      {
        id: 'buchujeon',
        category: 'dishes',
        name: '부추전 (1인)',
        subLabel: 'Crispy Chive Pancake',
        price: 16000,
        serving: '1인',
        description:
          '신선한 부추를 듬뿍 넣어 겉면을 바삭하게 부쳐낸 전입니다. 막걸리 테이블에 빠지지 않는 기본 안주입니다.',
        image: '/images/menu/buchujeon.jpg',
        imageAlt: '바삭하게 부쳐낸 성북동양조장 부추전',
        tags: ['popular', 'non-spicy'],
      },
      {
        id: 'hwangtae-egg-soup',
        category: 'dishes',
        name: '뚝배기황태계란탕 (1인)',
        subLabel: 'Dried Pollack & Egg Soup in Earthen Pot',
        price: 12000,
        serving: '1인',
        description:
          '구수한 황태와 부드러운 계란을 뚝배기에 따뜻하게 끓여낸 탕입니다. 매운 요리나 막걸리 중간에 속을 편안하게 풀어줍니다.',
        image: '/images/menu/hwangtae-egg-soup.jpg',
        imageAlt: '성북동양조장 뚝배기황태계란탕 1인',
        tags: ['non-spicy'],
      },
      {
        id: 'myeongtae-hoe-muchim',
        category: 'dishes',
        name: '명태회무침 (1인)',
        subLabel: 'Spicy Seasoned Pollack Salad',
        price: 16000,
        serving: '1인',
        description:
          '쫀득한 명태회를 매콤달콤하게 무쳐 입맛을 돋우는 1인 안주 메뉴입니다. 깔끔한 생막걸리와 산뜻하게 어우러집니다.',
        image: '/images/menu/myeongtae-hoe-muchim.jpg',
        imageAlt: '성북동양조장 명태회무침 1인',
        tags: ['mild-spicy'],
      },
    ],
  },
  {
    id: 'weekday-lunch',
    title: '평일 점심 메뉴',
    subtitle: '혼자서도 부담 없이 즐기는 평일 점심 1인 식사 (요청 시 성북동막걸리 1잔 무료 제공)',
    notice: '평일 점심에도 위 요리 메뉴 전체를 주문하실 수 있습니다.',
    items: [
      {
        id: 'weekday-lunch-jeyuk',
        category: 'weekday-lunch',
        name: '평일점심 제육볶음 (1인)',
        subLabel: 'Weekday Lunch Jeyuk-bokkeum (1 Person)',
        price: 11000,
        serving: '1인',
        description:
          '평일 점심에 1인분으로 즐기는 제육볶음입니다. 주문 후 셀프바에서 밥과 반찬을 무제한으로 이용하실 수 있습니다.',
        image: '/images/menu/weekday-lunch-jeyuk.jpg',
        imageAlt: '성북동양조장 평일점심 제육볶음 1인',
        tags: ['weekday-lunch', 'popular'],
        detailSlug: 'jeyuk-bokkeum',
      },
      {
        id: 'weekday-lunch-kimchi-jjim',
        category: 'weekday-lunch',
        name: '평일점심 김치찜 (1인)',
        subLabel: 'Weekday Lunch Kimchi-jjim (1 Person)',
        price: 12000,
        serving: '1인',
        description:
          '평일 점심에 1인분으로 즐기는 묵은지 통전지 김치찜입니다. 요청하시면 9도 성북동막걸리 한 잔을 무료로 함께 드립니다.',
        image: '/images/menu/weekday-lunch-kimchi-jjim.jpg',
        imageAlt: '성북동양조장 평일점심 김치찜 1인',
        tags: ['weekday-lunch', 'popular'],
        detailSlug: 'kimchi-jjim',
      },
    ],
  },
  {
    id: 'curated-alcohol',
    title: '전국 엄선 막걸리 · 주류',
    subtitle: '9도 성북동막걸리와 비교해 마시기 좋은 6도 전국 지역 생막걸리와 일반 주류',
    notice: '시판 막걸리 포장 시 병당 1,000원 할인됩니다.',
    items: [
      {
        id: 'gimpo-makgeolli',
        category: 'curated-alcohol',
        name: '김포막걸리 750ml 6도',
        subLabel: '김포금쌀 선호 생막걸리 · 아스파탐 무첨가',
        price: 6000,
        serving: '750ml · 6%',
        description:
          '김포금쌀로 빚은 아스파탐 무첨가 6도 생막걸리입니다. 부드럽고 가벼운 목넘김으로 9도 성북동막걸리와 비교해 마시기 좋습니다.',
        image: '/images/menu/gimpo-makgeolli.jpg',
        imageAlt: '김포막걸리 750ml 6도',
        tags: [],
      },
      {
        id: 'golmok-makgeolli',
        category: 'curated-alcohol',
        name: '골목막걸리 750ml 6도',
        subLabel: '예산 골목막걸리 오리지널 생',
        price: 6000,
        serving: '750ml · 6%',
        description:
          '성북동막걸리 탄생에 도움을 주신 예산 박유덕님의 골목막걸리입니다. 산뜻한 밸런스가 돋보이는 6도 생막걸리입니다.',
        image: '/images/menu/golmok-makgeolli.jpg',
        imageAlt: '예산 골목막걸리 750ml 6도',
        tags: ['popular'],
      },
      {
        id: 'gaedo-makgeolli',
        category: 'curated-alcohol',
        name: '개도막걸리 750ml 6도',
        subLabel: '전남 여수 개도 지역 막걸리',
        price: 6000,
        serving: '750ml · 6%',
        description:
          '여수 개도에서 빚는 깔끔하고 시원한 6도 지역 막걸리입니다. 해산물 요리인 백골뱅이·낙지볶음과 잘 맞습니다.',
        image: '/images/menu/horangi-makgeolli.jpg',
        imageAlt: '성북동양조장 전국 엄선 지역 생막걸리',
        tags: [],
      },
      {
        id: 'monthly-makgeolli',
        category: 'curated-alcohol',
        name: '이달의 막걸리',
        subLabel: '계절·시기별 엄선 전통 막걸리',
        price: null,
        priceText: '종류 가격 문의',
        description:
          '시기별로 양조장에서 직접 고른 전국 명인·지역 막걸리를 소개합니다. 방문 시 직원에게 이달의 구성을 문의해 주세요.',
        image: '/images/menu/songmyeongseop-makgeolli.jpg',
        imageAlt: '이달의 막걸리 예시 송명섭 생막걸리',
        tags: [],
      },
      {
        id: 'soju',
        category: 'curated-alcohol',
        name: '소주 (참이슬,진로,새로,처음처럼)',
        price: 6000,
        serving: '360ml',
        description: '참이슬, 진로, 새로, 처음처럼 중 선택하실 수 있습니다.',
        image: '/images/menu/korean-soju.jpg',
        imageAlt: '소주 참이슬 진로 새로 처음처럼',
        tags: [],
      },
      {
        id: 'beer',
        category: 'curated-alcohol',
        name: '맥주 (카스,테라)',
        price: 6000,
        serving: '500ml',
        description: '카스 또는 테라 병맥주로 준비됩니다.',
        image: '/images/menu/korean-beer.jpg',
        imageAlt: '맥주 카스 테라',
        tags: [],
      },
    ],
  },
  {
    id: 'drinks',
    title: '무알콜 · 음료',
    subtitle: '술을 드시지 않는 분들도 함께 즐기는 무알콜 맥주, 이천쌀 식혜, 탄산음료',
    items: [
      {
        id: 'non-alcoholic-beer',
        category: 'drinks',
        name: '무알콜 맥주 350ml',
        price: 7000,
        serving: '350ml',
        description: '운전이나 일정으로 알코올이 부담스러운 분을 위한 무알콜 맥주입니다.',
        image: '/images/menu/non-alcoholic-beer.jpg',
        imageAlt: '무알콜 맥주 350ml',
        tags: ['non-spicy'],
      },
      {
        id: 'icheon-rice-sikhye',
        category: 'drinks',
        name: '이천쌀 식혜 350ml',
        price: 7000,
        serving: '350ml',
        description: '이천쌀로 달콤하고 깔끔하게 만든 전통 식혜입니다. 매운 낙지볶음이나 제육볶음과 잘 어울립니다.',
        image: '/images/menu/icheon-rice-sikhye.jpg',
        imageAlt: '이천쌀 식혜 350ml',
        tags: ['non-spicy'],
      },
      {
        id: 'soft-drinks',
        category: 'drinks',
        name: '음료수 (콜라, 제로콜라, 사이다) 350ml',
        price: 7000,
        serving: '350ml',
        description: '콜라, 제로콜라, 사이다 중 선택하실 수 있습니다.',
        image: '/images/menu/soft-drinks.jpg',
        imageAlt: '음료수 콜라 제로콜라 사이다 350ml',
        tags: ['non-spicy'],
      },
    ],
  },
];

export function getAllMenuItems(): MenuItemData[] {
  return menuSections.flatMap((section) => section.items);
}

export function getFeaturedMenuItems(): MenuItemData[] {
  return getAllMenuItems().filter((item) => item.featuredOnHome);
}

export function formatKrw(price: number | null, fallback?: string, locale = 'ko'): string {
  if (price === null) return fallback || (locale === 'ko' ? '문의' : 'Ask');
  if (locale === 'ko') return `${price.toLocaleString('ko-KR')}원`;
  return `₩${price.toLocaleString('en-US')}`;
}
