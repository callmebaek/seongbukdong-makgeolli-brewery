import { tx } from '@/content/localize';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { routing, isLocale, ogLocale, type Locale } from '@/i18n/routing';
import { faqCategories, getAllFaqItems } from '@/data/faq';
import {
  getBreadcrumbSchema,
  getFAQSchema,
  getWebPageSchema,
} from '@/lib/structured-data';
import { hreflangLanguages } from '@/lib/i18n-alternates';
import { SITE_URL, SITE_NAME } from '@/lib/constants';
import PageHero from '@/components/shared/PageHero';
import FaqList from '@/components/shared/FaqList';

type Props = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
  const { t, loc } = await tx(locale);
  const title = t('자주 묻는 질문 (FAQ) · 영업시간 · 주차 · 막걸리 포장 | 성북동양조장');
  const description =
    t('성북동양조장 방문 전 많이 묻는 질문 정리. 성북동막걸리 도수·아스파탐 유무·용기 포장(100ml 1,000원), 영업시간, 브레이크타임, 주차, 평일 점심 1인 메뉴, 셀프바 이용 안내.');

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      locale: isLocale(locale) ? ogLocale[locale] : 'ko_KR',
      siteName: SITE_NAME,
      url: `${SITE_URL}/${locale}/faq`,
    },
    alternates: {
      canonical: `/${locale}/faq`,
      languages: hreflangLanguages('/faq'),
    },
  };
}

export default async function FaqPage({ params }: Props) {
    const { locale } = await params;
  setRequestLocale(locale);
  const { t, loc } = await tx(locale);
  const categories = loc(faqCategories);

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: t('홈'), url: `${SITE_URL}/${locale}` },
    { name: t('자주 묻는 질문'), url: `${SITE_URL}/${locale}/faq` },
  ]);
  const webPageSchema = getWebPageSchema({
    locale,
    name: t('성북동양조장 자주 묻는 질문'),
    description: t('성북동막걸리, 영업시간, 주차, 셀프바, 포장 등 방문 전 자주 묻는 질문과 답변.'),
    path: '/faq',
  });
  const faqSchema = getFAQSchema(loc(getAllFaqItems()));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, webPageSchema, faqSchema]),
        }}
      />

      <main className="pb-20 lg:pb-28">
        <PageHero
          breadcrumbs={[{ label: t('홈'), href: '/' }, { label: t('자주 묻는 질문') }]}
          kicker="Frequently Asked Questions"
          title={t("자주 묻는 질문")}
          lead={t("성북동양조장 방문 전 실제로 가장 많이 여쭤보시는 내용만 정확하게 정리했습니다.")}
        >
          {categories.map((cat) => (
            <a key={cat.id} href={`#${cat.id}`} className="sb-btn sb-btn-outline !min-h-10 !px-4 !text-[0.875rem]">
              {cat.title}
            </a>
          ))}
        </PageHero>

        <div className="sb-container mt-16 space-y-20 lg:mt-24 lg:space-y-24">
          {categories.map((cat, i) => (
            <section key={cat.id} id={cat.id} className="scroll-mt-28" aria-labelledby={`${cat.id}-title`}>
              <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                  <p className="sb-kicker">{String(i + 1).padStart(2, '0')}</p>
                  <h2 id={`${cat.id}-title`} className="sb-display mt-3 text-[1.875rem] sm:text-[2.25rem]">
                    {cat.title}
                  </h2>
                </div>
                <div className="lg:col-span-8">
                  <FaqList items={cat.items} />
                </div>
              </div>
            </section>
          ))}

          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/makgeolli" className="sb-btn sb-btn-primary">{t('성북동막걸리 안내')}</Link>
            <Link href="/menu" className="sb-btn sb-btn-outline">{t('전체 메뉴판 보기')}</Link>
            <Link href="/contact" className="sb-btn sb-btn-outline">{t('매장 전화 문의')}</Link>
          </div>
        </div>
      </main>
    </>
  );
}
