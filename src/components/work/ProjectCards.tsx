"use client";

import Image from "next/image";
import Link from "next/link";
import { caseStudyPath } from "@/lib/case-studies";
import TiltCard from "./TiltCard";
import FutwizardSimulator from "./FutwizardSimulator";
import ScrollPreview from "./ScrollPreview";
import { Glow, Pill, StackTags } from "./ProjectTags";
import { PROJECT_LINKS } from "@/lib/site-links";
import { useLocale } from "@/lib/locale-context";

const FUTWIZARD_STACK = [
  "Chrome Extension",
  "TypeScript",
  "Laravel",
  "Node",
  "Stripe",
] as const;
const PARCEL_RADAR_STACK = ["Laravel", "PostGIS", "Vue 3"] as const;
const SAAS_STACK = ["Laravel", "Inertia", "Vue 3"] as const;
const DENMOTION_STACK = ["Laravel", "Inertia", "Vue 3", "Docker"] as const;

function ExternalArrow() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function CaseStudyArrow() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="transition-transform group-hover:translate-x-0.5"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function BrowserBar({ url, badge }: { url: string; badge?: string }) {
  return (
    <div className="flex items-center gap-2.5 border-b border-line px-4 py-3">
      <span className="h-2.5 w-2.5 rounded-full bg-white/[0.16]" />
      <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
      <span className="ml-2 max-w-80 min-w-0 flex-1 truncate rounded-lg bg-white/[0.06] px-3 py-1.5 font-mono text-xs text-tag">
        {url}
      </span>
      {badge && (
        <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-status/[0.12] px-2.5 py-1.25 text-[0.6875rem] text-status-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-status" />
          {badge}
        </span>
      )}
    </div>
  );
}

export function FutwizardCard() {
  const { locale, t } = useLocale();

  return (
    <TiltCard className="md:col-span-2">
      <Link
        href={caseStudyPath(locale, "futwizard")}
        className="group flex h-full cursor-pointer flex-col gap-7 p-7 sm:p-9"
      >
        <Glow className="-top-10 -right-10 opacity-35" color="var(--accent)" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 right-2 hidden w-72 sm:block lg:w-80"
        >
          <div className="absolute inset-[18%] rounded-full bg-futwizard-green/30 blur-3xl" />
          <Image
            src="/showcase/futwizard-ball.webp"
            alt=""
            width={900}
            height={617}
            sizes="20rem"
            className="float-slow relative h-auto w-full"
          />
        </div>
        <div className="relative flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-[30rem]">
            <div className="flex flex-wrap gap-2">
              <Pill>{t.work.own}</Pill>
              <Pill tone="live">{t.work.live}</Pill>
            </div>
            <h3 className="mt-5 text-4xl font-semibold tracking-[-0.03em]">
              Futwizard
            </h3>
            <p className="mt-3.5 leading-[1.65] text-ink-dim">
              {t.work.futwizard.description}
            </p>
            <span className="glass btn-glass mt-6 inline-flex h-11 items-center gap-2 rounded-full px-4.5 text-sm font-medium">
              {t.work.caseStudy}
              <CaseStudyArrow />
            </span>
          </div>
        </div>

        <div className="glass glass-dark relative rounded-[1.25rem] p-2.5">
          <p className="px-2 pt-1 pb-2.5 text-xs text-ink-faint">
            {t.work.futwizard.simulatorNote}
          </p>
          <FutwizardSimulator />
        </div>

        <StackTags items={FUTWIZARD_STACK} />
      </Link>
    </TiltCard>
  );
}

export function ParcelRadarCard() {
  const { locale, t } = useLocale();

  return (
    <TiltCard>
      <Link
        href={caseStudyPath(locale, "parcel-radar")}
        className="group flex h-full cursor-pointer flex-col p-7 sm:p-8"
      >
        <div className="relative mb-7 aspect-[16/10] overflow-hidden rounded-2xl border border-line-strong lg:aspect-auto lg:min-h-56 lg:flex-1">
          <Image
            src="/showcase/parcelradar-desktop.webp"
            alt="Parcel Radar"
            fill
            sizes="(min-width: 1024px) 26rem, 90vw"
            className="object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute right-3 bottom-3 h-16 w-16 rounded-full border border-mint/25 bg-bg/60 backdrop-blur-md"
          >
            <div className="absolute inset-2.5 rounded-full border border-mint/20" />
            <div className="radar-sweep absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,color-mix(in_srgb,var(--mint)_45%,transparent),transparent_70deg)]" />
            <span className="absolute top-4 left-10 h-1.5 w-1.5 rounded-full bg-mint shadow-mint-glow" />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Pill>{t.work.own}</Pill>
          <Pill tone="live">{t.work.live}</Pill>
        </div>
        <h3 className="mt-4.5 text-[1.75rem] font-semibold tracking-[-0.03em]">
          Parcel Radar
        </h3>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-dim">
          {t.work.parcelRadar.description}
        </p>
        <dl className="mt-6 mb-7 grid grid-cols-3 gap-2">
          {t.work.parcelRadar.stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse rounded-xl border border-line bg-white/[0.03] px-3 py-3"
            >
              <dt className="mt-0.5 text-xs text-ink-faint">{stat.label}</dt>
              <dd className="text-lg font-semibold tracking-[-0.02em]">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <StackTags items={PARCEL_RADAR_STACK} />
          <span className="glass btn-glass inline-flex h-11 items-center gap-2 rounded-full px-4.5 text-sm font-medium">
            {t.work.caseStudy}
            <CaseStudyArrow />
          </span>
        </div>
      </Link>
    </TiltCard>
  );
}

export function SaasCard() {
  const { t } = useLocale();

  return (
    <TiltCard>
      <a
        href={PROJECT_LINKS.saas}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-full cursor-pointer flex-col p-7 sm:p-8"
      >
        <div className="glass glass-dark relative mb-7 flex flex-col overflow-hidden rounded-2xl lg:flex-1">
          <BrowserBar url="atlas.kdigital.si" />
          <ScrollPreview
            src="/showcase/atlas-store.webp"
            alt={t.work.saas.screenshotAlt}
            width={1000}
            height={2426}
            sizes="(min-width: 1024px) 26rem, 90vw"
            className="aspect-[16/10] lg:aspect-auto lg:min-h-56 lg:flex-1"
          />
        </div>
        <Pill>{t.work.own} · SaaS</Pill>
        <h3 className="mt-4.5 text-[1.75rem] font-semibold tracking-[-0.03em]">
          {t.work.saas.title}
        </h3>
        <p className="mt-3 mb-7 text-[0.9375rem] leading-relaxed text-ink-dim">
          {t.work.saas.description}
        </p>
        <div className="mt-auto">
          <StackTags items={SAAS_STACK} />
        </div>
      </a>
    </TiltCard>
  );
}

export function DenmotionCard() {
  const { t } = useLocale();

  return (
    <TiltCard className="md:col-span-2">
      <a
        href={PROJECT_LINKS.denmotion}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-full cursor-pointer flex-col gap-7 p-7 sm:p-9"
      >
        <Glow
          className="-bottom-20 -left-15 opacity-25"
          color="var(--accent-2)"
        />
        <div className="glass glass-dark relative flex flex-col overflow-hidden rounded-[1.125rem] lg:flex-1">
          <BrowserBar
            url="denmotionsports.com"
            badge={t.work.denmotion.server}
          />
          <ScrollPreview
            src="/showcase/denmotion-full.webp"
            alt={t.work.denmotion.screenshotAlt}
            width={1000}
            height={2794}
            sizes="(min-width: 1024px) 50rem, 90vw"
            className="aspect-[16/7] lg:aspect-auto lg:min-h-56 lg:flex-1"
          />
        </div>
        <div className="relative flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[30rem]">
            <div className="flex flex-wrap gap-2">
              <Pill>{t.work.client} · E-commerce</Pill>
              <Pill tone="live">{t.work.live}</Pill>
            </div>
            <h3 className="mt-4.5 text-[2rem] font-semibold tracking-[-0.03em]">
              Denmotion Sports
            </h3>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-dim">
              {t.work.denmotion.description}
            </p>
            <div className="mt-6">
              <StackTags items={DENMOTION_STACK} />
            </div>
          </div>
          <span className="glass btn-glass inline-flex h-11 items-center gap-2 rounded-full px-4.5 text-sm font-medium">
            {t.work.visit}
            <ExternalArrow />
          </span>
        </div>
      </a>
    </TiltCard>
  );
}
