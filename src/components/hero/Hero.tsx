"use client";

import Image from "next/image";
import { useLocale } from "@/lib/locale-context";
import { caseStudyPath } from "@/lib/case-studies";
import { PROJECT_LINKS, SECTION_IDS, SOCIAL_LINKS } from "@/lib/site-links";
import type { ProductKind } from "@/lib/dictionaries";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";

const PRODUCT_LINKS: Record<ProductKind, string> = {
  futwizard: PROJECT_LINKS.futwizard,
  parcelRadar: PROJECT_LINKS.parcelRadar,
  denmotion: PROJECT_LINKS.denmotion,
  atlas: PROJECT_LINKS.saas,
};

const PRODUCT_ACCENTS: Record<ProductKind, string> = {
  futwizard: "bg-futwizard-green",
  parcelRadar: "bg-mint",
  denmotion: "bg-peach",
  atlas: "bg-lilac",
};

const CARD = "glass relative overflow-hidden rounded-[1.75rem]";

export default function Hero() {
  const { locale, t } = useLocale();

  return (
    <section
      id={SECTION_IDS.top}
      className="grid gap-4 pt-10 pb-14 sm:grid-cols-2 lg:grid-cols-12 lg:pt-14"
    >
      <div
        className={`${CARD} fade-up flex flex-col justify-between p-8 sm:col-span-2 sm:p-10 lg:col-span-6 lg:row-span-2`}
      >
        <div>
          <p className="inline-flex items-center gap-2 text-sm text-ink-soft">
            <span className="relative inline-flex h-2 w-2">
              <span className="status-ping absolute inset-0 rounded-full bg-status" />
              <span className="relative h-2 w-2 rounded-full bg-status" />
            </span>
            {t.hero.badge}
          </p>
          <h1 className="mt-6 text-[2.75rem] leading-[1] font-semibold tracking-[-0.05em] sm:text-6xl lg:text-[3.5rem] xl:text-[4rem]">
            {t.hero.titleStart}
            <br />
            {t.hero.titleJoin}{" "}
            <span className="text-gradient pr-2 font-serif font-normal tracking-[-0.02em] italic">
              {t.hero.titleEmphasis}
            </span>
          </h1>
          <p className="mt-6 max-w-[30rem] leading-relaxed text-ink-dim">
            {t.hero.subtitle}
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`#${SECTION_IDS.work}`}
            className="btn-primary inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full bg-button px-6 text-[0.9375rem] font-semibold text-button-ink"
          >
            {t.hero.ctaWork} →
          </a>
        </div>
      </div>

      <div
        className={`${CARD} fade-up min-h-[22rem] [animation-delay:0.1s] sm:row-span-2 lg:col-span-3`}
      >
        <Image
          src="/tadej-ferk.webp"
          alt="Tadej Ferk"
          fill
          priority
          sizes="(min-width: 1024px) 20rem, 90vw"
          className="object-cover object-[50%_25%]"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-5 pt-16">
          <p className="text-xl font-semibold tracking-[-0.02em]">Tadej Ferk</p>
          <p className="text-sm text-ink-soft">{t.hero.role}</p>
        </div>
      </div>

      <div className="fade-up relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-accent-deep to-accent-ink p-7 shadow-[0_30px_80px_-30px_rgba(124,108,255,0.6)] [animation-delay:0.2s] lg:col-span-3">
        <p className="text-[2.25rem] leading-[1] font-semibold tracking-[-0.04em]">
          {t.hero.contactTitle}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <a
            href={`#${SECTION_IDS.contact}`}
            className="inline-flex h-10 cursor-pointer items-center rounded-full bg-white px-4 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90"
          >
            {t.hero.ctaContact}
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/35 transition-colors hover:bg-white/15"
          >
            <LinkedInIcon className="h-4.5 w-4.5" />
          </a>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/35 transition-colors hover:bg-white/15"
          >
            <GitHubIcon className="h-5 w-5" />
          </a>
        </div>
      </div>

      <div
        className={`${CARD} fade-up flex flex-col justify-between p-7 [animation-delay:0.3s] lg:col-span-3`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -bottom-16 h-44 w-44 rounded-full bg-mint/25 blur-3xl"
        />
        <p className="relative text-[4.5rem] leading-[0.9] font-semibold tracking-[-0.06em] text-mint">
          {t.hero.experience.value}
        </p>
        <p className="relative mt-4 text-ink-soft">{t.hero.experience.label}</p>
      </div>

      <div className={`${CARD} fade-up [animation-delay:0.35s] sm:col-span-2 lg:col-span-7`}>
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <span className="font-mono text-xs text-ink-faint uppercase">
            {t.hero.liveTitle}
          </span>
          <span className="inline-flex items-center gap-2 text-xs text-status-soft">
            <span
              className="h-2 w-2 rounded-full bg-status"
              aria-hidden="true"
            />
            {t.hero.liveStatus}
          </span>
        </div>
        <ul className="grid sm:grid-cols-2">
          {t.hero.products.map((product, index) => (
            <li
              key={product.name}
              className={`border-line sm:odd:border-r ${index < t.hero.products.length - 2 ? "border-b" : ""}`}
            >
              <a
                href={PRODUCT_LINKS[product.kind]}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex cursor-pointer items-center gap-4 px-6 py-4 transition-colors hover:bg-white/[0.04]"
              >
                <span
                  className={`h-9 w-1 shrink-0 rounded-full ${PRODUCT_ACCENTS[product.kind]}`}
                  aria-hidden="true"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold">
                    {product.name}
                  </span>
                  <span className="block truncate text-xs text-ink-mute">
                    {product.metric}
                  </span>
                </span>
                <span
                  className="text-ink-faint transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <a
        href={caseStudyPath(locale, "futwizard")}
        className={`${CARD} fade-up group flex cursor-pointer items-center gap-6 p-7 [animation-delay:0.4s] sm:col-span-2 lg:col-span-5`}
      >
        <div className="relative z-10 min-w-0 flex-1">
          <p className="font-mono text-xs text-ink-faint uppercase">
            Futwizard
          </p>
          <p className="mt-3 text-[2.75rem] leading-[1] font-semibold tracking-[-0.05em] text-futwizard-green">
            {t.hero.highlight.value}
          </p>
          <p className="mt-2 text-sm text-ink-dim">{t.hero.highlight.label}</p>
          <p className="mt-4 text-sm font-medium text-ink transition-transform group-hover:translate-x-1">
            {t.work.caseStudy} →
          </p>
        </div>
        <Image
          src="/showcase/futwizard-ball.webp"
          alt=""
          width={900}
          height={617}
          sizes="12rem"
          className="float-slow pointer-events-none w-28 shrink-0 sm:w-48"
        />
      </a>
    </section>
  );
}
