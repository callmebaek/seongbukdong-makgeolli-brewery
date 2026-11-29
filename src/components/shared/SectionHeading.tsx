/** 섹션 머리: 기본은 가운데 정렬 큰 제목 + 짧은 설명 한 줄 */
export default function SectionHeading({
  kicker,
  title,
  lead,
  align = 'center',
  tone = 'light',
  id,
}: {
  kicker?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  id?: string;
}) {
  const center = align === 'center' ? 'mx-auto text-center' : '';
  const dark = tone === 'dark';
  return (
    <div className={`max-w-3xl ${center}`}>
      {kicker && <p className={`sb-kicker ${dark ? '!text-moon-light' : ''}`}>{kicker}</p>}
      <h2 id={id} className={`sb-display sb-h2 ${kicker ? 'mt-4' : ''} ${dark ? '!text-cream' : ''}`}>
        {title}
      </h2>
      {lead && (
        <p
          className={`mt-5 text-[1.0625rem] leading-[1.8] ${align === 'center' ? 'mx-auto max-w-2xl' : ''} ${
            dark ? 'text-cream/80' : 'text-ink-soft'
          }`}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
