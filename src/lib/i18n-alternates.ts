import { hreflang, routing, type Locale } from '@/i18n/routing';
import { SITE_URL } from './constants';

/**
 * 페이지 metadata.alternates.languages.
 * URL 코드(zh-hans)와 hreflang 표기(zh-Hans)를 구분한다.
 */
export function hreflangLanguages(pathSuffix: string): Record<string, string> {
  const languages: Record<string, string> = {
    'x-default': `${SITE_URL}/${routing.defaultLocale}${pathSuffix}`,
  };
  for (const loc of routing.locales) {
    languages[hreflang[loc as Locale]] = `${SITE_URL}/${loc}${pathSuffix}`;
  }
  return languages;
}
