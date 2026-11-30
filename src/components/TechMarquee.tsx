"use client";

import { TECH_STACK } from "@/lib/site-links";
import { useLocale } from "@/lib/locale-context";

// Listed twice so the -50% loop lands on an identical frame.
const LOOPED_STACK = [...TECH_STACK, ...TECH_STACK];

export default function TechMarquee() {
  const { t } = useLocale();

  return (
    <div
      role="region"
      aria-label={t.techLabel}
      className="relative overflow-hidden border-y border-line bg-white/[0.015] [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]"
    >
      <div className="marquee flex w-max py-4 sm:py-6.5">
        {LOOPED_STACK.map((technology, index) => (
          <span
            key={`${technology}-${index}`}
            aria-hidden={index >= TECH_STACK.length}
            className="inline-flex items-center gap-7 pr-7 text-base font-medium sm:text-xl tracking-[-0.01em] whitespace-nowrap text-ink-mute"
          >
            {technology}
            <span className="h-1.25 w-1.25 rounded-full bg-white/25" />
          </span>
        ))}
      </div>
    </div>
  );
}
