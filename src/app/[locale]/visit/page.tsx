import { fill, tx } from '@/content/localize';
import type { Metadata } from 'next';
import Image from 'next/image';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { routing, isLocale, ogLocale, type Locale } from '@/i18n/routing';
import { businessInfo } from '@/data/business-info';
import { getBreadcrumbSchema, getWebPageSchema } from '@/lib/structured-data';
import { hreflangLanguages } from '@/lib/i18n-alternates';
import { SITE_URL, SITE_NAME } from '@/lib/constants';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';
import FactsTable from '@/components/shared/FactsTable';
import Reveal from '@/components/shared/Reveal';
import BusinessHours from '@/components/home/BusinessHours';

type Props = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
  const { t, loc } = await tx(locale);
  const title = t('방문 안내 · 이용법 · 성북동 산책 코스 | 성북동양조장');
  const description =
    t('성북동양조장 영업시간(매일 11:00–22:00, 브레이크 15:00–17:00), 1인 1메뉴 셀프바 무제한, 평일 점심 막걸리 1잔 무료, 포장안내, 성북동 산책 명소 5곳 가이드.');

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      locale: isLocale(locale) ? ogLocale[locale] : 'ko_KR',
      siteName: SITE_NAME,
      url: `${SITE_URL}/${locale}/visit`,
    },
    alternates: {
      canonical: `/${locale}/visit`,
      languages: hreflangLanguages('/visit'),
    },
  };
}

export default async function VisitPage({ params }: Props) {
    const { locale } = await params;
  setRequestLocale(locale);
  const { t, loc } = await tx(locale);
  const info = loc(businessInfo);

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: t('홈'), url: `${SITE_URL}/${locale}` },
    { name: t('방문 안내'), url: `${SITE_URL}/${locale}/visit` },
  ]);
  const webPageSchema = getWebPageSchema({
    locale,
    name: t('성북동양조장 방문 안내 및 성북동 산책 코스'),
    description: t('영업시간, 셀프바·평일점심 혜택, 포장 규정, 예약 문의와 성북동 주변 산책 코스 안내.'),
    path: '/visit',
  });

  const guideCards = [
    {
      title: t('셀프바 · 점심 이용 혜택'),
      items: [
        info.policies.selfBar,
        info.policies.weekdayLunchMakgeolli,
        info.policies.lunchMainOrder,
        info.policies.reheatService,
      ],
      tone: 'bg-cream',
    },
    {
      title: t('막걸리 및 요리 포장 안내'),
      items: [info.policies.makgeolliTakeout, info.policies.foodTakeout, info.policies.bottleDiscount],
      tone: 'bg-moon-pale',
    },
    {
      title: t('예약 · 단체 · 매장 편의'),
      items: [
        info.reservations.noteKo,
        fill(t('{phone} (안심번호 {safety})'), {
          phone: info.contact.phoneDisplay,
          safety: info.contact.safetyPhone,
        }),
        info.policies.wifiNote,
        info.policies.dogWater,
      ],
      tone: 'bg-cream',
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, webPageSchema]),
        }}
      />

      <main>
        <PageHero
          breadcrumbs={[{ label: t('홈'), href: '/' }, { label: t('방문 안내') }]}
          kicker="Visit & Guide"
          title={t("성북동양조장 방문 안내")}
          lead={t("처음이시더라도 편하게 이용하실 수 있도록 영업시간, 셀프바·점심 혜택, 포장 규정과 성북동 산책 코스를 한 곳에 모았습니다.")}
          image="/images/space/seongbukdong-brewery-interior-dining.jpg"
          imageAlt={t("식사 중인 테이블이 놓인 성북동양조장 홀")}
        >
          <BusinessHours />
        </PageHero>

        <section className="sb-container sb-section">
          <FactsTable
            id="hours-heading"
            title={t("영업시간 및 브레이크타임")}
            rows={[
              { label: t('매일 영업'), value: `${info.hours.daily.open} – ${info.hours.daily.close}` },
              { label: t('브레이크타임'), value: `${info.hours.daily.breakStart} – ${info.hours.daily.breakEnd}` },
              { label: t('라스트오더'), value: `${info.hours.daily.lastOrder} (마감 1시간 전)` },
              { label: t('휴무일'), value: info.hours.closedDaysKo },
            ]}
          />

          <Reveal className="mt-6 grid gap-4 md:grid-cols-3">
            {guideCards.map((card, i) => (
              <div
                key={card.title}
                className={`sb-rv rounded-[1.5rem] p-7 sm:p-9 ${card.tone}`}
                style={{ '--d': i } as React.CSSProperties}
              >
                <h2 className="sb-display text-[1.5rem]">{card.title}</h2>
                <ul className="mt-5 space-y-3">
                  {card.items.map((it) => (
                    <li key={it} className="flex gap-3 text-[0.9375rem] leading-[1.7] text-ink-soft">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-moon" aria-hidden />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        </section>

        {/* 성북동 산책 추천 코스 */}
        <section className="bg-paper-deep sb-section" aria-labelledby="walk-heading">
          <div className="sb-container">
            <SectionHeading
              id="walk-heading"
              kicker="Seongbuk-dong Walking Route"
              title={t("함께 둘러보기 좋은 성북동 주변 명소")}
              lead={t("오후에 성북동의 미술관·박물관·성곽길을 산책한 뒤, 오후 5시 저녁 오픈에 맞춰 성북동양조장에서 식사와 막걸리로 마무리하는 코스를 추천합니다.")}
            />
            <Reveal as="ol" className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {info.nearbySpots.map((spot, i) => (
                <li key={spot.id} className="sb-rv sb-zoom" style={{ '--d': i % 3 } as React.CSSProperties}>
                  <div className="sb-media aspect-[4/3]">
                    <Image
                      src={spot.image}
                      alt={`${t('성북동양조장 주변 명소')} ${spot.name}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                    <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-cream/90 font-display text-[1rem] text-ink backdrop-blur-sm">
                      {i + 1}
                    </span>
                  </div>
                  <p className="mt-5 text-[0.8125rem] font-semibold text-moon-deep">{spot.category}</p>
                  <h3 className="mt-1 font-display text-[1.375rem] text-ink">{spot.name}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-[1.75] text-ink-soft">{spot.description}</p>
                </li>
              ))}
            </Reveal>

            <div className="mt-14 flex flex-wrap justify-center gap-3">
              <Link href="/location" className="sb-btn sb-btn-primary">{t('오시는 길 · 주차 정보 보기')}</Link>
              <Link href="/menu" className="sb-btn sb-btn-outline">{t('전체 메뉴판 보기')}</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
