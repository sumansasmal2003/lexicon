"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type LangMode = "en" | "both" | "bn";

interface LanguageContextValue {
  lang: LangMode;
  setLang: (mode: LangMode) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "both",
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<LangMode>("both");

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const stored = localStorage.getItem("grammar-lang") as LangMode | null;
        if (stored === "en" || stored === "both" || stored === "bn") {
          setLangState(stored);
        }
      } catch {
        // ignore storage errors
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const setLang = (mode: LangMode) => {
    setLangState(mode);
    localStorage.setItem("grammar-lang", mode);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
