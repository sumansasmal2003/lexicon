import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { getTextbooksHubData } from "@/lib/textbooks";
import { isAdminProtected } from "@/lib/admin-auth";
import { TextbookCrudStudio } from "@/components/admin/TextbookCrudStudio";
import { TextbookLoadingSkeleton } from "@/components/textbooks/TextbookLoadingSkeleton";

export const metadata: Metadata = {
  title: "Admin — Textbook Class & Chapter Manager",
  description:
    "Create, edit, and organize Class 1–12 English textbook covers, chapters, units, and bilingual English + Bengali passages in MongoDB.",
};

async function TextbookAdminContent() {
  await connection();
  const hub = await getTextbooksHubData();
  return (
    <TextbookCrudStudio
      mongoConnected={hub.connected}
      mongoError={hub.error}
      adminProtected={isAdminProtected()}
    />
  );
}

export default function AdminTextbooksPage() {
  return (
    <Suspense
      fallback={
        <TextbookLoadingSkeleton
          cards={4}
          title="Loading Textbook CRUD Studio..."
        />
      }
    >
      <TextbookAdminContent />
    </Suspense>
  );
}
