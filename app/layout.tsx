import type { Metadata } from "next";
import type React from "react";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  metadataBase: new URL("https://hrbgrowthengine.com"),
  title: "HRB Growth Engine | AI-Powered Business Growth Systems",
  description:
    "HRB Growth Engine builds AI-powered strategy, automation, branding, performance marketing, and growth systems for ambitious businesses.",
  openGraph: {
    title: "HRB Growth Engine",
    description: "Scale smarter with AI-powered growth systems, automation, branding, and performance marketing.",
    images: ["/hrb-logo-cropped.jpeg"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}