import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { getGrammarStatusFromDb } from "@/lib/grammar-db";
import { isAdminProtected } from "@/lib/admin-auth";
import { GrammarSyncStudio } from "@/components/admin/GrammarSyncStudio";
import { TextbookLoadingSkeleton } from "@/components/textbooks/TextbookLoadingSkeleton";

export const metadata: Metadata = {
  title: "Admin — Grammar Database Studio",
  description:
    "Auto-seed, monitor, sync, and live-edit all 7 stages and 60 bilingual English grammar chapters stored in MongoDB.",
};

async function GrammarAdminContent() {
  await connection();
  const status = await getGrammarStatusFromDb();
  return (
    <GrammarSyncStudio
      initialStatus={status}
      adminProtected={isAdminProtected()}
    />
  );
}

export default function AdminGrammarPage() {
  return (
    <Suspense
      fallback={
        <TextbookLoadingSkeleton
          cards={4}
          title="Checking MongoDB grammar sync status..."
        />
      }
    >
      <GrammarAdminContent />
    </Suspense>
  );
}
