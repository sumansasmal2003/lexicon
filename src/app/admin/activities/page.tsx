import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { getTextbooksHubData } from "@/lib/textbooks";
import { isAiConfigured } from "@/lib/ai";
import { isAdminProtected } from "@/lib/admin-auth";
import { ActivityAdminStudio } from "@/components/admin/ActivityAdminStudio";
import { TextbookLoadingSkeleton } from "@/components/textbooks/TextbookLoadingSkeleton";

export const metadata: Metadata = {
  title: "Admin — Textbook Activity Bulk Uploader | Lexicon",
  description:
    "Upload multiple textbook activity screenshots, auto-extract questions & chapter-grounded answers with Gemini AI Vision OCR, assign to target units, and save to MongoDB.",
};

async function AdminActivitiesContent() {
  await connection();
  const hub = await getTextbooksHubData();

  return (
    <ActivityAdminStudio
      classes={hub.classes}
      mongoConnected={hub.connected}
      mongoError={hub.error}
      aiConfigured={isAiConfigured()}
      adminProtected={isAdminProtected()}
    />
  );
}

export default function AdminActivitiesPage() {
  return (
    <Suspense
      fallback={
        <TextbookLoadingSkeleton
          cards={4}
          title="Loading Admin Activity Studio..."
        />
      }
    >
      <AdminActivitiesContent />
    </Suspense>
  );
}
