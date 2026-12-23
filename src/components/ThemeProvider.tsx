"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import { USER_STATE_HYDRATED_EVENT, queueUserStatePatch } from "@/lib/user-sync";

export type Theme = "dark" | "light";

export interface ThemeTransitionOrigin {
  x: number;
  y: number;
}

interface ThemeContextValue {
  theme: Theme;
  mounted: boolean;
  setTheme: (next: Theme, origin?: ThemeTransitionOrigin) => void;
  toggleTheme: (origin?: ThemeTransitionOrigin) => void;
}

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
  skipTransition?: () => void;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => ViewTransitionLike;
};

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

function resolveOrigin(origin?: ThemeTransitionOrigin): ThemeTransitionOrigin {
  if (
    origin &&
    Number.isFinite(origin.x) &&
    Number.isFinite(origin.y)
  ) {
    return origin;
  }

  // Radiate from the visible theme toggle button when triggered via keyboard "T" or events
  const candidates = document.querySelectorAll<HTMLElement>(
    '[data-theme-toggle="true"]'
  );
  for (const el of candidates) {
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
    }
  }

  return {
    x: window.innerWidth - 48,
    y: 36,
  };
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);
  const themeRef = useRef<Theme>("dark");
  const activeTransitionRef = useRef<ViewTransitionLike | null>(null);
  const softTimerRef = useRef<number | null>(null);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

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
        themeRef.current = initial;
        setThemeState(initial);
        applyDomTheme(initial);
      } catch {
        applyDomTheme("dark");
      } finally {
        setMounted(true);
      }
    }, 0);

    return () => {
      window.clearTimeout(id);
      if (softTimerRef.current !== null) {
        window.clearTimeout(softTimerRef.current);
      }
      try {
        activeTransitionRef.current?.skipTransition?.();
      } catch {
        // ignore
      }
    };
  }, []);

  const commitTheme = useCallback(
    (next: Theme, origin?: ThemeTransitionOrigin) => {
      if (next === themeRef.current && mounted) return;

      themeRef.current = next;
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // ignore storage quota errors
      }
      queueUserStatePatch({ theme: next });

      const root = document.documentElement;
      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

      // Instant switch for reduced-motion accessibility
      if (prefersReducedMotion || typeof document === "undefined") {
        setThemeState(next);
        applyDomTheme(next);
        return;
      }

      const doc = document as DocumentWithViewTransition;

      // Primary: GPU-accelerated View Transitions circular curtain reveal
      if (typeof doc.startViewTransition === "function") {
        try {
          activeTransitionRef.current?.skipTransition?.();
        } catch {
          // ignore
        }

        const { x, y } = resolveOrigin(origin);
        const endRadius = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y)
        );

        root.classList.remove("theme-soft-transition");
        root.classList.add("theme-transitioning");

        try {
          const transition = doc.startViewTransition(() => {
            flushSync(() => {
              setThemeState(next);
            });
            applyDomTheme(next);
          });

          activeTransitionRef.current = transition;

          transition.ready
            .then(() => {
              root.animate(
                {
                  clipPath: [
                    `circle(0px at ${x}px ${y}px)`,
                    `circle(${endRadius}px at ${x}px ${y}px)`,
                  ],
                },
                {
                  duration: 520,
                  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                  fill: "forwards",
                  pseudoElement: "::view-transition-new(root)",
                }
              );
            })
            .catch(() => {
              // Transition was aborted or skipped cleanly
            });

          transition.finished
            .catch(() => {
              // ignore
            })
            .finally(() => {
              if (activeTransitionRef.current === transition) {
                activeTransitionRef.current = null;
                root.classList.remove("theme-transitioning");
              }
            });
          return;
        } catch {
          root.classList.remove("theme-transitioning");
          activeTransitionRef.current = null;
          // Fall through to smooth CSS cross-fade
        }
      }

      // Fallback: smooth color/border/shadow cross-fade across all surfaces
      if (softTimerRef.current !== null) {
        window.clearTimeout(softTimerRef.current);
      }
      root.classList.add("theme-soft-transition");
      setThemeState(next);
      applyDomTheme(next);
      softTimerRef.current = window.setTimeout(() => {
        root.classList.remove("theme-soft-transition");
        softTimerRef.current = null;
      }, 420);
    },
    [mounted]
  );

  const setTheme = useCallback(
    (next: Theme, origin?: ThemeTransitionOrigin) => {
      commitTheme(next, origin);
    },
    [commitTheme]
  );

  const toggleTheme = useCallback(
    (origin?: ThemeTransitionOrigin) => {
      const next: Theme = themeRef.current === "dark" ? "light" : "dark";
      commitTheme(next, origin);
    },
    [commitTheme]
  );

  // Cross-tab sync + custom event + keyboard shortcut "T"
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (
        e.key === THEME_STORAGE_KEY &&
        (e.newValue === "light" || e.newValue === "dark")
      ) {
        themeRef.current = e.newValue;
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
          themeRef.current = stored;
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
