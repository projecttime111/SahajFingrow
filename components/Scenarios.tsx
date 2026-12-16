"use client";

import { useRef } from "react";
import { useLang } from "@/lib/i18n";
import { SCEN } from "@/lib/content";
import { S } from "@/lib/strings";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

export function Scenarios() {
  const { t, tl } = useLang();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".scen", {
        y: 120,
        rotate: (i: number) => [-4, 0, 4][i % 3],
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".scen-grid", start: "top 90%", end: "top 50%", scrub: true },
      });
    },
    { scope: root }
  );

  return (
    <section className="section" id="scenarios" ref={root} style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">
            <span className="dot" />
            <span>{t("scen_eyebrow")}</span>
          </p>
          <h2 className="h2">{t("scen_h")}</h2>
          <span className="disclaim">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v5M12 16.5v.5" />
            </svg>
            <span>{t("scen_note")}</span>
          </span>
        </div>
        <div className="scen-grid">
          {SCEN.map((s, i) => (
            <article className="scen" key={i}>
              <div className="who">
                <small>{tl(s.who)}</small>
                <h3>{tl(s.h)}</h3>
              </div>
              <dl>
                <div>
                  <dt>{tl(S.situation)}</dt>
                  <dd>{tl(s.s)}</dd>
                </div>
                <div>
                  <dt>{tl(S.approach)}</dt>
                  <dd>{tl(s.a)}</dd>
                </div>
                <div>
                  <dt>{tl(S.changes)}</dt>
                  <dd>{tl(s.c)}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
