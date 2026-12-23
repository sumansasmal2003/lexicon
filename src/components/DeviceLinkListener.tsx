"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Link2, Loader2, Lock, X } from "lucide-react";
import { isValidClientDeviceId } from "@/lib/device-id";
import { useUserSync } from "./UserSyncProvider";
import { showToast } from "./StudioToast";

function stripLinkParamFromUrl() {
  if (typeof window === "undefined") return;
  try {
    const url = new URL(window.location.href);
    url.searchParams.delete("linkDevice");
    window.history.replaceState({}, "", url.pathname + url.search + url.hash);
  } catch {
    // ignore
  }
}

function DeviceLinkListenerInner() {
  const searchParams = useSearchParams();
  const { deviceId: currentDeviceId, linkDevice } = useUserSync();

  const rawTarget = (searchParams.get("linkDevice") ?? "").trim();
  const validTarget = isValidClientDeviceId(rawTarget) ? rawTarget : "";

  const [dismissedId, setDismissedId] = useState<string | null>(null);
  const [pinInput, setPinInput] = useState("");
  const [pinRequired, setPinRequired] = useState(false);
  const [linking, setLinking] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const shouldShow =
    Boolean(validTarget) &&
    validTarget !== currentDeviceId &&
    dismissedId !== validTarget;

  if (!shouldShow) return null;

  const handleClose = () => {
    setDismissedId(validTarget);
    stripLinkParamFromUrl();
  };

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (linking) return;
    setLinking(true);
    setErrorMsg(null);
    const res = await linkDevice(validTarget, pinInput.trim() || undefined);
    setLinking(false);

    if (res.ok) {
      setDismissedId(validTarget);
      stripLinkParamFromUrl();
      showToast("Devices linked & study progress synced!", "success");
    } else if (res.pinRequired) {
      setPinRequired(true);
      setErrorMsg(res.error || "Enter the 4–6 digit Sync PIN for this device.");
    } else {
      setErrorMsg(res.error || "Could not link to that Device ID.");
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Confirm device link"
      className="print-hidden fixed inset-0 z-[145] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
    >
      <form
        onSubmit={(e) => void handleConfirm(e)}
        className="studio-popover w-full max-w-sm rounded-3xl p-6 text-xs"
      >
        <div className="flex items-start justify-between gap-2 border-b border-line pb-3">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-line bg-surface-inset text-ink">
              <Link2 className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-ink">Link to Device?</h2>
              <p className="text-[11px] text-ink-muted">
                Sync progress from scanned QR code
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Cancel link"
            className="rounded-lg p-1 text-ink-muted hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 leading-relaxed text-ink-body">
          Switch this browser to use synced study progress from:
        </p>
        <p className="mt-2 rounded-xl border border-line bg-surface-inset px-3 py-2 font-mono text-xs font-bold text-ink">
          {validTarget}
        </p>

        {pinRequired && (
          <div className="mt-3 space-y-1.5">
            <label className="flex items-center gap-1.5 font-semibold text-ink">
              <Lock className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
              <span>Sync PIN Required</span>
            </label>
            <input
              type="password"
              inputMode="numeric"
              maxLength={6}
              autoFocus
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ""))}
              placeholder="Enter 4–6 digit PIN"
              className="w-full rounded-xl border border-line bg-surface-inset px-3 py-2 font-mono text-xs text-ink outline-none focus:border-line-strong"
            />
          </div>
        )}

        {errorMsg && (
          <p className="mt-2.5 rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-2 text-[11px] font-medium text-rose-700 dark:text-rose-300">
            {errorMsg}
          </p>
        )}

        <div className="mt-5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={handleClose}
            className="studio-btn-secondary h-9 rounded-xl px-4 text-xs font-semibold"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={linking || (pinRequired && pinInput.length < 4)}
            className="studio-btn-primary inline-flex h-9 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold disabled:opacity-45"
          >
            {linking && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            <span>{pinRequired ? "Unlock & Link" : "Confirm Link"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export function DeviceLinkListener() {
  return (
    <Suspense fallback={null}>
      <DeviceLinkListenerInner />
    </Suspense>
  );
}
