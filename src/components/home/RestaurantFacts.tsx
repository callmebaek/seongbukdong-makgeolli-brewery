import { fill, tx } from '@/content/localize';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { businessInfo } from '@/data/business-info';
import FactsTable from '@/components/shared/FactsTable';

export default async function RestaurantFacts() {
  const { t, loc } = await tx();
  const info = loc(businessInfo);
  const rows: { label: string; value: string }[] = [
    { label: t('업종 · 음식 종류'), value: t('한식당 겸 소규모 막걸리 양조장 (1.8평 직접 양조)') },
    {
      label: t('대표 메뉴'),
      value: t('성북동막걸리 9도, 김치찜, 제육볶음, 언양식 바싹 불고기, 낙지볶음, 백골뱅이, 부추전'),
    },
    {
      label: t('주소'),
      value: fill(t('{street} (지번: {lot}, 우편번호 {postal})'), {
        street: info.address.street,
        lot: info.address.lotAddress,
        postal: info.address.postalCode,
      }),
    },
    {
      label: t('가장 가까운 지하철역'),
      value: fill(t('4호선 {station} {exit} 도보 약 {min}분 ({meters}m)'), {
        station: info.nearestStation.nameKo,
        exit: info.nearestStation.exitKo,
        min: info.nearestStation.walkingMinutes,
        meters: info.nearestStation.distanceMeters,
      }),
    },
    { label: t('버스 이용'), value: info.nearestStation.busInfoKo },
    {
      label: t('영업시간 · 휴무일'),
      value: fill(t('매일 {open}–{close} · {closed}'), {
        open: info.hours.daily.open,
        close: info.hours.daily.close,
        closed: info.hours.closedDaysKo,
      }),
    },
    {
      label: t('브레이크타임 · 라스트오더'),
      value: fill(t('브레이크타임 {start}–{end} · 라스트오더 {last}'), {
        start: info.hours.daily.breakStart,
        end: info.hours.daily.breakEnd,
        last: info.hours.daily.lastOrder,
      }),
    },
    {
      label: t('점심 · 셀프바 혜택'),
      value: `${info.policies.selfBar} · ${info.policies.weekdayLunchMakgeolli}`,
    },
    {
      label: t('막걸리 · 음식 포장'),
      value: `${info.policies.makgeolliTakeout} / ${info.policies.foodTakeout}`,
    },
    { label: t('주차 안내'), value: info.parking.noteKo },
    { label: t('예약 · 단체 이용'), value: info.reservations.noteKo },
    {
      label: t('전화번호'),
      value: fill(t('{phone} (안심번호 {safety})'), {
        phone: info.contact.phoneDisplay,
        safety: info.contact.safetyPhone,
      }),
    },
  ];

  return (
    <section className="sb-container sb-section">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <FactsTable
            id="restaurant-facts-heading"
            title={t("성북동양조장 한눈에 보기")}
            rows={rows}
            footer={
              <>
                <Link href="/menu" className="sb-btn sb-btn-primary">
                  {t("메뉴판과 가격 보기")}
                </Link>
                <Link href="/visit" className="sb-btn sb-btn-outline">
                  {t("매장 이용 · 산책 안내")}
                </Link>
                <Link href="/location" className="sb-btn sb-btn-outline">
                  {t("오시는 길 · 주차")}
                </Link>
              </>
            }
          />
        </div>
        <div className="grid grid-cols-2 gap-4 lg:sticky lg:top-24 lg:col-span-4 lg:grid-cols-1">
          <div className="sb-media aspect-[4/5]">
            <Image
              src="/images/space/seongbukdong-brewery-exterior-corner.jpg"
              alt={t("성북로 64 적벽돌 건물 1층 성북동양조장 입구")}
              fill
              sizes="(max-width: 1024px) 50vw, 30vw"
              className="sb-parallax scale-[1.16] object-cover"
            />
          </div>
          <div className="sb-media aspect-[4/5] lg:aspect-[4/3]">
            <Image
              src="/images/space/seongbukdong-brewery-hours-sign.jpg"
              alt={t("성북동양조장 영업시간 안내 입간판")}
              fill
              sizes="(max-width: 1024px) 50vw, 30vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
