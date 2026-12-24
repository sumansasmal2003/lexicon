"use client";

import type { DictionaryEntry, SavedVocabEntry } from "./dictionary-types";
import type { Sm2Quality } from "./mistake-store";
import {
  SAVED_VOCAB_KEY,
  SAVED_VOCAB_UPDATED_EVENT,
  queueUserStatePatch,
} from "./user-sync";

const DAY_MS = 24 * 60 * 60 * 1000;

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function emitVocabUpdated() {
  if (isBrowser()) {
    window.dispatchEvent(new Event(SAVED_VOCAB_UPDATED_EVENT));
  }
}

export function getSavedVocab(): SavedVocabEntry[] {
  if (!isBrowser()) return [];
  try {
    const raw = localStorage.getItem(SAVED_VOCAB_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedVocabEntry[]) : [];
  } catch {
    return [];
  }
}

export function getSavedVocabCount(): number {
  return getSavedVocab().length;
}

export function isVocabDue(
  item: SavedVocabEntry,
  nowMs: number = new Date().getTime()
): boolean {
  const dueAt = typeof item.dueAt === "number" ? item.dueAt : 0;
  return dueAt <= nowMs;
}

export function getDueVocabCount(nowMs?: number): number {
  const now = nowMs ?? new Date().getTime();
  return getSavedVocab().filter((v) => isVocabDue(v, now)).length;
}

export function isWordSaved(word: string): boolean {
  const target = word.trim().toLowerCase();
  if (!target) return false;
  return getSavedVocab().some((v) => v.word.toLowerCase() === target);
}

function persistSavedVocab(list: SavedVocabEntry[]) {
  if (!isBrowser()) return;
  const capped = list.slice(0, 500);
  try {
    localStorage.setItem(SAVED_VOCAB_KEY, JSON.stringify(capped));
  } catch {
    // ignore quota errors
  }
  queueUserStatePatch({ savedVocab: capped });
  emitVocabUpdated();
}

export function saveEntryToVocab(entry: DictionaryEntry): SavedVocabEntry[] {
  const now = new Date().getTime();
  const firstMeaning = entry.meanings[0];
  const firstDef = firstMeaning?.definitions[0];
  const item: SavedVocabEntry = {
    word: entry.word,
    phonetic: entry.phonetic,
    partOfSpeech: firstMeaning?.partOfSpeech ?? "word",
    meaningEn: firstDef?.definition ?? entry.word,
    meaningBn: firstMeaning?.partOfSpeechBn ?? "",
    exampleEn: firstDef?.example,
    savedAt: now,
    easeFactor: 2.5,
    intervalDays: 0,
    repetitions: 0,
    dueAt: now,
  };

  const prev = getSavedVocab();
  const existsIdx = prev.findIndex(
    (v) => v.word.toLowerCase() === entry.word.toLowerCase()
  );
  const next =
    existsIdx >= 0
      ? prev.map((v, i) => (i === existsIdx ? { ...v, ...item, savedAt: v.savedAt } : v))
      : [item, ...prev];

  persistSavedVocab(next);
  return next;
}

export function removeVocabWord(word: string): SavedVocabEntry[] {
  const target = word.trim().toLowerCase();
  const next = getSavedVocab().filter((v) => v.word.toLowerCase() !== target);
  persistSavedVocab(next);
  return next;
}

export function toggleEntryInVocab(entry: DictionaryEntry): {
  saved: boolean;
  list: SavedVocabEntry[];
} {
  if (isWordSaved(entry.word)) {
    return { saved: false, list: removeVocabWord(entry.word) };
  }
  return { saved: true, list: saveEntryToVocab(entry) };
}

export function recordVocabSm2Review(
  word: string,
  quality: Sm2Quality
): { intervalDays: number; easeFactor: number } {
  const now = new Date().getTime();
  const target = word.trim().toLowerCase();
  const list = getSavedVocab();
  let intervalDays = 1;
  let easeFactor = 2.5;

  const next = list.map((item) => {
    if (item.word.toLowerCase() !== target) return item;
    const prevEf =
      typeof item.easeFactor === "number" && Number.isFinite(item.easeFactor)
        ? Math.max(1.3, item.easeFactor)
        : 2.5;
    const prevInterval = Math.max(0, Number(item.intervalDays ?? 0));
    const prevReps = Math.max(0, Number(item.repetitions ?? 0));

    if (quality < 3) {
      easeFactor = Math.max(1.3, +(prevEf - 0.2).toFixed(2));
      intervalDays = 0;
      return {
        ...item,
        easeFactor,
        intervalDays: 0,
        repetitions: 0,
        dueAt: now,
        lastReviewedAt: now,
      };
    }

    easeFactor = Math.max(
      1.3,
      +(
        prevEf +
        (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
      ).toFixed(2)
    );
    const nextReps = prevReps + 1;
    if (prevReps === 0) {
      intervalDays = quality === 5 ? 3 : 1;
    } else if (prevReps === 1) {
      intervalDays = quality === 3 ? 3 : quality === 5 ? 8 : 6;
    } else {
      const mod = quality === 3 ? 0.85 : quality === 5 ? 1.2 : 1;
      intervalDays = Math.min(180, Math.max(1, Math.round(prevInterval * easeFactor * mod)));
    }

    return {
      ...item,
      easeFactor,
      intervalDays,
      repetitions: nextReps,
      dueAt: now + intervalDays * DAY_MS,
      lastReviewedAt: now,
    };
  });

  persistSavedVocab(next);
  return { intervalDays, easeFactor };
}

function csvCell(v: string | number | undefined): string {
  const s = String(v ?? "");
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function buildVocabCsv(list: SavedVocabEntry[]): string {
  const headers = [
    "Word",
    "Phonetic",
    "Part of Speech",
    "CEFR",
    "Bengali Meaning",
    "English Definition",
    "Example",
    "SM-2 Interval (Days)",
  ];
  const rows = list.map((v) => [
    v.word,
    v.phonetic,
    v.partOfSpeech,
    v.cefr ?? "",
    v.meaningBn,
    v.meaningEn,
    v.exampleEn ?? "",
    v.intervalDays ?? 0,
  ]);
  return (
    "\uFEFF" +
    [headers, ...rows].map((r) => r.map(csvCell).join(",")).join("\r\n")
  );
}
