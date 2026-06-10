"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems } from "@/lib/site-data";
import { ButtonLink } from "./ButtonLink";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-blue-100/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
<<<<<<< HEAD
        <Link className="flex items-center gap-3" href="/">
          <span className="relative h-12 w-36 overflow-hidden rounded-md bg-navy md:w-44">
            <Image alt="HRB Growth Engine logo" className="object-contain p-1.5" fill priority src="/hrb-logo-cropped.jpeg" />
          </span>
=======
        <Link href="/" className="flex items-center">
          <div className="relative h-10 w-40 md:w-44">
            <Image
              src="/my-logo.png"
              alt="HRB Growth Engine logo"
              fill
              priority
              className="object-contain"
            />
          </div>
>>>>>>> secondary
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link className="text-sm font-semibold text-slate-700 transition hover:text-electric" href={item.href} key={item.label}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink href="/book-call">Book a Call</ButtonLink>
        </div>

        <button
          aria-label="Toggle menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-blue-100 text-navy lg:hidden"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-blue-100 bg-white px-4 py-4 lg:hidden">
          <nav className="grid gap-2">
            {navItems.map((item) => (
              <Link className="rounded-md px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-mist hover:text-electric" href={item.href} key={item.label} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link className="mt-2 rounded-md bg-electric px-3 py-3 text-center text-sm font-bold text-white" href="/book-call" onClick={() => setOpen(false)}>
              Book a Call
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}