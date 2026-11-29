import { tx } from '@/content/localize';
import type { Metadata } from 'next';
import Image from 'next/image';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { routing, isLocale, ogLocale, type Locale } from '@/i18n/routing';
import { menuSections, formatKrw, type MenuCategoryId, type MenuTag } from '@/data/menu';
import { businessInfo } from '@/data/business-info';
import { getBreadcrumbSchema, getWebPageSchema } from '@/lib/structured-data';
import { hreflangLanguages } from '@/lib/i18n-alternates';
import { SITE_URL, SITE_NAME } from '@/lib/constants';
import PageHero from '@/components/shared/PageHero';
import Reveal from '@/components/shared/Reveal';
import { ArrowRight } from 'lucide-react';

type Props = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
  const { t, loc } = await tx(locale);
  const title = t('메뉴판 및 가격 | 성북동양조장 (성북동막걸리 · 김치찜 · 제육볶음 · 언양불고기)');
  const description =
    t('성북동양조장 공식 메뉴판. 성북동막걸리 9도(7,000원~), 언양식 바싹 불고기(33,000원), 김치찜(23,000원~), 제육볶음(24,000원), 낙지볶음, 백골뱅이, 평일점심 1인 메뉴(11,000원~), 포장안내 및 원산지 표시.');

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      locale: isLocale(locale) ? ogLocale[locale] : 'ko_KR',
      siteName: SITE_NAME,
      url: `${SITE_URL}/${locale}/menu`,
    },
    alternates: {
      canonical: `/${locale}/menu`,
      languages: hreflangLanguages('/menu'),
    },
  };
}

const TAG_META: Record<MenuTag, { label: string; style: string }> = {
  'house-brew': { label: '직접 양조', style: 'bg-meok text-white' },
  signature: { label: '대표', style: 'bg-moon-light text-ink' },
  popular: { label: '인기', style: 'bg-paper-deep text-ink' },
  spicy: { label: '매움', style: 'bg-chili/10 text-chili' },
  'mild-spicy': { label: '약간매움', style: 'bg-moon-pale text-chili' },
  'non-spicy': { label: '안매움', style: 'bg-emerald-50 text-emerald-800' },
  'weekday-lunch': { label: '평일점심', style: 'bg-chili text-white' },
  addon: { label: '추가메뉴', style: 'bg-paper-deep text-muted' },
};

type Shot = { src: string; alt: string; label: string };

/** 카테고리마다 벤토 한 판: 큰 사진 1장 + 작은 사진 2장 */
const SECTION_META: Record<MenuCategoryId, { kicker: string; short: string; main: Shot; side: [Shot, Shot] }> = {
  'house-makgeolli': {
    kicker: 'House Makgeolli',
    short: '성북동막걸리',
    main: { src: '/images/menu/seongbukdong-makgeolli-9.jpg', alt: '라벨을 붙인 성북동막걸리 9도', label: '9도 생막걸리' },
    side: [
      { src: '/images/menu/seongbukdong-makgeolli-hangari.jpg', alt: '성북동막걸리 항아리 1200ml', label: '항아리 1200ml' },
      { src: '/images/menu/seongbukdong-makgeolli-dondekman.jpg', alt: '성북동막걸리 돈데크만 1000ml', label: '돈데크만 1000ml' },
    ],
  },
  dishes: {
    kicker: 'Korean Dishes',
    short: '요리',
    main: { src: '/images/menu/kimchi-jjim-medium.jpg', alt: '묵은지 통전지 김치찜 중(3인)', label: '김치찜' },
    side: [
      { src: '/images/menu/eonyang-crispy-bulgogi.jpg', alt: '언양식 바싹 불고기', label: '언양식 바싹 불고기' },
      { src: '/images/menu/nakji-bokkeum.jpg', alt: '낙지볶음', label: '낙지볶음' },
    ],
  },
  'weekday-lunch': {
    kicker: 'Weekday Lunch',
    short: '평일 점심',
    main: { src: '/images/menu/weekday-lunch-kimchi-jjim.jpg', alt: '평일 점심 1인 김치찜', label: '1인 김치찜' },
    side: [
      { src: '/images/menu/weekday-lunch-jeyuk.jpg', alt: '평일 점심 1인 제육볶음', label: '1인 제육볶음' },
      { src: '/images/space/seongbukdong-brewery-interior-selfbar.jpg', alt: '밥·반찬 무제한 셀프바', label: '셀프바 무제한' },
    ],
  },
  'curated-alcohol': {
    kicker: 'Curated Alcohol',
    short: '전국 엄선 주류',
    main: { src: '/images/menu/golmok-makgeolli.jpg', alt: '예산 골목막걸리 750ml', label: '골목막걸리' },
    side: [
      { src: '/images/menu/gimpo-makgeolli.jpg', alt: '김포막걸리 750ml', label: '김포막걸리' },
      { src: '/images/menu/songmyeongseop-makgeolli.jpg', alt: '이달의 막걸리 예시 송명섭 생막걸리', label: '이달의 막걸리' },
    ],
  },
  drinks: {
    kicker: 'Soft Drinks',
    short: '음료',
    main: { src: '/images/menu/icheon-rice-sikhye.jpg', alt: '이천쌀 식혜 350ml', label: '이천쌀 식혜' },
    side: [
      { src: '/images/menu/non-alcoholic-beer.jpg', alt: '무알콜 맥주', label: '무알콜 맥주' },
      { src: '/images/menu/soft-drinks.jpg', alt: '콜라·제로콜라·사이다', label: '음료수' },
    ],
  },
};

export default async function MenuPage({ params }: Props) {
    const { locale } = await params;
  setRequestLocale(locale);
  const { t, loc } = await tx(locale);
  const sections = loc(menuSections);
  const info = loc(businessInfo);
  const sectionMeta = loc(SECTION_META);
  const tagMeta = loc(TAG_META);

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: t('홈'), url: `${SITE_URL}/${locale}` },
    { name: t('메뉴'), url: `${SITE_URL}/${locale}/menu` },
  ]);
  const webPageSchema = getWebPageSchema({
    locale,
    name: t('성북동양조장 메뉴판 및 가격'),
    description: t('성북동양조장 9도 성북동막걸리와 김치찜·제육볶음·언양식 바싹 불고기·평일 점심 전체 메뉴 안내.'),
    path: '/menu',
  });

  const notices = [
    { label: t('셀프바 무제한'), value: info.policies.selfBar },
    { label: t('평일 점심 혜택'), value: info.policies.weekdayLunchMakgeolli },
    { label: t('점심 요리 주문'), value: info.policies.lunchMainOrder },
  ];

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
          breadcrumbs={[{ label: t('홈'), href: '/' }, { label: t('메뉴') }]}
          kicker="Official Menu"
          title={t("택대리네 성북동양조장 메뉴판")}
          lead={t("매장 실제 메뉴판과 동일한 구성·가격으로 안내합니다. 모든 메뉴는 HTML 텍스트로 제공되며 점심시간에도 요리 메뉴 주문이 가능합니다.")}
          image="/images/space/seongbukdong-brewery-interior-wide.jpg"
          imageAlt={t("펜던트 조명 아래 원목 테이블이 놓인 성북동양조장 실내 전경")}
        />

        <section className="sb-container mt-6" aria-label={t("매장 공통 안내")}>
          <dl className="grid gap-3 sm:grid-cols-3">
            {notices.map((n) => (
              <div key={n.label} className="rounded-2xl bg-cream px-6 py-5">
                <dt className="text-[0.8125rem] font-semibold text-moon-deep">{n.label}</dt>
                <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink">{n.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 스크롤해도 따라오는 카테고리 알약 */}
        <nav
          aria-label={t("메뉴 카테고리")}
          className="sticky top-[76px] z-30 mt-10 lg:top-[88px]"
        >
          <div className="sb-container">
            <ul className="mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-cream/95 p-1.5 shadow-[0_6px_24px_-14px_rgba(27,25,22,0.28)] ring-1 ring-ink/[0.05] backdrop-blur-md [scrollbar-width:none]">
              {sections.map((section) => (
                <li key={section.id} className="shrink-0">
                  <a
                    href={`#${section.id}`}
                    className="block whitespace-nowrap rounded-full px-4 py-2 text-[0.875rem] font-medium text-ink-soft transition-colors hover:bg-paper hover:text-ink"
                  >
                    {sectionMeta[section.id].short}
                  </a>
                </li>
              ))}
              <li className="shrink-0">
                <a
                  href="#takeout-guide"
                  className="block whitespace-nowrap rounded-full px-4 py-2 text-[0.875rem] font-medium text-ink-soft transition-colors hover:bg-paper hover:text-ink"
                >{t('포장 · 원산지')}</a>
              </li>
            </ul>
          </div>
        </nav>

        <div className="sb-container mt-12 space-y-24 lg:mt-16 lg:space-y-32">
          {sections.map((section, sIdx) => {
            const meta = sectionMeta[section.id];
            return (
              <section key={section.id} id={section.id} className="scroll-mt-40" aria-labelledby={`${section.id}-title`}>
                <Reveal className="grid gap-4 lg:h-[36rem] lg:grid-cols-12">
                  <div className="sb-rv flex flex-col justify-between rounded-[1.5rem] bg-moon-pale p-7 sm:p-10 lg:col-span-4">
                    <div>
                      <p className="sb-kicker">
                        {String(sIdx + 1).padStart(2, '0')} · {meta.kicker}
                      </p>
                      <h2 id={`${section.id}-title`} className="sb-display mt-4 text-[2rem] sm:text-[2.5rem]">
                        {section.title}
                      </h2>
                      <p className="mt-4 text-[0.98rem] leading-[1.75] text-ink-soft">{section.subtitle}</p>
                    </div>
                    {section.notice && (
                      <p className="mt-8 rounded-2xl bg-cream/70 px-4 py-3 text-[0.875rem] leading-relaxed text-ink">
                        ※ {section.notice}
                      </p>
                    )}
                  </div>
                  <div className="sb-rv sb-media aspect-[4/3] lg:col-span-5 lg:aspect-auto" style={{ '--d': 1 } as React.CSSProperties}>
                    <Image
                      src={meta.main.src}
                      alt={meta.main.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="sb-parallax scale-[1.16] object-cover"
                    />
                    <span className="absolute bottom-4 left-4 rounded-full bg-cream/90 px-3.5 py-1.5 text-[0.8125rem] font-semibold text-ink backdrop-blur-sm">
                      {meta.main.label}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 lg:col-span-3 lg:grid-cols-1">
                    {meta.side.map((shot, i) => (
                      <div
                        key={shot.src}
                        className="sb-rv sb-media aspect-square lg:aspect-auto"
                        style={{ '--d': i + 2 } as React.CSSProperties}
                      >
                        <Image src={shot.src} alt={shot.alt} fill sizes="(max-width: 1024px) 50vw, 22vw" className="object-cover" />
                        <span className="absolute bottom-3 left-3 rounded-full bg-cream/90 px-3 py-1 text-[0.75rem] font-semibold text-ink backdrop-blur-sm">
                          {shot.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </Reveal>

                <div className="mt-4 rounded-[1.5rem] bg-cream px-6 py-2 sm:px-10 lg:py-4">
                  <ul className="grid lg:grid-cols-2 lg:gap-x-14">
                    {section.items.map((item) => (
                      <li key={item.id} id={item.id} className="flex scroll-mt-40 gap-4 border-b border-line py-6 last:border-b-0 lg:[&:nth-last-child(2):nth-child(odd)]:border-b-0">
                        {item.image && (
                          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-paper-deep sm:h-24 sm:w-24">
                            <Image src={item.image} alt={item.imageAlt || item.name} fill sizes="96px" className="object-cover" />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="text-[1.0625rem] font-semibold leading-snug text-ink">
                              {item.detailSlug ? (
                                <Link href={`/menu/${item.detailSlug}`} className="hover:underline hover:underline-offset-4">
                                  {item.name}
                                </Link>
                              ) : (
                                item.name
                              )}
                            </h3>
                            <span className="shrink-0 font-display text-[1.125rem] text-ink">
                              {formatKrw(item.price, item.priceText, locale)}
                            </span>
                          </div>
                          {item.subLabel && <p className="mt-0.5 text-[0.8125rem] text-muted">{item.subLabel}</p>}
                          {item.tags.length > 0 && (
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {item.tags.map((tag) => (
                                <span key={tag} className={`rounded-full px-2.5 py-0.5 text-[0.6875rem] font-semibold ${tagMeta[tag].style}`}>
                                  {tagMeta[tag].label}
                                </span>
                              ))}
                            </div>
                          )}
                          <p className="mt-2.5 text-[0.9375rem] leading-[1.7] text-ink-soft">{item.description}</p>
                          {item.detailSlug && (
                            <Link href={`/menu/${item.detailSlug}`} className="sb-link mt-3 text-[0.875rem]">
                              {t("메뉴 상세 · 페어링 보기")}
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                            </Link>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            );
          })}

          {/* 포장 안내 & 원산지 표시 */}
          <section id="takeout-guide" className="grid scroll-mt-40 gap-4 md:grid-cols-2" aria-label={t("포장 안내와 원산지 표시")}>
            <div className="rounded-[1.5rem] bg-moon-pale p-7 sm:p-10">
              <h2 className="sb-display text-[1.75rem] sm:text-[2rem]">{t('포장 안내')}</h2>
              <ul className="mt-6 space-y-3 text-[0.98rem] leading-relaxed text-ink-soft">
                <li className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-moon" aria-hidden />{t('메인 메뉴 포장 가능 (밥만 제공)')}</li>
                <li className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-moon" aria-hidden />{t('남은 요리 포장 가능 (밥·반찬 불가 / 전자렌지 용기 1,000원, 비닐 무료)')}</li>
                <li className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-moon" aria-hidden />{t('시판 막걸리 포장 병당 1,000원 할인')}</li>
                <li className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-moon" aria-hidden />{t('성북동막걸리 9도: 주전자 또는 용기를 가져오시면 100ml당 1,000원에 담아드립니다. (병입 막걸리는 준비중입니다.)')}</li>
              </ul>
            </div>
            <div className="rounded-[1.5rem] bg-cream p-7 sm:p-10">
              <h2 className="sb-display text-[1.75rem] sm:text-[2rem]">{t('원산지 표시')}</h2>
              <dl className="mt-6 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                {info.origins.map((row) => (
                  <div key={row.item} className="flex justify-between gap-3 border-b border-line py-3 text-[0.9375rem]">
                    <dt className="text-muted">{row.item}</dt>
                    <dd className="text-right font-medium text-ink">{row.origin}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
