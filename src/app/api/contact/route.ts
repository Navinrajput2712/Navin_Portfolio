import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { site } from "@/data/site";

// POST /api/contact
// Sends the message with Resend when RESEND_API_KEY and CONTACT_TO_EMAIL are set.
// Without them it logs the message (and still reports success in development).
export async function POST(req: Request) {
  const limit = rateLimit(`contact:${clientIp(req)}`, 5);
  if (!limit.ok) return NextResponse.json({ error: "Too many messages. Please try again in a minute." }, { status: 429, headers: { "Retry-After": String(limit.retryAfter) } });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fields = Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message]));
    if (fields.website) return NextResponse.json({ ok: true }); // silently drop bots
    return NextResponse.json({ error: "Please check the highlighted fields.", fields }, { status: 400 });
  }
  const d = parsed.data;

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    console.log("[contact] RESEND_API_KEY / CONTACT_TO_EMAIL not set. Message:", { ...d, website: undefined });
    if (process.env.NODE_ENV !== "production") return NextResponse.json({ ok: true, dev: true });
    return NextResponse.json({ error: `Email isn't configured yet. Please write to ${site.email} directly.` }, { status: 503 });
  }

  try {
    const resend = new Resend(key);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to,
      replyTo: d.email,
      subject: `[${d.purpose}] New message from ${d.name}`,
      text: [`Purpose: ${d.purpose}`, `Name: ${d.name}`, `Email: ${d.email}`, d.company && `Company: ${d.company}`, d.budget && `Budget: ${d.budget}`, "", d.message].filter(Boolean).join("\n"),
    });
    if (error) throw new Error(error.message);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[contact] send failed", e);
    return NextResponse.json({ error: `Couldn't send right now. Please email ${site.email}.` }, { status: 502 });
  }
}
