import { CURRICULUM_STAGES, LESSON_MAP } from "./registry";
import type { LessonContent, LocalizedText, StageDefinition } from "./types";
import type {
  CheatSheetFormula,
  CheatSheetMistake,
  CheatSheetStageSummary,
  CheatSheetTrap,
  CheatSheetVaultData,
} from "./cheatsheet-types";

function cellToString(cell: string | LocalizedText | undefined): string {
  if (!cell) return "";
  if (typeof cell === "string") return cell.trim();
  return cell.en.trim();
}

function cleanPrefix(text: string): string {
  return text.replace(/^\d+[a-z]?\.\s*/i, "").trim();
}

export function buildCheatSheetFromSource(
  stagesInput: StageDefinition[],
  lessonMap: Record<string, LessonContent>
): CheatSheetVaultData {
  const formulas: CheatSheetFormula[] = [];
  const mistakes: CheatSheetMistake[] = [];
  const traps: CheatSheetTrap[] = [];
  const stages: CheatSheetStageSummary[] = [];

  for (const stage of stagesInput) {
    let stageFormulas = 0;
    let stageMistakes = 0;
    let stageTraps = 0;

    for (const meta of stage.lessons) {
      const key = `${stage.slug}/${meta.slug}`;
      const lesson = lessonMap[key];
      if (!lesson) continue;

      const baseHref = `/lessons/${stage.slug}/${meta.slug}`;

      for (const section of lesson.sections) {
        const href = `${baseHref}#${section.id}`;

        // 1. Collect every Core Formula
        if (section.formula && section.formula.trim()) {
          formulas.push({
            id: `formula:${key}#${section.id}`,
            stageSlug: stage.slug,
            stageNumber: stage.number,
            stageTitle: stage.title,
            lessonNumber: meta.number,
            lessonSlug: meta.slug,
            lessonTitle: lesson.title,
            cefr: lesson.cefr,
            sectionId: section.id,
            sectionHeading: section.heading,
            formula: section.formula.trim(),
            href,
          });
          stageFormulas++;
        }

        // 2. Collect every ComparisonCard (Avoid vs. Correct)
        if (section.comparisons && section.comparisons.length > 0) {
          section.comparisons.forEach((comp, idx) => {
            mistakes.push({
              id: `mistake:${key}#${section.id}:${idx}`,
              stageSlug: stage.slug,
              stageNumber: stage.number,
              stageTitle: stage.title,
              lessonNumber: meta.number,
              lessonSlug: meta.slug,
              lessonTitle: lesson.title,
              cefr: lesson.cefr,
              sectionId: section.id,
              sectionHeading: section.heading,
              incorrect: comp.incorrect,
              correct: comp.correct,
              explanation: comp.explanation,
              href,
            });
            stageMistakes++;
          });
        }

        // 3. Collect Quick-Fire Wrong vs. Right Exam Trap Audit Tables
        if (section.table && section.table.headers.length >= 3) {
          const headersLower = section.table.headers.map((h) =>
            h.en.toLowerCase().trim()
          );

          // Case A: 4-column paired redundancy table (Wrong | Fix | Wrong | Fix)
          if (
            headersLower.length === 4 &&
            headersLower[0].includes("wrong") &&
            headersLower[1].includes("fix") &&
            headersLower[2].includes("wrong") &&
            headersLower[3].includes("fix")
          ) {
            section.table.rows.forEach((row, rIdx) => {
              const pairs: [number, number][] = [
                [0, 1],
                [2, 3],
              ];
              pairs.forEach(([wIdx, rCol], pIdx) => {
                const wrong = cellToString(row[wIdx]);
                const right = cellToString(row[rCol]);
                if (!wrong || !right) return;
                traps.push({
                  id: `trap:${key}#${section.id}:${rIdx}-${pIdx}`,
                  stageSlug: stage.slug,
                  stageNumber: stage.number,
                  stageTitle: stage.title,
                  lessonNumber: meta.number,
                  lessonSlug: meta.slug,
                  lessonTitle: lesson.title,
                  cefr: lesson.cefr,
                  sectionId: section.id,
                  sectionHeading: section.heading,
                  label: "Redundancy / Tautology",
                  wrong,
                  right,
                  href,
                });
                stageTraps++;
              });
            });
          } else if (headersLower.length === 3) {
            // Case B: 3-column audit table (Label | Wrong/Incorrect | Right/Correct)
            const wrongCol = headersLower.findIndex(
              (h) =>
                (h.includes("wrong") ||
                  h.includes("incorrect") ||
                  h.includes("common mistake")) &&
                !h.includes("what went wrong") &&
                !h.includes("forbidden")
            );
            const rightCol = headersLower.findIndex(
              (h) =>
                (h.includes("right") || h.includes("correct")) &&
                !h.includes("incorrect")
            );

            if (wrongCol !== -1 && rightCol !== -1 && wrongCol !== rightCol) {
              const labelCol = [0, 1, 2].find(
                (i) => i !== wrongCol && i !== rightCol
              )!;

              section.table.rows.forEach((row, rIdx) => {
                const label = cleanPrefix(cellToString(row[labelCol]));
                const wrong = cellToString(row[wrongCol]);
                const right = cellToString(row[rightCol]);
                if (!wrong || !right) return;

                traps.push({
                  id: `trap:${key}#${section.id}:${rIdx}`,
                  stageSlug: stage.slug,
                  stageNumber: stage.number,
                  stageTitle: stage.title,
                  lessonNumber: meta.number,
                  lessonSlug: meta.slug,
                  lessonTitle: lesson.title,
                  cefr: lesson.cefr,
                  sectionId: section.id,
                  sectionHeading: section.heading,
                  label: label || cleanPrefix(section.heading.en),
                  wrong,
                  right,
                  href,
                });
                stageTraps++;
              });
            }
          }
        }
      }
    }

    stages.push({
      slug: stage.slug,
      number: stage.number,
      levelLabel: stage.levelLabel,
      title: stage.title,
      formulaCount: stageFormulas,
      mistakeCount: stageMistakes,
      trapCount: stageTraps,
      chapters: stage.lessons.map((l) => ({
        number: l.number,
        slug: l.slug,
        title: l.title,
      })),
    });
  }

  return { formulas, mistakes, traps, stages };
}

export function getCheatSheetData(): CheatSheetVaultData {
  return buildCheatSheetFromSource(CURRICULUM_STAGES, LESSON_MAP);
}
