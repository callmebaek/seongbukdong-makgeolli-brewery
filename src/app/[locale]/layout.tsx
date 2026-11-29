import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { GoogleAnalytics } from '@next/third-parties/google';
import { fontVariables } from '@/lib/fonts';
import { hreflang, isLocale, ogLocale, routing, type Locale } from '@/i18n/routing';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MobileCTABar from '@/components/layout/MobileCTABar';
import {
  SITE_URL,
  SITE_NAME,
  GOOGLE_SITE_VERIFICATION,
  NAVER_SITE_VERIFICATION,
  GA_ID,
} from '@/lib/constants';
import { businessInfo } from '@/data/business-info';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Meta' });

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t('title'),
      template: '%s',
    },
    description: t('description'),
    openGraph: {
      title: t('ogTitle'),
      description: t('ogDescription'),
      type: 'website',
      locale: isLocale(locale) ? ogLocale[locale] : 'ko_KR',
      siteName: SITE_NAME,
      images: [
        {
          url: businessInfo.ogImage,
          width: 1200,
          height: 630,
          alt: t('ogTitle'),
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('ogTitle'),
      description: t('ogDescription'),
      images: [businessInfo.ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
    verification: {
      ...(GOOGLE_SITE_VERIFICATION ? { google: GOOGLE_SITE_VERIFICATION } : {}),
      ...(NAVER_SITE_VERIFICATION
        ? { other: { 'naver-site-verification': NAVER_SITE_VERIFICATION } }
        : {}),
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const tCommon = await getTranslations({ locale, namespace: 'Common' });
  const lang = isLocale(locale) ? locale : 'ko';

  return (
    <html lang={hreflang[lang]} className={`lang-${lang} antialiased ${fontVariables}`} data-scroll-behavior="smooth">
      <body className="flex min-h-screen flex-col bg-paper text-ink">
        <NextIntlClientProvider messages={messages}>
          <a
            href="#main"
            className="sr-only z-[60] rounded-full bg-meok px-4 py-2 text-sm text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            {tCommon('skip')}
          </a>
          <Header />
          <div id="main" className="flex-1">
            {children}
          </div>
          <Footer />
          <MobileCTABar />
        </NextIntlClientProvider>
      </body>
      {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
    </html>
  );
}
