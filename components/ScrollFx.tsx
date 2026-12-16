"use client";

import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/** Page-level effects: the marigold scroll progress bar and the Lens blue background wash. */
export function ScrollFx() {
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.to(".progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
  });
  return (
    <>
      <div className="bgwash" aria-hidden="true" />
      <div className="progress" aria-hidden="true" />
    </>
  );
}
