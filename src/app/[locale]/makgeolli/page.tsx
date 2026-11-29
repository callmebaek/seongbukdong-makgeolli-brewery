import { tx } from '@/content/localize';
import type { Metadata } from 'next';
import Image from 'next/image';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { routing, isLocale, ogLocale, type Locale } from '@/i18n/routing';
import { makgeolliData } from '@/data/makgeolli-data';
import { businessInfo } from '@/data/business-info';
import { getBreadcrumbSchema, getFAQSchema, getWebPageSchema } from '@/lib/structured-data';
import { hreflangLanguages } from '@/lib/i18n-alternates';
import { SITE_URL, SITE_NAME } from '@/lib/constants';
import BreadcrumbNav from '@/components/shared/BreadcrumbNav';
import SectionHeading from '@/components/shared/SectionHeading';
import FactsTable from '@/components/shared/FactsTable';
import FaqList from '@/components/shared/FaqList';
import Reveal from '@/components/shared/Reveal';
import { InkVillage, LabelPanel, Moon } from '@/components/brand/LabelArt';
import { ArrowRight } from 'lucide-react';

type Props = {
  params: Promise<{ locale: string }>;
};

const PAIRING_IMAGES: Record<string, { src: string; alt: string }> = {
  'kimchi-jjim': { src: '/images/menu/kimchi-jjim-small.jpg', alt: '묵은지와 국내산 통돼지전지로 끓인 김치찜' },
  'eonyang-bulgogi': { src: '/images/menu/eonyang-crispy-bulgogi.jpg', alt: '바싹 구운 언양식 불고기' },
  'jeyuk-bokkeum': { src: '/images/menu/jeyuk-bokkeum.jpg', alt: '불맛을 입힌 제육볶음' },
  'baek-golbaengi': { src: '/images/menu/baek-golbaengi.jpg', alt: '고춧가루 없이 새콤짭잘한 백골뱅이' },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
  const { t, loc } = await tx(locale);
  const title = t('성북동막걸리 9도 · 1.8평 양조장 & 김치찜 페어링 | 성북동양조장');
  const description =
    t('성북동·한성대입구역 1.8평 양조장에서 아스파탐 없이 쌀·정수된 아리수·누룩·시간만으로 빚은 9도 성북동막걸리. 한주전자(7,000원)·항아리(13,000원)·돈데크만(13,000원), 김치찜 페어링, 용기 지참 100ml당 1,000원 포장 안내.');

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      locale: isLocale(locale) ? ogLocale[locale] : 'ko_KR',
      siteName: SITE_NAME,
      url: `${SITE_URL}/${locale}/makgeolli`,
      images: [
        {
          url: '/images/brewery/seongbukdong-makgeolli-bottles-lineup.jpg',
          width: 2200,
          height: 1650,
          alt: t('성북동양조장에서 직접 빚은 9도 성북동막걸리'),
        },
      ],
    },
    alternates: {
      canonical: `/${locale}/makgeolli`,
      languages: hreflangLanguages('/makgeolli'),
    },
  };
}

export default async function MakgeolliPage({ params }: Props) {
    const { locale } = await params;
  setRequestLocale(locale);
  const { t, loc } = await tx(locale);
  const info = loc(businessInfo);
  const brew = loc(makgeolliData);

  const pageTitle = t('성북동막걸리 9도 · 1.8평 양조장 & 김치찜 페어링 | 성북동양조장');
  const pageDesc =
    t('성북동·한성대입구역 1.8평 양조장에서 아스파탐 없이 직접 빚은 9도 성북동막걸리와 김치찜·한식 페어링 가이드.');

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: t('홈'), url: `${SITE_URL}/${locale}` },
    { name: t('성북동막걸리'), url: `${SITE_URL}/${locale}/makgeolli` },
  ]);
  const webPageSchema = getWebPageSchema({
    locale,
    name: pageTitle,
    description: pageDesc,
    path: '/makgeolli',
  });
  const faqSchema = getFAQSchema([...brew.faqs]);

  const stats = [
    { label: t('알코올 도수'), value: '9.0%' },
    { label: t('양조장 규모'), value: t('1.8평') },
    { label: t('감미료'), value: t('무아스파탐') },
    { label: t('용기 포장'), value: t('100ml 1천원') },
  ];

  const labelFacts = [
    { label: t('제품'), value: t('성북동막걸리 · 탁주(살아 있는 생막걸리)') },
    { label: t('알코올 도수'), value: t('9% (ALC.9%) — 일반 시판 막걸리(6도)보다 진한 바디감') },
    { label: t('원재료'), value: t('평화미(국내산), 물(정수된 아리수), 국(누룩), 효모 · 밀 함유') },
    { label: t('감미료'), value: t('아스파탐 등 인공 감미료를 넣지 않습니다') },
    { label: t('양조'), value: `매장 안 ${brew.houseBrew.brewerySize} · ${brew.houseBrew.tanks}` },
    { label: t('보관'), value: t('10°C 이하 냉장 보관') },
    { label: t('구매처'), value: t('성북동양조장(서울 성북구 성북로 64)에서만 — 마트·온라인 판매 없음') },
    {
      label: t('용기 · 가격'),
      value: brew.vessels.map((v) => `${v.name.replace(t('성북동막걸리 9도 '), '')} ${v.volume} ${v.price}`).join(' · '),
    },
    { label: t('포장'), value: info.policies.makgeolliTakeout },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, webPageSchema, faqSchema]),
        }}
      />

      <main>
        {/* 1. 라벨을 펼친 듯한 히어로: 한지 · 세로 제목 · 금빛 달 · 수묵 마을 */}
        <section className="hanji-texture relative overflow-hidden" aria-labelledby="makgeolli-title">
          <div className="sb-container relative z-10 pt-8 lg:pt-12">
            <BreadcrumbNav items={[{ label: t('홈'), href: '/' }, { label: t('성북동막걸리') }]} align="start" />

            <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-7 lg:pt-6">
                <p className="sb-kicker animate-rise">House Craft Makgeolli · 1.8 Pyeong Brewery</p>
                <h1 id="makgeolli-title" className="sb-display mt-4 animate-rise text-[2.75rem] sm:text-[3.5rem] lg:text-[4.5rem]">{t('성북동막걸리 9도')}<span className="mt-3 block text-[1.25rem] leading-[1.5] text-ink-soft sm:text-[1.5rem] lg:text-[1.75rem]">{t('1.8평 양조장에서 아스파탐 없이 빚는 성북동 생막걸리')}</span>
                </h1>
                <p className="sb-lead mt-6 max-w-2xl animate-rise">{t('성북동양조장의 막걸리는 소규모 주류제조면허로 매장 안 1.8평 양조장에서 직접 빚어 오직 이곳 성북로 64 매장에서만 드실 수 있습니다. 인공 감미료인 아스파탐을 일절 넣지 않고 국내산 쌀, 정수된 아리수, 누룩, 성북동의 공기, 그리고 시간으로만 완성합니다.')}</p>
                <div className="mt-8 flex animate-rise flex-wrap gap-3">
                  <a href="#vessels" className="sb-btn sb-btn-primary">{t('용기와 가격 보기')}<ArrowRight className="h-4 w-4" aria-hidden />
                  </a>
                  <a href="#pairing" className="sb-btn sb-btn-outline">{t('김치찜 페어링')}</a>
                </div>
                <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
                  {stats.map((s) => (
                    <div key={s.label} className="rounded-2xl bg-cream/80 px-4 py-4 backdrop-blur-sm">
                      <dt className="text-[0.75rem] font-semibold text-muted">{s.label}</dt>
                      <dd className="mt-1 font-display text-[1.25rem] text-ink">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* 라벨의 세로 제목과 금빛 달 (장식) */}
              <div aria-hidden className="relative hidden min-h-[30rem] lg:col-span-5 lg:block">
                <div className="absolute left-[18%] top-0 flex items-start gap-6">
                  <span className="sb-vertical sb-display animate-rise text-[4.75rem] leading-none text-ink">성북동<span className="inline-block h-10 w-px" />막걸리</span>
                  <span className="sb-vertical sb-display mt-24 animate-rise text-[2.75rem] leading-none text-ink/40 [animation-delay:200ms]">성북동양조장</span>
                </div>
                <Moon className="absolute left-[62%] top-[54%] w-20" />
                <p className="absolute left-[60%] top-[70%] text-[0.8125rem] leading-[1.7] text-ink-soft">성북동의 시간과 이야기를<br />담아 느리게 빚었습니다.</p>
              </div>
            </div>
          </div>

          <Moon className="absolute right-6 top-24 w-14 sm:w-16 lg:hidden" />

          <div className="relative mx-auto -mt-2 max-w-[78rem] px-2 sm:px-6 lg:-mt-24">
            <div className="sb-parallax-soft">
              <InkVillage priority className="sb-ink-in" sizes="(max-width: 1248px) 100vw, 1248px" />
            </div>
          </div>
        </section>

        {/* 2. 라벨에 적힌 사실 그대로 */}
        <section className="sb-container sb-section">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8">
              <FactsTable id="makgeolli-facts" title={t("성북동막걸리 한눈에 보기")} rows={labelFacts} />
            </div>
            <div className="lg:sticky lg:top-24 lg:col-span-4">
              <div className="sb-media aspect-[4/5]">
                <Image
                  src="/images/brewery/seongbukdong-makgeolli-bottles-lineup.jpg"
                  alt={t("수묵화 성북동 마을 라벨을 붙인 성북동막걸리 병")}
                  fill
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className="sb-parallax scale-[1.16] object-cover object-[50%_75%]"
                />
              </div>
              <p className="mt-4 text-[0.875rem] leading-relaxed text-muted">{t('라벨의 수묵화는 성북동 언덕 마을과 그 위로 떠오른 달을 그렸습니다.')}</p>
            </div>
          </div>
        </section>

        {/* 3. 양조 이야기: 사진과 글이 번갈아 */}
        <section className="sb-container pb-20 lg:pb-28" aria-labelledby="brewing-story">
          <Reveal className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="sb-rv sb-media aspect-[4/5] lg:col-span-5">
              <Image
                src="/images/brewery/seongbukdong-brewery-fermentation-tanks.jpg"
                alt={t("성북동양조장 1.8평 양조장 내부 95L 탁주 발효조 3기")}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="sb-parallax scale-[1.16] object-cover"
              />
            </div>
            <div className="sb-rv lg:col-span-7" style={{ '--d': 1 } as React.CSSProperties}>
              <p className="sb-kicker">01 · Brewing Story</p>
              <h2 id="brewing-story" className="sb-display sb-h2 mt-4">{t('혜화도담 항아리에서')}<br />{t('성북동 1.8평 양조장까지')}</h2>
              <div className="mt-6 space-y-4">
                {brew.houseBrew.originStory.map((p) => (
                  <p key={p} className="sb-lead">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="mt-20 grid items-center gap-10 lg:mt-28 lg:grid-cols-12 lg:gap-16">
            <div className="sb-rv lg:order-2 lg:col-span-5">
              <div className="grid grid-cols-5 gap-4">
                <div className="sb-media col-span-3 aspect-[3/4]">
                  <Image
                    src="/images/brewery/seongbukdong-brewery-tasting-from-tank.jpg"
                    alt={t("발효조에서 성북동막걸리를 직접 추출해 점검하는 양조 과정")}
                    fill
                    sizes="(max-width: 1024px) 60vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="sb-media col-span-2 mt-16 aspect-[3/4]">
                  <Image
                    src="/images/brewery/seongbukdong-brewery-alcohol-measurement.jpg"
                    alt={t("성북동양조장 9도 막걸리 도수 및 상태 측정")}
                    fill
                    sizes="(max-width: 1024px) 40vw, 16vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="sb-rv lg:order-1 lg:col-span-7" style={{ '--d': 1 } as React.CSSProperties}>
              <p className="sb-kicker">{t('왜 단 하나의 하우스 막걸리일까요')}</p>
              <blockquote className="mt-5 font-display text-[1.5rem] leading-[1.6] text-ink sm:text-[1.875rem]">
                “{brew.houseBrew.whySingleBrew}”
              </blockquote>
            </div>
          </Reveal>
        </section>

        {/* 4. 재료와 맛 */}
        <section className="bg-paper-deep sb-section" aria-labelledby="ingredients-heading">
          <div className="sb-container">
            <SectionHeading
              id="ingredients-heading"
              kicker="02 · Ingredients & Tasting"
              title={t("쌀, 물, 누룩, 그리고 시간")}
              lead={t("성북동막걸리를 이루는 네 가지와, 9도 생막걸리의 맛을 다섯 단계로 표현한 테이스팅 노트입니다.")}
            />
            <Reveal as="ol" className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {brew.houseBrew.ingredients.map((ing, i) => (
                <li
                  key={ing.name}
                  className="sb-rv rounded-2xl bg-cream p-6 lg:p-7"
                  style={{ '--d': i } as React.CSSProperties}
                >
                  <span className="font-display text-[2rem] leading-none text-moon">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-5 text-[1.0625rem] font-semibold text-ink">{ing.name}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-[1.75] text-ink-soft">{ing.desc}</p>
                </li>
              ))}
            </Reveal>

            <div className="mt-6 rounded-[1.5rem] bg-cream p-6 sm:p-10 lg:p-14">
              <h3 className="sb-display text-[1.75rem] sm:text-[2.25rem]">{t('9도 테이스팅 노트')}</h3>
              <dl className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {brew.tastingProfile.map((item) => (
                  <div key={item.label}>
                    <dt className="flex items-baseline justify-between gap-2">
                      <span className="text-[0.9375rem] font-semibold text-ink">{item.label}</span>
                      <span className="text-[0.75rem] font-semibold tracking-[0.14em] text-muted uppercase">{item.enLabel}</span>
                    </dt>
                    <dd>
                      <p className="mt-3 font-display text-[2.5rem] leading-none text-ink">
                        {item.score}
                        <span className="text-[1.25rem] text-muted"> / 5</span>
                      </p>
                      <div className="mt-4 flex gap-1.5" aria-hidden>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <span key={n} className={`h-1.5 flex-1 rounded-full ${n <= item.score ? 'bg-moon' : 'bg-ink/10'}`} />
                        ))}
                      </div>
                      <p className="mt-4 text-[0.9375rem] leading-[1.7] text-ink-soft">{item.note}</p>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* 5. 용기 */}
        <section id="vessels" className="sb-container sb-section scroll-mt-24" aria-labelledby="vessels-heading">
          <SectionHeading
            id="vessels-heading"
            kicker="03 · Serving Vessels"
            title={t("자리와 인원에 맞춰 고르는 세 가지 용기")}
            lead={t("세 구성 모두 1.8평 양조장에서 직접 빚은 동일한 9도 성북동막걸리입니다.")}
          />
          <Reveal className="mt-14 grid gap-x-6 gap-y-14 md:grid-cols-3">
            {brew.vessels.map((vessel, i) => (
              <article key={vessel.id} className="sb-rv sb-zoom" style={{ '--d': i } as React.CSSProperties}>
                <div className="sb-media aspect-[4/5]">
                  <Image src={vessel.image} alt={vessel.imageAlt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="mt-6 flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-[1.5rem] leading-snug text-ink">{vessel.name.replace(t('성북동막걸리 9도 '), '')}</h3>
                  <p className="shrink-0 text-[1.0625rem] font-semibold text-ink">{vessel.price}</p>
                </div>
                <p className="mt-1 text-[0.875rem] font-semibold text-moon-deep">
                  {vessel.volume} · {vessel.recommendedFor}
                </p>
                <p className="mt-3 text-[0.9375rem] leading-[1.75] text-ink-soft">{vessel.description}</p>
              </article>
            ))}
          </Reveal>

          <div className="mt-16 grid gap-4 md:grid-cols-2">
            <div className="rounded-[1.5rem] bg-cream p-7 sm:p-10">
              <p className="sb-kicker">Takeout</p>
              <h3 className="sb-display mt-3 text-[1.625rem]">{t('주전자·용기 지참 시 100ml당 1,000원')}</h3>
              <p className="mt-4 text-[0.98rem] leading-[1.8] text-ink-soft">
                {info.policies.makgeolliTakeout} 시판 막걸리(김포·골목·개도 등)는 포장 시 병당 1,000원 할인해 드립니다.
              </p>
            </div>
            <div className="rounded-[1.5rem] bg-moon-pale p-7 sm:p-10">
              <p className="sb-kicker">Weekday Lunch</p>
              <h3 className="sb-display mt-3 text-[1.625rem]">{t('평일 점심 성북동막걸리 9도 1잔 무료 (요청 시)')}</h3>
              <p className="mt-4 text-[0.98rem] leading-[1.8] text-ink-soft">{t('평일 점심 식사(1인 제육볶음 11,000원 / 1인 김치찜 12,000원 또는 요리 메뉴) 주문 시 직원에게 말씀해 주시면 9도 성북동막걸리 한 잔을 무료로 내어드립니다.')}</p>
            </div>
          </div>
        </section>

        {/* 6. 페어링 */}
        <section id="pairing" className="border-t border-line bg-cream sb-section scroll-mt-24" aria-labelledby="pairing-heading">
          <div className="sb-container">
            <SectionHeading
              id="pairing-heading"
              kicker="04 · Kimchi-jjim & Korean Food Pairing"
              title={t("성북동막걸리와 김치찜·한식 페어링 가이드")}
              lead={t("성북동·한성대입구역에서 김치찜과 막걸리를 함께 찾으시는 분들을 위해 9도 성북동막걸리의 바디감과 가장 잘 어우러지는 메뉴 조합을 정리했습니다.")}
            />
            <Reveal className="mt-14 grid gap-6 md:grid-cols-2">
              {brew.pairingGuide.map((pair, i) => {
                const img = loc(PAIRING_IMAGES)[pair.dishId];
                return (
                  <article
                    key={pair.dishId}
                    className="sb-rv sb-zoom flex flex-col overflow-hidden rounded-[1.5rem] bg-paper"
                    style={{ '--d': i % 2 } as React.CSSProperties}
                  >
                    {img && (
                      <div className="relative aspect-[2/1] overflow-hidden">
                        <Image src={img.src} alt={img.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-6 sm:p-8">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-moon-pale px-3 py-1 text-[0.8125rem] font-semibold text-ink">{pair.tag}</span>
                        <span className="text-[0.9375rem] font-semibold text-ink">{pair.price}</span>
                      </div>
                      <h3 className="mt-4 font-display text-[1.5rem] leading-snug text-ink">{pair.dishName}</h3>
                      <p className="mt-3 text-[0.98rem] leading-[1.8] text-ink-soft">{pair.reason}</p>
                      <p className="mt-4 border-t border-line pt-4 text-[0.9375rem] leading-relaxed text-muted">
                        추천 팁: {pair.tip}
                      </p>
                      <Link href={pair.href} className="sb-link mt-6">
                        {t("메뉴 상세 보기")}
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </Reveal>
          </div>
        </section>

        {/* 7. 전국 엄선 막걸리 */}
        <section className="sb-container sb-section" aria-labelledby="curated-heading">
          <SectionHeading
            id="curated-heading"
            kicker="05 · Curated Regional Makgeolli"
            title={t("9도 성북동막걸리와 비교해 마시는 전국 엄선 막걸리")}
            lead={t("가벼운 6도 지역 막걸리를 함께 두어 도수와 지역별 차이를 비교하며 즐길 수 있습니다.")}
          />
          <Reveal className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
            {brew.curatedRegional.map((item, i) => (
              <article key={item.name} className="sb-rv sb-zoom" style={{ '--d': i } as React.CSSProperties}>
                <div className="sb-media aspect-[4/5]">
                  <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
                </div>
                <p className="mt-5 text-[0.8125rem] font-semibold text-moon-deep">{item.origin}</p>
                <h3 className="mt-1 font-display text-[1.25rem] leading-snug text-ink">{item.name}</h3>
                <p className="mt-1 text-[0.9375rem] font-semibold text-ink">{item.price}</p>
                <p className="mt-3 text-[0.9rem] leading-[1.7] text-ink-soft">{item.feature}</p>
              </article>
            ))}
          </Reveal>
        </section>

        {/* 8. 라벨 앞면을 그대로 옮긴 마무리 띠 */}
        <section className="hanji-texture overflow-hidden sb-section" aria-labelledby="label-closing">
          <div className="sb-container grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <div className="sb-rv mx-auto max-w-md">
                <LabelPanel className="aspect-[4/5] shadow-[0_30px_60px_-30px_rgba(27,25,22,0.35)] ring-1 ring-ink/[0.06]" />
              </div>
            </Reveal>
            <div className="lg:col-span-7">
              <p className="sb-kicker">{t('성북동 막걸리 이야기')}</p>
              <h2 id="label-closing" className="sb-display sb-h2 mt-4">{t('성북동의 시간과 이야기를')}<br />{t('담아 느리게 빚었습니다')}</h2>
              <p className="sb-lead mt-6 max-w-xl">{t('라벨 속 수묵화는 성북로를 따라 이어지는 언덕 마을과 그 위로 떠오른 금빛 달을 담았습니다. 성북동막걸리는 성북동양조장에서만 구매하실 수 있습니다.')}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/menu" className="sb-btn sb-btn-primary">{t('전체 메뉴판 보기')}</Link>
                <Link href="/location" className="sb-btn sb-btn-outline">{t('오시는 길 확인하기')}</Link>
              </div>
            </div>
          </div>
        </section>

        {/* 9. FAQ */}
        <section className="sb-container sb-section" aria-labelledby="makgeolli-faq">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <SectionHeading id="makgeolli-faq" kicker="FAQ" title={t("성북동막걸리 자주 묻는 질문")} align="left" />
              <Link href="/menu/kimchi-jjim" className="sb-btn sb-btn-outline mt-8">{t('김치찜 상세 보기')}<ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <div className="lg:col-span-8">
              <FaqList items={[...brew.faqs]} />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
