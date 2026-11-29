'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { GalleryCategory, GalleryItem } from '@/data/gallery';

type Tab = { id: GalleryCategory; label: string };

type Props = {
  items: GalleryItem[];
  tabs: Tab[];
  tabsLabel: string;
};

// 세로·가로 비율을 섞어 벽돌처럼 쌓는다
const ASPECTS = ['aspect-[4/5]', 'aspect-[4/3]', 'aspect-[3/4]', 'aspect-square', 'aspect-[4/3]', 'aspect-[4/5]'];

export default function GalleryFilter({ items, tabs, tabsLabel }: Props) {
  const [active, setActive] = useState<GalleryCategory>('all');

  const filtered = active === 'all' ? items : items.filter((item) => item.category === active);

  return (
    <div>
      <div className="flex justify-center">
        <div
          className="flex max-w-full gap-1 overflow-x-auto rounded-full bg-cream p-1.5 ring-1 ring-ink/[0.05] [scrollbar-width:none]"
          role="tablist"
          aria-label={tabsLabel}
        >
          {tabs.map((tab) => {
            const isActive = active === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(tab.id)}
                className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-[0.875rem] font-medium transition-colors ${
                  isActive ? 'bg-meok text-white' : 'text-ink-soft hover:bg-paper hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:mt-14 lg:columns-3 lg:gap-6">
        {filtered.map((item, i) => (
          <figure key={item.id} className="sb-zoom mb-8 break-inside-avoid animate-rise lg:mb-10">
            <div className={`sb-media ${ASPECTS[i % ASPECTS.length]}`}>
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-4">
              <p className="font-display text-[1.125rem] text-ink">{item.title}</p>
              <p className="mt-1 text-[0.875rem] leading-relaxed text-ink-soft">{item.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
