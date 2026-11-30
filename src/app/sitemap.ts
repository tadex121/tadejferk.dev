import type { MetadataRoute } from "next";
import { LOCALE_PATHS, SITE_URL } from "@/lib/site";
import { CASE_STUDY_SLUGS, caseStudyPaths } from "@/lib/case-studies";

function localized(paths: Record<"sl" | "en", string>) {
  return { sl: `${SITE_URL}${paths.sl}`, en: `${SITE_URL}${paths.en}` };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const home = localized(LOCALE_PATHS);
  const caseStudies = CASE_STUDY_SLUGS.flatMap((slug) => {
    const languages = localized(caseStudyPaths(slug));
    return [
      {
        url: languages.sl,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        alternates: { languages },
      },
      {
        url: languages.en,
        changeFrequency: "monthly" as const,
        priority: 0.7,
        alternates: { languages },
      },
    ];
  });
  return [
    {
      url: home.sl,
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages: home },
    },
    {
      url: home.en,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: { languages: home },
    },
    ...caseStudies,
  ];
}
