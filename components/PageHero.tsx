import { ButtonLink } from "./ButtonLink";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  text: string;
  primaryHref?: string;
  primaryLabel?: string;
};

export function PageHero({ eyebrow, title, text, primaryHref = "/book-call", primaryLabel = "Book a Call" }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-mist">
      <div className="absolute inset-0 soft-grid opacity-70" />
      <div className="absolute right-10 top-10 h-72 w-72 rounded-full bg-electric/10 blur-3xl" />
      <div className="section relative">
        <div className="max-w-4xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-electric">{eyebrow}</p>
          <h1 className="font-heading text-4xl font-extrabold leading-tight text-navy md:text-6xl">{title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={primaryHref}>{primaryLabel}</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">Fill the Form</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}