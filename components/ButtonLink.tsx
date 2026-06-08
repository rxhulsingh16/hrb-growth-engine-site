import Link from "next/link";
import type React from "react";
import { ArrowRight } from "lucide-react";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

export function ButtonLink({ href, children, variant = "primary" }: ButtonLinkProps) {
  const base =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition";
  const variants = {
    primary: "bg-electric text-white shadow-glow hover:bg-blue-600",
    secondary: "border border-electric/25 bg-white text-ink hover:border-electric hover:text-electric",
    ghost: "text-ink hover:text-electric"
  };

  return (
    <Link className={`${base} ${variants[variant]}`} href={href}>
      {children}
      <ArrowRight size={16} />
    </Link>
  );
}