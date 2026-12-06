import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import * as Icons from "lucide-react";
import { ArrowRight, Bot, GitBranch, GraduationCap, Mail, Plug, Quote, Workflow, Wrench, Zap } from "lucide-react";
import { GithubIcon, PageShell, Reveal, Section } from "@/components/site";
import { COURSEWORK, PROFILE, SKILLS, TESTIMONIALS } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Abira Raza — Flutter Developer & Agentic AI Explorer" },
      { name: "description", content: "Portfolio of Abira Raza: CS undergraduate, Flutter developer and aspiring Agentic AI developer." },
      { property: "og:title", content: "Abira Raza — Flutter Developer & Agentic AI Explorer" },
      { property: "og:description", content: "Mobile apps, backend integration and intelligent automation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const ROLES = ["Flutter Developer", "Software Developer", "Agentic AI Enthusiast", "Automation Explorer"];

function Typing() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = ROLES[i] ?? "";
    const t = setTimeout(() => {
      if (!del && text === word) return setDel(true);
      if (del && text === "") { setDel(false); return setI((i + 1) % ROLES.length); }
      setText(del ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, !del && text === word ? 1400 : del ? 40 : 80);
    return () => clearTimeout(t);
  }, [text, del, i]);
  return <span className="font-mono text-primary">{text}<span className="animate-pulse">▍</span></span>;
}

function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-16 pt-16 md:grid-cols-[1.4fr_1fr] md:pt-24">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <p className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-xs text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-primary" /> Currently exploring Agentic AI
        </p>
        <h1 className="mt-6 text-5xl font-bold tracking-tight md:text-7xl">Abira <span className="text-gradient">Raza</span></h1>
        <p className="mt-4 text-lg text-muted-foreground">Flutter Developer | Computer Science Undergraduate | Exploring Agentic AI</p>
        <p className="mt-6 h-7 text-xl">&gt; <Typing /></p>
        <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
          I'm a Computer Science undergraduate and Flutter developer passionate about building practical software solutions. From geofencing-based attendance systems to backend integrations and automation workflows, I enjoy transforming ideas into functional applications. Currently exploring Agentic AI and intelligent workflows to build more autonomous and impactful solutions.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link to="/projects" className="bg-gradient-accent shadow-glow inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:scale-[1.03]">
            View My Projects <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/contact" className="glass rounded-full px-6 py-3 text-sm font-semibold transition hover:bg-accent">Contact Me</Link>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="glass rounded-full p-3 hover:bg-accent"><GithubIcon /></a>
          <a href={`mailto:${PROFILE.email}`} aria-label="Send email" className="glass rounded-full p-3 hover:bg-accent"><Mail className="h-5 w-5" /></a>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative mx-auto aspect-square w-full max-w-sm">
        <div className="bg-gradient-accent absolute inset-0 rounded-[2.5rem] opacity-40 blur-2xl" />
        <div className="glass relative flex h-full flex-col items-center justify-center rounded-[2.5rem]">
          <div className="bg-gradient-accent flex h-32 w-32 items-center justify-center rounded-full text-4xl font-bold text-primary-foreground">AR</div>
          <p className="mt-4 font-mono text-xs text-muted-foreground">profile photo placeholder</p>
        </div>
      </motion.div>
    </section>
  );
}

function About() {
  const stats = [
    { k: "5th", v: "Semester CS Undergraduate" },
    { k: "Flutter", v: "App Development" },
    { k: "Multiple", v: "Development Projects" },
    { k: "Agentic AI", v: "Currently Exploring" },
  ];
  return (
    <Section id="about" eyebrow="01 · About" title={<>Building practical software, <span className="text-gradient">one layer at a time.</span></>}>
      <div className="grid gap-10 md:grid-cols-[1.3fr_1fr]">
        <div className="space-y-4 leading-relaxed text-muted-foreground">
          <p>I am currently pursuing my Bachelor's degree in Computer Science (5th semester). My coursework includes Data Structures and Algorithms, Operating Systems, Advanced Programming in Java, Artificial Intelligence, Mathematics, and Software Engineering.</p>
          <p>I enjoy developing cross-platform mobile applications using Flutter and Dart, and have worked with Firebase, local storage, REST APIs, backend integration, and state management.</p>
          <p>I've explored mathematical problem-solving through Linear Regression implementations and experimented with workflow automation using n8n. Right now, I'm expanding my knowledge of Agentic AI, intelligent agents, and autonomous workflows.</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <Reveal key={s.v} delay={i * 0.08} className="glass rounded-2xl p-5 transition hover:-translate-y-1 hover:shadow-glow">
              <p className="text-gradient text-2xl font-bold">{s.k}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.v}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" eyebrow="02 · Skills" title="Technical toolkit">
      <div className="mb-6 flex gap-5 font-mono text-xs text-muted-foreground">
        <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary" /> Worked with</span>
        <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full border border-cyan" /> Currently exploring</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((c, i) => {
          const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[c.icon] ?? Wrench;
          return (
            <Reveal key={c.title} delay={i * 0.05} className="glass group rounded-2xl p-6 transition hover:border-primary/50">
              <Icon className="h-6 w-6 text-primary transition group-hover:scale-110" />
              <h3 className="mt-4 font-semibold">{c.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {c.items.map((s) => (
                  <li key={s.name} className={s.status === "worked"
                    ? "rounded-full bg-primary/15 px-3 py-1 text-xs text-foreground"
                    : "rounded-full border border-dashed border-cyan/60 px-3 py-1 text-xs text-cyan"}>
                    {s.name}{s.status === "exploring" && " · learning"}
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

function Agentic() {
  const steps = [
    { icon: Bot, t: "AI Agent", d: "Reasons about a goal" },
    { icon: Wrench, t: "Tool Calling", d: "Chooses the right tool" },
    { icon: Plug, t: "API Integrations", d: "Talks to real services" },
    { icon: GitBranch, t: "Multi-step Workflows", d: "Plans and branches" },
    { icon: Zap, t: "Automation", d: "Executes the outcome" },
  ];
  return (
    <section className="relative my-10 overflow-hidden border-y bg-card/40">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--color-primary)_0%,transparent_60%)] opacity-15" />
      <div className="relative mx-auto max-w-6xl px-6 py-24">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan">03 · Currently Exploring</p>
        <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">Moving Beyond Applications: <span className="text-gradient">Exploring Agentic AI</span></h2>
        <p className="mt-6 max-w-2xl text-muted-foreground">I'm currently learning how AI agents can reason, make decisions, interact with tools, and execute multi-step workflows — the step from apps that respond to software that acts.</p>
        <div className="mt-14 grid gap-4 md:grid-cols-5">
          {steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.12} className="relative">
              <div className="glass h-full rounded-2xl p-5 text-center transition hover:shadow-glow">
                <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
                  className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15">
                  <s.icon className="h-6 w-6 text-primary" />
                </motion.div>
                <p className="mt-4 text-sm font-semibold">{s.t}</p>
                <p className="mt-1 text-xs text-muted-foreground">{s.d}</p>
              </div>
              {i < steps.length - 1 && <ArrowRight className="absolute -right-3.5 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-primary md:block" />}
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14">
          <blockquote className="glass flex gap-4 rounded-2xl p-8 text-lg leading-relaxed md:text-xl">
            <Workflow className="h-6 w-6 shrink-0 text-cyan" />
            "I'm excited about the possibilities of combining mobile application development with intelligent agents to create software that doesn't just respond to users but actively helps solve problems."
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}

function Education() {
  return (
    <Section id="education" eyebrow="04 · Education" title="Education">
      <div className="relative border-l border-primary/40 pl-8">
        <span className="absolute -left-[7px] top-1 h-3.5 w-3.5 rounded-full bg-primary shadow-glow" />
        <Reveal>
          <div className="flex items-center gap-3"><GraduationCap className="h-5 w-5 text-primary" /><h3 className="text-xl font-semibold">Bachelor's in Computer Science</h3></div>
          <p className="mt-1 text-muted-foreground">University of Peshawar · Currently in 5th Semester</p>
          <p className="mt-6 font-mono text-xs uppercase tracking-widest text-muted-foreground">Relevant coursework</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {COURSEWORK.map((c) => <li key={c} className="glass rounded-full px-3 py-1.5 text-sm">{c}</li>)}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}

function Testimonials() {
  return (
    <Section id="testimonials" eyebrow="05 · Testimonials" title="Kind words">
      <p className="-mt-6 mb-8 font-mono text-xs text-muted-foreground">[ Editable placeholders — genuine testimonials coming soon ]</p>
      <div className="grid gap-4 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.1} className="glass rounded-2xl border-dashed p-6 transition hover:-translate-y-1">
            <Quote className="h-6 w-6 text-primary" />
            <p className="mt-4 text-sm italic leading-relaxed text-muted-foreground">{t.text}</p>
            <div className="mt-6 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-muted" aria-label="Optional profile image placeholder" />
              <div><p className="text-sm font-semibold">{t.name}</p><p className="text-xs text-muted-foreground">{t.role}</p></div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Home() {
  return (
    <PageShell>
      <Hero />
      <About />
      <Skills />
      <Agentic />
      <Education />
      <Testimonials />
    </PageShell>
  );
}
