"use client";

import { useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { LensMark } from "./Logo";

const FileIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
    <path d="M14 3v6h6" />
  </svg>
);

export function Story() {
  const { t } = useLang();
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [pinned, setPinned] = useState(false);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 961px)", () => {
        root.current?.classList.add("is-pinned");
        setPinned(true);
        gsap.set(".stage.s2, .stage.s3", { opacity: 0, y: 40 });
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".story-pin",
            start: "top top",
            end: "+=2400",
            pin: true,
            scrub: 1,
            onUpdate: (self) => setStep(self.progress < 0.36 ? 0 : self.progress < 0.7 ? 1 : 2),
          },
        });
        tl.from(".stage.s1 .tbl tr", { x: -30, opacity: 0.2, stagger: 0.1, duration: 0.5 })
          .to(".stage.s1", { opacity: 0, y: -40, scale: 0.96, duration: 0.5 }, "+=.3")
          .to(".stage.s2", { opacity: 1, y: 0, duration: 0.5 }, "<.1")
          .fromTo(".match-bar", { width: "0%" }, { width: "93%", duration: 1, ease: "none" })
          .from(".stage.s2 .pill", { scale: 0, stagger: 0.12, duration: 0.3, ease: "back.out(2)" }, "<.3")
          .to(".stage.s2", { opacity: 0, y: -40, scale: 0.96, duration: 0.5 }, "+=.3")
          .to(".stage.s3", { opacity: 1, y: 0, duration: 0.5 }, "<.1")
          .from(".stage.s3 .a-bubble", { y: 20, opacity: 0, duration: 0.4 })
          .from(".mini-chart .b", { scaleY: 0, stagger: 0.1, duration: 0.6, ease: "back.out(1.5)" })
          .to({}, { duration: 0.4 });
        return () => {
          root.current?.classList.remove("is-pinned");
          setPinned(false);
        };
      });
    },
    { scope: root }
  );

  const steps = [
    ["st1_h", "st1_p"],
    ["st2_h", "st2_p"],
    ["st3_h", "st3_p"],
  ] as const;

  return (
    <section className="story" id="story" ref={root} aria-labelledby="storyH">
      <div className="story-pin">
        <div className="wrap story-grid">
          <div>
            <p className="eyebrow">
              <span className="dot" />
              <span>{t("story_eyebrow")}</span>
            </p>
            <h2 className="h2" id="storyH" style={{ marginTop: 18 }}>
              {t("story_h")}
            </h2>
            <ol className="steps">
              {steps.map(([h, p], i) => (
                <li key={h} className={`step${(pinned ? step === i : i === 0) ? " on" : ""}`}>
                  <span className="n">{i + 1}</span>
                  <div>
                    <h3>{t(h)}</h3>
                    <p>{t(p)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <div className="device">
              <div className="device-bar">
                <div className="dots">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="ttl">
                  <LensMark simple />
                  Sahaj Lens
                </div>
                <span className="pill blue">Beta</span>
              </div>
              <div className="stages">
                <div className="stage s1">
                  <div className="stage-h">
                    <b>{t("sg1_h")}</b>
                    <span className="pill blue">Tally Prime</span>
                  </div>
                  <div className="files">
                    <span className="file"><FileIcon />purchase_bills_oct.zip</span>
                    <span className="file"><FileIcon />bank_statement_oct.pdf</span>
                  </div>
                  <div className="tbl-wrap">
                    <table className="tbl">
                      <thead>
                        <tr>
                          <th>{t("th_date")}</th>
                          <th>{t("th_part")}</th>
                          <th style={{ textAlign: "right" }}>{t("th_amt")}</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr><td>03 Oct</td><td>NEFT Shree Ganesh Traders</td><td className="num">48,600</td></tr>
                        <tr><td>05 Oct</td><td>Bank charges</td><td className="num">590</td></tr>
                        <tr><td>07 Oct</td><td>UPI Patil Hardware</td><td className="num">12,350</td></tr>
                        <tr><td>09 Oct</td><td>RTGS Om Sai Packaging</td><td className="num">1,24,000</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="stage s2">
                  <div className="stage-h">
                    <b>{t("sg2_h")}</b>
                    <span className="pill ok">{t("sg2_p")}</span>
                  </div>
                  <div className="bar-track"><div className="bar-fill match-bar" /></div>
                  <div className="tbl-wrap">
                    <table className="tbl">
                      <tbody>
                        <tr><td>NEFT Shree Ganesh Traders</td><td><span className="pill ok">{t("matched")}</span></td></tr>
                        <tr><td>Bank charges ₹590</td><td><span className="pill warn">{t("suggest")}</span></td></tr>
                        <tr><td>UPI Patil Hardware</td><td><span className="pill ok">{t("matched2")}</span></td></tr>
                        <tr><td>RTGS Om Sai Packaging</td><td><span className="pill warn">{t("review")}</span></td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="stage s3">
                  <div className="stage-h"><b>{t("sg3_h")}</b></div>
                  <div className="q-bubble">{t("sg3_q")}</div>
                  <div className="a-bubble">{t("sg3_a")}</div>
                  <div className="mini-chart">
                    {[["Mehta", 92, true], ["Kulkarni", 58], ["Joshi", 40], ["Rao", 26]].map(([n, h, hot]) => (
                      <div className="col" key={n as string}>
                        <div className={`b${hot ? " hot" : ""}`} style={{ height: `${h}%` }} />
                        <span>{n}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <p className="sample-note">{t("sample_names")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
