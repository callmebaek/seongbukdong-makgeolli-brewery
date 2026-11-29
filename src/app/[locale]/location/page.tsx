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
import GoogleMapEmbed from '@/components/maps/GoogleMapEmbed';
import { ArrowUpRight, Phone } from 'lucide-react';

type Props = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
  const { t, loc } = await tx(locale);
  const title = t('오시는 길 · 주차 · 한성대입구역 도보 안내 | 성북동양조장');
  const description =
    t('서울 성북구 성북로 64 1층 성북동양조장 오시는 길. 4호선 한성대입구역 5번 출구 도보 11분(635m), 6번 출구 성북02·03 마을버스, 인근 성북동길 공영주차장 및 네이버·카카오·구글 지도 링크.');

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      locale: isLocale(locale) ? ogLocale[locale] : 'ko_KR',
      siteName: SITE_NAME,
      url: `${SITE_URL}/${locale}/location`,
    },
    alternates: {
      canonical: `/${locale}/location`,
      languages: hreflangLanguages('/location'),
    },
  };
}

export default async function LocationPage({ params }: Props) {
    const { locale } = await params;
  setRequestLocale(locale);
  const { t, loc } = await tx(locale);
  const info = loc(businessInfo);

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: t('홈'), url: `${SITE_URL}/${locale}` },
    { name: t('오시는 길'), url: `${SITE_URL}/${locale}/location` },
  ]);
  const webPageSchema = getWebPageSchema({
    locale,
    name: t('성북동양조장 오시는 길 및 주차 안내'),
    description: t('서울 성북구 성북로 64 1층 성북동양조장 위치, 한성대입구역 도보·버스 안내 및 인근 공영주차장 정보.'),
    path: '/location',
  });

  const addressRows = [
    { label: t('도로명 주소'), value: info.address.street },
    { label: t('지번 · 우편번호'), value: `${info.address.lotAddress} (우 ${info.address.postalCode})` },
    { label: t('영문 주소'), value: info.address.streetEn },
    {
      label: t('전화번호'),
      value: fill(t('{phone} (안심번호 {safety})'), {
        phone: info.contact.phoneDisplay,
        safety: info.contact.safetyPhone,
      }),
    },
    {
      label: t('영업시간'),
      value: `${fill(t('매일 {open}–{close}'), { open: info.hours.daily.open, close: info.hours.daily.close })} · ${fill(t('브레이크타임 {start}–{end} · 라스트오더 {last}'), { start: info.hours.daily.breakStart, end: info.hours.daily.breakEnd, last: info.hours.daily.lastOrder })}`,
    },
  ];

  const mapLinks = [
    { label: t('네이버 플레이스'), href: info.links.naverPlace },
    { label: t('카카오맵'), href: info.links.kakaoMap },
    { label: t('구글 지도'), href: info.links.googleMaps },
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
          breadcrumbs={[{ label: t('홈'), href: '/' }, { label: t('오시는 길') }]}
          kicker="Location & Directions"
          title={t("성북동양조장 오시는 길")}
          lead={`${fill(t('{street} (지번: {lot}, 우편번호 {postal})'), { street: info.address.street, lot: info.address.lotAddress, postal: info.address.postalCode })} · ${t('4호선 한성대입구역 5번 출구 도보 11분 (635m)')}`}
        >
          <a href={`tel:${info.contact.phone}`} className="sb-btn sb-btn-primary">
            <Phone className="h-4 w-4" aria-hidden />
            {info.contact.phoneDisplay}
          </a>
          {mapLinks.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="sb-btn sb-btn-outline">
              {l.label}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          ))}
        </PageHero>

        <section className="sb-container mt-12 lg:mt-16">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <GoogleMapEmbed showLinks={false} heightClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[34rem]" />
            </div>
            <div className="rounded-[1.5rem] bg-cream p-7 sm:p-10 lg:col-span-5">
              <h2 className="sb-display text-[1.75rem] sm:text-[2rem]">{t('주소 및 연락처')}</h2>
              <dl className="mt-6 divide-y divide-line border-y border-line">
                {addressRows.map((r) => (
                  <div key={r.label} className="grid grid-cols-[6.5rem_1fr] gap-4 py-4">
                    <dt className="text-[0.875rem] font-semibold text-ink">{r.label}</dt>
                    <dd className="text-[0.9375rem] leading-relaxed text-ink-soft">{r.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="sb-media mt-6 aspect-[16/9]">
                <Image
                  src="/images/space/seongbukdong-brewery-exterior-corner.jpg"
                  alt={t("적벽돌 건물 1층 성북동양조장 입구")}
                  fill
                  sizes="(max-width: 1024px) 100vw, 35vw"
                  className="object-cover object-[50%_65%]"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="sb-container mt-6" aria-label={t("대중교통과 주차")}>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[1.5rem] bg-cream p-7 sm:p-10">
              <h2 className="sb-display text-[1.75rem] sm:text-[2rem]">{t('대중교통 안내')}</h2>
              <ol className="mt-6 space-y-6">
                <li className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-meok font-display text-white">1</span>
                  <div>
                    <h3 className="font-semibold text-ink">{t('지하철 도보 이용')}</h3>
                    <p className="mt-1.5 text-[0.9375rem] leading-[1.75] text-ink-soft">{t('4호선 한성대입구역 5번 출구로 나와 성북동(성북로) 방면으로 약 635m 직진하시면 적벽돌 건물 1층 성북동양조장이 보입니다. (도보 약 11분)')}</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-moon-light font-display text-ink">2</span>
                  <div>
                    <h3 className="font-semibold text-ink">{t('마을버스 이용')}</h3>
                    <p className="mt-1.5 text-[0.9375rem] leading-[1.75] text-ink-soft">{info.nearestStation.busInfoKo}</p>
                  </div>
                </li>
              </ol>
            </div>

            <div className="rounded-[1.5rem] bg-moon-pale p-7 sm:p-10">
              <h2 className="sb-display text-[1.75rem] sm:text-[2rem]">{t('주차 안내')}</h2>
              <p className="mt-5 text-[0.98rem] leading-[1.8] text-ink-soft">{info.parking.noteKo}</p>
              <ul className="mt-6 space-y-3">
                {info.parking.nearbyLots.map((lot) => (
                  <li key={lot.name} className="rounded-2xl bg-cream/80 p-5">
                    <p className="font-display text-[1.125rem] text-ink">{lot.name}</p>
                    <p className="mt-1 text-[0.8125rem] font-semibold text-moon-deep">{lot.address}</p>
                    <p className="mt-1.5 text-[0.875rem] leading-relaxed text-ink-soft">{lot.note}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <Link href="/menu" className="sb-btn sb-btn-primary">{t('메뉴판 먼저 보기')}</Link>
            <Link href="/makgeolli" className="sb-btn sb-btn-outline">{t('성북동막걸리 9도 안내')}</Link>
          </div>
        </section>
      </main>
    </>
  );
}
