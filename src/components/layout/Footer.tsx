import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { FOOTER_LINKS } from '@/lib/constants';
import { businessInfo } from '@/data/business-info';
import { ArrowUpRight } from 'lucide-react';

export default async function Footer() {
  const tNav = await getTranslations('Nav');
  const tFooter = await getTranslations('Footer');
  const tCommon = await getTranslations('Common');

  const externalLinks = [
    { label: tCommon('naverPlace'), href: businessInfo.links.naverPlace },
    { label: tCommon('kakaoMap'), href: businessInfo.links.kakaoMap },
    { label: tCommon('googleMaps'), href: businessInfo.links.googleBusinessProfile },
  ];

  return (
    <footer className="border-t border-line bg-cream pb-24 text-ink-soft lg:pb-0">
      <div className="sb-container py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="flex items-center gap-3">
              <span aria-hidden className="sb-moon block h-7 w-7" />
              <span className="font-display text-[1.75rem] leading-none text-ink">{businessInfo.name.ko}</span>
            </p>
            <p className="mt-2 text-[0.6875rem] font-semibold tracking-[0.2em] text-muted uppercase">
              {businessInfo.name.en}
            </p>
            <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed">{tFooter('blurb')}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {externalLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-paper px-4 text-sm font-medium text-ink transition-colors hover:bg-paper-deep"
                  >
                    {l.label}
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4 lg:gap-8">
            <div className="sm:col-span-2">
              <h2 className="text-[0.9375rem] font-semibold text-ink">{tFooter('contactTitle')}</h2>
              <address className="mt-4 space-y-1.5 text-[0.875rem] not-italic leading-relaxed">
                <p>
                  {businessInfo.address.street} ({businessInfo.address.postalCode})
                </p>
                <p className="text-muted">{tFooter('station')}</p>
                <p>{tFooter('hoursLabel')}</p>
                <p>
                  <a href={`tel:${businessInfo.contact.phone}`} className="hover:text-ink">
                    {tFooter('phoneLabel')} {businessInfo.contact.phoneDisplay}
                  </a>
                  <span className="mx-1.5 text-ink/25">·</span>
                  <a href={`tel:${businessInfo.contact.safetyPhoneTel}`} className="hover:text-ink">
                    {tFooter('safetyLabel')} {businessInfo.contact.safetyPhone}
                  </a>
                </p>
              </address>
            </div>
            <div>
              <h2 className="text-[0.9375rem] font-semibold text-ink">{tFooter('exploreTitle')}</h2>
              <ul className="mt-4 space-y-2 text-[0.875rem]">
                {FOOTER_LINKS.explore.map((key) => (
                  <li key={key}>
                    <Link href={`/${key}`} className="hover:text-ink">
                      {tNav(key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-[0.9375rem] font-semibold text-ink">{tFooter('visitTitle')}</h2>
              <ul className="mt-4 space-y-2 text-[0.875rem]">
                {[...FOOTER_LINKS.visit, ...FOOTER_LINKS.legal].map((key) => (
                  <li key={key}>
                    <Link href={`/${key}`} className="hover:text-ink">
                      {tNav(key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p className="mt-14 inline-flex items-center gap-2 rounded-full bg-moon-pale px-4 py-2 text-[0.8125rem] font-medium text-ink">
          <span className="h-1.5 w-1.5 rounded-full bg-moon" aria-hidden />
          {tFooter('houseOnly')}
        </p>

        <div className="mt-8 flex flex-col gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:justify-between">
          <p>{tFooter('drinkWarning')}</p>
          <p>{tFooter('copyright')}</p>
        </div>
      </div>
    </footer>
  );
}
