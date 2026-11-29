import { tx } from '@/content/localize';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { routing, isLocale, ogLocale, type Locale } from '@/i18n/routing';
import { businessInfo } from '@/data/business-info';
import { getBreadcrumbSchema, getWebPageSchema } from '@/lib/structured-data';
import { hreflangLanguages } from '@/lib/i18n-alternates';
import { SITE_URL, SITE_NAME } from '@/lib/constants';
import PageHero from '@/components/shared/PageHero';
import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';

type Props = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
  const { t, loc } = await tx(locale);
  const title = t('문의 · 전화 · 단체 방문 안내 | 성북동양조장');
  const description =
    t('성북동양조장 매장 전화(02-742-1008, 안심번호 0507-1468-1008), 주소(서울 성북구 성북로 64 1층), 영업시간 및 네이버 플레이스·카카오맵·구글 지도 공식 채널 안내.');

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      locale: isLocale(locale) ? ogLocale[locale] : 'ko_KR',
      siteName: SITE_NAME,
      url: `${SITE_URL}/${locale}/contact`,
    },
    alternates: {
      canonical: `/${locale}/contact`,
      languages: hreflangLanguages('/contact'),
    },
  };
}

export default async function ContactPage({ params }: Props) {
    const { locale } = await params;
  setRequestLocale(locale);
  const { t, loc } = await tx(locale);
  const info = loc(businessInfo);

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: t('홈'), url: `${SITE_URL}/${locale}` },
    { name: t('문의'), url: `${SITE_URL}/${locale}/contact` },
  ]);
  const webPageSchema = getWebPageSchema({
    locale,
    name: t('성북동양조장 문의 및 연락처'),
    description: t('성북동양조장 매장 전화, 주소, 영업시간 및 공식 외부 지도 링크.'),
    path: '/contact',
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
          breadcrumbs={[{ label: t('홈'), href: '/' }, { label: t('문의') }]}
          kicker="Contact"
          title={t("성북동양조장 문의 안내")}
          lead={t("단체 좌석 확인, 포장 문의, 영업일 확인 등은 매장 유선 전화로 가장 빠르게 안내받으실 수 있습니다.")}
        />

        <section className="sb-container mt-14 lg:mt-20" aria-label={t("연락처")}>
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-[1.5rem] bg-meok p-8 text-white sm:p-10 lg:col-span-7">
              <div>
                <Phone className="h-6 w-6 text-moon" aria-hidden />
                <h2 className="mt-5 font-display text-[1.5rem] text-white/80">{t('전화 문의')}</h2>
                <a
                  href={`tel:${info.contact.phone}`}
                  className="mt-2 block font-display text-[2.75rem] leading-none tracking-tight text-white hover:text-moon-light sm:text-[3.75rem]"
                >
                  {info.contact.phoneDisplay}
                </a>
                <p className="mt-5 text-[0.9375rem] text-white/70">
                  네이버 안심번호{' '}
                  <a href={`tel:${info.contact.safetyPhoneTel}`} className="font-semibold text-white hover:text-moon-light">
                    {info.contact.safetyPhone}
                  </a>
                </p>
              </div>
              <p className="mt-10 border-t border-white/15 pt-5 text-[0.875rem] leading-relaxed text-white/60">{t('피크 식사 시간(12:00–13:30, 18:30–20:00)에는 연결이 다소 지연될 수 있습니다.')}</p>
            </div>

            <div className="rounded-[1.5rem] bg-cream p-8 sm:p-10 lg:col-span-5">
              <Clock className="h-6 w-6 text-moon-deep" aria-hidden />
              <h2 className="sb-display mt-5 text-[1.75rem]">{t('영업시간')}</h2>
              <dl className="mt-6 divide-y divide-line border-y border-line text-[0.9375rem]">
                <div className="flex justify-between gap-4 py-3.5">
                  <dt className="text-ink-soft">{t('영업')}</dt>
                  <dd className="font-semibold text-ink">{t('매일 11:00 – 22:00')}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3.5">
                  <dt className="text-ink-soft">{t('브레이크타임')}</dt>
                  <dd className="font-semibold text-ink">15:00 – 17:00</dd>
                </div>
                <div className="flex justify-between gap-4 py-3.5">
                  <dt className="text-ink-soft">{t('라스트오더')}</dt>
                  <dd className="font-semibold text-ink">21:00</dd>
                </div>
              </dl>
              <p className="mt-4 text-[0.875rem] text-muted">{info.hours.closedDaysKo}</p>
            </div>
          </div>

          <div className="mt-6 grid items-center gap-8 rounded-[1.5rem] bg-moon-pale p-8 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <MapPin className="h-6 w-6 text-moon-deep" aria-hidden />
              <h2 className="sb-display mt-5 text-[1.75rem]">{t('매장 위치 및 공식 채널')}</h2>
              <p className="mt-4 text-[1rem] leading-relaxed text-ink-soft">
                {info.address.street}
                <br />
                <span className="text-[0.875rem] text-muted">
                  지번: {info.address.lotAddress} · 우 {info.address.postalCode}
                </span>
              </p>
            </div>
            <div className="flex flex-wrap gap-2 lg:col-span-6 lg:justify-end">
              <a href={info.links.naverPlace} target="_blank" rel="noopener noreferrer" className="sb-btn sb-btn-primary">{t('네이버 플레이스')}<ExternalLink className="h-4 w-4" aria-hidden />
              </a>
              <a href={info.links.kakaoMap} target="_blank" rel="noopener noreferrer" className="sb-btn sb-btn-light">{t('카카오맵')}<ExternalLink className="h-4 w-4" aria-hidden />
              </a>
              <a
                href={info.links.googleBusinessProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="sb-btn sb-btn-light"
              >{t('구글 비즈니스 프로필')}<ExternalLink className="h-4 w-4" aria-hidden />
              </a>
              <Link href="/location" className="sb-btn sb-btn-light">{t('상세 길찾기 · 주차')}</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
