import { notFound } from "next/navigation";
import CaseStudyPage from "@/components/case-study/CaseStudyPage";
import {
  CASE_STUDY_SLUGS,
  buildCaseStudyMetadata,
  isCaseStudySlug,
} from "@/lib/case-studies";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  return isCaseStudySlug(slug) ? buildCaseStudyMetadata("sl", slug) : {};
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  if (!isCaseStudySlug(slug)) notFound();
  return <CaseStudyPage locale="sl" slug={slug} />;
}
