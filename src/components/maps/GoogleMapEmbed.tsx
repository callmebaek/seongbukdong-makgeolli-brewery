import { getTranslations } from 'next-intl/server';
import { businessInfo } from '@/data/business-info';
import { ArrowUpRight } from 'lucide-react';

export default async function GoogleMapEmbed({
  heightClass = 'aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[28rem]',
  showLinks = true,
}: {
  heightClass?: string;
  showLinks?: boolean;
}) {
  const t = await getTranslations('Common');
  const query = encodeURIComponent('성북동양조장 서울 성북구 성북로 64');
  const embedSrc = `https://maps.google.com/maps?q=${query}&ll=${businessInfo.geo.latitude},${businessInfo.geo.longitude}&z=16&output=embed`;

  const links = [
    { label: t('naverPlace'), href: businessInfo.links.naverPlace },
    { label: t('kakaoDirections'), href: businessInfo.links.kakaoMap },
    { label: t('googleOpen'), href: businessInfo.links.googleMaps },
  ];

  return (
    <div className="flex h-full flex-col gap-4">
      <div className={`sb-media flex-1 ${heightClass}`}>
        <iframe
          title={'mapTitle'}
          src={embedSrc}
          className="absolute inset-0 h-full w-full border-0 grayscale-[35%] sepia-[12%]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      {showLinks && (
        <ul className="flex flex-wrap gap-2">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="sb-btn sb-btn-outline !min-h-10 !px-4 !text-[0.875rem]"
              >
                {l.label}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
