import Image from 'next/image';
import BreadcrumbNav, { type BreadcrumbItem } from './BreadcrumbNav';

type Props = {
  kicker?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  image?: string;
  imageAlt?: string;
  imageAspect?: string;
  breadcrumbs: BreadcrumbItem[];
  children?: React.ReactNode;
};

/** 하위 페이지 상단. 가운데 정렬 제목 → 넓은 사진 순서. H1은 페이지당 하나. */
export default function PageHero({
  kicker,
  title,
  lead,
  image,
  imageAlt,
  imageAspect = 'aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]',
  breadcrumbs,
  children,
}: Props) {
  return (
    <section className="sb-container pt-8 lg:pt-12">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <BreadcrumbNav items={breadcrumbs} />
        {kicker && <p className="sb-kicker mt-10 animate-rise lg:mt-14">{kicker}</p>}
        <h1 className={`sb-display sb-h1 animate-rise ${kicker ? 'mt-4' : 'mt-10 lg:mt-14'}`}>{title}</h1>
        {lead && <p className="sb-lead mt-6 max-w-2xl animate-rise">{lead}</p>}
        {children && <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>}
      </div>
      {image && (
        <div className={`sb-media mt-12 lg:mt-16 ${imageAspect}`}>
          <Image
            src={image}
            alt={imageAlt ?? ''}
            fill
            priority
            sizes="(max-width: 1408px) 100vw, 1408px"
            className="sb-kenburns object-cover"
          />
        </div>
      )}
    </section>
  );
}
