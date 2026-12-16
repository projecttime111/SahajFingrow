"use client";

import { useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";

// Cloudflare Turnstile widget. Renders nothing unless NEXT_PUBLIC_TURNSTILE_SITE_KEY is set.
// "interaction-only" keeps it invisible for most visitors; it shows a checkbox only when
// Cloudflare is unsure. The script loads on first use, not on every page view.

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id?: string) => void;
  remove: (id?: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

let loading: Promise<TurnstileApi> | null = null;
function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  loading ??= new Promise<TurnstileApi>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("Turnstile missing")));
    s.onerror = () => {
      loading = null;
      reject(new Error("Turnstile failed to load"));
    };
    document.head.appendChild(s);
  });
  return loading;
}

export type TurnstileHandle = {
  /** Gets a fresh token. Call after each submit: a token can be used only once. */
  reset: () => void;
};

export function Turnstile({ onToken, action, ref }: { onToken: (token: string) => void; action: string; ref?: Ref<TurnstileHandle> }) {
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  // True only while Cloudflare shows a checkbox; otherwise the box takes no space (see globals.css).
  const [shown, setShown] = useState(false);
  const cb = useRef(onToken);
  useEffect(() => {
    cb.current = onToken;
  });

  useImperativeHandle(ref, () => ({
    reset: () => {
      cb.current("");
      if (widget.current && window.turnstile) window.turnstile.reset(widget.current);
    },
  }));

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) return;
    let gone = false;
    loadTurnstile()
      .then((ts) => {
        if (gone || !box.current) return;
        widget.current = ts.render(box.current, {
          sitekey: TURNSTILE_SITE_KEY,
          action,
          appearance: "interaction-only",
          theme: "light",
          callback: (t: string) => cb.current(t),
          "expired-callback": () => cb.current(""),
          "error-callback": () => cb.current(""),
          "before-interactive-callback": () => setShown(true),
          "after-interactive-callback": () => setShown(false),
        });
      })
      .catch(() => cb.current(""));
    return () => {
      gone = true;
      if (widget.current && window.turnstile) window.turnstile.remove(widget.current);
      widget.current = null;
      cb.current("");
    };
  }, [action]);

  if (!TURNSTILE_SITE_KEY) return null;
  return <div ref={box} className={`turnstile${shown ? " shown" : ""}`} />;
}
