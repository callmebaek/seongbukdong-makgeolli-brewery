/** "한눈에 보기" 사실 표. AI 답변 엔진이 그대로 인용하기 좋은 짧은 정의형 문장을 HTML 텍스트로 둔다. */
export default function FactsTable({
  title,
  rows,
  footer,
  id,
}: {
  title: string;
  rows: { label: string; value: React.ReactNode }[];
  footer?: React.ReactNode;
  id?: string;
}) {
  return (
    <section aria-labelledby={id} className="rounded-[1.5rem] bg-cream p-6 sm:p-10 lg:p-14">
      <h2 id={id} className="sb-display text-[1.75rem] sm:text-[2.25rem]">
        {title}
      </h2>
      <dl className="mt-6 divide-y divide-line border-t border-line lg:mt-8">
        {rows.map((r) => (
          <div key={r.label} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6 sm:py-5">
            <dt className="text-[0.9375rem] font-semibold text-ink">{r.label}</dt>
            <dd className="text-[0.98rem] leading-relaxed text-ink-soft">{r.value}</dd>
          </div>
        ))}
      </dl>
      {footer && <div className="mt-8 flex flex-wrap gap-3">{footer}</div>}
    </section>
  );
}
