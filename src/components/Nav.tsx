"use client";

import { useLocale } from "@/lib/locale-context";
import { SECTION_IDS } from "@/lib/site-links";
import type { Locale } from "@/lib/dictionaries";

const LOCALES: { value: Locale; label: string }[] = [
  { value: "sl", label: "SL" },
  { value: "en", label: "EN" },
];

// On a subpage the section links point back to the home page of the current language.
export default function Nav({ homePath }: { homePath?: string }) {
  const { locale, setLocale, t } = useLocale();
  const sectionHref = (id: string) => `${homePath ?? ""}#${id}`;

  const links = [
    { href: sectionHref(SECTION_IDS.services), label: t.nav.services },
    { href: sectionHref(SECTION_IDS.work), label: t.nav.work },
    { href: sectionHref(SECTION_IDS.about), label: t.nav.about },
    { href: sectionHref(SECTION_IDS.contact), label: t.nav.contact },
  ];

  return (
    <>
      <a
        href={`#${SECTION_IDS.content}`}
        className="sr-only rounded-full bg-button px-4 py-2 text-sm font-semibold text-button-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60]"
      >
        {t.nav.skip}
      </a>
      <nav className="glass glass-nav fade-up flex items-center justify-between gap-4 rounded-full py-2.5 pr-2.5 pl-5">
        <a
          href={homePath ?? `#${SECTION_IDS.top}`}
          aria-label="Tadej Ferk"
          className="flex cursor-pointer items-end gap-1 py-3 pl-1 text-[1.375rem] leading-none font-extrabold tracking-[0.16em] transition-opacity hover:opacity-80"
        >
          TF
          <span className="mb-0.5 h-2 w-2 bg-logo-dot" aria-hidden="true" />
        </a>

        <div className="hidden gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="cursor-pointer py-3 text-sm text-tag transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label={t.nav.language}
            className="flex rounded-full border border-white/[0.08] bg-black/30 p-0.5"
          >
            {LOCALES.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                onClick={() => setLocale(value)}
                aria-pressed={locale === value}
                className={`h-11 cursor-pointer rounded-full px-3.5 text-xs font-semibold tracking-[0.08em] transition-colors ${
                  locale === value
                    ? "bg-white/[0.14] text-white shadow-inset-highlight"
                    : "text-ink-faint hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <a
            href={sectionHref(SECTION_IDS.contact)}
            className="btn-primary inline-flex h-11 cursor-pointer items-center rounded-full bg-button px-4 text-sm font-semibold text-button-ink sm:px-4.5"
          >
            {t.nav.cta}
          </a>
        </div>
      </nav>
    </>
  );
}
