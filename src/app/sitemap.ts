import type { MetadataRoute } from "next";
import { LOCALE_PATHS, SITE_URL } from "@/lib/site";

const languages = {
  sl: `${SITE_URL}${LOCALE_PATHS.sl}`,
  en: `${SITE_URL}${LOCALE_PATHS.en}`,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: languages.sl,
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages },
    },
    {
      url: languages.en,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: { languages },
    },
  ];
}
