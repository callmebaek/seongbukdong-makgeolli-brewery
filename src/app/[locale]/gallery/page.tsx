import { tx } from '@/content/localize';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { routing, isLocale, ogLocale, type Locale } from '@/i18n/routing';
import { getBreadcrumbSchema, getWebPageSchema } from '@/lib/structured-data';
import { hreflangLanguages } from '@/lib/i18n-alternates';
import { SITE_URL, SITE_NAME } from '@/lib/constants';
import PageHero from '@/components/shared/PageHero';
import GalleryFilter from '@/components/gallery/GalleryFilter';
import { galleryItems } from '@/data/gallery';

type Props = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
  const { t, loc } = await tx(locale);
  const title = t('갤러리 · 양조장 · 메뉴 · 공간 사진 | 성북동양조장');
  const description =
    t('성북동양조장 1.8평 양조장 발효조, 9도 성북동막걸리, 김치찜·제육볶음·언양식 바싹 불고기, 매장 공간과 성북동 주변 명소 사진 모음.');

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      locale: isLocale(locale) ? ogLocale[locale] : 'ko_KR',
      siteName: SITE_NAME,
      url: `${SITE_URL}/${locale}/gallery`,
    },
    alternates: {
      canonical: `/${locale}/gallery`,
      languages: hreflangLanguages('/gallery'),
    },
  };
}

export default async function GalleryPage({ params }: Props) {
    const { locale } = await params;
  setRequestLocale(locale);
  const { t, loc } = await tx(locale);

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: t('홈'), url: `${SITE_URL}/${locale}` },
    { name: t('갤러리'), url: `${SITE_URL}/${locale}/gallery` },
  ]);
  const webPageSchema = getWebPageSchema({
    locale,
    name: t('성북동양조장 사진 갤러리'),
    description: t('1.8평 양조장, 성북동막걸리, 대표 한식 요리, 매장 내부와 성북동 주변 풍경 사진.'),
    path: '/gallery',
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, webPageSchema]),
        }}
      />

      <main className="pb-20 lg:pb-28">
        <PageHero
          breadcrumbs={[{ label: t('홈'), href: '/' }, { label: t('갤러리') }]}
          kicker="Photo Gallery"
          title={t("성북동양조장 갤러리")}
          lead={t("1.8평 양조장 내부와 성북동막걸리, 실제 제공되는 요리, 매장 홀과 성북동 주변 산책로의 모습을 담았습니다.")}
        />

        <section className="sb-container mt-10 lg:mt-14" aria-label={t("사진 목록")}>
          <GalleryFilter
            items={loc(galleryItems)}
            tabsLabel={t('갤러리 카테고리')}
            tabs={[
              { id: 'all', label: t('전체') },
              { id: 'brewery', label: t('양조장 · 막걸리') },
              { id: 'food', label: t('한식 요리') },
              { id: 'space', label: t('매장 공간') },
              { id: 'neighborhood', label: t('성북동 주변') },
            ]}
          />
        </section>
      </main>
    </>
  );
}
