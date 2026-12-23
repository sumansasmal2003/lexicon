"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export type FontScale = "sm" | "base" | "lg";

interface ReaderLayoutContextValue {
  leftOpen: boolean;
  rightOpen: boolean;
  focusMode: boolean;
  fontScale: FontScale;
  mobileLeftOpen: boolean;
  mobileRightOpen: boolean;
  toggleLeft: () => void;
  toggleRight: () => void;
  toggleFocusMode: () => void;
  setFontScale: (scale: FontScale) => void;
  setMobileLeftOpen: (open: boolean) => void;
  setMobileRightOpen: (open: boolean) => void;
}

const ReaderLayoutContext = createContext<ReaderLayoutContextValue | null>(null);

import { USER_STATE_HYDRATED_EVENT, queueUserStatePatch } from "@/lib/user-sync";

const STORAGE_KEY = "grammar-reader-layout-v1";

export function ReaderLayoutProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [leftOpen, setLeftOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);
  const [fontScale, setFontScaleState] = useState<FontScale>("base");
  const [mobileLeftOpen, setMobileLeftOpen] = useState(false);
  const [mobileRightOpen, setMobileRightOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const hydrateFromStorage = () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (typeof parsed.leftOpen === "boolean") setLeftOpen(parsed.leftOpen);
          if (typeof parsed.rightOpen === "boolean") setRightOpen(parsed.rightOpen);
          if (["sm", "base", "lg"].includes(parsed.fontScale)) {
            setFontScaleState(parsed.fontScale);
          }
        }
      } catch {
        // Ignore storage errors
      } finally {
        setHydrated(true);
      }
    };
    const id = window.setTimeout(hydrateFromStorage, 0);
    window.addEventListener(USER_STATE_HYDRATED_EVENT, hydrateFromStorage);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener(USER_STATE_HYDRATED_EVENT, hydrateFromStorage);
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const layout = { leftOpen, rightOpen, fontScale };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(layout));
    } catch {
      // Ignore storage errors
    }
    queueUserStatePatch({ readerLayout: layout });
  }, [leftOpen, rightOpen, fontScale, hydrated]);

  // Lock background scroll while mobile drawers are open
  useEffect(() => {
    if (!mobileLeftOpen && !mobileRightOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileLeftOpen, mobileRightOpen]);

  const toggleLeft = useCallback(() => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setMobileLeftOpen((v) => !v);
      setMobileRightOpen(false);
    } else {
      setLeftOpen((v) => !v);
    }
  }, []);

  const toggleRight = useCallback(() => {
    if (typeof window !== "undefined" && window.innerWidth < 1280) {
      setMobileRightOpen((v) => !v);
      setMobileLeftOpen(false);
    } else {
      setRightOpen((v) => !v);
    }
  }, []);

  const focusMode = !leftOpen && !rightOpen;

  const toggleFocusMode = useCallback(() => {
    if (!leftOpen && !rightOpen) {
      setLeftOpen(true);
      setRightOpen(true);
    } else {
      setLeftOpen(false);
      setRightOpen(false);
    }
  }, [leftOpen, rightOpen]);

  const setFontScale = useCallback((scale: FontScale) => {
    setFontScaleState(scale);
  }, []);

  // Keyboard shortcuts: "[" left sidebar, "]" right sidebar, "f" focus mode, "Esc" close drawers
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || target?.isContentEditable) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === "[") {
        e.preventDefault();
        toggleLeft();
      } else if (e.key === "]") {
        e.preventDefault();
        toggleRight();
      } else if (e.key.toLowerCase() === "f") {
        e.preventDefault();
        toggleFocusMode();
      } else if (e.key === "Escape") {
        setMobileLeftOpen(false);
        setMobileRightOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggleLeft, toggleRight, toggleFocusMode]);

  return (
    <ReaderLayoutContext.Provider
      value={{
        leftOpen,
        rightOpen,
        focusMode,
        fontScale,
        mobileLeftOpen,
        mobileRightOpen,
        toggleLeft,
        toggleRight,
        toggleFocusMode,
        setFontScale,
        setMobileLeftOpen,
        setMobileRightOpen,
      }}
    >
      {children}
    </ReaderLayoutContext.Provider>
  );
}

export function useReaderLayout(): ReaderLayoutContextValue {
  const ctx = useContext(ReaderLayoutContext);
  const [fallbackLeft, setFallbackLeft] = useState(true);
  const [fallbackRight, setFallbackRight] = useState(true);
  const [fallbackFont, setFallbackFont] = useState<FontScale>("base");

  if (ctx) return ctx;

  return {
    leftOpen: fallbackLeft,
    rightOpen: fallbackRight,
    focusMode: !fallbackLeft && !fallbackRight,
    fontScale: fallbackFont,
    mobileLeftOpen: false,
    mobileRightOpen: false,
    toggleLeft: () => setFallbackLeft((v) => !v),
    toggleRight: () => setFallbackRight((v) => !v),
    toggleFocusMode: () => {
      const next = fallbackLeft || fallbackRight ? false : true;
      setFallbackLeft(next);
      setFallbackRight(next);
    },
    setFontScale: setFallbackFont,
    setMobileLeftOpen: () => {},
    setMobileRightOpen: () => {},
  };
}

const NORMALIZE_INNER_SIDEBAR =
  "[&>aside]:!block [&>aside]:!static [&>aside]:!top-0 [&>aside]:!h-auto [&>aside]:!max-h-none [&>aside]:!w-full [&>aside]:!border-0 [&>aside]:!p-0";

export function LessonWorkspaceShell({
  leftSidebar,
  rightSidebar,
  children,
}: {
  leftSidebar: React.ReactNode;
  rightSidebar?: React.ReactNode;
  children: React.ReactNode;
}) {
  const {
    leftOpen,
    rightOpen,
    mobileLeftOpen,
    mobileRightOpen,
    setMobileLeftOpen,
    setMobileRightOpen,
  } = useReaderLayout();

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4.75rem)] w-full max-w-7xl">
      {/* Desktop Left Sidebar */}
      <aside
        aria-label="Curriculum Navigation"
        className={`hidden shrink-0 border-r border-line transition-[width,opacity] duration-300 ease-out lg:block ${
          leftOpen
            ? "w-72 opacity-100"
            : "pointer-events-none w-0 overflow-hidden border-r-0 opacity-0"
        }`}
      >
        <div
          className={`sticky top-[4.75rem] h-[calc(100vh-4.75rem)] w-72 overflow-y-auto ${NORMALIZE_INNER_SIDEBAR}`}
        >
          {leftSidebar}
        </div>
      </aside>

      {/* Mobile Left Drawer (Animated) */}
      <AnimatePresence>
        {mobileLeftOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex bg-black/75 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileLeftOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Curriculum Navigation"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              className="flex h-full w-80 max-w-[88vw] flex-col border-r border-line-strong bg-surface-elevated shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-line px-4 py-3.5">
                <span className="text-xs font-bold tracking-wider uppercase text-ink">
                  Curriculum
                </span>
                <button
                  type="button"
                  onClick={() => setMobileLeftOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted transition hover:text-ink"
                  aria-label="Close left sidebar"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div
                className={`flex-1 overflow-y-auto p-2 ${NORMALIZE_INNER_SIDEBAR}`}
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest("a")) {
                    setMobileLeftOpen(false);
                  }
                }}
              >
                {leftSidebar}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Lesson Content */}
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8 lg:px-10">
        {children}
      </main>

      {/* Desktop Right Sidebar */}
      {rightSidebar && (
        <aside
          aria-label="On This Page"
          className={`hidden shrink-0 border-l border-line transition-[width,opacity] duration-300 ease-out xl:block ${
            rightOpen
              ? "w-64 opacity-100"
              : "pointer-events-none w-0 overflow-hidden border-l-0 opacity-0"
          }`}
        >
          <div
            className={`sticky top-[4.75rem] h-[calc(100vh-4.75rem)] w-64 overflow-y-auto p-4 ${NORMALIZE_INNER_SIDEBAR}`}
          >
            {rightSidebar}
          </div>
        </aside>
      )}

      {/* Mobile / Tablet Right Drawer (Animated) */}
      <AnimatePresence>
        {rightSidebar && mobileRightOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm xl:hidden"
            onClick={() => setMobileRightOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="On This Page Outline"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              className="flex h-full w-72 max-w-[85vw] flex-col border-l border-line-strong bg-surface-elevated shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-line px-4 py-3.5">
                <span className="text-xs font-bold tracking-wider uppercase text-ink">
                  On This Page
                </span>
                <button
                  type="button"
                  onClick={() => setMobileRightOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted transition hover:text-ink"
                  aria-label="Close right sidebar"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div
                className={`flex-1 overflow-y-auto p-4 ${NORMALIZE_INNER_SIDEBAR}`}
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest("a")) {
                    setMobileRightOpen(false);
                  }
                }}
              >
                {rightSidebar}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
