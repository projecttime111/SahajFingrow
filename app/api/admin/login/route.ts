import { NextResponse } from "next/server";
import { createSession, passwordMatches, SESSION_COOKIE, SESSION_HOURS } from "@/lib/auth";

export const runtime = "nodejs";

const attempts = new Map<string, { n: number; until: number }>();

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const a = attempts.get(ip);
  if (a && a.until > Date.now()) return NextResponse.json({ ok: false, error: "Too many attempts. Wait 15 minutes." }, { status: 429 });

  if (!process.env.ADMIN_PASSWORD || !process.env.ADMIN_SESSION_SECRET)
    return NextResponse.json({ ok: false, error: "Admin login is not configured. Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET." }, { status: 500 });

  const { password } = (await req.json().catch(() => ({}))) as { password?: string };
  if (!password || !(await passwordMatches(password))) {
    const n = (a?.n ?? 0) + 1;
    attempts.set(ip, { n, until: n >= 5 ? Date.now() + 15 * 60 * 1000 : 0 });
    return NextResponse.json({ ok: false, error: "Wrong password." }, { status: 401 });
  }
  attempts.delete(ip);

  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, await createSession(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_HOURS * 3600,
  });
  return res;
}
