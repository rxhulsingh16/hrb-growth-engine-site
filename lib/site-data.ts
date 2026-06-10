import {
  BarChart3,
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  Building2,
  CalendarCheck,
  CheckCircle2,
  CloudCog,
  Compass,
  DatabaseZap,
  Gem,
  Globe2,
  Handshake,
  LineChart,
  Megaphone,
  Palette,
  Rocket,
  SearchCheck,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Target,
  Users,
  Zap
} from "lucide-react";

export const brand = {
  name: "HRB Growth Engine",
  tagline: "Scale Smarter. Grow Faster.",
  email: "hello@hrbgrowthengine.com",
  phone: "+91 XXXXX XXXXX",
  location: "Gurugram, Haryana, India",
  whatsapp: "https://wa.me/91XXXXXXXXXX",
  calendly: "#book-call"
};

export const navItems = [
  { label: "Home", href: "/" },
<<<<<<< HEAD
=======
  { label: "Blog", href: "/blog" },
>>>>>>> secondary
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Process", href: "/process" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" }
];

export const services = [
  {
    title: "AI-Driven Strategies",
    icon: BrainCircuit,
    summary: "Data-backed growth planning that connects brand, funnel, automation, and revenue goals.",
    bullets: ["Growth audits", "AI opportunity mapping", "Market and audience intelligence"]
  },
  {
    title: "Automation at Scale",
    icon: CloudCog,
    summary: "Smart workflows that reduce manual effort and help teams operate faster.",
    bullets: ["Lead routing", "CRM workflows", "Reporting automation"]
  },
  {
    title: "Branding That Builds",
    icon: Palette,
    summary: "Identity systems, messaging, and creative direction that make the business easier to trust.",
    bullets: ["Brand strategy", "Visual identity", "Campaign creatives"]
  },
  {
    title: "Performance Marketing",
    icon: Megaphone,
    summary: "Conversion-focused campaigns built around measurable outcomes and continuous optimization.",
    bullets: ["Paid ads", "Landing pages", "Conversion tracking"]
  },
  {
    title: "Growth Systems",
    icon: LineChart,
    summary: "End-to-end systems that align acquisition, nurture, sales, retention, and reporting.",
    bullets: ["Funnels", "Dashboards", "Revenue operations"]
  },
  {
    title: "Consulting Excellence",
    icon: Handshake,
    summary: "Strategic guidance for founders and teams solving growth, operations, and scale challenges.",
    bullets: ["Founder advisory", "GTM planning", "Execution roadmaps"]
  }
];

export const industries = [
  { title: "Startups", icon: Rocket, text: "Launch scalable acquisition and automation foundations early." },
  { title: "MSMEs", icon: BriefcaseBusiness, text: "Modernize marketing, operations, and sales follow-up." },
  { title: "Ecommerce Brands", icon: ShoppingCart, text: "Improve campaigns, conversion paths, and retention systems." },
  { title: "Coaches & Consultants", icon: Users, text: "Build personal-brand funnels and automated lead nurture." },
  { title: "SaaS Businesses", icon: DatabaseZap, text: "Connect product-led growth, content, ads, and lifecycle systems." },
  { title: "Agencies", icon: Bot, text: "Add automation and AI systems to delivery and client growth." },
  { title: "Real Estate Companies", icon: Building2, text: "Generate, qualify, and nurture high-intent property leads." },
  { title: "Global Brands", icon: Globe2, text: "Build consistent, analytics-led growth programs across markets." }
];

export const processSteps = [
  {
    title: "Discover",
    icon: SearchCheck,
    text: "Understand the business model, current funnel, audience, offer, tech stack, and growth blockers."
  },
  {
    title: "Diagnose",
    icon: Compass,
    text: "Audit channels, content, automation, analytics, brand clarity, and conversion gaps."
  },
  {
    title: "Design",
    icon: Sparkles,
    text: "Create a practical growth system roadmap with priorities, timelines, owners, and success metrics."
  },
  {
    title: "Deploy",
    icon: Zap,
    text: "Build campaigns, automations, landing pages, dashboards, and operating workflows."
  },
  {
    title: "Optimize",
    icon: BarChart3,
    text: "Measure performance, learn from data, test improvements, and compound what works."
  }
];

export const values = [
  { title: "Innovation", icon: CloudCog, text: "AI and modern technology used for practical business outcomes." },
  { title: "Growth", icon: LineChart, text: "Every solution is designed to support measurable expansion." },
  { title: "Creativity", icon: Palette, text: "Strategy and design work together to connect and convert." },
  { title: "Trust", icon: ShieldCheck, text: "Clear communication, reliable delivery, and transparent work." },
  { title: "Excellence", icon: Gem, text: "High standards across strategy, branding, execution, and support." }
];

export const proofStats = [
  { value: "AI", label: "powered systems" },
  { value: "24/7", label: "automation mindset" },
  { value: "6", label: "core growth services" },
  { value: "8+", label: "audience categories" }
];

export const caseStudies = [
  {
    title: "Ecommerce Growth System",
    tag: "Example Framework",
    text: "A full-funnel system connecting paid ads, landing pages, email automation, and reporting."
  },
  {
    title: "Coach Lead Engine",
    tag: "Example Framework",
    text: "A personal-brand funnel with content, lead magnets, qualification, booking, and nurturing."
  },
  {
    title: "MSME Automation Stack",
    tag: "Example Framework",
    text: "A practical CRM and workflow setup that improves follow-up speed and sales visibility."
  }
];

export const resources = [
  "How AI automation reduces manual marketing work",
  "What every startup should audit before scaling ads",
  "A simple growth system for service businesses",
  "How branding and performance marketing work together"
];

export const formServices = services.map((service) => service.title);

export const quickChecks = [
  "AI-powered strategy",
  "Automation and CRM",
  "Brand identity",
  "Performance marketing",
  "Growth system",
  "Consulting"
];