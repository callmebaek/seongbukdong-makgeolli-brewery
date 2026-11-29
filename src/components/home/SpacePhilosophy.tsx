import { tx } from '@/content/localize';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import SectionHeading from '@/components/shared/SectionHeading';
import Reveal from '@/components/shared/Reveal';
import { ArrowRight } from 'lucide-react';

const PILLARS = [
  {
    title: '1인 1메뉴 셀프바 밥·반찬 무제한',
    body: '주인장이 학생·직장인 시절 밥을 넉넉히 먹지 못했던 기억에서 시작했습니다. 1인 1메뉴를 주문하시면 밥과 반찬을 눈치 보지 않고 편하게 드실 수 있습니다.',
  },
  {
    title: '평일 점심 막걸리 1잔 & 용기 포장',
    body: '평일 점심에 요청하시면 9도 성북동막걸리 한 잔을 무료로 드립니다. 주전자나 용기를 가져오시면 100ml당 1,000원에 막걸리를 담아드립니다.',
  },
  {
    title: '와이파이 없는 대화의 공간',
    body: '음식도 중요하지만 좋은 공간을 제공하는 것을 목표로 합니다. 와이파이 대신 함께 온 분들과 음식과 술에 집중하며 편히 시간을 보내세요.',
  },
  {
    title: '식은 음식 데워드림 & 강아지 물 무료',
    body: '이야기를 나누다 음식이 식으면 요청해 주세요. 다시 따뜻하게 데워 드립니다. 산책길에 지나시는 반려견을 위한 물도 무료로 제공합니다.',
  },
];

const STRIP = [
  { src: '/images/space/seongbukdong-brewery-interior-lighting.jpg', alt: '구리 펜던트 조명이 켜진 성북동양조장 실내' },
  { src: '/images/brewery/seongbukdong-brewery-fermentation-tanks.jpg', alt: '1.8평 양조장 안 95L 스테인리스 발효조' },
  { src: '/images/space/seongbukdong-brewery-interior-selfbar.jpg', alt: '밥과 반찬을 무제한으로 덜어 먹는 셀프바' },
  { src: '/images/menu/seongbukdong-makgeolli-hangari.jpg', alt: '백자 항아리에 담긴 성북동막걸리' },
  { src: '/images/space/seongbukdong-brewery-interior-tables.jpg', alt: '월넛 원목 테이블이 놓인 성북동양조장 좌석' },
  { src: '/images/brewery/seongbukdong-brewery-tasting-from-tank.jpg', alt: '발효조에서 막걸리를 직접 점검하는 모습' },
  { src: '/images/space/seongbukdong-brewery-interior-blackboard.jpg', alt: '성북동양조장 칠판 메뉴와 실내' },
  { src: '/images/space/seongbukdong-brewery-exterior-corner.jpg', alt: '성북로 골목에서 본 성북동양조장 외관' },
];

/** 옅은 한지색 이야기 띠: 네 가지 환대 + 옆으로 흐르는 사진 띠 */
export default async function SpacePhilosophy() {
  const { t, loc } = await tx();
  const pillars = loc(PILLARS);
  const strip = loc(STRIP);
  return (
    <section className="overflow-hidden bg-paper-deep sb-section" aria-labelledby="space-philosophy-heading">
      <div className="sb-container">
        <SectionHeading
          id="space-philosophy-heading"
          kicker="03 · Space & Hospitality"
          title={
            <>
              {t("음식도 중요하지만,")}
              <br />
              {t("편히 머물 수 있는 공간을 짓습니다")}
            </>
          }
          lead={t("택대리네가 운영하는 성북동양조장은 겉치레보다 손님이 배불리 먹고 편하게 쉬다 가는 실질적인 환대를 우선합니다.")}
        />

        <Reveal as="ol" className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <li
              key={p.title}
              className="sb-rv flex flex-col rounded-2xl bg-cream p-6 lg:p-7"
              style={{ '--d': i } as React.CSSProperties}
            >
              <span className="font-display text-[2rem] leading-none text-moon">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-5 text-[1.0625rem] font-semibold leading-snug text-ink">{p.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-[1.75] text-ink-soft">{p.body}</p>
            </li>
          ))}
        </Reveal>

        <div className="mt-10 flex justify-center">
          <Link href="/about" className="sb-btn sb-btn-primary">
            {t("택대리네 성북동양조장 이야기")}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>

      <div className="sb-marquee mt-16 lg:mt-20">
        <ul className="sb-marquee-track">
          {[...strip, ...strip].map((s, i) => (
            <li
              key={`${s.src}-${i}`}
              aria-hidden={i >= strip.length || undefined}
              className="mr-4 w-56 shrink-0 sm:w-72 lg:mr-5 lg:w-80"
            >
              <div className="sb-media aspect-[4/5]">
                <Image
                  src={s.src}
                  alt={i >= strip.length ? '' : s.alt}
                  fill
                  sizes="(max-width: 640px) 224px, 320px"
                  className="object-cover"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
