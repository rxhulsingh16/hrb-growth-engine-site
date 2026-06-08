import { Card } from "@/components/Card";
import { PageHero } from "@/components/PageHero";
import { services } from "@/lib/site-data";

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Services"
        text="All services from the HRB brand system are structured to work together: strategy, automation, brand, performance, systems, and consulting."
        title="Complete growth solutions for businesses ready to scale smarter."
      />
      <section className="section">
        <div className="grid gap-6 lg:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card key={service.title}>
                <Icon className="mb-5 text-electric" size={38} />
                <h2 className="font-heading text-2xl font-bold text-navy">{service.title}</h2>
                <p className="mt-3 text-base leading-8 text-slate-600">{service.summary}</p>
                <ul className="mt-5 grid gap-3">
                  {service.bullets.map((bullet) => (
                    <li className="rounded-md bg-mist px-4 py-3 text-sm font-semibold text-ink" key={bullet}>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>
      </section>
      <section className="bg-navy">
        <div className="section text-center text-white">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-cyan">How services connect</p>
          <h2 className="mx-auto max-w-3xl font-heading text-3xl font-bold md:text-5xl">One engine, not disconnected services.</h2>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-blue-100 md:text-lg">
            A campaign without systems becomes expensive. Automation without strategy becomes noise. HRB combines each layer into one operating engine.
          </p>
        </div>
      </section>
    </main>
  );
}