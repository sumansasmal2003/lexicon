import type { LessonContent, LessonWidget, LocalizedText } from "./types";

export type ReadingTimeMode = "en" | "bn" | "both";

export interface ReadingTimeOptions {
  mode?: ReadingTimeMode;
  includeDrills?: boolean;
}

export interface ReadingTimeStats {
  minutes: number;
  wordCount: number;
  label: string;
  shortLabel: string;
}

export interface ReadingTimeMap {
  en: number;
  bn: number;
  both: number;
}

// Tuned for dense grammar study prose, reference tables & bilingual notes
const EN_STUDY_WPM = 190;
const BN_STUDY_WPM = 170;
const BILINGUAL_SECONDARY_WPM = 450; // Cross-reference glance speed for Bengali glosses
const DRILL_THINK_MINUTES_PER_Q = 0.25; // ~15s active recall per MCQ

const WIDGET_BONUS_MINUTES: Record<LessonWidget, number> = {
  "irregular-verbs": 4, // 108 irregular verbs interactive table
  "tense-matrix": 2,    // 12-tense visual timeline explorer
  "voice-transformer": 2,
  "error-lab": 3,
};

const statsCache = new WeakMap<LessonContent, Map<string, ReadingTimeStats>>();

function countWords(text?: string): number {
  if (!text) return 0;
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function formatReadingTime(
  minutes: number,
  mode: ReadingTimeMode = "both",
  compact = false
): string {
  const safeMin = Math.max(1, Math.round(minutes));
  if (mode === "bn") {
    return compact ? `${safeMin} মিনিট` : `${safeMin} মিনিট পাঠ`;
  }
  return compact ? `${safeMin} min` : `${safeMin} min read`;
}

export function formatTotalStudyDuration(
  totalMinutes: number,
  mode: ReadingTimeMode = "both"
): string {
  if (totalMinutes < 60) {
    return formatReadingTime(totalMinutes, mode, true);
  }
  const hours = Math.round((totalMinutes / 60) * 10) / 10;
  return mode === "bn" ? `${hours} ঘণ্টা` : `${hours} hrs`;
}

/**
 * Dynamically extracts reading time & word count from the actual content of a chapter:
 * title, subtitle, every section (body, formulas, tables, examples, comparisons, notes),
 * interactive widgets, and (optionally) practice drills.
 */
export function calculateLessonReadingTime(
  lesson: LessonContent,
  options: ReadingTimeOptions = {}
): ReadingTimeStats {
  const mode: ReadingTimeMode = options.mode ?? "both";
  const includeDrills = options.includeDrills ?? true;
  const cacheKey = `${mode}:${includeDrills ? "1" : "0"}`;

  let lessonCache = statsCache.get(lesson);
  if (lessonCache?.has(cacheKey)) {
    return lessonCache.get(cacheKey)!;
  }

  let enWords = 0;
  let bnWords = 0;
  let sharedWords = 0;
  let widgetMinutes = 0;

  const addLocalized = (loc?: LocalizedText) => {
    if (!loc) return;
    enWords += countWords(loc.en);
    bnWords += countWords(loc.bn);
  };

  addLocalized(lesson.title);
  addLocalized(lesson.subtitle);

  for (const section of lesson.sections) {
    addLocalized(section.heading);
    addLocalized(section.body);

    if (section.formula) {
      sharedWords += countWords(section.formula);
    }

    if (section.widget) {
      widgetMinutes += WIDGET_BONUS_MINUTES[section.widget] ?? 2;
    }

    if (section.table) {
      addLocalized(section.table.caption);
      for (const header of section.table.headers) {
        addLocalized(header);
      }
      for (const row of section.table.rows) {
        for (const cell of row) {
          if (typeof cell === "string") {
            sharedWords += countWords(cell);
          } else {
            addLocalized(cell);
          }
        }
      }
    }

    if (section.examples) {
      for (const ex of section.examples) {
        enWords += countWords(ex.en);
        bnWords += countWords(ex.bn);
      }
    }

    if (section.comparisons) {
      for (const comp of section.comparisons) {
        sharedWords += countWords(comp.incorrect);
        sharedWords += countWords(comp.correct);
        addLocalized(comp.explanation);
      }
    }

    addLocalized(section.note);
  }

  let drillThinkMinutes = 0;
  if (includeDrills && lesson.drill?.length) {
    drillThinkMinutes = lesson.drill.length * DRILL_THINK_MINUTES_PER_Q;
    for (const q of lesson.drill) {
      addLocalized(q.prompt);
      addLocalized(q.explanation);
      for (const opt of q.options) {
        sharedWords += countWords(opt);
      }
    }
  }

  let rawMinutes: number;
  let activeWordCount: number;

  if (mode === "en") {
    activeWordCount = enWords + sharedWords;
    rawMinutes = activeWordCount / EN_STUDY_WPM + drillThinkMinutes + widgetMinutes;
  } else if (mode === "bn") {
    activeWordCount = bnWords + sharedWords;
    rawMinutes = activeWordCount / BN_STUDY_WPM + drillThinkMinutes + widgetMinutes;
  } else {
    activeWordCount = enWords + bnWords + sharedWords;
    rawMinutes =
      (enWords + sharedWords) / EN_STUDY_WPM +
      bnWords / BILINGUAL_SECONDARY_WPM +
      drillThinkMinutes +
      widgetMinutes;
  }

  const minutes = Math.max(1, Math.ceil(rawMinutes));
  const result: ReadingTimeStats = {
    minutes,
    wordCount: activeWordCount,
    label: formatReadingTime(minutes, mode, false),
    shortLabel: formatReadingTime(minutes, mode, true),
  };

  if (!lessonCache) {
    lessonCache = new Map();
    statsCache.set(lesson, lessonCache);
  }
  lessonCache.set(cacheKey, result);

  return result;
}

export function getLessonReadingTimes(
  lesson: LessonContent,
  includeDrills = true
): ReadingTimeMap {
  return {
    en: calculateLessonReadingTime(lesson, { mode: "en", includeDrills }).minutes,
    bn: calculateLessonReadingTime(lesson, { mode: "bn", includeDrills }).minutes,
    both: calculateLessonReadingTime(lesson, { mode: "both", includeDrills }).minutes,
  };
}
