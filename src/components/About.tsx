"use client";

import SectionHeading from "./SectionHeading";
import { Stagger, StaggerItem } from "./Stagger";
import { useLocale } from "@/lib/locale-context";
import { SECTION_IDS } from "@/lib/site-links";

export default function About() {
  const { t } = useLocale();

  return (
    <section
      id={SECTION_IDS.about}
      className="grid items-start gap-10 pt-20 pb-10 lg:grid-cols-2 lg:gap-16 lg:pt-35"
    >
      <div>
        <SectionHeading
          index="02"
          label={t.about.label}
          title={t.about.title}
          emphasis={t.about.emphasis}
        />
        {t.about.paragraphs.map((paragraph, index) => (
          <p
            key={paragraph}
            className={`text-[1.0625rem] leading-[1.7] text-ink-dim ${index === 0 ? "mt-7" : "mt-4.5"}`}
          >
            {paragraph}
          </p>
        ))}
      </div>

      <div>
        <Stagger
          as="ol"
          className="glass divide-y divide-line rounded-[1.75rem] p-3"
        >
          {t.about.timeline.map((entry) => (
            <StaggerItem
              as="li"
              key={entry.title}
              className="flex flex-col gap-1.5 px-5 pt-5 pb-5.5 sm:flex-row sm:gap-5 sm:px-5.5"
            >
              <span className="shrink-0 font-mono text-xs text-ink-mute sm:w-28 sm:pt-0.75">
                {entry.period}
              </span>
              <div>
                <p className="text-[1.0625rem] font-semibold">{entry.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-faint">
                  {entry.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
