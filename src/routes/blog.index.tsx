import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { PageShell, Reveal, Section } from "@/components/site";
import { BLOG_CATEGORIES, POSTS } from "@/lib/content";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog — Thoughts, Experiments & Learning | Abira Raza" },
      { name: "description", content: "Notes on Flutter, Agentic AI, n8n automation and problem solving." },
      { property: "og:title", content: "Thoughts, Experiments & Learning" },
      { property: "og:description", content: "Abira Raza's learning journal on Flutter, AI and automation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Blog,
});

export function Cover({ hue, label }: { hue: number; label: string }) {
  return (
    <div className="relative flex aspect-[16/9] items-end overflow-hidden p-4"
      style={{ background: `radial-gradient(circle at 30% 20%, oklch(0.6 0.2 ${hue}) 0%, transparent 55%), radial-gradient(circle at 80% 90%, oklch(0.5 0.18 ${hue + 60}) 0%, transparent 50%), var(--color-card)` }}>
      <span className="font-mono text-xs opacity-80">{label}</span>
    </div>
  );
}

function Blog() {
  const [cat, setCat] = useState<string | null>(null);
  const posts = cat ? POSTS.filter((p) => p.category === cat) : POSTS;
  return (
    <PageShell>
      <Section eyebrow="Blog" title={<>Thoughts, Experiments <span className="text-gradient">&amp; Learning</span></>}>
        <p className="-mt-6 mb-8 font-mono text-xs text-muted-foreground">[ All articles below are draft placeholders ]</p>
        <div className="mb-8 flex flex-wrap gap-2">
          {[null, ...BLOG_CATEGORIES].map((c) => (
            <button key={c ?? "all"} onClick={() => setCat(c)}
              className={`rounded-full px-4 py-1.5 text-sm transition ${cat === c ? "bg-primary text-primary-foreground" : "glass hover:bg-accent"}`}>
              {c ?? "All"}
            </button>
          ))}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06}>
              <Link to="/blog/$slug" params={{ slug: p.slug }} className="glass group block overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:shadow-glow">
                <Cover hue={p.hue} label={p.category} />
                <div className="p-5">
                  <p className="font-mono text-xs text-muted-foreground"><span className="text-cyan">{p.date}</span> · {p.readTime}</p>
                  <h3 className="mt-2 font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm text-primary">Read more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                </div>
              </Link>
            </Reveal>
          ))}
          {posts.length === 0 && <p className="text-muted-foreground">No drafts in this category yet.</p>}
        </div>
      </Section>
    </PageShell>
  );
}
