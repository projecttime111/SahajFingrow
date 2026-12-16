"use client";

import { useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

export function Calculator({ ctaHref = "#contact" }: { ctaHref?: string }) {
  const { t } = useLang();
  const root = useRef<HTMLElement>(null);
  const [v, setV] = useState({ bills: 400, billMin: 4, lines: 600, lineMin: 1, rate: 300, share: 70 });

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".calc-out", { clipPath: "inset(0 0 100% 0 round 28px)", duration: 1.1, ease: "power4.inOut", scrollTrigger: { trigger: ".calc", start: "top 80%" } });
    },
    { scope: root }
  );

  const num = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setV((s) => ({ ...s, [k]: Math.max(0, parseFloat(e.target.value) || 0) }));

  const manualHours = (v.bills * v.billMin + v.lines * v.lineMin) / 60;
  const hours = manualHours * (v.share / 100);
  const month = hours * v.rate;

  const fields: { id: keyof typeof v; k: Parameters<typeof t>[0]; step?: number }[] = [
    { id: "bills", k: "c_bills" },
    { id: "billMin", k: "c_billmin", step: 0.5 },
    { id: "lines", k: "c_lines" },
    { id: "lineMin", k: "c_linemin", step: 0.5 },
    { id: "rate", k: "c_rate" },
  ];

  return (
    <section className="section" id="calc" ref={root} style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">
            <span className="dot" />
            <span>{t("calc_eyebrow")}</span>
          </p>
          <h2 className="h2">{t("calc_h")}</h2>
        </div>
        <div className="calc">
          <form className="calc-in" onSubmit={(e) => e.preventDefault()}>
            {fields.map((f) => (
              <div className="field" key={f.id}>
                <label htmlFor={`c-${f.id}`}>{t(f.k)}</label>
                <input id={`c-${f.id}`} type="number" min={0} step={f.step ?? 1} inputMode="decimal" value={v[f.id]} onChange={num(f.id)} />
              </div>
            ))}
            <div className="field">
              <label htmlFor="c-share">{t("c_share")}</label>
              <div className="range-row">
                <input id="c-share" type="range" min={20} max={95} value={v.share} onChange={num("share")} />
                <output htmlFor="c-share">{v.share}%</output>
              </div>
            </div>
          </form>
          <div className="calc-out" aria-live="polite">
            <div>
              <div className="lbl">{t("c_out1")}</div>
              <div className="big">
                <span>{Math.round(hours).toLocaleString("en-IN")}</span>
                <small>{t("c_hrs")}</small>
              </div>
            </div>
            <div className="row">
              <div>
                <div className="lbl">{t("c_out2")}</div>
                <b>{inr(month)}</b>
              </div>
              <div>
                <div className="lbl">{t("c_out3")}</div>
                <b>{inr(month * 12)}</b>
              </div>
            </div>
            <p className="note">{t("c_note")}</p>
            <a className="btn btn-primary" href={ctaHref} style={{ alignSelf: "flex-start" }}>
              {t("c_cta")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
