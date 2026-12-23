import { createHash } from "crypto";
import { connectDB, isMongoConfigured } from "./mongodb";
import WritingCategory from "@/models/WritingCategory";
import WritingGuideModel from "@/models/WritingGuide";
import {
  ALL_WRITING_GUIDES,
  WRITING_CATEGORIES,
  WRITING_GUIDE_MAP,
} from "@/writing/registry";
import type {
  BlueprintSlot,
  ModelWriting,
  PhraseGroup,
  PracticePrompt,
  ProcedureStep,
  RubricRow,
  WritingCategoryId,
  WritingCategoryMeta,
  WritingGuide,
} from "@/writing/types";
import type { LocalizedText } from "@/curriculum/types";
import type {
  WritingCategoryBreakdown,
  WritingDataSource,
  WritingDbStatus,
  WritingGuidePatch,
  WritingGuideSummary,
  WritingNavItem,
  WritingSyncMode,
  WritingSyncResult,
} from "./writing-types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type RawDoc = Record<string, any>;

interface WritingMemoryCache {
  seededOnce: boolean;
  seedPromise: Promise<void> | null;
}

declare global {
  var _lexiconWritingCache: WritingMemoryCache | undefined;
}

const memCache: WritingMemoryCache =
  globalThis._lexiconWritingCache ??
  (globalThis._lexiconWritingCache = {
    seededOnce: false,
    seedPromise: null,
  });

export function invalidateWritingCache() {
  memCache.seededOnce = false;
}

export function computeWritingContentHash(guide: {
  title: LocalizedText;
  subtitle: LocalizedText;
  overview: LocalizedText;
  cefr: string;
  wordLimitLabel: string;
  targetMinWords: number;
  targetMaxWords: number;
  tone: LocalizedText;
  examTags: string[];
  blueprint: BlueprintSlot[];
  procedure: ProcedureStep[];
  phraseBank: PhraseGroup[];
  dos: LocalizedText[];
  donts: LocalizedText[];
  rubric: RubricRow[];
  models: ModelWriting[];
  checklist: LocalizedText[];
  practicePrompts: PracticePrompt[];
}): string {
  const payload = JSON.stringify({
    title: guide.title,
    subtitle: guide.subtitle,
    overview: guide.overview,
    cefr: guide.cefr,
    wordLimitLabel: guide.wordLimitLabel,
    targetMinWords: guide.targetMinWords,
    targetMaxWords: guide.targetMaxWords,
    tone: guide.tone,
    examTags: guide.examTags ?? [],
    blueprint: guide.blueprint ?? [],
    procedure: guide.procedure ?? [],
    phraseBank: guide.phraseBank ?? [],
    dos: guide.dos ?? [],
    donts: guide.donts ?? [],
    rubric: guide.rubric ?? [],
    models: guide.models ?? [],
    checklist: guide.checklist ?? [],
    practicePrompts: guide.practicePrompts ?? [],
  });
  return createHash("sha256").update(payload, "utf8").digest("hex");
}

function getLocalSeedEntries() {
  const categories = WRITING_CATEGORIES.map((cat, idx) => ({
    id: cat.id,
    number: cat.number,
    order: idx + 1,
    title: { en: cat.title.en, bn: cat.title.bn },
    description: { en: cat.description.en, bn: cat.description.bn },
    guideCount: ALL_WRITING_GUIDES.filter((g) => g.category === cat.id).length,
  }));

  const guides = ALL_WRITING_GUIDES.map((g, idx) => ({
    slug: g.slug,
    number: g.number,
    order: idx + 1,
    category: g.category,
    title: { en: g.title.en, bn: g.title.bn },
    subtitle: { en: g.subtitle.en, bn: g.subtitle.bn },
    overview: { en: g.overview.en, bn: g.overview.bn },
    cefr: g.cefr,
    wordLimitLabel: g.wordLimitLabel,
    targetMinWords: g.targetMinWords,
    targetMaxWords: g.targetMaxWords,
    tone: { en: g.tone.en, bn: g.tone.bn },
    examTags: g.examTags ?? [],
    blueprint: g.blueprint ?? [],
    procedure: g.procedure ?? [],
    phraseBank: g.phraseBank ?? [],
    dos: g.dos ?? [],
    donts: g.donts ?? [],
    rubric: g.rubric ?? [],
    models: g.models ?? [],
    checklist: g.checklist ?? [],
    practicePrompts: g.practicePrompts ?? [],
    modelCount: g.models?.length ?? 0,
    procedureCount: g.procedure?.length ?? 0,
    promptCount: g.practicePrompts?.length ?? 0,
    contentHash: computeWritingContentHash(g),
  }));

  return { categories, guides };
}

function serializeDbCategory(doc: RawDoc): WritingCategoryMeta {
  return {
    id: String(doc.id) as WritingCategoryId,
    number: String(doc.number),
    title: {
      en: String(doc.title?.en ?? ""),
      bn: String(doc.title?.bn ?? ""),
    },
    description: {
      en: String(doc.description?.en ?? ""),
      bn: String(doc.description?.bn ?? ""),
    },
  };
}

function serializeDbGuideSummary(doc: RawDoc): WritingGuideSummary {
  return {
    slug: String(doc.slug),
    number: String(doc.number),
    category: String(doc.category) as WritingCategoryId,
    title: {
      en: String(doc.title?.en ?? ""),
      bn: String(doc.title?.bn ?? ""),
    },
    subtitle: {
      en: String(doc.subtitle?.en ?? ""),
      bn: String(doc.subtitle?.bn ?? ""),
    },
    cefr: String(doc.cefr ?? "B1"),
    wordLimitLabel: String(doc.wordLimitLabel ?? ""),
    examTags: Array.isArray(doc.examTags) ? doc.examTags.map(String) : [],
    modelCount: Number(doc.modelCount ?? (Array.isArray(doc.models) ? doc.models.length : 0)),
    procedureCount: Number(
      doc.procedureCount ?? (Array.isArray(doc.procedure) ? doc.procedure.length : 0)
    ),
    promptCount: Number(
      doc.promptCount ?? (Array.isArray(doc.practicePrompts) ? doc.practicePrompts.length : 0)
    ),
  };
}

function serializeLocalGuideSummary(g: WritingGuide): WritingGuideSummary {
  return {
    slug: g.slug,
    number: g.number,
    category: g.category,
    title: g.title,
    subtitle: g.subtitle,
    cefr: g.cefr,
    wordLimitLabel: g.wordLimitLabel,
    examTags: g.examTags ?? [],
    modelCount: g.models?.length ?? 0,
    procedureCount: g.procedure?.length ?? 0,
    promptCount: g.practicePrompts?.length ?? 0,
  };
}

function serializeDbGuide(doc: RawDoc): WritingGuide {
  return {
    number: String(doc.number),
    slug: String(doc.slug),
    category: String(doc.category) as WritingCategoryId,
    title: {
      en: String(doc.title?.en ?? ""),
      bn: String(doc.title?.bn ?? ""),
    },
    subtitle: {
      en: String(doc.subtitle?.en ?? ""),
      bn: String(doc.subtitle?.bn ?? ""),
    },
    overview: {
      en: String(doc.overview?.en ?? ""),
      bn: String(doc.overview?.bn ?? ""),
    },
    cefr: String(doc.cefr ?? "B1"),
    wordLimitLabel: String(doc.wordLimitLabel ?? ""),
    targetMinWords: Number(doc.targetMinWords ?? 120),
    targetMaxWords: Number(doc.targetMaxWords ?? 200),
    tone: {
      en: String(doc.tone?.en ?? ""),
      bn: String(doc.tone?.bn ?? ""),
    },
    examTags: Array.isArray(doc.examTags) ? doc.examTags.map(String) : [],
    blueprint: Array.isArray(doc.blueprint) ? (doc.blueprint as BlueprintSlot[]) : [],
    procedure: Array.isArray(doc.procedure) ? (doc.procedure as ProcedureStep[]) : [],
    phraseBank: Array.isArray(doc.phraseBank) ? (doc.phraseBank as PhraseGroup[]) : [],
    dos: Array.isArray(doc.dos) ? (doc.dos as LocalizedText[]) : [],
    donts: Array.isArray(doc.donts) ? (doc.donts as LocalizedText[]) : [],
    rubric: Array.isArray(doc.rubric) ? (doc.rubric as RubricRow[]) : [],
    models: Array.isArray(doc.models) ? (doc.models as ModelWriting[]) : [],
    checklist: Array.isArray(doc.checklist) ? (doc.checklist as LocalizedText[]) : [],
    practicePrompts: Array.isArray(doc.practicePrompts)
      ? (doc.practicePrompts as PracticePrompt[])
      : [],
  };
}

/**
 * Syncs local writing TypeScript guides (4 categories, 16 guides, 96 models) into MongoDB.
 * - "missing": inserts only missing categories/guides (never overwrites DB edits).
 * - "changed": inserts missing AND updates guides whose contentHash differs from local.
 * - "overwrite": force-upserts every category and guide from local files.
 */
export async function syncLocalWritingToMongo(
  mode: WritingSyncMode = "missing"
): Promise<WritingSyncResult> {
  const nowIso = new Date().toISOString();

  if (!isMongoConfigured()) {
    return {
      ok: false,
      connected: false,
      mode,
      categoriesUpserted: 0,
      guidesInserted: 0,
      guidesUpdated: 0,
      guidesUnchanged: 0,
      totalCategoriesInDb: 0,
      totalGuidesInDb: 0,
      totalModelsInDb: 0,
      syncedAt: nowIso,
      error: "MONGODB_URI is not configured in .env.local.",
    };
  }

  try {
    await connectDB();
    const { categories, guides } = getLocalSeedEntries();

    // 1. Sync Categories
    let categoriesUpserted = 0;
    const catOps = categories.map((cat) =>
      mode === "missing"
        ? {
            updateOne: {
              filter: { id: cat.id },
              update: { $setOnInsert: cat },
              upsert: true,
            },
          }
        : {
            updateOne: {
              filter: { id: cat.id },
              update: { $set: cat },
              upsert: true,
            },
          }
    );
    if (catOps.length > 0) {
      const cRes = await WritingCategory.bulkWrite(catOps, { ordered: false });
      categoriesUpserted = (cRes.upsertedCount ?? 0) + (cRes.modifiedCount ?? 0);
    }

    // 2. Compare existing guides in DB
    const existingDocs = (await WritingGuideModel.find(
      {},
      { slug: 1, contentHash: 1 }
    ).lean()) as { slug: string; contentHash?: string }[];
    const existingMap = new Map(
      existingDocs.map((d) => [d.slug, d.contentHash ?? ""])
    );

    let guidesInserted = 0;
    let guidesUpdated = 0;
    let guidesUnchanged = 0;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const guideOps: any[] = [];
    for (const item of guides) {
      const exists = existingMap.has(item.slug);
      const dbHash = existingMap.get(item.slug);

      if (!exists) {
        guideOps.push({
          updateOne: {
            filter: { slug: item.slug },
            update: { $setOnInsert: { ...item, seededFromLocal: true } },
            upsert: true,
          },
        });
        guidesInserted++;
      } else if (
        mode === "overwrite" ||
        (mode === "changed" && dbHash !== item.contentHash)
      ) {
        guideOps.push({
          updateOne: {
            filter: { slug: item.slug },
            update: { $set: { ...item, seededFromLocal: true } },
            upsert: true,
          },
        });
        guidesUpdated++;
      } else {
        guidesUnchanged++;
      }
    }

    if (guideOps.length > 0) {
      await WritingGuideModel.bulkWrite(guideOps, { ordered: false });
    }

    const [totalCategoriesInDb, totalGuidesInDb, aggModels] = await Promise.all([
      WritingCategory.countDocuments(),
      WritingGuideModel.countDocuments(),
      WritingGuideModel.aggregate<{ total: number }>([
        { $group: { _id: null, total: { $sum: "$modelCount" } } },
      ]),
    ]);

    const totalModelsInDb = aggModels[0]?.total ?? 0;

    invalidateWritingCache();
    memCache.seededOnce =
      totalCategoriesInDb >= categories.length &&
      totalGuidesInDb >= guides.length;

    return {
      ok: true,
      connected: true,
      mode,
      categoriesUpserted,
      guidesInserted,
      guidesUpdated,
      guidesUnchanged,
      totalCategoriesInDb,
      totalGuidesInDb,
      totalModelsInDb,
      syncedAt: nowIso,
    };
  } catch (err) {
    console.error("[Writing DB Sync Error]", err);
    return {
      ok: false,
      connected: false,
      mode,
      categoriesUpserted: 0,
      guidesInserted: 0,
      guidesUpdated: 0,
      guidesUnchanged: 0,
      totalCategoriesInDb: 0,
      totalGuidesInDb: 0,
      totalModelsInDb: 0,
      syncedAt: nowIso,
      error:
        err instanceof Error ? err.message : "Failed to sync writings to MongoDB.",
    };
  }
}

/**
 * Automatically seeds missing local writing guides into MongoDB on first DB request.
 * Safe for concurrent traffic (guarded by a global singleton promise) and never
 * overwrites guides already stored or edited in MongoDB.
 */
export async function ensureWritingSeeded(): Promise<boolean> {
  if (!isMongoConfigured()) return false;
  if (memCache.seededOnce) return true;

  if (!memCache.seedPromise) {
    memCache.seedPromise = (async () => {
      await connectDB();
      const { categories, guides } = getLocalSeedEntries();
      const [dbCats, dbGuides] = await Promise.all([
        WritingCategory.countDocuments(),
        WritingGuideModel.countDocuments(),
      ]);

      if (dbCats >= categories.length && dbGuides >= guides.length) {
        memCache.seededOnce = true;
        return;
      }

      const res = await syncLocalWritingToMongo("missing");
      if (!res.ok) {
        throw new Error(res.error || "Writing auto-seed failed");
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

/** Lightweight hub data (categories + guide card summaries without heavy model bodies). */
export async function getWritingHubFromDb(): Promise<{
  categories: WritingCategoryMeta[];
  guides: WritingGuideSummary[];
  totalModels: number;
  source: WritingDataSource;
  error?: string;
}> {
  const localFallback = () => {
    const guides = ALL_WRITING_GUIDES.map(serializeLocalGuideSummary);
    return {
      categories: WRITING_CATEGORIES,
      guides,
      totalModels: guides.reduce((sum, g) => sum + g.modelCount, 0),
      source: "local-fallback" as const,
    };
  };

  if (!isMongoConfigured()) {
    return localFallback();
  }

  try {
    await ensureWritingSeeded();
    const [catDocs, guideDocs] = await Promise.all([
      WritingCategory.find({}).sort({ order: 1 }).lean(),
      WritingGuideModel.find(
        {},
        {
          slug: 1,
          number: 1,
          order: 1,
          category: 1,
          title: 1,
          subtitle: 1,
          cefr: 1,
          wordLimitLabel: 1,
          examTags: 1,
          modelCount: 1,
          procedureCount: 1,
          promptCount: 1,
        }
      )
        .sort({ order: 1 })
        .lean(),
    ]);

    if (catDocs.length === 0 || guideDocs.length === 0) {
      return localFallback();
    }

    const categories = (catDocs as RawDoc[]).map(serializeDbCategory);
    const guides = (guideDocs as RawDoc[]).map(serializeDbGuideSummary);
    const totalModels = guides.reduce((sum, g) => sum + g.modelCount, 0);

    return {
      categories,
      guides,
      totalModels,
      source: "mongodb",
    };
  } catch (err) {
    console.error("[Writing DB Hub Error]", err);
    return {
      ...localFallback(),
      error: err instanceof Error ? err.message : "Database unavailable.",
    };
  }
}

/** Full writing guide + category + lightweight prev/next links from MongoDB. */
export async function getWritingGuideFromDb(slug: string): Promise<{
  guide: WritingGuide | null;
  category: WritingCategoryMeta | null;
  prev: WritingNavItem | null;
  next: WritingNavItem | null;
  source: WritingDataSource;
  error?: string;
}> {
  const localLookup = () => {
    const guide = WRITING_GUIDE_MAP[slug] ?? null;
    if (!guide) {
      return {
        guide: null,
        category: null,
        prev: null,
        next: null,
        source: "local-fallback" as const,
      };
    }
    const category =
      WRITING_CATEGORIES.find((c) => c.id === guide.category) ??
      WRITING_CATEGORIES[0];
    const idx = ALL_WRITING_GUIDES.findIndex((g) => g.slug === slug);
    const toNav = (g: WritingGuide): WritingNavItem => ({
      slug: g.slug,
      number: g.number,
      title: g.title,
    });
    return {
      guide,
      category,
      prev: idx > 0 ? toNav(ALL_WRITING_GUIDES[idx - 1]) : null,
      next:
        idx >= 0 && idx < ALL_WRITING_GUIDES.length - 1
          ? toNav(ALL_WRITING_GUIDES[idx + 1])
          : null,
      source: "local-fallback" as const,
    };
  };

  if (!isMongoConfigured()) {
    return localLookup();
  }

  try {
    await ensureWritingSeeded();
    const [guideDoc, navDocs, catDocs] = await Promise.all([
      WritingGuideModel.findOne({ slug }).lean(),
      WritingGuideModel.find({}, { slug: 1, number: 1, title: 1, order: 1 })
        .sort({ order: 1 })
        .lean(),
      WritingCategory.find({}).sort({ order: 1 }).lean(),
    ]);

    if (!guideDoc) {
      return {
        guide: null,
        category: null,
        prev: null,
        next: null,
        source: "mongodb",
      };
    }

    const guide = serializeDbGuide(guideDoc as RawDoc);
    const categories = (catDocs as RawDoc[]).map(serializeDbCategory);
    const category =
      categories.find((c) => c.id === guide.category) ??
      WRITING_CATEGORIES.find((c) => c.id === guide.category) ??
      WRITING_CATEGORIES[0];

    const navList = (navDocs as RawDoc[]).map<WritingNavItem>((d) => ({
      slug: String(d.slug),
      number: String(d.number),
      title: {
        en: String(d.title?.en ?? ""),
        bn: String(d.title?.bn ?? ""),
      },
    }));
    const idx = navList.findIndex((n) => n.slug === slug);

    return {
      guide,
      category,
      prev: idx > 0 ? navList[idx - 1] : null,
      next: idx >= 0 && idx < navList.length - 1 ? navList[idx + 1] : null,
      source: "mongodb",
    };
  } catch (err) {
    console.error("[Writing DB Guide Error]", err);
    return {
      ...localLookup(),
      error: err instanceof Error ? err.message : "Database unavailable.",
    };
  }
}

/** Admin status report comparing local writing files vs live MongoDB documents. */
export async function getWritingStatusFromDb(): Promise<WritingDbStatus> {
  const { categories: localCats, guides: localGuides } = getLocalSeedEntries();
  const localHashMap = new Map(localGuides.map((g) => [g.slug, g.contentHash]));
  const localModels = localGuides.reduce((s, g) => s + g.modelCount, 0);
  const mongoConfigured = isMongoConfigured();

  const buildLocalBreakdown = (): WritingCategoryBreakdown[] =>
    localCats.map((cat) => {
      const catGuides = localGuides.filter((g) => g.category === cat.id);
      return {
        id: cat.id,
        number: cat.number,
        title: cat.title,
        localCount: catGuides.length,
        dbCount: 0,
        modelCount: catGuides.reduce((s, g) => s + g.modelCount, 0),
        procedureCount: catGuides.reduce((s, g) => s + g.procedureCount, 0),
        promptCount: catGuides.reduce((s, g) => s + g.promptCount, 0),
        missingSlugs: catGuides.map((g) => g.slug),
        modifiedSlugs: [],
        guides: catGuides.map((g) => ({
          slug: g.slug,
          number: g.number,
          title: g.title,
          cefr: g.cefr,
          wordLimitLabel: g.wordLimitLabel,
          modelCount: g.modelCount,
          procedureCount: g.procedureCount,
          promptCount: g.promptCount,
          status: "missing" as const,
          seededFromLocal: true,
        })),
      };
    });

  if (!mongoConfigured) {
    return {
      connected: false,
      mongoConfigured: false,
      source: "local-fallback",
      localCategories: localCats.length,
      localGuides: localGuides.length,
      localModels,
      dbCategories: 0,
      dbGuides: 0,
      dbModels: 0,
      missingSlugs: localGuides.map((g) => g.slug),
      modifiedSlugs: [],
      lastUpdatedAt: null,
      categoryBreakdown: buildLocalBreakdown(),
      error: "MONGODB_URI is not configured in .env.local.",
    };
  }

  try {
    await connectDB();
    const [dbCategories, dbGuideDocs] = await Promise.all([
      WritingCategory.countDocuments(),
      WritingGuideModel.find(
        {},
        {
          slug: 1,
          number: 1,
          category: 1,
          title: 1,
          cefr: 1,
          wordLimitLabel: 1,
          modelCount: 1,
          procedureCount: 1,
          promptCount: 1,
          contentHash: 1,
          seededFromLocal: 1,
          updatedAt: 1,
        }
      )
        .sort({ order: 1 })
        .lean(),
    ]);

    const dbMap = new Map(
      (dbGuideDocs as RawDoc[]).map((d) => [String(d.slug), d])
    );

    const missingSlugs: string[] = [];
    const modifiedSlugs: string[] = [];
    let latestMs = 0;
    let dbModels = 0;

    for (const d of dbGuideDocs as RawDoc[]) {
      dbModels += Number(d.modelCount ?? 0);
      const ts = d.updatedAt ? new Date(d.updatedAt).getTime() : 0;
      if (ts > latestMs) latestMs = ts;
    }

    const categoryBreakdown: WritingCategoryBreakdown[] = localCats.map((cat) => {
      const catGuides = localGuides.filter((g) => g.category === cat.id);
      const missingInCat: string[] = [];
      const modifiedInCat: string[] = [];
      let modelSum = 0;
      let procSum = 0;
      let promptSum = 0;

      const rows = catGuides.map((local) => {
        const dbDoc = dbMap.get(local.slug);
        if (!dbDoc) {
          missingSlugs.push(local.slug);
          missingInCat.push(local.slug);
          return {
            slug: local.slug,
            number: local.number,
            title: local.title,
            cefr: local.cefr,
            wordLimitLabel: local.wordLimitLabel,
            modelCount: local.modelCount,
            procedureCount: local.procedureCount,
            promptCount: local.promptCount,
            status: "missing" as const,
            seededFromLocal: true,
          };
        }

        const isModified =
          String(dbDoc.contentHash ?? "") !== localHashMap.get(local.slug);
        if (isModified) {
          modifiedSlugs.push(local.slug);
          modifiedInCat.push(local.slug);
        }

        const mc = Number(dbDoc.modelCount ?? local.modelCount);
        const pc = Number(dbDoc.procedureCount ?? local.procedureCount);
        const prc = Number(dbDoc.promptCount ?? local.promptCount);
        modelSum += mc;
        procSum += pc;
        promptSum += prc;

        return {
          slug: String(dbDoc.slug ?? local.slug),
          number: String(dbDoc.number ?? local.number),
          title: {
            en: String(dbDoc.title?.en ?? local.title.en),
            bn: String(dbDoc.title?.bn ?? local.title.bn),
          },
          cefr: String(dbDoc.cefr ?? local.cefr),
          wordLimitLabel: String(dbDoc.wordLimitLabel ?? local.wordLimitLabel),
          modelCount: mc,
          procedureCount: pc,
          promptCount: prc,
          status: isModified ? ("modified" as const) : ("synced" as const),
          seededFromLocal: Boolean(dbDoc.seededFromLocal ?? true),
          updatedAt: dbDoc.updatedAt
            ? new Date(dbDoc.updatedAt).toISOString()
            : undefined,
        };
      });

      return {
        id: cat.id,
        number: cat.number,
        title: cat.title,
        localCount: catGuides.length,
        dbCount: catGuides.length - missingInCat.length,
        modelCount: modelSum,
        procedureCount: procSum,
        promptCount: promptSum,
        missingSlugs: missingInCat,
        modifiedSlugs: modifiedInCat,
        guides: rows,
      };
    });

    return {
      connected: true,
      mongoConfigured: true,
      source: dbGuideDocs.length > 0 ? "mongodb" : "local-fallback",
      localCategories: localCats.length,
      localGuides: localGuides.length,
      localModels,
      dbCategories,
      dbGuides: dbGuideDocs.length,
      dbModels,
      missingSlugs,
      modifiedSlugs,
      lastUpdatedAt: latestMs > 0 ? new Date(latestMs).toISOString() : null,
      categoryBreakdown,
    };
  } catch (err) {
    console.error("[Writing DB Status Error]", err);
    return {
      connected: false,
      mongoConfigured: true,
      source: "local-fallback",
      localCategories: localCats.length,
      localGuides: localGuides.length,
      localModels,
      dbCategories: 0,
      dbGuides: 0,
      dbModels: 0,
      missingSlugs: localGuides.map((g) => g.slug),
      modifiedSlugs: [],
      lastUpdatedAt: null,
      categoryBreakdown: [],
      error: err instanceof Error ? err.message : "Database unavailable.",
    };
  }
}

/** Update a single writing guide directly inside MongoDB. */
export async function updateWritingGuideInDb(
  slug: string,
  patch: WritingGuidePatch
): Promise<{ ok: boolean; guide?: WritingGuide; error?: string }> {
  if (!isMongoConfigured()) {
    return { ok: false, error: "MONGODB_URI is not configured." };
  }

  try {
    await ensureWritingSeeded();
    const existingDoc = (await WritingGuideModel.findOne({ slug }).lean()) as RawDoc | null;
    if (!existingDoc) {
      return { ok: false, error: `Writing guide "${slug}" not found in MongoDB.` };
    }

    const current = serializeDbGuide(existingDoc);
    const nextGuide: WritingGuide = {
      ...current,
      title: {
        en: patch.title?.en?.trim() || current.title.en,
        bn: patch.title?.bn?.trim() || current.title.bn,
      },
      subtitle: {
        en: patch.subtitle?.en?.trim() || current.subtitle.en,
        bn: patch.subtitle?.bn?.trim() || current.subtitle.bn,
      },
      overview: {
        en: patch.overview?.en?.trim() || current.overview.en,
        bn: patch.overview?.bn?.trim() || current.overview.bn,
      },
      cefr: patch.cefr?.trim() || current.cefr,
      wordLimitLabel: patch.wordLimitLabel?.trim() || current.wordLimitLabel,
      targetMinWords:
        typeof patch.targetMinWords === "number" && Number.isFinite(patch.targetMinWords)
          ? Math.max(0, Math.floor(patch.targetMinWords))
          : current.targetMinWords,
      targetMaxWords:
        typeof patch.targetMaxWords === "number" && Number.isFinite(patch.targetMaxWords)
          ? Math.max(10, Math.floor(patch.targetMaxWords))
          : current.targetMaxWords,
      tone: {
        en: patch.tone?.en?.trim() || current.tone.en,
        bn: patch.tone?.bn?.trim() || current.tone.bn,
      },
      examTags: Array.isArray(patch.examTags)
        ? patch.examTags.map((t) => String(t).trim()).filter(Boolean)
        : current.examTags,
      blueprint: Array.isArray(patch.blueprint) ? patch.blueprint : current.blueprint,
      procedure: Array.isArray(patch.procedure) ? patch.procedure : current.procedure,
      phraseBank: Array.isArray(patch.phraseBank) ? patch.phraseBank : current.phraseBank,
      dos: Array.isArray(patch.dos) ? patch.dos : current.dos,
      donts: Array.isArray(patch.donts) ? patch.donts : current.donts,
      rubric: Array.isArray(patch.rubric) ? patch.rubric : current.rubric,
      models: Array.isArray(patch.models) ? patch.models : current.models,
      checklist: Array.isArray(patch.checklist) ? patch.checklist : current.checklist,
      practicePrompts: Array.isArray(patch.practicePrompts)
        ? patch.practicePrompts
        : current.practicePrompts,
    };

    const contentHash = computeWritingContentHash(nextGuide);

    await WritingGuideModel.updateOne(
      { slug },
      {
        $set: {
          title: nextGuide.title,
          subtitle: nextGuide.subtitle,
          overview: nextGuide.overview,
          cefr: nextGuide.cefr,
          wordLimitLabel: nextGuide.wordLimitLabel,
          targetMinWords: nextGuide.targetMinWords,
          targetMaxWords: nextGuide.targetMaxWords,
          tone: nextGuide.tone,
          examTags: nextGuide.examTags,
          blueprint: nextGuide.blueprint,
          procedure: nextGuide.procedure,
          phraseBank: nextGuide.phraseBank,
          dos: nextGuide.dos,
          donts: nextGuide.donts,
          rubric: nextGuide.rubric,
          models: nextGuide.models,
          checklist: nextGuide.checklist,
          practicePrompts: nextGuide.practicePrompts,
          modelCount: nextGuide.models.length,
          procedureCount: nextGuide.procedure.length,
          promptCount: nextGuide.practicePrompts.length,
          contentHash,
          seededFromLocal: false,
        },
      }
    );

    invalidateWritingCache();
    memCache.seededOnce = true;

    return { ok: true, guide: nextGuide };
  } catch (err) {
    console.error("[Writing DB Update Error]", err);
    return {
      ok: false,
      error:
        err instanceof Error ? err.message : "Failed to update writing guide.",
    };
  }
}
