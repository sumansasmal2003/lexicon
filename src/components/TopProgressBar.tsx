"use client";

import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";

function TopProgressBarInner() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<number | null>(null);
  const prevPathRef = useRef<string>(pathname);

  useEffect(() => {
    const clearTimers = () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };

    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      clearTimers();
      timerRef.current = window.setTimeout(() => {
        setProgress(100);
        timerRef.current = window.setTimeout(() => {
          setVisible(false);
          setProgress(0);
        }, 220);
      }, 0);
    }

    return clearTimers;
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) {
        return;
      }
      const anchor = (e.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;
      if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      const href = anchor.getAttribute("href");
      if (!href || !href.startsWith("/") || href.startsWith("//")) return;
      const nextPath = href.split(/[?#]/)[0];
      if (nextPath === window.location.pathname) return;

      setVisible(true);
      setProgress(32);
      window.setTimeout(() => setProgress((p) => (p > 0 && p < 82 ? 78 : p)), 180);
      window.setTimeout(() => {
        setVisible(false);
        setProgress(0);
      }, 4500);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!visible && progress === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="print-hidden pointer-events-none fixed inset-x-0 top-0 z-[180] h-[2px] bg-transparent"
    >
      <div
        style={{ width: `${progress}%` }}
        className="h-full bg-ink transition-[width,opacity] duration-200 ease-out"
      />
    </div>
  );
}

export function TopProgressBar() {
  return (
    <Suspense fallback={null}>
      <TopProgressBarInner />
    </Suspense>
  );
}
