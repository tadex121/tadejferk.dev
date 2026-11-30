import SiteBackground from "@/components/SiteBackground";
import InPageLinks from "@/components/InPageLinks";
import MotionPreferences from "@/components/MotionPreferences";
import { SECTION_IDS } from "@/lib/site-links";
import Nav from "@/components/Nav";
import Hero from "@/components/hero/Hero";
import TechMarquee from "@/components/TechMarquee";
import Work from "@/components/work/Work";
import About from "@/components/About";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import { LocaleProvider } from "@/lib/locale-context";
import type { Locale } from "@/lib/dictionaries";

const CONTAINER_WIDTH = "mx-auto max-w-7xl px-5 sm:px-10";
const CONTAINER = `relative ${CONTAINER_WIDTH}`;

export default function HomePage({ locale }: { locale: Locale }) {
  return (
    <LocaleProvider locale={locale}>
      <MotionPreferences>
        <div className="relative min-h-screen pt-6">
          <SiteBackground />
          <InPageLinks />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 top-0 z-40 h-24 bg-gradient-to-b from-bg via-bg/80 to-transparent"
          />
          <div className={`${CONTAINER_WIDTH} sticky top-4 z-50`}>
            <Nav />
          </div>
          <main id={SECTION_IDS.content}>
            <div className={CONTAINER}>
              <Hero />
            </div>
            <TechMarquee />
            <div className={CONTAINER}>
              <Services />
              <Work />
              <About />
              <Contact />
            </div>
          </main>
        </div>
      </MotionPreferences>
    </LocaleProvider>
  );
}
