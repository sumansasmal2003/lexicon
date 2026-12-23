import type {
  ModelWriting,
  WritingCategoryId,
  WritingCategoryMeta,
  WritingGuide,
} from "./types";
import { ACADEMIC_WRITING_GUIDES } from "./cat-1-academic";
import { CORRESPONDENCE_WRITING_GUIDES } from "./cat-2-correspondence";
import { JOURNALISTIC_WRITING_GUIDES } from "./cat-3-journalistic";
import { CREATIVE_WRITING_GUIDES } from "./cat-4-creative";
import { EXTRA_MODELS_CAT_1 } from "./extra-models-cat-1";
import { EXTRA_MODELS_CAT_2 } from "./extra-models-cat-2";
import { EXTRA_MODELS_CAT_3 } from "./extra-models-cat-3";
import { EXTRA_MODELS_CAT_4 } from "./extra-models-cat-4";

export const WRITING_CATEGORIES: WritingCategoryMeta[] = [
  {
    id: "academic",
    number: "01",
    title: {
      en: "Academic & Board Composition",
      bn: "একাডেমিক ও প্রবন্ধ রচনা",
    },
    description: {
      en: "Master paragraphs, multi-paragraph essays, one-third précis condensation, and passive-voice process descriptions.",
      bn: "অনুচ্ছেদ, প্রবন্ধ, এক-তৃতীয়াংশ সারাংশ (Précis) এবং ফ্লো-চার্ট প্রক্রিয়া বর্ণনার নিখুঁত কৌশল।",
    },
  },
  {
    id: "correspondence",
    number: "02",
    title: {
      en: "Letters, Emails & Career Writing",
      bn: "পত্র, ইমেইল ও কর্মক্ষেত্রের লিখন",
    },
    description: {
      en: "Full-block formal & editorial letters, warm personal letters, scannable workplace emails, and ATS resumes with cover letters.",
      bn: "সম্পাদকীয় ও দাপ্তরিক চিঠি, ব্যক্তিগত চিঠি, কর্পোরেট ইমেইল এবং কভার লেটারসহ আধুনিক Resume ও Bio-Data।",
    },
  },
  {
    id: "journalistic",
    number: "03",
    title: {
      en: "Public, Journalistic & Stage Writing",
      bn: "বিজ্ঞপ্তি, প্রতিবেদন, জীবনী ও ভাষণ",
    },
    description: {
      en: "Boxed notices, inverted-pyramid newspaper & event reports, narrative biographies, magazine articles, speeches, and debates.",
      bn: "বক্স ফরম্যাটে নোটিশ, সংবাদ ও অনুষ্ঠান প্রতিবেদন, জীবনী, নিবন্ধ, ভাষণ ও বিতর্ক রচনা।",
    },
  },
  {
    id: "creative",
    number: "04",
    title: {
      en: "Creative, Reflective & Analytical Writing",
      bn: "সৃজনশীল, দিনলিপি ও তথ্য বিশ্লেষণ",
    },
    description: {
      en: "Short story crafting, natural two-speaker dialogues, reflective diary entries, and IELTS/CBSE chart & data interpretation.",
      bn: "গল্প লিখন, স্বাভাবিক সংলাপ, ব্যক্তিগত দিনলিপি (Diary Entry) এবং চার্ট-গ্রাফ বিশ্লেষণ।",
    },
  },
];

const EXTRA_MODELS_BY_SLUG: Record<string, ModelWriting[]> = {
  ...EXTRA_MODELS_CAT_1,
  ...EXTRA_MODELS_CAT_2,
  ...EXTRA_MODELS_CAT_3,
  ...EXTRA_MODELS_CAT_4,
};

const BASE_WRITING_GUIDES: WritingGuide[] = [
  ...ACADEMIC_WRITING_GUIDES,
  ...CORRESPONDENCE_WRITING_GUIDES,
  ...JOURNALISTIC_WRITING_GUIDES,
  ...CREATIVE_WRITING_GUIDES,
];

export const ALL_WRITING_GUIDES: WritingGuide[] = BASE_WRITING_GUIDES.map(
  (guide) => {
    const extras = EXTRA_MODELS_BY_SLUG[guide.slug] ?? [];
    if (extras.length === 0) return guide;
    return {
      ...guide,
      models: [...guide.models, ...extras],
    };
  }
);

export const WRITING_GUIDE_MAP: Record<string, WritingGuide> = Object.fromEntries(
  ALL_WRITING_GUIDES.map((g) => [g.slug, g])
);

export function getWritingGuideBySlug(slug: string): WritingGuide | null {
  return WRITING_GUIDE_MAP[slug] ?? null;
}

export function getWritingCategoryById(
  id: WritingCategoryId
): WritingCategoryMeta | undefined {
  return WRITING_CATEGORIES.find((c) => c.id === id);
}

export function getWritingStats() {
  const totalGuides = ALL_WRITING_GUIDES.length;
  const totalModels = ALL_WRITING_GUIDES.reduce(
    (sum, g) => sum + g.models.length,
    0
  );
  const totalPracticePrompts = ALL_WRITING_GUIDES.reduce(
    (sum, g) => sum + g.practicePrompts.length,
    0
  );
  return { totalGuides, totalModels, totalPracticePrompts };
}
