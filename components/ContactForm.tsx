import { formServices } from "@/lib/site-data";

export function ContactForm({ compact = false }: { compact?: boolean }) {
  return (
    <form className="grid gap-4 rounded-lg border border-blue-100 bg-white p-5 shadow-card md:p-7">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Name
          <input className="form-input" placeholder="Your name" type="text" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Email
          <input className="form-input" placeholder="you@company.com" type="email" />
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Phone / WhatsApp
          <input className="form-input" placeholder="+91 XXXXX XXXXX" type="tel" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Company / Brand
          <input className="form-input" placeholder="Company name" type="text" />
        </label>
      </div>
      {!compact ? (
        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold text-ink">
            Service Needed
            <select className="form-input">
              <option>Select a service</option>
              {formServices.map((service) => (
                <option key={service}>{service}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm font-semibold text-ink">
            Monthly Budget
            <select className="form-input">
              <option>Not sure yet</option>
              <option>Under Rs. 25,000</option>
              <option>Rs. 25,000 - Rs. 75,000</option>
              <option>Rs. 75,000 - Rs. 2,00,000</option>
              <option>Rs. 2,00,000+</option>
            </select>
          </label>
        </div>
      ) : null}
      <label className="grid gap-2 text-sm font-semibold text-ink">
        Message
        <textarea className="form-input min-h-32 resize-y" placeholder="Tell us what you want to grow, automate, or improve." />
      </label>
      <button className="min-h-12 rounded-md bg-electric px-6 py-3 text-sm font-bold text-white shadow-glow transition hover:bg-blue-600" type="button">
        Submit Inquiry
      </button>
      <p className="text-xs leading-6 text-slate-500">
        This form is ready for design and front-end flow. We can connect it to email, CRM, WhatsApp, or a database when you provide the preferred tool.
      </p>
    </form>
  );
}