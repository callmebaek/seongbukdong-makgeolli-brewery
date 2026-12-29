const configuredSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.seongbukdongmakgeollibrewery.com'
).replace(/\/+$/, '');

// Production already redirects the apex host to www. Keep public SEO URLs on that host.
export const SITE_URL = configuredSiteUrl === 'https://seongbukdongmakgeollibrewery.com'
  ? 'https://www.seongbukdongmakgeollibrewery.com'
  : configuredSiteUrl;

export const SITE_NAME = '성북동양조장';
export const SITE_NAME_EN = 'Seongbukdong Makgeolli Brewery';
export const SITE_NAME_FULL = '택대리네 성북동양조장';

// Google Search Console HTML 태그 인증 코드 (content 값만 입력)
export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? '';

// 네이버 서치어드바이저 HTML 태그 인증 코드
export const NAVER_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION ||
  '3c8dec811d380211e9ab8c25fe37dcf84824a317';

// Google Analytics 4 측정 ID (G-XXXXXXXXXX)
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? '';

export const NAV_ITEMS = [
  { key: 'makgeolli', href: '/makgeolli' },
  { key: 'menu', href: '/menu' },
  { key: 'about', href: '/about' },
  { key: 'visit', href: '/visit' },
  { key: 'location', href: '/location' },
  { key: 'gallery', href: '/gallery' },
  { key: 'blog', href: '/blog' },
  { key: 'faq', href: '/faq' },
  { key: 'contact', href: '/contact' },
] as const;

// 데스크톱 헤더에 바로 보이는 항목 (오시는 길은 오른쪽 버튼, 문의는 드로어·푸터)
export const HEADER_NAV_KEYS = ['makgeolli', 'menu', 'about', 'visit', 'gallery', 'blog', 'faq'] as const;

export const FOOTER_LINKS = {
  explore: ['makgeolli', 'menu', 'about', 'gallery', 'blog'],
  visit: ['visit', 'location', 'faq', 'contact'],
  legal: ['privacy'],
} as const;
