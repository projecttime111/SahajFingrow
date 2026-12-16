"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { S, fmt } from "@/lib/strings";
import { emailOk, phoneOk, type LeadInput } from "@/lib/leads";
import { Turnstile, TURNSTILE_SITE_KEY, type TurnstileHandle } from "./Turnstile";

const INTEREST_EVENT = "sf:interest";

/** Lets buttons elsewhere on the page preselect the form's interest. */
export function setInterest(value: string) {
  window.dispatchEvent(new CustomEvent(INTEREST_EVENT, { detail: value }));
}

export function LeadForm({ source = "Contact form", defaultInterest = "Consultancy" }: { source?: LeadInput["source"]; defaultInterest?: string }) {
  const { t, tl, lang } = useLang();
  const [f, setF] = useState({ name: "", company: "", phone: "", email: "", interest: defaultInterest, message: "", website: "" });
  const [err, setErr] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  // Bot check loads when the visitor first touches the form, not on every page view.
  const [checkOn, setCheckOn] = useState(false);
  const [token, setToken] = useState("");
  const check = useRef<TurnstileHandle>(null);

  useEffect(() => {
    const on = (e: Event) => setF((s) => ({ ...s, interest: (e as CustomEvent<string>).detail }));
    window.addEventListener(INTEREST_EVENT, on);
    return () => window.removeEventListener(INTEREST_EVENT, on);
  }, []);

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setF((s) => ({ ...s, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!f.name.trim()) return setErr(tl(S.errName));
    if (!phoneOk(f.phone)) return setErr(tl(S.errPhone));
    if (!emailOk(f.email.trim())) return setErr(tl(S.errEmail));
    if (TURNSTILE_SITE_KEY && !token) {
      setCheckOn(true);
      return setErr(tl(S.errCheck));
    }
    setErr("");
    setState("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...({ ...f, source, lang, page: window.location.pathname } satisfies Partial<LeadInput>), turnstileToken: token }),
      });
      if (!res.ok) throw new Error(await res.text());
      setState("done");
    } catch {
      setState("idle");
      setErr(tl(S.errSend));
      check.current?.reset(); // a token works only once
    }
  }

  if (state === "done") {
    return (
      <div className="form">
        <div className="form-done" role="status">
          <b>{fmt(tl(S.thanks), { name: f.name.trim() })}</b>
          <span>{tl(S.thanksBody)}</span>
        </div>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit} onFocusCapture={() => setCheckOn(true)} noValidate>
      <div className="field">
        <label htmlFor={`${source}-name`}>{t("f_name")}</label>
        <input id={`${source}-name`} type="text" autoComplete="name" required value={f.name} onChange={set("name")} />
      </div>
      <div className="field">
        <label htmlFor={`${source}-company`}>{t("f_company")}</label>
        <input id={`${source}-company`} type="text" autoComplete="organization" value={f.company} onChange={set("company")} />
      </div>
      <div className="field">
        <label htmlFor={`${source}-phone`}>{t("f_phone")}</label>
        <input id={`${source}-phone`} type="tel" autoComplete="tel" inputMode="tel" required value={f.phone} onChange={set("phone")} />
      </div>
      <div className="field">
        <label htmlFor={`${source}-email`}>{t("f_email")}</label>
        <input id={`${source}-email`} type="email" autoComplete="email" value={f.email} onChange={set("email")} />
      </div>
      <div className="field full">
        <label htmlFor={`${source}-interest`}>{t("f_interest")}</label>
        <select id={`${source}-interest`} value={f.interest} onChange={set("interest")}>
          <option value="Consultancy">{t("o_consult")}</option>
          <option value="Sahaj Lens demo">{t("o_lens")}</option>
          <option value="Custom AI solution">{t("o_custom")}</option>
          <option value="Other">{t("o_other")}</option>
        </select>
      </div>
      <div className="field full">
        <label htmlFor={`${source}-msg`}>{t("f_msg")}</label>
        <textarea id={`${source}-msg`} value={f.message} onChange={set("message")} />
      </div>
      {/* Honeypot: hidden from people, bots fill it in. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor={`${source}-website`}>Website</label>
        <input id={`${source}-website`} type="text" tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} />
      </div>
      {checkOn && <Turnstile ref={check} action="lead-form" onToken={setToken} />}
      <div className="actions">
        <button className="btn btn-primary" type="submit" disabled={state === "sending"}>
          {state === "sending" ? tl(S.sending) : t("f_send")}
        </button>
        <span className="err" role="alert">
          {err}
        </span>
      </div>
    </form>
  );
}
