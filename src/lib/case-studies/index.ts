import type { Metadata } from "next";
import type { Locale } from "../dictionaries";
import { SITE_COPY, SITE_NAME, SITE_URL } from "../site";
import { futwizardCaseStudy } from "./futwizard";
import { parcelRadarCaseStudy } from "./parcel-radar";
import { CASE_STUDY_SLUGS, type CaseStudy, type CaseStudySlug } from "./types";

export { CASE_STUDY_SLUGS, type CaseStudy, type CaseStudySlug };

export const CASE_STUDIES: Record<CaseStudySlug, CaseStudy> = {
  futwizard: futwizardCaseStudy,
  "parcel-radar": parcelRadarCaseStudy,
};

const CASE_STUDY_BASE: Record<Locale, string> = {
  sl: "/projekti",
  en: "/en/projects",
};

export function caseStudyPath(locale: Locale, slug: CaseStudySlug) {
  return `${CASE_STUDY_BASE[locale]}/${slug}`;
}

export function caseStudyPaths(slug: CaseStudySlug): Record<Locale, string> {
  return { sl: caseStudyPath("sl", slug), en: caseStudyPath("en", slug) };
}

export function isCaseStudySlug(value: string): value is CaseStudySlug {
  return (CASE_STUDY_SLUGS as readonly string[]).includes(value);
}

export function nextCaseStudy(slug: CaseStudySlug): CaseStudy {
  const index = CASE_STUDY_SLUGS.indexOf(slug);
  return CASE_STUDIES[CASE_STUDY_SLUGS[(index + 1) % CASE_STUDY_SLUGS.length]];
}

export const CASE_STUDY_UI: Record<
  Locale,
  {
    back: string;
    eyebrow: string;
    open: string;
    problem: string;
    features: string;
    architecture: string;
    decisions: string;
    result: string;
    stack: string;
    next: string;
    contactTitle: string;
    contactCta: string;
    titleSuffix: string;
  }
> = {
  sl: {
    back: "Vsi projekti",
    eyebrow: "Kako je nastalo",
    open: "Odpri",
    problem: "Problem",
    features: "Kaj dela",
    architecture: "Arhitektura",
    decisions: "Ključne odločitve",
    result: "Rezultat",
    stack: "Tehnologije",
    next: "Naslednji projekt",
    contactTitle: "Imate podoben projekt?",
    contactCta: "Pišite mi",
    titleSuffix: "kako je nastalo",
  },
  en: {
    back: "All projects",
    eyebrow: "How it was built",
    open: "Open",
    problem: "The problem",
    features: "What it does",
    architecture: "Architecture",
    decisions: "Key decisions",
    result: "The result",
    stack: "Stack",
    next: "Next project",
    contactTitle: "Have a similar project?",
    contactCta: "Get in touch",
    titleSuffix: "how it was built",
  },
};

export function buildCaseStudyMetadata(
  locale: Locale,
  slug: CaseStudySlug,
): Metadata {
  const study = CASE_STUDIES[slug];
  const content = study.content[locale];
  const paths = caseStudyPaths(slug);
  const title = `${study.name} - ${CASE_STUDY_UI[locale].titleSuffix} | ${SITE_NAME}`;
  const ogImage = SITE_COPY[locale].ogImage;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description: content.metaDescription,
    alternates: {
      canonical: paths[locale],
      languages: { sl: paths.sl, en: paths.en, "x-default": paths.sl },
    },
    openGraph: {
      type: "article",
      url: paths[locale],
      siteName: SITE_NAME,
      title,
      description: content.metaDescription,
      locale: SITE_COPY[locale].ogLocale,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: content.metaDescription,
      images: [ogImage],
    },
  };
}
