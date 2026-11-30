import type { ReactNode } from "react";

export function Pill({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "live";
}) {
  const toneClass =
    tone === "live"
      ? "bg-status/[0.12] text-status-soft"
      : "bg-white/[0.08] text-chip";
  return (
    <span
      className={`self-start rounded-full px-3 py-1.5 text-xs ${toneClass}`}
    >
      {children}
    </span>
  );
}

export function StackTags({ items }: { items: readonly string[] }) {
  return (
    <ul className="relative flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-[0.625rem] border border-line-strong px-3 py-1.75 font-mono text-xs text-tag"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Glow({
  className,
  color,
}: {
  className: string;
  color: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute h-95 w-95 rounded-full blur-[7.5rem] ${className}`}
      style={{ background: color }}
    />
  );
}
