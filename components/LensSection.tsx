"use client";

import Link from "next/link";
import { useRef } from "react";
import { Html, useLang } from "@/lib/i18n";
import { S } from "@/lib/strings";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { LensMark } from "./Logo";
import { UseCases } from "./UseCases";
import { AskDemo } from "./AskDemo";
import { Connectors } from "./Connectors";
import { Arrow } from "./Icon";
import { setInterest } from "./LeadForm";

/** The Sahaj Lens product section on the home page. */
export function LensSection() {
  const { t, tl } = useLang();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".lens-logo svg", { rotate: -90, scale: 0.4, ease: "back.out(1.7)", duration: 1, scrollTrigger: { trigger: root.current, start: "top 75%" } });
      const mm = gsap.matchMedia();
      // The wash lives in <ScrollFx>, outside this section, so look it up on the document:
      // a ".bgwash" selector here would only search inside the scoped section and find nothing.
      const wash = document.querySelector(".bgwash");
      mm.add("(min-width: 961px)", () => {
        if (!wash) return;
        gsap.to(wash, { opacity: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 70%", end: "top 20%", scrub: true } });
        gsap.to(wash, { opacity: 0, ease: "none", immediateRender: false, scrollTrigger: { trigger: root.current, start: "bottom 70%", end: "bottom 20%", scrub: true } });
      });
    },
    { scope: root }
  );

  return (
    <section className="section lens" id="lens" ref={root}>
      <div className="wrap">
        <div className="lens-head">
          <div className="sec-head" style={{ margin: 0 }}>
            <div className="lens-logo">
              <LensMark title="Sahaj Lens logo" />
              <span className="nm">
                Sahaj <b>Lens</b>
              </span>
              <span className="pill blue">{t("beta_pill")}</span>
            </div>
            <Html k="lens_h" as="h2" className="h2" />
            <p className="lede">{t("lens_lede")}</p>
          </div>
          <div className="lens-ctas">
            <a className="btn btn-blue" href="#contact" onClick={() => setInterest("Sahaj Lens demo")}>
              {t("cta_beta")}
            </a>
            <Link className="btn btn-ghost" href="/lens">
              {tl(S.learnMore)} <Arrow />
            </Link>
          </div>
        </div>
        <UseCases />
        <AskDemo />
        <Connectors />
      </div>
    </section>
  );
}
