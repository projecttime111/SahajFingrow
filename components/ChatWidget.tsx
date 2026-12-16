"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { S, fmt } from "@/lib/strings";
import { emailOk, phoneOk, type SlotDay } from "@/lib/leads";
import { Mark } from "./Logo";
import { Turnstile, TURNSTILE_SITE_KEY, type TurnstileHandle } from "./Turnstile";

type Msg = { from: "bot" | "me"; text: string };
type Step = "interest" | "name" | "phone" | "email" | "company" | "meet" | "day" | "slot" | "saving" | "done";
type Lead = { interest?: string; name?: string; phone?: string; email?: string; company?: string; meetingStart?: string; meetingLabel?: string };

/** Waits for the bot-check token, up to `ms`. Returns "" if it never arrives. */
async function waitForToken(get: () => string, ms: number) {
  const until = Date.now() + ms;
  while (!get() && Date.now() < until) await new Promise((r) => setTimeout(r, 250));
  return get();
}

const INTERESTS = [
  { v: "Consultancy", en: "AI consultancy", hi: "AI कंसल्टेंसी" },
  { v: "Sahaj Lens demo", en: "Sahaj Lens demo", hi: "Sahaj Lens डेमो" },
  { v: "Custom AI solution", en: "Custom AI solution", hi: "कस्टम AI सॉल्यूशन" },
  { v: "Just exploring", en: "Just exploring", hi: "बस देख रहा हूँ" },
];

/** Guided assistant that captures a lead and books a call. Saves to /api/lead. */
export function ChatWidget() {
  const { t, tl, lang } = useLang();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [step, setStep] = useState<Step>("interest");
  const [lead, setLead] = useState<Lead>({});
  const [days, setDays] = useState<SlotDay[]>([]);
  const [day, setDay] = useState<SlotDay | null>(null);
  const [input, setInput] = useState("");
  const body = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const fab = useRef<HTMLButtonElement>(null);
  const token = useRef("");
  const check = useRef<TurnstileHandle>(null);

  const bot = (text: string) => setMsgs((m) => [...m, { from: "bot", text }]);
  const me = (text: string) => setMsgs((m) => [...m, { from: "me", text }]);

  function start() {
    setMsgs([{ from: "bot", text: tl(S.greet) }]);
    setLead({});
    setStep("interest");
  }

  // (Re)start when opened for the first time or when the language changes.
  useEffect(() => {
    if (open || msgs.length) start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight });
  }, [msgs]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && open && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function openChat() {
    setOpen(true);
    if (!msgs.length) start();
    setTimeout(() => inputRef.current?.focus(), 50);
  }
  function close() {
    setOpen(false);
    fab.current?.focus();
  }

  function goto(next: Step, l: Lead = lead) {
    setStep(next);
    if (next === "name") bot(tl(S.askName));
    if (next === "phone") bot(fmt(tl(S.askPhone), { name: l.name }));
    if (next === "email") bot(tl(S.askEmail));
    if (next === "company") bot(tl(S.askCompany));
    if (next === "meet") bot(tl(S.askMeet));
  }

  async function loadDays() {
    setStep("day");
    bot(tl(S.loadingSlots));
    try {
      const res = await fetch(`/api/slots?lang=${lang}`, { cache: "no-store" });
      const data = (await res.json()) as { days: SlotDay[] };
      const available = (data.days || []).filter((d) => d.slots.length);
      if (!available.length) {
        bot(tl(S.noSlots));
        return save({ ...lead, meetingStart: "", meetingLabel: "" });
      }
      setDays(available);
      bot(tl(S.pickDay));
    } catch {
      bot(tl(S.noSlots));
      save({ ...lead, meetingStart: "", meetingLabel: "" });
    }
  }

  async function save(final: Lead) {
    setStep("saving");
    setLead(final);
    let turnstileToken = "";
    if (TURNSTILE_SITE_KEY) {
      if (!token.current) bot(tl(S.checking));
      turnstileToken = await waitForToken(() => token.current, 30000);
      if (!turnstileToken) {
        setStep("done");
        return bot(tl(S.chatErr));
      }
    }
    bot(tl(S.saving));
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...final, source: "Chatbot", lang, page: window.location.pathname, turnstileToken }),
      });
      if (!res.ok) throw new Error();
      setStep("done");
      bot(fmt(tl(final.meetingStart ? S.doneMeet : S.doneCall), { name: final.name, when: final.meetingLabel }));
    } catch {
      setStep("done");
      bot(tl(S.chatErr));
    } finally {
      check.current?.reset(); // a token works only once; get a fresh one for "Start over"
    }
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const v = input.trim();
    if (!v) return;
    me(v);
    setInput("");
    if (step === "interest") {
      const l = { ...lead, interest: v.slice(0, 60) };
      setLead(l);
      return goto("name", l);
    }
    if (step === "name") {
      const l = { ...lead, name: v.slice(0, 80) };
      setLead(l);
      return goto("phone", l);
    }
    if (step === "phone") {
      if (!phoneOk(v)) return bot(tl(S.phoneBad));
      const l = { ...lead, phone: v };
      setLead(l);
      return goto("email", l);
    }
    if (step === "email") {
      if (!emailOk(v)) return bot(tl(S.emailBad));
      const l = { ...lead, email: v };
      setLead(l);
      return goto("company", l);
    }
    if (step === "company") {
      const l = { ...lead, company: v.slice(0, 120) };
      setLead(l);
      return goto("meet", l);
    }
  }

  // Quick-reply buttons for the current step
  let quick: { label: string; go: () => void }[] = [];
  if (step === "interest")
    quick = INTERESTS.map((o) => ({ label: o[lang], go: () => { const l = { ...lead, interest: o.v }; setLead(l); goto("name", l); } }));
  if (step === "email") quick = [{ label: tl(S.skip), go: () => { const l = { ...lead, email: "" }; setLead(l); goto("company", l); } }];
  if (step === "company") quick = [{ label: tl(S.skip), go: () => { const l = { ...lead, company: "" }; setLead(l); goto("meet", l); } }];
  if (step === "meet")
    quick = [
      { label: tl(S.meetYes), go: () => loadDays() },
      { label: tl(S.meetNo), go: () => save({ ...lead, meetingStart: "", meetingLabel: "" }) },
    ];
  if (step === "day" && days.length)
    quick = days.map((d) => ({ label: d.label, go: () => { setDay(d); setStep("slot"); bot(tl(S.pickSlot)); } }));
  if (step === "slot" && day)
    quick = day.slots.map((s) => ({ label: s.label, go: () => save({ ...lead, meetingStart: s.start, meetingLabel: `${day.label}, ${s.label} IST` }) }));
  if (step === "done") quick = [{ label: tl(S.restart), go: () => start() }];

  const textStep = ["interest", "name", "phone", "email", "company"].includes(step);

  return (
    <>
      <button ref={fab} className="fab" type="button" aria-expanded={open} aria-controls="sf-chat" onClick={() => (open ? close() : openChat())}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
        </svg>
        <span>{t("fab")}</span>
        <span className="ping" aria-hidden="true" />
      </button>
      <div className="chat" id="sf-chat" role="dialog" aria-label={t("chat_name")} hidden={!open}>
        <div className="chat-h">
          <span className="av">
            <Mark />
          </span>
          <div className="t">
            <b>{t("chat_name")}</b>
            <small>{t("chat_sub")}</small>
          </div>
          <button className="chat-x" type="button" aria-label={tl(S.closeChat)} onClick={close}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <div className="chat-body" ref={body} aria-live="polite">
          {msgs.map((m, i) => (
            <div key={i} className={`msg ${m.from}`}>
              {m.text}
            </div>
          ))}
        </div>
        {quick.length > 0 && (
          <div className="quick">
            {quick.map((q) => (
              <button
                key={q.label}
                type="button"
                onClick={() => {
                  me(q.label);
                  q.go();
                }}
              >
                {q.label}
              </button>
            ))}
          </div>
        )}
        {open && <Turnstile ref={check} action="chat" onToken={(t) => (token.current = t)} />}
        <form className="chat-in" onSubmit={onSubmit}>
          <label htmlFor="sf-chat-input" className="sr-only">
            {tl(S.typeAnswer)}
          </label>
          <input
            id="sf-chat-input"
            ref={inputRef}
            type={step === "phone" ? "tel" : step === "email" ? "email" : "text"}
            autoComplete="off"
            placeholder={tl(S.typeAnswer)}
            value={input}
            disabled={!textStep}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" aria-label={tl(S.send)} disabled={!textStep}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </form>
      </div>
    </>
  );
}
