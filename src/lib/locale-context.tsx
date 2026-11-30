"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { dictionaries, type Locale } from "./dictionaries";
import { LOCALE_PATHS } from "./site";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

const LOCALE_SWITCH_ATTRIBUTE = "localeSwitch";
const LOCALE_SWITCH_SETTLE_MS = 600;
const INTRO_PLAYED_ATTRIBUTE = "introPlayed";
const INTRO_DURATION_MS = 1600;

// True right after a language switch, so the new page skips its entrance animations.
export function isLocaleSwitching() {
  return (
    typeof document !== "undefined" &&
    document.documentElement.dataset[LOCALE_SWITCH_ATTRIBUTE] !== undefined
  );
}

export function LocaleProvider({
  locale,
  alternatePaths = LOCALE_PATHS,
  children,
}: {
  locale: Locale;
  alternatePaths?: Record<Locale, string>;
  children: ReactNode;
}) {
  const router = useRouter();

  // The shared root layout renders lang="sl", so the English page corrects it here.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Once the hero intro has run, it must never replay when a language page remounts.
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset[INTRO_PLAYED_ATTRIBUTE] !== undefined) return;
    const timer = window.setTimeout(() => {
      root.dataset[INTRO_PLAYED_ATTRIBUTE] = "";
    }, INTRO_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isLocaleSwitching()) return;
    const timer = window.setTimeout(() => {
      delete document.documentElement.dataset[LOCALE_SWITCH_ATTRIBUTE];
    }, LOCALE_SWITCH_SETTLE_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    router.prefetch(alternatePaths[locale === "sl" ? "en" : "sl"]);
  }, [alternatePaths, locale, router]);

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      document.documentElement.dataset[LOCALE_SWITCH_ATTRIBUTE] = "";
      document.documentElement.dataset[INTRO_PLAYED_ATTRIBUTE] = "";
      router.push(alternatePaths[next], { scroll: false });
    },
    [alternatePaths, locale, router],
  );

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used within LocaleProvider");
  return { ...context, t: dictionaries[context.locale] };
}
