import type { Lang } from '../i18n';

/** Split a published figure into prefix / number / suffix so it can be counted up and still end on the exact string. */
export function splitMetric(v: string): { pre: string; num: number; decimals: number; grouped: boolean; post: string } | null {
  const m = v.match(/^(\D*?)(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?(.*)$/);
  if (!m) return null;
  const [, pre, int, frac = '', post] = m;
  return {
    pre,
    num: parseFloat(int.replace(/,/g, '') + frac),
    decimals: frac ? frac.length - 1 : 0,
    grouped: int.includes(','),
    post,
  };
}

export function formatNumber(n: number, decimals: number, grouped: boolean): string {
  const fixed = n.toFixed(decimals);
  if (!grouped) return fixed;
  const [i, f] = fixed.split('.');
  return i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? `.${f}` : '');
}

// ── Dates (always Gregorian, always Latin digits — matching how the series writes figures) ──

export const toISODate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export function parseISODate(s: string): Date | null {
  const m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return Number.isNaN(d.getTime()) ? null : d;
}

export const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

export const startOfToday = () => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
};

/** The coming Sunday (today, if today is Sunday) — Sunday opens the Saudi work week. */
export function upcomingSunday(from = startOfToday()): Date {
  return addDays(from, (7 - from.getDay()) % 7);
}

export function daysBetween(a: Date, b: Date): number {
  const ua = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const ub = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((ub - ua) / 86_400_000);
}

const fmtCache = new Map<string, Intl.DateTimeFormat>();
export function formatDate(d: Date, lang: Lang, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }): string {
  const locale = lang === 'ar' ? 'ar-SA-u-ca-gregory-nu-latn' : 'en-GB';
  const key = locale + JSON.stringify(opts);
  let f = fmtCache.get(key);
  if (!f) {
    f = new Intl.DateTimeFormat(locale, opts);
    fmtCache.set(key, f);
  }
  return f.format(d);
}
