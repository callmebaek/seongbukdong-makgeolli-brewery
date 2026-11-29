import { SITE_URL } from '@/lib/constants';
import type { MetadataRoute } from 'next';

// robots.txt 그룹 매칭은 most-specific-wins 규칙이므로,
// 개별 봇 그룹을 선언할 때마다 공통 allow/disallow 규칙을 함께 명시합니다.
// - Googlebot: 구글 검색
// - Yeti: 네이버 검색
// - OAI-SearchBot: ChatGPT Search
// - Google-Extended: Gemini 등 Google AI 확장 접근 제어 (Google Search 순위 크롤러와 별개)
const userAgents = ['*', 'Googlebot', 'Yeti', 'OAI-SearchBot', 'Google-Extended'];

// `/menu-start`는 QR 진입용 페이지이며 페이지 자체에 `robots: noindex` 메타가 설정되어 있습니다.
// 크롤러가 noindex 태그를 읽고 처리할 수 있도록 disallow 목록에는 넣지 않습니다.
const disallow = ['/api/'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: userAgents.map((userAgent) => ({
      userAgent,
      allow: ['/', '/_next/static/'],
      disallow,
    })),
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
