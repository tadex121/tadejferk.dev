"use client";

import Image from "next/image";
import FutwizardSimulator from "@/components/work/FutwizardSimulator";
import type { CaseStudySlug } from "@/lib/case-studies/types";
import { useLocale } from "@/lib/locale-context";

export default function CaseStudyVisual({ slug }: { slug: CaseStudySlug }) {
  const { t } = useLocale();

  if (slug === "futwizard") {
    return (
      <div className="glass glass-dark relative mx-auto w-full max-w-[44rem] rounded-[1.25rem] p-2.5">
        <p className="px-2 pt-1 pb-2.5 text-xs text-ink-faint">
          {t.work.futwizard.simulatorNote}
        </p>
        <FutwizardSimulator />
      </div>
    );
  }

  return (
    <div className="glass glass-dark relative overflow-hidden rounded-[1.25rem] p-2.5">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
        <Image
          src="/showcase/parcelradar-desktop.webp"
          alt="Parcel Radar"
          fill
          priority
          sizes="(min-width: 1280px) 76rem, 95vw"
          className="object-cover object-left-top"
        />
      </div>
    </div>
  );
}
