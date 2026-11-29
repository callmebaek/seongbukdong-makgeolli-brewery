import Link from 'next/link';
import { fontVariables } from '@/lib/fonts';
import { InkVillage, Moon } from '@/components/brand/LabelArt';

export default function NotFound() {
  return (
    <html lang="ko" className={`antialiased ${fontVariables}`}>
      <body className="min-h-screen bg-paper text-ink">
        <main className="hanji-texture flex min-h-screen flex-col items-center justify-between overflow-hidden px-6 pt-24">
          <div className="max-w-md text-center">
            <Moon className="mx-auto w-14" />
            <p className="sb-display mt-6 text-[4.5rem] leading-none text-moon-deep">404</p>
            <h1 className="sb-display mt-4 text-[1.75rem]">페이지를 찾을 수 없습니다</h1>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-soft">
              요청하신 주소가 변경되었거나 존재하지 않습니다. 성북동양조장 홈이나 메뉴판에서 원하시는 정보를 확인해 주세요.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/ko" className="sb-btn sb-btn-primary">
                홈으로 이동
              </Link>
              <Link href="/ko/menu" className="sb-btn sb-btn-moon">
                메뉴 보기
              </Link>
            </div>
          </div>
          <InkVillage decorative className="mt-12 max-w-4xl opacity-80" />
        </main>
      </body>
    </html>
  );
}
