import type { Metadata } from 'next';
import MenuStartGate from './MenuStartGate';

export const metadata: Metadata = {
  title: '메뉴 시작하기 · 성북동양조장',
  robots: { index: false, follow: true },
};

// 오프라인 메뉴판 QR 코드 / 인스타그램 프로필 링크용 진입 게이트
export default function MenuStartPage() {
  return <MenuStartGate />;
}
