import { NextResponse } from "next/server";
import { callScript, sheetsConfigured } from "@/lib/sheets";
import { fallbackSlots } from "@/lib/slots";
import type { SlotDay } from "@/lib/leads";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Free 30-minute call slots for the next 5 working days, checked against Google Calendar. */
export async function GET(req: Request) {
  const lang = new URL(req.url).searchParams.get("lang") === "hi" ? "hi" : "en";
  if (!sheetsConfigured()) return NextResponse.json({ days: fallbackSlots(5, lang), source: "fallback" });
  try {
    const res = await callScript<{ ok: true; days: SlotDay[] }>("slots", { days: 5, lang });
    return NextResponse.json({ days: res.days, source: "calendar" });
  } catch (err) {
    console.error("[slots] calendar lookup failed, using fallback", err);
    return NextResponse.json({ days: fallbackSlots(5, lang), source: "fallback" });
  }
}
