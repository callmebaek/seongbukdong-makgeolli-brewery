'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Clock } from 'lucide-react';
import { businessInfo } from '@/data/business-info';

type StatusKey = 'openLunch' | 'break' | 'openDinner' | 'last' | 'closed';

type StatusState = {
  key: StatusKey;
  weekday: boolean;
  tone: 'open' | 'break' | 'closed';
};

function computeKstStatus(now: Date): StatusState {
  const kstString = now.toLocaleString('en-US', { timeZone: 'Asia/Seoul' });
  const kst = new Date(kstString);
  const day = kst.getDay(); // 0=Sun, 6=Sat
  const isWeekday = day >= 1 && day <= 5;
  const minutes = kst.getHours() * 60 + kst.getMinutes();

  const openMin = 11 * 60;
  const breakStartMin = 15 * 60;
  const breakEndMin = 17 * 60;
  const lastOrderMin = 21 * 60;
  const closeMin = 22 * 60;

  if (minutes >= openMin && minutes < breakStartMin) {
    return { key: 'openLunch', weekday: isWeekday, tone: 'open' };
  }
  if (minutes >= breakStartMin && minutes < breakEndMin) {
    return { key: 'break', weekday: isWeekday, tone: 'break' };
  }
  if (minutes >= breakEndMin && minutes < lastOrderMin) {
    return { key: 'openDinner', weekday: isWeekday, tone: 'open' };
  }
  if (minutes >= lastOrderMin && minutes < closeMin) {
    return { key: 'last', weekday: isWeekday, tone: 'break' };
  }
  return { key: 'closed', weekday: isWeekday, tone: 'closed' };
}

/** 한국 시간 기준 지금 영업 상태. 서버 HTML에는 고정 영업시간을 두고, 브라우저에서 상태로 바꾼다. */
export default function BusinessHours({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const t = useTranslations('Hours');
  const [status, setStatus] = useState<StatusState | null>(null);
  const h = businessInfo.hours.daily;

  useEffect(() => {
    setStatus(computeKstStatus(new Date()));
  }, []);

  const dotColor =
    status?.tone === 'open' ? 'bg-emerald-600' : status?.tone === 'break' ? 'bg-moon' : 'bg-muted';
  const dark = tone === 'dark';

  return (
    <div className="flex flex-col items-center gap-2 text-center" aria-live="polite">
      <span
        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.875rem] font-semibold ${
          dark ? 'bg-white/12 text-white ring-1 ring-white/20 backdrop-blur-sm' : 'bg-cream text-ink'
        }`}
      >
        <Clock className="h-4 w-4 shrink-0" aria-hidden />
        <span className={`h-2 w-2 rounded-full ${status ? dotColor : 'bg-moon'}`} aria-hidden />
        {status
          ? t(status.key === 'openLunch' ? 'openLunch' : status.key === 'break' ? 'breakBadge' : status.key === 'openDinner' ? 'openDinner' : status.key === 'last' ? 'lastBadge' : 'closed')
          : t('dailyLine', { open: h.open, close: h.close })}
      </span>
      <p className={`text-[0.8125rem] ${dark ? 'text-white/75' : 'text-muted'}`}>
        {status
          ? status.key === 'openLunch'
            ? t(status.weekday ? 'openLunchWeekday' : 'openLunchWeekend')
            : t(status.key === 'break' ? 'breakDetail' : status.key === 'openDinner' ? 'openDinnerDetail' : status.key === 'last' ? 'lastDetail' : 'closedDetail')
          : t('breakLine', { start: h.breakStart, end: h.breakEnd, last: h.lastOrder })}
      </p>
    </div>
  );
}
