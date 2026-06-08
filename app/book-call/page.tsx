import { CalendarCheck } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";

export default function BookCallPage() {
  return (
    <main id="book-call">
      <PageHero
        eyebrow="Book a Call"
        primaryLabel="Fill Booking Details"
        primaryHref="#booking-form"
        text="Use this page for Calendly later. For now, it gives users a clear booking flow and collects the information needed for a useful strategy call."
        title="Book a strategy call for your growth system."
      />
      <section className="section grid gap-10 lg:grid-cols-[0.85fr_1.15fr]" id="booking-form">
        <div className="rounded-lg border border-blue-100 bg-mist p-7">
          <CalendarCheck className="text-electric" size={42} />
          <h2 className="mt-5 font-heading text-3xl font-bold text-navy">What to prepare</h2>
          <ul className="mt-5 grid gap-3 text-sm leading-7 text-slate-700">
            <li>Current business goal or growth challenge</li>
            <li>Website, Instagram, funnel, or campaign link if available</li>
            <li>Services you are interested in</li>
            <li>Expected launch timeline and budget range</li>
          </ul>
        </div>
        <ContactForm compact />
      </section>
    </main>
  );
}