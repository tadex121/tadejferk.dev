import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "../globals.css";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/dictionaries";
import {
  CLOUDFLARE_ANALYTICS_TOKEN,
  SITE_COPY,
  SITE_NAME,
  SITE_URL,
  SQUARE_IMAGE,
} from "@/lib/site";
import { SOCIAL_LINKS } from "@/lib/site-links";

const sans = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

const serif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "latin-ext"],
});

// Shared <html> shell for the Slovenian and English root layouts.
export default function RootDocument({
  lang,
  children,
}: {
  lang: Locale;
  children: ReactNode;
}) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_NAME,
    url: `${SITE_URL}${SITE_COPY[lang].path}`,
    jobTitle: "Software Engineer",
    image: `${SITE_URL}${SQUARE_IMAGE}`,
    description: SITE_COPY[lang].description,
    address: {
      "@type": "PostalAddress",
      addressCountry: "SI",
    },
    sameAs: [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.github],
    knowsAbout: [
      "PHP",
      "Laravel",
      "Next.js",
      "NestJS",
      "Vue.js",
      "React Native",
      "Flutter",
      "Docker",
    ],
  };

  return (
    <html
      lang={lang}
      className={`${sans.variable} ${serif.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
        {CLOUDFLARE_ANALYTICS_TOKEN && (
          <Script
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({
              token: CLOUDFLARE_ANALYTICS_TOKEN,
            })}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
