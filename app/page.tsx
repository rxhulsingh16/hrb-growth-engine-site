import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { Card } from "@/components/Card";
import { ContactForm } from "@/components/ContactForm";
import { SectionHeader } from "@/components/SectionHeader";
import { industries, processSteps, proofStats, quickChecks, services, values } from "@/lib/site-data";

export default function HomePage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 soft-grid opacity-70" />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-electric/10 blur-3xl" />
        <div className="absolute bottom-0 left-10 h-72 w-72 rounded-full bg-purple/10 blur-3xl" />
        <div className="section relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="min-w-0">
            <p className="mb-5 inline-flex max-w-full rounded-full border border-electric/20 bg-white px-4 py-2 text-center text-[10px] font-bold uppercase tracking-[0.12em] text-electric shadow-card sm:text-xs sm:tracking-[0.22em]">
              AI-powered. Automated. Results driven.
            </p>
            <h1 className="max-w-[340px] font-heading text-4xl font-extrabold leading-tight text-navy sm:max-w-none sm:text-5xl md:text-7xl">
              Future-ready <span className="gradient-text block sm:inline">growth systems</span> for modern businesses.
            </h1>
            <p className="mt-6 max-w-[340px] break-words text-base leading-8 text-slate-600 sm:max-w-2xl sm:text-lg">
              HRB Growth Engine helps ambitious businesses scale through AI strategy, automation, branding, performance marketing, and measurable growth systems.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/book-call">Book a Strategy Call</ButtonLink>
              <ButtonLink href="/services" variant="secondary">Explore Solutions</ButtonLink>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {quickChecks.slice(0, 4).map((item) => (
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-700" key={item}>
                  <CheckCircle2 className="text-electric" size={18} />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="relative min-w-0">
            <div className="rounded-lg border border-blue-100 bg-white p-4 shadow-glow">
              <div className="rounded-lg bg-navy p-6">
                <div className="relative mx-auto aspect-square max-w-md overflow-hidden rounded-lg">
                  <Image alt="HRB Growth Engine logo" className="object-contain" fill priority src="/hrb-logo-cropped.jpeg" />
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 left-6 right-6 grid grid-cols-2 gap-3 rounded-lg border border-blue-100 bg-white p-3 shadow-card md:grid-cols-4">
              {proofStats.map((stat) => (
                <div className="rounded-md bg-mist p-3 text-center" key={stat.label}>
                  <p className="font-heading text-xl font-bold text-electric">{stat.value}</p>
                  <p className="text-xs font-semibold text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <SectionHeader
          align="center"
          eyebrow="Solutions"
          text="Use HRB as a unified growth engine: strategy, automation, brand, performance, systems, and consulting working together."
          title="AI-powered services built for measurable business growth."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card key={service.title}>
                <Icon className="mb-5 text-electric" size={34} />
                <h3 className="font-heading text-xl font-bold text-navy">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{service.summary}</p>
                <Link className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-electric" href="/services">
                  Learn more <ArrowRight size={16} />
                </Link>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="bg-mist" id="industries">
        <div className="section">
          <SectionHeader
            eyebrow="Industries"
            text="HRB is designed for businesses that want smarter systems, better visibility, and scalable execution."
            title="We grow businesses across every industry."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry) => {
              const Icon = industry.icon;
              return (
                <Card className="shadow-none" key={industry.title}>
                  <Icon className="mb-4 text-purple" size={28} />
                  <h3 className="font-heading text-lg font-bold text-navy">{industry.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{industry.text}</p>
                </Card>
                     );
            })}
          </div>
        </div>
      </section>

      <section className="section" id="process">
        <SectionHeader
          align="center"
          eyebrow="Process"
          text="A clear operating model keeps strategy, creativity, automation, and performance moving in the same direction."
          title="From discovery to optimization."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-5">
          {processSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card key={step.title}>
                <span className="font-heading text-sm font-bold text-purple">0{index + 1}</span>
                <Icon className="my-5 text-electric" size={32} />
                <h3 className="font-heading text-xl font-bold text-navy">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{step.text}</p>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="section grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-cyan">Why HRB</p>
            <h2 className="font-heading text-3xl font-bold md:text-5xl">Strategy-led. Automation-ready. Built for scale.</h2>
            <p className="mt-5 text-base leading-8 text-blue-100">
              The brand blends strategist precision with innovator energy. Every section of the website should make HRB feel practical, premium, and performance-focused.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div className="rounded-lg border border-white/10 bg-white/5 p-5" key={value.title}>
                  <Icon className="mb-4 text-cyan" size={28} />
                  <h3 className="font-heading text-lg font-bold">{value.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-blue-100">{value.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" id="contact">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeader
              eyebrow="Contact"
              text="Use the form for project inquiries, partnership questions, growth audits, automation needs, or brand strategy discussions."
              title="Tell us what you want to grow next."
            />
            <div className="mt-8 rounded-lg border border-blue-100 bg-mist p-6">
              <h3 className="font-heading text-xl font-bold text-navy">Prefer a direct path?</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Book a strategy call and bring your current website, offer, funnel, or marketing challenge.
              </p>
              <div className="mt-5">
                <ButtonLink href="/book-call">Book a Call</ButtonLink>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
