import { Stagger, StaggerItem } from "@/components/Stagger";
import type { CaseStudyContent } from "@/lib/case-studies/types";

const SECTION_LABEL =
  "font-mono text-[0.8125rem] tracking-[0.06em] text-lilac uppercase";

export function CaseSection({
  index,
  label,
  children,
}: {
  index: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-6 border-t border-line py-14 lg:grid-cols-[16rem_1fr] lg:gap-12 lg:py-20">
      <p className={SECTION_LABEL}>
        {index} · {label}
      </p>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export function ProseBlock({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="max-w-[46rem] space-y-5 text-lg leading-relaxed text-ink-soft sm:text-xl">
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}

export function FeatureList({ items }: { items: string[] }) {
  return (
    <Stagger as="ul" className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <StaggerItem
          as="li"
          key={item}
          className="glass flex gap-3.5 rounded-2xl p-5 leading-relaxed text-ink-dim"
        >
          <span
            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint"
            aria-hidden="true"
          />
          {item}
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function ArchitectureFlow({
  nodes,
  note,
}: {
  nodes: CaseStudyContent["architecture"];
  note: string;
}) {
  return (
    <>
      <Stagger as="ol" className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {nodes.map((node, index) => (
          <StaggerItem
            as="li"
            key={node.name}
            className="glass relative flex flex-col rounded-2xl p-5"
          >
            <span className="font-mono text-xs text-ink-mute">
              0{index + 1}
            </span>
            <span className="mt-3 text-lg font-semibold tracking-[-0.02em]">
              {node.name}
            </span>
            <span className="mt-1.5 text-sm leading-relaxed text-ink-dim">
              {node.detail}
            </span>
            {index < nodes.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute top-1/2 -right-3 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-bg text-xs text-lilac xl:flex"
              >
                →
              </span>
            )}
          </StaggerItem>
        ))}
      </Stagger>
      <p className="mt-6 max-w-[46rem] leading-relaxed text-ink-dim">{note}</p>
    </>
  );
}

export function ScoreBreakdown({
  score,
}: {
  score: NonNullable<CaseStudyContent["score"]>;
}) {
  return (
    <div className="glass mt-10 rounded-[1.25rem] p-6 sm:p-8">
      <h3 className="text-xl font-semibold tracking-[-0.02em]">
        {score.title}
      </h3>
      <p className="mt-2 max-w-[40rem] leading-relaxed text-ink-dim">
        {score.intro}
      </p>
      <ul className="mt-7 space-y-4">
        {score.parts.map((part) => (
          <li
            key={part.label}
            className="grid gap-2 sm:grid-cols-[11rem_1fr_3rem] sm:items-center sm:gap-5"
          >
            <span className="font-medium">{part.label}</span>
            <span className="relative h-2 overflow-hidden rounded-full bg-white/[0.06]">
              <span
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-accent to-accent-2"
                style={{ width: `${(part.points / 40) * 100}%` }}
              />
            </span>
            <span className="font-mono text-sm text-ink-dim sm:text-right">
              {part.points}
            </span>
            <span className="text-sm text-ink-faint sm:col-start-2">
              {part.detail}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DecisionList({
  decisions,
}: {
  decisions: CaseStudyContent["decisions"];
}) {
  return (
    <Stagger as="ol" className="grid gap-4 md:grid-cols-2">
      {decisions.map((decision, index) => (
        <StaggerItem
          as="li"
          key={decision.title}
          className="glass rounded-2xl p-6 sm:p-7"
        >
          <span className="text-gradient font-serif text-3xl italic">
            0{index + 1}
          </span>
          <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em]">
            {decision.title}
          </h3>
          <p className="mt-2.5 leading-relaxed text-ink-dim">{decision.body}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
