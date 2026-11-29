import { fill, tx } from '@/content/localize';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { businessInfo } from '@/data/business-info';
import { blogPosts } from '@/data/blog-posts';
import GoogleMapEmbed from '@/components/maps/GoogleMapEmbed';
import SectionHeading from '@/components/shared/SectionHeading';
import Reveal from '@/components/shared/Reveal';
import { ArrowRight } from 'lucide-react';

export default async function MapPreview() {
  const { t, loc } = await tx();
  const info = loc(businessInfo);
  const recentPosts = loc(blogPosts).slice(0, 3);
  const facts = [
    {
      label: t('주소'),
      value: fill(t('{street} (지번 {lot}, 우 {postal})'), {
        street: info.address.street,
        lot: info.address.lotAddress,
        postal: info.address.postalCode,
      }),
    },
    { label: t('지하철'), value: t('4호선 한성대입구역 5번 출구 도보 11분 (635m)') },
    { label: t('마을버스'), value: t('한성대입구역 6번 출구 성북02·03 마을버스') },
    {
      label: t('전화'),
      value: fill(t('{phone} · 안심번호 {safety}'), {
        phone: info.contact.phoneDisplay,
        safety: info.contact.safetyPhone,
      }),
    },
  ];

  return (
    <>
      <section className="sb-container pb-20 lg:pb-28" aria-labelledby="map-preview-heading">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col rounded-[1.5rem] bg-cream p-6 sm:p-10 lg:col-span-5">
            <p className="sb-kicker">05 · Location</p>
            <h2 id="map-preview-heading" className="sb-display sb-h2 mt-4">
              {t("오시는 길")}
            </h2>
            <p className="sb-lead mt-5">
              {t("4호선 한성대입구역 5번 출구에서 성북로 방향으로 쭉 올라오시면 적벽돌 건물 1층 성북동양조장을 쉽게 찾으실 수 있습니다.")}
            </p>
            <dl className="mt-8 divide-y divide-line border-y border-line">
              {facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[5.5rem_1fr] gap-4 py-4">
                  <dt className="text-[0.875rem] font-semibold text-ink">{f.label}</dt>
                  <dd className="text-[0.9375rem] leading-relaxed text-ink-soft">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-8">
              <Link href="/location" className="sb-btn sb-btn-primary">
                {t("주차 · 교통 자세히 보기")}
              </Link>
              <a href={`tel:${businessInfo.contact.phone}`} className="sb-btn sb-btn-outline">
                {t("전화 문의")}
              </a>
            </div>
          </div>
          <div className="lg:col-span-7">
            <GoogleMapEmbed />
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-cream sb-section" aria-labelledby="journal-heading">
        <div className="sb-container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading id="journal-heading" kicker="Brewery Journal" title={t("성북동양조장 기록")} align="left" />
            <Link href="/blog" className="sb-link shrink-0">
              {t("전체 글 보기")}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <Reveal className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-3">
            {recentPosts.map((post, i) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="sb-rv sb-zoom group block"
                style={{ '--d': i } as React.CSSProperties}
              >
                <div className="sb-media aspect-[4/3]">
                  <Image src={post.image} alt={post.imageAlt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                </div>
                <p className="mt-5 text-[0.8125rem] font-semibold text-moon-deep">{post.categoryLabel}</p>
                <h3 className="mt-2 font-display text-[1.375rem] leading-snug text-ink group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                  {post.title}
                </h3>
                <p className="mt-3 line-clamp-2 text-[0.9375rem] leading-relaxed text-ink-soft">{post.excerpt}</p>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
