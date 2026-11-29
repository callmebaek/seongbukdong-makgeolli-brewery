'use client';

import Link from 'next/link';
import { hreflang, localeNames, routing, type Locale } from '@/i18n/routing';
import { businessInfo } from '@/data/business-info';
import { LabelPanel } from '@/components/brand/LabelArt';
import { ArrowRight, Globe, MapPin, Phone } from 'lucide-react';

const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export default function MenuStartGate() {
  function persistLocale(loc: Locale) {
    document.cookie = `NEXT_LOCALE=${loc}; path=/; max-age=${COOKIE_MAX_AGE}; samesite=lax`;
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col justify-between px-5 py-6 sm:py-10">
      <div>
        <p className="text-center text-[0.6875rem] font-semibold tracking-[0.24em] text-moon-deep uppercase">
          Seongbukdong Makgeolli Brewery
        </p>
        <h1 className="sb-display mt-2 text-center text-[2.25rem]">성북동양조장</h1>
        <p className="mt-2 text-center text-[0.875rem] text-ink-soft">
          1.8평 양조장 9도 막걸리 · 한식 · 서울 성북구 성북로 64
        </p>

        <LabelPanel priority className="sb-ink-in mx-auto mt-6 aspect-[4/5] w-[80%] max-w-sm ring-1 ring-ink/[0.06]" />

        <dl className="mt-4 grid grid-cols-3 rounded-2xl bg-cream py-3 text-center text-[0.75rem]">
          <div>
            <dt className="text-muted">영업시간</dt>
            <dd className="mt-0.5 font-semibold text-ink">11:00–22:00</dd>
          </div>
          <div className="border-x border-line">
            <dt className="text-muted">브레이크</dt>
            <dd className="mt-0.5 font-semibold text-ink">15:00–17:00</dd>
          </div>
          <div>
            <dt className="text-muted">라스트오더</dt>
            <dd className="mt-0.5 font-semibold text-ink">21:00</dd>
          </div>
        </dl>

        <section aria-label="메뉴 바로가기" className="mt-6 space-y-3">
          <Link
            href="/ko/menu"
            onClick={() => persistLocale('ko')}
            className="group flex items-center justify-between gap-4 rounded-full bg-meok py-3 pr-3 pl-6 text-white transition-colors hover:bg-meok-deep"
          >
            <span>
              <span className="block font-display text-[1.125rem]">전체 메뉴판 보기</span>
              <span className="block text-[0.75rem] text-white/65">
                성북동막걸리 · 김치찜 · 제육볶음 · 언양불고기 · 평일점심
              </span>
            </span>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-moon-light text-ink transition-transform group-hover:translate-x-0.5">
              <ArrowRight className="h-5 w-5" aria-hidden />
            </span>
          </Link>

          <Link
            href="/ko/makgeolli"
            onClick={() => persistLocale('ko')}
            className="group flex items-center justify-between gap-4 rounded-full bg-moon-light py-3 pr-3 pl-6 text-ink transition-colors hover:bg-moon-hover"
          >
            <span>
              <span className="block font-display text-[1.0625rem]">성북동막걸리 9도 안내 · 페어링</span>
              <span className="block text-[0.75rem] text-ink-soft">
                한주전자 · 항아리 · 돈데크만 · 용기 포장 100ml 1,000원
              </span>
            </span>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream transition-transform group-hover:translate-x-0.5">
              <ArrowRight className="h-5 w-5" aria-hidden />
            </span>
          </Link>
        </section>

        <section className="mt-6 rounded-[1.25rem] bg-cream p-5">
          <h2 className="font-display text-[1.125rem] text-ink">매장 이용 안내</h2>
          <ul className="mt-3 space-y-2 text-[0.8125rem] leading-relaxed text-ink-soft sm:text-[0.875rem]">
            {[
              businessInfo.policies.selfBar,
              businessInfo.policies.weekdayLunchMakgeolli,
              businessInfo.policies.lunchMainOrder,
              businessInfo.policies.reheatService,
              businessInfo.policies.wifiNote,
            ].map((p) => (
              <li key={p} className="flex gap-2.5">
                <span aria-hidden className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-moon" />
                {p}
              </li>
            ))}
          </ul>
        </section>

        {/* 다국어 확장 슬롯 (추후 번역 추가 시 자동 활성화) */}
        <section className="mt-4 rounded-[1.25rem] bg-paper-deep p-5">
          <div className="flex items-center gap-2 text-[0.75rem] font-semibold tracking-wider text-muted uppercase">
            <Globe className="h-3.5 w-3.5 text-moon-deep" aria-hidden />
            <span>Language / 언어 선택</span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {routing.locales.map((loc) => (
              <Link
                key={loc}
                href={`/${loc}/menu`}
                lang={hreflang[loc]}
                onClick={() => persistLocale(loc)}
                className="flex items-center justify-center rounded-full bg-meok px-3 py-2.5 text-[0.875rem] font-semibold text-white transition-colors hover:bg-meok-deep"
              >
                {localeNames[loc]}
              </Link>
            ))}
          </div>
        </section>
      </div>

      <footer className="mt-8 flex items-center justify-between border-t border-line pt-4 text-[0.75rem] text-ink-soft">
        <Link href="/ko" className="hover:text-ink">
          공식 홈페이지 홈
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/ko/location" className="inline-flex items-center gap-1 hover:text-ink">
            <MapPin className="h-3.5 w-3.5" aria-hidden />
            <span>오시는 길</span>
          </Link>
          <a
            href={`tel:${businessInfo.contact.phone}`}
            className="inline-flex items-center gap-1 font-semibold text-ink hover:text-moon-deep"
          >
            <Phone className="h-3.5 w-3.5 text-moon-deep" aria-hidden />
            <span>{businessInfo.contact.phoneDisplay}</span>
          </a>
        </div>
      </footer>
    </main>
  );
}
