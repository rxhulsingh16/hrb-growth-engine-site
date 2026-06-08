import type React from "react";

type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  return (
    <div className={`rounded-lg border border-blue-100 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-electric/40 ${className}`}>
      {children}
    </div>
  );
}