import { Figtree, Newsreader, Noto_Sans, Noto_Sans_JP, Noto_Sans_KR, Noto_Sans_SC, Noto_Sans_TC, Noto_Sans_Thai } from 'next/font/google';
import localFont from 'next/font/local';

/* 제목: Newsreader(라틴·숫자) + 마루부리(한글). 본문: Figtree + Noto Sans KR */
const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-newsreader',
  display: 'swap',
  style: ['normal', 'italic'],
});

const figtree = Figtree({
  subsets: ['latin'],
  variable: '--font-figtree',
  display: 'swap',
});

const notoSansKR = Noto_Sans_KR({
  subsets: ['latin'],
  variable: '--font-noto-sans-kr',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

/* 키릴·베트남어·라틴 확장. 한 번에 여러 문자 세트를 넣으면 빌드가 실패해서 나눈다. */
const notoLatin = Noto_Sans({
  subsets: ['latin'],
  variable: '--font-noto-ext',
  display: 'swap',
  weight: ['400', '500', '700'],
  preload: false,
});

const notoLatinExt = Noto_Sans({
  subsets: ['latin-ext'],
  variable: '--font-noto-latinext',
  display: 'swap',
  weight: ['400', '700'],
  preload: false,
});

const notoCyrillic = Noto_Sans({
  subsets: ['cyrillic'],
  variable: '--font-noto-cyr',
  display: 'swap',
  weight: ['400', '700'],
  preload: false,
});

const notoVietnamese = Noto_Sans({
  subsets: ['vietnamese'],
  variable: '--font-noto-vi',
  display: 'swap',
  weight: ['400', '700'],
  preload: false,
});

const notoJP = Noto_Sans_JP({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-noto-jp',
  display: 'swap',
  preload: false,
});

const notoSC = Noto_Sans_SC({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-noto-sc',
  display: 'swap',
  preload: false,
});

const notoTC = Noto_Sans_TC({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-noto-tc',
  display: 'swap',
  preload: false,
});

const notoThai = Noto_Sans_Thai({
  weight: ['400', '500', '700'],
  subsets: ['thai'],
  variable: '--font-noto-thai',
  display: 'swap',
  preload: false,
});

const maruBuri = localFont({
  src: '../fonts/MaruBuri-Regular.subset.woff2',
  variable: '--font-maruburi',
  display: 'swap',
  weight: '400',
  fallback: ['Noto Serif KR', 'AppleMyungjo', 'serif'],
});

export const fontVariables = [
  newsreader.variable,
  figtree.variable,
  notoSansKR.variable,
  maruBuri.variable,
  notoLatin.variable,
  notoLatinExt.variable,
  notoCyrillic.variable,
  notoVietnamese.variable,
  notoJP.variable,
  notoSC.variable,
  notoTC.variable,
  notoThai.variable,
].join(' ');
