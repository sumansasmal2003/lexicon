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

    // Register Offline PWA Service Worker
    if ("serviceWorker" in navigator) {
      const register = () => {
        navigator.serviceWorker
          .register("/sw.js", { scope: "/" })
          .catch(() => {
            // Silently skip on insecure origins or restricted browsers
          });
      };
      if (document.readyState === "complete") {
        register();
      } else {
        window.addEventListener("load", register, { once: true });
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
