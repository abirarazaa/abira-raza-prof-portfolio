import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { GithubIcon, PageShell, Section } from "@/components/site";
import { PROFILE } from "@/lib/content";
import { contactSchema, submitContact } from "@/lib/contact.functions";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Abira Raza" },
      { name: "description", content: "Get in touch with Abira Raza about Flutter, AI and automation projects." },
      { property: "og:title", content: "Let's Build Something Interesting Together" },
      { property: "og:description", content: "Reach out to collaborate on mobile, AI and automation projects." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const field = "w-full rounded-xl border bg-input/30 px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30";

function Contact() {
  const send = useServerFn(submitContact);
  const startedAt = useRef(Date.now());
  const [errors, setErrors] = useState<Partial<Record<"name" | "email" | "subject" | "message", string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [serverError, setServerError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = contactSchema.safeParse({ ...fd, startedAt: startedAt.current });
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    setErrors({}); setStatus("sending");
    try { await send({ data: parsed.data }); setStatus("sent"); e.currentTarget?.reset(); }
    catch (err) { setStatus("error"); setServerError(err instanceof Error ? err.message : "Something went wrong."); }
  }

  return (
    <PageShell>
      <Section eyebrow="Contact" title={<>Let's Build Something <span className="text-gradient">Interesting Together.</span></>}>
        <div className="grid gap-10 md:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="leading-relaxed text-muted-foreground">I'm always excited to connect with developers, collaborate on innovative projects, explore AI opportunities, and learn from people building interesting things.</p>
            <div className="mt-8 flex flex-col gap-3">
              <a href={`mailto:${PROFILE.email}`} className="glass flex items-center gap-3 rounded-xl p-4 hover:bg-accent"><Mail className="h-5 w-5 text-primary" /> {PROFILE.email}</a>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="glass flex items-center gap-3 rounded-xl p-4 hover:bg-accent"><GithubIcon className="h-5 w-5 text-primary" /> GitHub profile</a>
            </div>
          </div>
          {status === "sent" ? (
            <div className="glass flex flex-col items-center justify-center rounded-2xl p-10 text-center">
              <CheckCircle2 className="h-10 w-10 text-primary" />
              <p className="mt-4 text-lg font-semibold">Message received — thank you!</p>
              <button className="mt-4 text-sm text-primary" onClick={() => { startedAt.current = Date.now(); setStatus("idle"); }}>Send another</button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="glass space-y-4 rounded-2xl p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field name="name" label="Name" error={errors.name} />
                <Field name="email" label="Email" type="email" error={errors.email} />
              </div>
              <Field name="subject" label="Subject" error={errors.subject} />
              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm">Message</label>
                <textarea id="message" name="message" rows={5} maxLength={2000} className={field} />
                {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
              </div>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              {status === "error" && <p className="text-sm text-destructive">{serverError}</p>}
              <button disabled={status === "sending"} className="bg-gradient-accent inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-60">
                {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Send message
              </button>
            </form>
          )}
        </div>
      </Section>
    </PageShell>
  );
}

function Field({ name, label, type = "text", error }: { name: string; label: string; type?: string; error?: string | undefined }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm">{label}</label>
      <input id={name} name={name} type={type} className={field} />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
