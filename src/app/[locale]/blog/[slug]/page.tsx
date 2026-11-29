import { fill, tr, tx } from '@/content/localize';
import type { Metadata } from 'next';
import Image from 'next/image';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { routing, isLocale, ogLocale, type Locale } from '@/i18n/routing';
import { blogPosts, getPostBySlug, getRelatedPosts } from '@/data/blog-posts';
import { blogContent } from '@/data/blog-content';
import { getArticleSchema, getBreadcrumbSchema, getWebPageSchema } from '@/lib/structured-data';
import { hreflangLanguages } from '@/lib/i18n-alternates';
import { SITE_URL, SITE_NAME } from '@/lib/constants';
import BreadcrumbNav from '@/components/shared/BreadcrumbNav';
import { ArrowRight } from 'lucide-react';

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of routing.locales) {
    for (const post of blogPosts) {
      params.push({ locale, slug: post.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: `${tr(locale, post.title)} | ${tr(locale, '성북동양조장')}`,
    description: tr(locale, post.excerpt),
    openGraph: {
      title: tr(locale, post.title),
      description: tr(locale, post.excerpt),
      type: 'article',
      publishedTime: post.date,
      locale: isLocale(locale) ? ogLocale[locale] : 'ko_KR',
      siteName: SITE_NAME,
      url: `${SITE_URL}/${locale}/blog/${slug}`,
      images: [
        {
          url: post.image,
          width: 1200,
          height: 900,
          alt: tr(locale, post.imageAlt),
        },
      ],
    },
    alternates: {
      canonical: `/${locale}/blog/${slug}`,
      languages: hreflangLanguages(`/blog/${slug}`),
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
    const { locale, slug } = await params;
  setRequestLocale(locale);
  const { t, loc } = await tx(locale);

  const post = loc(getPostBySlug(slug));
  const content = loc(blogContent[slug]);
  if (!post || !content) notFound();

  const url = `${SITE_URL}/${locale}/blog/${slug}`;
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: t('홈'), url: `${SITE_URL}/${locale}` },
    { name: t('블로그'), url: `${SITE_URL}/${locale}/blog` },
    { name: post.title, url },
  ]);
  const articleSchema = getArticleSchema({
    title: post.title,
    description: post.excerpt,
    url,
    image: post.image,
    datePublished: post.date,
    dateModified: post.date,
    locale,
  });
  const webPageSchema = getWebPageSchema({
    locale,
    name: post.title,
    description: post.excerpt,
    path: `/blog/${slug}`,
  });

  const related = loc(getRelatedPosts(slug, 3));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, articleSchema, webPageSchema]),
        }}
      />

      <main className="pb-20 lg:pb-28">
        <article>
          <header className="sb-container pt-8 lg:pt-12">
            <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
              <BreadcrumbNav
                items={[{ label: t('홈'), href: '/' }, { label: t('블로그'), href: '/blog' }, { label: post.categoryLabel }]}
              />
              <p className="sb-kicker mt-10 animate-rise lg:mt-14">
                {post.categoryLabel} · #{post.targetKeyword}
              </p>
              <h1 className="sb-display mt-4 animate-rise text-[2rem] sm:text-[2.5rem] lg:text-[3rem]">{post.title}</h1>
              <p className="sb-lead mt-6 animate-rise">{post.excerpt}</p>
              <p className="mt-6 text-[0.875rem] text-muted">
                <time dateTime={post.date}>{post.date}</time>
                {' · '}
                {fill(t('읽는 시간 약 {min}분'), { min: post.readTime })}
                {' · '}
                {t('성북동양조장')}
              </p>
            </div>
            <div className="sb-media mx-auto mt-12 aspect-[4/3] max-w-5xl sm:aspect-[16/9] lg:mt-14">
              <Image src={post.image} alt={post.imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 1024px" className="object-cover" />
            </div>
          </header>

          <div className="sb-container mt-14 lg:mt-20">
            <div className="mx-auto max-w-[44rem]">
              <p className="hanji-texture rounded-[1.5rem] px-7 py-6 font-display text-[1.25rem] leading-[1.75] text-ink sm:px-9 sm:py-8">
                {content.intro}
              </p>

              <nav aria-label={t("목차")} className="mt-10 rounded-2xl bg-cream p-6">
                <p className="text-[0.8125rem] font-semibold text-muted">{t('목차')}</p>
                <ol className="mt-3 space-y-2">
                  {content.sections.map((section, i) => (
                    <li key={section.heading}>
                      <a href={`#s${i + 1}`} className="flex gap-3 text-[0.9375rem] text-ink-soft hover:text-ink">
                        <span className="font-display text-moon-deep">{String(i + 1).padStart(2, '0')}</span>
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="prose-sb mt-6">
                {content.sections.map((section, i) => (
                  <section key={section.heading}>
                    <h2 id={`s${i + 1}`}>{section.heading}</h2>
                    {section.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                    {section.bullets && (
                      <ul>
                        {section.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>

              {/* 관련 페이지 링크 */}
              <aside className="mt-14 rounded-[1.5rem] bg-moon-pale p-7 sm:p-9">
                <h2 className="sb-display text-[1.5rem]">{t('함께 확인하면 좋은 페이지')}</h2>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {content.relatedLinks.map((lnk) => (
                    <li key={lnk.href}>
                      <Link href={lnk.href} className="sb-btn sb-btn-light !min-h-10 !px-4 !text-[0.875rem]">
                        {lnk.label}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </div>
        </article>

        {/* 다른 글 */}
        <section className="sb-container mt-20 border-t border-line pt-16 lg:mt-28 lg:pt-20" aria-labelledby="more-posts">
          <div className="flex items-end justify-between gap-6">
            <h2 id="more-posts" className="sb-display text-[1.875rem] sm:text-[2.25rem]">{t('다른 글 읽기')}</h2>
            <Link href="/blog" className="sb-link">{t('전체 목록')}<ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-3">
            {related.map((item) => (
              <Link key={item.slug} href={`/blog/${item.slug}`} className="sb-zoom group block">
                <div className="sb-media aspect-[4/3]">
                  <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                </div>
                <p className="mt-5 text-[0.8125rem] font-semibold text-moon-deep">{item.categoryLabel}</p>
                <h3 className="mt-2 font-display text-[1.25rem] leading-snug text-ink group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.8125rem] text-muted">{item.date}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
