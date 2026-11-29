import { fill, tr, tx } from '@/content/localize';
import type { Metadata } from 'next';
import Image from 'next/image';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { routing, isLocale, ogLocale, type Locale } from '@/i18n/routing';
import { DETAIL_SLUGS, type DetailSlug } from '@/data/menu';
import { dishDetails } from '@/data/dish-content';
import { getBreadcrumbSchema, getFAQSchema, getMenuItemSchema, getWebPageSchema } from '@/lib/structured-data';
import { hreflangLanguages } from '@/lib/i18n-alternates';
import { SITE_URL, SITE_NAME } from '@/lib/constants';
import BreadcrumbNav from '@/components/shared/BreadcrumbNav';
import FactsTable from '@/components/shared/FactsTable';
import FaqList from '@/components/shared/FaqList';
import SectionHeading from '@/components/shared/SectionHeading';
import Reveal from '@/components/shared/Reveal';
import { InkVillage } from '@/components/brand/LabelArt';
import { ArrowRight } from 'lucide-react';

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of routing.locales) {
    for (const slug of DETAIL_SLUGS) {
      params.push({ locale, slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const dish = dishDetails[slug as DetailSlug];
  if (!dish) return {};

  return {
    title: tr(locale, dish.metaTitle),
    description: tr(locale, dish.metaDescription),
    openGraph: {
      title: tr(locale, dish.metaTitle),
      description: tr(locale, dish.metaDescription),
      type: 'website',
      locale: isLocale(locale) ? ogLocale[locale] : 'ko_KR',
      siteName: SITE_NAME,
      url: `${SITE_URL}/${locale}/menu/${slug}`,
      images: [
        {
          url: dish.image,
          width: 1100,
          height: 1100,
          alt: tr(locale, dish.imageAlt),
        },
      ],
    },
    alternates: {
      canonical: `/${locale}/menu/${slug}`,
      languages: hreflangLanguages(`/menu/${slug}`),
    },
  };
}

export default async function DishDetailPage({ params }: Props) {
    const { locale, slug } = await params;
  setRequestLocale(locale);
  const { t, loc } = await tx(locale);

  const dish = loc(dishDetails[slug as DetailSlug]);
  if (!dish) notFound();

  const url = `${SITE_URL}/${locale}/menu/${slug}`;
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: t('홈'), url: `${SITE_URL}/${locale}` },
    { name: t('메뉴'), url: `${SITE_URL}/${locale}/menu` },
    { name: dish.name, url },
  ]);
  const menuItemSchema = getMenuItemSchema({
    name: dish.name,
    description: dish.summary,
    price: dish.primaryPrice,
    image: dish.image,
    url,
  });
  const webPageSchema = getWebPageSchema({
    locale,
    name: dish.metaTitle,
    description: dish.metaDescription,
    path: `/menu/${slug}`,
  });
  const faqSchema = dish.faqs.length > 0 ? getFAQSchema(dish.faqs) : null;

  const otherDishes = loc(
    DETAIL_SLUGS.filter((s) => s !== slug)
      .slice(0, 3)
      .map((s) => dishDetails[s]),
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, menuItemSchema, webPageSchema, ...(faqSchema ? [faqSchema] : [])]),
        }}
      />

      <main className="pb-20 lg:pb-28">
        {/* 상품 머리: 큰 사진 + 이름·가격·요약 */}
        <section className="sb-container pt-8 lg:pt-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="sb-media aspect-[4/5] lg:sticky lg:top-24">
                <Image
                  src={dish.image}
                  alt={dish.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="sb-kenburns object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 lg:py-6">
              <BreadcrumbNav
                align="start"
                items={[{ label: t('홈'), href: '/' }, { label: t('메뉴'), href: '/menu' }, { label: dish.name }]}
              />
              <p className="sb-kicker mt-10 animate-rise">{dish.servingLabel}</p>
              <h1 className="sb-display sb-h1 mt-4 animate-rise">{dish.name}</h1>
              <p className="mt-3 text-[1rem] text-muted">{dish.subName}</p>
              <p className="mt-6 font-display text-[1.75rem] text-ink">{dish.priceLabel}</p>
              <p className="sb-lead mt-6">{dish.summary}</p>
              <ul className="mt-7 flex flex-wrap gap-2" aria-label={t("주요 재료")}>
                {dish.ingredients.map((ing) => (
                  <li key={ing} className="rounded-full bg-cream px-3.5 py-1.5 text-[0.875rem] text-ink-soft">
                    {ing}
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/location" className="sb-btn sb-btn-primary">{t('오시는 길 확인하기')}</Link>
                <Link href="/menu" className="sb-btn sb-btn-outline">{t('전체 메뉴판 보기')}</Link>
              </div>

              <div className="mt-14 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-cream p-6">
                  <h2 className="text-[1.0625rem] font-semibold text-ink">{t('맛과 조리 특징')}</h2>
                  <ul className="mt-4 space-y-2.5">
                    {dish.tasteNotes.map((note) => (
                      <li key={note} className="flex gap-3 text-[0.9375rem] leading-[1.7] text-ink-soft">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-moon" aria-hidden />
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl bg-moon-pale p-6">
                  <h2 className="text-[1.0625rem] font-semibold text-ink">{t('이런 분께 추천합니다')}</h2>
                  <ul className="mt-4 space-y-2.5">
                    {dish.recommendedFor.map((rec) => (
                      <li key={rec} className="flex gap-3 text-[0.9375rem] leading-[1.7] text-ink-soft">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-meok" aria-hidden />
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 메뉴 이야기 & 페어링 */}
        <section className="sb-container sb-section" aria-labelledby="dish-story">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="flex flex-col overflow-hidden rounded-[1.5rem] bg-cream lg:col-span-7">
              <div className="p-7 sm:p-10 lg:p-14">
                <p className="sb-kicker">Story</p>
                <h2 id="dish-story" className="sb-display mt-4 text-[1.875rem] sm:text-[2.25rem]">
                  성북동양조장의 {dish.name} 이야기
                </h2>
                <div className="mt-6 space-y-4">
                  {dish.whySpecial.map((p) => (
                    <p key={p} className="sb-lead">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
              <InkVillage decorative sizes="(max-width: 1024px) 100vw, 58vw" className="mt-auto opacity-60" />
            </div>
            <div className="flex flex-col gap-6 lg:col-span-5">
              {dish.secondaryImage && (
                <div className="sb-media aspect-[4/3]">
                  <Image
                    src={dish.secondaryImage}
                    alt={dish.secondaryImageAlt ?? ''}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="sb-parallax scale-[1.16] object-cover"
                  />
                </div>
              )}
              <div className="hanji-texture flex-1 rounded-[1.5rem] p-7 sm:p-10">
                <p className="sb-kicker">Pairing Note</p>
                <h3 className="sb-display mt-3 text-[1.625rem]">{t('추천 페어링')}</h3>
                <p className="mt-4 text-[0.98rem] leading-[1.8] text-ink-soft">{dish.pairingNote}</p>
                <ul className="mt-6 space-y-2">
                  {dish.pairingLinks.map((lnk) => (
                    <li key={lnk.href}>
                      <Link href={lnk.href} className="sb-link">
                        {lnk.label}
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <FactsTable
              id="dish-facts"
              title={fill(t('{name} 한눈에 보기'), { name: dish.name })}
              rows={[
                { label: t('가격'), value: dish.priceLabel },
                { label: t('구성 · 인원'), value: dish.servingLabel },
                { label: t('주요 재료'), value: dish.ingredients.join(', ') },
                { label: t('추천 페어링'), value: dish.pairingNote },
                { label: t('판매처'), value: t('성북동양조장 (서울 성북구 성북로 64) · 매일 11:00–22:00') },
              ]}
            />
          </div>
        </section>

        {/* FAQ */}
        {dish.faqs.length > 0 && (
          <section className="sb-container pb-20 lg:pb-28" aria-labelledby="dish-faq">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <SectionHeading id="dish-faq" kicker="FAQ" title={fill(t('{name} 자주 묻는 질문'), { name: dish.name })} align="left" />
              </div>
              <div className="lg:col-span-8">
                <FaqList items={dish.faqs} />
              </div>
            </div>
          </section>
        )}

        {/* 함께 보면 좋은 메뉴 */}
        <section className="border-t border-line pt-20 lg:pt-28" aria-labelledby="related-dishes">
          <div className="sb-container">
            <SectionHeading id="related-dishes" kicker="More Dishes" title={t("함께 많이 찾는 대표 메뉴")} />
            <Reveal className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
              {otherDishes.map((item, i) => (
                <Link
                  key={item.slug}
                  href={`/menu/${item.slug}`}
                  className="sb-rv sb-zoom block text-center"
                  style={{ '--d': i } as React.CSSProperties}
                >
                  <div className="sb-media aspect-[4/5]">
                    <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 1024px) 50vw, 33vw" className="object-cover" />
                  </div>
                  <h3 className="mt-5 font-display text-[1.125rem] leading-snug text-ink sm:text-[1.375rem]">{item.name}</h3>
                  <p className="mt-1.5 text-[0.9375rem] font-semibold text-moon-deep">{item.priceLabel}</p>
                </Link>
              ))}
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}
