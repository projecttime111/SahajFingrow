"use client";

import { useRef } from "react";
import { useLang } from "@/lib/i18n";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

export function Problem() {
  const { t, lang } = useLang();
  const root = useRef<HTMLElement>(null);
  const words = t("prob_text").split(/\s+/).filter(Boolean);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        ".fill-text .w",
        { color: "#7D8C85" },
        {
          color: "#13212B",
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: ".fill-text", start: "top 80%", end: "bottom 40%", scrub: true },
        }
      );
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true }
  );

  return (
    <section className="section problem" ref={root} aria-labelledby="probEyebrow">
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <p className="eyebrow" id="probEyebrow">
          <span className="dot" />
          <span>{t("prob_eyebrow")}</span>
        </p>
        <p className="fill-text">
          {words.map((w, i) => (
            <span key={`${lang}-${i}`} className="w">
              {w}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
