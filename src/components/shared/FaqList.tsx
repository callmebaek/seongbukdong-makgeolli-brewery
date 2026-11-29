import { Plus } from 'lucide-react';

/** 접이식 질문 카드. FAQPage 스키마는 각 페이지에서 화면의 질문과 같은 목록으로 출력한다. */
export default function FaqList({
  items,
  openFirst = true,
  headingLevel = 'h3',
}: {
  items: { question: string; answer: string }[];
  openFirst?: boolean;
  headingLevel?: 'h2' | 'h3';
}) {
  const Heading = headingLevel;
  return (
    <div className="space-y-3">
      {items.map((it, i) => (
        <details key={it.question} className="group rounded-2xl bg-cream" open={openFirst && i === 0}>
          <summary className="flex items-center justify-between gap-6 px-6 py-5 sm:px-8 sm:py-6">
            <Heading className="text-[1rem] font-semibold leading-relaxed text-ink sm:text-[1.0625rem]">
              {it.question}
            </Heading>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-300 group-open:rotate-45">
              <Plus className="h-4 w-4" aria-hidden />
            </span>
          </summary>
          <p className="-mt-1 px-6 pb-6 text-[0.98rem] leading-[1.85] text-ink-soft sm:px-8 sm:pb-7">{it.answer}</p>
        </details>
      ))}
    </div>
  );
}
