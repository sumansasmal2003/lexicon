import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { getGrammarStatusFromDb } from "@/lib/grammar-db";
import { getWritingStatusFromDb } from "@/lib/writing-db";
import { getTextbooksHubData } from "@/lib/textbooks";
import { getAiProviderStatus } from "@/lib/ai";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import TestPaper from "@/models/TestPaper";
import {
  AdminDashboardHub,
  type AdminSavedPaperItem,
} from "@/components/admin/AdminDashboardHub";
import { TextbookLoadingSkeleton } from "@/components/textbooks/TextbookLoadingSkeleton";

export const metadata: Metadata = {
  title: "Admin Command Center",
  description:
    "Unified admin hub for Lexicon MongoDB Grammar DB, Writing DB, Activity OCR, Question Papers, and Gemini AI status.",
};

async function AdminHubContent() {
  await connection();
  const [grammar, writing, hub] = await Promise.all([
    getGrammarStatusFromDb(),
    getWritingStatusFromDb(),
    getTextbooksHubData(),
  ]);

  let papers: AdminSavedPaperItem[] = [];
  if (isMongoConfigured()) {
    try {
      await connectDB();
      const docs = await TestPaper.find({})
        .sort({ createdAt: -1 })
        .limit(20)
        .lean();
      papers = docs.map((d) => ({
        id: String(d._id),
        title: String(d.title ?? "Untitled Paper"),
        classLevel: String(d.classLevel ?? ""),
        totalMarks: Number(d.totalMarks ?? 0),
        time: String(d.time ?? ""),
        createdAt: d.createdAt ? new Date(d.createdAt).toISOString() : undefined,
      }));
    } catch {
      papers = [];
    }
  }

  const chapterCount = hub.classes.reduce((s, c) => s + c.chapterCount, 0);

  return (
    <AdminDashboardHub
      grammar={grammar}
      writing={writing}
      mongoConnected={hub.connected || grammar.connected}
      classCount={hub.classes.length}
      chapterCount={chapterCount}
      initialPapers={papers}
      ai={getAiProviderStatus()}
    />
  );
}

export default function AdminIndexPage() {
  return (
    <Suspense
      fallback={
        <TextbookLoadingSkeleton
          cards={4}
          title="Loading Admin Command Center..."
        />
      }
    >
      <AdminHubContent />
    </Suspense>
  );
}
