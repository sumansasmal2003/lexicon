import { NextResponse } from "next/server";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import Chapter from "@/models/Chapter";
import Writing from "@/models/Writing";
import type {
  ChapterOptionForBuilder,
  ClassBuilderBundle,
  ClassWritingCandidate,
} from "@/lib/paper-builder-types";
import type { TextbookWritingType } from "@/lib/textbook-types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type RawDoc = Record<string, any>;

function countWords(text: string): number {
  const t = text.trim();
  return t ? t.split(/\s+/).length : 0;
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ classLevel: string }> }
) {
  if (!isMongoConfigured()) {
    return NextResponse.json(
      { ok: false, error: "MONGODB_URI is not configured in .env.local" },
      { status: 503 }
    );
  }

  const { classLevel } = await context.params;
  const lvl = Number(classLevel);
  if (!Number.isInteger(lvl) || lvl < 1 || lvl > 12) {
    return NextResponse.json(
      { ok: false, error: "Invalid class level" },
      { status: 400 }
    );
  }

  try {
    await connectDB();

    const [chapterDocs, globalWritingDocs] = await Promise.all([
      Chapter.find({ classLevel: lvl })
        .sort({ chapterNumber: 1, createdAt: 1 })
        .lean(),
      Writing.find({}).sort({ createdAt: -1 }).limit(40).lean(),
    ]);

    const chapters: ChapterOptionForBuilder[] = [];
    const chapterWritings: ClassWritingCandidate[] = [];

    for (const ch of chapterDocs as RawDoc[]) {
      const chId = String(ch._id);
      const units = Array.isArray(ch.units) ? ch.units : [];
      let paragraphCount = 0;
      let wordCount = 0;
      let writingCount = 0;

      units.forEach((u: RawDoc, uIdx: number) => {
        const paras = Array.isArray(u.paragraphs) ? u.paragraphs : [];
        paragraphCount += paras.length;
        for (const p of paras) {
          wordCount += countWords(String(p.english ?? ""));
        }

        const wList = Array.isArray(u.writings) ? u.writings : [];
        writingCount += wList.length;

        wList.forEach((w: RawDoc, wIdx: number) => {
          chapterWritings.push({
            id: w._id ? String(w._id) : `cw-${chId}-${uIdx}-${wIdx}`,
            source: "chapter",
            chapterId: chId,
            chapterNumber:
              typeof ch.chapterNumber === "number"
                ? ch.chapterNumber
                : undefined,
            chapterTitle: String(ch.title ?? ""),
            unitTitle: String(u.title ?? `Unit ${uIdx + 1}`),
            type: (w.type ?? "PARAGRAPH") as TextbookWritingType,
            question: String(w.question ?? ""),
            data: w.data
              ? {
                  hints: Array.isArray(w.data.hints)
                    ? w.data.hints.map(String)
                    : undefined,
                  wordLimit: w.data.wordLimit
                    ? String(w.data.wordLimit)
                    : undefined,
                  passage: w.data.passage ? String(w.data.passage) : undefined,
                  characters: Array.isArray(w.data.characters)
                    ? w.data.characters.map(String)
                    : undefined,
                  setting: w.data.setting ? String(w.data.setting) : undefined,
                  senderName: w.data.senderName
                    ? String(w.data.senderName)
                    : undefined,
                  senderAddress: w.data.senderAddress
                    ? String(w.data.senderAddress)
                    : undefined,
                  date: w.data.date ? String(w.data.date) : undefined,
                  receiverAddress: w.data.receiverAddress
                    ? String(w.data.receiverAddress)
                    : undefined,
                  subject: w.data.subject ? String(w.data.subject) : undefined,
                  salutation: w.data.salutation
                    ? String(w.data.salutation)
                    : undefined,
                  closing: w.data.closing ? String(w.data.closing) : undefined,
                }
              : undefined,
            modelAnswer: w.modelAnswer ? String(w.modelAnswer) : undefined,
          });
        });
      });

      chapters.push({
        id: chId,
        classLevel: Number(ch.classLevel),
        chapterNumber:
          typeof ch.chapterNumber === "number" ? ch.chapterNumber : undefined,
        title: String(ch.title ?? "Untitled Chapter"),
        author: ch.author ? String(ch.author) : undefined,
        unitCount: units.length,
        paragraphCount,
        wordCount,
        writingCount,
      });
    }

    const globalWritings: ClassWritingCandidate[] = (
      globalWritingDocs as RawDoc[]
    ).map((w, idx) => ({
      id: w._id ? String(w._id) : `gw-${idx}`,
      source: "global",
      title: w.title ? String(w.title) : undefined,
      type: (w.type ?? "PARAGRAPH") as TextbookWritingType,
      question: String(w.question ?? ""),
      data: w.data
        ? {
            hints: Array.isArray(w.data.hints)
              ? w.data.hints.map(String)
              : undefined,
            wordLimit: w.data.wordLimit ? String(w.data.wordLimit) : undefined,
            passage: w.data.passage ? String(w.data.passage) : undefined,
          }
        : undefined,
      modelAnswer: w.modelAnswer ? String(w.modelAnswer) : undefined,
    }));

    const payload: ClassBuilderBundle = {
      classLevel: lvl,
      chapters,
      chapterWritings,
      globalWritings,
    };

    return NextResponse.json({ ok: true, ...payload });
  } catch (err) {
    console.error("[Paper Builder Class Fetch Error]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : "Failed to load class chapters and writings.",
      },
      { status: 500 }
    );
  }
}
