import { Suspense } from "react";
import { connection } from "next/server";
import { getGrammarStagesFromDb } from "@/lib/grammar-db";
import { HomePageClient } from "@/components/HomePageClient";
import { CURRICULUM_STAGES } from "@/curriculum/meta";

async function HomeContent() {
  await connection();
  const res = await getGrammarStagesFromDb();
  return (
    <HomePageClient
      initialStages={res.stages}
      initialSource={res.source}
    />
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <HomePageClient
          initialStages={CURRICULUM_STAGES}
          initialSource="local-fallback"
        />
      }
    >
      <HomeContent />
    </Suspense>
  );
}
