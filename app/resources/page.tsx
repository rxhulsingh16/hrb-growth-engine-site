import { Card } from "@/components/Card";
import { PageHero } from "@/components/PageHero";
import { resources } from "@/lib/site-data";

export default function ResourcesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Resources"
        text="A future content hub for AI automation, growth systems, performance marketing, branding, and practical business scaling."
        title="Insights for smarter growth."
      />
      <section className="section grid gap-5 md:grid-cols-2">
        {resources.map((resource) => (
          <Card key={resource}>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple">Guide</p>
            <h2 className="mt-3 font-heading text-2xl font-bold text-navy">{resource}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">Add the article content later through a CMS or Markdown files when the website moves into content marketing.</p>
          </Card>
        ))}
      </section>
    </main>
  );
}