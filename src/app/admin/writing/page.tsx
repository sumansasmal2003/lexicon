import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { getWritingStatusFromDb } from "@/lib/writing-db";
import { isAdminProtected } from "@/lib/admin-auth";
import { WritingSyncStudio } from "@/components/admin/WritingSyncStudio";
import { TextbookLoadingSkeleton } from "@/components/textbooks/TextbookLoadingSkeleton";

export const metadata: Metadata = {
  title: "Admin — Writing Database Studio",
  description:
    "Auto-seed, monitor, sync, and live-edit all 4 categories, 16 writing guides, and 96 model pieces stored in MongoDB.",
};

async function WritingAdminContent() {
  await connection();
  const status = await getWritingStatusFromDb();
  return (
    <WritingSyncStudio
      initialStatus={status}
      adminProtected={isAdminProtected()}
    />
  );
}

export default function AdminWritingPage() {
  return (
    <Suspense
      fallback={
        <TextbookLoadingSkeleton
          cards={4}
          title="Checking MongoDB writing sync status..."
        />
      }
    >
      <WritingAdminContent />
    </Suspense>
  );
}
