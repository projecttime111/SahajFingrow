"use client";

import { useLang } from "@/lib/i18n";
import { LOGOS } from "@/lib/content";

export function Connectors() {
  const { t } = useLang();
  return (
    <div className="connect">
      <h3>{t("conn_h")}</h3>
      <div className="logos">
        {LOGOS.map((l, i) => (
          <span key={l} className={i === 0 ? "main" : undefined}>
            {l}
          </span>
        ))}
      </div>
      <p>{t("conn_p")}</p>
    </div>
  );
}
