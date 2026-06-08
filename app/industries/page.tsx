import { Card } from "@/components/Card";
import { PageHero } from "@/components/PageHero";
import { industries } from "@/lib/site-data";

export default function IndustriesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Industries"
        text="The website speaks to founders, operators, creators, ecommerce owners, service providers, and growth teams who want measurable impact."
        title="Built for ambitious businesses across every growth stage."
      />
      <section className="section grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {industries.map((industry) => {
          const Icon = industry.icon;
          return (
            <Card key={industry.title}>
              <Icon className="mb-5 text-purple" size={34} />
              <h2 className="font-heading text-xl font-bold text-navy">{industry.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{industry.text}</p>
            </Card>
          );
        })}
      </section>
    </main>
  );
}