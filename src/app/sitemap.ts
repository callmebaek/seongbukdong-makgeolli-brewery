import { hreflang, locales, routing, type Locale } from '@/i18n/routing';
import { blogPosts } from '@/data/blog-posts';
import { DETAIL_SLUGS } from '@/data/menu';
import { SITE_URL } from '@/lib/constants';
import type { MetadataRoute } from 'next';

type PageConfig = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
  // 실제 게시·수정 시점을 아는 페이지(블로그)에만 lastModified를 부여합니다.
  lastModified?: Date;
};

const newestPostDate = blogPosts.reduce<string | undefined>(
  (newest, post) => (!newest || post.date > newest ? post.date : newest),
  undefined
);

const staticPages: PageConfig[] = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/makgeolli', changeFrequency: 'weekly', priority: 0.95 },
  { path: '/menu', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.75 },
  { path: '/visit', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/location', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/gallery', changeFrequency: 'monthly', priority: 0.65 },
  { path: '/faq', changeFrequency: 'monthly', priority: 0.75 },
  {
    path: '/blog',
    changeFrequency: 'weekly',
    priority: 0.8,
    ...(newestPostDate ? { lastModified: new Date(newestPostDate) } : {}),
  },
  { path: '/contact', changeFrequency: 'yearly', priority: 0.5 },
  { path: '/privacy', changeFrequency: 'yearly', priority: 0.3 },
];

const pages: PageConfig[] = [
  ...staticPages,
  ...DETAIL_SLUGS.map(
    (slug): PageConfig => ({
      path: `/menu/${slug}`,
      changeFrequency: 'monthly',
      priority: 0.85,
    })
  ),
  ...blogPosts.map(
    (post): PageConfig => ({
      path: `/blog/${post.slug}`,
      changeFrequency: 'monthly',
      priority: 0.7,
      lastModified: new Date(post.date),
    })
  ),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const page of pages) {
    const pagePath = page.path === '/' ? '' : page.path;

    const languages: Record<string, string> = {
      'x-default': `${SITE_URL}/${routing.defaultLocale}${pagePath}`,
    };
    for (const locale of locales) {
      languages[hreflang[locale as Locale]] = `${SITE_URL}/${locale}${pagePath}`;
    }

    for (const locale of locales) {
      entries.push({
        url: `${SITE_URL}/${locale}${pagePath}`,
        ...(page.lastModified ? { lastModified: page.lastModified } : {}),
        changeFrequency: page.changeFrequency,
        priority: page.priority,
        alternates: { languages },
      });
    }
  }

  return entries;
}
