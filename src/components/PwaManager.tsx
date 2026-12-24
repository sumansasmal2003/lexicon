"use client";

import { useEffect } from "react";
import {
  flushPendingUserSync,
  syncFullLocalStateToCloud,
} from "@/lib/user-sync";
import { showToast } from "./StudioToast";

export function PwaManager() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    if ("serviceWorker" in navigator) {
      if (process.env.NODE_ENV !== "production") {
        // Never cache Next.js dev chunks — unregister any previous dev SW & purge caches
        navigator.serviceWorker
          .getRegistrations()
          .then((regs) => Promise.all(regs.map((r) => r.unregister())))
          .catch(() => {});
        if ("caches" in window) {
          caches
            .keys()
            .then((keys) =>
              Promise.all(
                keys
                  .filter((k) => k.startsWith("lexicon-offline-"))
                  .map((k) => caches.delete(k))
              )
            )
            .catch(() => {});
        }
      } else {
        const register = () => {
          navigator.serviceWorker
            .register("/sw.js", { scope: "/" })
            .catch(() => {});
        };
        if (document.readyState === "complete") {
          register();
        } else {
          window.addEventListener("load", register, { once: true });
        }
      }
    }

    const onOffline = () => {
      showToast(
        "Offline mode — visited chapters remain readable locally",
        "warn"
      );
    };

    const onOnline = () => {
      showToast("Back online — syncing study progress...", "success");
      void flushPendingUserSync(false).then(() =>
        syncFullLocalStateToCloud("merge")
      );
    };

    window.addEventListener("offline", onOffline);
    window.addEventListener("online", onOnline);
    return () => {
      window.removeEventListener("offline", onOffline);
      window.removeEventListener("online", onOnline);
    };
  }, []);

  return null;
}
