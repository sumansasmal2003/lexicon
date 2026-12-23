import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { getGrammarStatusFromDb } from "@/lib/grammar-db";
import { getWritingStatusFromDb } from "@/lib/writing-db";
import { getTextbooksHubData } from "@/lib/textbooks";
import { getAiProviderStatus } from "@/lib/ai";
import { getBengaliPdfFontStatus } from "@/lib/test-paper-pdf";
import { getRateLimitBackendStatus } from "@/lib/rate-limit";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import TestPaper from "@/models/TestPaper";
import DeviceUser from "@/models/DeviceUser";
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
  let deviceUserCount = 0;
  if (isMongoConfigured()) {
    try {
      await connectDB();
      const [docs, userCount] = await Promise.all([
        TestPaper.find({}).sort({ createdAt: -1 }).limit(20).lean(),
        DeviceUser.countDocuments(),
      ]);
      deviceUserCount = userCount;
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
      deviceUserCount={deviceUserCount}
      ai={getAiProviderStatus()}
      bengaliPdf={getBengaliPdfFontStatus()}
      rateLimit={getRateLimitBackendStatus()}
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
