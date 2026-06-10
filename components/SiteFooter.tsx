import Image from "next/image";
import Link from "next/link";
import { brand, navItems } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-blue-100 bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-[1.2fr_0.8fr_0.8fr] md:px-6">
        <div>
          <div className="relative mb-5 h-16 w-44 overflow-hidden rounded-md">
<<<<<<< HEAD
            <Image alt="HRB Growth Engine logo" className="object-contain" fill src="/hrb-logo-cropped.jpeg" />
=======
            <Image alt="HRB Growth Engine logo" className="object-contain" fill src="/my-logo.png" />
>>>>>>> secondary
          </div>
          <p className="max-w-md text-sm leading-7 text-blue-100">
            AI-powered growth systems, automation, branding, and performance marketing for ambitious businesses ready to scale smarter.
          </p>
        </div>
        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-[0.2em] text-cyan">Explore</h3>
          <div className="mt-4 grid gap-3">
            {navItems.slice(1).map((item) => (
              <Link className="text-sm text-blue-100 hover:text-white" href={item.href} key={item.label}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-[0.2em] text-cyan">Contact</h3>
          <div className="mt-4 grid gap-3 text-sm text-blue-100">
            <span>{brand.email}</span>
            <span>{brand.phone}</span>
            <span>{brand.location}</span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-blue-100">
        Copyright 2026 HRB Growth Engine. {brand.tagline}
      </div>
    </footer>
  );
}