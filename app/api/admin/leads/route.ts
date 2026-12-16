import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { callScript, sheetsConfigured } from "@/lib/sheets";
import { SESSION_COOKIE, verifySession } from "@/lib/auth";
import { STATUSES, type Lead } from "@/lib/leads";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function authed() {
  const jar = await cookies();
  return verifySession(jar.get(SESSION_COOKIE)?.value);
}

/** List all leads from the Google Sheet. */
export async function GET() {
  if (!(await authed())) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  if (!sheetsConfigured()) return NextResponse.json({ ok: true, leads: [], configured: false });
  try {
    const res = await callScript<{ ok: true; leads: Lead[] }>("list");
    return NextResponse.json({ ok: true, leads: res.leads, configured: true });
  } catch (err) {
    console.error("[admin] list failed", err);
    return NextResponse.json({ ok: false, error: String((err as Error).message || err) }, { status: 502 });
  }
}

/** Update a lead's status and notes. */
export async function PATCH(req: Request) {
  if (!(await authed())) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  const { id, status, notes } = (await req.json().catch(() => ({}))) as { id?: string; status?: string; notes?: string };
  if (!id) return NextResponse.json({ ok: false, error: "Missing id" }, { status: 400 });
  if (status && !STATUSES.includes(status as (typeof STATUSES)[number])) return NextResponse.json({ ok: false, error: "Unknown status" }, { status: 400 });
  try {
    await callScript("update", { id, status, notes: typeof notes === "string" ? notes.slice(0, 2000) : undefined });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[admin] update failed", err);
    return NextResponse.json({ ok: false, error: "Update failed" }, { status: 502 });
  }
}
