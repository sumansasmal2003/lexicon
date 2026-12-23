"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { showToast } from "./StudioToast";

export function ThemeToggle({
  variant = "icon",
}: {
  variant?: "icon" | "segmented";
}) {
  const { theme, mounted, setTheme, toggleTheme } = useTheme();

  if (variant === "segmented") {
    const activeTheme = mounted ? theme : "dark";
    return (
      <div
        role="group"
        aria-label="Theme mode"
        className="grid grid-cols-2 gap-1 rounded-xl border border-line bg-surface-inset p-1"
      >
        {(
          [
            { key: "dark" as const, label: "Dark", Icon: Moon },
            { key: "light" as const, label: "Light", Icon: Sun },
          ] as const
        ).map(({ key, label, Icon }) => {
          const active = activeTheme === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setTheme(key)}
              aria-pressed={active}
              className={`relative flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-colors ${
                active ? "text-accent-fg" : "text-ink-muted hover:text-ink"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="drawer-theme-pill"
                  transition={{ type: "spring", stiffness: 460, damping: 36 }}
                  className="studio-btn-primary absolute inset-0 rounded-lg"
                />
              )}
              <Icon className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">{label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  const isDark = !mounted || theme === "dark";

  return (
    <button
      type="button"
      onClick={() => {
        const next = isDark ? "light" : "dark";
        toggleTheme();
        showToast(
          next === "light"
            ? "Switched to Light Studio"
            : "Switched to Obsidian Dark"
        );
      }}
      aria-label={
        isDark ? "Switch to light theme (T)" : "Switch to dark theme (T)"
      }
      title={isDark ? "Switch to Light Mode (T)" : "Switch to Dark Mode (T)"}
      className="relative inline-flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-line bg-surface text-ink-muted transition hover:border-line-strong hover:bg-surface-hover hover:text-ink sm:h-9 sm:w-9 sm:bg-bg/75 sm:hover:bg-surface"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun"
            initial={{ opacity: 0, rotate: -65, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 65, scale: 0.7 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center"
          >
            <Sun className="h-3.5 w-3.5" />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ opacity: 0, rotate: 65, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: -65, scale: 0.7 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center"
          >
            <Moon className="h-3.5 w-3.5" />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
