import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { isMongoConfigured } from "@/lib/mongodb";
import { isAdminProtected } from "@/lib/admin-auth";
import { DeviceUsersStudio } from "@/components/admin/DeviceUsersStudio";
import { TextbookLoadingSkeleton } from "@/components/textbooks/TextbookLoadingSkeleton";

export const metadata: Metadata = {
  title: "Admin — Synced Device Users",
  description:
    "Inspect synced Lexicon device user profiles, study streaks, completion counts, and SM-2 queues stored in MongoDB.",
};

async function DeviceUsersAdminContent() {
  await connection();
  return (
    <DeviceUsersStudio
      mongoConnected={isMongoConfigured()}
      adminProtected={isAdminProtected()}
    />
  );
}

export default function AdminUsersPage() {
  return (
    <Suspense
      fallback={
        <TextbookLoadingSkeleton
          cards={4}
          title="Loading Synced Device Users..."
        />
      }
    >
      <DeviceUsersAdminContent />
    </Suspense>
  );
}
