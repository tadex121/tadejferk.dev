"use client";

import type { ReactNode } from "react";
import SectionHeading from "./SectionHeading";
import { Stagger, StaggerItem } from "./Stagger";
import { useLocale } from "@/lib/locale-context";
import type { ServiceKind } from "@/lib/dictionaries";
import { SECTION_IDS } from "@/lib/site-links";

const SERVICE_ICONS: Record<
  ServiceKind,
  { className: string; icon: ReactNode }
> = {
  web: {
    className: "bg-lilac/[0.14] text-icon-lilac",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="M3 9h18" />
        <path d="m9 14-2 1.5L9 17" />
        <path d="m15 14 2 1.5-2 1.5" />
      </>
    ),
  },
  shop: {
    className: "bg-mint/[0.12] text-icon-mint",
    icon: (
      <>
        <path d="M6 7h12l-1 13H7z" />
        <path d="M9 7a3 3 0 0 1 6 0" />
      </>
    ),
  },
  ai: {
    className: "bg-peach/[0.13] text-icon-peach",
    icon: (
      <>
        <path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8z" />
        <path d="M19 15l.8 1.7 1.7.8-1.7.8L19 20l-.8-1.7-1.7-.8 1.7-.8z" />
      </>
    ),
  },
  mobile: {
    className: "bg-white/[0.08] text-icon-neutral",
    icon: (
      <>
        <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
        <path d="M11 18h2" />
      </>
    ),
  },
};

export default function Services() {
  const { t } = useLocale();

  return (
    <section id={SECTION_IDS.services} className="pt-20 lg:pt-35 pb-10">
      <div className="mb-12">
        <SectionHeading
          index="03"
          label={t.services.label}
          title={t.services.title}
          emphasis={t.services.emphasis}
        />
      </div>
      <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.services.items.map((service) => (
          <StaggerItem
            key={service.title}
            className="glass flex flex-col rounded-3xl p-6 transition-colors duration-300 hover:border-white/20 sm:min-h-65 sm:p-7"
          >
            <span
              className={`inline-flex h-12 w-12 items-center justify-center rounded-[0.875rem] ${SERVICE_ICONS[service.kind].className}`}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {SERVICE_ICONS[service.kind].icon}
              </svg>
            </span>
            <h3 className="mt-6.5 text-[1.1875rem] font-semibold tracking-[-0.01em]">
              {service.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-faint">
              {service.description}
            </p>
            <p className="mt-auto pt-5 font-mono text-xs text-ink-mute">
              {service.inProgress
                ? t.services.inProgressLabel
                : t.services.exampleLabel}
              :{" "}
              {service.exampleUrl ? (
                <a
                  href={service.exampleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block cursor-pointer py-2 text-ink-soft underline decoration-line-strong underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                >
                  {service.example} ↗
                </a>
              ) : (
                <span className="text-ink-soft">{service.example}</span>
              )}
            </p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
