import { CURRICULUM_STAGES, LESSON_MAP } from "./registry";
import type { LessonContent, StageDefinition } from "./types";
import type { ExamBankData, ExamQuestion, ExamStageMeta } from "./exam-types";

export function buildExamBankFromSource(
  stagesInput: StageDefinition[],
  lessonMap: Record<string, LessonContent>
): ExamBankData {
  const questions: ExamQuestion[] = [];
  const stages: ExamStageMeta[] = [];

  for (const stage of stagesInput) {
    let stageQuestionCount = 0;

    for (const meta of stage.lessons) {
      const lessonKey = `${stage.slug}/${meta.slug}`;
      const lesson = lessonMap[lessonKey];
      if (!lesson || !lesson.drill?.length) continue;

      for (const q of lesson.drill) {
        questions.push({
          id: q.id,
          lessonKey,
          stageSlug: stage.slug,
          stageNumber: stage.number,
          stageTitle: stage.title,
          lessonNumber: meta.number,
          lessonSlug: meta.slug,
          lessonTitle: lesson.title,
          cefr: lesson.cefr,
          prompt: q.prompt,
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation,
        });
        stageQuestionCount++;
      }
    }

    stages.push({
      slug: stage.slug,
      number: stage.number,
      levelLabel: stage.levelLabel,
      title: stage.title,
      questionCount: stageQuestionCount,
    });
  }

  return {
    questions,
    stages,
    totalQuestions: questions.length,
  };
}

export function getExamBankData(): ExamBankData {
  return buildExamBankFromSource(CURRICULUM_STAGES, LESSON_MAP);
}
