"use client";

import type React from "react";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme, type ThemeTransitionOrigin } from "./ThemeProvider";
import { showToast } from "./StudioToast";

function getClickOrigin(
  e: React.MouseEvent<HTMLButtonElement>
): ThemeTransitionOrigin {
  const rect = e.currentTarget.getBoundingClientRect();
  if (rect.width > 0 && rect.height > 0) {
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  }
  return { x: e.clientX, y: e.clientY };
}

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
              data-theme-toggle={active ? "true" : undefined}
              onClick={(e) => {
                if (activeTheme === key) return;
                setTheme(key, getClickOrigin(e));
              }}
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
      data-theme-toggle="true"
      onClick={(e) => {
        const next = isDark ? "light" : "dark";
        toggleTheme(getClickOrigin(e));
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
      <Sun
        aria-hidden="true"
        className={`h-3.5 w-3.5 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isDark
            ? "rotate-0 scale-100 opacity-100"
            : "rotate-90 scale-50 opacity-0"
        }`}
      />
      <Moon
        aria-hidden="true"
        className={`absolute h-3.5 w-3.5 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isDark
            ? "-rotate-90 scale-50 opacity-0"
            : "rotate-0 scale-100 opacity-100"
        }`}
      />
    </button>
  );
}
