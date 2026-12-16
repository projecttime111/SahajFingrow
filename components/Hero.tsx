"use client";

import { useRef } from "react";
import { Html, useLang } from "@/lib/i18n";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Mark } from "./Logo";
import { Arrow, Check } from "./Icon";

export function Hero() {
  const { t } = useLang();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".hero-h .hw", { yPercent: 110, rotate: 3, duration: 1, stagger: 0.12 })
        .from(".hero-sub, .hero-ctas, .hero-meta, .hero-copy .eyebrow", { y: 24, opacity: 0, duration: 0.7, stagger: 0.08 }, "-=.6")
        .from(".mk-bar", { scaleY: 0, transformOrigin: "50% 100%", duration: 0.9, stagger: 0.14, ease: "back.out(1.7)" }, "-=1")
        .from(".mk-leaf", { scale: 0, rotate: -50, transformOrigin: "0% 100%", duration: 0.9, ease: "elastic.out(1,.5)" }, "-=.35")
        .from(".float", { y: 30, scale: 0.9, opacity: 0, duration: 0.6, stagger: 0.12, ease: "back.out(1.6)" }, "-=.6");

      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".hero-mark", { yPercent: 22, rotate: -8, scale: 0.92, ease: "none", scrollTrigger: st });
      gsap.to(".float.f1", { y: -90, ease: "none", scrollTrigger: st });
      gsap.to(".float.f2", { y: -160, ease: "none", scrollTrigger: st });
      gsap.to(".float.f3", { y: -40, ease: "none", scrollTrigger: st });
    },
    { scope: root }
  );

  return (
    <section className="hero" ref={root}>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="dot" />
            <span>{t("hero_eyebrow")}</span>
          </p>
          <h1 className="hero-h">
            <span className="line">
              <span className="hw">{t("hero_l1")}</span>
            </span>
            <span className="line">
              <Html k="hero_l2" className="hw" />
            </span>
          </h1>
          <p className="hero-sub">{t("hero_sub")}</p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="#contact">
              <span>{t("cta_consult")}</span>
              <Arrow />
            </a>
            <a className="btn btn-ghost" href="/lens">
              {t("cta_lens")}
            </a>
          </div>
          <div className="hero-meta">
            {(["meta_1", "meta_2", "meta_3"] as const).map((k) => (
              <span key={k}>
                <Check />
                <span>{t(k)}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="hero-mark">
            <Mark leafStroke="#FAFBF8" />
          </div>
          <div className="float f1">
            <small>{t("f1_k")}</small>
            <b>{t("f1_v")}</b>
            <span className="pill warn">{t("f1_p")}</span>
          </div>
          <div className="float f2">
            <small>{t("f2_k")}</small>
            <b lang="hi">इस महीने GST कितना देना है?</b>
            <span className="pill ok">₹1,84,250</span>
          </div>
          <div className="float f3">
            <small>{t("f3_k")}</small>
            <svg className="spark" viewBox="0 0 150 36">
              <path d="M2 30 L22 26 L42 28 L62 20 L82 22 L102 13 L122 15 L148 5" fill="none" stroke="#0F7B5F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="148" cy="5" r="3.5" fill="#F2A23A" />
            </svg>
          </div>
          <span className="sample-tag">{t("sample")}</span>
        </div>
      </div>
    </section>
  );
}
