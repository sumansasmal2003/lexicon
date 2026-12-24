import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { getGrammarStagesFromDb } from "@/lib/grammar-db";
import { getWritingHubFromDb } from "@/lib/writing-db";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import Chapter from "@/models/Chapter";
import ClassInfo from "@/models/ClassInfo";
import { getSiteUrl } from "@/lib/site-config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const baseUrl = getSiteUrl();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/checker`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/dictionary`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/labs`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/writing`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/writing/book`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/book`, lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/textbooks`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/mock-test`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/cheatsheet`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/mistakes`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ];

  const [grammarRes, writingRes] = await Promise.all([
    getGrammarStagesFromDb().catch(() => null),
    getWritingHubFromDb().catch(() => null),
  ]);

  const lessonRoutes: MetadataRoute.Sitemap = (grammarRes?.stages ?? []).flatMap((stage) =>
    stage.lessons.map((lesson) => ({
      url: `${baseUrl}/lessons/${stage.slug}/${lesson.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }))
  );

  const writingRoutes: MetadataRoute.Sitemap = (writingRes?.guides ?? []).map((guide) => ({
    url: `${baseUrl}/writing/${guide.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const textbookRoutes: MetadataRoute.Sitemap = [];
  if (isMongoConfigured()) {
    try {
      await connectDB();
      const [classes, chapters] = await Promise.all([
        ClassInfo.find({}, { classLevel: 1 }).lean(),
        Chapter.find({}, { _id: 1, updatedAt: 1 }).lean(),
      ]);
      for (const c of classes) {
        if (c.classLevel) {
          textbookRoutes.push({
            url: `${baseUrl}/textbooks/class/${c.classLevel}`,
            lastModified: now,
            changeFrequency: "weekly",
            priority: 0.75,
          });
        }
      }
      for (const ch of chapters) {
        textbookRoutes.push({
          url: `${baseUrl}/textbooks/chapter/${String(ch._id)}`,
          lastModified: ch.updatedAt ? new Date(ch.updatedAt) : now,
          changeFrequency: "weekly",
          priority: 0.7,
        });
      }
    } catch {
      // Safe fallback during offline build
    }
  }

  return [...staticRoutes, ...lessonRoutes, ...writingRoutes, ...textbookRoutes];
}
