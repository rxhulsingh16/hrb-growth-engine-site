import { Card } from "@/components/Card";
import { PageHero } from "@/components/PageHero";

type BlogPost = {
  title: string;
  description: string;
  date: string;
  category: string;
};

const blogPosts: BlogPost[] = [
  {
    title: "How AI is Transforming Marketing in 2026",
    description:
      "AI is reshaping how businesses approach content, ads, automation, and customer experience.",
    date: "2026-06-01",
    category: "AI Marketing"
  },
  {
    title: "Building a Scalable Growth System",
    description:
      "Learn how to connect funnels, automation, and analytics into one growth engine.",
    date: "2026-05-20",
    category: "Growth Strategy"
  },
  {
    title: "Why Automation is Critical for Modern Businesses",
    description:
      "Discover how automation reduces manual work and increases business efficiency.",
    date: "2026-05-10",
    category: "Automation"
  },
  {
    title: "Performance Marketing vs Brand Marketing",
    description:
      "Understand how both strategies work together to maximize long-term growth.",
    date: "2026-04-28",
    category: "Marketing"
  }
];

export default function BlogPage() {
  return (
    <main>
      {/* HERO SECTION (same pattern as other pages) */}
      <PageHero
        eyebrow="Blog"
        title="Insights on AI, marketing, automation & growth systems."
        text="Explore practical strategies, frameworks, and insights to help businesses scale smarter and faster."
      />

      {/* BLOG CONTENT */}
      <section className="section grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post, index) => (
          <Card key={index}>
            <p className="text-sm font-semibold text-purple">
              {post.category}
            </p>

            <h2 className="mt-3 font-heading text-xl font-bold text-navy">
              {post.title}
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              {post.description}
            </p>

            <p className="mt-4 text-xs text-slate-400">{post.date}</p>
          </Card>
        ))}
      </section>
    </main>
  );
}