const ORBS = [
  { className: "-top-44 -left-40 h-[38.75rem] w-[38.75rem] opacity-45", color: "var(--accent)" },
  { className: "top-30 -right-36 h-[35rem] w-[35rem] opacity-28", color: "var(--accent-2)" },
  { className: "top-[94rem] left-[30%] h-[43.75rem] w-[43.75rem] opacity-22", color: "var(--accent)" },
  { className: "top-[162rem] -right-24 h-[32.5rem] w-[32.5rem] opacity-20", color: "var(--accent-2)" },
  { className: "top-[219rem] -left-30 h-[40rem] w-[40rem] opacity-30", color: "var(--accent)" },
];

export default function SiteBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {ORBS.map((orb) => (
        <div
          key={orb.className}
          className={`orb ${orb.className}`}
          style={{ background: orb.color }}
        />
      ))}
      <div className="grid-backdrop absolute inset-x-0 top-0 h-[68.75rem]" />
    </div>
  );
}
