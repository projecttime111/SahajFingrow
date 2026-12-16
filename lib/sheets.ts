import "server-only";

// Talks to the Google Apps Script web app (apps-script/Code.gs), which stores
// leads in Google Sheets, emails you, and creates Google Calendar events.

export function sheetsConfigured() {
  return Boolean(process.env.SHEETS_WEBHOOK_URL && process.env.SHEETS_SECRET);
}

export async function callScript<T = unknown>(action: string, payload: Record<string, unknown> = {}): Promise<T> {
  const url = process.env.SHEETS_WEBHOOK_URL;
  const secret = process.env.SHEETS_SECRET;
  if (!url || !secret) throw new Error("SHEETS_WEBHOOK_URL / SHEETS_SECRET are not set");

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 20000);
  try {
    // Apps Script answers POST with a redirect to the result; fetch follows it.
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ secret, action, ...payload }),
      redirect: "follow",
      cache: "no-store",
      signal: ctrl.signal,
    });
    const text = await res.text();
    let data: { ok?: boolean; error?: string } & Record<string, unknown>;
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error(`Apps Script returned non-JSON (status ${res.status}). Check the deployment access is "Anyone".`);
    }
    if (!data.ok) throw new Error(data.error || "Apps Script error");
    return data as T;
  } finally {
    clearTimeout(timer);
  }
}
