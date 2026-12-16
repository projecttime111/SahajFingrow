"use client";

import { useLang } from "@/lib/i18n";
import { MARQUEE } from "@/lib/content";

export function Marquee() {
  const { tl } = useLang();
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div className="mq-wrap" aria-hidden="true">
      <div className="marquee">
        <div className="marquee-track">
          {items.map((m, i) => (
            <span key={i}>{tl(m)}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
