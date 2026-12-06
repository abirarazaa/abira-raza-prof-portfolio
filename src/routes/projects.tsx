import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown, ImageIcon } from "lucide-react";
import { GithubIcon, PageShell, Section } from "@/components/site";
import { PROFILE, PROJECTS } from "@/lib/content";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Abira Raza" },
      { name: "description", content: "GeoClassroom, Flutter apps, linear regression, n8n workflows and a Firebase quiz app." },
      { property: "og:title", content: "Projects — Abira Raza" },
      { property: "og:description", content: "Flutter, Firebase, automation and ML projects by Abira Raza." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Projects,
});

function Projects() {
  const [open, setOpen] = useState<string | null>("geoclassroom");
  return (
    <PageShell>
      <Section eyebrow="Featured Work" title={<>Things I've <span className="text-gradient">built</span></>}>
        <div className="grid gap-5 md:grid-cols-2">
          {PROJECTS.map((p, i) => {
            const isOpen = open === p.slug;
            return (
              <motion.article key={p.slug} layout initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className={`glass group overflow-hidden rounded-2xl transition hover:border-primary/50 ${i === 0 ? "md:col-span-2" : ""}`}>
                <div className="relative flex aspect-[16/7] items-center justify-center bg-gradient-to-br from-primary/20 via-transparent to-cyan/10">
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <ImageIcon className="h-8 w-8" /><span className="font-mono text-xs">screenshot placeholder</span>
                  </div>
                  <span className="absolute left-4 top-4 rounded-full bg-background/70 px-3 py-1 font-mono text-xs">{p.kicker}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => <li key={t} className="rounded-full bg-primary/15 px-2.5 py-0.5 font-mono text-xs">{t}</li>)}
                  </ul>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                        <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{p.details}</p>
                        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                          {p.highlights.map((h) => <li key={h} className="flex items-center gap-2 text-sm"><span className="h-1.5 w-1.5 rounded-full bg-primary" />{h}</li>)}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <div className="mt-6 flex items-center justify-between">
                    <button onClick={() => setOpen(isOpen ? null : p.slug)} aria-expanded={isOpen}
                      className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                      {isOpen ? "Show less" : "Details"} <ChevronDown className={`h-4 w-4 transition ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    <a href={PROFILE.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                      <GithubIcon className="h-4 w-4" /> GitHub
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </Section>
    </PageShell>
  );
}
