import type { Metadata } from "next";
import type { Locale } from "./dictionaries";

// Swap NEXT_PUBLIC_SITE_URL in .env.local once you have a real domain; metadata, sitemap and OG tags read from here.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://tadejferk.dev";

// From Cloudflare dashboard: Analytics & Logs -> Web Analytics -> Add a site.
export const CLOUDFLARE_ANALYTICS_TOKEN =
  process.env.NEXT_PUBLIC_CF_BEACON_TOKEN;

// Google Search Console ownership check for the https://tadejferk.dev/ property.
const GOOGLE_SITE_VERIFICATION = "8GH-KEm2MKQQM8DzIh5d8UTffDXW4g4YxRkGe_bCGeI";

export const SITE_NAME = "Tadej Ferk";
export const SITE_TITLE = "Tadej Ferk - Software Engineer";

// Square portrait card so search results show a full-height thumbnail instead of a letterboxed banner.
export const SQUARE_IMAGE = "/og-square.png";

export const LOCALE_PATHS: Record<Locale, string> = { sl: "/", en: "/en" };

export const SITE_COPY: Record<
  Locale,
  { path: string; ogLocale: string; ogImage: string; description: string }
> = {
  sl: {
    path: LOCALE_PATHS.sl,
    ogLocale: "sl_SI",
    ogImage: "/og.png",
    description:
      "Tadej Ferk, software engineer iz okolice Ljubljane. Aplikacije in spletne trgovine od ideje do produkcije, z Laravelom, TypeScriptom, Vue in Reactom.",
  },
  en: {
    path: LOCALE_PATHS.en,
    ogLocale: "en_US",
    ogImage: "/og-en.png",
    description:
      "Tadej Ferk, software engineer near Ljubljana, Slovenia. Apps and online stores from idea to production, built with Laravel, TypeScript, Vue and React.",
  },
};

export function buildMetadata(locale: Locale): Metadata {
  const copy = SITE_COPY[locale];
  const otherLocale: Locale = locale === "sl" ? "en" : "sl";
  return {
    metadataBase: new URL(SITE_URL),
    title: SITE_TITLE,
    description: copy.description,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    alternates: {
      canonical: copy.path,
      languages: {
        sl: LOCALE_PATHS.sl,
        en: LOCALE_PATHS.en,
        "x-default": LOCALE_PATHS.sl,
      },
    },
    robots: { index: true, follow: true },
    verification: { google: GOOGLE_SITE_VERIFICATION },
    openGraph: {
      type: "website",
      url: copy.path,
      siteName: SITE_NAME,
      title: SITE_TITLE,
      description: copy.description,
      locale: copy.ogLocale,
      alternateLocale: [SITE_COPY[otherLocale].ogLocale],
      images: [
        { url: copy.ogImage, width: 1200, height: 630, alt: SITE_TITLE },
        { url: SQUARE_IMAGE, width: 1200, height: 1200, alt: SITE_TITLE },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: SITE_TITLE,
      description: copy.description,
      images: [copy.ogImage],
    },
  };
}
