import { tx } from '@/content/localize';
import type { Metadata } from 'next';
import Image from 'next/image';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { routing, isLocale, ogLocale, type Locale } from '@/i18n/routing';
import { blogPosts } from '@/data/blog-posts';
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
  const title = t('블로그 · 성북동맛집 · 한성대입구역 한식 · 막걸리 기록 | 성북동양조장');
  const description =
    t('성북동양조장이 직접 기록하는 성북동맛집 가이드, 한성대입구역 오시는 길, 1.8평 양조장 9도 성북동막걸리 이야기, 김치찜·제육볶음과 성북동 데이트 코스 안내.');

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      locale: isLocale(locale) ? ogLocale[locale] : 'ko_KR',
      siteName: SITE_NAME,
      url: `${SITE_URL}/${locale}/blog`,
    },
    alternates: {
      canonical: `/${locale}/blog`,
      languages: hreflangLanguages('/blog'),
      types: {
        'application/rss+xml': '/rss.xml',
      },
    },
  };
}

export default async function BlogIndexPage({ params }: Props) {
    const { locale } = await params;
  setRequestLocale(locale);
  const { t, loc } = await tx(locale);
  const posts = loc(blogPosts);

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: t('홈'), url: `${SITE_URL}/${locale}` },
    { name: t('블로그'), url: `${SITE_URL}/${locale}/blog` },
  ]);
  const webPageSchema = getWebPageSchema({
    locale,
    name: t('성북동양조장 블로그'),
    description:
      t('성북동맛집, 한성대입구역맛집, 성북동한식, 성북동막걸리, 성북동데이트에 관한 성북동양조장의 공식 기록.'),
    path: '/blog',
  });
  const [featured, ...rest] = posts;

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
          breadcrumbs={[{ label: t('홈'), href: '/' }, { label: t('블로그') }]}
          kicker="Brewery Journal"
          title={t("성북동양조장 블로그")}
          lead={t("1.8평 양조장에서 막걸리를 빚고 한식을 준비하며, 손님들이 자주 물어보시는 성북동·한성대입구역 방문 정보와 메뉴 이야기를 직접 정리해 기록합니다.")}
        />

        <section className="sb-container mt-14 lg:mt-20" aria-label={t("글 목록")}>
          {featured && (
            <Link href={`/blog/${featured.slug}`} className="sb-zoom group grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
              <div className="sb-media aspect-[4/3] lg:col-span-7">
                <Image
                  src={featured.image}
                  alt={featured.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-5">
                <p className="sb-kicker">
                  {featured.categoryLabel} · <time dateTime={featured.date}>{featured.date}</time>
                </p>
                <h2 className="sb-display mt-4 text-[1.875rem] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-8 sm:text-[2.25rem]">
                  {featured.title}
                </h2>
                <p className="sb-lead mt-5">{featured.excerpt}</p>
                <span className="sb-link mt-6">
                  글 읽기 ({featured.readTime}분)
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </div>
            </Link>
          )}

          <Reveal className="mt-20 grid gap-x-6 gap-y-14 border-t border-line pt-16 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post, i) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="sb-rv sb-zoom group block"
                style={{ '--d': i % 3 } as React.CSSProperties}
              >
                <div className="sb-media aspect-[4/3]">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-5 flex items-center justify-between text-[0.8125rem]">
                  <span className="font-semibold text-moon-deep">{post.categoryLabel}</span>
                  <time dateTime={post.date} className="text-muted">
                    {post.date}
                  </time>
                </p>
                <h2 className="mt-2 font-display text-[1.375rem] leading-snug text-ink group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                  {post.title}
                </h2>
                <p className="mt-3 line-clamp-3 text-[0.9375rem] leading-relaxed text-ink-soft">{post.excerpt}</p>
              </Link>
            ))}
          </Reveal>
        </section>
      </main>
    </>
  );
}
