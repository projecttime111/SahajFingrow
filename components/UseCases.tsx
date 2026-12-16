"use client";

import { useRef } from "react";
import { useLang } from "@/lib/i18n";
import { GROUPS } from "@/lib/content";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Icon } from "./Icon";

/** Every Sahaj Lens use case, grouped by the job it does. */
export function UseCases() {
  const { tl } = useLang();
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      ScrollTrigger.batch(".uc", {
        start: "top 92%",
        onEnter: (b) => gsap.fromTo(b, { y: 50, scale: 0.95, opacity: 0.5 }, { y: 0, scale: 1, opacity: 1, stagger: 0.06, duration: 0.7, ease: "power3.out", overwrite: true }),
      });
    },
    { scope: root }
  );

  return (
    <div className="groups" ref={root}>
      {GROUPS.map((g, gi) => (
        <div className="group" key={gi}>
          <div className="group-h">
            <h3>{tl(g.h)}</h3>
            <span>{tl(g.s)}</span>
          </div>
          <div className="uc-grid">
            {g.items.map((u, ui) => (
              <article className="uc" key={ui}>
                <span className="ic">
                  <Icon name={u.i} />
                </span>
                <h4>{tl(u.h)}</h4>
                <p>{tl(u.p)}</p>
              </article>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
