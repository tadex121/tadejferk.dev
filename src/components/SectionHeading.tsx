type SectionHeadingProps = {
  index: string;
  label: string;
  title: string;
  emphasis: string;
};

export default function SectionHeading({ index, label, title, emphasis }: SectionHeadingProps) {
  return (
    <div>
      <p className="font-mono text-[0.8125rem] tracking-[0.06em] text-lilac uppercase">
        {index} · {label}
      </p>
      <h2 className="mt-4 text-[2rem] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-5xl lg:text-[3.5rem]">
        {title}{" "}
        <span className="text-lilac-soft">{emphasis}</span>
      </h2>
    </div>
  );
}
