import { tx } from '@/content/localize';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { makgeolliData } from '@/data/makgeolli-data';
import { InkVillage, Moon } from '@/components/brand/LabelArt';
import Reveal from '@/components/shared/Reveal';
import { ArrowRight } from 'lucide-react';

/** 라벨 한지 위에 금빛 달과 수묵 마을을 깐 하우스 막걸리 밴드 */
export default async function MakgeolliHighlight() {
  const { t, loc } = await tx();
  const brew = loc(makgeolliData);
  return (
    <section className="hanji-texture relative overflow-hidden" aria-labelledby="makgeolli-highlight-heading">
      <div className="sb-container relative pt-20 lg:pt-28">
        <Moon className="absolute right-[8%] top-12 w-14 sm:w-20 lg:right-[14%] lg:top-20 lg:w-24" />

        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="sb-kicker sb-rv">01 · House Craft Makgeolli</p>
          <h2
            id="makgeolli-highlight-heading"
            className="sb-display sb-h2 sb-rv mt-4"
            style={{ '--d': 1 } as React.CSSProperties}
          >
            {t("단 하나의 9도 막걸리에 집중하는")}
            <br />
            {t("세상에서 가장 작은 1.8평 양조장")}
          </h2>
          <p className="sb-lead sb-rv mx-auto mt-5 max-w-2xl" style={{ '--d': 2 } as React.CSSProperties}>
            {brew.houseBrew.whySingleBrew}
          </p>
          <p className="sb-rv mt-6 font-display text-[1.0625rem] text-ink-soft" style={{ '--d': 3 } as React.CSSProperties}>
            {t("“성북동의 시간과 이야기를 담아 느리게 빚었습니다.”")}
          </p>
        </Reveal>

        <Reveal className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-3">
          {brew.vessels.map((v, i) => (
            <Link
              key={v.id}
              href="/makgeolli#vessels"
              className="sb-rv sb-zoom group block text-center"
              style={{ '--d': i } as React.CSSProperties}
            >
              <div className="sb-media aspect-[4/3] sm:aspect-[4/5]">
                <Image
                  src={v.image}
                  alt={v.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-5 font-display text-[1.25rem] text-ink">{v.name.replace(t('성북동막걸리 9도 '), '')}</h3>
              <p className="mt-1 text-[0.9375rem] text-muted">
                {v.volume} · <span className="font-semibold text-ink">{v.price}</span>
              </p>
            </Link>
          ))}
        </Reveal>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <Link href="/makgeolli" className="sb-btn sb-btn-primary">
            {t("양조 이야기 · 페어링 보기")}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link href="/menu#curated-alcohol" className="sb-btn sb-btn-outline">
            {t("전국 엄선 막걸리 함께 보기")}
          </Link>
        </div>
      </div>

      <Reveal className="relative mx-auto mt-10 max-w-6xl px-4 lg:mt-4">
        <div className="sb-rv-ink sb-parallax-soft">
          <InkVillage className="opacity-90" />
        </div>
      </Reveal>
    </section>
  );
}
