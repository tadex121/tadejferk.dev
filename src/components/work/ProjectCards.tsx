"use client";

import Image from "next/image";
import Link from "next/link";
import { caseStudyPath } from "@/lib/case-studies";
import TiltCard from "./TiltCard";
import FutwizardSimulator from "./FutwizardSimulator";
import { ShowcaseCard, WideShowcaseCard } from "./ShowcaseCard";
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
const NUTRISAFE_STACK = [
  "Flutter",
  "Laravel",
  "OpenAI",
  "In-App Purchase",
] as const;
const NK_DOL_STACK = ["Laravel", "Inertia", "Vue 3", "MySQL"] as const;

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
    <ShowcaseCard
      href={PROJECT_LINKS.saas}
      domain="atlas.kdigital.si"
      screenshot={{
        src: "/showcase/atlas-store.webp",
        alt: t.work.saas.screenshotAlt,
        width: 1000,
        height: 2426,
      }}
      pills={<Pill>{t.work.own} · SaaS</Pill>}
      title={t.work.saas.title}
      description={t.work.saas.description}
      stack={SAAS_STACK}
    />
  );
}

export function NutriSafeCard() {
  const { t } = useLocale();

  return (
    <ShowcaseCard
      href={PROJECT_LINKS.nutrisafe}
      domain="nutrisafe.app"
      screenshot={{
        src: "/showcase/nutrisafe-full.webp",
        alt: t.work.nutrisafe.screenshotAlt,
        width: 1000,
        height: 1775,
      }}
      pills={
        <>
          <Pill>{t.work.own} · iOS</Pill>
          <Pill tone="live">App Store</Pill>
        </>
      }
      title="NutriSafe"
      description={t.work.nutrisafe.description}
      stack={NUTRISAFE_STACK}
    />
  );
}

export function DenmotionCard() {
  const { t } = useLocale();

  return (
    <WideShowcaseCard
      href={PROJECT_LINKS.denmotion}
      domain="denmotionsports.com"
      badge={t.work.denmotion.server}
      screenshot={{
        src: "/showcase/denmotion-full.webp",
        alt: t.work.denmotion.screenshotAlt,
        width: 1000,
        height: 2794,
      }}
      pills={
        <>
          <Pill>{t.work.client} · E-commerce</Pill>
          <Pill tone="live">{t.work.live}</Pill>
        </>
      }
      title="Denmotion Sports"
      description={t.work.denmotion.description}
      stack={DENMOTION_STACK}
      visitLabel={t.work.visit}
      glowColor="var(--accent-2)"
    />
  );
}

export function NkDolCard() {
  const { t } = useLocale();

  return (
    <WideShowcaseCard
      href={PROJECT_LINKS.nkDol}
      domain="nk-dol.si"
      screenshot={{
        src: "/showcase/nkdol-full.webp",
        alt: t.work.nkDol.screenshotAlt,
        width: 1000,
        height: 1455,
      }}
      pills={
        <>
          <Pill>{t.work.nkDol.tag}</Pill>
          <Pill tone="live">{t.work.live}</Pill>
        </>
      }
      title="NK Dol"
      description={t.work.nkDol.description}
      stack={NK_DOL_STACK}
      visitLabel={t.work.visit}
      glowColor="var(--accent)"
    />
  );
}
