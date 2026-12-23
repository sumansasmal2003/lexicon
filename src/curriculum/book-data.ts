import { CURRICULUM_STAGES, LESSON_MAP } from "./registry";
import type { LessonContent, StageDefinition } from "./types";
import {
  BilingualText,
  BookScope,
  BookStage,
  normalizeText,
  TextLike,
} from "./book-utils";

export interface BookExportData {
  stages: BookStage[];
  totalChapters: number;
  totalSections: number;
  totalDrills: number;
  scope: BookScope;
  scopeTitle: BilingualText;
  scopeSubtitle: BilingualText;
}

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
function toBnDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

function buildAllStagesFromSource(
  stagesInput: StageDefinition[],
  lessonMap: Record<string, LessonContent>
): BookStage[] {
  return stagesInput.map((stage, index) => {
    const stageKey =
      (stage as { id?: string; slug?: string }).id ??
      (stage as { slug?: string }).slug ??
      `stage-${index + 1}`;

    const lessons: LessonContent[] = [];

    for (const meta of stage.lessons) {
      const slug = (meta as { slug: string }).slug;
      const key = slug.includes("/") ? slug : `${stageKey}/${slug}`;
      const fullLesson = lessonMap[key];
      if (fullLesson) {
        lessons.push(fullLesson);
      }
    }

    return {
      id: stageKey,
      stageNumber: index + 1,
      title: normalizeText(stage.title as TextLike),
      subtitle: (stage as { subtitle?: TextLike; description?: TextLike })
        .subtitle
        ? normalizeText((stage as { subtitle?: TextLike }).subtitle)
        : (stage as { description?: TextLike }).description
          ? normalizeText((stage as { description?: TextLike }).description)
          : undefined,
      lessons,
    };
  }).filter((s) => s.lessons.length > 0);
}

function summarizeBook(
  stages: BookStage[],
  scope: BookScope,
  scopeTitle: BilingualText,
  scopeSubtitle: BilingualText
): BookExportData {
  const totalChapters = stages.reduce((sum, s) => sum + s.lessons.length, 0);
  const totalSections = stages.reduce(
    (sum, s) => sum + s.lessons.reduce((lSum, l) => lSum + l.sections.length, 0),
    0
  );
  const totalDrills = stages.reduce(
    (sum, s) =>
      sum + s.lessons.reduce((lSum, l) => lSum + (l.drill?.length ?? 0), 0),
    0
  );

  return {
    stages,
    totalChapters,
    totalSections,
    totalDrills,
    scope,
    scopeTitle,
    scopeSubtitle,
  };
}

export function getFullBookDataFromSource(
  stagesInput: StageDefinition[],
  lessonMap: Record<string, LessonContent>
): BookExportData {
  const stages = buildAllStagesFromSource(stagesInput, lessonMap);
  return summarizeBook(
    stages,
    "full",
    {
      en: "Complete English Grammar Mastery",
      bn: "সম্পূর্ণ ইংরেজি ব্যাকরণ — মৌলিক ভিত্তি থেকে C1–C2 উচ্চতর দক্ষতা",
    },
    {
      en: "Complete Reference Compendium (Pre-A1 – C2)",
      bn: "সম্পূর্ণ ৭-ধাপের বাংলা ও ইংরেজি ব্যাকরণ বই",
    }
  );
}

export function buildBookDataFromSource(
  stagesInput: StageDefinition[],
  lessonMap: Record<string, LessonContent>,
  filters?: {
    stage?: string;
    chapter?: string;
  }
): BookExportData {
  const allStages = buildAllStagesFromSource(stagesInput, lessonMap);
  const chapterParam = filters?.chapter?.trim().toLowerCase();
  const stageParam = filters?.stage?.trim().toLowerCase();

  // 1. Single-Chapter Export (?chapter=31 or ?chapter=01 or ?chapter=phrasal-verbs)
  if (chapterParam) {
    const paddedNum = /^\d+$/.test(chapterParam)
      ? chapterParam.padStart(2, "0")
      : null;

    for (const st of allStages) {
      const match = st.lessons.find(
        (l) =>
          (paddedNum && l.number.padStart(2, "0") === paddedNum) ||
          l.slug.toLowerCase() === chapterParam ||
          `${st.id}/${l.slug}`.toLowerCase() === chapterParam
      );
      if (match) {
        return summarizeBook(
          [{ ...st, lessons: [match] }],
          "chapter",
          {
            en: `Chapter ${match.number}: ${match.title.en}`,
            bn: `অধ্যায় ${toBnDigits(match.number)}: ${match.title.bn}`,
          },
          {
            en: `Stage ${st.stageNumber} · ${st.title.en}`,
            bn: `ধাপ ${toBnDigits(st.stageNumber)} · ${st.title.bn}`,
          }
        );
      }
    }
  }

  // 2. Single-Stage Export (?stage=stage-5 or ?stage=5)
  if (stageParam) {
    const normalizedStage = /^\d+$/.test(stageParam)
      ? `stage-${stageParam}`
      : stageParam;
    const matchedStage = allStages.find(
      (st) => st.id.toLowerCase() === normalizedStage
    );

    if (matchedStage) {
      return summarizeBook(
        [matchedStage],
        "stage",
        {
          en: `Stage ${matchedStage.stageNumber}: ${matchedStage.title.en}`,
          bn: `ধাপ ${toBnDigits(matchedStage.stageNumber)}: ${matchedStage.title.bn}`,
        },
        matchedStage.subtitle ?? {
          en: `Chapters ${matchedStage.lessons[0]?.number}–${matchedStage.lessons[matchedStage.lessons.length - 1]?.number}`,
          bn: `অধ্যায় ${toBnDigits(matchedStage.lessons[0]?.number ?? "")}–${toBnDigits(matchedStage.lessons[matchedStage.lessons.length - 1]?.number ?? "")}`,
        }
      );
    }
  }

  // 3. Default: Full 60-Chapter Compendium
  return getFullBookDataFromSource(stagesInput, lessonMap);
}

export function getFullBookData(): BookExportData {
  return getFullBookDataFromSource(CURRICULUM_STAGES, LESSON_MAP);
}

export function getFilteredBookData(filters?: {
  stage?: string;
  chapter?: string;
}): BookExportData {
  return buildBookDataFromSource(CURRICULUM_STAGES, LESSON_MAP, filters);
}
