import { fill, tx } from '@/content/localize';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { getAllMenuItems, getFeaturedMenuItems, formatKrw } from '@/data/menu';
import { businessInfo } from '@/data/business-info';
import SectionHeading from '@/components/shared/SectionHeading';
import Reveal from '@/components/shared/Reveal';
import { ArrowRight } from 'lucide-react';

export default async function FeaturedDishes() {
  const { t, loc, locale } = await tx();
  const info = loc(businessInfo);
  const featured = loc(getFeaturedMenuItems()).filter((item) => item.category === 'dishes');
  const buchujeon = loc(getAllMenuItems()).find((item) => item.id === 'buchujeon');
  const dishes = buchujeon ? [...featured, buchujeon] : featured;

  const bigCards = [
    {
      kicker: 'Weekday Lunch',
      title: t('평일 점심 1인 제육볶음 · 김치찜'),
      body: fill(t('제육볶음 11,000원, 김치찜 12,000원. {bar} · 요청 시 9도 성북동막걸리 한 잔을 무료로 드립니다.'), {
        bar: info.policies.selfBar,
      }),
      image: '/images/menu/weekday-lunch-kimchi-jjim.jpg',
      alt: t('성북동양조장 평일 점심 1인 김치찜과 셀프바 밥·반찬'),
      href: '/menu#weekday-lunch',
      cta: t('점심 메뉴 확인하기'),
    },
    {
      kicker: 'Makgeolli Takeout',
      title: t('주전자 들고 오시면 막걸리를 담아 드려요'),
      body: fill(t('{takeout}. 병입 막걸리는 준비 중이며, 성북동막걸리는 성북동양조장에서만 맛보실 수 있습니다.'), {
        takeout: info.policies.makgeolliTakeout,
      }),
      image: '/images/menu/seongbukdong-makgeolli-9.jpg',
      alt: t('주전자에 담긴 9도 성북동막걸리와 막걸리 사발'),
      href: '/menu#takeout-guide',
      cta: t('포장 안내 보기'),
    },
  ];

  return (
    <>
      <section className="sb-container sb-section" aria-labelledby="featured-dishes-heading">
        <SectionHeading
          id="featured-dishes-heading"
          kicker="02 · Korean Dining & Pairing"
          title={t("막걸리를 돋보이게 하는 대표 한식 요리")}
          lead={t("점심시간에도 모든 요리 메뉴를 주문하실 수 있으며, 1인 1메뉴 주문 시 셀프바에서 밥과 반찬을 무제한으로 이용하실 수 있습니다.")}
        />

        <Reveal className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:mt-16 lg:grid-cols-3 lg:gap-y-14">
          {dishes.map((dish, i) => (
            <Link
              key={dish.id}
              href={dish.detailSlug ? `/menu/${dish.detailSlug}` : `/menu#${dish.category}`}
              className="sb-rv sb-zoom group block text-center"
              style={{ '--d': i % 3 } as React.CSSProperties}
            >
              <div className="sb-media aspect-[4/5]">
                {dish.image && (
                  <Image
                    src={dish.image}
                    alt={dish.imageAlt || dish.name}
                    fill
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                )}
              </div>
              <h3 className="mt-5 font-display text-[1.125rem] leading-snug text-ink sm:text-[1.375rem]">{dish.name}</h3>
              <p className="mt-1.5 text-[0.9375rem] font-semibold text-moon-deep">{formatKrw(dish.price, dish.priceText, locale)}</p>
            </Link>
          ))}
        </Reveal>

        <div className="mt-14 flex justify-center">
          <Link href="/menu" className="sb-btn sb-btn-primary">
            {t("전체 메뉴판 보기 (평일 점심 · 주류 포함)")}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>

      <section className="sb-container pb-20 lg:pb-28" aria-label={t("평일 점심과 막걸리 포장")}>
        <Reveal className="grid gap-x-6 gap-y-14 lg:grid-cols-2">
          {bigCards.map((c, i) => (
            <article key={c.title} className="sb-rv" style={{ '--d': i } as React.CSSProperties}>
              <Link href={c.href} className="sb-zoom group block">
                <div className="sb-media aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]">
                  <Image src={c.image} alt={c.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(15_14_13/0)_45%,rgb(15_14_13/0.72)_100%)]"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9">
                    <p className="sb-kicker !text-moon-light">{c.kicker}</p>
                    <h2 className="mt-3 font-display text-[1.75rem] leading-[1.3] text-white sm:text-[2.25rem]">{c.title}</h2>
                  </div>
                </div>
              </Link>
              <p className="sb-lead mt-6 max-w-xl">{c.body}</p>
              <Link href={c.href} className="sb-btn sb-btn-moon mt-6">
                {c.cta}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </article>
          ))}
        </Reveal>
      </section>
    </>
  );
}
