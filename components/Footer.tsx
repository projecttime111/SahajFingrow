"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { Mark, Wordmark } from "./Logo";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-grid">
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <span className="brand">
              <Mark dark className="w-9 h-9" />
              <Wordmark />
            </span>
            <p style={{ fontSize: 15, maxWidth: "36ch" }}>{t("foot_tag")}</p>
          </div>
          <div>
            <h4>{t("foot_co")}</h4>
            <ul>
              <li><Link href="/#services">{t("nav_services2")}</Link></li>
              <li><Link href="/#sectors">{t("nav_sectors2")}</Link></li>
              <li><Link href="/#scenarios">{t("nav_scen2")}</Link></li>
            </ul>
          </div>
          <div>
            <h4>{t("foot_prod")}</h4>
            <ul>
              <li><Link href="/lens">Sahaj Lens</Link></li>
              <li><Link href="/#calc">{t("foot_calc")}</Link></li>
              <li><Link href="/lens#ask">{t("foot_try")}</Link></li>
            </ul>
          </div>
          <div>
            <h4>{t("foot_ct")}</h4>
            <ul>
              <li>{SITE.email}</li>
              <li>{SITE.phoneDisplay}</li>
              <li>{t("foot_city")}</li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} Sahaj FinGrow</span>
          <span>Wakad, Pune · India</span>
        </div>
      </div>
    </footer>
  );
}
