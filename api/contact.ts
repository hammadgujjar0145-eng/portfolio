/**
 * Vercel serverless function: POST /api/contact
 * Sends the message through Resend. Secrets stay on the server (environment variables).
 */
import { z } from "zod";

interface Req { method?: string; body?: unknown; headers: Record<string, string | string[] | undefined> }
interface Res { status: (c: number) => Res; json: (b: unknown) => void; setHeader: (k: string, v: string) => void }

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  subject: z.string().trim().min(3).max(120),
  message: z.string().trim().min(10).max(2000),
  website: z.string().max(0).optional(),
  elapsed: z.number().optional(),
});

// Best-effort rate limit (per warm instance): 5 requests per 10 minutes per IP.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

export default async function handler(req: Req, res: Res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed." });

  const parsed = schema.safeParse(typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body);
  if (!parsed.success) return res.status(400).json({ error: "Please check the form fields and try again." });
  const { name, email, subject, message, website, elapsed } = parsed.data;

  // Spam checks: honeypot filled, or submitted faster than a person could type.
  if (website || (typeof elapsed === "number" && elapsed < 2500)) {
    return res.status(400).json({ error: "Your message looks automated and was not sent." });
  }
  const fwd = req.headers["x-forwarded-for"];
  const ip = (Array.isArray(fwd) ? fwd[0] : fwd)?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return res.status(429).json({ error: "Too many messages. Please try again later." });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";
  if (!key || !to) {
    return res.status(503).json({ error: "The contact form is not configured yet. Please email me directly." });
  }

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        html: `<p><strong>From:</strong> ${esc(name)} &lt;${esc(email)}&gt;</p><p><strong>Subject:</strong> ${esc(subject)}</p><p style="white-space:pre-wrap">${esc(message)}</p>`,
      }),
    });
    if (!r.ok) return res.status(502).json({ error: "The email service rejected the message. Please try again later." });
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ error: "Could not reach the email service. Please try again later." });
  }
}
