"use client";

import SectionHeading from "@/components/SectionHeading";
import { Stagger } from "@/components/Stagger";
import {
  DenmotionCard,
  FutwizardCard,
  NkDolCard,
  NutriSafeCard,
  ParcelRadarCard,
  SaasCard,
} from "./ProjectCards";
import { useLocale } from "@/lib/locale-context";
import { SECTION_IDS } from "@/lib/site-links";

export default function Work() {
  const { t } = useLocale();

  return (
    <section id={SECTION_IDS.work} className="pt-20 lg:pt-35 pb-10">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          index="02"
          label={t.work.label}
          title={t.work.title}
          emphasis={t.work.emphasis}
        />
        <p className="max-w-90 leading-relaxed text-ink-faint">
          {t.work.subtitle}
        </p>
      </div>

      <Stagger className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        <FutwizardCard />
        <ParcelRadarCard />
        <SaasCard />
        <DenmotionCard />
        <NkDolCard />
        <NutriSafeCard />
      </Stagger>
    </section>
  );
}
