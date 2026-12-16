"use client";

import Link from "next/link";
import { useRef } from "react";
import { useLang } from "@/lib/i18n";
import { S } from "@/lib/strings";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { LensMark } from "./Logo";
import { UseCases } from "./UseCases";
import { AskDemo } from "./AskDemo";
import { Connectors } from "./Connectors";
import { LeadForm } from "./LeadForm";
import { Arrow, Icon } from "./Icon";

export function LensHero() {
  const { tl } = useLang();
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".lp-hero h1 > span", { yPercent: 60, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power4.out" });
      gsap.from(".lp-hero .lens-big", { rotate: -120, scale: 0.3, duration: 1.2, ease: "back.out(1.4)" });
      gsap.to(".lp-hero .lens-big", { yPercent: 30, rotate: 25, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    },
    { scope: root }
  );
  return (
    <section className="lp-hero" ref={root}>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow" style={{ color: "var(--blue-2)" }}>
            <span className="dot" />
            <span>{tl(S.lp_eyebrow)}</span>
          </p>
          <h1>
            <span style={{ display: "block" }}>
              <em>{tl(S.lp_h1)}</em>
            </span>
            <span className="h1b">{tl(S.lp_h2)}</span>
          </h1>
          <p className="hero-sub">{tl(S.lp_sub)}</p>
          <div className="hero-ctas">
            <a className="btn btn-blue" href="#join">
              {tl(S.lp_cta_h)} <Arrow />
            </a>
            <a className="btn btn-ghost" href="#ask">
              {tl({ en: "Try a live demo", hi: "डेमो आज़माएँ" })}
            </a>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <LensMark className="lens-big" />
        </div>
      </div>
    </section>
  );
}

export function LensPillars() {
  const { tl } = useLang();
  const items = [
    [S.lp_p1, S.lp_p1d],
    [S.lp_p2, S.lp_p2d],
    [S.lp_p3, S.lp_p3d],
    [S.lp_p4, S.lp_p4d],
  ];
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sec-head">
          <h2 className="h2">{tl(S.lp_pillars_h)}</h2>
        </div>
        <div className="pillars">
          {items.map(([k, d], i) => (
            <div className="pillar" key={i}>
              <span className="k">{tl(k)}</span>
              <p>{tl(d)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LensUseCases() {
  const { t } = useLang();
  return (
    <section className="section lens" id="use-cases">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow" style={{ color: "var(--blue-2)" }}>
            <span className="dot" />
            <span>{t("nav_lens")}</span>
          </p>
          <h2 className="h2" dangerouslySetInnerHTML={{ __html: t("lens_h") }} />
          <p className="lede">{t("lens_lede")}</p>
        </div>
        <UseCases />
        <AskDemo />
        <Connectors />
      </div>
    </section>
  );
}

export function LensWhy() {
  const { tl } = useLang();
  const items = [
    ["plug", S.lp_w1, S.lp_w1d],
    ["shield", S.lp_w2, S.lp_w2d],
    ["chat", S.lp_w3, S.lp_w3d],
    ["phone", S.lp_w4, S.lp_w4d],
  ] as const;
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sec-head">
          <h2 className="h2">{tl(S.lp_why_h)}</h2>
        </div>
        <div className="why">
          {items.map(([icon, h, d]) => (
            <article key={icon}>
              <span className="ic">
                <Icon name={icon} />
              </span>
              <div>
                <h3>{tl(h)}</h3>
                <p>{tl(d)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LensCta() {
  const { tl } = useLang();
  return (
    <section className="section" id="join" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="lp-cta">
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <span className="lens-logo">
              <span style={{ background: "#fff", borderRadius: 16, padding: 8, display: "inline-flex" }}>
                <LensMark className="w-12 h-12" />
              </span>
            </span>
            <h2 className="h2">{tl(S.lp_cta_h)}</h2>
            <p>{tl(S.lp_cta_p)}</p>
            <Link href="/" style={{ color: "#fff", fontWeight: 700 }}>
              ← {tl(S.lp_back)}
            </Link>
          </div>
          <LeadForm source="Lens page" defaultInterest="Sahaj Lens demo" />
        </div>
      </div>
    </section>
  );
}

