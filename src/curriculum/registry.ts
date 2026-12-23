import { LessonContent, StageDefinition, StageSlug } from "./types";
import {
  calculateLessonReadingTime,
  getLessonReadingTimes,
} from "./reading-time";

// Stage 1 — Implemented Lessons
import { lesson01 } from "./stage-1/01-letters-sounds-syllables";
import { lesson02 } from "./stage-1/02-word-phrase-sentence";
import { lesson03 } from "./stage-1/03-parts-of-speech";
import { lesson04 } from "./stage-1/04-nouns-and-types";
import { lesson05 } from "./stage-1/05-number-and-countability";
import { lesson06 } from "./stage-1/06-gender-and-noun-case";
import { lesson07 } from "./stage-1/07-pronouns-and-person";
import { lesson08 } from "./stage-1/08-articles";
import { lesson09 } from "./stage-1/09-determiners-and-quantifiers";
// Stage 2 — Implemented Lessons
import { lesson10 } from "./stage-2/10-adjectives-and-order";
import { lesson11 } from "./stage-2/11-degrees-of-comparison";
import { lesson12 } from "./stage-2/12-verbs-and-transitivity";
import { lesson13 } from "./stage-2/13-primary-auxiliaries";
import { lesson14 } from "./stage-2/14-verb-forms-and-conjugation";
import { lesson15 } from "./stage-2/15-basic-sentence-patterns";
import { lesson16 } from "./stage-2/16-introductory-there-and-it";
import { lesson17 } from "./stage-2/17-sentence-types-by-function";
import { lesson18 } from "./stage-2/18-negation-and-basic-questions";
// Stage 3 — Implemented Lessons
import { lesson19 } from "./stage-3/19-present-tenses";
import { lesson20 } from "./stage-3/20-past-tenses";
import { lesson21 } from "./stage-3/21-future-tenses";
import { lesson22 } from "./stage-3/22-past-habits-and-future-in-past";
import { lesson23 } from "./stage-3/23-tense-contrasts-and-sequence";
import { lesson24 } from "./stage-3/24-subject-verb-agreement";
import { lesson25 } from "./stage-3/25-adverbs-and-position";
import { lesson26 } from "./stage-3/26-intensifiers-and-degree-structures";
import { lesson27 } from "./stage-3/27-modal-verbs-present-future";
import { lesson28 } from "./stage-3/28-perfect-modals";
// Stage 4 — Implemented Lessons
import { lesson29 } from "./stage-4/29-prepositions-time-place-movement";
import { lesson30 } from "./stage-4/30-appropriate-prepositions";
import { lesson31 } from "./stage-4/31-phrasal-verbs";
import { lesson32 } from "./stage-4/32-conjunctions-and-interjections";
import { lesson33 } from "./stage-4/33-infinitives-and-gerunds";
import { lesson34 } from "./stage-4/34-participles-and-participial-clauses";
import { lesson35 } from "./stage-4/35-causative-verbs";
// Stage 5 — Implemented Lessons
import { lesson36 } from "./stage-5/36-phrases-in-depth";
import { lesson37 } from "./stage-5/37-noun-and-adverb-clauses";
import { lesson38 } from "./stage-5/38-relative-clauses";
import { lesson39 } from "./stage-5/39-sentence-types-by-structure";
import { lesson40 } from "./stage-5/40-advanced-questions-and-tags";
import { lesson41 } from "./stage-5/41-active-passive-voice-core";
import { lesson42 } from "./stage-5/42-advanced-passive-voice";
import { lesson43 } from "./stage-5/43-direct-and-indirect-speech";
import { lesson44 } from "./stage-5/44-conditionals-and-if-alternatives";
import { lesson45 } from "./stage-5/45-wishes-regrets-and-preferences";
import { lesson46 } from "./stage-5/46-transformation-and-synthesis";
// Stage 6 — Implemented Lessons
import { lesson47 } from "./stage-6/47-punctuation-and-capitalization";
import { lesson48 } from "./stage-6/48-spelling-rules-and-uk-us";
import { lesson49 } from "./stage-6/49-word-formation-and-vocabulary";
import { lesson50 } from "./stage-6/50-modifiers-and-clarity";
import { lesson51 } from "./stage-6/51-parallelism-comparisons-word-order";
import { lesson52 } from "./stage-6/52-confusable-words-and-collocations";
import { lesson53 } from "./stage-6/53-error-spotting-and-correction-lab";
// Stage 7 — Implemented Lessons
import { lesson54 } from "./stage-7/54-subjunctive-and-unreal-past";
import { lesson55 } from "./stage-7/55-inversion-and-fronting";
import { lesson56 } from "./stage-7/56-cleft-and-pseudo-cleft";
import { lesson57 } from "./stage-7/57-ellipsis-substitution-nominalization";
import { lesson58 } from "./stage-7/58-discourse-markers-cohesion-coherence";
import { lesson59 } from "./stage-7/59-register-style-tone-hedging";
import { lesson60 } from "./stage-7/60-idioms-proverbs-figures-of-speech";


const RAW_CURRICULUM_STAGES: StageDefinition[] = [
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
      { number: "01", slug: "letters-sounds-syllables", stage: "stage-1", title: { en: "Letters, Vowel & Consonant Sounds, Syllables", bn: "বর্ণমালা, স্বরধ্বনি-ব্যঞ্জনধ্বনি ও সিলেবল" }, readTime: "14 min" },
      { number: "02", slug: "word-phrase-sentence", stage: "stage-1", title: { en: "Word, Phrase & Sentence — First Look", bn: "শব্দ, শব্দগুচ্ছ ও বাক্যের প্রাথমিক ধারণা" }, readTime: "13 min" },
      { number: "03", slug: "parts-of-speech", stage: "stage-1", title: { en: "Parts of Speech — The 8 Building Blocks", bn: "পদ প্রকরণ — মৌলিক পদের পরিচিতি" }, readTime: "15 min" },
      { number: "04", slug: "nouns-and-types", stage: "stage-1", title: { en: "Nouns & Their Types", bn: "বিশেষ্য (Noun) ও তার প্রকারভেদ" }, readTime: "15 min" },
      { number: "05", slug: "number-and-countability", stage: "stage-1", title: { en: "Number (Singular & Plural) & Countability", bn: "বচন (একবচন-বহুবচন) ও গণনযোগ্যতা" }, readTime: "16 min" },
      { number: "06", slug: "gender-and-noun-case", stage: "stage-1", title: { en: "Gender & Noun Case ('s / of)", bn: "লিঙ্গ ও বিশেষ্যের কারক ও মালিকানা" }, readTime: "15 min" },
      { number: "07", slug: "pronouns-and-person", stage: "stage-1", title: { en: "Pronouns & Person (All 9 Types)", bn: "সর্বনাম (Pronoun) ও পুরুষ" }, readTime: "17 min" },
      { number: "08", slug: "articles", stage: "stage-1", title: { en: "Articles (a, an, the & Zero Article)", bn: "আর্টিকেল (a, an, the ও Zero Article)" }, readTime: "18 min" },
      { number: "09", slug: "determiners-and-quantifiers", stage: "stage-1", title: { en: "Determiners & Quantifiers", bn: "নির্দেশক ও পরিমাণবাচক শব্দ" }, readTime: "18 min" },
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
      { number: "10", slug: "adjectives-and-order", stage: "stage-2", title: { en: "Adjectives — Types, Position & Stacking Order", bn: "বিশেষণ (Adjective), অবস্থান ও সাজানোর ক্রম" }, readTime: "18 min" },
      { number: "11", slug: "degrees-of-comparison", stage: "stage-2", title: { en: "Degrees of Comparison & Degree Change", bn: "তুলনার মাত্রা (Positive, Comparative, Superlative)" }, readTime: "25 min" },
      { number: "12", slug: "verbs-and-transitivity", stage: "stage-2", title: { en: "Verbs — Action, Linking, Stative & Transitivity", bn: "ক্রিয়া (Verb) — ধরন, সকর্মক ও অকর্মক" }, readTime: "22 min" },
      { number: "13", slug: "primary-auxiliaries", stage: "stage-2", title: { en: "Primary Auxiliaries (Be, Have, Do)", bn: "প্রাথমিক সাহায্যকারী ক্রিয়া (Be, Have, Do)" }, readTime: "20 min" },
      { number: "14", slug: "verb-forms-and-conjugation", stage: "stage-2", title: { en: "Verb Forms & Conjugation (V1–V5)", bn: "ক্রিয়ার রূপভেদ (Regular ও Irregular Verbs)" }, readTime: "22 min" },
      { number: "15", slug: "basic-sentence-patterns", stage: "stage-2", title: { en: "Basic Sentence Patterns & Word Order", bn: "বাক্যগঠনের মূল কাঠামো (SVO, SVOO, SVOC)" }, readTime: "22 min" },
      { number: "16", slug: "introductory-there-and-it", stage: "stage-2", title: { en: "Introductory 'There' & Dummy 'It'", bn: "সূচনাকারী 'There' ও 'It'-এর ব্যবহার" }, readTime: "20 min" },
      { number: "17", slug: "sentence-types-by-function", stage: "stage-2", title: { en: "Sentence Types by Function & Mood Intro", bn: "অর্থ ও উদ্দেশ্য অনুসারে ৫ প্রকার বাক্য" }, readTime: "22 min" },
      { number: "18", slug: "negation-and-basic-questions", stage: "stage-2", title: { en: "Negation & Basic Question Formation", bn: "না-বাচক বাক্য ও প্রাথমিক প্রশ্ন গঠন" }, readTime: "22 min" },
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
      { number: "19", slug: "present-tenses", stage: "stage-3", title: { en: "Present Tenses (All 4 Forms)", bn: "বর্তমান কাল (Present — ৪টি ভাগ)" }, readTime: "24 min" },
      { number: "20", slug: "past-tenses", stage: "stage-3", title: { en: "Past Tenses (All 4 Forms & Narrative Tenses)", bn: "অতীত কাল (Past — ৪টি ভাগ ও বর্ণনামূলক কাল)" }, readTime: "25 min" },
      { number: "21", slug: "future-tenses", stage: "stage-3", title: { en: "Future Tenses & Future Expressions", bn: "ভবিষ্যৎ কাল (Future — ৪টি ভাগ ও ব্যবহার)" }, readTime: "25 min" },
      { number: "22", slug: "past-habits-and-future-in-past", stage: "stage-3", title: { en: "Past Habits & Future in the Past", bn: "অতীতের অভ্যাস ও অতীতে ভবিষ্যৎ পরিকল্পনা" }, readTime: "24 min" },
      { number: "23", slug: "tense-contrasts-and-sequence", stage: "stage-3", title: { en: "Tense Contrasts & Sequence of Tenses", bn: "কালের সূক্ষ্ম পার্থক্য ও ধারাবাহিকতা" }, readTime: "26 min" },
      { number: "24", slug: "subject-verb-agreement", stage: "stage-3", title: { en: "Subject–Verb Agreement (All 24 Rules)", bn: "কর্তা ও ক্রিয়ার সামঞ্জস্য (Agreement)" }, readTime: "26 min" },
      { number: "25", slug: "adverbs-and-placement", stage: "stage-3", title: { en: "Adverbs — Types, Formation, Comparison & Position", bn: "ক্রিয়াবিশেষণ (Adverb) — ধরন, তুলনা ও অবস্থান" }, readTime: "26 min" },
      { number: "26", slug: "intensifiers-and-degree", stage: "stage-3", title: { en: "Intensifiers & Degree Structures", bn: "মাত্রা ও তীব্রতা প্রকাশক গঠন" }, readTime: "26 min" },
      { number: "27", slug: "modal-verbs", stage: "stage-3", title: { en: "Modal Verbs — Present & Future", bn: "মডাল ভার্ব (can, could, may, must, should)" }, readTime: "26 min" },
      { number: "28", slug: "perfect-modals", stage: "stage-3", title: { en: "Perfect Modals (Past Deduction, Regret & Possibility)", bn: "অতীতের মডাল (must have, should have, could have)" }, readTime: "26 min" },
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
      { number: "29", slug: "prepositions", stage: "stage-4", title: { en: "Prepositions of Time, Place, Movement & Relations", bn: "পদান্বয়ী অব্যয় — সময়, স্থান ও দিক" }, readTime: "26 min" },
      { number: "30", slug: "appropriate-prepositions", stage: "stage-4", title: { en: "Appropriate (Fixed) Prepositions", bn: "নির্দিষ্ট প্রিপজিশন ও শব্দজোট" }, readTime: "28 min" },
      { number: "31", slug: "phrasal-verbs", stage: "stage-4", title: { en: "Phrasal Verbs (Separable, Inseparable & 3-Word Compendium)", bn: "ফ্রেজাল ভার্ব বা গ্রুপ ভার্ব" }, readTime: "45 min" },
      { number: "32", slug: "conjunctions-and-interjections", stage: "stage-4", title: { en: "Conjunctions & Interjections", bn: "সংযোজক অব্যয় (Conjunction) ও আবেগসূচক শব্দ" }, readTime: "26 min" },
      { number: "33", slug: "infinitives-and-gerunds", stage: "stage-4", title: { en: "Infinitives & Gerunds (Verb Patterns)", bn: "ইনফিনিটিভ ও জিরান্ড (Verb Patterns)" }, readTime: "28 min" },
      { number: "34", slug: "participles-and-participle-clauses", stage: "stage-4", title: { en: "Participles & Participial Clauses", bn: "পার্টিসিপল (V-ing, V3, Having + V3)" }, readTime: "28 min" },
      { number: "35", slug: "causative-verbs", stage: "stage-4", title: { en: "Causative Verbs (Make, Let, Have, Get & Help)", bn: "প্রযোজক ক্রিয়া (Causative Verbs)" }, readTime: "24 min" },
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
      { number: "36", slug: "phrases-in-depth", stage: "stage-5", title: { en: "Phrases in Depth (All 8 Phrase Types)", bn: "শব্দগুচ্ছের গভীর আলোচনা (সকল Phrase)" }, readTime: "26 min" },
      { number: "37", slug: "noun-and-adverb-clauses", stage: "stage-5", title: { en: "Noun Clauses & Adverb Clauses", bn: "Noun Clause ও Adverb Clause" }, readTime: "28 min" },
      { number: "38", slug: "relative-clauses", stage: "stage-5", title: { en: "Relative (Adjective) Clauses", bn: "Relative বা Adjective Clause" }, readTime: "28 min" },
      { number: "39", slug: "sentence-types-and-clause-analysis", stage: "stage-5", title: { en: "Sentence Types by Structure & Clause Analysis", bn: "গঠন অনুসারে বাক্য (Simple, Complex, Compound) ও বিশ্লেষণ" }, readTime: "28 min" },
      { number: "40", slug: "embedded-questions-and-tags", stage: "stage-5", title: { en: "Advanced Questions, Embedded Questions & Question Tags", bn: "পরোক্ষ প্রশ্ন (Embedded) ও কোয়েশ্চন ট্যাগ" }, readTime: "26 min" },
      { number: "41", slug: "active-and-passive-voice", stage: "stage-5", title: { en: "Active & Passive Voice — Core System", bn: "বাচ্য পরিবর্তন (Active ও Passive Voice — মূল নিয়ম)" }, readTime: "26 min" },
      { number: "42", slug: "advanced-passive-voice", stage: "stage-5", title: { en: "Advanced Passive Voice", bn: "উচ্চতর Passive Voice" }, readTime: "28 min" },
      { number: "43", slug: "direct-and-reported-speech", stage: "stage-5", title: { en: "Direct & Indirect (Reported) Speech", bn: "উক্তি পরিবর্তন (Narration — প্রত্যক্ষ ও পরোক্ষ)" }, readTime: "34 min" },
      { number: "44", slug: "conditionals-and-alternatives", stage: "stage-5", title: { en: "Conditionals (0, 1st, 2nd, 3rd, Mixed) & 'If' Alternatives", bn: "শর্তসাপেক্ষ বাক্য (Conditionals) ও বিকল্প সংযোজক" }, readTime: "28 min" },
      { number: "45", slug: "wishes-regrets-and-preferences", stage: "stage-5", title: { en: "Wishes, Regrets & Preferences", bn: "ইচ্ছা, আক্ষেপ ও পছন্দ (wish, if only, would rather)" }, readTime: "24 min" },
      { number: "46", slug: "transformation-and-synthesis", stage: "stage-5", title: { en: "Transformation & Synthesis of Sentences", bn: "বাক্য রূপান্তর ও সংযোজন (Joining ও Splitting)" }, readTime: "34 min" },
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
      { number: "47", slug: "punctuation-and-capitalization", stage: "stage-6", title: { en: "Punctuation & Capitalization Mastery", bn: "বিরামচিহ্ন ও বড় হাতের অক্ষরের সম্পূর্ণ নিয়ম" }, readTime: "28 min" },
      { number: "48", slug: "spelling-and-uk-us-english", stage: "stage-6", title: { en: "Spelling Rules & British vs. American English", bn: "বানানের নিয়ম ও ব্রিটিশ বনাম আমেরিকান ইংরেজি" }, readTime: "26 min" },
      { number: "49", slug: "word-formation-and-families", stage: "stage-6", title: { en: "Word Formation & Vocabulary Grammar", bn: "শব্দগঠন ও পদ পরিবর্তন (Word Families)" }, readTime: "28 min" },
      { number: "50", slug: "misplaced-dangling-modifiers", stage: "stage-6", title: { en: "Misplaced, Dangling & Squinting Modifiers", bn: "মডিফায়ারের সঠিক অবস্থান ও ত্রুটি সংশোধন" }, readTime: "26 min" },
      { number: "51", slug: "parallelism-and-comparisons", stage: "stage-6", title: { en: "Parallelism, Faulty Comparisons & Word Order", bn: "সমান্তরাল বাক্যগঠন (Parallelism) ও সঠিক তুলনা" }, readTime: "28 min" },
      { number: "52", slug: "confusables-homophones-collocations", stage: "stage-6", title: { en: "Confusable Words, Homophones & Collocations", bn: "বিভ্রান্তিকর শব্দ, সমোচ্চারিত শব্দ ও শব্দজোট" }, readTime: "28 min" },
      { number: "53", slug: "error-spotting-lab", stage: "stage-6", title: { en: "Error Spotting & Sentence Correction Lab", bn: "ব্যাকরণগত ভুল নির্ণয় ও বাক্য সংশোধন অনুশীলনী" }, readTime: "30 min" },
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
      { number: "54", slug: "subjunctive-and-unreal-past", stage: "stage-7", title: { en: "The Subjunctive Mood & Unreal Past", bn: "সাবজাঙ্কটিভ মুড ও অবাস্তব অতীত" }, readTime: "26 min" },
      { number: "55", slug: "inversion-and-fronting", stage: "stage-7", title: { en: "Inversion & Fronting for Emphasis", bn: "বাক্যের উল্টো গঠন ও জোর প্রদান (Inversion)" }, readTime: "28 min" },
      { number: "56", slug: "cleft-sentences", stage: "stage-7", title: { en: "Cleft & Pseudo-Cleft Sentences", bn: "বিভক্ত বাক্য ও নির্দিষ্ট অংশে জোর (Cleft)" }, readTime: "24 min" },
      { number: "57", slug: "ellipsis-substitution-nominalization", stage: "stage-7", title: { en: "Ellipsis, Substitution & Nominalization", bn: "শব্দলোপ, প্রতিস্থাপন ও বিশেষ্যকরণ" }, readTime: "28 min" },
      { number: "58", slug: "discourse-markers-and-cohesion", stage: "stage-7", title: { en: "Discourse Markers, Cohesion & Coherence", bn: "প্রবন্ধের সংহতি ও সংযোগকারী শব্দ" }, readTime: "28 min" },
      { number: "59", slug: "register-style-and-hedging", stage: "stage-7", title: { en: "Register, Style, Tone & Academic Hedging", bn: "ফর্মাল-ইনফর্মাল শৈলী ও একাডেমিক লিখন" }, readTime: "28 min" },
      { number: "60", slug: "idioms-proverbs-figures-of-speech", stage: "stage-7", title: { en: "Idioms, Proverbs & Figures of Speech", bn: "বাগধারা, প্রবাদ ও অলংকারশাস্ত্র (Figures of Speech)" }, readTime: "30 min" },
    ],
  },
];

const RAW_LESSON_MAP: Record<string, LessonContent> = {
  // Stage 1
  "stage-1/letters-sounds-syllables": lesson01,
  "stage-1/word-phrase-sentence": lesson02,
  "stage-1/parts-of-speech": lesson03,
  "stage-1/nouns-and-types": lesson04,
  "stage-1/number-and-countability": lesson05,
  "stage-1/gender-and-noun-case": lesson06,
  "stage-1/pronouns-and-person": lesson07,
  "stage-1/articles": lesson08,
  "stage-1/determiners-and-quantifiers": lesson09,
  // Stage 2
  "stage-2/adjectives-and-order": lesson10,
  "stage-2/degrees-of-comparison": lesson11,
  "stage-2/verbs-and-transitivity": lesson12,
  "stage-2/primary-auxiliaries": lesson13,
  "stage-2/verb-forms-and-conjugation": lesson14,
  "stage-2/basic-sentence-patterns": lesson15,
  "stage-2/introductory-there-and-it": lesson16,
  "stage-2/sentence-types-by-function": lesson17,
  "stage-2/negation-and-basic-questions": lesson18,
  // Stage 3
  "stage-3/present-tenses": lesson19,
  "stage-3/past-tenses": lesson20,
  "stage-3/future-tenses": lesson21,
  "stage-3/past-habits-and-future-in-past": lesson22,
  "stage-3/tense-contrasts-and-sequence": lesson23,
  "stage-3/subject-verb-agreement": lesson24,
  "stage-3/adverbs-and-placement": lesson25,
  "stage-3/intensifiers-and-degree": lesson26,
  "stage-3/modal-verbs": lesson27,
  "stage-3/perfect-modals": lesson28,
  // Stage 4
  "stage-4/prepositions": lesson29,
  "stage-4/appropriate-prepositions": lesson30,
  "stage-4/phrasal-verbs": lesson31,
  "stage-4/conjunctions-and-interjections": lesson32,
  "stage-4/infinitives-and-gerunds": lesson33,
  "stage-4/participles-and-participle-clauses": lesson34,
  "stage-4/causative-verbs": lesson35,
  // Stage 5
  "stage-5/phrases-in-depth": lesson36,
  "stage-5/noun-and-adverb-clauses": lesson37,
  "stage-5/relative-clauses": lesson38,
  "stage-5/sentence-types-and-clause-analysis": lesson39,
  "stage-5/embedded-questions-and-tags": lesson40,
  "stage-5/active-and-passive-voice": lesson41,
  "stage-5/advanced-passive-voice": lesson42,
  "stage-5/direct-and-reported-speech": lesson43,
  "stage-5/conditionals-and-alternatives": lesson44,
  "stage-5/wishes-regrets-and-preferences": lesson45,
  "stage-5/transformation-and-synthesis": lesson46,
  // Stage 6
  "stage-6/punctuation-and-capitalization": lesson47,
  "stage-6/spelling-and-uk-us-english": lesson48,
  "stage-6/word-formation-and-families": lesson49,
  "stage-6/misplaced-dangling-modifiers": lesson50,
  "stage-6/parallelism-and-comparisons": lesson51,
  "stage-6/confusables-homophones-collocations": lesson52,
  "stage-6/error-spotting-lab": lesson53,
  // Stage 7
  "stage-7/subjunctive-and-unreal-past": lesson54,
  "stage-7/inversion-and-fronting": lesson55,
  "stage-7/cleft-sentences": lesson56,
  "stage-7/ellipsis-substitution-nominalization": lesson57,
  "stage-7/discourse-markers-and-cohesion": lesson58,
  "stage-7/register-style-and-hedging": lesson59,
  "stage-7/idioms-proverbs-figures-of-speech": lesson60,


};

export const LESSON_MAP: Record<string, LessonContent> = Object.fromEntries(
  Object.entries(RAW_LESSON_MAP).map(([key, lesson]) => [
    key,
    {
      ...lesson,
      readTime: calculateLessonReadingTime(lesson, { mode: "both" }).label,
    },
  ])
);

export const CURRICULUM_STAGES: StageDefinition[] = RAW_CURRICULUM_STAGES.map(
  (stage) => ({
    ...stage,
    lessons: stage.lessons.map((meta) => {
      const fullLesson = LESSON_MAP[`${stage.slug}/${meta.slug}`];
      if (!fullLesson) return meta;
      const readTimes = getLessonReadingTimes(fullLesson);
      return {
        ...meta,
        readTime: `${readTimes.both} min`,
        readTimes,
      };
    }),
  })
);

export function getLessonContent(
  stage: string,
  slug: string
): LessonContent | null {
  return LESSON_MAP[`${stage}/${slug}`] ?? null;
}

export function isLessonImplemented(stage: string, slug: string): boolean {
  return Boolean(LESSON_MAP[`${stage}/${slug}`]);
}

export function getImplementedCount(): number {
  return Object.keys(LESSON_MAP).length;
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
