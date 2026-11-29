'use client';

import { useEffect, useRef } from 'react';

const REDUCE = '(prefers-reduced-motion: reduce)';

/**
 * 화면에 들어올 때 안쪽 .sb-rv 요소를 차례로 띄운다.
 * 처음 화면 안에 있거나 JS가 없으면 숨기지 않으므로 내용이 가려질 일이 없다.
 */
export default function Reveal({
  children,
  className = '',
  as: Tag = 'div',
}: {
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'ul' | 'ol';
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window) || window.matchMedia(REDUCE).matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    el.dataset.reveal = 'out';
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.dataset.reveal = 'in';
        io.disconnect();
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    // @ts-expect-error -- 같은 HTMLElement ref를 여러 태그에 공유한다
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
