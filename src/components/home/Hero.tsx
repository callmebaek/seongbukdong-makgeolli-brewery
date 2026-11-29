import { tx } from '@/content/localize';
import { Link } from '@/i18n/navigation';
import { businessInfo } from '@/data/business-info';
import { ArrowRight } from 'lucide-react';
import HeroSlideshow, { type HeroSlide } from './HeroSlideshow';

const SLIDES: HeroSlide[] = [
  {
    src: '/images/brewery/seongbukdong-makgeolli-bottles-lineup.jpg',
    alt: '수묵화 성북동 마을 라벨을 붙인 성북동막걸리 병이 테이블 위에 줄지어 놓인 모습',
  },
  {
    src: '/images/space/seongbukdong-brewery-interior-window.jpg',
    alt: '구리 펜던트 조명과 월넛 원목 테이블이 놓인 성북동양조장 내부',
  },
  {
    src: businessInfo.mainImage,
    alt: '서울 성북구 성북로 64 성북동양조장 적벽돌 건물 외관',
    position: 'object-[50%_60%]',
  },
];

export default async function Hero() {
  const { t, loc } = await tx();
  return (
    <HeroSlideshow slides={loc(SLIDES)}>
      <div className="sb-container text-center">
        <p className="sb-kicker animate-rise !text-moon-light">Seoul Seongbuk-dong · 1.8 Pyeong Craft Brewery</p>
        <h1 className="mx-auto mt-5 max-w-4xl animate-rise font-display text-[2.75rem] leading-[1.18] tracking-[-0.015em] text-white sm:text-[4rem] lg:text-[5.25rem]">
          {t("성북동양조장")}
          <span className="mt-3 block text-[1.25rem] leading-[1.5] text-white/88 sm:text-[1.625rem] lg:text-[2rem]">
            {t("1.8평 양조장에서 직접 빚은 9도 막걸리와 한식")}
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl animate-rise text-[0.98rem] leading-[1.8] text-white/80 sm:text-[1.0625rem]">
          {t("아스파탐 없이 쌀·정수된 아리수·누룩·시간만으로 빚은 9도 성북동막걸리와 묵은지 김치찜, 제육볶음, 언양식 바싹 불고기. 서울 성북구 성북로 64, 한성대입구역 5번 출구 도보 11분.")}
        </p>
        <div className="mt-9 flex animate-rise flex-wrap justify-center gap-3">
          <Link href="/makgeolli" className="sb-btn sb-btn-light">
            {t("성북동막걸리 9도 보기")}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link href="/menu" className="sb-btn sb-btn-moon">
            {t("전체 메뉴판 보기")}
          </Link>
        </div>
      </div>
    </HeroSlideshow>
  );
}
