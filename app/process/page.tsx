import { Card } from "@/components/Card";
import { PageHero } from "@/components/PageHero";
import { processSteps } from "@/lib/site-data";

export default function ProcessPage() {
  return (
    <main>
      <PageHero
        eyebrow="Process"
        text="A professional growth project needs diagnosis before execution. HRB's workflow keeps every decision connected to business outcomes."
        title="A clear process from audit to optimization."
      />
      <section className="section">
        <div className="grid gap-6">
          {processSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card className="grid gap-5 md:grid-cols-[110px_1fr]" key={step.title}>
                <div className="flex h-24 w-24 items-center justify-center rounded-lg bg-mist">
                  <Icon className="text-electric" size={38} />
                </div>
                <div>
                  <p className="text-sm font-bold text-purple">Step 0{index + 1}</p>
                  <h2 className="mt-1 font-heading text-3xl font-bold text-navy">{step.title}</h2>
                  <p className="mt-3 text-base leading-8 text-slate-600">{step.text}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </section>
    </main>
  );
}