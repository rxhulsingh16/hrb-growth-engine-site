import { Card } from "@/components/Card";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { values } from "@/lib/site-data";

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About HRB"
        text="HRB Growth Engine is a strategist-plus-innovator brand: practical, premium, data-aware, and built for measurable business growth."
        title="We simplify growth. We build systems. You scale."
      />
      <section className="section grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeader
            eyebrow="Mission and Vision"
            text="The brand exists to empower businesses with smart marketing systems, creative branding, automation tools, and growth-focused strategies."
            title="AI-powered business transformation with human strategy."
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <Card key={value.title}>
                <Icon className="mb-4 text-electric" size={30} />
                <h2 className="font-heading text-xl font-bold text-navy">{value.title}</h2>
                <p className="mt-2 text-sm leading-7 text-slate-600">{value.text}</p>
              </Card>
            );
          })}
        </div>
      </section>
    </main>
  );
}