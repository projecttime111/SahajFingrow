"use client";

import { useLang } from "@/lib/i18n";
import { FAQ, type L } from "@/lib/content";

export function Faq({ items = FAQ }: { items?: { q: L; a: L }[] }) {
  const { t, tl } = useLang();
  return (
    <section className="section" style={{ paddingTop: 0 }} aria-labelledby="faqH">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">
            <span className="dot" />
            <span>{t("faq_eyebrow")}</span>
          </p>
          <h2 className="h2" id="faqH">
            {t("faq_h")}
          </h2>
        </div>
        <div className="faq">
          {items.map((f, i) => (
            <details key={i} open={i === 0}>
              <summary>{tl(f.q)}</summary>
              <p>{tl(f.a)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
