import Image from 'next/image';
import { tx } from '@/content/localize';
import { Link } from '@/i18n/navigation';
import { businessInfo } from '@/data/business-info';
import Reveal from '@/components/shared/Reveal';
import { ArrowRight } from 'lucide-react';

export default async function SeongbukWalk() {
  const { t, loc } = await tx();
  const spots = loc(businessInfo.nearbySpots);
  return (
    <section className="sb-container sb-section" aria-labelledby="seongbuk-walk-heading">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="sb-kicker">04 · Seongbuk-dong Local Walk</p>
          <h2 id="seongbuk-walk-heading" className="sb-display sb-h2 mt-4">
            {t('성북동 산책의 마지막 여정')}
          </h2>
          <p className="sb-lead mt-5">
            {t('미술관과 박물관, 한양도성 성곽길과 동네 서점이 모인 성북동을 천천히 거닌 뒤, 성북로 64 양조장에서 따뜻한 한식과 9도 생막걸리로 하루를 마무리해 보세요.')}
          </p>
        </div>
        <Link href="/blog/seongbukdong-date-course" className="sb-link shrink-0">
          {t('성북동 데이트 코스 자세히 읽기')}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      <Reveal className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-5">
        {spots.map((spot, i) => (
          <article key={spot.id} className="sb-rv sb-zoom" style={{ '--d': i } as React.CSSProperties}>
            <div className="sb-media aspect-[3/4]">
              <Image
                src={spot.image}
                alt={t('성북동양조장 주변 명소') + ' ' + spot.name}
                fill
                sizes="(max-width: 1024px) 50vw, 20vw"
                className="object-cover"
              />
            </div>
            <p className="mt-4 text-[0.8125rem] font-semibold text-moon-deep">{spot.category}</p>
            <h3 className="mt-1 font-display text-[1.25rem] leading-snug text-ink">{spot.name}</h3>
            <p className="mt-2 text-[0.875rem] leading-[1.7] text-ink-soft">{spot.description}</p>
          </article>
        ))}
      </Reveal>
    </section>
  );
}
