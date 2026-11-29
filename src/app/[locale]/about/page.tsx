import { tx } from '@/content/localize';
import type { Metadata } from 'next';
import Image from 'next/image';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { routing, isLocale, ogLocale, type Locale } from '@/i18n/routing';
import { businessInfo } from '@/data/business-info';
import { makgeolliData } from '@/data/makgeolli-data';
import { getBreadcrumbSchema, getWebPageSchema } from '@/lib/structured-data';
import { hreflangLanguages } from '@/lib/i18n-alternates';
import { SITE_URL, SITE_NAME } from '@/lib/constants';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';
import Reveal from '@/components/shared/Reveal';
import { InkVillage, Moon } from '@/components/brand/LabelArt';
import { ArrowRight } from 'lucide-react';

type Props = {
  params: Promise<{ locale: string }>;
};

const PROMISES = [
  {
    kicker: '01 · 든든한 한 끼',
    title: '셀프바 밥·반찬 무제한',
    body: '주인장이 학생·직장인 시절 밥을 넉넉히 챙겨 먹지 못했던 기억 때문에 1인 1메뉴 주문 시 밥과 반찬을 눈치 보지 않고 무제한으로 드실 수 있게 했습니다.',
    image: '/images/space/seongbukdong-brewery-interior-selfbar.jpg',
    alt: '밥과 반찬을 덜어 먹는 성북동양조장 셀프바',
  },
  {
    kicker: '02 · 편안한 공간',
    title: '와이파이 없는 대화의 시간',
    body: '매장에 와이파이를 두지 않았습니다. 휴대폰 화면 대신 함께 온 사람과 눈을 맞추며 막걸리 한 잔과 식사를 편히 즐기는 공간을 지향합니다.',
    image: '/images/space/seongbukdong-brewery-interior-seats.jpg',
    alt: '원목 테이블과 의자가 놓인 성북동양조장 좌석',
  },
  {
    kicker: '03 · 솔직한 피드백',
    title: '맛있으면 이웃에게, 부족하면 주인에게',
    body: '음식이 맛있으면 이웃에게 알려주시고, 음식이 입에 맞지 않거나 아쉬운 점이 있다면 매장에 바로 말씀해 주세요. 식은 음식도 언제든 다시 데워 드립니다.',
    image: '/images/space/seongbukdong-brewery-interior-blackboard.jpg',
    alt: '성북동양조장 실내 칠판과 테이블',
  },
];

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
  const { t, loc } = await tx(locale);
  const title = t('양조장 이야기 | 택대리네 성북동양조장 1.8평 양조장 스토리');
  const description =
    t('대학로 혜화도담 항아리에서 시작해 성북동 1.8평 소규모 양조장으로 자리 잡은 성북동양조장 이야기. 아스파탐 없는 9도 막걸리와 택대리네 공간 철학을 소개합니다.');

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      locale: isLocale(locale) ? ogLocale[locale] : 'ko_KR',
      siteName: SITE_NAME,
      url: `${SITE_URL}/${locale}/about`,
    },
    alternates: {
      canonical: `/${locale}/about`,
      languages: hreflangLanguages('/about'),
    },
  };
}

export default async function AboutPage({ params }: Props) {
    const { locale } = await params;
  setRequestLocale(locale);
  const { t, loc } = await tx(locale);
  const info = loc(businessInfo);

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: t('홈'), url: `${SITE_URL}/${locale}` },
    { name: t('양조장 이야기'), url: `${SITE_URL}/${locale}/about` },
  ]);
  const webPageSchema = getWebPageSchema({
    locale,
    name: t('택대리네 성북동양조장 이야기'),
    description: t('세상에서 가장 작은 1.8평 양조장 성북동양조장의 탄생 배경과 택대리네 공간 철학.'),
    path: '/about',
  });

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
          breadcrumbs={[{ label: t('홈'), href: '/' }, { label: t('양조장 이야기') }]}
          kicker="Our Story"
          title={t("택대리네 성북동양조장 이야기")}
          lead={t("음식도 중요하지만 좋은 공간을 제공하는 곳을 만들고자 합니다. 세상에서 가장 작은 1.8평 양조장에서 빚은 막걸리와 든든한 한식이 있는 성북동양조장의 시작을 전합니다.")}
          image="/images/space/seongbukdong-brewery-interior-window.jpg"
          imageAlt={t("구리 펜던트 조명과 큰 창이 있는 성북동양조장 홀")}
        />

        <section className="sb-container sb-section" aria-labelledby="origin-heading">
          <Reveal className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="sb-rv lg:col-span-6">
              <p className="sb-kicker">From Hyehwa to Seongbuk</p>
              <h2 id="origin-heading" className="sb-display sb-h2 mt-4">{t('혜화도담에서')}<br />{t('성북동 1.8평 양조장으로')}</h2>
              <div className="mt-6 space-y-4">
                {makgeolliData.houseBrew.originStory.map((p) => (
                  <p key={p} className="sb-lead">
                    {p}
                  </p>
                ))}
                <p className="sb-lead">{t('성북동막걸리는 아스파탐을 사용하지 않고 쌀, 정수된 아리수, 성북동의 공기, 시간, 누룩으로만 빚어냅니다. 화려한 첨가물 대신 한 잔을 마셨을 때 부드럽고 깔끔하게 떨어지는 기본기에 집중합니다.')}</p>
              </div>
              <Link href="/makgeolli" className="sb-btn sb-btn-primary mt-8">{t('성북동막걸리 9도 자세히 보기')}<ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <div className="sb-rv grid grid-cols-5 gap-4 lg:col-span-6" style={{ '--d': 1 } as React.CSSProperties}>
              <div className="sb-media col-span-3 aspect-[3/4]">
                <Image
                  src="/images/brewery/seongbukdong-brewery-fermentation-tanks.jpg"
                  alt={t("성북동양조장 1.8평 양조장 내부 95L 발효조")}
                  fill
                  sizes="(max-width: 1024px) 60vw, 28vw"
                  className="sb-parallax scale-[1.16] object-cover"
                />
              </div>
              <div className="col-span-2 mt-20 space-y-4">
                <div className="sb-media aspect-[3/4]">
                  <Image
                    src="/images/brewery/seongbukdong-brewery-bottling-valves.jpg"
                    alt={t("발효조 밸브와 병입 설비")}
                    fill
                    sizes="(max-width: 1024px) 40vw, 18vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 한지 위 수묵 마을: 성북동에 자리 잡은 이야기 */}
        <section className="hanji-texture relative overflow-hidden pt-20 lg:pt-28" aria-label={t("성북동양조장의 바람")}>
          <Moon className="absolute right-[10%] top-14 w-12 sm:w-16" />
          <Reveal className="sb-container text-center">
            <p className="sb-rv mx-auto max-w-3xl font-display text-[1.625rem] leading-[1.6] text-ink sm:text-[2.25rem]">{t('“더 좋은 공기와 공간을 찾아 성북동에 자리 잡았습니다. 배불리 먹고, 편히 머물다 가는 동네 양조장이고 싶습니다.”')}</p>
            <p className="sb-rv mt-6 text-[0.9375rem] text-muted" style={{ '--d': 1 } as React.CSSProperties}>{t('택대리네 성북동양조장')}</p>
          </Reveal>
          <Reveal className="mx-auto mt-6 max-w-5xl px-4">
            <div className="sb-rv-ink sb-parallax-soft">
              <InkVillage decorative />
            </div>
          </Reveal>
        </section>

        {/* 운영 철학 */}
        <section className="sb-container sb-section" aria-labelledby="promise-heading">
          <SectionHeading id="promise-heading" kicker="Our Promise" title={t("성북동양조장을 운영하는 택대리네의 약속")} />
          <Reveal className="mt-14 grid gap-x-6 gap-y-14 md:grid-cols-3">
            {loc(PROMISES).map((p, i) => (
              <article key={p.title} className="sb-rv sb-zoom" style={{ '--d': i } as React.CSSProperties}>
                <div className="sb-media aspect-[4/5]">
                  <Image src={p.image} alt={p.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                </div>
                <p className="mt-6 text-[0.8125rem] font-semibold text-moon-deep">{p.kicker}</p>
                <h3 className="mt-2 font-display text-[1.5rem] leading-snug text-ink">{p.title}</h3>
                <p className="mt-3 text-[0.98rem] leading-[1.8] text-ink-soft">{p.body}</p>
              </article>
            ))}
          </Reveal>
        </section>

        {/* 택대리네 자매 매장 & 원산지 */}
        <section className="bg-paper-deep sb-section" aria-labelledby="sister-heading">
          <div className="sb-container">
            <SectionHeading
              id="sister-heading"
              kicker="Taekdaeri Family"
              title={t("택대리네 함께하는 공간들")}
              lead={t("각 매장은 지역의 분위기에 맞춰 제공하는 음식과 서비스가 상이합니다.")}
            />
            <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {info.sisterStores.map((store) => (
                <li key={store.name} className="rounded-2xl bg-cream p-6">
                  <p className="font-display text-[1.25rem] text-ink">{store.name}</p>
                  <p className="mt-1 text-[0.8125rem] font-semibold text-moon-deep">{store.area}</p>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{store.dishes}</p>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-[1.5rem] bg-cream p-7 sm:p-10">
              <h2 className="sb-display text-[1.75rem] sm:text-[2rem]">{t('원산지 표시')}</h2>
              <dl className="mt-6 grid grid-cols-2 gap-x-8 sm:grid-cols-3">
                {info.origins.map((row) => (
                  <div key={row.item} className="border-b border-line py-3">
                    <dt className="text-[0.8125rem] text-muted">{row.item}</dt>
                    <dd className="mt-0.5 font-medium text-ink">{row.origin}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-3">
              <Link href="/menu" className="sb-btn sb-btn-primary">{t('전체 메뉴판 보기')}</Link>
              <Link href="/visit" className="sb-btn sb-btn-outline">{t('방문 안내 보기')}</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
