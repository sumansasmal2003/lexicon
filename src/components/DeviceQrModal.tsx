"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Copy,
  Link2,
  Loader2,
  Lock,
  QrCode,
  ShieldCheck,
  Unlock,
  X,
} from "lucide-react";
import { buildQrSvgPath, encodeQrMatrix } from "@/lib/qr-svg";
import { useUserSync } from "./UserSyncProvider";
import { showToast } from "./StudioToast";

export function DeviceQrModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { deviceId, hasSyncPin, setSyncPin } = useUserSync();
  const [origin, setOrigin] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);
  const [pinMode, setPinMode] = useState<"idle" | "set" | "remove">("idle");
  const [newPinInput, setNewPinInput] = useState("");
  const [currentPinInput, setCurrentPinInput] = useState("");
  const [savingPin, setSavingPin] = useState(false);

  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => {
      setOrigin(window.location.origin);
      setPinMode("idle");
      setNewPinInput("");
      setCurrentPinInput("");
    }, 0);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const linkUrl = useMemo(() => {
    if (!deviceId) return "";
    const base = origin || "https://lexicon.local";
    return `${base}/?linkDevice=${encodeURIComponent(deviceId)}`;
  }, [deviceId, origin]);

  const qrSvg = useMemo(() => {
    if (!linkUrl) return null;
    try {
      const mat = encodeQrMatrix(linkUrl);
      return buildQrSvgPath(mat, 4);
    } catch {
      return null;
    }
  }, [linkUrl]);

  if (!open || typeof document === "undefined") return null;

  const handleCopyLink = async () => {
    if (!linkUrl) return;
    try {
      await navigator.clipboard.writeText(linkUrl);
      setCopiedLink(true);
      showToast("Direct sync link copied", "success");
      window.setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      showToast("Could not copy link", "warn");
    }
  };

  const handleSavePin = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingPin(true);
    const targetPin = pinMode === "remove" ? null : newPinInput.trim();
    const res = await setSyncPin(
      targetPin,
      hasSyncPin ? currentPinInput.trim() || undefined : undefined
    );
    setSavingPin(false);
    if (res.ok) {
      showToast(
        res.hasSyncPin
          ? "Sync PIN enabled — linking now requires this PIN"
          : "Sync PIN removed",
        "success"
      );
      setPinMode("idle");
      setNewPinInput("");
      setCurrentPinInput("");
    } else {
      showToast(res.error || "Could not update PIN", "warn");
    }
  };

  return createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        role="dialog"
        aria-modal="true"
        aria-label="Scan QR code to link another device"
        onClick={onClose}
        className="print-hidden fixed inset-0 z-[140] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      >
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.97 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="studio-popover w-full max-w-sm rounded-3xl p-5 sm:p-6"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-line pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-line bg-surface-inset text-ink">
                <QrCode className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-ink">
                  Link Device via QR
                </h2>
                <p className="text-[11px] text-ink-muted">
                  Scan on your phone or laptop camera
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close QR modal"
              className="rounded-lg p-1.5 text-ink-muted hover:bg-tint-hover hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Crisp Monochrome QR Code (always dark-on-white quiet zone for instant camera scan) */}
          <div className="mt-5 flex flex-col items-center">
            {qrSvg ? (
              <div className="rounded-2xl border border-line-strong bg-white p-3.5 shadow-sm">
                <svg
                  viewBox={qrSvg.viewBox}
                  className="h-48 w-48 text-[#070707]"
                  shapeRendering="crispEdges"
                  role="img"
                  aria-label="QR code to link this Lexicon device"
                >
                  <rect width="100%" height="100%" fill="#ffffff" />
                  <path d={qrSvg.pathData} fill="#070707" />
                </svg>
              </div>
            ) : (
              <div className="flex h-52 w-52 items-center justify-center rounded-2xl border border-line bg-surface-inset text-xs text-ink-muted">
                Generating QR...
              </div>
            )}

            <p className="mt-3 font-mono text-xs font-bold text-ink">
              {deviceId || "..."}
            </p>

            <button
              type="button"
              onClick={() => void handleCopyLink()}
              disabled={!linkUrl}
              className="studio-btn-secondary mt-2.5 inline-flex h-8 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition disabled:opacity-45"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" />
                  <span>Copy Direct Sync Link</span>
                  <Copy className="h-3 w-3 opacity-60" />
                </>
              )}
            </button>
          </div>

          {/* Optional Recovery / Security Sync PIN */}
          <div className="mt-5 rounded-2xl border border-line bg-surface-inset p-3.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 font-semibold text-ink">
                {hasSyncPin ? (
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Lock className="h-3.5 w-3.5 text-ink-muted" />
                )}
                <span>Sync PIN Protection</span>
              </div>
              <span
                className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                  hasSyncPin
                    ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                    : "border border-line bg-surface text-ink-muted"
                }`}
              >
                {hasSyncPin ? "PIN Active" : "Optional"}
              </span>
            </div>

            <p className="mt-1 text-[11px] leading-relaxed text-ink-muted">
              {hasSyncPin
                ? "New devices linking your QR or ID must enter your 4–6 digit PIN."
                : "Set a 4–6 digit PIN so nobody with a screenshot of your ID can overwrite your study data."}
            </p>

            {pinMode === "idle" ? (
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPinMode("set")}
                  className="studio-btn-secondary inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-[11px] font-semibold"
                >
                  <Lock className="h-3 w-3" />
                  <span>{hasSyncPin ? "Change PIN" : "Set Sync PIN"}</span>
                </button>
                {hasSyncPin && (
                  <button
                    type="button"
                    onClick={() => setPinMode("remove")}
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-line bg-surface px-2.5 text-[11px] font-medium text-ink-muted hover:border-rose-500/40 hover:text-rose-600 dark:hover:text-rose-400"
                  >
                    <Unlock className="h-3 w-3" />
                    <span>Remove PIN</span>
                  </button>
                )}
              </div>
            ) : (
              <form
                onSubmit={(e) => void handleSavePin(e)}
                className="mt-3 space-y-2 border-t border-line pt-2.5"
              >
                {hasSyncPin && (
                  <input
                    type="password"
                    inputMode="numeric"
                    maxLength={6}
                    value={currentPinInput}
                    onChange={(e) =>
                      setCurrentPinInput(e.target.value.replace(/\D/g, ""))
                    }
                    placeholder="Current PIN (optional if saved)"
                    className="w-full rounded-lg border border-line bg-surface px-2.5 py-1.5 font-mono text-xs text-ink outline-none focus:border-line-strong"
                  />
                )}
                {pinMode === "set" && (
                  <input
                    type="password"
                    inputMode="numeric"
                    maxLength={6}
                    value={newPinInput}
                    onChange={(e) =>
                      setNewPinInput(e.target.value.replace(/\D/g, ""))
                    }
                    placeholder="New 4–6 digit PIN"
                    autoFocus
                    className="w-full rounded-lg border border-line bg-surface px-2.5 py-1.5 font-mono text-xs text-ink outline-none focus:border-line-strong"
                  />
                )}
                <div className="flex items-center justify-end gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPinMode("idle")}
                    className="px-2 py-1 text-[11px] text-ink-muted hover:text-ink"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={
                      savingPin ||
                      (pinMode === "set" && newPinInput.length < 4)
                    }
                    className="studio-btn-primary inline-flex h-7 items-center gap-1 rounded-lg px-3 text-[11px] font-semibold disabled:opacity-45"
                  >
                    {savingPin && <Loader2 className="h-3 w-3 animate-spin" />}
                    <span>
                      {pinMode === "remove" ? "Remove PIN" : "Save PIN"}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}
