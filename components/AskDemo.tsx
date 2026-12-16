"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { ASKS } from "@/lib/content";
import { S } from "@/lib/strings";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export function AskDemo() {
  const { t, tl } = useLang();
  const [idx, setIdx] = useState(0);
  const [typing, setTyping] = useState(false);
  const screen = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function pick(i: number) {
    setIdx(i);
    setTyping(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setTyping(false);
      requestAnimationFrame(() => {
        if (!prefersReducedMotion() && screen.current)
          gsap.from(screen.current.querySelectorAll(".a-bubble, .tbl tr"), { y: 12, opacity: 0.2, stagger: 0.06, duration: 0.4, ease: "power2.out" });
      });
    }, 650);
  }

  const a = ASKS[idx];
  return (
    <div className="ask" id="ask">
      <div>
        <p className="eyebrow" style={{ color: "var(--blue-2)" }}>
          <span className="dot" />
          <span>{t("ask_eyebrow")}</span>
        </p>
        <h3 style={{ marginTop: 14 }}>{t("ask_h")}</h3>
        <p className="lede">{t("ask_lede")}</p>
        <div className="chips">
          {ASKS.map((q, i) => (
            <button key={i} type="button" className="chip" aria-pressed={i === idx} onClick={() => pick(i)}>
              {tl(q.q)}
            </button>
          ))}
        </div>
      </div>
      <div className="ask-screen" ref={screen} aria-live="polite">
        <div className="q-bubble">{tl(a.q)}</div>
        {typing ? (
          <div className="a-bubble">
            <span className="typing">
              <i />
              <i />
              <i />
            </span>
          </div>
        ) : (
          <>
            <div className="a-bubble">{tl(a.a)}</div>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    {a.cols.map((c, ci) => (
                      <th key={ci} style={ci > 0 ? { textAlign: "right" } : undefined}>
                        {tl(c)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {a.rows.map((r, ri) => (
                    <tr key={ri}>
                      {r.map((v, vi) => (
                        <td key={vi} className={vi > 0 ? "num" : undefined}>
                          {v}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="sample-note">{tl(S.sample)}</p>
          </>
        )}
      </div>
    </div>
  );
}
