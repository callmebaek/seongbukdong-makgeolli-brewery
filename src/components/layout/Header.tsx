'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { NAV_ITEMS, HEADER_NAV_KEYS } from '@/lib/constants';
import { businessInfo } from '@/data/business-info';
import { ArrowUpRight, MapPin, Menu, Phone, X } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';

const DRAWER_ITEMS = [{ key: 'home', href: '/' }, ...NAV_ITEMS] as const;
const HEADER_ITEMS = NAV_ITEMS.filter((item) => (HEADER_NAV_KEYS as readonly string[]).includes(item.key));

function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span aria-hidden className="sb-moon block h-5 w-5 shrink-0 lg:h-[22px] lg:w-[22px]" />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-ink ${compact ? 'text-[1.125rem]' : 'text-[1.125rem] lg:text-[1.25rem]'}`}>
          성북동양조장
        </span>
        <span className="mt-1 text-[0.5625rem] font-semibold tracking-[0.2em] text-muted uppercase">
          Seongbukdong Brewery
        </span>
      </span>
    </span>
  );
}

export default function Header() {
  const t = useTranslations('Nav');
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [open, setOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(pathname);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);

  // 페이지가 바뀌면 모바일 메뉴를 닫는다 (렌더 중 이전 경로와 비교)
  if (open && openedAt !== pathname) {
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    const opener = openRef.current;
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      opener?.focus();
    };
  }, [open]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
  const openMenu = () => {
    setOpenedAt(pathname);
    setOpen(true);
  };

  return (
    <>
      {/* 떠 있는 흰 바: 사진 위에서도 같은 모습으로 읽힌다. 홈은 히어로 위에 겹치도록 fixed */}
      <header className={`${isHome ? 'fixed' : 'sticky'} inset-x-0 top-0 z-40 px-3 pt-3 sm:px-4 lg:px-5 lg:pt-4`}>
        <div className="mx-auto flex h-14 max-w-[88rem] items-center justify-between gap-4 rounded-2xl bg-cream pl-4 pr-2 shadow-[0_6px_24px_-14px_rgba(27,25,22,0.28)] ring-1 ring-ink/[0.05] lg:h-[60px] lg:pl-6">
          <Link href="/" className="flex shrink-0 items-center" aria-label={t('homeAria')}>
            <Wordmark />
          </Link>

          <nav aria-label={t('mainNav')} className="hidden items-center xl:flex">
            {HEADER_ITEMS.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={`whitespace-nowrap rounded-full px-3.5 py-2 text-[0.875rem] transition-colors ${
                  isActive(item.href) ? 'bg-paper font-semibold text-ink' : 'text-ink-soft hover:bg-paper hover:text-ink'
                }`}
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <a
              href={`tel:${businessInfo.contact.phone}`}
              className="hidden h-10 items-center gap-2 rounded-full px-3 text-[0.875rem] font-medium text-ink-soft transition-colors hover:bg-paper hover:text-ink lg:inline-flex"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {businessInfo.contact.phoneDisplay}
            </a>
            <LanguageSwitcher compact />
            <Link href="/location" className="sb-btn sb-btn-moon hidden !min-h-10 !px-4 !text-[0.875rem] md:inline-flex">
              <MapPin className="h-4 w-4" aria-hidden />
              {t('location')}
            </Link>
            <button
              ref={openRef}
              type="button"
              onClick={openMenu}
              className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-paper xl:hidden"
              aria-label={t('openMenu')}
              aria-expanded={open}
              aria-controls="mobile-nav"
            >
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>

      <div className={`fixed inset-0 z-50 xl:hidden ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open} inert={!open}>
        <div
          className={`absolute inset-0 bg-ink/30 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setOpen(false)}
        />
        <nav
          id="mobile-nav"
          aria-label={t('mobileNav')}
          className={`absolute inset-y-3 right-3 flex w-[calc(100%-1.5rem)] max-w-sm flex-col overflow-hidden rounded-3xl bg-cream transition-transform duration-300 motion-reduce:transition-none ${
            open ? 'translate-x-0' : 'translate-x-[calc(100%+1rem)]'
          }`}
        >
          <div className="flex h-16 shrink-0 items-center justify-between pl-6 pr-3">
            <Wordmark compact />
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-paper"
              aria-label={t('closeMenu')}
            >
              <X className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>
          <ul className="flex-1 overflow-y-auto px-6 pb-4 pt-2">
            {DRAWER_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`group flex items-center justify-between py-2.5 font-display text-[1.5rem] leading-snug transition-colors ${
                      active ? 'text-moon-deep' : 'text-ink hover:text-moon-deep'
                    }`}
                  >
                    {t(item.key)}
                    <ArrowUpRight
                      className="h-4 w-4 text-muted opacity-0 transition-opacity group-hover:opacity-100"
                      aria-hidden
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="grid grid-cols-2 gap-2 p-4">
            <a href={`tel:${businessInfo.contact.phone}`} className="sb-btn sb-btn-primary w-full">
              <Phone className="h-4 w-4" aria-hidden />
              {t('call')}
            </a>
            <Link href="/location" onClick={() => setOpen(false)} className="sb-btn sb-btn-moon w-full">
              <MapPin className="h-4 w-4" aria-hidden />
              {t('location')}
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
