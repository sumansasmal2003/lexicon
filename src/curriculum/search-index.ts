import { CURRICULUM_STAGES, LESSON_MAP } from "./registry";
import type { LessonContent, LessonMeta, LocalizedText, StageDefinition } from "./types";

export type SearchItemKind = "lesson" | "section" | "formula" | "term";
export type SearchFilterTab = "all" | SearchItemKind;

export interface SearchIndexItem {
  id: string;
  kind: SearchItemKind;
  href: string;
  stageSlug: string;
  stageNumber: string;
  stageTitle: LocalizedText;
  lessonNumber: string;
  lessonSlug: string;
  lessonTitle: LocalizedText;
  sectionId?: string;
  sectionHeading?: LocalizedText;
  cefr: string;
  readTime: string;
  readTimes?: LessonMeta["readTimes"];
  title: LocalizedText;
  subtitle?: LocalizedText;
  formula?: string;
  /** Lowercased primary text (title, heading, term, aliases) */
  primarySearch: string;
  /** Lowercased full searchable body (prose, tables, examples, comparisons, notes) */
  bodySearch: string;
  /** Readable text blocks used for live highlighted context snippets */
  snippetPool: string[];
}

export interface SearchResult {
  item: SearchIndexItem;
  score: number;
  snippet?: string;
}

export interface SearchResponse {
  results: SearchResult[];
  counts: Record<SearchFilterTab, number>;
}

interface CuratedTermDef {
  lessonKey: string;
  sectionId: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  aliases: string[];
}

/**
 * Curated high-frequency grammar terms & exam queries mapped directly to exact #section-id anchors.
 * Complements automatic indexing of all 60 chapters, 414 sections, 128 formulas, and table headwords.
 */
const CURATED_TERMS: CuratedTermDef[] = [
  {
    lessonKey: "stage-6/punctuation-and-capitalization",
    sectionId: "eight-golden-laws-of-the-comma",
    title: { en: "Oxford Comma (Serial Comma)", bn: "অক্সফোর্ড কমা (Oxford Comma)" },
    subtitle: { en: "Comma before 'and' in a 3+ item series for clarity", bn: "তিন বা ততোধিক উপাদানের তালিকায় 'and'-এর আগের কমা" },
    aliases: ["oxford comma", "serial comma", "series comma", "list comma", "comma before and"],
  },
  {
    lessonKey: "stage-4/conjunctions-and-interjections",
    sectionId: "correlative-conjunctions-and-parallelism",
    title: { en: "No sooner ... than / Scarcely ... when", bn: "No sooner ... than ও Scarcely ... when" },
    subtitle: { en: "Correlative inversion pairs for immediate past sequence", bn: "একটি কাজের পরপরই আরেকটি ঘটার Correlative গঠন" },
    aliases: ["no sooner", "no sooner than", "hardly when", "scarcely when", "correlative conjunction"],
  },
  {
    lessonKey: "stage-4/phrasal-verbs",
    sectionId: "pv-bank-k-p",
    title: { en: "put up with (3-Word Phrasal Verb)", bn: "put up with (সহ্য করা)" },
    subtitle: { en: "Tolerate annoyance — strictly inseparable 3-word verb", bn: "বিরক্তিকর কিছু সহ্য করা (অবিভাজ্য ৩-শব্দের গঠন)" },
    aliases: ["put up with", "tolerate", "put up", "put off", "put out", "group verb"],
  },
  {
    lessonKey: "stage-7/subjunctive-and-unreal-past",
    sectionId: "mandative-subjunctive-triggers",
    title: { en: "Mandative Subjunctive (insist / suggest + that + V1)", bn: "Mandative Subjunctive (আদেশ/প্রস্তাবসূচক)" },
    subtitle: { en: "Bare base verb after demand/recommendation triggers", bn: "insist, recommend, essential-এর পরে মূল Verb (V1)" },
    aliases: ["mandative", "mandative subjunctive", "subjunctive triggers", "suggest that he go", "insist that"],
  },
  {
    lessonKey: "stage-1/word-phrase-sentence",
    sectionId: "fragments-runons-splices",
    title: { en: "Comma Splice, Run-On & Fragment", bn: "Comma Splice, Run-On ও অসম্পূর্ণ বাক্য" },
    subtitle: { en: "Three core sentence-boundary errors and how to fix them", bn: "বাক্যের সীমা সংক্রান্ত ৩টি সাধারণ ভুল ও সমাধান" },
    aliases: ["comma splice", "run-on sentence", "fused sentence", "sentence fragment"],
  },
  {
    lessonKey: "stage-1/pronouns-and-person",
    sectionId: "pronoun-order-and-case",
    title: { en: "231 & 123 Pronoun Ordering Rule", bn: "২৩১ ও ১২৩ সর্বনাম ক্রমের নিয়ম" },
    subtitle: { en: "You, he, and I (positive) vs. I, you, and he (blame/plural)", bn: "সাধারণ কাজে ২৩১ এবং দোষ স্বীকার বা বহুবচনে ১২৩ ক্রম" },
    aliases: ["231 rule", "123 rule", "you he and i", "pronoun order", "between you and me"],
  },
  {
    lessonKey: "stage-1/articles",
    sectionId: "zero-article-omissions",
    title: { en: "Zero Article (Ø) Rules", bn: "Zero Article (কোথায় আর্টিকেল বসে না)" },
    subtitle: { en: "9 categories where a/an/the must be omitted", bn: "যে ৯টি ক্ষেত্রে কোনো আর্টিকেল বসে না" },
    aliases: ["zero article", "omission of articles", "no article", "when not to use the"],
  },
  {
    lessonKey: "stage-2/adjectives-and-order",
    sectionId: "osascomp-and-commas",
    title: { en: "OSASCOMP Adjective Stacking Order", bn: "Adjective সাজানোর OSASCOMP ক্রম" },
    subtitle: { en: "Opinion → Size → Age → Shape → Color → Origin → Material → Purpose", bn: "একাধিক Adjective পরপর বসানোর সঠিক ক্রম" },
    aliases: ["osascomp", "adjective order", "order of adjectives", "coordinate adjectives"],
  },
  {
    lessonKey: "stage-1/letters-sounds-syllables",
    sectionId: "letters-vs-sounds",
    title: { en: "Magic 'E' (Short vs. Long Vowel Sounds)", bn: "Magic 'E' ও হ্রস্ব-দীর্ঘ স্বরধ্বনি" },
    subtitle: { en: "How silent final 'e' stretches vowel pronunciation (hop → hope)", bn: "শেষের অনুচ্চারিত 'e' কীভাবে স্বরধ্বনিকে দীর্ঘ করে" },
    aliases: ["magic e", "silent e", "44 sounds", "short vowel", "long vowel", "phonetics"],
  },
  {
    lessonKey: "stage-2/basic-sentence-patterns",
    sectionId: "seven-core-sentence-patterns",
    title: { en: "SVO, SVOO & SVOC Sentence Patterns", bn: "বাক্যের ৭টি মূল কাঠামো (SVO, SVOO, SVOC)" },
    subtitle: { en: "All 7 core clause blueprints of English syntax", bn: "ইংরেজি বাক্যগঠনের ৭টি মৌলিক সূত্র" },
    aliases: ["svo", "svoo", "svoc", "sentence patterns", "clause patterns", "word order"],
  },
  {
    lessonKey: "stage-3/subject-verb-agreement",
    sectionId: "indefinites-sanam-many-a",
    title: { en: "SANAM Rule & 'Many a + Singular'", bn: "SANAM নিয়ম ও 'Many a'-এর একবচন ব্যবহার" },
    subtitle: { en: "Some, Any, None, All, Most flexible agreement + Many a", bn: "SANAM সর্বনামের বচন ও Many a-এর বিশেষ নিয়ম" },
    aliases: ["sanam", "many a", "each of the", "one of the", "a number of vs the number of"],
  },
  {
    lessonKey: "stage-4/conjunctions-and-interjections",
    sectionId: "coordinating-conjunctions-fanboys",
    title: { en: "FANBOYS Coordinating Conjunctions", bn: "FANBOYS সংযোজক অব্যয়" },
    subtitle: { en: "For, And, Nor, But, Or, Yet, So — joining independent clauses", bn: "দুটি স্বাধীন বাক্যাংশ যুক্ত করার ৭টি সংযোজক" },
    aliases: ["fanboys", "coordinating conjunctions", "for and nor but or yet so"],
  },
  {
    lessonKey: "stage-4/infinitives-and-gerunds",
    sectionId: "gerunds-and-fixed-expressions",
    title: { en: "Possessive Before Gerund (my going / Riya's helping)", bn: "Gerund-এর আগে Possessive-এর ব্যবহার" },
    subtitle: { en: "Formal exam rule: Possessive determiner/noun + V-ing", bn: "ফর্মাল ইংরেজিতে Gerund-এর আগে my/your/Riya's" },
    aliases: ["possessive gerund", "my opening", "your helping", "worth visiting", "look forward to"],
  },
  {
    lessonKey: "stage-4/infinitives-and-gerunds",
    sectionId: "same-meaning-verbs-prefer-and-split-infinitive",
    title: { en: "Split Infinitive (to + Adverb + V1)", bn: "Split Infinitive (to ও V1-এর মাঝে Adverb)" },
    subtitle: { en: "Modern Oxford/Cambridge clarity rule + 'prefer' patterns", bn: "Split Infinitive ও 'prefer'-এর ৩টি গঠন" },
    aliases: ["split infinitive", "prefer to", "would prefer", "double ing"],
  },
  {
    lessonKey: "stage-5/embedded-questions-and-tags",
    sectionId: "twelve-irregular-question-tags",
    title: { en: "Irregular Question Tags (aren't I?, shall we?)", bn: "ব্যতিক্রমী Question Tags (১২টি নিয়ম)" },
    subtitle: { en: "I am → aren't I?, Let's → shall we?, Imperatives → will you?", bn: "সবচেয়ে বেশি পরীক্ষায় আসা ১২টি ব্যতিক্রমী Tag" },
    aliases: ["question tags", "aren't i", "shall we", "tag question", "embedded questions"],
  },
  {
    lessonKey: "stage-5/active-and-passive-voice",
    sectionId: "interrogative-passives",
    title: { en: "Who → By whom (Interrogative Passive)", bn: "প্রশ্নবোধক Passive (Who → By whom)" },
    subtitle: { en: "Converting Yes/No and Wh-questions cleanly into Passive Voice", bn: "Yes/No এবং Wh-প্রশ্নের Voice Change নিয়ম" },
    aliases: ["by whom", "who passive", "interrogative passive", "voice change"],
  },
  {
    lessonKey: "stage-5/advanced-passive-voice",
    sectionId: "quasi-passive-and-ergatives",
    title: { en: "Quasi-Passive & Ergative Verbs", bn: "Quasi-Passive ও Ergative ক্রিয়া" },
    subtitle: { en: "Honey tastes sweet → Honey is sweet when it is tasted", bn: "Active গঠনে Passive অর্থ (Quasi-Passive)" },
    aliases: ["quasi-passive", "quasi passive", "ergative", "honey tastes sweet", "non-by prepositions"],
  },
  {
    lessonKey: "stage-5/advanced-passive-voice",
    sectionId: "non-by-prepositions-in-passive",
    title: { en: "Non-'By' Prepositions in Passive (known to, filled with)", bn: "Passive-এ 'by'-এর বদলে to, at, with, in" },
    subtitle: { en: "Verbs that reject 'by' in Passive Voice (known to, surprised at)", bn: "known to, filled with, surprised at, contained in" },
    aliases: ["known to", "filled with", "surprised at", "contained in", "passive without by"],
  },
  {
    lessonKey: "stage-5/direct-and-reported-speech",
    sectionId: "pronoun-son-rule-time-place-and-exceptions",
    title: { en: "S-O-N Pronoun Rule & Backshift (Narration)", bn: "Narration-এ S-O-N নিয়ম ও সময় পরিবর্তন" },
    subtitle: { en: "1st→Subject, 2nd→Object, 3rd→No change + time/place shifts", bn: "উক্তি পরিবর্তনে সর্বনাম ও কাল পরিবর্তনের মূল সূত্র" },
    aliases: ["son rule", "narration", "backshift", "reported speech", "indirect speech", "passage narration"],
  },
  {
    lessonKey: "stage-5/conditionals-and-alternatives",
    sectionId: "mixed-conditionals-mastery",
    title: { en: "Mixed Conditionals (Past Cause ↔ Present Result)", bn: "Mixed Conditionals (মিশ্র শর্তসাপেক্ষ বাক্য)" },
    subtitle: { en: "Blending 2nd & 3rd Conditionals across time frames", bn: "অতীত শর্তের বর্তমান ফল ও বিপরীত গঠন" },
    aliases: ["mixed conditional", "zero conditional", "third conditional", "had i known", "but for"],
  },
  {
    lessonKey: "stage-6/misplaced-dangling-modifiers",
    sectionId: "dangling-modifiers-all-four-types",
    title: { en: "Dangling & Squinting Modifiers", bn: "Dangling ও Squinting Modifier সংশোধন" },
    subtitle: { en: "Fixing orphan participles & ambiguous modifier placement", bn: "ভুল স্থানে বসা Modifier চেনা ও ঠিক করার উপায়" },
    aliases: ["dangling modifier", "dangling participle", "misplaced modifier", "squinting modifier"],
  },
  {
    lessonKey: "stage-6/error-spotting-lab",
    sectionId: "seven-point-diagnostic-scan",
    title: { en: "7-Point S-T-P-M-P-C-W Error Scan", bn: "ভুল নির্ণয়ের ৭-দফা S-T-P-M-P-C-W স্ক্যান" },
    subtitle: { en: "15-second exam checklist for (A)/(B)/(C)/(D) Error Spotting", bn: "পরীক্ষায় দ্রুত ব্যাকরণগত ভুল ধরার ৭টি ধাপ" },
    aliases: ["stpmpcw", "s-t-p-m-p-c-w", "error spotting", "redundancy", "tautology"],
  },
  {
    lessonKey: "stage-7/inversion-and-fronting",
    sectionId: "delayed-inversion-not-until-and-only",
    title: { en: "Negative & Delayed Inversion (Not until / Only when)", bn: "Negative ও Delayed Inversion (C1–C2)" },
    subtitle: { en: "Inverting the MAIN clause after Not until / Only after / Never", bn: "Not until ও Only when-এ মূল ক্লজে Inversion" },
    aliases: ["delayed inversion", "negative inversion", "not until", "little did", "seldom have"],
  },
  {
    lessonKey: "stage-7/cleft-sentences",
    sectionId: "it-clefts-mastery",
    title: { en: "It-Cleft & Wh-Cleft (Pseudo-Cleft) Sentences", bn: "It-Cleft ও Wh-Cleft বিভক্ত বাক্য" },
    subtitle: { en: "Spotlighting one exact element for rhetorical emphasis", bn: "বাক্যের নির্দিষ্ট অংশে জোর দেওয়ার C1–C2 গঠন" },
    aliases: ["it-cleft", "wh-cleft", "pseudo-cleft", "all-cleft", "cleft sentence"],
  },
  {
    lessonKey: "stage-7/discourse-markers-and-cohesion",
    sectionId: "grammatical-and-lexical-cohesion",
    title: { en: "Shell Nouns, Anaphoric & Cataphoric Reference", bn: "Shell Nouns ও Anaphoric/Cataphoric রেফারেন্স" },
    subtitle: { en: "Replacing vague standalone 'This' with 'This + abstract noun'", bn: "অনুচ্ছেদে অস্পষ্ট 'This'-এর বদলে নির্ভুল Shell Noun" },
    aliases: ["shell nouns", "shell noun", "anaphoric", "cataphoric", "given to new", "cohesion", "coherence", "albeit"],
  },
  {
    lessonKey: "stage-7/register-style-and-hedging",
    sectionId: "academic-hedging-five-tools",
    title: { en: "Academic Hedging (5 Cautious-Language Toolkits)", bn: "একাডেমিক Hedging (সতর্ক ও ভারসাম্যপূর্ণ ভাষা)" },
    subtitle: { en: "Replacing sweeping absolutes with defensible C1–C2 claims", bn: "অতিরঞ্জিত দাবি এড়িয়ে পরিমিত একাডেমিক ভাষা" },
    aliases: ["academic hedging", "hedging", "register", "formal vs informal", "diplomatic tone"],
  },
  {
    lessonKey: "stage-7/idioms-proverbs-figures-of-speech",
    sectionId: "figures-of-speech-comparison-and-imagery",
    title: { en: "Litotes, Metonymy, Synecdoche & Metaphor", bn: "Litotes, Metonymy, Synecdoche ও Metaphor" },
    subtitle: { en: "Core comparison, understatement & association figures of speech", bn: "তুলনা, বক্রোক্তি ও অংশ-সমগ্র অলংকার" },
    aliases: ["litotes", "metonymy", "synecdoche", "simile", "metaphor", "personification", "hyperbole"],
  },
  {
    lessonKey: "stage-7/idioms-proverbs-figures-of-speech",
    sectionId: "figures-of-speech-contrast-irony-and-sound",
    title: { en: "Oxymoron vs. Paradox, Irony & Euphemism", bn: "Oxymoron বনাম Paradox, Irony ও Euphemism" },
    subtitle: { en: "Contrast, irony, sound patterns (Alliteration) & wordplay", bn: "বৈপরীত্য, বিদ্রূপ, সুভাষণ ও ধ্বনি-অলংকার" },
    aliases: ["oxymoron", "paradox", "antithesis", "irony", "euphemism", "alliteration", "onomatopoeia", "pun"],
  },
];

let cachedIndex: SearchIndexItem[] | null = null;

function cleanHeadingPrefix(text: string): string {
  return text.replace(/^\d+[a-z]?\.\s*/i, "").replace(/^[০-৯]+[কখগ]?\.\s*/, "").trim();
}

function stripMarkdownNoise(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

function isUsefulTermCell(en: string): boolean {
  const cleaned = cleanHeadingPrefix(en);
  if (cleaned.length < 2 || cleaned.length > 58) return false;
  if (cleaned.startsWith("*")) return false;
  if (/^\d+$/.test(cleaned)) return false;
  if (cleaned.endsWith(".") && cleaned.split(/\s+/).length > 5) return false;
  const generic = new Set([
    "rule",
    "example",
    "examples",
    "wrong",
    "right",
    "note",
    "type",
    "pattern",
    "category",
    "trap",
    "step",
  ]);
  if (generic.has(cleaned.toLowerCase())) return false;
  return true;
}

export function buildSearchIndexFromSource(
  stagesInput: StageDefinition[],
  lessonMap: Record<string, LessonContent>
): SearchIndexItem[] {
  const items: SearchIndexItem[] = [];
  const lessonMetaLookup = new Map<
    string,
    {
      meta: LessonMeta;
      stageNumber: string;
      stageTitle: LocalizedText;
      lesson: LessonContent;
    }
  >();

  for (const stage of stagesInput) {
    for (const meta of stage.lessons) {
      const key = `${stage.slug}/${meta.slug}`;
      const lesson = lessonMap[key];
      if (!lesson) continue;

      lessonMetaLookup.set(key, {
        meta,
        stageNumber: stage.number,
        stageTitle: stage.title,
        lesson,
      });

      const lessonHref = `/lessons/${stage.slug}/${meta.slug}`;

      // 1. Index Lesson Chapter
      items.push({
        id: `lesson:${key}`,
        kind: "lesson",
        href: lessonHref,
        stageSlug: stage.slug,
        stageNumber: stage.number,
        stageTitle: stage.title,
        lessonNumber: meta.number,
        lessonSlug: meta.slug,
        lessonTitle: lesson.title,
        cefr: lesson.cefr,
        readTime: meta.readTime,
        readTimes: meta.readTimes,
        title: lesson.title,
        subtitle: lesson.subtitle,
        primarySearch: [
          meta.number,
          `lesson ${meta.number}`,
          `chapter ${meta.number}`,
          `stage ${stage.number}`,
          lesson.title.en,
          lesson.title.bn,
          meta.slug.replace(/-/g, " "),
          stage.title.en,
          stage.title.bn,
          lesson.cefr,
        ]
          .join(" ")
          .toLowerCase(),
        bodySearch: [lesson.subtitle.en, lesson.subtitle.bn]
          .join(" ")
          .toLowerCase(),
        snippetPool: [lesson.subtitle.en, lesson.subtitle.bn].filter(Boolean),
      });

      // 2. Index Every Section, Formula & Table Headword Term inside the Lesson
      const seenTermsInLesson = new Set<string>();

      for (const section of lesson.sections) {
        const sectionHref = `${lessonHref}#${section.id}`;
        const snippetPool: string[] = [];

        if (section.body.en) snippetPool.push(section.body.en);
        if (section.body.bn) snippetPool.push(section.body.bn);
        if (section.formula) snippetPool.push(section.formula);
        if (section.note?.en) snippetPool.push(section.note.en);
        if (section.note?.bn) snippetPool.push(section.note.bn);

        const tableChunks: string[] = [];
        if (section.table) {
          if (section.table.caption) {
            tableChunks.push(section.table.caption.en, section.table.caption.bn);
            snippetPool.push(section.table.caption.en);
          }
          for (const row of section.table.rows) {
            const rowTextParts: string[] = [];
            for (const cell of row) {
              if (typeof cell === "string") {
                rowTextParts.push(cell);
              } else {
                if (cell.en) rowTextParts.push(cell.en);
                if (cell.bn) rowTextParts.push(cell.bn);
              }
            }
            const joinedRow = stripMarkdownNoise(rowTextParts.join(" · "));
            if (joinedRow) {
              tableChunks.push(joinedRow);
              snippetPool.push(joinedRow);
            }

            // Extract clean Table Col-0 Headword as a searchable Term
            const firstCell = row[0];
            const termEnRaw =
              typeof firstCell === "string" ? firstCell : firstCell?.en ?? "";
            const termBnRaw =
              typeof firstCell === "string" ? "" : firstCell?.bn ?? "";

            if (isUsefulTermCell(termEnRaw)) {
              const cleanEn = cleanHeadingPrefix(termEnRaw);
              const cleanBn = cleanHeadingPrefix(termBnRaw);
              const dedupeKey = cleanEn.toLowerCase();

              if (!seenTermsInLesson.has(dedupeKey)) {
                seenTermsInLesson.add(dedupeKey);

                const secondCell = row[1];
                const meaningEn =
                  typeof secondCell === "string"
                    ? secondCell
                    : secondCell?.en ?? section.heading.en;
                const meaningBn =
                  typeof secondCell === "string"
                    ? ""
                    : secondCell?.bn ?? section.heading.bn;

                items.push({
                  id: `term:${key}#${section.id}:${dedupeKey}`,
                  kind: "term",
                  href: sectionHref,
                  stageSlug: stage.slug,
                  stageNumber: stage.number,
                  stageTitle: stage.title,
                  lessonNumber: meta.number,
                  lessonSlug: meta.slug,
                  lessonTitle: lesson.title,
                  sectionId: section.id,
                  sectionHeading: section.heading,
                  cefr: lesson.cefr,
                  readTime: meta.readTime,
                  readTimes: meta.readTimes,
                  title: { en: cleanEn, bn: cleanBn || cleanEn },
                  subtitle: {
                    en: stripMarkdownNoise(meaningEn).slice(0, 140),
                    bn: stripMarkdownNoise(meaningBn).slice(0, 140),
                  },
                  primarySearch: [cleanEn, cleanBn].join(" ").toLowerCase(),
                  bodySearch: joinedRow.toLowerCase(),
                  snippetPool: [joinedRow],
                });
              }
            }
          }
        }

        if (section.examples) {
          for (const ex of section.examples) {
            if (ex.en) snippetPool.push(ex.en);
            if (ex.bn) snippetPool.push(ex.bn);
          }
        }

        if (section.comparisons) {
          for (const comp of section.comparisons) {
            snippetPool.push(`${comp.correct} — ${comp.explanation.en}`);
            if (comp.explanation.bn) snippetPool.push(comp.explanation.bn);
          }
        }

        // 2a. Section Entry
        items.push({
          id: `section:${key}#${section.id}`,
          kind: "section",
          href: sectionHref,
          stageSlug: stage.slug,
          stageNumber: stage.number,
          stageTitle: stage.title,
          lessonNumber: meta.number,
          lessonSlug: meta.slug,
          lessonTitle: lesson.title,
          sectionId: section.id,
          sectionHeading: section.heading,
          cefr: lesson.cefr,
          readTime: meta.readTime,
          readTimes: meta.readTimes,
          title: {
            en: cleanHeadingPrefix(section.heading.en),
            bn: cleanHeadingPrefix(section.heading.bn),
          },
          subtitle: lesson.title,
          formula: section.formula,
          primarySearch: [
            section.heading.en,
            section.heading.bn,
            section.id.replace(/-/g, " "),
            section.widget?.replace(/-/g, " ") ?? "",
          ]
            .join(" ")
            .toLowerCase(),
          bodySearch: [
            section.body.en,
            section.body.bn,
            section.formula ?? "",
            section.note?.en ?? "",
            section.note?.bn ?? "",
            ...tableChunks,
            ...(section.examples?.flatMap((e) => [e.en, e.bn ?? ""]) ?? []),
            ...(section.comparisons?.flatMap((c) => [
              c.incorrect,
              c.correct,
              c.explanation.en,
              c.explanation.bn,
            ]) ?? []),
          ]
            .join(" ")
            .toLowerCase(),
          snippetPool,
        });

        // 2b. Dedicated Formula Entry
        if (section.formula) {
          items.push({
            id: `formula:${key}#${section.id}`,
            kind: "formula",
            href: sectionHref,
            stageSlug: stage.slug,
            stageNumber: stage.number,
            stageTitle: stage.title,
            lessonNumber: meta.number,
            lessonSlug: meta.slug,
            lessonTitle: lesson.title,
            sectionId: section.id,
            sectionHeading: section.heading,
            cefr: lesson.cefr,
            readTime: meta.readTime,
            readTimes: meta.readTimes,
            title: {
              en: cleanHeadingPrefix(section.heading.en),
              bn: cleanHeadingPrefix(section.heading.bn),
            },
            subtitle: lesson.title,
            formula: section.formula,
            primarySearch: [
              section.formula,
              section.heading.en,
              section.heading.bn,
              lesson.title.en,
            ]
              .join(" ")
              .toLowerCase(),
            bodySearch: [section.body.en, section.body.bn]
              .join(" ")
              .toLowerCase(),
            snippetPool: [section.formula, section.body.en],
          });
        }
      }
    }
  }

  // 3. Inject Curated High-Frequency Grammar Terms with High-Signal Aliases
  for (const curated of CURATED_TERMS) {
    const info = lessonMetaLookup.get(curated.lessonKey);
    if (!info) continue;
    const section = info.lesson.sections.find((s) => s.id === curated.sectionId);
    if (!section) continue;

    items.push({
      id: `curated:${curated.lessonKey}#${curated.sectionId}:${curated.title.en
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")}`,
      kind: "term",
      href: `/lessons/${curated.lessonKey}#${curated.sectionId}`,
      stageSlug: info.meta.stage,
      stageNumber: info.stageNumber,
      stageTitle: info.stageTitle,
      lessonNumber: info.meta.number,
      lessonSlug: info.meta.slug,
      lessonTitle: info.lesson.title,
      sectionId: section.id,
      sectionHeading: section.heading,
      cefr: info.lesson.cefr,
      readTime: info.meta.readTime,
      readTimes: info.meta.readTimes,
      title: curated.title,
      subtitle: curated.subtitle,
      formula: section.formula,
      primarySearch: [
        curated.title.en,
        curated.title.bn,
        ...curated.aliases,
      ]
        .join(" ")
        .toLowerCase(),
      bodySearch: [
        curated.subtitle.en,
        curated.subtitle.bn,
        section.heading.en,
        section.body.en,
      ]
        .join(" ")
        .toLowerCase(),
      snippetPool: [curated.subtitle.en, curated.subtitle.bn, section.body.en],
    });
  }

  return items;
}

export function getSearchIndex(): SearchIndexItem[] {
  if (!cachedIndex) {
    cachedIndex = buildSearchIndexFromSource(CURRICULUM_STAGES, LESSON_MAP);
  }
  return cachedIndex;
}

export function getSearchIndexStatsFromIndex(index: SearchIndexItem[]) {
  let lessons = 0;
  let sections = 0;
  let formulas = 0;
  let terms = 0;
  for (const item of index) {
    if (item.kind === "lesson") lessons++;
    else if (item.kind === "section") sections++;
    else if (item.kind === "formula") formulas++;
    else if (item.kind === "term") terms++;
  }
  return { lessons, sections, formulas, terms, total: index.length };
}

export function getSearchIndexStats() {
  return getSearchIndexStatsFromIndex(getSearchIndex());
}

function extractContextSnippet(
  pool: string[],
  rawQuery: string,
  tokens: string[]
): string | undefined {
  const qLower = rawQuery.toLowerCase();

  // 1. Prefer exact phrase match in any pool block
  for (const block of pool) {
    const idx = block.toLowerCase().indexOf(qLower);
    if (idx !== -1) {
      const start = Math.max(0, idx - 38);
      const end = Math.min(block.length, idx + qLower.length + 78);
      const prefix = start > 0 ? "…" : "";
      const suffix = end < block.length ? "…" : "";
      return `${prefix}${block.slice(start, end).trim()}${suffix}`;
    }
  }

  // 2. Fallback to first token match
  for (const token of tokens) {
    if (token.length < 2) continue;
    for (const block of pool) {
      const idx = block.toLowerCase().indexOf(token);
      if (idx !== -1) {
        const start = Math.max(0, idx - 34);
        const end = Math.min(block.length, idx + token.length + 82);
        const prefix = start > 0 ? "…" : "";
        const suffix = end < block.length ? "…" : "";
        return `${prefix}${block.slice(start, end).trim()}${suffix}`;
      }
    }
  }

  return undefined;
}

function scoreItem(
  item: SearchIndexItem,
  qLower: string,
  tokens: string[]
): number {
  const isCurated = item.id.startsWith("curated:");
  const primary = item.primarySearch;
  const body = item.bodySearch;

  // Numeric lesson jump ("31", "08", "8")
  const trimmedNum = qLower.replace(/^0+/, "");
  if (/^\d{1,2}$/.test(qLower)) {
    if (
      item.kind === "lesson" &&
      (item.lessonNumber === qLower ||
        item.lessonNumber.replace(/^0+/, "") === trimmedNum)
    ) {
      return 300;
    }
  }

  let score = 0;

  // Exact phrase matching
  const exactTitleEn = item.title.en.toLowerCase() === qLower;
  const exactTitleBn = item.title.bn.toLowerCase() === qLower;

  if (exactTitleEn || exactTitleBn) {
    score += 220;
  } else if (primary.startsWith(qLower)) {
    score += 170;
  } else if (primary.includes(qLower)) {
    score += 135;
  } else if (body.includes(qLower)) {
    score += 75;
  }

  // Multi-token check: every token must appear somewhere in primary + body
  if (tokens.length > 1) {
    const combined = `${primary} ${body}`;
    let matchedPrimary = 0;
    let matchedAny = 0;
    for (const t of tokens) {
      if (primary.includes(t)) {
        matchedPrimary++;
        matchedAny++;
      } else if (combined.includes(t)) {
        matchedAny++;
      }
    }
    if (matchedAny < tokens.length) {
      return 0;
    }
    score += matchedPrimary * 28 + (matchedAny - matchedPrimary) * 10;
  } else if (score === 0) {
    return 0;
  }

  // Kind weighting: promote curated terms, lessons, and direct section headings cleanly
  if (isCurated) score += 36;
  if (item.kind === "lesson" && primary.includes(qLower)) score += 26;
  if (item.kind === "section" && primary.includes(qLower)) score += 18;
  if (item.kind === "formula" && item.formula?.toLowerCase().includes(qLower)) {
    score += 20;
  }

  return score;
}

export function searchIndexItems(
  index: SearchIndexItem[],
  rawQuery: string,
  tab: SearchFilterTab = "all",
  limit = 28
): SearchResponse {
  const q = rawQuery.trim();

  if (!q) {
    const starterLessons = index
      .filter((i) => i.kind === "lesson")
      .slice(0, 8)
      .map((item) => ({ item, score: 100 }));
    return {
      results: starterLessons,
      counts: {
        all: starterLessons.length,
        lesson: starterLessons.length,
        section: 0,
        formula: 0,
        term: 0,
      },
    };
  }

  const qLower = q.toLowerCase();
  const tokens = qLower.split(/\s+/).filter(Boolean);

  const scored: SearchResult[] = [];
  const counts: Record<SearchFilterTab, number> = {
    all: 0,
    lesson: 0,
    section: 0,
    formula: 0,
    term: 0,
  };

  for (const item of index) {
    const score = scoreItem(item, qLower, tokens);
    if (score <= 0) continue;

    counts[item.kind]++;
    counts.all++;

    if (tab !== "all" && item.kind !== tab) continue;

    const matchInTitle =
      item.title.en.toLowerCase().includes(qLower) ||
      item.title.bn.toLowerCase().includes(qLower);

    const snippet =
      !matchInTitle || item.kind === "section"
        ? extractContextSnippet(item.snippetPool, q, tokens)
        : undefined;

    scored.push({ item, score, snippet });
  }

  scored.sort((a, b) => b.score - a.score);

  // Deduplicate near-identical anchors in "all" view so one section doesn't hog 4 slots
  const finalResults: SearchResult[] = [];
  const hrefCounts = new Map<string, number>();

  for (const entry of scored) {
    if (tab === "all") {
      const seen = hrefCounts.get(entry.item.href) ?? 0;
      if (seen >= 2) continue;
      hrefCounts.set(entry.item.href, seen + 1);
    }
    finalResults.push(entry);
    if (finalResults.length >= limit) break;
  }

  return { results: finalResults, counts };
}

export function searchCurriculum(
  rawQuery: string,
  tab: SearchFilterTab = "all",
  limit = 28
): SearchResponse {
  return searchIndexItems(getSearchIndex(), rawQuery, tab, limit);
}

export const QUICK_SUGGESTION_QUERIES = [
  "Oxford comma",
  "No sooner",
  "put up with",
  "Mandative",
  "Comma Splice",
  "OSASCOMP",
  "Quasi-Passive",
  "বিশেষ্য",
];
