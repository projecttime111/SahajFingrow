import "server-only";

// Cloudflare Turnstile: a free, invisible-by-default bot check on the chatbot and forms.
// It is on only when both keys are set, so the site keeps working without them.

export function turnstileEnabled() {
  return Boolean(process.env.TURNSTILE_SECRET_KEY && process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);
}

/** Checks a token from the browser with Cloudflare. Always true when Turnstile is off. */
export async function verifyTurnstile(token: unknown, ip?: string) {
  if (!turnstileEnabled()) return true;
  if (typeof token !== "string" || !token || token.length > 2048) return false;

  const body = new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY as string, response: token });
  if (ip && ip !== "unknown") body.set("remoteip", ip);
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    const data = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    if (!data.success) console.warn("[turnstile] rejected:", data["error-codes"]);
    return data.success === true;
  } catch (err) {
    console.error("[turnstile] could not reach Cloudflare", err);
    return false;
  }
}
