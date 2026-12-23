"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";

export type ToastKind = "default" | "success" | "warn";

interface ToastItem {
  id: number;
  message: string;
  kind: ToastKind;
}

const TOAST_EVENT = "lexicon-toast";

export function showToast(message: string, kind: ToastKind = "default") {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(TOAST_EVENT, {
      detail: { message, kind },
    })
  );
}

export function StudioToast() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    let nextId = 1;
    const onToast = (e: Event) => {
      const detail = (e as CustomEvent<{ message?: string; kind?: ToastKind }>)
        .detail;
      if (!detail?.message) return;
      const id = nextId++;
      const item: ToastItem = {
        id,
        message: detail.message,
        kind: detail.kind ?? "default",
      };
      setToasts((prev) => [...prev.slice(-2), item]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 2600);
    };

    window.addEventListener(TOAST_EVENT, onToast);
    return () => window.removeEventListener(TOAST_EVENT, onToast);
  }, []);

  const dismiss = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="print-hidden pointer-events-none fixed inset-x-0 bottom-20 z-[140] flex flex-col items-center gap-2 px-4 md:bottom-6"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((t) => {
          const Icon =
            t.kind === "success"
              ? CheckCircle2
              : t.kind === "warn"
                ? AlertCircle
                : Info;
          const iconColor =
            t.kind === "success"
              ? "text-emerald-600 dark:text-emerald-400"
              : t.kind === "warn"
                ? "text-amber-700 dark:text-amber-300"
                : "text-ink";

          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="studio-dock pointer-events-auto flex max-w-md items-center gap-2.5 rounded-full px-4 py-2.5 text-xs font-medium text-ink"
            >
              <Icon className={`h-4 w-4 shrink-0 ${iconColor}`} />
              <span className="truncate">{t.message}</span>
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                aria-label="Dismiss notification"
                className="ml-1 rounded-full p-0.5 text-ink-muted transition hover:bg-tint-hover hover:text-ink"
              >
                <X className="h-3 w-3" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
