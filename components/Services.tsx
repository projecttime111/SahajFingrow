"use client";

import { useRef } from "react";
import { useLang } from "@/lib/i18n";
import { SERVICES } from "@/lib/content";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Icon } from "./Icon";

export function Services() {
  const { t, tl } = useLang();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      ScrollTrigger.batch(".tile", {
        start: "top 92%",
        onEnter: (batch) =>
          gsap.fromTo(batch, { y: 80, rotateX: -18, opacity: 0.5 }, { y: 0, rotateX: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: "power3.out", overwrite: true }),
      });
      gsap.from(".sec-head .h2", { y: 60, skewY: 3, ease: "power3.out", scrollTrigger: { trigger: ".sec-head", start: "top 95%", end: "top 60%", scrub: true } });
    },
    { scope: root }
  );

  return (
    <section className="section" id="services" ref={root} style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">
            <span className="dot" />
            <span>{t("svc_eyebrow")}</span>
          </p>
          <h2 className="h2">{t("svc_h")}</h2>
          <p className="lede">{t("svc_lede")}</p>
        </div>
        <div className="bento">
          {SERVICES.map((s, i) => (
            <article key={i} className={`tile ${s.c}`}>
              {"tag" in s && s.tag ? <span className="tag">{tl(s.tag)}</span> : null}
              <span className="ic">
                <Icon name={s.i} />
              </span>
              <h3>{tl(s.h)}</h3>
              <p>{tl(s.p)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
