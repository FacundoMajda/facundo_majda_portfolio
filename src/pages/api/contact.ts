import type { NextApiRequest, NextApiResponse } from "next";
import { z } from "zod";
import { db } from "@/db";
import { contactMessage } from "@/db/schema";

// The contact form's endpoint: it validates the payload, stores the message in
// the site's Postgres (the Vercel-managed Neon instance) and, when a Resend
// key is configured, emails the owner a copy.

const Payload = z.object({
  email: z.email().max(200),
  contact: z.string().trim().max(120).optional(),
  message: z.string().trim().min(2).max(4000),
  locale: z.enum(["en", "es"]).default("es"),
});

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

// Best-effort throttle. Serverless instances are ephemeral, so this is a
// speed bump for a single visitor, not a hard limit.
const hits = new Map<string, number[]>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

function clientKey(req: NextApiRequest): string {
  const forwarded = req.headers["x-forwarded-for"];
  const raw = Array.isArray(forwarded)
    ? forwarded[0]
    : (forwarded ?? req.socket.remoteAddress ?? "unknown");
  return raw.split(",")[0].trim();
}

function readBody(req: NextApiRequest): unknown {
  if (typeof req.body !== "string") return req.body;
  try {
    return JSON.parse(req.body);
  } catch {
    return null;
  }
}

async function notifyOwner(payload: {
  email: string;
  contact?: string;
  message: string;
  locale: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ADMIN_EMAIL ?? process.env.CONTACT_NOTIFY_EMAIL;
  if (!apiKey || !to) return;
  try {
    // Imported here on purpose: @/lib/email throws when the key is missing,
    // and the contact form must work without Resend.
    const { resend, EMAIL_FROM } = await import("@/lib/email");
    await resend.emails.send({
      from: EMAIL_FROM,
      to,
      replyTo: payload.email,
      subject: `Portfolio contact from ${payload.email}`,
      text: [
        `Email: ${payload.email}`,
        payload.contact ? `Contact: ${payload.contact}` : null,
        `Locale: ${payload.locale}`,
        "",
        payload.message,
      ]
        .filter(Boolean)
        .join("\n"),
    });
  } catch {
    // The message is already stored: a failed notification must not fail it.
  }
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const body = readBody(req);
  const raw = (body ?? {}) as Record<string, unknown>;

  // Honeypot: a hidden field a real visitor never fills. Answer as if it
  // worked, so a bot learns nothing and never retries.
  if (typeof raw.website === "string" && raw.website.trim() !== "") {
    res.status(202).json({ ok: true });
    return;
  }

  const parsed = Payload.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    res.status(400).json({ error: "Invalid payload", fieldErrors });
    return;
  }

  if (rateLimited(clientKey(req))) {
    res.status(429).json({ error: "Too many messages, try again later" });
    return;
  }

  const { email, contact, message, locale } = parsed.data;

  try {
    const inserted = await db
      .insert(contactMessage)
      .values({
        email,
        contact: contact ?? "",
        message,
        locale,
        userAgent: req.headers["user-agent"]?.slice(0, 400) ?? "",
      })
      .returning({ id: contactMessage.id, createdAt: contactMessage.createdAt });

    await notifyOwner({ email, contact, message, locale });

    res.status(200).json({ ok: true, id: inserted[0]?.id ?? null });
  } catch (e) {
    res.status(500).json({
      error: e instanceof Error ? e.message : "Could not store the message",
    });
  }
}
