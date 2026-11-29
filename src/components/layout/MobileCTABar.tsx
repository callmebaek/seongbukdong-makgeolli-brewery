import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { businessInfo } from '@/data/business-info';
import { BookOpen, MapPin, Phone, Wine } from 'lucide-react';

const cell =
  'flex flex-col items-center justify-center gap-1 py-2 text-[0.6875rem] font-medium text-ink-soft transition-colors hover:text-ink';

/** 모바일 하단 고정 바: 전화 · 막걸리 · 메뉴판 · 오시는 길 */
export default async function MobileCTABar() {
  const t = await getTranslations('Nav');
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
      <div className="grid h-16 grid-cols-4">
        <a href={`tel:${businessInfo.contact.phone}`} className={cell}>
          <Phone className="h-5 w-5" strokeWidth={1.6} aria-hidden />
          {t('call')}
        </a>
        <Link href="/makgeolli" className={cell}>
          <Wine className="h-5 w-5" strokeWidth={1.6} aria-hidden />
          {t('makgeolliShort')}
        </Link>
        <Link href="/menu" className={cell}>
          <BookOpen className="h-5 w-5" strokeWidth={1.6} aria-hidden />
          {t('menuBoard')}
        </Link>
        <Link href="/location" className={cell}>
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-moon-light">
            <MapPin className="h-3.5 w-3.5 text-ink" strokeWidth={1.8} aria-hidden />
          </span>
          {t('location')}
        </Link>
      </div>
    </div>
  );
}
