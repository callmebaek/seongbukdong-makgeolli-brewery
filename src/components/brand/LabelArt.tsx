import Image from 'next/image';

export const INK_VILLAGE = {
  src: '/images/brand/seongbukdong-ink-village.webp',
  width: 921,
  height: 342,
  alt: '성북동막걸리 라벨에 그려진 수묵화 성북동 마을 풍경',
};

/** 라벨의 금빛 달. CSS로 그려 어떤 크기에서도 선명하다. */
export function Moon({ className = '', float = true }: { className?: string; float?: boolean }) {
  return <span aria-hidden className={`sb-moon block aspect-square ${float ? 'sb-moon-float' : ''} ${className}`} />;
}

/** 라벨의 수묵 성북동 마을(배경 투명) */
export function InkVillage({
  className = '',
  sizes = '(max-width: 1024px) 100vw, 1100px',
  priority = false,
  decorative = false,
}: {
  className?: string;
  sizes?: string;
  priority?: boolean;
  decorative?: boolean;
}) {
  return (
    <Image
      src={INK_VILLAGE.src}
      width={INK_VILLAGE.width}
      height={INK_VILLAGE.height}
      alt={decorative ? '' : INK_VILLAGE.alt}
      sizes={sizes}
      priority={priority}
      className={`h-auto w-full select-none ${className}`}
    />
  );
}

/**
 * 막걸리 라벨 앞면을 웹으로 다시 짠 패널: 세로 제목, 금빛 달, 한 줄 문구, 수묵 마을.
 * 크기는 컨테이너 너비(cqw)에 맞춰 함께 줄고 는다.
 */
export function LabelPanel({
  className = '',
  priority = false,
  showFooter = true,
}: {
  className?: string;
  priority?: boolean;
  showFooter?: boolean;
}) {
  return (
    <figure
      className={`hanji-texture @container relative isolate overflow-hidden rounded-[1.5rem] ${className}`}
      aria-label="성북동막걸리 라벨 일러스트: 성북동 마을 위로 떠오른 금빛 달"
    >
      <div aria-hidden className="absolute left-[24%] top-[8%] flex items-start gap-[4cqw]">
        <span className="sb-vertical sb-display text-[10.5cqw] leading-none text-ink">
          성북동<span className="inline-block h-[5cqw] w-px" />막걸리
        </span>
        <span className="sb-vertical sb-display mt-[12cqw] text-[6.4cqw] leading-none text-ink/45">성북동양조장</span>
      </div>
      <Moon className="absolute left-[56%] top-[43%] w-[9.5cqw]" />
      <p
        aria-hidden
        className="absolute left-[55%] top-[56%] text-[2.6cqw] leading-[1.6] text-ink-soft"
      >
        성북동의 시간과 이야기를
        <br />
        담아 느리게 빚었습니다.
      </p>
      <InkVillage
        decorative
        priority={priority}
        sizes="(max-width: 1024px) 120vw, 760px"
        className="absolute -left-[16%] bottom-[-1%] !w-[132%] max-w-none"
      />
      {showFooter && (
        <figcaption className="absolute bottom-[3.5%] right-[5%] font-display text-[3.4cqw] text-ink">
          ALC.9% <span className="text-ink/40">|</span> 성북동양조장
        </figcaption>
      )}
    </figure>
  );
}
