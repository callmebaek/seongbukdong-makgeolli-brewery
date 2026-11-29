import { blogPosts } from '@/data/blog-posts';
import { SITE_URL, SITE_NAME } from '@/lib/constants';

const FEED_LOCALE = 'ko';

export const dynamic = 'force-static';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const posts = [...blogPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const feedUrl = `${SITE_URL}/rss.xml`;
  const siteUrl = `${SITE_URL}/${FEED_LOCALE}`;
  const lastBuildDate = posts[0]
    ? new Date(posts[0].date).toUTCString()
    : new Date().toUTCString();

  const items = posts
    .map((post) => {
      const url = `${SITE_URL}/${FEED_LOCALE}/blog/${post.slug}`;
      const title = escapeXml(post.title);
      const description = escapeXml(post.excerpt);
      const pubDate = new Date(post.date).toUTCString();
      const image = `${SITE_URL}${post.image}`;
      return `    <item>
      <title>${title}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${description}</description>
      <category>${escapeXml(post.categoryLabel)}</category>
      <enclosure url="${escapeXml(image)}" type="image/jpeg" />
      <pubDate>${pubDate}</pubDate>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE_NAME} 블로그</title>
    <link>${siteUrl}</link>
    <description>성북동맛집, 한성대입구역맛집, 성북동한식, 성북동막걸리, 성북동데이트 — 1.8평 양조장 성북동양조장의 공식 기록.</description>
    <language>ko</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
