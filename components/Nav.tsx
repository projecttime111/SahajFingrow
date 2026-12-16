"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import { S } from "@/lib/strings";
import { Mark, Wordmark } from "./Logo";

export function Nav({ base = "" }: { base?: "" | "/" }) {
  const { t, tl, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const links = [
    { href: `${base}#services`, k: "nav_services" as const },
    { href: "/lens", k: "nav_lens" as const },
    { href: `${base}#sectors`, k: "nav_sectors" as const },
    { href: `${base}#scenarios`, k: "nav_scen" as const },
    { href: `${base}#contact`, k: "nav_contact" as const },
  ];

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="wrap nav-in">
        <Link href="/" className="brand" aria-label="Sahaj FinGrow home">
          <Mark />
          <Wordmark />
        </Link>
        <nav className={`links${open ? " open" : ""}`} id="navLinks" aria-label="Main">
          {links.map((l) => (
            <Link key={l.k} href={l.href} onClick={() => setOpen(false)}>
              {t(l.k)}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <div className="lang" role="group" aria-label="Language">
            <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
              EN
            </button>
            <button type="button" aria-pressed={lang === "hi"} onClick={() => setLang("hi")} lang="hi">
              हिं
            </button>
          </div>
          <Link className="btn btn-primary btn-sm" href={`${base}#contact`}>
            {t("nav_cta")}
          </Link>
          <button
            className="menu-btn"
            type="button"
            aria-label={tl(S.menuOpen)}
            aria-expanded={open}
            aria-controls="navLinks"
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
