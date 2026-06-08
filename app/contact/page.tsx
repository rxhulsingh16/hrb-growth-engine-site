import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { brand } from "@/lib/site-data";

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact"
        text="Share your business goal, service requirement, current challenge, and preferred contact method. The form is ready to connect to email or CRM."
        title="Start the conversation with HRB Growth Engine."
      />
      <section className="section grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-lg bg-navy p-7 text-white">
          <h2 className="font-heading text-2xl font-bold">Contact details</h2>
          <div className="mt-6 grid gap-5 text-sm text-blue-100">
            <p className="flex gap-3"><Mail className="text-cyan" size={20} /> {brand.email}</p>
            <p className="flex gap-3"><Phone className="text-cyan" size={20} /> {brand.phone}</p>
            <p className="flex gap-3"><MapPin className="text-cyan" size={20} /> {brand.location}</p>
            <p className="flex gap-3"><MessageCircle className="text-cyan" size={20} /> WhatsApp and social links can be added here.</p>
          </div>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}