import { businessInfo } from '@/data/business-info';
import { tr } from '@/content/localize';
import { SITE_URL, SITE_NAME, SITE_NAME_EN, SITE_NAME_FULL } from './constants';
import { hreflang, isLocale, routing, type Locale } from '@/i18n/routing';

export const RESTAURANT_ID = `${SITE_URL}/#restaurant`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

function absoluteUrl(path: string) {
  if (path.startsWith('http')) return path;
  return `${SITE_URL}${path}`;
}

export function getRestaurantSchema(locale: string) {
  const lang: Locale = isLocale(locale) ? locale : 'ko';
  const isKo = lang === 'ko';

  const sameAs = [
    businessInfo.links.naverPlace,
    businessInfo.links.googleBusinessProfile,
    businessInfo.links.kakaoMap,
    businessInfo.links.instagram,
    businessInfo.links.youtube,
    businessInfo.links.facebook,
  ].filter(Boolean);

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': RESTAURANT_ID,
    name: isKo ? businessInfo.name.ko : tr(lang, businessInfo.name.ko),
    alternateName: isKo
      ? [SITE_NAME_FULL, SITE_NAME_EN]
      : [businessInfo.name.ko, SITE_NAME_FULL, businessInfo.name.en],
    description: tr(lang, businessInfo.description.ko),
    url: `${SITE_URL}/${locale}`,
    telephone: businessInfo.contact.phone,
    image: businessInfo.restaurantImages.map(absoluteUrl),
    servesCuisine: businessInfo.cuisine,
    priceRange: businessInfo.priceRange,
    address: {
      '@type': 'PostalAddress',
      streetAddress: isKo ? businessInfo.address.street : tr(lang, businessInfo.address.street),
      addressLocality: isKo ? businessInfo.address.city : tr(lang, businessInfo.address.city),
      addressRegion: isKo ? businessInfo.address.region : 'Seoul',
      postalCode: businessInfo.address.postalCode,
      addressCountry: businessInfo.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: businessInfo.geo.latitude,
      longitude: businessInfo.geo.longitude,
    },
    hasMap: businessInfo.links.googleMaps,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: businessInfo.hours.daily.open,
        closes: businessInfo.hours.daily.breakStart,
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: businessInfo.hours.daily.breakEnd,
        closes: businessInfo.hours.daily.close,
      },
    ],
    sameAs,
    acceptsReservations: businessInfo.reservations.acceptsReservations,
    menu: `${SITE_URL}/${locale}/menu`,
    hasMenu: {
      '@type': 'Menu',
      url: `${SITE_URL}/${locale}/menu`,
    },
  };

  if (businessInfo.logo) {
    schema.logo = {
      '@type': 'ImageObject',
      url: absoluteUrl(businessInfo.logo),
    };
  }

  // 공식 가이드라인 준수: 타사 플레이스 별점/리뷰를 aggregateRating이나 review로 임의 삽입하지 않습니다.
  return schema;
}

export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: SITE_NAME,
    alternateName: [SITE_NAME_FULL, SITE_NAME_EN],
    url: SITE_URL,
    inLanguage: routing.locales.map((loc) => hreflang[loc]),
    publisher: { '@id': RESTAURANT_ID },
  };
}

export function getWebPageSchema(opts: {
  locale: string;
  name: string;
  description: string;
  path: string;
}) {
  const url = `${SITE_URL}/${opts.locale}${opts.path === '/' ? '' : opts.path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    inLanguage: isLocale(opts.locale) ? hreflang[opts.locale] : opts.locale,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': RESTAURANT_ID },
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function getFAQSchema(questions: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: q.answer,
      },
    })),
  };
}

export function getMenuItemSchema(item: {
  name: string;
  description: string;
  price?: number;
  image?: string;
  url: string;
}) {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'MenuItem',
    name: item.name,
    description: item.description,
    url: item.url,
    ...(item.image ? { image: absoluteUrl(item.image) } : {}),
  };

  if (typeof item.price === 'number') {
    schema.offers = {
      '@type': 'Offer',
      price: item.price,
      priceCurrency: 'KRW',
      availability: 'https://schema.org/InStock',
    };
  }

  return schema;
}

export function getArticleSchema(article: {
  title: string;
  description: string;
  url: string;
  image: string;
  datePublished: string;
  dateModified: string;
  locale: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    url: article.url,
    image: absoluteUrl(article.image),
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    author: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    inLanguage: isLocale(article.locale) ? hreflang[article.locale] : article.locale,
    mainEntityOfPage: article.url,
    about: { '@id': RESTAURANT_ID },
  };
}
