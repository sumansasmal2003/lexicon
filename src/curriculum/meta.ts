import type { StageDefinition, StageSlug } from "./types";

/**
 * Lightweight, client-safe curriculum index (zero full-lesson content imports).
 * Keeps Navbar, Sidebar, MobileNavDrawer, Footer, and Home free of the ~2.3 MB
 * lesson body modules, which remain strictly server-only in curriculum/registry.ts.
 */
export const CURRICULUM_STAGES: StageDefinition[] = [
  {
    slug: "stage-1",
    number: "01",
    levelLabel: "Pre-A1 – A1",
    title: {
      en: "Foundations: Sounds, Words & Naming",
      bn: "একদম শুরু: ধ্বনি, শব্দ ও নামকরণ",
    },
    description: {
      en: "Build the complete Noun Phrase from vowel sounds, syllables, and word classes to nouns, pronouns, articles, and quantifiers.",
      bn: "বর্ণমালা, স্বরধ্বনি, পদ প্রকরণ, বিশেষ্য, বচন, লিঙ্গ, সর্বনাম, আর্টিকেল ও নির্দেশকের মজবুত ভিত্তি তৈরি করুন।",
    },
    lessons: [
      { number: "01", slug: "letters-sounds-syllables", stage: "stage-1", title: { en: "Letters, Vowel & Consonant Sounds, Syllables", bn: "বর্ণমালা, স্বরধ্বনি-ব্যঞ্জনধ্বনি ও সিলেবল" }, readTime: "12 min", readTimes: { en: 10, bn: 10, both: 12 } },
      { number: "02", slug: "word-phrase-sentence", stage: "stage-1", title: { en: "Word, Phrase & Sentence — First Look", bn: "শব্দ, শব্দগুচ্ছ ও বাক্যের প্রাথমিক ধারণা" }, readTime: "10 min", readTimes: { en: 9, bn: 9, both: 10 } },
      { number: "03", slug: "parts-of-speech", stage: "stage-1", title: { en: "Parts of Speech — The 8 Building Blocks", bn: "পদ প্রকরণ — মৌলিক পদের পরিচিতি" }, readTime: "11 min", readTimes: { en: 9, bn: 9, both: 11 } },
      { number: "04", slug: "nouns-and-types", stage: "stage-1", title: { en: "Nouns & Their Types", bn: "বিশেষ্য (Noun) ও তার প্রকারভেদ" }, readTime: "11 min", readTimes: { en: 9, bn: 9, both: 11 } },
      { number: "05", slug: "number-and-countability", stage: "stage-1", title: { en: "Number (Singular & Plural) & Countability", bn: "বচন (একবচন-বহুবচন) ও গণনযোগ্যতা" }, readTime: "18 min", readTimes: { en: 15, bn: 15, both: 18 } },
      { number: "06", slug: "gender-and-noun-case", stage: "stage-1", title: { en: "Gender & Noun Case ('s / of)", bn: "লিঙ্গ ও বিশেষ্যের কারক ও মালিকানা" }, readTime: "17 min", readTimes: { en: 15, bn: 15, both: 17 } },
      { number: "07", slug: "pronouns-and-person", stage: "stage-1", title: { en: "Pronouns & Person (All 9 Types)", bn: "সর্বনাম (Pronoun) ও পুরুষ" }, readTime: "18 min", readTimes: { en: 15, bn: 15, both: 18 } },
      { number: "08", slug: "articles", stage: "stage-1", title: { en: "Articles (a, an, the & Zero Article)", bn: "আর্টিকেল (a, an, the ও Zero Article)" }, readTime: "20 min", readTimes: { en: 18, bn: 18, both: 20 } },
      { number: "09", slug: "determiners-and-quantifiers", stage: "stage-1", title: { en: "Determiners & Quantifiers", bn: "নির্দেশক ও পরিমাণবাচক শব্দ" }, readTime: "20 min", readTimes: { en: 17, bn: 16, both: 20 } },
    ],
  },
  {
    slug: "stage-2",
    number: "02",
    levelLabel: "A1 – A2",
    title: {
      en: "Describing, Action & Core Sentences",
      bn: "বিশেষণ, ক্রিয়া ও মূল বাক্যগঠন",
    },
    description: {
      en: "Master adjectives, degrees of comparison, core verbs, primary auxiliaries, verb forms, sentence patterns, negation, and basic questions.",
      bn: "বিশেষণ, তুলনার মাত্রা, ক্রিয়া, প্রাথমিক সাহায্যকারী ক্রিয়া, বাক্যগঠন ও প্রশ্ন-উত্তর তৈরি শিখুন।",
    },
    lessons: [
      { number: "10", slug: "adjectives-and-order", stage: "stage-2", title: { en: "Adjectives — Types, Position & Stacking Order", bn: "বিশেষণ (Adjective), অবস্থান ও সাজানোর ক্রম" }, readTime: "19 min", readTimes: { en: 16, bn: 16, both: 19 } },
      { number: "11", slug: "degrees-of-comparison", stage: "stage-2", title: { en: "Degrees of Comparison & Degree Change", bn: "তুলনার মাত্রা (Positive, Comparative, Superlative)" }, readTime: "33 min", readTimes: { en: 29, bn: 29, both: 33 } },
      { number: "12", slug: "verbs-and-transitivity", stage: "stage-2", title: { en: "Verbs — Action, Linking, Stative & Transitivity", bn: "ক্রিয়া (Verb) — ধরন, সকর্মক ও অকর্মক" }, readTime: "20 min", readTimes: { en: 17, bn: 16, both: 20 } },
      { number: "13", slug: "primary-auxiliaries", stage: "stage-2", title: { en: "Primary Auxiliaries (Be, Have, Do)", bn: "প্রাথমিক সাহায্যকারী ক্রিয়া (Be, Have, Do)" }, readTime: "20 min", readTimes: { en: 17, bn: 17, both: 20 } },
      { number: "14", slug: "verb-forms-and-conjugation", stage: "stage-2", title: { en: "Verb Forms & Conjugation (V1–V5)", bn: "ক্রিয়ার রূপভেদ (Regular ও Irregular Verbs)" }, readTime: "21 min", readTimes: { en: 19, bn: 19, both: 21 } },
      { number: "15", slug: "basic-sentence-patterns", stage: "stage-2", title: { en: "Basic Sentence Patterns & Word Order", bn: "বাক্যগঠনের মূল কাঠামো (SVO, SVOO, SVOC)" }, readTime: "18 min", readTimes: { en: 16, bn: 15, both: 18 } },
      { number: "16", slug: "introductory-there-and-it", stage: "stage-2", title: { en: "Introductory 'There' & Dummy 'It'", bn: "সূচনাকারী 'There' ও 'It'-এর ব্যবহার" }, readTime: "18 min", readTimes: { en: 16, bn: 16, both: 18 } },
      { number: "17", slug: "sentence-types-by-function", stage: "stage-2", title: { en: "Sentence Types by Function & Mood Intro", bn: "অর্থ ও উদ্দেশ্য অনুসারে ৫ প্রকার বাক্য" }, readTime: "18 min", readTimes: { en: 15, bn: 16, both: 18 } },
      { number: "18", slug: "negation-and-basic-questions", stage: "stage-2", title: { en: "Negation & Basic Question Formation", bn: "না-বাচক বাক্য ও প্রাথমিক প্রশ্ন গঠন" }, readTime: "20 min", readTimes: { en: 17, bn: 17, both: 20 } },
    ],
  },
  {
    slug: "stage-3",
    number: "03",
    levelLabel: "A2 – B1",
    title: {
      en: "Tenses, Agreement, Adverbs & Modals",
      bn: "কাল, সামঞ্জস্য, অ্যাডভার্ব ও মডাল",
    },
    description: {
      en: "Gain full control over all 12 tenses, past habits, sequence of tenses, subject–verb agreement, adverbs, intensifiers, and modals.",
      bn: "১২টি Tense, অতীতের অভ্যাস, কর্তা-ক্রিয়ার সামঞ্জস্য, অ্যাডভার্ব, মাত্রাবাচক গঠন ও মডাল ভার্ব আয়ত্ত করুন।",
    },
    lessons: [
      { number: "19", slug: "present-tenses", stage: "stage-3", title: { en: "Present Tenses (All 4 Forms)", bn: "বর্তমান কাল (Present — ৪টি ভাগ)" }, readTime: "24 min", readTimes: { en: 21, bn: 21, both: 24 } },
      { number: "20", slug: "past-tenses", stage: "stage-3", title: { en: "Past Tenses (All 4 Forms & Narrative Tenses)", bn: "অতীত কাল (Past — ৪টি ভাগ ও বর্ণনামূলক কাল)" }, readTime: "23 min", readTimes: { en: 20, bn: 20, both: 23 } },
      { number: "21", slug: "future-tenses", stage: "stage-3", title: { en: "Future Tenses & Future Expressions", bn: "ভবিষ্যৎ কাল (Future — ৪টি ভাগ ও ব্যবহার)" }, readTime: "22 min", readTimes: { en: 20, bn: 20, both: 22 } },
      { number: "22", slug: "past-habits-and-future-in-past", stage: "stage-3", title: { en: "Past Habits & Future in the Past", bn: "অতীতের অভ্যাস ও অতীতে ভবিষ্যৎ পরিকল্পনা" }, readTime: "23 min", readTimes: { en: 20, bn: 20, both: 23 } },
      { number: "23", slug: "tense-contrasts-and-sequence", stage: "stage-3", title: { en: "Tense Contrasts & Sequence of Tenses", bn: "কালের সূক্ষ্ম পার্থক্য ও ধারাবাহিকতা" }, readTime: "22 min", readTimes: { en: 19, bn: 20, both: 22 } },
      { number: "24", slug: "subject-verb-agreement", stage: "stage-3", title: { en: "Subject–Verb Agreement (All 24 Rules)", bn: "কর্তা ও ক্রিয়ার সামঞ্জস্য (Agreement)" }, readTime: "23 min", readTimes: { en: 20, bn: 20, both: 23 } },
      { number: "25", slug: "adverbs-and-placement", stage: "stage-3", title: { en: "Adverbs — Types, Formation, Comparison & Position", bn: "ক্রিয়াবিশেষণ (Adverb) — ধরন, তুলনা ও অবস্থান" }, readTime: "24 min", readTimes: { en: 21, bn: 20, both: 24 } },
      { number: "26", slug: "intensifiers-and-degree", stage: "stage-3", title: { en: "Intensifiers & Degree Structures", bn: "মাত্রা ও তীব্রতা প্রকাশক গঠন" }, readTime: "24 min", readTimes: { en: 21, bn: 21, both: 24 } },
      { number: "27", slug: "modal-verbs", stage: "stage-3", title: { en: "Modal Verbs — Present & Future", bn: "মডাল ভার্ব (can, could, may, must, should)" }, readTime: "23 min", readTimes: { en: 20, bn: 21, both: 23 } },
      { number: "28", slug: "perfect-modals", stage: "stage-3", title: { en: "Perfect Modals (Past Deduction, Regret & Possibility)", bn: "অতীতের মডাল (must have, should have, could have)" }, readTime: "22 min", readTimes: { en: 19, bn: 19, both: 22 } },
    ],
  },
  {
    slug: "stage-4",
    number: "04",
    levelLabel: "B1 – B2",
    title: {
      en: "Prepositions, Connectors & Verb Patterns",
      bn: "প্রিপজিশন, সংযোজক ও অসমাপিকা ক্রিয়া",
    },
    description: {
      en: "Bridge simple clauses into richer English using prepositions, phrasal verbs, conjunctions, infinitives, gerunds, participles, and causatives.",
      bn: "প্রিপজিশন, ফ্রেজাল ভার্ব, কনজাংশন, ইনফিনিটিভ, জিরান্ড, পার্টিসিপল ও প্রযোজক ক্রিয়ার পূর্ণ ব্যবহার শিখুন।",
    },
    lessons: [
      { number: "29", slug: "prepositions", stage: "stage-4", title: { en: "Prepositions of Time, Place, Movement & Relations", bn: "পদান্বয়ী অব্যয় — সময়, স্থান ও দিক" }, readTime: "28 min", readTimes: { en: 24, bn: 24, both: 28 } },
      { number: "30", slug: "appropriate-prepositions", stage: "stage-4", title: { en: "Appropriate (Fixed) Prepositions", bn: "নির্দিষ্ট প্রিপজিশন ও শব্দজোট" }, readTime: "27 min", readTimes: { en: 25, bn: 26, both: 27 } },
      { number: "31", slug: "phrasal-verbs", stage: "stage-4", title: { en: "Phrasal Verbs (Separable, Inseparable & 3-Word Compendium)", bn: "ফ্রেজাল ভার্ব বা গ্রুপ ভার্ব" }, readTime: "55 min", readTimes: { en: 53, bn: 55, both: 55 } },
      { number: "32", slug: "conjunctions-and-interjections", stage: "stage-4", title: { en: "Conjunctions & Interjections", bn: "সংযোজক অব্যয় (Conjunction) ও আবেগসূচক শব্দ" }, readTime: "24 min", readTimes: { en: 22, bn: 22, both: 24 } },
      { number: "33", slug: "infinitives-and-gerunds", stage: "stage-4", title: { en: "Infinitives & Gerunds (Verb Patterns)", bn: "ইনফিনিটিভ ও জিরান্ড (Verb Patterns)" }, readTime: "26 min", readTimes: { en: 23, bn: 23, both: 26 } },
      { number: "34", slug: "participles-and-participle-clauses", stage: "stage-4", title: { en: "Participles & Participial Clauses", bn: "পার্টিসিপল (V-ing, V3, Having + V3)" }, readTime: "23 min", readTimes: { en: 21, bn: 20, both: 23 } },
      { number: "35", slug: "causative-verbs", stage: "stage-4", title: { en: "Causative Verbs (Make, Let, Have, Get & Help)", bn: "প্রযোজক ক্রিয়া (Causative Verbs)" }, readTime: "22 min", readTimes: { en: 20, bn: 19, both: 22 } },
    ],
  },
  {
    slug: "stage-5",
    number: "05",
    levelLabel: "B1+ – B2",
    title: {
      en: "Clauses, Voice, Narration & Transformation",
      bn: "ক্লজ, বাচ্য, উক্তি ও বাক্য রূপান্তর",
    },
    description: {
      en: "Engineer complex sentences with phrases, clauses, question tags, core & advanced voice, reported speech, conditionals, wishes, and transformations.",
      bn: "ফ্রেজ, ক্লজ, কোয়েশ্চন ট্যাগ, Active-Passive Voice, Narration, শর্তসাপেক্ষ বাক্য ও বাক্য রূপান্তর আয়ত্ত করুন।",
    },
    lessons: [
      { number: "36", slug: "phrases-in-depth", stage: "stage-5", title: { en: "Phrases in Depth (All 8 Phrase Types)", bn: "শব্দগুচ্ছের গভীর আলোচনা (সকল Phrase)" }, readTime: "18 min", readTimes: { en: 16, bn: 15, both: 18 } },
      { number: "37", slug: "noun-and-adverb-clauses", stage: "stage-5", title: { en: "Noun Clauses & Adverb Clauses", bn: "Noun Clause ও Adverb Clause" }, readTime: "22 min", readTimes: { en: 19, bn: 19, both: 22 } },
      { number: "38", slug: "relative-clauses", stage: "stage-5", title: { en: "Relative (Adjective) Clauses", bn: "Relative বা Adjective Clause" }, readTime: "25 min", readTimes: { en: 22, bn: 22, both: 25 } },
      { number: "39", slug: "sentence-types-and-clause-analysis", stage: "stage-5", title: { en: "Sentence Types by Structure & Clause Analysis", bn: "গঠন অনুসারে বাক্য (Simple, Complex, Compound) ও বিশ্লেষণ" }, readTime: "24 min", readTimes: { en: 21, bn: 21, both: 24 } },
      { number: "40", slug: "embedded-questions-and-tags", stage: "stage-5", title: { en: "Advanced Questions, Embedded Questions & Question Tags", bn: "পরোক্ষ প্রশ্ন (Embedded) ও কোয়েশ্চন ট্যাগ" }, readTime: "20 min", readTimes: { en: 18, bn: 18, both: 20 } },
      { number: "41", slug: "active-and-passive-voice", stage: "stage-5", title: { en: "Active & Passive Voice — Core System", bn: "বাচ্য পরিবর্তন (Active ও Passive Voice — মূল নিয়ম)" }, readTime: "24 min", readTimes: { en: 22, bn: 21, both: 24 } },
      { number: "42", slug: "advanced-passive-voice", stage: "stage-5", title: { en: "Advanced Passive Voice", bn: "উচ্চতর Passive Voice" }, readTime: "24 min", readTimes: { en: 22, bn: 21, both: 24 } },
      { number: "43", slug: "direct-and-reported-speech", stage: "stage-5", title: { en: "Direct & Indirect (Reported) Speech", bn: "উক্তি পরিবর্তন (Narration — প্রত্যক্ষ ও পরোক্ষ)" }, readTime: "28 min", readTimes: { en: 26, bn: 26, both: 28 } },
      { number: "44", slug: "conditionals-and-alternatives", stage: "stage-5", title: { en: "Conditionals (0, 1st, 2nd, 3rd, Mixed) & 'If' Alternatives", bn: "শর্তসাপেক্ষ বাক্য (Conditionals) ও বিকল্প সংযোজক" }, readTime: "21 min", readTimes: { en: 19, bn: 18, both: 21 } },
      { number: "45", slug: "wishes-regrets-and-preferences", stage: "stage-5", title: { en: "Wishes, Regrets & Preferences", bn: "ইচ্ছা, আক্ষেপ ও পছন্দ (wish, if only, would rather)" }, readTime: "20 min", readTimes: { en: 18, bn: 17, both: 20 } },
      { number: "46", slug: "transformation-and-synthesis", stage: "stage-5", title: { en: "Transformation & Synthesis of Sentences", bn: "বাক্য রূপান্তর ও সংযোজন (Joining ও Splitting)" }, readTime: "28 min", readTimes: { en: 26, bn: 26, both: 28 } },
    ],
  },
  {
    slug: "stage-6",
    number: "06",
    levelLabel: "B2 – C1",
    title: {
      en: "Precision, Mechanics, Word Mastery & Error Lab",
      bn: "সঠিকতা, বানান ও ভুল সংশোধন",
    },
    description: {
      en: "Eliminate writing and exam errors with punctuation, spelling rules, UK vs. US English, word formation, modifiers, parallelism, and confusables.",
      bn: "বিরামচিহ্ন, বানানের নিয়ম, ব্রিটিশ-আমেরিকান পার্থক্য, শব্দগঠন, মডিফায়ার, সমান্তরাল গঠন ও ভুল নির্ণয় শিখুন।",
    },
    lessons: [
      { number: "47", slug: "punctuation-and-capitalization", stage: "stage-6", title: { en: "Punctuation & Capitalization Mastery", bn: "বিরামচিহ্ন ও বড় হাতের অক্ষরের সম্পূর্ণ নিয়ম" }, readTime: "22 min", readTimes: { en: 21, bn: 21, both: 22 } },
      { number: "48", slug: "spelling-and-uk-us-english", stage: "stage-6", title: { en: "Spelling Rules & British vs. American English", bn: "বানানের নিয়ম ও ব্রিটিশ বনাম আমেরিকান ইংরেজি" }, readTime: "19 min", readTimes: { en: 18, bn: 18, both: 19 } },
      { number: "49", slug: "word-formation-and-families", stage: "stage-6", title: { en: "Word Formation & Vocabulary Grammar", bn: "শব্দগঠন ও পদ পরিবর্তন (Word Families)" }, readTime: "19 min", readTimes: { en: 17, bn: 16, both: 19 } },
      { number: "50", slug: "misplaced-dangling-modifiers", stage: "stage-6", title: { en: "Misplaced, Dangling & Squinting Modifiers", bn: "মডিফায়ারের সঠিক অবস্থান ও ত্রুটি সংশোধন" }, readTime: "19 min", readTimes: { en: 17, bn: 17, both: 19 } },
      { number: "51", slug: "parallelism-and-comparisons", stage: "stage-6", title: { en: "Parallelism, Faulty Comparisons & Word Order", bn: "সমান্তরাল বাক্যগঠন (Parallelism) ও সঠিক তুলনা" }, readTime: "21 min", readTimes: { en: 19, bn: 19, both: 21 } },
      { number: "52", slug: "confusables-homophones-collocations", stage: "stage-6", title: { en: "Confusable Words, Homophones & Collocations", bn: "বিভ্রান্তিকর শব্দ, সমোচ্চারিত শব্দ ও শব্দজোট" }, readTime: "23 min", readTimes: { en: 21, bn: 21, both: 23 } },
      { number: "53", slug: "error-spotting-lab", stage: "stage-6", title: { en: "Error Spotting & Sentence Correction Lab", bn: "ব্যাকরণগত ভুল নির্ণয় ও বাক্য সংশোধন অনুশীলনী" }, readTime: "22 min", readTimes: { en: 20, bn: 20, both: 22 } },
    ],
  },
  {
    slug: "stage-7",
    number: "07",
    levelLabel: "C1 – C2",
    title: {
      en: "Advanced, Rhetorical & Academic Mastery",
      bn: "উচ্চতর দক্ষতা ও প্রাঞ্জল ইংরেজি",
    },
    description: {
      en: "Achieve native-level elegance with subjunctive mood, inversion, cleft sentences, ellipsis, nominalization, discourse cohesion, hedging, and figures of speech.",
      bn: "সাবজাঙ্কটিভ মুড, ইনভার্শন, ক্লেফ্ট বাক্য, শব্দলোপ, প্রবন্ধের সংহতি, ফর্মাল শৈলী, বাগধারা ও অলংকারশাস্ত্র আয়ত্ত করুন।",
    },
    lessons: [
      { number: "54", slug: "subjunctive-and-unreal-past", stage: "stage-7", title: { en: "The Subjunctive Mood & Unreal Past", bn: "সাবজাঙ্কটিভ মুড ও অবাস্তব অতীত" }, readTime: "15 min", readTimes: { en: 14, bn: 14, both: 15 } },
      { number: "55", slug: "inversion-and-fronting", stage: "stage-7", title: { en: "Inversion & Fronting for Emphasis", bn: "বাক্যের উল্টো গঠন ও জোর প্রদান (Inversion)" }, readTime: "16 min", readTimes: { en: 15, bn: 15, both: 16 } },
      { number: "56", slug: "cleft-sentences", stage: "stage-7", title: { en: "Cleft & Pseudo-Cleft Sentences", bn: "বিভক্ত বাক্য ও নির্দিষ্ট অংশে জোর (Cleft)" }, readTime: "15 min", readTimes: { en: 14, bn: 14, both: 15 } },
      { number: "57", slug: "ellipsis-substitution-nominalization", stage: "stage-7", title: { en: "Ellipsis, Substitution & Nominalization", bn: "শব্দলোপ, প্রতিস্থাপন ও বিশেষ্যকরণ" }, readTime: "16 min", readTimes: { en: 15, bn: 14, both: 16 } },
      { number: "58", slug: "discourse-markers-and-cohesion", stage: "stage-7", title: { en: "Discourse Markers, Cohesion & Coherence", bn: "প্রবন্ধের সংহতি ও সংযোগকারী শব্দ" }, readTime: "18 min", readTimes: { en: 16, bn: 15, both: 18 } },
      { number: "59", slug: "register-style-and-hedging", stage: "stage-7", title: { en: "Register, Style, Tone & Academic Hedging", bn: "ফর্মাল-ইনফর্মাল শৈলী ও একাডেমিক লিখন" }, readTime: "17 min", readTimes: { en: 16, bn: 16, both: 17 } },
      { number: "60", slug: "idioms-proverbs-figures-of-speech", stage: "stage-7", title: { en: "Idioms, Proverbs & Figures of Speech", bn: "বাগধারা, প্রবাদ ও অলংকারশাস্ত্র (Figures of Speech)" }, readTime: "19 min", readTimes: { en: 18, bn: 18, both: 19 } },
    ],
  },
];

export const IMPLEMENTED_LESSON_KEYS = new Set<string>([
  "stage-1/articles",
  "stage-1/determiners-and-quantifiers",
  "stage-1/gender-and-noun-case",
  "stage-1/letters-sounds-syllables",
  "stage-1/nouns-and-types",
  "stage-1/number-and-countability",
  "stage-1/parts-of-speech",
  "stage-1/pronouns-and-person",
  "stage-1/word-phrase-sentence",
  "stage-2/adjectives-and-order",
  "stage-2/basic-sentence-patterns",
  "stage-2/degrees-of-comparison",
  "stage-2/introductory-there-and-it",
  "stage-2/negation-and-basic-questions",
  "stage-2/primary-auxiliaries",
  "stage-2/sentence-types-by-function",
  "stage-2/verb-forms-and-conjugation",
  "stage-2/verbs-and-transitivity",
  "stage-3/adverbs-and-placement",
  "stage-3/future-tenses",
  "stage-3/intensifiers-and-degree",
  "stage-3/modal-verbs",
  "stage-3/past-habits-and-future-in-past",
  "stage-3/past-tenses",
  "stage-3/perfect-modals",
  "stage-3/present-tenses",
  "stage-3/subject-verb-agreement",
  "stage-3/tense-contrasts-and-sequence",
  "stage-4/appropriate-prepositions",
  "stage-4/causative-verbs",
  "stage-4/conjunctions-and-interjections",
  "stage-4/infinitives-and-gerunds",
  "stage-4/participles-and-participle-clauses",
  "stage-4/phrasal-verbs",
  "stage-4/prepositions",
  "stage-5/active-and-passive-voice",
  "stage-5/advanced-passive-voice",
  "stage-5/conditionals-and-alternatives",
  "stage-5/direct-and-reported-speech",
  "stage-5/embedded-questions-and-tags",
  "stage-5/noun-and-adverb-clauses",
  "stage-5/phrases-in-depth",
  "stage-5/relative-clauses",
  "stage-5/sentence-types-and-clause-analysis",
  "stage-5/transformation-and-synthesis",
  "stage-5/wishes-regrets-and-preferences",
  "stage-6/confusables-homophones-collocations",
  "stage-6/error-spotting-lab",
  "stage-6/misplaced-dangling-modifiers",
  "stage-6/parallelism-and-comparisons",
  "stage-6/punctuation-and-capitalization",
  "stage-6/spelling-and-uk-us-english",
  "stage-6/word-formation-and-families",
  "stage-7/cleft-sentences",
  "stage-7/discourse-markers-and-cohesion",
  "stage-7/ellipsis-substitution-nominalization",
  "stage-7/idioms-proverbs-figures-of-speech",
  "stage-7/inversion-and-fronting",
  "stage-7/register-style-and-hedging",
  "stage-7/subjunctive-and-unreal-past",
]);

export function isLessonImplemented(stage: string, slug: string): boolean {
  return IMPLEMENTED_LESSON_KEYS.has(`${stage}/${slug}`);
}

export function getImplementedCount(): number {
  return IMPLEMENTED_LESSON_KEYS.size;
}

export function getAllLessonsFlat() {
  return CURRICULUM_STAGES.flatMap((stage) =>
    stage.lessons.map((lesson) => ({
      ...lesson,
      stageTitle: stage.title,
      levelLabel: stage.levelLabel,
    }))
  );
}

export function getStageBySlug(slug: StageSlug | string) {
  return CURRICULUM_STAGES.find((s) => s.slug === slug);
}
