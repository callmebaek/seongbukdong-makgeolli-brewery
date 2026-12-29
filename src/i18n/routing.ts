import { defineRouting } from 'next-intl/routing';

// 한국어 + 12개 언어. URL 코드는 페이퍼크레인과 같고, hreflang에는 표준 표기를 쓴다.
export const locales = [
  'ko',
  'en',
  'ja',
  'zh-hans',
  'zh-hant',
  'fr',
  'ru',
  'th',
  'vi',
  'id',
  'ms',
  'de',
  'es',
] as const;

export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  ko: '한국어',
  en: 'English',
  ja: '日本語',
  'zh-hans': '简体中文',
  'zh-hant': '繁體中文',
  fr: 'Français',
  ru: 'Русский',
  th: 'ภาษาไทย',
  vi: 'Tiếng Việt',
  id: 'Bahasa Indonesia',
  ms: 'Bahasa Melayu',
  de: 'Deutsch',
  es: 'Español',
};

export const localeFlags: Record<Locale, string> = {
  ko: 'KR',
  en: 'EN',
  ja: 'JA',
  'zh-hans': 'ZH',
  'zh-hant': 'ZH',
  fr: 'FR',
  ru: 'RU',
  th: 'TH',
  vi: 'VI',
  id: 'ID',
  ms: 'MS',
  de: 'DE',
  es: 'ES',
};

// 더 이상 "준비 중"으로 두지 않는다. 언어 선택기는 routing.locales를 그대로 쓴다.
export const plannedLocales: { code: string; label: string }[] = [];

export const hreflang: Record<Locale, string> = {
  ko: 'ko',
  en: 'en',
  ja: 'ja',
  'zh-hans': 'zh-Hans',
  'zh-hant': 'zh-Hant',
  fr: 'fr',
  ru: 'ru',
  th: 'th',
  vi: 'vi',
  id: 'id',
  ms: 'ms',
  de: 'de',
  es: 'es',
};

export const ogLocale: Record<Locale, string> = {
  ko: 'ko_KR',
  en: 'en_US',
  ja: 'ja_JP',
  'zh-hans': 'zh_CN',
  'zh-hant': 'zh_TW',
  fr: 'fr_FR',
  ru: 'ru_RU',
  th: 'th_TH',
  vi: 'vi_VN',
  id: 'id_ID',
  ms: 'ms_MY',
  de: 'de_DE',
  es: 'es_ES',
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const routing = defineRouting({
  locales,
  defaultLocale: 'ko',
  localePrefix: 'always',
  localeDetection: false,
  // HTML metadata and sitemap own hreflang, including the localized x-default.
  alternateLinks: false,
});
