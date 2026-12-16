"use client";

import { useState, type ReactNode } from "react";
import { useLang } from "@/lib/i18n";
import { S } from "@/lib/strings";
import { SITE } from "@/lib/site";
import { LeadForm } from "./LeadForm";
import { WhatsApp } from "./Icon";

function CopyButton({ value, label }: { value: string; label: string }) {
  const { tl } = useLang();
  const [done, setDone] = useState(false);
  return (
    <button
      className="copy"
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setDone(true);
          setTimeout(() => setDone(false), 1400);
        } catch {
          /* clipboard blocked: the value is selectable text next to the button */
        }
      }}
    >
      {done ? tl(S.copied) : label}
    </button>
  );
}

function InfoCard({ icon, label, children, copy }: { icon: ReactNode; label: string; children: ReactNode; copy?: { value: string; label: string } }) {
  return (
    <div className="info-card">
      <span className="ic">{icon}</span>
      <div className="t">
        <small>{label}</small>
        <span className="v">{children}</span>
      </div>
      {copy && <CopyButton {...copy} />}
    </div>
  );
}

const svg = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);

export function Contact() {
  const { t } = useLang();
  return (
    <section className="section" id="contact" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">
            <span className="dot" />
            <span>{t("ct_eyebrow")}</span>
          </p>
          <h2 className="h2">{t("ct_h")}</h2>
          <p className="lede">{t("ct_lede")}</p>
        </div>
        <div className="contact-grid">
          <div className="info">
            <InfoCard icon={svg(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>)} label={t("ct_email")} copy={{ value: SITE.email, label: t("copy") }}>
              <a href={`mailto:${SITE.email}`} style={{ color: "inherit", textDecoration: "none" }}>{SITE.email}</a>
            </InfoCard>
            <InfoCard icon={<WhatsApp />} label={t("ct_wa")} copy={{ value: SITE.phoneRaw, label: t("copy2") }}>
              <a href={`tel:${SITE.phoneRaw}`} style={{ color: "inherit", textDecoration: "none" }}>{SITE.phoneDisplay}</a>
            </InfoCard>
            <InfoCard icon={svg(<><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>)} label={t("ct_addr")}>
              <span style={{ fontWeight: 600, fontSize: 16 }}>{SITE.address}</span>
            </InfoCard>
            <InfoCard icon={svg(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>)} label={t("ct_hours_k")}>
              <span style={{ fontWeight: 600, fontSize: 16 }}>{t("ct_hours")}</span>
            </InfoCard>
            <a className="btn btn-primary" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" style={{ alignSelf: "flex-start" }}>
              <WhatsApp />
              <span>{t("ct_wa_btn")}</span>
            </a>
          </div>
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
