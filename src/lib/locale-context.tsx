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

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const TRANSITION_TIMEOUT_MS = 1200;

// Each language page mounts its own provider, so the pending cross-fade lives outside React.
let finishPendingTransition: (() => void) | null = null;

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const router = useRouter();

  // The shared root layout renders lang="sl", so the English page corrects it here.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // The cross-fade waits until the other language page has rendered.
  useEffect(() => {
    finishPendingTransition?.();
    finishPendingTransition = null;
  }, []);

  useEffect(() => {
    router.prefetch(LOCALE_PATHS[locale === "sl" ? "en" : "sl"]);
  }, [locale, router]);

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      const navigate = () => router.push(LOCALE_PATHS[next], { scroll: false });
      const reduceMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;
      if (reduceMotion || typeof document.startViewTransition !== "function") {
        navigate();
        return;
      }
      document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            finishPendingTransition = resolve;
            window.setTimeout(resolve, TRANSITION_TIMEOUT_MS);
            navigate();
          }),
      );
    },
    [locale, router],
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
