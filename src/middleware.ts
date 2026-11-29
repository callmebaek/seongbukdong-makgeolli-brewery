import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // `/menu-start`는 QR/오프라인용 로케일 중립 게이트이므로 자동 리다이렉트에서 제외합니다.
  matcher: [
    '/((?!api|_next|_vercel|menu-start|rss\\.xml|llms\\.txt|google[^/]+\\.html|.*\\..*).*)',
  ],
};
