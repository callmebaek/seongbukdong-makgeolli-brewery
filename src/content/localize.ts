import { getLocale } from 'next-intl/server';
import de from './dict/de.json';
import en from './dict/en.json';
import es from './dict/es.json';
import fr from './dict/fr.json';
import id from './dict/id.json';
import ja from './dict/ja.json';
import ms from './dict/ms.json';
import ru from './dict/ru.json';
import th from './dict/th.json';
import vi from './dict/vi.json';
import zhHans from './dict/zh-hans.json';
import zhHant from './dict/zh-hant.json';

type Dict = Record<string, string>;

const dicts: Record<string, Dict> = {
  en,
  ja,
  'zh-hans': zhHans,
  'zh-hant': zhHant,
  fr,
  ru,
  th,
  vi,
  id,
  ms,
  de,
  es,
};

/** 한국어 문장 하나를 그 언어의 표현으로 바꾼다. 사전에 없으면 한국어를 그대로 둔다. */
export function tr(locale: string, ko: string): string {
  if (!ko || locale === 'ko') return ko;
  return dicts[locale]?.[ko] ?? ko;
}

function walk(value: unknown, dict: Dict): unknown {
  if (typeof value === 'string') return dict[value] ?? value;
  if (Array.isArray(value)) return value.map((item) => walk(item, dict));
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) out[key] = walk(item, dict);
    return out;
  }
  return value;
}

/** 데이터 객체 안의 한국어 문장만 바꾼다. 숫자·주소 코드·이미지 경로는 그대로다. */
export function localize<T>(locale: string, data: T): T {
  if (locale === 'ko') return data;
  const dict = dicts[locale];
  if (!dict) return data;
  return walk(data, dict) as T;
}

/** `{open}` 같은 칸을 값으로 채운다. 한국어 문장도 이 칸만 바뀌고 나머지는 그대로다. */
export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? ''));
}

/** 서버 컴포넌트용. 로케일을 한 번 읽고 문장·데이터를 번역한다. */
export async function tx(explicit?: string) {
  const locale = explicit ?? (await getLocale());
  return {
    locale,
    t: (ko: string) => tr(locale, ko),
    loc: <T>(data: T) => localize(locale, data),
  };
}
