import { Card } from "@/components/Card";
import { PageHero } from "@/components/PageHero";
import { caseStudies } from "@/lib/site-data";

export default function CaseStudiesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Case Studies"
        text="These cards are structured as placeholders until real client outcomes, testimonials, and project numbers are available."
        title="Growth frameworks ready for real proof."
      />
      <section className="section grid gap-6 md:grid-cols-3">
        {caseStudies.map((study) => (
          <Card key={study.title}>
            <p className="mb-4 inline-flex rounded-full bg-electric/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-electric">{study.tag}</p>
            <h2 className="font-heading text-2xl font-bold text-navy">{study.title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{study.text}</p>
          </Card>
        ))}
      </section>
    </main>
  );
}