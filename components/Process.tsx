"use client";

import { useRef } from "react";
import { useLang } from "@/lib/i18n";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

export function Process() {
  const { t } = useLang();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const st = { trigger: ".process", start: "top 80%", end: "bottom 55%", scrub: true };
      gsap.fromTo(".proc-line i", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: st });
      gsap.from(".proc .n", { scale: 0.4, rotate: -30, stagger: 0.2, ease: "back.out(2)", scrollTrigger: st });
    },
    { scope: root }
  );

  const steps = [
    ["p1_h", "p1_p"],
    ["p2_h", "p2_p"],
    ["p3_h", "p3_p"],
    ["p4_h", "p4_p"],
  ] as const;

  return (
    <section className="section" ref={root} style={{ paddingTop: 0 }} aria-labelledby="procH">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">
            <span className="dot" />
            <span>{t("proc_eyebrow")}</span>
          </p>
          <h2 className="h2" id="procH">
            {t("proc_h")}
          </h2>
        </div>
        <div className="process">
          <div className="proc-line" aria-hidden="true">
            <i />
          </div>
          {steps.map(([h, p], i) => (
            <div className="proc" key={h}>
              <span className="n">{i + 1}</span>
              <h3>{t(h)}</h3>
              <p>{t(p)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
