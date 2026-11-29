import { isLocale, ogLocale, type Locale } from '@/i18n/routing';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  getRestaurantSchema,
  getWebSiteSchema,
  getWebPageSchema,
} from '@/lib/structured-data';
import { hreflangLanguages } from '@/lib/i18n-alternates';
import { SITE_URL, SITE_NAME } from '@/lib/constants';
import Hero from '@/components/home/Hero';
import HomeIntro from '@/components/home/HomeIntro';
import HomeFaq from '@/components/home/HomeFaq';
import RestaurantFacts from '@/components/home/RestaurantFacts';
import MakgeolliHighlight from '@/components/home/MakgeolliHighlight';
import FeaturedDishes from '@/components/home/FeaturedDishes';
import SpacePhilosophy from '@/components/home/SpacePhilosophy';
import SeongbukWalk from '@/components/home/SeongbukWalk';
import MapPreview from '@/components/home/MapPreview';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Meta' });

  return {
    title: t('title'),
    description: t('description'),
    openGraph: {
      title: t('ogTitle'),
      description: t('ogDescription'),
      type: 'website',
      locale: isLocale(locale) ? ogLocale[locale] : 'ko_KR',
      siteName: SITE_NAME,
      url: `${SITE_URL}/${locale}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: t('ogTitle'),
      description: t('ogDescription'),
    },
    alternates: {
      canonical: `/${locale}`,
      languages: hreflangLanguages(''),
      types: {
        'application/rss+xml': '/rss.xml',
      },
    },
  };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'Meta' });

  const restaurantSchema = getRestaurantSchema(locale);
  const webSiteSchema = getWebSiteSchema();
  const webPageSchema = getWebPageSchema({
    locale,
    name: t('title'),
    description: t('description'),
    path: '/',
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([restaurantSchema, webSiteSchema, webPageSchema]),
        }}
      />

      <main>
        <Hero />
        <HomeIntro />
        <MakgeolliHighlight />
        <FeaturedDishes />
        <SpacePhilosophy />
        <RestaurantFacts />
        <SeongbukWalk />
        <MapPreview />
        <HomeFaq />
      </main>
    </>
  );
}
