import { tx } from '@/content/localize';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { routing, isLocale, ogLocale, type Locale } from '@/i18n/routing';
import { businessInfo } from '@/data/business-info';
import { getBreadcrumbSchema, getWebPageSchema } from '@/lib/structured-data';
import { hreflangLanguages } from '@/lib/i18n-alternates';
import { SITE_URL, SITE_NAME } from '@/lib/constants';
import PageHero from '@/components/shared/PageHero';

type Props = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
  const { t, loc } = await tx(locale);
  const title = t('개인정보처리방침 | 성북동양조장');
  const description = t('성북동양조장 공식 웹사이트 개인정보처리방침 및 쿠키 사용 안내.');

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      locale: isLocale(locale) ? ogLocale[locale] : 'ko_KR',
      siteName: SITE_NAME,
      url: `${SITE_URL}/${locale}/privacy`,
    },
    alternates: {
      canonical: `/${locale}/privacy`,
      languages: hreflangLanguages('/privacy'),
    },
  };
}

export default async function PrivacyPage({ params }: Props) {
    const { locale } = await params;
  setRequestLocale(locale);
  const { t, loc } = await tx(locale);
  const info = loc(businessInfo);

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: t('홈'), url: `${SITE_URL}/${locale}` },
    { name: t('개인정보처리방침'), url: `${SITE_URL}/${locale}/privacy` },
  ]);
  const webPageSchema = getWebPageSchema({
    locale,
    name: t('개인정보처리방침'),
    description: t('성북동양조장 공식 웹사이트 개인정보처리방침.'),
    path: '/privacy',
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
          breadcrumbs={[{ label: t('홈'), href: '/' }, { label: t('개인정보처리방침') }]}
          kicker="Privacy Policy"
          title={t("개인정보처리방침")}
          lead={t("시행일: 2026년 11월 28일")}
        />

        <article className="sb-container mt-12 lg:mt-16">
          <div className="prose-sb mx-auto max-w-[44rem] rounded-[1.5rem] bg-cream px-7 py-4 sm:px-10 sm:py-6">
            <section>
              <h2>{t('1. 개인정보의 수집 및 이용')}</h2>
              <p>{t('성북동양조장 공식 웹사이트는 회원가입이나 온라인 결제 기능을 운영하지 않으며, 별도의 개인정보를 서버에 저장하지 않습니다. 전화 문의 시 통화 연결을 위해 이용자가 직접 발신하는 정보 외에는 수집하지 않습니다.')}</p>
            </section>

            <section>
              <h2>{t('2. 쿠키 및 접속 통계')}</h2>
              <p>{t('이용자의 언어 설정 유지를 위해 브라우저 쿠키(`NEXT_LOCALE`)를 사용할 수 있으며, 사이트 품질 개선을 위해 Google Analytics 등 익명 방문 통계 도구가 연동될 수 있습니다. 이용자는 브라우저 설정에서 쿠키 저장을 거부할 수 있습니다.')}</p>
            </section>

            <section>
              <h2>{t('3. 외부 링크 안내')}</h2>
              <p>{t('본 웹사이트에는 네이버 플레이스, 카카오맵, 구글 지도 등 외부 서비스 링크가 포함되어 있으며, 외부 사이트의 개인정보 처리에 대해서는 해당 서비스의 정책이 적용됩니다.')}</p>
            </section>

            <section>
              <h2>{t('4. 문의처')}</h2>
              <p>
                상호: {info.name.fullKo} · 주소: {info.address.street} · 전화:{' '}
                {info.contact.phoneDisplay}
              </p>
            </section>
          </div>
        </article>
      </main>
    </>
  );
}
