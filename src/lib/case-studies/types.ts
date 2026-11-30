import type { Locale } from "../dictionaries";

export const CASE_STUDY_SLUGS = ["futwizard", "parcel-radar"] as const;
export type CaseStudySlug = (typeof CASE_STUDY_SLUGS)[number];

type Stat = { value: string; label: string };
type ArchitectureNode = { name: string; detail: string };
type Decision = { title: string; body: string };
type ScorePart = { label: string; points: number; detail: string };

export type CaseStudyContent = {
  badge: string;
  title: string;
  tagline: string;
  intro: string;
  metaDescription: string;
  stats: Stat[];
  problem: string[];
  features: string[];
  architecture: ArchitectureNode[];
  architectureNote: string;
  score?: { title: string; intro: string; parts: ScorePart[] };
  decisions: Decision[];
  result: string;
};

export type CaseStudy = {
  slug: CaseStudySlug;
  name: string;
  liveUrl: string;
  liveLabel: string;
  stack: readonly string[];
  content: Record<Locale, CaseStudyContent>;
};
