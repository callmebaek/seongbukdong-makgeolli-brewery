import type { Metadata } from 'next';
import { GoogleAnalytics } from '@next/third-parties/google';
import { GA_ID } from '@/lib/constants';
import { fontVariables } from '@/lib/fonts';

// QR 코드 및 오프라인 안내용 진입 페이지입니다.
// 검색엔진 색인(index)에서 제외하여 정식 콘텐츠 페이지(/ko/menu 등)와 경쟁하지 않게 합니다.
export const metadata: Metadata = {
  title: '메뉴 시작하기 · 성북동양조장',
  robots: { index: false, follow: true },
};

export default function MenuStartLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={`h-full antialiased ${fontVariables}`}>
      <body className="min-h-full bg-paper text-ink">
        {children}
      </body>
      {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
    </html>
  );
}
