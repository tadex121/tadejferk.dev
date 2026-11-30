import Link from "next/link";
import SiteBackground from "@/components/SiteBackground";
import MotionPreferences from "@/components/MotionPreferences";
import Nav from "@/components/Nav";
import { Pill, StackTags } from "@/components/work/ProjectTags";
import { LocaleProvider } from "@/lib/locale-context";
import { LOCALE_PATHS } from "@/lib/site";
import { SECTION_IDS } from "@/lib/site-links";
import { dictionaries, type Locale } from "@/lib/dictionaries";
import {
  CASE_STUDIES,
  CASE_STUDY_UI,
  caseStudyPath,
  caseStudyPaths,
  nextCaseStudy,
  type CaseStudySlug,
} from "@/lib/case-studies";
import CaseStudyVisual from "./CaseStudyVisual";
import {
  ArchitectureFlow,
  CaseSection,
  DecisionList,
  FeatureList,
  ProseBlock,
  ScoreBreakdown,
} from "./CaseStudySections";

const CONTAINER = "relative mx-auto max-w-7xl px-5 sm:px-10";

function ArrowIcon({
  direction,
}: {
  direction: "left" | "right" | "external";
}) {
  const path =
    direction === "external"
      ? "M7 17 17 7M8 7h9v9"
      : direction === "left"
        ? "M19 12H5m6-6-6 6 6 6"
        : "M5 12h14m-6-6 6 6-6 6";
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

export default function CaseStudyPage({
  locale,
  slug,
}: {
  locale: Locale;
  slug: CaseStudySlug;
}) {
  const study = CASE_STUDIES[slug];
  const content = study.content[locale];
  const ui = CASE_STUDY_UI[locale];
  const homePath = LOCALE_PATHS[locale];
  const next = nextCaseStudy(slug);
  const sectionIndex = (position: number) => `0${position}`;

  return (
    <LocaleProvider locale={locale} alternatePaths={caseStudyPaths(slug)}>
      <MotionPreferences>
        <div className="relative min-h-screen pt-6">
          <SiteBackground />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 top-0 z-40 h-24 bg-gradient-to-b from-bg via-bg/80 to-transparent"
          />
          <div className="sticky top-4 z-50 mx-auto max-w-7xl px-5 sm:px-10">
            <Nav homePath={homePath} />
          </div>

          <main id={SECTION_IDS.content} className={CONTAINER}>
            <header className="pt-14 pb-12 lg:pt-20">
              <Link
                href={`${homePath === "/" ? "" : homePath}/#${SECTION_IDS.work}`}
                className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink-faint transition-colors hover:text-white"
              >
                <ArrowIcon direction="left" />
                {ui.back}
              </Link>
              <div className="mt-10 flex flex-wrap gap-2">
                <Pill>{content.badge}</Pill>
                <Pill tone="live">{ui.eyebrow}</Pill>
              </div>
              <h1 className="mt-6 text-[2.75rem] leading-[1.02] font-semibold tracking-[-0.045em] sm:text-6xl lg:text-[5rem]">
                {content.title}
                <br />
                <span className="text-gradient pr-2 font-serif text-[0.62em] font-normal tracking-[-0.02em] italic">
                  {content.tagline}
                </span>
              </h1>
              <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
                <p className="max-w-[40rem] text-lg leading-relaxed text-ink-dim">
                  {content.intro}
                </p>
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex h-13 cursor-pointer items-center gap-2.5 rounded-full bg-button px-6.5 text-[0.9375rem] font-semibold text-button-ink"
                >
                  {ui.open} {study.liveLabel}
                  <ArrowIcon direction="external" />
                </a>
              </div>
              <dl className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {content.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="glass flex flex-col-reverse rounded-2xl px-5 py-4"
                  >
                    <dt className="mt-1 text-sm text-ink-faint">
                      {stat.label}
                    </dt>
                    <dd className="text-3xl font-semibold tracking-[-0.03em]">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </header>

            <div className="pb-16">
              <CaseStudyVisual slug={slug} />
            </div>

            <CaseSection index={sectionIndex(1)} label={ui.problem}>
              <ProseBlock paragraphs={content.problem} />
            </CaseSection>
            <CaseSection index={sectionIndex(2)} label={ui.features}>
              <FeatureList items={content.features} />
            </CaseSection>
            <CaseSection index={sectionIndex(3)} label={ui.architecture}>
              <ArchitectureFlow
                nodes={content.architecture}
                note={content.architectureNote}
              />
              {content.score && <ScoreBreakdown score={content.score} />}
            </CaseSection>
            <CaseSection index={sectionIndex(4)} label={ui.decisions}>
              <DecisionList decisions={content.decisions} />
            </CaseSection>
            <CaseSection index={sectionIndex(5)} label={ui.result}>
              <ProseBlock paragraphs={[content.result]} />
              <p className="mt-10 mb-3 text-sm text-ink-faint">{ui.stack}</p>
              <StackTags items={study.stack} />
            </CaseSection>

            <nav className="grid gap-4 border-t border-line py-14 md:grid-cols-2">
              <Link
                href={caseStudyPath(locale, next.slug)}
                className="glass btn-glass group flex cursor-pointer flex-col rounded-[1.25rem] p-7"
              >
                <span className="text-sm text-ink-faint">{ui.next}</span>
                <span className="mt-2 flex items-center gap-3 text-3xl font-semibold tracking-[-0.03em]">
                  {next.name}
                  <span className="transition-transform group-hover:translate-x-1">
                    <ArrowIcon direction="right" />
                  </span>
                </span>
                <span className="mt-2 text-ink-dim">
                  {next.content[locale].tagline}
                </span>
              </Link>
              <a
                href={`${homePath === "/" ? "" : homePath}/#${SECTION_IDS.contact}`}
                className="glass btn-glass flex cursor-pointer flex-col justify-between rounded-[1.25rem] p-7"
              >
                <span className="text-3xl font-semibold tracking-[-0.03em]">
                  {ui.contactTitle}
                </span>
                <span className="mt-6 inline-flex items-center gap-2 text-lilac">
                  {ui.contactCta}
                  <ArrowIcon direction="right" />
                </span>
              </a>
            </nav>

            <footer className="border-t border-line pt-7 pb-10 text-[0.8125rem] text-ink-mute">
              © {new Date().getFullYear()}{" "}
              {dictionaries[locale].contact.footerLeft}
            </footer>
          </main>
        </div>
      </MotionPreferences>
    </LocaleProvider>
  );
}
