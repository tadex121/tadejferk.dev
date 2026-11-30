"use client";

import Image from "next/image";
import HeroScene from "./HeroScene";
import { useLocale } from "@/lib/locale-context";
import { SECTION_IDS } from "@/lib/site-links";

export default function Hero() {
  const { t } = useLocale();

  return (
    <section
      id={SECTION_IDS.top}
      className="grid items-center gap-14 pt-16 pb-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:pt-30 lg:pb-25"
    >
      <div>
        <div className="glass fade-up inline-flex items-center gap-2.5 rounded-full py-1.5 pr-3.5 pl-1.5 text-[0.8125rem] text-ink-soft [animation-delay:0.12s] lg:hidden">
          <Image
            src="/tadej-ferk.webp"
            alt="Tadej Ferk"
            width={28}
            height={28}
            priority
            className="h-7 w-7 rounded-full object-cover object-[50%_20%]"
          />
          <span className="font-semibold text-ink">Tadej Ferk</span>
          <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
          <span className="relative inline-flex h-2 w-2">
            <span className="status-ping absolute inset-0 rounded-full bg-status" />
            <span className="relative h-2 w-2 rounded-full bg-status" />
          </span>
          {t.hero.badge}
        </div>

        <h1 className="fade-up mt-7 text-[2.625rem] lg:mt-0 leading-[1.02] font-semibold tracking-[-0.045em] [animation-delay:0.24s] sm:text-[3.25rem] lg:text-[4.75rem]">
          {t.hero.titleStart}
          <br />
          {t.hero.titleJoin}{" "}
          <span className="text-gradient pr-2 font-serif font-normal tracking-[-0.02em] italic">
            {t.hero.titleEmphasis}
          </span>
        </h1>

        <p className="fade-up mt-7 max-w-[33.75rem] text-lg leading-relaxed text-ink-dim [animation-delay:0.36s]">
          {t.hero.subtitle}
        </p>

        <div className="fade-up mt-10 flex flex-wrap gap-3 [animation-delay:0.5s]">
          <a
            href={`#${SECTION_IDS.work}`}
            className="btn-primary inline-flex h-13 cursor-pointer items-center gap-2.5 rounded-full bg-button px-6.5 text-[0.9375rem] font-semibold text-button-ink"
          >
            {t.hero.ctaWork}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </a>
          <a
            href={`#${SECTION_IDS.contact}`}
            className="glass btn-glass inline-flex h-13 cursor-pointer items-center rounded-full px-6.5 text-[0.9375rem] font-medium"
          >
            {t.hero.ctaContact}
          </a>
        </div>

        <dl className="fade-up mt-14 grid max-w-[35rem] grid-cols-3 items-start gap-3 [animation-delay:0.5s]">
          {t.hero.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse border-t border-line-strong pt-4">
              <dt className="mt-1 text-[0.8125rem] text-ink-faint">{stat.label}</dt>
              <dd className="text-[1.625rem] font-semibold tracking-[-0.03em] sm:text-[2.125rem]">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <HeroScene />
    </section>
  );
}
