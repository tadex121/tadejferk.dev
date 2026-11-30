import type { ReactNode } from "react";
import TiltCard from "./TiltCard";
import ScrollPreview from "./ScrollPreview";
import { Glow, StackTags } from "./ProjectTags";

function ExternalArrow() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function BrowserBar({ url, badge }: { url: string; badge?: string }) {
  return (
    <div className="flex items-center gap-2.5 border-b border-line px-4 py-3">
      <span className="h-2.5 w-2.5 rounded-full bg-white/[0.16]" />
      <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
      <span className="ml-2 max-w-80 min-w-0 flex-1 truncate rounded-lg bg-white/[0.06] px-3 py-1.5 font-mono text-xs text-tag">
        {url}
      </span>
      {badge && (
        <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-status/[0.12] px-2.5 py-1.25 text-[0.6875rem] text-status-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-status" />
          {badge}
        </span>
      )}
    </div>
  );
}

type Screenshot = { src: string; alt: string; width: number; height: number };

type ShowcaseCardProps = {
  href: string;
  domain: string;
  screenshot: Screenshot;
  pills: ReactNode;
  title: string;
  description: string;
  stack: readonly string[];
};

// Narrow card with a scrolling full-page screenshot on top.
export function ShowcaseCard({
  href,
  domain,
  screenshot,
  pills,
  title,
  description,
  stack,
}: ShowcaseCardProps) {
  return (
    <TiltCard>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-full cursor-pointer flex-col p-7 sm:p-8"
      >
        <div className="glass glass-dark relative mb-7 flex flex-col overflow-hidden rounded-2xl lg:flex-1">
          <BrowserBar url={domain} />
          <ScrollPreview
            {...screenshot}
            sizes="(min-width: 1024px) 26rem, 90vw"
            className="aspect-[16/10] lg:aspect-auto lg:min-h-56 lg:flex-1"
          />
        </div>
        <div className="flex flex-wrap gap-2">{pills}</div>
        <h3 className="mt-4.5 text-[1.75rem] font-semibold tracking-[-0.03em]">
          {title}
        </h3>
        <p className="mt-3 mb-7 text-[0.9375rem] leading-relaxed text-ink-dim">
          {description}
        </p>
        <div className="mt-auto">
          <StackTags items={stack} />
        </div>
      </a>
    </TiltCard>
  );
}

type WideShowcaseCardProps = ShowcaseCardProps & {
  badge?: string;
  visitLabel: string;
  glowColor: string;
};

// Two-column card: screenshot on top, copy and a visit button below.
export function WideShowcaseCard({
  href,
  domain,
  screenshot,
  pills,
  title,
  description,
  stack,
  badge,
  visitLabel,
  glowColor,
}: WideShowcaseCardProps) {
  return (
    <TiltCard className="md:col-span-2">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-full cursor-pointer flex-col gap-7 p-7 sm:p-9"
      >
        <Glow className="-bottom-20 -left-15 opacity-25" color={glowColor} />
        <div className="glass glass-dark relative flex flex-col overflow-hidden rounded-[1.125rem] lg:flex-1">
          <BrowserBar url={domain} badge={badge} />
          <ScrollPreview
            {...screenshot}
            sizes="(min-width: 1024px) 50rem, 90vw"
            className="aspect-[16/7] lg:aspect-auto lg:min-h-56 lg:flex-1"
          />
        </div>
        <div className="relative flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[30rem]">
            <div className="flex flex-wrap gap-2">{pills}</div>
            <h3 className="mt-4.5 text-[2rem] font-semibold tracking-[-0.03em]">
              {title}
            </h3>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-dim">
              {description}
            </p>
            <div className="mt-6">
              <StackTags items={stack} />
            </div>
          </div>
          <span className="glass btn-glass inline-flex h-11 items-center gap-2 rounded-full px-4.5 text-sm font-medium">
            {visitLabel}
            <ExternalArrow />
          </span>
        </div>
      </a>
    </TiltCard>
  );
}
