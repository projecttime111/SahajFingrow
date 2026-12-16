"use client";

import { useRef } from "react";
import { useLang } from "@/lib/i18n";
import { SECTORS } from "@/lib/content";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

export function Sectors() {
  const { t, tl } = useLang();
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 961px)", () => {
        root.current?.classList.add("is-pinned");
        const el = track.current!;
        const dist = () => Math.max(0, el.scrollWidth - window.innerWidth + 40);
        gsap.to(el, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 1, invalidateOnRefresh: true },
        });
        gsap.from(".sector", { rotate: 4, y: 60, stagger: 0.06, ease: "power2.out", scrollTrigger: { trigger: root.current, start: "top 80%", end: "top top", scrub: true } });
        return () => root.current?.classList.remove("is-pinned");
      });
    },
    { scope: root }
  );

  return (
    <section className="section sectors" id="sectors" ref={root}>
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">
            <span className="dot" />
            <span>{t("sec_eyebrow")}</span>
          </p>
          <h2 className="h2">{t("sec_h")}</h2>
        </div>
      </div>
      <div className="sector-wrap" tabIndex={0} aria-label="Sectors, scroll sideways">
        <div className="sector-track" ref={track}>
          {SECTORS.map((s, i) => (
            <article className="sector" key={i}>
              <span className="num">
                {String(i + 1).padStart(2, "0")} / {SECTORS.length}
              </span>
              <h3>{tl(s.h)}</h3>
              <p>{tl(s.p)}</p>
              <ul>
                {s.l.map((x, xi) => (
                  <li key={xi}>{tl(x)}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
