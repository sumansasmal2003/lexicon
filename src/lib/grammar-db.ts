import { createHash } from "crypto";
import { connectDB, isMongoConfigured } from "./mongodb";
import GrammarStage from "@/models/GrammarStage";
import GrammarLesson from "@/models/GrammarLesson";
import { CURRICULUM_STAGES, LESSON_MAP } from "@/curriculum/registry";
import {
  calculateLessonReadingTime,
  getLessonReadingTimes,
} from "@/curriculum/reading-time";
import { buildExamBankFromSource } from "@/curriculum/exam-data";
import { buildCheatSheetFromSource } from "@/curriculum/cheatsheet-data";
import {
  buildBookDataFromSource,
  type BookExportData,
} from "@/curriculum/book-data";
import {
  buildSearchIndexFromSource,
  getSearchIndexStatsFromIndex,
  searchIndexItems,
  type SearchFilterTab,
  type SearchIndexItem,
  type SearchResponse,
} from "@/curriculum/search-index";
import type {
  LessonContent,
  LessonMeta,
  LessonSection,
  LocalizedText,
  PracticeQuestion,
  StageDefinition,
  StageSlug,
} from "@/curriculum/types";
import type { ExamBankData } from "@/curriculum/exam-types";
import type { CheatSheetVaultData } from "@/curriculum/cheatsheet-types";
import type {
  GrammarDataSource,
  GrammarDbStatus,
  GrammarStageBreakdown,
  GrammarSyncMode,
  GrammarSyncResult,
} from "./grammar-types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type RawDoc = Record<string, any>;

interface GrammarMemoryCache {
  seededOnce: boolean;
  seedPromise: Promise<void> | null;
  searchIndex: SearchIndexItem[] | null;
  searchIndexSource: GrammarDataSource | null;
  builtAt: number;
}

declare global {
  var _lexiconGrammarCache: GrammarMemoryCache | undefined;
}

const CACHE_TTL_MS = 5 * 60_000;

const memCache: GrammarMemoryCache =
  globalThis._lexiconGrammarCache ??
  (globalThis._lexiconGrammarCache = {
    seededOnce: false,
    seedPromise: null,
    searchIndex: null,
    searchIndexSource: null,
    builtAt: 0,
  });

export function invalidateGrammarCache() {
  memCache.searchIndex = null;
  memCache.searchIndexSource = null;
  memCache.builtAt = 0;
  memCache.seededOnce = false;
}

export function computeLessonContentHash(lesson: {
  title: LocalizedText;
  subtitle: LocalizedText;
  cefr: string;
  sections: LessonSection[];
  drill: PracticeQuestion[];
}): string {
  const payload = JSON.stringify({
    title: lesson.title,
    subtitle: lesson.subtitle,
    cefr: lesson.cefr,
    sections: lesson.sections ?? [],
    drill: lesson.drill ?? [],
  });
  return createHash("sha256").update(payload, "utf8").digest("hex");
}

function getLocalSeedEntries() {
  const stages = CURRICULUM_STAGES.map((stage, sIdx) => ({
    slug: stage.slug,
    number: stage.number,
    order: sIdx + 1,
    levelLabel: stage.levelLabel,
    title: { en: stage.title.en, bn: stage.title.bn },
    description: { en: stage.description.en, bn: stage.description.bn },
    lessonCount: stage.lessons.length,
  }));

  const lessons: {
    key: string;
    stage: StageSlug;
    slug: string;
    number: string;
    order: number;
    cefr: string;
    title: LocalizedText;
    subtitle: LocalizedText;
    readTime: string;
    readTimes: { en: number; bn: number; both: number };
    sections: LessonSection[];
    drill: PracticeQuestion[];
    sectionCount: number;
    drillCount: number;
    contentHash: string;
  }[] = [];

  let globalOrder = 1;
  for (const stage of CURRICULUM_STAGES) {
    for (const meta of stage.lessons) {
      const key = `${stage.slug}/${meta.slug}`;
      const full = LESSON_MAP[key];
      if (!full) continue;
      const readTimes = meta.readTimes ?? getLessonReadingTimes(full);
      lessons.push({
        key,
        stage: stage.slug,
        slug: meta.slug,
        number: meta.number,
        order: globalOrder++,
        cefr: full.cefr,
        title: { en: full.title.en, bn: full.title.bn },
        subtitle: { en: full.subtitle.en, bn: full.subtitle.bn },
        readTime: `${readTimes.both} min`,
        readTimes,
        sections: full.sections ?? [],
        drill: full.drill ?? [],
        sectionCount: full.sections?.length ?? 0,
        drillCount: full.drill?.length ?? 0,
        contentHash: computeLessonContentHash(full),
      });
    }
  }

  return { stages, lessons };
}

function serializeDbLesson(doc: RawDoc): LessonContent {
  const readTimes = doc.readTimes ?? { en: 15, bn: 15, both: 15 };
  return {
    number: String(doc.number),
    slug: String(doc.slug),
    stage: String(doc.stage) as StageSlug,
    cefr: String(doc.cefr ?? "A1"),
    title: {
      en: String(doc.title?.en ?? ""),
      bn: String(doc.title?.bn ?? ""),
    },
    subtitle: {
      en: String(doc.subtitle?.en ?? ""),
      bn: String(doc.subtitle?.bn ?? ""),
    },
    readTime: String(doc.readTime ?? `${readTimes.both} min read`),
    sections: Array.isArray(doc.sections) ? (doc.sections as LessonSection[]) : [],
    drill: Array.isArray(doc.drill) ? (doc.drill as PracticeQuestion[]) : [],
  };
}

function assembleStagesFromDb(
  stageDocs: RawDoc[],
  lessonMetaDocs: RawDoc[]
): StageDefinition[] {
  const byStage = new Map<string, LessonMeta[]>();
  for (const l of lessonMetaDocs) {
    const st = String(l.stage);
    const list = byStage.get(st) ?? [];
    const rt = l.readTimes
      ? {
          en: Number(l.readTimes.en) || 15,
          bn: Number(l.readTimes.bn) || 15,
          both: Number(l.readTimes.both) || 15,
        }
      : undefined;
    list.push({
      number: String(l.number),
      slug: String(l.slug),
      stage: st as StageSlug,
      title: {
        en: String(l.title?.en ?? ""),
        bn: String(l.title?.bn ?? ""),
      },
      readTime: String(l.readTime ?? (rt ? `${rt.both} min` : "15 min")),
      readTimes: rt,
    });
    byStage.set(st, list);
  }

  return stageDocs.map((s) => ({
    slug: String(s.slug) as StageSlug,
    number: String(s.number),
    levelLabel: String(s.levelLabel ?? ""),
    title: {
      en: String(s.title?.en ?? ""),
      bn: String(s.title?.bn ?? ""),
    },
    description: {
      en: String(s.description?.en ?? ""),
      bn: String(s.description?.bn ?? ""),
    },
    lessons: byStage.get(String(s.slug)) ?? [],
  }));
}

/**
 * Syncs local curriculum TypeScript modules into MongoDB.
 * - "missing": inserts only missing stages/lessons (safe, never overwrites DB edits).
 * - "changed": inserts missing AND updates chapters whose contentHash differs from local.
 * - "overwrite": force-upserts every stage and lesson from local files.
 */
export async function syncLocalGrammarToMongo(
  mode: GrammarSyncMode = "missing"
): Promise<GrammarSyncResult> {
  const nowIso = new Date().toISOString();

  if (!isMongoConfigured()) {
    return {
      ok: false,
      connected: false,
      mode,
      stagesUpserted: 0,
      lessonsInserted: 0,
      lessonsUpdated: 0,
      lessonsUnchanged: 0,
      totalStagesInDb: 0,
      totalLessonsInDb: 0,
      syncedAt: nowIso,
      error: "MONGODB_URI is not configured in .env.local.",
    };
  }

  try {
    await connectDB();
    const { stages, lessons } = getLocalSeedEntries();

    // 1. Sync Stages
    let stagesUpserted = 0;
    const stageOps = stages.map((st) =>
      mode === "missing"
        ? {
            updateOne: {
              filter: { slug: st.slug },
              update: { $setOnInsert: st },
              upsert: true,
            },
          }
        : {
            updateOne: {
              filter: { slug: st.slug },
              update: { $set: st },
              upsert: true,
            },
          }
    );
    if (stageOps.length > 0) {
      const sRes = await GrammarStage.bulkWrite(stageOps, { ordered: false });
      stagesUpserted = (sRes.upsertedCount ?? 0) + (sRes.modifiedCount ?? 0);
    }

    // 2. Compare existing lessons in DB
    const existingDocs = (await GrammarLesson.find(
      {},
      { key: 1, contentHash: 1 }
    ).lean()) as { key: string; contentHash?: string }[];
    const existingMap = new Map(existingDocs.map((d) => [d.key, d.contentHash ?? ""]));

    let lessonsInserted = 0;
    let lessonsUpdated = 0;
    let lessonsUnchanged = 0;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const lessonOps: any[] = [];
    for (const item of lessons) {
      const exists = existingMap.has(item.key);
      const dbHash = existingMap.get(item.key);

      if (!exists) {
        lessonOps.push({
          updateOne: {
            filter: { key: item.key },
            update: {
              $setOnInsert: { ...item, seededFromLocal: true },
            },
            upsert: true,
          },
        });
        lessonsInserted++;
      } else if (mode === "overwrite" || (mode === "changed" && dbHash !== item.contentHash)) {
        lessonOps.push({
          updateOne: {
            filter: { key: item.key },
            update: {
              $set: { ...item, seededFromLocal: true },
            },
            upsert: true,
          },
        });
        lessonsUpdated++;
      } else {
        lessonsUnchanged++;
      }
    }

    if (lessonOps.length > 0) {
      await GrammarLesson.bulkWrite(lessonOps, { ordered: false });
    }

    const [totalStagesInDb, totalLessonsInDb] = await Promise.all([
      GrammarStage.countDocuments(),
      GrammarLesson.countDocuments(),
    ]);

    invalidateGrammarCache();
    memCache.seededOnce =
      totalStagesInDb >= stages.length && totalLessonsInDb >= lessons.length;

    return {
      ok: true,
      connected: true,
      mode,
      stagesUpserted,
      lessonsInserted,
      lessonsUpdated,
      lessonsUnchanged,
      totalStagesInDb,
      totalLessonsInDb,
      syncedAt: nowIso,
    };
  } catch (err) {
    console.error("[Grammar DB Sync Error]", err);
    return {
      ok: false,
      connected: false,
      mode,
      stagesUpserted: 0,
      lessonsInserted: 0,
      lessonsUpdated: 0,
      lessonsUnchanged: 0,
      totalStagesInDb: 0,
      totalLessonsInDb: 0,
      syncedAt: nowIso,
      error: err instanceof Error ? err.message : "Failed to sync grammar to MongoDB.",
    };
  }
}

/**
 * Automatically seeds missing local grammar data into MongoDB on first DB request.
 * Safe for concurrent traffic (guarded by a global singleton promise) and never
 * overwrites lessons already stored or edited in MongoDB.
 */
export async function ensureGrammarSeeded(): Promise<boolean> {
  if (!isMongoConfigured()) return false;
  if (memCache.seededOnce) return true;

  if (!memCache.seedPromise) {
    memCache.seedPromise = (async () => {
      await connectDB();
      const { stages, lessons } = getLocalSeedEntries();
      const [dbStages, dbLessons] = await Promise.all([
        GrammarStage.countDocuments(),
        GrammarLesson.countDocuments(),
      ]);

      if (dbStages >= stages.length && dbLessons >= lessons.length) {
        memCache.seededOnce = true;
        return;
      }

      const res = await syncLocalGrammarToMongo("missing");
      if (!res.ok) {
        throw new Error(res.error || "Auto-seed failed");
      }
      memCache.seededOnce = true;
    })().catch((err) => {
      memCache.seedPromise = null;
      throw err;
    });
  }

  await memCache.seedPromise;
  return true;
}

async function fetchFullDbSnapshot(): Promise<{
  stages: StageDefinition[];
  lessonMap: Record<string, LessonContent>;
  source: GrammarDataSource;
  error?: string;
}> {
  if (!isMongoConfigured()) {
    return {
      stages: CURRICULUM_STAGES,
      lessonMap: LESSON_MAP,
      source: "local-fallback",
    };
  }

  try {
    await ensureGrammarSeeded();
    const [stageDocs, lessonDocs] = await Promise.all([
      GrammarStage.find({}).sort({ order: 1 }).lean(),
      GrammarLesson.find({}).sort({ order: 1 }).lean(),
    ]);

    if (stageDocs.length === 0 || lessonDocs.length === 0) {
      return {
        stages: CURRICULUM_STAGES,
        lessonMap: LESSON_MAP,
        source: "local-fallback",
        error: "Database collections are empty; using local fallback.",
      };
    }

    const stages = assembleStagesFromDb(stageDocs as RawDoc[], lessonDocs as RawDoc[]);
    const lessonMap: Record<string, LessonContent> = {};
    for (const d of lessonDocs as RawDoc[]) {
      lessonMap[String(d.key)] = serializeDbLesson(d);
    }

    return { stages, lessonMap, source: "mongodb" };
  } catch (err) {
    console.error("[Grammar DB Snapshot Error]", err);
    return {
      stages: CURRICULUM_STAGES,
      lessonMap: LESSON_MAP,
      source: "local-fallback",
      error: err instanceof Error ? err.message : "Database unavailable.",
    };
  }
}

/** Lightweight stage & lesson metadata from MongoDB (excludes sections & drill). */
export async function getGrammarStagesFromDb(): Promise<{
  stages: StageDefinition[];
  totalLessons: number;
  source: GrammarDataSource;
  error?: string;
}> {
  if (!isMongoConfigured()) {
    const total = CURRICULUM_STAGES.reduce((s, st) => s + st.lessons.length, 0);
    return { stages: CURRICULUM_STAGES, totalLessons: total, source: "local-fallback" };
  }

  try {
    await ensureGrammarSeeded();
    const [stageDocs, lessonMetaDocs] = await Promise.all([
      GrammarStage.find({}).sort({ order: 1 }).lean(),
      GrammarLesson.find(
        {},
        { key: 1, stage: 1, slug: 1, number: 1, order: 1, title: 1, readTime: 1, readTimes: 1, cefr: 1 }
      )
        .sort({ order: 1 })
        .lean(),
    ]);

    if (stageDocs.length === 0 || lessonMetaDocs.length === 0) {
      const total = CURRICULUM_STAGES.reduce((s, st) => s + st.lessons.length, 0);
      return {
        stages: CURRICULUM_STAGES,
        totalLessons: total,
        source: "local-fallback",
      };
    }

    const stages = assembleStagesFromDb(stageDocs as RawDoc[], lessonMetaDocs as RawDoc[]);
    return {
      stages,
      totalLessons: lessonMetaDocs.length,
      source: "mongodb",
    };
  } catch (err) {
    console.error("[Grammar DB Stages Error]", err);
    const total = CURRICULUM_STAGES.reduce((s, st) => s + st.lessons.length, 0);
    return {
      stages: CURRICULUM_STAGES,
      totalLessons: total,
      source: "local-fallback",
      error: err instanceof Error ? err.message : "Database unavailable.",
    };
  }
}

/** Single lesson document + stage/prev/next metadata from MongoDB. */
export async function getGrammarLessonFromDb(
  stage: string,
  slug: string
): Promise<{
  lesson: LessonContent | null;
  meta: LessonMeta | null;
  stageInfo: StageDefinition | null;
  prev: (LessonMeta & { stageTitle: LocalizedText }) | null;
  next: (LessonMeta & { stageTitle: LocalizedText }) | null;
  source: GrammarDataSource;
  error?: string;
}> {
  const key = `${stage}/${slug}`;
  const stagesResult = await getGrammarStagesFromDb();
  const flat = stagesResult.stages.flatMap((st) =>
    st.lessons.map((l) => ({ ...l, stageTitle: st.title, levelLabel: st.levelLabel }))
  );
  const currentIndex = flat.findIndex((l) => l.stage === stage && l.slug === slug);
  const meta = currentIndex >= 0 ? flat[currentIndex] : null;
  const stageInfo = stagesResult.stages.find((s) => s.slug === stage) ?? null;
  const prev = currentIndex > 0 ? flat[currentIndex - 1] : null;
  const next =
    currentIndex >= 0 && currentIndex < flat.length - 1
      ? flat[currentIndex + 1]
      : null;

  if (stagesResult.source === "mongodb") {
    try {
      const doc = (await GrammarLesson.findOne({ key }).lean()) as RawDoc | null;
      if (doc) {
        return {
          lesson: serializeDbLesson(doc),
          meta,
          stageInfo,
          prev,
          next,
          source: "mongodb",
        };
      }
      return { lesson: null, meta, stageInfo, prev, next, source: "mongodb" };
    } catch (err) {
      console.error("[Grammar DB Lesson Error]", err);
      return {
        lesson: LESSON_MAP[key] ?? null,
        meta,
        stageInfo,
        prev,
        next,
        source: "local-fallback",
        error: err instanceof Error ? err.message : "Database unavailable.",
      };
    }
  }

  return {
    lesson: LESSON_MAP[key] ?? null,
    meta,
    stageInfo,
    prev,
    next,
    source: "local-fallback",
    error: stagesResult.error,
  };
}

export async function getGrammarExamBankFromDb(): Promise<
  ExamBankData & { source: GrammarDataSource; error?: string }
> {
  const snap = await fetchFullDbSnapshot();
  return {
    ...buildExamBankFromSource(snap.stages, snap.lessonMap),
    source: snap.source,
    error: snap.error,
  };
}

export async function getGrammarCheatSheetFromDb(): Promise<
  CheatSheetVaultData & { source: GrammarDataSource; error?: string }
> {
  const snap = await fetchFullDbSnapshot();
  return {
    ...buildCheatSheetFromSource(snap.stages, snap.lessonMap),
    source: snap.source,
    error: snap.error,
  };
}

export async function getGrammarBookDataFromDb(filters?: {
  stage?: string;
  chapter?: string;
}): Promise<BookExportData & { source: GrammarDataSource; error?: string }> {
  const snap = await fetchFullDbSnapshot();
  return {
    ...buildBookDataFromSource(snap.stages, snap.lessonMap, filters),
    source: snap.source,
    error: snap.error,
  };
}

/** Searches live MongoDB-backed grammar index (cached in memory, invalidated on sync/edit). */
export async function searchGrammarFromDb(
  rawQuery: string,
  tab: SearchFilterTab = "all",
  limit = 30
): Promise<
  SearchResponse & {
    stats: ReturnType<typeof getSearchIndexStatsFromIndex>;
    source: GrammarDataSource;
  }
> {
  const isFresh =
    memCache.searchIndex &&
    Date.now() - memCache.builtAt < CACHE_TTL_MS &&
    memCache.searchIndexSource !== null;

  if (!isFresh) {
    const snap = await fetchFullDbSnapshot();
    memCache.searchIndex = buildSearchIndexFromSource(snap.stages, snap.lessonMap);
    memCache.searchIndexSource = snap.source;
    memCache.builtAt = Date.now();
  }

  const index = memCache.searchIndex!;
  return {
    ...searchIndexItems(index, rawQuery, tab, limit),
    stats: getSearchIndexStatsFromIndex(index),
    source: memCache.searchIndexSource ?? "local-fallback",
  };
}

/** Admin status report comparing local TypeScript curriculum vs live MongoDB documents. */
export async function getGrammarStatusFromDb(): Promise<GrammarDbStatus> {
  const { stages: localStages, lessons: localLessons } = getLocalSeedEntries();
  const localHashMap = new Map(localLessons.map((l) => [l.key, l.contentHash]));
  const mongoConfigured = isMongoConfigured();

  if (!mongoConfigured) {
    return {
      connected: false,
      mongoConfigured: false,
      source: "local-fallback",
      localStages: localStages.length,
      localLessons: localLessons.length,
      dbStages: 0,
      dbLessons: 0,
      missingKeys: localLessons.map((l) => l.key),
      modifiedKeys: [],
      lastUpdatedAt: null,
      stageBreakdown: localStages.map((st) => {
        const stLessons = localLessons.filter((l) => l.stage === st.slug);
        return {
          slug: st.slug,
          number: st.number,
          levelLabel: st.levelLabel,
          title: st.title,
          localCount: stLessons.length,
          dbCount: 0,
          sectionCount: stLessons.reduce((s, l) => s + l.sectionCount, 0),
          drillCount: stLessons.reduce((s, l) => s + l.drillCount, 0),
          missingLessons: stLessons.map((l) => l.key),
          modifiedLessons: [],
          lessons: stLessons.map((l) => ({
            key: l.key,
            number: l.number,
            slug: l.slug,
            title: l.title,
            cefr: l.cefr,
            sectionCount: l.sectionCount,
            drillCount: l.drillCount,
            status: "missing" as const,
            seededFromLocal: true,
          })),
        };
      }),
      error: "MONGODB_URI is not configured in .env.local.",
    };
  }

  try {
    await connectDB();
    const [dbStageCount, dbLessonDocs] = await Promise.all([
      GrammarStage.countDocuments(),
      GrammarLesson.find(
        {},
        {
          key: 1,
          stage: 1,
          number: 1,
          slug: 1,
          title: 1,
          cefr: 1,
          sectionCount: 1,
          drillCount: 1,
          contentHash: 1,
          seededFromLocal: 1,
          updatedAt: 1,
        }
      )
        .sort({ order: 1 })
        .lean(),
    ]);

    const dbMap = new Map(
      (dbLessonDocs as RawDoc[]).map((d) => [String(d.key), d])
    );

    const missingKeys: string[] = [];
    const modifiedKeys: string[] = [];
    let latestMs = 0;

    for (const d of dbLessonDocs as RawDoc[]) {
      const ts = d.updatedAt ? new Date(d.updatedAt).getTime() : 0;
      if (ts > latestMs) latestMs = ts;
    }

    const stageBreakdown: GrammarStageBreakdown[] = localStages.map((st) => {
      const stLessons = localLessons.filter((l) => l.stage === st.slug);
      const missingLessons: string[] = [];
      const modifiedLessons: string[] = [];
      let sectionSum = 0;
      let drillSum = 0;

      const lessonRows = stLessons.map((local) => {
        const dbDoc = dbMap.get(local.key);
        if (!dbDoc) {
          missingKeys.push(local.key);
          missingLessons.push(local.key);
          return {
            key: local.key,
            number: local.number,
            slug: local.slug,
            title: local.title,
            cefr: local.cefr,
            sectionCount: local.sectionCount,
            drillCount: local.drillCount,
            status: "missing" as const,
            seededFromLocal: true,
          };
        }

        const isModified =
          String(dbDoc.contentHash ?? "") !== localHashMap.get(local.key);
        if (isModified) {
          modifiedKeys.push(local.key);
          modifiedLessons.push(local.key);
        }
        const sc = Number(dbDoc.sectionCount ?? local.sectionCount);
        const dc = Number(dbDoc.drillCount ?? local.drillCount);
        sectionSum += sc;
        drillSum += dc;

        return {
          key: local.key,
          number: String(dbDoc.number ?? local.number),
          slug: String(dbDoc.slug ?? local.slug),
          title: {
            en: String(dbDoc.title?.en ?? local.title.en),
            bn: String(dbDoc.title?.bn ?? local.title.bn),
          },
          cefr: String(dbDoc.cefr ?? local.cefr),
          sectionCount: sc,
          drillCount: dc,
          status: isModified ? ("modified" as const) : ("synced" as const),
          seededFromLocal: Boolean(dbDoc.seededFromLocal ?? true),
          updatedAt: dbDoc.updatedAt
            ? new Date(dbDoc.updatedAt).toISOString()
            : undefined,
        };
      });

      return {
        slug: st.slug,
        number: st.number,
        levelLabel: st.levelLabel,
        title: st.title,
        localCount: stLessons.length,
        dbCount: stLessons.length - missingLessons.length,
        sectionCount: sectionSum,
        drillCount: drillSum,
        missingLessons,
        modifiedLessons,
        lessons: lessonRows,
      };
    });

    return {
      connected: true,
      mongoConfigured: true,
      source: dbLessonDocs.length > 0 ? "mongodb" : "local-fallback",
      localStages: localStages.length,
      localLessons: localLessons.length,
      dbStages: dbStageCount,
      dbLessons: dbLessonDocs.length,
      missingKeys,
      modifiedKeys,
      lastUpdatedAt: latestMs > 0 ? new Date(latestMs).toISOString() : null,
      stageBreakdown,
    };
  } catch (err) {
    console.error("[Grammar DB Status Error]", err);
    return {
      connected: false,
      mongoConfigured: true,
      source: "local-fallback",
      localStages: localStages.length,
      localLessons: localLessons.length,
      dbStages: 0,
      dbLessons: 0,
      missingKeys: localLessons.map((l) => l.key),
      modifiedKeys: [],
      lastUpdatedAt: null,
      stageBreakdown: [],
      error: err instanceof Error ? err.message : "Database unavailable.",
    };
  }
}

/** Update a single lesson directly inside MongoDB and invalidate the search cache. */
export async function updateGrammarLessonInDb(
  stage: string,
  slug: string,
  patch: {
    title?: LocalizedText;
    subtitle?: LocalizedText;
    cefr?: string;
    sections?: LessonSection[];
    drill?: PracticeQuestion[];
  }
): Promise<{ ok: boolean; lesson?: LessonContent; error?: string }> {
  if (!isMongoConfigured()) {
    return { ok: false, error: "MONGODB_URI is not configured." };
  }

  try {
    await ensureGrammarSeeded();
    const key = `${stage}/${slug}`;
    const existing = (await GrammarLesson.findOne({ key }).lean()) as RawDoc | null;
    if (!existing) {
      return { ok: false, error: `Chapter "${key}" not found in MongoDB.` };
    }

    const nextLesson: LessonContent = {
      number: String(existing.number),
      slug: String(existing.slug),
      stage: String(existing.stage) as StageSlug,
      cefr: patch.cefr?.trim() || String(existing.cefr),
      title: {
        en: patch.title?.en?.trim() || String(existing.title?.en ?? ""),
        bn: patch.title?.bn?.trim() || String(existing.title?.bn ?? ""),
      },
      subtitle: {
        en: patch.subtitle?.en?.trim() || String(existing.subtitle?.en ?? ""),
        bn: patch.subtitle?.bn?.trim() || String(existing.subtitle?.bn ?? ""),
      },
      sections: Array.isArray(patch.sections)
        ? patch.sections
        : (existing.sections as LessonSection[]) ?? [],
      drill: Array.isArray(patch.drill)
        ? patch.drill
        : (existing.drill as PracticeQuestion[]) ?? [],
    };

    const readTimes = getLessonReadingTimes(nextLesson);
    const readTime = calculateLessonReadingTime(nextLesson, { mode: "both" }).label;
    const contentHash = computeLessonContentHash(nextLesson);

    await GrammarLesson.updateOne(
      { key },
      {
        $set: {
          cefr: nextLesson.cefr,
          title: nextLesson.title,
          subtitle: nextLesson.subtitle,
          sections: nextLesson.sections,
          drill: nextLesson.drill,
          sectionCount: nextLesson.sections.length,
          drillCount: nextLesson.drill.length,
          readTime,
          readTimes,
          contentHash,
          seededFromLocal: false,
        },
      }
    );

    invalidateGrammarCache();
    memCache.seededOnce = true;

    return { ok: true, lesson: { ...nextLesson, readTime } };
  } catch (err) {
    console.error("[Grammar DB Update Error]", err);
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to update chapter.",
    };
  }
}
