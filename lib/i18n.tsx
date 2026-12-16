"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode, type ElementType } from "react";
import { dict, type DictKey } from "./dict";
import type { L } from "./content";

export type Lang = "en" | "hi";

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  /** String from the UI dictionary */
  t: (k: DictKey) => string;
  /** String from a content object { en, hi } */
  tl: (o: L) => string;
};

const LangContext = createContext<Ctx | null>(null);
const STORAGE_KEY = "sf-lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "hi" || saved === "en") setLangState(saved);
    } catch {
      /* storage unavailable: stay on English */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      t: (k) => dict[k][lang],
      tl: (o) => o[lang] ?? o.en,
    }),
    [lang, setLang]
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}

/** Renders a dictionary string that contains trusted inline markup such as <em>. */
export function Html({ k, as, className, id }: { k: DictKey; as?: ElementType; className?: string; id?: string }) {
  const { t } = useLang();
  const Tag = (as ?? "span") as ElementType;
  return <Tag id={id} className={className} dangerouslySetInnerHTML={{ __html: t(k) }} />;
}
