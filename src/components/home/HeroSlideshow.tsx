'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Pause, Play } from 'lucide-react';

export type HeroSlide = { src: string; alt: string; position?: string };

const INTERVAL = 7000;
const REDUCE = '(prefers-reduced-motion: reduce)';

/**
 * 영상 대신 사진 여러 장을 천천히 다가가며(켄 번즈) 겹쳐 바꾼다.
 * 첫 장만 우선 로드하고, 움직임 줄이기 설정이면 첫 장에서 멈춘다.
 */
export default function HeroSlideshow({ slides, children }: { slides: HeroSlide[]; children: React.ReactNode }) {
  const t = useTranslations('Common');
  const [state, setState] = useState({ index: 0, prev: -1 });
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(REDUCE);
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (paused || reduced || slides.length < 2) return;
    const id = window.setInterval(() => {
      setState((s) => ({ index: (s.index + 1) % slides.length, prev: s.index }));
    }, INTERVAL);
    return () => window.clearInterval(id);
  }, [paused, reduced, slides.length]);

  const stopped = paused || reduced;

  return (
    <section className={`relative h-svh min-h-[600px] overflow-hidden bg-meok ${stopped ? 'sb-kenburns-paused' : ''}`}>
      {slides.map((slide, i) => {
        const visible = i === state.index;
        const animating = visible || i === state.prev;
        return (
          <div
            key={slide.src}
            aria-hidden={!visible}
            className={`absolute inset-0 transition-opacity duration-[1800ms] ease-out ${visible ? 'opacity-100' : 'opacity-0'}`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              className={`object-cover ${slide.position ?? 'object-center'} ${animating ? 'sb-kenburns' : ''}`}
            />
          </div>
        );
      })}

      {/* 아래쪽만 어둡게: 사진은 살리고 글자는 읽히게 */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(15_14_13/0.35)_0%,rgb(15_14_13/0)_22%,rgb(15_14_13/0)_34%,rgb(15_14_13/0.62)_60%,rgb(15_14_13/0.88)_100%)]"
      />

      <div className="relative z-10 flex h-full flex-col justify-end pb-16 sm:pb-20 lg:pb-24">{children}</div>

      {slides.length > 1 && (
        <div className="absolute right-5 top-20 z-20 flex items-center gap-3 md:bottom-6 md:right-6 md:top-auto">
          <ol className="hidden items-center gap-1.5 md:flex" aria-hidden>
            {slides.map((s, i) => (
              <li
                key={s.src}
                className={`h-1 rounded-full transition-all duration-500 ${
                  i === state.index ? 'w-6 bg-white' : 'w-1.5 bg-white/45'
                }`}
              />
            ))}
          </ol>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black/35 text-white ring-1 ring-white/25 backdrop-blur-sm transition-colors hover:bg-black/55"
            aria-label={paused ? 'playSlides' : 'pauseSlides'}
            aria-pressed={paused}
          >
            {paused ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}
          </button>
        </div>
      )}
    </section>
  );
}
