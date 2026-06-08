type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "left" | "center";
};

export function SectionHeader({ eyebrow, title, text, align = "left" }: SectionHeaderProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-electric">{eyebrow}</p>
      <h2 className="font-heading text-3xl font-bold text-navy md:text-5xl">{title}</h2>
      {text ? <p className="mt-4 text-base leading-8 text-slate-600 md:text-lg">{text}</p> : null}
    </div>
  );
}