import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { PageShell } from "@/components/site";
import { POSTS } from "@/lib/content";
import { Cover } from "./blog.index";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = POSTS.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} — Abira Raza` },
          { name: "description", content: loaderData.excerpt },
          { property: "og:title", content: loaderData.title },
          { property: "og:description", content: loaderData.excerpt },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Article unavailable" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <PageShell><div className="mx-auto max-w-2xl px-6 py-24 text-center"><h1 className="text-2xl font-bold">Article not found</h1>
      <Link to="/blog" className="mt-4 inline-block text-primary">Back to blog</Link></div></PageShell>
  ),
  component: Post,
});

function Post() {
  const p = Route.useLoaderData();
  return (
    <PageShell>
      <article className="mx-auto max-w-3xl px-6 py-12">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> All articles</Link>
        <p className="mt-8 font-mono text-xs text-muted-foreground"><span className="rounded-full border border-dashed border-cyan/60 px-2 py-0.5 text-cyan">DRAFT</span> · {p.category} · {p.readTime}</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">{p.title}</h1>
        <div className="mt-8 overflow-hidden rounded-2xl"><Cover hue={p.hue} label={p.category} /></div>
        <div className="mt-10 space-y-5 text-lg leading-relaxed text-muted-foreground">
          {p.body.map((b, i) => <p key={i}>{b}</p>)}
        </div>
      </article>
    </PageShell>
  );
}
