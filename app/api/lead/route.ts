import { NextResponse } from "next/server";
import { validateLead } from "@/lib/leads";
import { callScript, sheetsConfigured } from "@/lib/sheets";
import { verifyTurnstile } from "@/lib/turnstile";

export const runtime = "nodejs";

// Best-effort rate limit per server instance: 6 submissions per IP per 10 minutes.
// Turnstile (lib/turnstile.ts) is the real bot protection; this only slows down repeats.
const WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (now - v[v.length - 1] > WINDOW_MS) hits.delete(k);
  }
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 6;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "Too many requests. Please try again later." }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const v = validateLead(body);
  if (!v.ok) return NextResponse.json({ ok: false, error: v.error }, { status: 400 });
  const { website, ...lead } = v.lead;

  // Honeypot filled in: pretend success so bots don't retry.
  if (website) return NextResponse.json({ ok: true });

  if (!(await verifyTurnstile((body as { turnstileToken?: unknown }).turnstileToken, ip)))
    return NextResponse.json({ ok: false, error: "Security check failed. Please refresh the page and try again." }, { status: 403 });

  if (!sheetsConfigured()) {
    console.warn("[lead] SHEETS_WEBHOOK_URL not set. Lead not stored:", lead);
    return NextResponse.json({ ok: true, stored: false });
  }

  try {
    const res = await callScript<{ ok: true; id: string; calendar?: string }>("lead", { lead });
    return NextResponse.json({ ok: true, id: res.id });
  } catch (err) {
    console.error("[lead] failed to store lead", err);
    return NextResponse.json({ ok: false, error: "Could not save your details. Please try WhatsApp." }, { status: 502 });
  }
}
