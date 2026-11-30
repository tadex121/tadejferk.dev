import type { Metadata } from "next";
import Link from "next/link";
import SiteBackground from "@/components/SiteBackground";
import { SECTION_IDS } from "@/lib/site-links";
import { caseStudyPath } from "@/lib/case-studies";

export const metadata: Metadata = {
  title: "404 - Tadej Ferk",
  robots: { index: false, follow: true },
};

const LINKS = [
  {
    href: `/#${SECTION_IDS.work}`,
    label: "Projekti",
    hint: "Futwizard, Parcel Radar, Denmotion, Atlas",
  },
  {
    href: caseStudyPath("sl", "futwizard"),
    label: "Kako je nastal Futwizard",
    hint: "2.400+ rešenih SBC izzivov",
  },
  {
    href: `/#${SECTION_IDS.contact}`,
    label: "Kontakt",
    hint: "Imate projekt? Pišite mi.",
  },
];

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      <SiteBackground />
      <header className="relative mx-auto flex w-full max-w-7xl items-center justify-between px-5 pt-8 sm:px-10">
        <Link
          href="/"
          aria-label="Tadej Ferk"
          className="flex cursor-pointer items-end gap-1 text-[1.375rem] leading-none font-extrabold tracking-[0.16em] transition-opacity hover:opacity-80"
        >
          TF
          <span className="mb-0.5 h-2 w-2 bg-logo-dot" aria-hidden="true" />
        </Link>
        <Link
          href="/en"
          className="text-sm text-ink-faint transition-colors hover:text-white"
        >
          English →
        </Link>
      </header>

      <main className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-5 py-16 sm:px-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="fade-up">
          <p className="font-mono text-[0.8125rem] tracking-[0.06em] text-lilac uppercase">
            Napaka 404 · Page not found
          </p>
          <h1 className="mt-6 text-[7rem] leading-[0.85] font-semibold tracking-[-0.07em] sm:text-[11rem] lg:text-[13rem]">
            4
            <span className="text-gradient pr-3 font-serif font-normal tracking-[-0.02em] italic">
              0
            </span>
            4
          </h1>
          <p className="mt-8 max-w-[30rem] text-2xl leading-snug font-semibold tracking-[-0.02em]">
            Te strani ni. Je pa veliko drugih, ki res delujejo.
          </p>
          <p className="mt-3 max-w-[30rem] text-ink-dim">
            Povezava je morda zastarela ali pa ima tipkarsko napako. This page
            doesn&apos;t exist, but plenty of others do.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/"
              className="btn-primary inline-flex h-13 cursor-pointer items-center gap-2.5 rounded-full bg-button px-6.5 text-[0.9375rem] font-semibold text-button-ink"
            >
              Nazaj na začetek →
            </Link>
            <Link
              href="/en"
              className="glass btn-glass inline-flex h-13 cursor-pointer items-center rounded-full px-6.5 text-[0.9375rem] font-medium"
            >
              Home in English
            </Link>
          </div>
        </div>

        <div className="fade-up relative [animation-delay:0.15s]">
          <nav
            aria-label="Predlagane strani"
            className="glass glass-dark relative overflow-hidden rounded-3xl"
          >
            <p className="border-b border-line px-6 py-4 font-mono text-xs text-ink-faint uppercase">
              Morda iščete
            </p>
            <ul className="divide-y divide-line">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex cursor-pointer items-center justify-between gap-4 px-6 py-5 transition-colors hover:bg-white/[0.04]"
                  >
                    <span>
                      <span className="block font-semibold">{link.label}</span>
                      <span className="block text-sm text-ink-mute">
                        {link.hint}
                      </span>
                    </span>
                    <span
                      className="text-ink-faint transition-all group-hover:translate-x-1 group-hover:text-white"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </main>
    </div>
  );
}
