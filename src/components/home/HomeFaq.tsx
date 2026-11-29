import { tx } from '@/content/localize';
import { Link } from '@/i18n/navigation';
import { faqCategories } from '@/data/faq';
import FaqList from '@/components/shared/FaqList';
import SectionHeading from '@/components/shared/SectionHeading';
import { ArrowRight } from 'lucide-react';

/** 방문 전에 가장 많이 묻는 질문 몇 개만. 전체 목록과 FAQPage 스키마는 /faq 페이지에 있다. */
export default async function HomeFaq() {
  const { t, loc } = await tx();
  const items = loc(faqCategories).flatMap((c) => c.items.slice(0, 2)).slice(0, 6);

  return (
    <section className="sb-container sb-section" aria-labelledby="home-faq-heading">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <SectionHeading
            id="home-faq-heading"
            kicker="FAQ"
            title={t("방문 전에 자주 묻는 질문")}
            lead={t("영업시간, 막걸리 포장, 셀프바와 주차까지 가장 많이 받는 질문을 모았습니다.")}
            align="left"
          />
          <Link href="/faq" className="sb-btn sb-btn-outline mt-8">
            {t("전체 질문 보기")}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <div className="lg:col-span-8">
          <FaqList items={items} />
        </div>
      </div>
    </section>
  );
}
