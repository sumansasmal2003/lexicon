"use client";

import Link from "next/link";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Database,
  Eye,
  EyeOff,
  ImagePlus,
  Layers,
  Loader2,
  Lock,
  PenTool,
  Plus,
  RefreshCw,
  Save,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type { SerializedClassOverview } from "@/lib/textbook-types";
import type {
  AdminChapterActivitiesPayload,
  AdminChapterListItem,
  AdminDraftActivity,
} from "@/lib/admin-activity-types";
import { ActivityEditorCard } from "./ActivityEditorCard";

interface QueuedScreenshot {
  id: string;
  name: string;
  previewUrl: string;
  mimeType: string;
  base64: string;
  sizeKb: number;
  status: "queued" | "scanning" | "done" | "error";
  extractedCount?: number;
  error?: string;
}

type StudioTab = "upload" | "manage";

const ADMIN_SECRET_SESSION_KEY = "lexicon-admin-secret";

/**
 * Compresses large screenshots gently client-side (max 1600px width, JPEG 0.86)
 * so bulk uploading 5-10 textbook photos stays crisp for OCR and well under server body limits.
 */
async function prepareImageFile(file: File): Promise<{
  mimeType: string;
  base64: string;
  previewUrl: string;
  sizeKb: number;
}> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.readAsDataURL(file);
  });

  // Resize only if wider than 1600px or larger than 900KB
  if (file.size <= 900_000) {
    const mimeType = file.type || "image/png";
    const base64 = dataUrl.replace(/^data:[^;]+;base64,/, "");
    return {
      mimeType,
      base64,
      previewUrl: dataUrl,
      sizeKb: Math.max(1, Math.round(file.size / 1024)),
    };
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 1600;
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        const ratio = Math.min(maxDim / width, maxDim / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        const base64 = dataUrl.replace(/^data:[^;]+;base64,/, "");
        resolve({
          mimeType: file.type || "image/png",
          base64,
          previewUrl: dataUrl,
          sizeKb: Math.round(file.size / 1024),
        });
        return;
      }
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);
      const outDataUrl = canvas.toDataURL("image/jpeg", 0.86);
      const base64 = outDataUrl.replace(/^data:[^;]+;base64,/, "");
      resolve({
        mimeType: "image/jpeg",
        base64,
        previewUrl: outDataUrl,
        sizeKb: Math.max(1, Math.round((base64.length * 0.75) / 1024)),
      });
    };
    img.onerror = () => {
      const base64 = dataUrl.replace(/^data:[^;]+;base64,/, "");
      resolve({
        mimeType: file.type || "image/png",
        base64,
        previewUrl: dataUrl,
        sizeKb: Math.round(file.size / 1024),
      });
    };
    img.src = dataUrl;
  });
}

/** Custom accessible Chapter dropdown */
function AdminChapterPicker({
  chapters,
  selectedId,
  onSelect,
}: {
  chapters: AdminChapterListItem[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = chapters.find((c) => c.id === selectedId);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex min-h-[48px] w-full items-center justify-between gap-2 rounded-xl border border-line bg-bg px-3.5 py-2.5 text-left text-xs transition hover:border-line-strong"
      >
        {current ? (
          <div className="min-w-0 flex-1">
            <p className="truncate font-bold text-ink">
              {current.chapterNumber !== undefined
                ? `Lesson ${current.chapterNumber}: `
                : ""}
              {current.title}
            </p>
            <p className="mt-0.5 font-mono text-[10.5px] text-ink-muted">
              {current.units.length} units ·{" "}
              {current.units.reduce((s, u) => s + u.activityCount, 0)} saved
              activities
            </p>
          </div>
        ) : (
          <span className="text-ink-muted">Select a chapter...</span>
        )}
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-ink-muted transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute left-0 right-0 z-40 mt-1.5 max-h-72 overflow-y-auto rounded-xl border border-line bg-surface p-1.5 shadow-xl">
          {chapters.map((ch, idx) => {
            const active = ch.id === selectedId;
            const totalActs = ch.units.reduce((s, u) => s + u.activityCount, 0);
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  onSelect(ch.id);
                  setOpen(false);
                }}
                className={`flex w-full items-start justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs transition ${
                  active
                    ? "bg-accent-soft font-semibold text-accent-text"
                    : "text-ink-body hover:bg-surface-subtle hover:text-ink"
                }`}
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-ink">
                    <span className="mr-1.5 font-mono text-accent-text">
                      {String(ch.chapterNumber ?? idx + 1).padStart(2, "0")}
                    </span>
                    {ch.title}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-ink-muted">
                    {ch.units.length} units · {totalActs} saved activities
                  </p>
                </div>
                {active && (
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-text" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function ActivityAdminStudio({
  classes,
  mongoConnected,
  mongoError,
  aiConfigured,
  adminProtected,
}: {
  classes: SerializedClassOverview[];
  mongoConnected: boolean;
  mongoError?: string;
  aiConfigured: boolean;
  adminProtected: boolean;
}) {
  // Optional Admin Secret passcode state
  const [adminSecret, setAdminSecret] = useState("");
  const [secretInput, setSecretInput] = useState("");
  const [secretUnlocked, setSecretUnlocked] = useState(!adminProtected);

  useEffect(() => {
    if (!adminProtected) return;
    const id = window.setTimeout(() => {
      try {
        const saved = sessionStorage.getItem(ADMIN_SECRET_SESSION_KEY);
        if (saved) {
          setAdminSecret(saved);
          setSecretUnlocked(true);
        }
      } catch {
        // ignore
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, [adminProtected]);

  const adminHeaders = useCallback((): Record<string, string> => {
    const h: Record<string, string> = { "Content-Type": "application/json" };
    if (adminSecret) h["x-admin-secret"] = adminSecret;
    return h;
  }, [adminSecret]);

  // Selection state
  const [tab, setTab] = useState<StudioTab>("upload");
  const [selectedClass, setSelectedClass] = useState<number | null>(
    classes[0]?.classLevel ?? null
  );
  const [chapters, setChapters] = useState<AdminChapterListItem[]>([]);
  const [loadingChapters, setLoadingChapters] = useState(false);
  const [selectedChapterId, setSelectedChapterId] = useState<string>("");
  const [chapterDetail, setChapterDetail] =
    useState<AdminChapterActivitiesPayload | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  // Target Unit(s) selection (supports 1 or multiple units!)
  const [selectedUnitIndices, setSelectedUnitIndices] = useState<number[]>([0]);

  // Multi-screenshot upload queue
  const [screenshots, setScreenshots] = useState<QueuedScreenshot[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState<{
    current: number;
    total: number;
    modelUsed?: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Extracted draft activities ready for review & save
  const [draftActivities, setDraftActivities] = useState<AdminDraftActivity[]>(
    []
  );
  const [saveMode, setSaveMode] = useState<"append" | "replace">("append");
  const [saving, setSaving] = useState(false);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Manage Existing Activities & Inline Uploaded-Preview state
  const [manageUnitIdx, setManageUnitIdx] = useState(0);
  const [existingScope, setExistingScope] = useState<"selected" | "all">(
    "selected"
  );
  const [showExistingInline, setShowExistingInline] = useState(true);
  const [expandedSavedKeys, setExpandedSavedKeys] = useState<
    Record<string, boolean>
  >({});
  const [editingSavedKey, setEditingSavedKey] = useState<string | null>(null);
  const [editingSavedDraft, setEditingSavedDraft] =
    useState<AdminDraftActivity | null>(null);
  const [updatingSaved, setUpdatingSaved] = useState(false);

  // Helper to re-lock admin gate cleanly if server rejects passcode with 401
  const handleUnauthorized = useCallback(() => {
    setSecretUnlocked(false);
    setAdminSecret("");
    try {
      sessionStorage.removeItem(ADMIN_SECRET_SESSION_KEY);
    } catch {
      // ignore
    }
    setErrorMsg("Invalid admin passcode. Please try again.");
  }, []);

  // Fetch chapters when class changes (gated behind passcode when protected)
  useEffect(() => {
    if (!selectedClass || !mongoConnected || !secretUnlocked) return;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (cancelled) return;
      setLoadingChapters(true);
      setErrorMsg(null);

      fetch(`/api/admin/chapters/${selectedClass}`, {
        headers: adminHeaders(),
      })
        .then(async (r) => {
          const json = await r.json();
          if (cancelled) return;
          if (r.status === 401) {
            handleUnauthorized();
            setChapters([]);
            return;
          }
          if (!json.ok) {
            setErrorMsg(json.error || "Failed to load chapters.");
            setChapters([]);
            return;
          }
          const list: AdminChapterListItem[] = json.chapters ?? [];
          setChapters(list);
          setSelectedChapterId(list[0]?.id ?? "");
        })
        .catch((err) => {
          if (!cancelled)
            setErrorMsg(err instanceof Error ? err.message : "Network error.");
        })
        .finally(() => {
          if (!cancelled) setLoadingChapters(false);
        });
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [selectedClass, mongoConnected, secretUnlocked, adminHeaders, handleUnauthorized]);

  // Fetch full chapter units & saved activities when chapter changes
  const refreshChapterDetail = useCallback(async (chapId: string) => {
    if (!chapId || !secretUnlocked) {
      setChapterDetail(null);
      return;
    }
    setLoadingDetail(true);
    try {
      const res = await fetch(`/api/admin/chapter/${chapId}/activities`, {
        headers: adminHeaders(),
      });
      const json = await res.json();
      if (res.status === 401) {
        handleUnauthorized();
        return;
      }
      if (json.ok && json.chapter) {
        setChapterDetail(json.chapter as AdminChapterActivitiesPayload);
        setSelectedUnitIndices([0]);
        setManageUnitIdx(0);
      } else {
        setErrorMsg(json.error || "Failed to load chapter units.");
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to load units.");
    } finally {
      setLoadingDetail(false);
    }
  }, [secretUnlocked, adminHeaders, handleUnauthorized]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDraftActivities([]);
      setSaveNotice(null);
      setEditingSavedKey(null);
      setEditingSavedDraft(null);
      setExpandedSavedKeys({});
      if (selectedChapterId) {
        void refreshChapterDetail(selectedChapterId);
      } else {
        setChapterDetail(null);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [selectedChapterId, refreshChapterDetail]);

  // Handle adding multiple files (picker, dropzone, or Ctrl+V paste)
  const addImageFiles = useCallback(async (files: FileList | File[]) => {
    const validFiles = Array.from(files).filter((f) =>
      f.type.startsWith("image/")
    );
    if (validFiles.length === 0) return;

    const prepared: QueuedScreenshot[] = [];
    for (const file of validFiles) {
      try {
        const res = await prepareImageFile(file);
        prepared.push({
          id: `img-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          name: file.name || `pasted-activity-${prepared.length + 1}.png`,
          previewUrl: res.previewUrl,
          mimeType: res.mimeType,
          base64: res.base64,
          sizeKb: res.sizeKb,
          status: "queued",
        });
      } catch {
        // skip unreadable file
      }
    }

    if (prepared.length > 0) {
      setScreenshots((prev) => [...prev, ...prepared]);
      setSaveNotice(null);
      setErrorMsg(null);
    }
  }, []);

  // Support Ctrl+V pasting screenshots directly into the Admin Panel!
  useEffect(() => {
    if (tab !== "upload") return;
    const onPaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      const imageFiles: File[] = [];
      for (const item of Array.from(items)) {
        if (item.type.startsWith("image/")) {
          const f = item.getAsFile();
          if (f) imageFiles.push(f);
        }
      }
      if (imageFiles.length > 0) {
        addImageFiles(imageFiles);
      }
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [tab, addImageFiles]);

  const toggleDefaultUnit = (uIdx: number) => {
    setSelectedUnitIndices((prev) => {
      const exists = prev.includes(uIdx);
      if (exists && prev.length === 1) return prev;
      return exists
        ? prev.filter((i) => i !== uIdx)
        : [...prev, uIdx].sort((a, b) => a - b);
    });
  };

  const applyDefaultUnitsToAllDrafts = () => {
    setDraftActivities((prev) =>
      prev.map((a) => ({ ...a, targetUnitIndices: [...selectedUnitIndices] }))
    );
  };

  // Scan all queued/errored screenshots sequentially with Gemini AI OCR
  const scanScreenshots = async (onlyId?: string) => {
    if (!selectedChapterId || scanning) return;
    const targets = onlyId
      ? screenshots.filter((s) => s.id === onlyId)
      : screenshots.filter((s) => s.status === "queued" || s.status === "error");

    if (targets.length === 0) return;

    setScanning(true);
    setErrorMsg(null);
    setSaveNotice(null);
    setScanProgress({ current: 0, total: targets.length });

    let doneCounter = 0;

    for (const shot of targets) {
      setScreenshots((prev) =>
        prev.map((s) =>
          s.id === shot.id ? { ...s, status: "scanning", error: undefined } : s
        )
      );

      try {
        const res = await fetch("/api/admin/activities/scan", {
          method: "POST",
          headers: adminHeaders(),
          body: JSON.stringify({
            chapterId: selectedChapterId,
            unitIndices: selectedUnitIndices,
            images: [
              {
                name: shot.name,
                mimeType: shot.mimeType,
                base64: shot.base64,
              },
            ],
          }),
        });

        const json = await res.json();
        if (!res.ok || !json.ok) {
          throw new Error(json.error || `Scan failed (HTTP ${res.status})`);
        }

        const extracted: AdminDraftActivity[] = (json.activities ?? []).map(
          (a: AdminDraftActivity) => ({
            ...a,
            targetUnitIndices: [...selectedUnitIndices],
          })
        );

        setDraftActivities((prev) => [...prev, ...extracted]);
        setScreenshots((prev) =>
          prev.map((s) =>
            s.id === shot.id
              ? {
                  ...s,
                  status: "done",
                  extractedCount: extracted.length,
                  error: undefined,
                }
              : s
          )
        );
        doneCounter++;
        setScanProgress({
          current: doneCounter,
          total: targets.length,
          modelUsed: json.modelUsed,
        });
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Scan failed.";
        setScreenshots((prev) =>
          prev.map((s) =>
            s.id === shot.id ? { ...s, status: "error", error: msg } : s
          )
        );
        doneCounter++;
        setScanProgress({ current: doneCounter, total: targets.length });
      }
    }

    setScanning(false);
  };

  const addManualBlankActivity = () => {
    const newDraft: AdminDraftActivity = {
      draftId: `manual-${Date.now()}`,
      detectedLabel: "Manual Activity",
      type: "QA",
      instruction: "Answer the following questions:",
      columnHeaders: [],
      questions: [
        {
          id: `q-${Date.now()}`,
          text: "",
          options: [],
          correctAnswer: "",
        },
      ],
      targetUnitIndices: [...selectedUnitIndices],
    };
    setDraftActivities((prev) => [...prev, newDraft]);
  };

  // Save all reviewed draft activities to MongoDB
  const handleSaveToMongo = async () => {
    if (!selectedChapterId || draftActivities.length === 0 || saving) return;
    setSaving(true);
    setErrorMsg(null);
    setSaveNotice(null);

    try {
      const res = await fetch(
        `/api/admin/chapter/${selectedChapterId}/activities`,
        {
          method: "POST",
          headers: adminHeaders(),
          body: JSON.stringify({
            mode: saveMode,
            activities: draftActivities,
          }),
        }
      );

      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Failed to save activities.");
      }

      if (json.chapter) {
        setChapterDetail(json.chapter as AdminChapterActivitiesPayload);
        // Also update chapter list activity counts locally
        setChapters((prev) =>
          prev.map((c) =>
            c.id === selectedChapterId
              ? {
                  ...c,
                  units: (json.chapter as AdminChapterActivitiesPayload).units.map(
                    (u) => ({
                      unitIndex: u.unitIndex,
                      id: u.id,
                      title: u.title,
                      paragraphCount: u.paragraphCount,
                      activityCount: u.activityCount,
                      writingCount: u.writingCount,
                    })
                  ),
                }
              : c
          )
        );
      }

      setSaveNotice(
        `Saved ${json.insertedCount} activity block${
          json.insertedCount === 1 ? "" : "s"
        } to MongoDB!`
      );
      setDraftActivities([]);
      setScreenshots([]);
      setScanProgress(null);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to save to MongoDB."
      );
    } finally {
      setSaving(false);
    }
  };

  // Manage Existing Activities: Update or Delete saved activity in MongoDB
  const handleUpdateSavedActivity = async (
    unitIndex: number,
    activityIndex: number
  ) => {
    if (!selectedChapterId || !editingSavedDraft || updatingSaved) return;
    setUpdatingSaved(true);
    setErrorMsg(null);

    try {
      const res = await fetch(
        `/api/admin/chapter/${selectedChapterId}/activities`,
        {
          method: "PUT",
          headers: adminHeaders(),
          body: JSON.stringify({
            unitIndex,
            activityIndex,
            activity: editingSavedDraft,
          }),
        }
      );
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Update failed.");
      }
      if (json.chapter) {
        const updated = json.chapter as AdminChapterActivitiesPayload;
        setChapterDetail(updated);
        setChapters((prev) =>
          prev.map((c) =>
            c.id === selectedChapterId
              ? {
                  ...c,
                  units: updated.units.map((u) => ({
                    unitIndex: u.unitIndex,
                    id: u.id,
                    title: u.title,
                    paragraphCount: u.paragraphCount,
                    activityCount: u.activityCount,
                    writingCount: u.writingCount,
                  })),
                }
              : c
          )
        );
      }
      setEditingSavedKey(null);
      setEditingSavedDraft(null);
      setSaveNotice("Activity updated in MongoDB!");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to update.");
    } finally {
      setUpdatingSaved(false);
    }
  };

  const handleDeleteSavedActivity = async (
    unitIndex: number,
    activityIndex: number
  ) => {
    if (!selectedChapterId || updatingSaved) return;
    setUpdatingSaved(true);
    setErrorMsg(null);

    try {
      const res = await fetch(
        `/api/admin/chapter/${selectedChapterId}/activities?unitIndex=${unitIndex}&activityIndex=${activityIndex}`,
        {
          method: "DELETE",
          headers: adminHeaders(),
        }
      );
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Delete failed.");
      }
      if (json.chapter) {
        const updated = json.chapter as AdminChapterActivitiesPayload;
        setChapterDetail(updated);
        setChapters((prev) =>
          prev.map((c) =>
            c.id === selectedChapterId
              ? {
                  ...c,
                  units: updated.units.map((u) => ({
                    unitIndex: u.unitIndex,
                    id: u.id,
                    title: u.title,
                    paragraphCount: u.paragraphCount,
                    activityCount: u.activityCount,
                    writingCount: u.writingCount,
                  })),
                }
              : c
          )
        );
      }
      setEditingSavedKey(null);
      setEditingSavedDraft(null);
      setSaveNotice("Activity deleted from MongoDB.");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to delete.");
    } finally {
      setUpdatingSaved(false);
    }
  };

  const pendingShotCount = screenshots.filter(
    (s) => s.status === "queued" || s.status === "error"
  ).length;

  // Optional Passcode Lock Gate (only shown when ADMIN_SECRET is configured)
  if (adminProtected && !secretUnlocked) {
    return (
      <main className="mx-auto max-w-md px-4 py-16">
        <div className="studio-bento rounded-2xl p-6 shadow-sm">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-accent-border bg-accent-soft text-accent-text">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="text-lg font-bold text-ink">Admin Access Required</h1>
          <p className="mt-1 text-xs text-ink-muted">
            Enter your <code className="font-mono">ADMIN_SECRET</code> passcode
            to upload and manage textbook activities.
          </p>
          {errorMsg && (
            <div className="mt-3 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-700 dark:text-rose-300">
              {errorMsg}
            </div>
          )}
          <form
            className="mt-4 space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              if (!secretInput.trim()) return;
              setAdminSecret(secretInput.trim());
              try {
                sessionStorage.setItem(
                  ADMIN_SECRET_SESSION_KEY,
                  secretInput.trim()
                );
              } catch {
                // ignore
              }
              setSecretUnlocked(true);
            }}
          >
            <input
              type="password"
              value={secretInput}
              onChange={(e) => setSecretInput(e.target.value)}
              placeholder="Admin passcode..."
              autoFocus
              className="w-full rounded-xl border border-line bg-bg px-3.5 py-2.5 text-sm text-ink outline-none focus:border-accent-border"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-accent py-2.5 text-xs font-semibold text-accent-fg transition hover:bg-accent-hover"
            >
              Unlock Admin Panel
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
      {/* Header */}
      <header className="studio-bento rounded-2xl p-6 shadow-2xs sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3.5 py-1 text-xs font-semibold text-accent-text">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Admin Content Studio · Gemini AI Vision OCR + MongoDB</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-4xl">
              Textbook Activity Bulk Uploader
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-body">
              Select a Class, Chapter, and target Unit(s), then drop or paste{" "}
              <strong className="text-ink">
                multiple textbook activity screenshots at once
              </strong>
              . Gemini AI Vision OCR automatically splits multi-part activities (like
              Activity 1 [A] True/False &amp; [B] Q&amp;A), grounds every answer
              and supporting statement in your chapter&apos;s MongoDB text, and
              saves them straight to the selected unit(s).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/admin/grammar"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-line bg-surface-inset px-3.5 text-xs font-semibold text-ink transition hover:border-accent-border hover:bg-accent-soft hover:text-accent-text"
            >
              <Database className="h-3.5 w-3.5" />
              <span>Grammar DB</span>
            </Link>
            <Link
              href="/admin/writing"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-line bg-surface-inset px-3.5 text-xs font-semibold text-ink transition hover:border-accent-border hover:bg-accent-soft hover:text-accent-text"
            >
              <PenTool className="h-3.5 w-3.5" />
              <span>Writing DB</span>
            </Link>
            {selectedChapterId && (
              <Link
                href={`/textbooks/chapter/${selectedChapterId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-line bg-bg px-3.5 text-xs font-semibold text-ink transition hover:border-accent-border hover:bg-accent-soft hover:text-accent-text"
              >
                <span>View Live Chapter</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}
            <Link
              href="/textbooks/create-paper"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-accent-border bg-accent-soft px-3.5 text-xs font-semibold text-accent-text transition hover:bg-accent hover:text-accent-fg"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI Paper Creator</span>
            </Link>
          </div>
        </div>

        {/* Mode Tabs */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <div
            role="tablist"
            className="inline-flex rounded-xl border border-line bg-bg p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "upload"}
              onClick={() => setTab("upload")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                tab === "upload"
                  ? "bg-accent text-accent-fg shadow-2xs"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              <Upload className="h-3.5 w-3.5" />
              Bulk Upload Screenshots
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "manage"}
              onClick={() => setTab("manage")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                tab === "manage"
                  ? "bg-accent text-accent-fg shadow-2xs"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              <ClipboardList className="h-3.5 w-3.5" />
              Manage Saved Activities
              {chapterDetail && (
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                    tab === "manage"
                      ? "bg-accent-fg/15 text-accent-fg"
                      : "bg-surface-subtle text-ink-muted"
                  }`}
                >
                  {chapterDetail.units.reduce(
                    (s, u) => s + u.activities.length,
                    0
                  )}
                </span>
              )}
            </button>
          </div>

          {!adminProtected && (
            <span className="font-mono text-[11px] text-ink-muted">
              Tip: Set <code className="text-ink">ADMIN_SECRET</code> in{" "}
              <code className="text-ink">.env.local</code> for production lock
            </span>
          )}
        </div>
      </header>

      {/* Environment Warnings */}
      {(!mongoConnected || !aiConfigured) && (
        <div className="mt-5 space-y-2.5">
          {!mongoConnected && (
            <div className="flex items-start gap-2.5 rounded-2xl border border-amber-500/40 bg-amber-500/[0.08] p-4 text-xs text-ink">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>
                <strong>MongoDB not connected:</strong>{" "}
                {mongoError || "Configure MONGODB_URI in .env.local."}
              </span>
            </div>
          )}
          {!aiConfigured && (
            <div className="flex items-start gap-2.5 rounded-2xl border border-amber-500/40 bg-amber-500/[0.08] p-4 text-xs text-ink">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>
                <strong>GEMINI_API_KEY missing:</strong> Add{" "}
                <code className="font-mono font-bold">GEMINI_API_KEY</code> from
                Google AI Studio to{" "}
                <code className="font-mono">.env.local</code> to enable Gemini
                AI screenshot OCR scanning. You can still add
                activities manually.
              </span>
            </div>
          )}
        </div>
      )}

      {/* Alerts */}
      {saveNotice && (
        <div
          role="status"
          className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs font-semibold text-emerald-900 dark:text-emerald-200"
        >
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {saveNotice}
          </span>
          {selectedChapterId && (
            <Link
              href={`/textbooks/chapter/${selectedChapterId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:opacity-80"
            >
              Verify on Live Chapter Page →
            </Link>
          )}
        </div>
      )}

      {errorMsg && (
        <div className="mt-5 flex items-start justify-between gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-700 dark:text-rose-300">
          <span className="inline-flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            {errorMsg}
          </span>
          <button
            type="button"
            onClick={() => setErrorMsg(null)}
            aria-label="Dismiss error"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* ===================================================================
          STEP 1: CLASS, CHAPTER & TARGET UNIT(S) SELECTOR (SHARED)
         =================================================================== */}
      <section className="mt-6 studio-bento rounded-2xl p-5 shadow-2xs sm:p-6">
        <div className="mb-4 flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent font-mono text-xs font-bold text-accent-fg">
            1
          </span>
          <h2 className="text-base font-bold text-ink">
            Select Class, Chapter &amp; Target Unit(s)
          </h2>
        </div>

        {/* Class Pills */}
        <div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-ink-muted">
            Choose Class
          </p>
          <div className="flex flex-wrap gap-2">
            {classes.map((cls) => {
              const active = selectedClass === cls.classLevel;
              return (
                <button
                  key={cls.classLevel}
                  type="button"
                  onClick={() => setSelectedClass(cls.classLevel)}
                  aria-pressed={active}
                  className={`flex min-h-[40px] items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs font-bold transition ${
                    active
                      ? "border-accent bg-accent text-accent-fg shadow-2xs"
                      : "border-line bg-bg text-ink-body hover:border-line-strong hover:text-ink"
                  }`}
                >
                  <span className="font-mono">Class {cls.classLevel}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                      active
                        ? "bg-accent-fg/15 text-accent-fg"
                        : "bg-surface-subtle text-ink-muted"
                    }`}
                  >
                    {cls.chapterCount} ch
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Chapter Picker + Units Multi-Select (Clean Balanced 2-Column Grid) */}
        <div className="mt-5 grid gap-6 border-t border-line pt-5 md:grid-cols-2">
          {/* Left Column: Chapter Picker */}
          <div className="min-w-0">
            <div className="mb-2 flex items-center justify-between gap-2">
              <label className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                Chapter
              </label>
              {chapters.length > 0 && (
                <span className="font-mono text-[11px] text-ink-muted">
                  {chapters.length} available
                </span>
              )}
            </div>

            {loadingChapters ? (
              <div className="flex h-12 items-center gap-2 rounded-xl border border-line bg-bg px-3.5 text-xs text-ink-muted">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-accent-text" />
                Loading Class {selectedClass} chapters...
              </div>
            ) : chapters.length === 0 ? (
              <div className="rounded-xl border border-line bg-bg p-3.5 text-xs text-ink-muted">
                No chapters found for Class {selectedClass}.
              </div>
            ) : (
              <>
                <AdminChapterPicker
                  chapters={chapters}
                  selectedId={selectedChapterId}
                  onSelect={setSelectedChapterId}
                />
                {chapterDetail && (
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px] text-ink-muted">
                    {chapterDetail.author && (
                      <span className="rounded-md border border-line bg-bg px-2 py-0.5 font-medium text-ink-body">
                        By {chapterDetail.author}
                      </span>
                    )}
                    <span className="rounded-md border border-line bg-bg px-2 py-0.5 font-mono">
                      {chapterDetail.units.length} Units
                    </span>
                    <span className="rounded-md border border-line bg-bg px-2 py-0.5 font-mono">
                      {chapterDetail.units.reduce(
                        (s, u) => s + u.activityCount,
                        0
                      )}{" "}
                      Saved Activities
                    </span>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Right Column: Target Unit(s) Cards */}
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <label className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                {tab === "upload"
                  ? "Default Target Unit(s)"
                  : "Inspect Unit"}
              </label>
              {tab === "upload" &&
                chapterDetail &&
                chapterDetail.units.length > 1 && (
                  <div className="flex items-center gap-2 text-[11px]">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedUnitIndices(
                          chapterDetail.units.map((u) => u.unitIndex)
                        )
                      }
                      className="font-semibold text-accent-text hover:underline"
                    >
                      Select All Units
                    </button>
                    {draftActivities.length > 0 && (
                      <>
                        <span className="opacity-45">·</span>
                        <button
                          type="button"
                          onClick={applyDefaultUnitsToAllDrafts}
                          className="font-semibold text-accent-text hover:underline"
                        >
                          Apply to Drafts
                        </button>
                      </>
                    )}
                  </div>
                )}
            </div>

            {loadingDetail ? (
              <div className="flex h-12 items-center gap-2 rounded-xl border border-line bg-bg px-3.5 text-xs text-ink-muted">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-accent-text" />
                Loading chapter units...
              </div>
            ) : !chapterDetail || chapterDetail.units.length === 0 ? (
              <div className="rounded-xl border border-line bg-bg p-3.5 text-xs text-ink-muted">
                This chapter has no units yet.
              </div>
            ) : (
              <div className="grid gap-2.5 sm:grid-cols-2">
                {chapterDetail.units.map((u) => {
                  const active =
                    tab === "upload"
                      ? selectedUnitIndices.includes(u.unitIndex)
                      : manageUnitIdx === u.unitIndex;

                  return (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => {
                        if (tab === "upload") {
                          toggleDefaultUnit(u.unitIndex);
                        } else {
                          setManageUnitIdx(u.unitIndex);
                          setEditingSavedKey(null);
                          setEditingSavedDraft(null);
                        }
                      }}
                      aria-pressed={active}
                      className={`flex min-h-[48px] w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                        active
                          ? "border-accent bg-accent-soft text-ink ring-1 ring-accent/40"
                          : "border-line bg-bg text-ink-body hover:border-line-strong hover:text-ink"
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                          active
                            ? "border-accent bg-accent text-accent-fg"
                            : "border-line-strong bg-surface"
                        }`}
                      >
                        {active && <Check className="h-3 w-3" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-bold text-ink">
                          {u.title || `Unit ${u.unitIndex + 1}`}
                        </p>
                        <p className="mt-0.5 font-mono text-[10.5px] text-ink-muted">
                          {u.paragraphCount}¶ · {u.activityCount} activities
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ===================================================================
          TAB 1: BULK SCREENSHOT UPLOADER + GEMINI AI VISION OCR + REVIEW & SAVE
         =================================================================== */}
      {tab === "upload" && chapterDetail && (
        <div className="mt-6 space-y-6">
          {/* ALREADY UPLOADED ACTIVITIES (LIVE FROM MONGODB) */}
          {(() => {
            const totalInChapter = chapterDetail.units.reduce(
              (sum, u) => sum + u.activities.length,
              0
            );
            if (totalInChapter === 0) return null;

            const selectedUnitsList = chapterDetail.units.filter((u) =>
              selectedUnitIndices.includes(u.unitIndex)
            );
            const totalInSelected = selectedUnitsList.reduce(
              (sum, u) => sum + u.activities.length,
              0
            );
            const unitsToDisplay =
              existingScope === "selected"
                ? selectedUnitsList
                : chapterDetail.units.filter((u) => u.activities.length > 0);

            return (
              <section className="studio-bento rounded-2xl p-5 shadow-2xs sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-500/35 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300">
                      <ClipboardList className="h-4 w-4" />
                    </span>
                    <div>
                      <h2 className="text-base font-bold text-ink">
                        Already Uploaded Activities ({totalInChapter})
                      </h2>
                      <p className="text-xs text-ink-muted">
                        Saved in MongoDB for{" "}
                        <strong className="text-ink">
                          {chapterDetail.title}
                        </strong>{" "}
                        — review before uploading so you avoid duplicates.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="inline-flex rounded-xl border border-line bg-bg p-0.5 text-[11px]">
                      <button
                        type="button"
                        onClick={() => setExistingScope("selected")}
                        className={`rounded-lg px-2.5 py-1 font-semibold transition ${
                          existingScope === "selected"
                            ? "bg-accent text-accent-fg shadow-2xs"
                            : "text-ink-muted hover:text-ink"
                        }`}
                      >
                        Selected Unit(s) ({totalInSelected})
                      </button>
                      <button
                        type="button"
                        onClick={() => setExistingScope("all")}
                        className={`rounded-lg px-2.5 py-1 font-semibold transition ${
                          existingScope === "all"
                            ? "bg-accent text-accent-fg shadow-2xs"
                            : "text-ink-muted hover:text-ink"
                        }`}
                      >
                        All Units ({totalInChapter})
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowExistingInline((v) => !v)}
                      aria-expanded={showExistingInline}
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-bg px-3 text-xs font-semibold text-ink-body transition hover:border-line-strong hover:text-ink"
                    >
                      {showExistingInline ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" />
                          <span>Hide</span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" />
                          <span>Show</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {showExistingInline && (
                  <div className="mt-4 border-t border-line pt-4">
                    {existingScope === "selected" && totalInSelected === 0 ? (
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-bg px-4 py-3 text-xs text-ink-muted">
                        <span>
                          No activities uploaded yet in the selected unit(s),
                          but{" "}
                          <strong className="text-ink">
                            {totalInChapter}
                          </strong>{" "}
                          exist in other units of this chapter.
                        </span>
                        <button
                          type="button"
                          onClick={() => setExistingScope("all")}
                          className="font-semibold text-accent-text hover:underline"
                        >
                          Show All Chapter Units
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {unitsToDisplay.map((unit) => {
                          if (unit.activities.length === 0) return null;
                          return (
                            <div key={unit.id} className="space-y-2.5">
                              <div className="flex items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-accent-text">
                                  <Layers className="h-3.5 w-3.5" />
                                  {unit.title || `Unit ${unit.unitIndex + 1}`}
                                </span>
                                <span className="font-mono text-[11px] text-ink-muted">
                                  {unit.activities.length} saved
                                </span>
                              </div>

                              <div className="space-y-2.5">
                                {unit.activities.map((savedAct, aIdx) => {
                                  const key = `inline-${unit.unitIndex}-${aIdx}`;
                                  const isExpanded = Boolean(
                                    expandedSavedKeys[key]
                                  );
                                  const isEditing =
                                    editingSavedKey === key &&
                                    editingSavedDraft !== null;

                                  if (isEditing) {
                                    return (
                                      <ActivityEditorCard
                                        key={key}
                                        activity={editingSavedDraft}
                                        index={aIdx}
                                        total={unit.activities.length}
                                        units={chapterDetail.units}
                                        showUnitPicker={false}
                                        onChange={setEditingSavedDraft}
                                        onDelete={() => {
                                          setEditingSavedKey(null);
                                          setEditingSavedDraft(null);
                                        }}
                                        footerAction={
                                          <div className="flex items-center gap-2">
                                            <button
                                              type="button"
                                              onClick={() => {
                                                setEditingSavedKey(null);
                                                setEditingSavedDraft(null);
                                              }}
                                              className="h-8 rounded-lg border border-line bg-bg px-3 text-xs font-semibold text-ink"
                                            >
                                              Cancel
                                            </button>
                                            <button
                                              type="button"
                                              disabled={updatingSaved}
                                              onClick={() =>
                                                handleUpdateSavedActivity(
                                                  unit.unitIndex,
                                                  aIdx
                                                )
                                              }
                                              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-accent px-3.5 text-xs font-semibold text-accent-fg transition hover:bg-accent-hover disabled:opacity-50"
                                            >
                                              {updatingSaved ? (
                                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                              ) : (
                                                <Save className="h-3.5 w-3.5" />
                                              )}
                                              Save Changes
                                            </button>
                                          </div>
                                        }
                                      />
                                    );
                                  }

                                  return (
                                    <div
                                      key={savedAct.id || key}
                                      className="rounded-xl border border-line bg-bg p-3.5"
                                    >
                                      <div className="flex flex-wrap items-start justify-between gap-2">
                                        <div className="min-w-0 flex-1">
                                          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                                            <span className="rounded-md border border-accent-border bg-accent-soft px-2 py-0.5 font-mono font-bold text-accent-text">
                                              Activity {aIdx + 1} ·{" "}
                                              {savedAct.type}
                                            </span>
                                            <span className="font-mono text-ink-muted">
                                              {savedAct.questions.length} Qs
                                            </span>
                                          </div>
                                          <p className="mt-1.5 text-xs font-semibold leading-snug text-ink sm:text-sm">
                                            {savedAct.instruction}
                                          </p>
                                        </div>

                                        <div className="flex shrink-0 items-center gap-1.5">
                                          <button
                                            type="button"
                                            onClick={() =>
                                              setExpandedSavedKeys((prev) => ({
                                                ...prev,
                                                [key]: !prev[key],
                                              }))
                                            }
                                            className="inline-flex h-7 items-center gap-1 rounded-lg border border-line bg-surface px-2.5 text-[11px] font-semibold text-ink-body transition hover:border-line-strong hover:text-ink"
                                          >
                                            {isExpanded ? (
                                              <>
                                                <EyeOff className="h-3 w-3" />
                                                Hide Qs
                                              </>
                                            ) : (
                                              <>
                                                <Eye className="h-3 w-3" />
                                                View Qs
                                              </>
                                            )}
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setEditingSavedKey(key);
                                              setEditingSavedDraft({
                                                draftId: savedAct.id,
                                                type: savedAct.type,
                                                instruction:
                                                  savedAct.instruction,
                                                columnHeaders: [
                                                  ...savedAct.columnHeaders,
                                                ],
                                                questions:
                                                  savedAct.questions.map(
                                                    (q) => ({
                                                      ...q,
                                                      options: [
                                                        ...(q.options ?? []),
                                                      ],
                                                    })
                                                  ),
                                                targetUnitIndices: [
                                                  unit.unitIndex,
                                                ],
                                              });
                                            }}
                                            className="h-7 rounded-lg border border-line bg-surface px-2.5 text-[11px] font-semibold text-accent-text transition hover:border-accent-border hover:bg-accent-soft"
                                          >
                                            Edit
                                          </button>
                                          <button
                                            type="button"
                                            disabled={updatingSaved}
                                            onClick={() =>
                                              handleDeleteSavedActivity(
                                                unit.unitIndex,
                                                aIdx
                                              )
                                            }
                                            aria-label="Delete saved activity"
                                            className="flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted transition hover:border-rose-500/40 hover:text-rose-600 dark:hover:text-rose-600 dark:text-rose-400 disabled:opacity-40"
                                          >
                                            <Trash2 className="h-3.5 w-3.5" />
                                          </button>
                                        </div>
                                      </div>

                                      {isExpanded && (
                                        <ol className="mt-3 space-y-1.5 border-t border-line pt-3 text-xs">
                                          {savedAct.questions.map((q, qi) => (
                                            <li
                                              key={q.id || qi}
                                              className="rounded-lg border border-line bg-surface px-3 py-2"
                                            >
                                              <p className="font-medium text-ink">
                                                <span className="mr-1.5 font-mono text-[11px] font-bold text-accent-text">
                                                  {qi + 1}.
                                                </span>
                                                {q.text || q.leftItem}
                                              </p>
                                              <p className="mt-1 text-[11px] text-emerald-700 dark:text-emerald-300">
                                                <strong>Ans:</strong>{" "}
                                                {savedAct.type === "TRUE_FALSE"
                                                  ? `${
                                                      q.isTrue
                                                        ? "True"
                                                        : "False"
                                                    }${
                                                      q.supportingStatement
                                                        ? ` — "${q.supportingStatement}"`
                                                        : ""
                                                    }`
                                                  : q.correctAnswer ||
                                                    q.rightItem ||
                                                    "—"}
                                              </p>
                                            </li>
                                          ))}
                                        </ol>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </section>
            );
          })()}

          {/* STEP 2: MULTI-SCREENSHOT DROPZONE */}
          <section className="studio-bento rounded-2xl p-5 shadow-2xs sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent font-mono text-xs font-bold text-accent-fg">
                  2
                </span>
                <div>
                  <h2 className="text-base font-bold text-ink">
                    Upload Multiple Activity Screenshots
                  </h2>
                  <p className="text-xs text-ink-muted">
                    Drag &amp; drop, select multiple files, or press{" "}
                    <kbd className="rounded border border-line bg-bg px-1 py-0.5 font-mono text-[10px]">
                      Ctrl+V
                    </kbd>{" "}
                    to paste screenshots directly from clipboard.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={addManualBlankActivity}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-bg px-3 text-xs font-semibold text-ink-body transition hover:border-line-strong hover:text-ink"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Manually
              </button>
            </div>

            {/* Dropzone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                if (e.dataTransfer.files?.length) {
                  addImageFiles(e.dataTransfer.files);
                }
              }}
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              style={{ cursor: "pointer" }}
              className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition ${
                isDragging
                  ? "border-accent bg-accent-soft/60"
                  : "border-line-strong bg-bg hover:border-accent-border hover:bg-accent-soft/25"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => {
                  if (e.target.files?.length) {
                    addImageFiles(e.target.files);
                  }
                  e.target.value = "";
                }}
              />
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent-border bg-accent-soft text-accent-text shadow-2xs">
                <ImagePlus className="h-6 w-6" />
              </div>
              <p className="mt-4 text-sm font-bold text-ink sm:text-base">
                Drop activity screenshots here or click to browse
              </p>
              <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-ink-muted">
                Upload 1 or 10+ textbook pages in one batch — multi-part pages
                like Activity 1 [A] &amp; [B] are automatically split and solved
                from your chapter text.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-medium text-ink-muted">
                <span className="rounded-md border border-line bg-surface px-2.5 py-1">
                  PNG · JPG · WebP
                </span>
                <span className="rounded-md border border-line bg-surface px-2.5 py-1">
                  Multi-File Batch
                </span>
                <span className="rounded-md border border-line bg-surface px-2.5 py-1">
                  Ctrl+V Clipboard Paste
                </span>
              </div>
            </div>

            {/* Queued Screenshots Grid */}
            {screenshots.length > 0 && (
              <div className="mt-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-ink">
                    Screenshot Queue ({screenshots.length})
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={scanning}
                      onClick={() => setScreenshots([])}
                      className="text-xs font-medium text-ink-muted hover:text-rose-600 dark:hover:text-rose-600 dark:text-rose-400 disabled:opacity-40"
                    >
                      Clear Queue
                    </button>
                    <button
                      type="button"
                      disabled={
                        scanning ||
                        pendingShotCount === 0 ||
                        !aiConfigured
                      }
                      onClick={() => scanScreenshots()}
                      className="inline-flex h-9 items-center gap-2 rounded-xl bg-accent px-4 text-xs font-semibold text-accent-fg shadow-xs transition hover:bg-accent-hover disabled:opacity-50"
                    >
                      {scanning ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          <span>
                            Scanning {scanProgress?.current ?? 0}/
                            {scanProgress?.total ?? pendingShotCount}...
                          </span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>
                            Scan {pendingShotCount} Screenshot
                            {pendingShotCount === 1 ? "" : "s"} with Gemini AI
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Live Scan Progress Bar */}
                {scanProgress && (
                  <div className="space-y-1">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle">
                      <div
                        style={{
                          width: `${Math.round(
                            (scanProgress.current /
                              Math.max(1, scanProgress.total)) *
                              100
                          )}%`,
                        }}
                        className="h-full rounded-full bg-accent transition-all duration-300"
                      />
                    </div>
                    {scanProgress.modelUsed && (
                      <p className="font-mono text-[10.5px] text-ink-muted">
                        Extracted using {scanProgress.modelUsed} · Grounded in
                        Class {chapterDetail.classLevel} chapter text
                      </p>
                    )}
                  </div>
                )}

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {screenshots.map((shot) => (
                    <div
                      key={shot.id}
                      className="overflow-hidden rounded-xl border border-line bg-bg"
                    >
                      <div
                        className="relative w-full overflow-hidden border-b border-line bg-surface-subtle"
                        style={{ height: 120 }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={shot.previewUrl}
                          alt={shot.name}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block",
                          }}
                        />
                        {!scanning && (
                          <button
                            type="button"
                            onClick={() =>
                              setScreenshots((prev) =>
                                prev.filter((s) => s.id !== shot.id)
                              )
                            }
                            aria-label={`Remove ${shot.name}`}
                            className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-black/65 text-white hover:bg-black/85"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>

                      <div className="p-2.5 text-[11px]">
                        <p className="truncate font-semibold text-ink">
                          {shot.name}
                        </p>
                        <div className="mt-1 flex items-center justify-between gap-1">
                          <span className="font-mono text-[10px] text-ink-muted">
                            {shot.sizeKb} KB
                          </span>

                          {shot.status === "queued" && (
                            <span className="rounded bg-surface-subtle px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
                              Queued
                            </span>
                          )}
                          {shot.status === "scanning" && (
                            <span className="inline-flex items-center gap-1 rounded bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] font-bold text-accent-text">
                              <Loader2 className="h-2.5 w-2.5 animate-spin" />
                              Scanning
                            </span>
                          )}
                          {shot.status === "done" && (
                            <span className="rounded bg-emerald-500/12 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                              ✓ {shot.extractedCount ?? 0} extracted
                            </span>
                          )}
                          {shot.status === "error" && (
                            <button
                              type="button"
                              onClick={() => scanScreenshots(shot.id)}
                              className="inline-flex items-center gap-1 rounded bg-rose-500/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-rose-600 dark:text-rose-400 hover:underline text-rose-700 dark:text-rose-300"
                            >
                              <RefreshCw className="h-2.5 w-2.5" />
                              Retry
                            </button>
                          )}
                        </div>
                        {shot.error && (
                          <p className="mt-1 line-clamp-2 text-[10px] text-rose-600 dark:text-rose-400">
                            {shot.error}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* STEP 3: REVIEW, EDIT & SAVE EXTRACTED ACTIVITIES */}
          {draftActivities.length > 0 && (
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-accent-border bg-surface p-4 shadow-2xs">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent font-mono text-xs font-bold text-accent-fg">
                    3
                  </span>
                  <div>
                    <h2 className="text-base font-bold text-ink">
                      Review &amp; Edit Extracted Activities (
                      {draftActivities.length})
                    </h2>
                    <p className="text-xs text-ink-muted">
                      Verify questions, answers, supporting statements, and
                      target unit(s), then save straight to MongoDB.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Append vs Replace Toggle */}
                  <div className="inline-flex rounded-xl border border-line bg-bg p-0.5 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setSaveMode("append")}
                      className={`rounded-lg px-2.5 py-1 font-semibold transition ${
                        saveMode === "append"
                          ? "bg-accent text-accent-fg"
                          : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      Append (Safe)
                    </button>
                    <button
                      type="button"
                      onClick={() => setSaveMode("replace")}
                      className={`rounded-lg px-2.5 py-1 font-semibold transition ${
                        saveMode === "replace"
                          ? "bg-rose-600 text-white"
                          : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      Replace Unit(s)
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={saving}
                    onClick={handleSaveToMongo}
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-accent px-5 text-xs font-semibold text-accent-fg shadow-xs transition hover:bg-accent-hover disabled:opacity-50"
                  >
                    {saving ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Saving to MongoDB...</span>
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4" />
                        <span>
                          Save {draftActivities.length} Activit
                          {draftActivities.length === 1 ? "y" : "ies"} to DB
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {draftActivities.map((act, idx) => (
                  <ActivityEditorCard
                    key={act.draftId}
                    activity={act}
                    index={idx}
                    total={draftActivities.length}
                    units={chapterDetail.units}
                    showUnitPicker={true}
                    onChange={(updated) =>
                      setDraftActivities((prev) =>
                        prev.map((item, i) => (i === idx ? updated : item))
                      )
                    }
                    onDelete={() =>
                      setDraftActivities((prev) =>
                        prev.filter((_, i) => i !== idx)
                      )
                    }
                    onMoveUp={() => {
                      if (idx === 0) return;
                      setDraftActivities((prev) => {
                        const copy = [...prev];
                        [copy[idx - 1], copy[idx]] = [copy[idx], copy[idx - 1]];
                        return copy;
                      });
                    }}
                    onMoveDown={() => {
                      if (idx >= draftActivities.length - 1) return;
                      setDraftActivities((prev) => {
                        const copy = [...prev];
                        [copy[idx + 1], copy[idx]] = [copy[idx], copy[idx + 1]];
                        return copy;
                      });
                    }}
                  />
                ))}
              </div>

              {/* Bottom Save Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 studio-bento rounded-2xl p-4">
                <button
                  type="button"
                  onClick={addManualBlankActivity}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-line bg-bg px-3.5 text-xs font-semibold text-ink transition hover:border-line-strong"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Another Activity
                </button>

                <button
                  type="button"
                  disabled={saving}
                  onClick={handleSaveToMongo}
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-accent px-5 text-xs font-semibold text-accent-fg shadow-xs transition hover:bg-accent-hover disabled:opacity-50"
                >
                  {saving ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Database className="h-4 w-4" />
                  )}
                  <span>
                    {saveMode === "replace"
                      ? "Replace & Save to MongoDB"
                      : `Save ${draftActivities.length} Activities to MongoDB`}
                  </span>
                </button>
              </div>
            </section>
          )}
        </div>
      )}

      {/* ===================================================================
          TAB 2: MANAGE ALREADY-SAVED ACTIVITIES IN MONGODB
         =================================================================== */}
      {tab === "manage" && chapterDetail && (
        <section className="mt-6 space-y-4">
          {(() => {
            const unit = chapterDetail.units[manageUnitIdx];
            if (!unit) {
              return (
                <div className="studio-bento rounded-2xl p-10 text-center text-sm text-ink-muted">
                  Select a unit above to inspect its saved activities.
                </div>
              );
            }

            if (unit.activities.length === 0) {
              return (
                <div className="studio-bento rounded-2xl p-10 text-center">
                  <Layers className="mx-auto h-7 w-7 text-ink-muted" />
                  <p className="mt-2 text-sm font-semibold text-ink">
                    No saved activities in &ldquo;{unit.title}&rdquo; yet.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedUnitIndices([manageUnitIdx]);
                      setTab("upload");
                    }}
                    className="mt-3 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-accent-fg"
                  >
                    Upload Activity Screenshots for This Unit
                  </button>
                </div>
              );
            }

            return (
              <div className="space-y-4">
                {unit.activities.map((savedAct, aIdx) => {
                  const key = `${manageUnitIdx}-${aIdx}`;
                  const isEditing =
                    editingSavedKey === key && editingSavedDraft !== null;

                  if (isEditing) {
                    return (
                      <ActivityEditorCard
                        key={key}
                        activity={editingSavedDraft}
                        index={aIdx}
                        total={unit.activities.length}
                        units={chapterDetail.units}
                        showUnitPicker={false}
                        onChange={setEditingSavedDraft}
                        onDelete={() => {
                          setEditingSavedKey(null);
                          setEditingSavedDraft(null);
                        }}
                        footerAction={
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingSavedKey(null);
                                setEditingSavedDraft(null);
                              }}
                              className="h-9 rounded-xl border border-line bg-bg px-3.5 text-xs font-semibold text-ink"
                            >
                              Cancel
                            </button>
                            <button
                              type="button"
                              disabled={updatingSaved}
                              onClick={() =>
                                handleUpdateSavedActivity(manageUnitIdx, aIdx)
                              }
                              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-accent px-4 text-xs font-semibold text-accent-fg transition hover:bg-accent-hover disabled:opacity-50"
                            >
                              {updatingSaved ? (
                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              ) : (
                                <Save className="h-3.5 w-3.5" />
                              )}
                              Save Changes
                            </button>
                          </div>
                        }
                      />
                    );
                  }

                  return (
                    <article
                      key={savedAct.id || key}
                      className="studio-bento rounded-2xl p-5 shadow-2xs"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-line pb-3">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2 text-[11px]">
                            <span className="rounded-md border border-accent-border bg-accent-soft px-2 py-0.5 font-mono font-bold text-accent-text">
                              Activity {aIdx + 1} · {savedAct.type}
                            </span>
                            <span className="font-mono text-ink-muted">
                              {savedAct.questions.length} questions
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm font-bold text-ink">
                            {savedAct.instruction}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingSavedKey(key);
                              setEditingSavedDraft({
                                draftId: savedAct.id,
                                type: savedAct.type,
                                instruction: savedAct.instruction,
                                columnHeaders: [...savedAct.columnHeaders],
                                questions: savedAct.questions.map((q) => ({
                                  ...q,
                                  options: [...(q.options ?? [])],
                                })),
                                targetUnitIndices: [manageUnitIdx],
                              });
                            }}
                            className="h-8 rounded-lg border border-line bg-bg px-3 text-xs font-semibold text-ink transition hover:border-accent-border hover:text-accent-text"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            disabled={updatingSaved}
                            onClick={() =>
                              handleDeleteSavedActivity(manageUnitIdx, aIdx)
                            }
                            aria-label="Delete saved activity"
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-bg text-ink-muted transition hover:border-rose-500/40 hover:text-rose-600 dark:hover:text-rose-600 dark:text-rose-400 disabled:opacity-40"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <ol className="mt-3 space-y-2 text-xs">
                        {savedAct.questions.map((q, qi) => (
                          <li
                            key={q.id || qi}
                            className="rounded-xl border border-line bg-bg px-3.5 py-2.5"
                          >
                            <p className="font-semibold text-ink">
                              <span className="mr-1.5 font-mono text-accent-text">
                                {qi + 1}.
                              </span>
                              {q.text || q.leftItem}
                            </p>
                            <p className="mt-1 text-emerald-700 dark:text-emerald-300">
                              <strong>Ans:</strong>{" "}
                              {savedAct.type === "TRUE_FALSE"
                                ? `${q.isTrue ? "True" : "False"}${
                                    q.supportingStatement
                                      ? ` — "${q.supportingStatement}"`
                                      : ""
                                  }`
                                : q.correctAnswer || q.rightItem || "—"}
                            </p>
                          </li>
                        ))}
                      </ol>
                    </article>
                  );
                })}
              </div>
            );
          })()}
        </section>
      )}
    </main>
  );
}
