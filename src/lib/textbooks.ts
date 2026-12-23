import mongoose from "mongoose";
import { connectDB, isMongoConfigured } from "./mongodb";
import ClassInfo from "@/models/ClassInfo";
import Chapter from "@/models/Chapter";
import Writing from "@/models/Writing";
import TestPaper from "@/models/TestPaper";
import type {
  SerializedActivity,
  SerializedChapter,
  SerializedChapterSummary,
  SerializedClassOverview,
  SerializedContentBlock,
  SerializedDbWriting,
  SerializedDbWritingData,
  SerializedQuestion,
  SerializedTestPaper,
  SerializedTestPaperSummary,
  SerializedTestSection,
  SerializedUnit,
  TextbookActivityType,
  TextbookWritingType,
  TextbooksHubPayload,
} from "./textbook-types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type RawDoc = Record<string, any>;

function idStr(doc: RawDoc | undefined, fallback: string): string {
  if (!doc) return fallback;
  if (doc._id) return String(doc._id);
  if (doc.id) return String(doc.id);
  return fallback;
}

function serializeWritingData(raw: RawDoc | undefined): SerializedDbWritingData | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  return {
    hints: Array.isArray(raw.hints) ? raw.hints.map(String) : undefined,
    wordLimit: raw.wordLimit ? String(raw.wordLimit) : undefined,
    passage: raw.passage ? String(raw.passage) : undefined,
    familyMembers: Array.isArray(raw.familyMembers)
      ? raw.familyMembers.map((m: RawDoc, idx: number) => ({
          id: idStr(m, `fm-${idx}`),
          parentId: m.parentId ? String(m.parentId) : undefined,
          partnerId: m.partnerId ? String(m.partnerId) : undefined,
          name: String(m.name ?? ""),
          relation: m.relation ? String(m.relation) : undefined,
          details: m.details ? String(m.details) : undefined,
        }))
      : undefined,
    characters: Array.isArray(raw.characters) ? raw.characters.map(String) : undefined,
    setting: raw.setting ? String(raw.setting) : undefined,
    senderName: raw.senderName ? String(raw.senderName) : undefined,
    senderAddress: raw.senderAddress ? String(raw.senderAddress) : undefined,
    date: raw.date ? String(raw.date) : undefined,
    receiverAddress: raw.receiverAddress ? String(raw.receiverAddress) : undefined,
    subject: raw.subject ? String(raw.subject) : undefined,
    salutation: raw.salutation ? String(raw.salutation) : undefined,
    closing: raw.closing ? String(raw.closing) : undefined,
  };
}

function serializeWriting(raw: RawDoc, idx: number): SerializedDbWriting {
  return {
    id: idStr(raw, `w-${idx}`),
    title: raw.title ? String(raw.title) : undefined,
    type: (raw.type ?? "PARAGRAPH") as TextbookWritingType,
    question: String(raw.question ?? ""),
    data: serializeWritingData(raw.data),
    modelAnswer: raw.modelAnswer ? String(raw.modelAnswer) : undefined,
  };
}

function serializeQuestion(raw: RawDoc, idx: number): SerializedQuestion {
  return {
    id: idStr(raw, `q-${idx}`),
    text: String(raw.text ?? ""),
    options: Array.isArray(raw.options) ? raw.options.map(String) : [],
    correctAnswer: String(raw.correctAnswer ?? ""),
    isTrue: typeof raw.isTrue === "boolean" ? raw.isTrue : undefined,
    supportingStatement: raw.supportingStatement
      ? String(raw.supportingStatement)
      : undefined,
    leftItem: raw.leftItem !== undefined && raw.leftItem !== null ? String(raw.leftItem) : undefined,
    rightItem: raw.rightItem !== undefined && raw.rightItem !== null ? String(raw.rightItem) : undefined,
  };
}

function serializeActivity(raw: RawDoc, idx: number): SerializedActivity {
  return {
    id: idStr(raw, `act-${idx}`),
    type: (raw.type ?? "QA") as TextbookActivityType,
    instruction: String(raw.instruction ?? "Answer the following questions:"),
    columnHeaders: Array.isArray(raw.columnHeaders)
      ? raw.columnHeaders.map(String)
      : [],
    questions: Array.isArray(raw.questions)
      ? raw.questions.map((q: RawDoc, qi: number) => serializeQuestion(q, qi))
      : [],
  };
}

function serializeUnit(raw: RawDoc, idx: number): SerializedUnit {
  const paragraphs: SerializedContentBlock[] = Array.isArray(raw.paragraphs)
    ? raw.paragraphs.map((p: RawDoc, pi: number) => ({
        id: idStr(p, `p-${idx}-${pi}`),
        english: String(p.english ?? ""),
        bengali: String(p.bengali ?? ""),
        image: p.image ? String(p.image) : undefined,
      }))
    : [];

  const activities: SerializedActivity[] = Array.isArray(raw.activities)
    ? raw.activities.map((a: RawDoc, ai: number) => serializeActivity(a, ai))
    : [];

  const writings: SerializedDbWriting[] = Array.isArray(raw.writings)
    ? raw.writings.map((w: RawDoc, wi: number) => serializeWriting(w, wi))
    : [];

  return {
    id: idStr(raw, `unit-${idx}`),
    title: String(raw.title ?? `Unit ${idx + 1}`),
    paragraphs,
    activities,
    writings,
  };
}

function serializeChapterSummary(raw: RawDoc): SerializedChapterSummary {
  const units = Array.isArray(raw.units) ? raw.units : [];
  let paragraphCount = 0;
  let activityCount = 0;
  let writingCount = 0;

  for (const u of units) {
    paragraphCount += Array.isArray(u.paragraphs) ? u.paragraphs.length : 0;
    activityCount += Array.isArray(u.activities) ? u.activities.length : 0;
    writingCount += Array.isArray(u.writings) ? u.writings.length : 0;
  }

  return {
    id: String(raw._id),
    classLevel: Number(raw.classLevel),
    chapterNumber:
      typeof raw.chapterNumber === "number" ? raw.chapterNumber : undefined,
    title: String(raw.title ?? "Untitled Chapter"),
    author: raw.author ? String(raw.author) : undefined,
    coverImage: raw.coverImage ? String(raw.coverImage) : undefined,
    unitCount: units.length,
    paragraphCount,
    activityCount,
    writingCount,
  };
}

function serializeTestPaperSummary(raw: RawDoc): SerializedTestPaperSummary {
  const sections = Array.isArray(raw.sections) ? raw.sections : [];
  let questionCount = 0;
  for (const s of sections) {
    const groups = Array.isArray(s.groups) ? s.groups : [];
    for (const g of groups) {
      questionCount += Array.isArray(g.questions) ? g.questions.length : 0;
    }
  }
  return {
    id: String(raw._id),
    title: String(raw.title ?? "Untitled Test Paper"),
    classLevel: String(raw.classLevel ?? ""),
    totalMarks: Number(raw.totalMarks ?? 0),
    time: String(raw.time ?? "45 mins"),
    sectionCount: sections.length,
    questionCount,
  };
}

function parseClassNumber(val: unknown): number | null {
  if (typeof val === "number" && Number.isFinite(val)) return val;
  if (typeof val === "string") {
    const m = val.match(/\d+/);
    if (m) return Number(m[0]);
  }
  return null;
}

export async function getTextbooksHubData(): Promise<TextbooksHubPayload> {
  if (!isMongoConfigured()) {
    return {
      connected: false,
      error: "MONGODB_URI is not configured in .env.local",
      classes: [],
      globalWritings: [],
    };
  }

  try {
    await connectDB();

    const [classInfos, chapters, testPapers, writings] =
      await Promise.all([
        ClassInfo.find({}).sort({ classLevel: 1 }).lean(),
        Chapter.find({})
          .select("classLevel chapterNumber title units")
          .lean(),
        TestPaper.find({}).select("classLevel title").lean(),
        Writing.find({}).sort({ createdAt: -1 }).lean(),
      ]);

    const classMap = new Map<number, SerializedClassOverview>();

    const ensureClass = (lvl: number) => {
      if (!classMap.has(lvl)) {
        classMap.set(lvl, {
          classLevel: lvl,
          chapterCount: 0,
          unitCount: 0,
          activityCount: 0,
          writingCount: 0,
          testPaperCount: 0,
        });
      }
      return classMap.get(lvl)!;
    };

    for (const ci of classInfos as RawDoc[]) {
      const entry = ensureClass(Number(ci.classLevel));
      if (ci.coverImage) entry.coverImage = String(ci.coverImage);
    }

    for (const ch of chapters as RawDoc[]) {
      const lvl = Number(ch.classLevel);
      if (!Number.isFinite(lvl)) continue;
      const entry = ensureClass(lvl);
      entry.chapterCount++;
      const units = Array.isArray(ch.units) ? ch.units : [];
      entry.unitCount += units.length;
      for (const u of units) {
        entry.activityCount += Array.isArray(u.activities)
          ? u.activities.length
          : 0;
        entry.writingCount += Array.isArray(u.writings) ? u.writings.length : 0;
      }
    }

    for (const tp of testPapers as RawDoc[]) {
      const lvl = parseClassNumber(tp.classLevel);
      if (lvl === null) continue;
      const entry = ensureClass(lvl);
      entry.testPaperCount++;
    }

    const classes = Array.from(classMap.values()).sort(
      (a, b) => a.classLevel - b.classLevel
    );


    const globalWritings: SerializedDbWriting[] = (writings as RawDoc[]).map(
      (w, wi) => serializeWriting(w, wi)
    );

    return {
      connected: true,
      classes,
      globalWritings,
    };
  } catch (err) {
    console.error("[MongoDB Textbooks Hub Error]", err);
    return {
      connected: false,
      error:
        err instanceof Error
          ? err.message
          : "Failed to connect to MongoDB database.",
      classes: [],
      globalWritings: [],
    };
  }
}

export async function getClassBundle(classLevel: number): Promise<{
  connected: boolean;
  error?: string;
  classInfo: { classLevel: number; coverImage?: string } | null;
  chapters: SerializedChapterSummary[];
  testPapers: SerializedTestPaperSummary[];
}> {
  if (!isMongoConfigured()) {
    return {
      connected: false,
      error: "MONGODB_URI is not configured in .env.local",
      classInfo: null,
      chapters: [],
      testPapers: [],
    };
  }

  try {
    await connectDB();

    const [ciDoc, chapterDocs, tpDocs] = await Promise.all([
      ClassInfo.findOne({ classLevel }).lean(),
      Chapter.find({ classLevel })
        .sort({ chapterNumber: 1, createdAt: 1 })
        .lean(),
      // TestPaper.classLevel is stored as String (e.g. "10" or "Class 10") — match safely
      TestPaper.find({
        classLevel: {
          $in: [
            String(classLevel),
            `Class ${classLevel}`,
            `class ${classLevel}`,
          ],
        },
      })
        .sort({ createdAt: -1 })
        .lean(),
    ]);

    const ciRaw = ciDoc as RawDoc | null;
    const chapters = (chapterDocs as RawDoc[]).map(serializeChapterSummary);
    const testPapers = (tpDocs as RawDoc[]).map(serializeTestPaperSummary);

    return {
      connected: true,
      classInfo: ciRaw
        ? {
            classLevel: Number(ciRaw.classLevel),
            coverImage: ciRaw.coverImage ? String(ciRaw.coverImage) : undefined,
          }
        : chapters.length > 0 || testPapers.length > 0
          ? { classLevel }
          : null,
      chapters,
      testPapers,
    };
  } catch (err) {
    console.error("[MongoDB Class Bundle Error]", err);
    return {
      connected: false,
      error:
        err instanceof Error ? err.message : "Failed to load class content.",
      classInfo: null,
      chapters: [],
      testPapers: [],
    };
  }
}

export async function getChapterDetail(id: string): Promise<{
  connected: boolean;
  error?: string;
  chapter: SerializedChapter | null;
  classChapters: { id: string; title: string; chapterNumber?: number }[];
  prevChapter: { id: string; title: string; chapterNumber?: number } | null;
  nextChapter: { id: string; title: string; chapterNumber?: number } | null;
}> {
  if (!isMongoConfigured()) {
    return {
      connected: false,
      error: "MONGODB_URI is not configured in .env.local",
      chapter: null,
      classChapters: [],
      prevChapter: null,
      nextChapter: null,
    };
  }

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return {
      connected: true,
      chapter: null,
      classChapters: [],
      prevChapter: null,
      nextChapter: null,
    };
  }

  try {
    await connectDB();
    const doc = (await Chapter.findById(id).lean()) as RawDoc | null;
    if (!doc) {
      return {
        connected: true,
        chapter: null,
        classChapters: [],
        prevChapter: null,
        nextChapter: null,
      };
    }

    const summary = serializeChapterSummary(doc);
    const chapter: SerializedChapter = {
      ...summary,
      units: Array.isArray(doc.units)
        ? doc.units.map((u: RawDoc, idx: number) => serializeUnit(u, idx))
        : [],
    };

    // Fetch siblings in the same class for Prev / Next pagination
    const siblings = (await Chapter.find({ classLevel: chapter.classLevel })
      .select("title chapterNumber")
      .sort({ chapterNumber: 1, createdAt: 1 })
      .lean()) as RawDoc[];

    const idx = siblings.findIndex((s) => String(s._id) === chapter.id);
    const prevDoc = idx > 0 ? siblings[idx - 1] : null;
    const nextDoc =
      idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null;

    const classChapters = siblings.map((s) => ({
      id: String(s._id),
      title: String(s.title ?? ""),
      chapterNumber:
        typeof s.chapterNumber === "number" ? s.chapterNumber : undefined,
    }));

    return {
      connected: true,
      chapter,
      classChapters,
      prevChapter: prevDoc
        ? {
            id: String(prevDoc._id),
            title: String(prevDoc.title ?? ""),
            chapterNumber:
              typeof prevDoc.chapterNumber === "number"
                ? prevDoc.chapterNumber
                : undefined,
          }
        : null,
      nextChapter: nextDoc
        ? {
            id: String(nextDoc._id),
            title: String(nextDoc.title ?? ""),
            chapterNumber:
              typeof nextDoc.chapterNumber === "number"
                ? nextDoc.chapterNumber
                : undefined,
          }
        : null,
    };
  } catch (err) {
    console.error("[MongoDB Chapter Detail Error]", err);
    return {
      connected: false,
      error: err instanceof Error ? err.message : "Failed to load chapter.",
      chapter: null,
      classChapters: [],
      prevChapter: null,
      nextChapter: null,
    };
  }
}

export async function getTestPaperDetail(id: string): Promise<{
  connected: boolean;
  error?: string;
  paper: SerializedTestPaper | null;
}> {
  if (!isMongoConfigured()) {
    return {
      connected: false,
      error: "MONGODB_URI is not configured in .env.local",
      paper: null,
    };
  }

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return { connected: true, paper: null };
  }

  try {
    await connectDB();
    const doc = (await TestPaper.findById(id).lean()) as RawDoc | null;
    if (!doc) return { connected: true, paper: null };

    const summary = serializeTestPaperSummary(doc);
    const sections: SerializedTestSection[] = Array.isArray(doc.sections)
      ? doc.sections.map((s: RawDoc, si: number) => ({
          id: s.id ? String(s.id) : `sec-${si}`,
          type: (s.type ?? "SEEN") as SerializedTestSection["type"],
          title: String(s.title ?? `Section ${si + 1}`),
          contentId: s.contentId ? String(s.contentId) : undefined,
          customText: s.customText ? String(s.customText) : undefined,
          groups: Array.isArray(s.groups)
            ? s.groups.map((g: RawDoc, gi: number) => ({
                id: g.id ? String(g.id) : `grp-${si}-${gi}`,
                type: String(g.type ?? "MCQ"),
                instruction: g.instruction ? String(g.instruction) : undefined,
                passage: g.passage ? String(g.passage) : undefined,
                questions: Array.isArray(g.questions)
                  ? g.questions.map((q: RawDoc) => ({
                      text: String(q.text ?? ""),
                      marks: Number(q.marks ?? 1),
                      options: Array.isArray(q.options)
                        ? q.options.map(String)
                        : [],
                      correctAnswer: q.correctAnswer
                        ? String(q.correctAnswer)
                        : undefined,
                      explanation: q.explanation
                        ? String(q.explanation)
                        : undefined,
                    }))
                  : [],
              }))
            : [],
        }))
      : [];

    const scopeChapterIds = Array.isArray(doc.scope?.selectedChapterIds)
      ? doc.scope.selectedChapterIds.map(String)
      : [];

    return {
      connected: true,
      paper: {
        ...summary,
        sections,
        scopeChapterIds,
      },
    };
  } catch (err) {
    console.error("[MongoDB TestPaper Detail Error]", err);
    return {
      connected: false,
      error: err instanceof Error ? err.message : "Failed to load test paper.",
      paper: null,
    };
  }
}
