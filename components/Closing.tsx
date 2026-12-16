"use client";

import { useRef } from "react";
import { Html } from "@/lib/i18n";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

export function Closing() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(".closing-text", { xPercent: 0 }, { xPercent: -38, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
    },
    { scope: root }
  );
  return (
    <section className="closing" ref={root} aria-hidden="true">
      <Html k="closing" as="div" className="closing-text" />
    </section>
  );
}
