import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Lang = 'ar' | 'en';
/** A bilingual string. Every piece of copy in the app is one of these. */
export type T = { ar: string; en: string };
export type Text = T | string;

export const tr = (v: Text | undefined, lang: Lang): string => (v == null ? '' : typeof v === 'string' ? v : v[lang]);

interface LangContextValue {
  lang: Lang;
  dir: 'rtl' | 'ltr';
  setLang: (l: Lang) => void;
  toggle: () => void;
  /** Pick the current language from a bilingual string. */
  t: (v: Text | undefined) => string;
}

const LangContext = createContext<LangContextValue | null>(null);

const STORAGE_KEY = 'bs.lang';

function readInitialLang(): Lang {
  try {
    const m = window.location.hash.match(/[?&]lang=(ar|en)/);
    if (m) return m[1] as Lang;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'ar' || saved === 'en') return saved;
  } catch {
    /* storage may be unavailable (private mode, file://) */
  }
  return 'ar';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLang);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
    // A ?lang= in the address only seeds the first visit; once the reader switches, drop it so reloads keep their choice.
    const { hash } = window.location;
    if (/[?&]lang=/.test(hash)) {
      const cleaned = hash.replace(/([?&])lang=(ar|en)&?/, '$1').replace(/[?&]$/, '');
      window.history.replaceState(null, '', cleaned || '#/');
    }
  }, [lang]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const toggle = useCallback(() => setLangState((l) => (l === 'ar' ? 'en' : 'ar')), []);

  const value = useMemo<LangContextValue>(
    () => ({ lang, dir: lang === 'ar' ? 'rtl' : 'ltr', setLang, toggle, t: (v) => tr(v, lang) }),
    [lang, setLang, toggle],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside <LangProvider>');
  return ctx;
}
