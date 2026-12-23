"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { USER_STATE_HYDRATED_EVENT, queueUserStatePatch } from "@/lib/user-sync";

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
    const syncFromStorage = () => {
      try {
        const stored = localStorage.getItem("grammar-lang") as LangMode | null;
        if (stored === "en" || stored === "both" || stored === "bn") {
          setLangState(stored);
        }
      } catch {
        // ignore storage errors
      }
    };
    const id = window.setTimeout(syncFromStorage, 0);
    window.addEventListener(USER_STATE_HYDRATED_EVENT, syncFromStorage);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener(USER_STATE_HYDRATED_EVENT, syncFromStorage);
    };
  }, []);

  const setLang = (mode: LangMode) => {
    setLangState(mode);
    try {
      localStorage.setItem("grammar-lang", mode);
    } catch {
      // ignore storage errors
    }
    queueUserStatePatch({ lang: mode });
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
