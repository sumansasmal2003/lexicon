"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type Theme = "dark" | "light";

interface ThemeContextValue {
  theme: Theme;
  mounted: boolean;
  setTheme: (next: Theme) => void;
  toggleTheme: () => void;
}

import { USER_STATE_HYDRATED_EVENT, queueUserStatePatch } from "@/lib/user-sync";

export const THEME_STORAGE_KEY = "lexicon-theme-v3";

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  mounted: false,
  setTheme: () => {},
  toggleTheme: () => {},
});

function applyDomTheme(next: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", next === "dark");
  root.classList.toggle("light", next === "light");
  root.style.colorScheme = next;

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", next === "dark" ? "#070707" : "#fafafa");
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const stored = localStorage.getItem(THEME_STORAGE_KEY);
        const initial: Theme =
          stored === "light" || stored === "dark"
            ? stored
            : document.documentElement.classList.contains("light")
              ? "light"
              : "dark";
        setThemeState(initial);
        applyDomTheme(initial);
      } catch {
        applyDomTheme("dark");
      } finally {
        setMounted(true);
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // ignore storage quota errors
    }
    applyDomTheme(next);
    queueUserStatePatch({ theme: next });
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // ignore storage quota errors
      }
      applyDomTheme(next);
      queueUserStatePatch({ theme: next });
      return next;
    });
  }, []);

  // Cross-tab sync + custom event + keyboard shortcut "T"
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (
        e.key === THEME_STORAGE_KEY &&
        (e.newValue === "light" || e.newValue === "dark")
      ) {
        setThemeState(e.newValue);
        applyDomTheme(e.newValue);
      }
    };

    const onCustomToggle = () => toggleTheme();

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || target?.isContentEditable) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      if (e.key.toLowerCase() === "t") {
        e.preventDefault();
        toggleTheme();
      }
    };

    const onHydrated = () => {
      try {
        const stored = localStorage.getItem(THEME_STORAGE_KEY);
        if (stored === "light" || stored === "dark") {
          setThemeState(stored);
          applyDomTheme(stored);
        }
      } catch {
        // ignore
      }
    };
    window.addEventListener(USER_STATE_HYDRATED_EVENT, onHydrated);
    window.addEventListener("storage", onStorage);
    window.addEventListener("lexicon-toggle-theme", onCustomToggle);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener(USER_STATE_HYDRATED_EVENT, onHydrated);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("lexicon-toggle-theme", onCustomToggle);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [toggleTheme]);

  return (
    <ThemeContext.Provider value={{ theme, mounted, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
