import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  subject: z.string().trim().min(3, "Subject is too short").max(150),
  message: z.string().trim().min(10, "Message should be at least 10 characters").max(2000),
  website: z.string().max(0).optional(), // honeypot — must stay empty
  startedAt: z.number(),
});

// Simple in-memory rate limit per isolate (basic spam protection).
const hits = new Map<string, number[]>();

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    if (Date.now() - data.startedAt < 2500) throw new Error("Submission too fast. Please try again.");
    const key = data.email.toLowerCase();
    const now = Date.now();
    const recent = (hits.get(key) ?? []).filter((t) => now - t < 10 * 60_000);
    if (recent.length >= 3) throw new Error("Too many messages. Please try again later.");
    hits.set(key, [...recent, now]);
    // No message content is persisted. Connect an email service here to forward it.
    return { ok: true as const };
  });
