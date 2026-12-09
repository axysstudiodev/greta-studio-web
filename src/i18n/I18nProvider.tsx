'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import en from './en.json';
import es from './es.json';

export type Locale = 'en' | 'es';
type Dictionary = typeof en;

const DICTIONARIES: Record<Locale, Dictionary> = { en, es };
const STORAGE_KEY = 'greta_web_locale';

interface I18nContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: Dictionary;
}

const I18nContext = createContext<I18nContextValue>({
  locale: 'en',
  setLocale: () => {},
  t: en,
});

function isSpanishRoute(pathname: string | null): boolean {
  if (!pathname) return false;
  return pathname === '/es' || pathname.startsWith('/es/');
}

function getLocalizedCounterpart(pathname: string | null, target: Locale): string | null {
  if (!pathname) return null;
  if (target === 'es') {
    if (pathname === '/') return '/es';
    if (pathname === '/terms') return '/es/terms';
    if (pathname === '/privacy') return '/es/privacy';
    return null;
  }
  if (pathname === '/es') return '/';
  if (pathname === '/es/terms') return '/terms';
  if (pathname === '/es/privacy') return '/privacy';
  return null;
}

export function I18nProvider({
  children,
  initialLocale = 'en',
}: {
  children: React.ReactNode;
  initialLocale?: Locale;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const routeLocale: Locale = isSpanishRoute(pathname) ? 'es' : initialLocale;
  const [locale, setLocaleState] = useState<Locale>(routeLocale);

  // Sync state whenever the route changes between `/` and `/es`
  useEffect(() => {
    setLocaleState(routeLocale);
    document.documentElement.lang = routeLocale;
  }, [routeLocale]);

  // First-visit browser language convenience on `/` & stored locale on `/success`
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);

      // Non-indexed dynamic pages like `/success` adapt in-place without changing URL
      if (pathname === '/success') {
        if (saved === 'en' || saved === 'es') {
          setLocaleState(saved);
          document.documentElement.lang = saved;
          return;
        }
        const browserLang = (navigator.language || 'en').toLowerCase();
        const detected: Locale = browserLang.startsWith('es') ? 'es' : 'en';
        setLocaleState(detected);
        document.documentElement.lang = detected;
        return;
      }

      // On root `/`, gently route first-time Spanish browsers to `/es` (Googlebot uses en-US and stays on `/`)
      if (pathname === '/' && !saved) {
        const browserLang = (navigator.language || 'en').toLowerCase();
        if (browserLang.startsWith('es')) {
          router.replace('/es');
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, [pathname, router]);

  const setLocale = (next: Locale) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.lang = next;
    } catch {
      // Ignore storage errors
    }

    const targetPath = getLocalizedCounterpart(pathname, next);
    if (targetPath && targetPath !== pathname) {
      const hash = typeof window !== 'undefined' ? window.location.hash : '';
      router.push(`${targetPath}${hash}`);
      return;
    }

    setLocaleState(next);
  };

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      setLocale,
      t: DICTIONARIES[locale],
    }),
    [locale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
