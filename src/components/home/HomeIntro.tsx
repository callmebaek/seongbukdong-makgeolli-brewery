import { fill, tx } from '@/content/localize';
import { businessInfo } from '@/data/business-info';
import Reveal from '@/components/shared/Reveal';
import BusinessHours from './BusinessHours';

/** 히어로 아래: 큰 한 문장 + 방문 전에 꼭 필요한 시간 카드 */
export default async function HomeIntro() {
  const { t, loc } = await tx();
  const h = businessInfo.hours.daily;
  const cards = [
    { label: t('영업시간'), value: fill(t('매일 {open}–{close}'), { open: h.open, close: h.close }) },
    { label: t('브레이크타임'), value: `${h.breakStart}–${h.breakEnd}` },
    { label: t('라스트오더'), value: h.lastOrder },
    { label: t('평일 점심'), value: t('막걸리 1잔 무료(요청 시)') },
  ];

  return (
    <section className="sb-container sb-section text-center" aria-label={t("성북동양조장 소개와 영업시간")}>
      <Reveal>
        <p className="sb-rv mx-auto max-w-4xl font-display text-[1.625rem] leading-[1.55] text-ink sm:text-[2.125rem] lg:text-[2.5rem]">
          {t("세상에서 가장 작은 1.8평 양조장에서 단 하나의 9도 막걸리를 빚고,")}
          <span className="text-muted"> {t("배불리 먹고 편히 머무는 한\u00a0끼를 차립니다.")}</span>
        </p>
        <div className="sb-rv mt-10" style={{ '--d': 1 } as React.CSSProperties}>
          <BusinessHours />
        </div>
        <dl className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-3 lg:grid-cols-4">
          {cards.map((c, i) => (
            <div
              key={c.label}
              className="sb-rv rounded-2xl bg-cream px-5 py-5"
              style={{ '--d': i + 2 } as React.CSSProperties}
            >
              <dt className="text-[0.8125rem] font-semibold text-muted">{c.label}</dt>
              <dd className="mt-1.5 font-display text-[1.125rem] text-ink sm:text-[1.25rem]">{c.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
