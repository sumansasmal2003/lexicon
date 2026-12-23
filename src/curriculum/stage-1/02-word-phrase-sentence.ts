import { LessonContent } from "../types";

export const lesson02: LessonContent = {
  number: "02",
  slug: "word-phrase-sentence",
  stage: "stage-1",
  cefr: "Pre-A1",
  readTime: "13 min read",
  title: {
    en: "Word, Phrase & Sentence — First Look",
    bn: "শব্দ, শব্দগুচ্ছ ও বাক্যের প্রাথমিক ধারণা",
  },
  subtitle: {
    en: "See the complete architectural ladder of English—from morphemes and word building to phrases, clauses, subjects, predicates, and eliminating sentence errors.",
    bn: "ইংরেজি ভাষার পূর্ণাঙ্গ কাঠামো বুঝুন—শব্দগঠন, শব্দগুচ্ছ (Phrase), বাক্যাংশ (Clause), Subject-Predicate-এর সব ধরন এবং অসম্পূর্ণ বাক্য সংশোধনের নিয়মসহ।",
  },
  sections: [
    {
      id: "language-hierarchy",
      heading: {
        en: "1. The Complete Structural Ladder of English",
        bn: "১. ইংরেজি ভাষা গঠনের পূর্ণাঙ্গ সিঁড়ি",
      },
      body: {
        en: "Every piece of English writing is built from smaller units nesting cleanly inside larger ones. Knowing where each unit ends and the next begins gives you total clarity across all of grammar.",
        bn: "ইংরেজি ভাষার প্রতিটি রচনা ছোট ছোট একক মিলে বড় কাঠামো তৈরি করে। কোনটি শব্দ, কোনটি শব্দগুচ্ছ আর কোনটি পূর্ণ বাক্য—তা স্পষ্ট বুঝলে পুরো গ্রামার সহজ হয়ে যায়।",
      },
      formula: "Letter → Morpheme → Word → Phrase → Clause → Sentence → Paragraph",
      table: {
        caption: { en: "The 6 Core Units of Grammar", bn: "গ্রামারের ৬টি মূল একক" },
        headers: [
          { en: "Unit", bn: "একক" },
          { en: "What It Is", bn: "পরিচয়" },
          { en: "Example", bn: "উদাহরণ" },
        ],
        rows: [
          [{ en: "Letter", bn: "বর্ণ" }, { en: "Single alphabet symbol", bn: "বর্ণমালার একটি প্রতীক" }, "u, n, h, a, p, p, y"],
          [{ en: "Morpheme", bn: "রূপমূল" }, { en: "Smallest unit carrying meaning", bn: "ক্ষুদ্রতম অর্থবোধক অংশ" }, "un- (not) + happy + -ness"],
          [{ en: "Word", bn: "শব্দ" }, { en: "Standalone meaningful unit", bn: "স্বাধীন অর্থবোধক শব্দ" }, "unhappiness, garden, runs"],
          [{ en: "Phrase", bn: "শব্দগুচ্ছ" }, { en: "Word group WITHOUT subject + finite verb", bn: "Subject ও সমাপিকা ক্রিয়া ছাড়া শব্দগুচ্ছ" }, "in the quiet garden"],
          [{ en: "Clause", bn: "বাক্যাংশ" }, { en: "Word group WITH subject + finite verb", bn: "Subject ও সমাপিকা ক্রিয়াযুক্ত অংশ" }, "because the train arrived late"],
          [{ en: "Sentence", bn: "বাক্য" }, { en: "Complete independent thought", bn: "সম্পূর্ণ মনের ভাব প্রকাশক বাক্য" }, "We waited in the quiet garden because the train arrived late."],
        ],
      },
    },
    {
      id: "word-structure",
      heading: {
        en: "2. Inside a Word: Roots, Prefixes, Suffixes & Compounds",
        bn: "২. শব্দের ভেতরের গঠন: Root, Prefix, Suffix ও Compound Word",
      },
      body: {
        en: "Not every word is simple. Many English words grow by attaching a Prefix to the front (changing meaning), a Suffix to the end (often changing part of speech), or joining two whole words into a Compound Word.",
        bn: "অনেক ইংরেজি শব্দ মূল শব্দের (Root) আগে Prefix (উপসর্গ) যোগ করে অর্থ বদলায়, শেষে Suffix (প্রত্যয়) যোগ করে পদ বদলায়, অথবা দুটি পূর্ণ শব্দ জুড়ে Compound Word (যৌগিক শব্দ) তৈরি করে।",
      },
      examples: [
        { en: "Prefix (changes meaning): happy → unhappy | possible → impossible | write → rewrite | agree → disagree", bn: "Prefix (অর্থ বদলায় বা বিপরীত করে): unhappy (অসুখী), rewrite (পুনরায় লেখা)" },
        { en: "Suffix (changes word role): teach (verb) → teacher (noun) | care (noun) → careful (adj) → carefully (adv)", bn: "Suffix (পদ পরিবর্তন করে): teach → teacher, care → careful → carefully" },
        { en: "Compound Words — Closed: notebook, sunlight | Hyphenated: well-known, check-in | Open: post office, ice cream", bn: "Compound Word তিনভাবে লেখা হয়: একসাথে (notebook), হাইফেন দিয়ে (well-known), বা ফাঁকা রেখে (post office)।" },
      ],
    },
    {
      id: "phrase-vs-clause",
      heading: {
        en: "3. Phrase vs. Clause: The Crucial Difference",
        bn: "৩. Phrase বনাম Clause: সবচেয়ে জরুরি পার্থক্য",
      },
      body: {
        en: "Both a Phrase and a Clause are multi-word groups, so beginners frequently mix them up. The test is simple: look for a Subject + Finite Verb (a verb showing tense). A Phrase never has that pair; a Clause always has that pair.",
        bn: "Phrase এবং Clause দুটোই একাধিক শব্দের সমষ্টি, তাই অনেকে গুলিয়ে ফেলেন। চেনার উপায় খুব সহজ: Subject এবং Tense-যুক্ত Verb (Finite Verb) খুঁজুন। Phrase-এ এই জোড়া থাকে না; Clause-এ অবশ্যই থাকে।",
      },
      table: {
        caption: { en: "Quick Phrase vs. Clause Recognition", bn: "Phrase ও Clause চেনার তুলনামূলক ছক" },
        headers: [
          { en: "Expression", bn: "অংশ" },
          { en: "Category", bn: "ধরন" },
          { en: "Why?", bn: "কারণ" },
        ],
        rows: [
          ["a bright wooden lamp", { en: "Noun Phrase", bn: "Noun Phrase" }, { en: "No verb at all; acts like one noun", bn: "কোনো Verb নেই; একত্রে Noun-এর কাজ করছে" }],
          ["under the old bridge", { en: "Prepositional Phrase", bn: "Prepositional Phrase" }, { en: "Preposition + noun; no subject or verb", bn: "Preposition + Noun; কোনো Subject-Verb নেই" }],
          ["to finish the task", { en: "Infinitive Phrase", bn: "Infinitive Phrase" }, { en: "'to finish' is non-finite (no tense)", bn: "'to finish' অসমাপিকা ক্রিয়া, Tense নেই" }],
          ["when the bell rang", { en: "Dependent Clause", bn: "নির্ভরশীল Clause" }, { en: "Has Subject ('bell') + Verb ('rang'), but incomplete alone", bn: "Subject + Verb আছে, তবে একাকী সম্পূর্ণ অর্থ দেয় না" }],
          ["The students stood up.", { en: "Independent Clause / Sentence", bn: "স্বাধীন Clause / পূর্ণ বাক্য" }, { en: "Has Subject + Finite Verb AND expresses a full thought", bn: "Subject + Verb আছে এবং সম্পূর্ণ মনের ভাব প্রকাশ করছে" }],
        ],
      },
    },
    {
      id: "four-rules-of-sentence",
      heading: {
        en: "4. The 4 Requirements of a True Sentence",
        bn: "৪. একটি পূর্ণাঙ্গ বাক্যের ৪টি আবশ্যিক শর্ত",
      },
      body: {
        en: "A group of words becomes a valid English sentence only when it meets four tests: (1) Correct logical word order, (2) At least one Subject (stated or implied) and one Finite Verb, (3) Complete independent sense, and (4) Capitalization at the start with proper end punctuation (., ?, or !).",
        bn: "কয়েকটি শব্দকে তখনই পূর্ণাঙ্গ Sentence বলা যাবে যখন ৪টি শর্ত পূরণ হবে: (১) সঠিক শব্দক্রম (Word Order), (২) অন্তত একটি Subject (উল্লিখিত বা উহ্য) ও একটি Finite Verb, (৩) সম্পূর্ণ মনের ভাব প্রকাশ, এবং (৪) শুরুতে Capital Letter ও শেষে সঠিক বিরামচিহ্ন (. / ? / !)।",
      },
      comparisons: [
        {
          incorrect: "Plays football every evening Riya in the park.",
          correct: "Riya plays football in the park every evening.",
          explanation: {
            en: "All the words are present, but English demands clear Subject–Verb–Object word order to communicate sense.",
            bn: "সব শব্দ থাকলেও সাজানোর ক্রম (Word Order) ঠিক না হলে তা সঠিক ইংরেজি বাক্য হয় না।",
          },
        },
      ],
    },
    {
      id: "subject-and-predicate-complete",
      heading: {
        en: "5. Subject & Predicate: Simple, Complete, Compound & Hidden",
        bn: "৫. Subject ও Predicate-এর সকল ধরন (Simple, Complete, Compound ও উহ্য)",
      },
      body: {
        en: "Every sentence divides into Subject (who/what it is about) and Predicate (what is said about the subject). Both halves can be simple (just the core word), complete (core word plus all modifiers), or compound (two or more joined by 'and/or'). Also watch out for Imperative sentences (implied subject 'you') and 'There/Here' sentences (subject comes AFTER the verb).",
        bn: "প্রতিটি বাক্যের দুটি অংশ—Subject (উদ্দেশ্য) ও Predicate (বিধেয়)। উভয় অংশই Simple (মূল শব্দ), Complete (সম্পূর্ণ বিস্তারসহ), বা Compound (একাধিক যুক্ত) হতে পারে। এ ছাড়া আদেশমূলক বাক্যে Subject ('You') উহ্য থাকে এবং 'There/Here' দিয়ে শুরু বাক্যে Subject থাকে Verb-এর পরে।",
      },
      table: {
        caption: { en: "Every Type of Subject & Predicate", bn: "Subject ও Predicate-এর সব রূপ" },
        headers: [
          { en: "Pattern", bn: "ধরন" },
          { en: "Example (Subject bolded mentally via brackets)", bn: "উদাহরণ" },
        ],
        rows: [
          [{ en: "Simple vs. Complete Subject", bn: "Simple বনাম Complete Subject" }, "[The tall glass vase on the shelf] fell. → Simple Subject: 'vase'; Complete Subject: 'The tall glass vase on the shelf'."],
          [{ en: "Simple vs. Complete Predicate", bn: "Simple বনাম Complete Predicate" }, "The vase [shattered into tiny pieces]. → Simple Predicate: 'shattered'; Complete Predicate: 'shattered into tiny pieces'."],
          [{ en: "Compound Subject", bn: "যৌগিক Subject" }, "[Aarav and Meera] designed the poster together."],
          [{ en: "Compound Predicate", bn: "যৌগিক Predicate" }, "She [opened the laptop and reviewed every file]."],
          [{ en: "Hidden / Implied Subject", bn: "উহ্য Subject (Imperative)" }, "(You) [Close the window before leaving.]"],
          [{ en: "Inverted / Postponed Subject", bn: "উল্টো অবস্থানে Subject" }, "There are [three notebooks] on the desk. / Did [the parcel] arrive?"],
        ],
      },
      note: {
        en: "How to find the Subject instantly: Locate the main verb first, then ask 'Who?' or 'What?' before that verb. ('What are on the desk?' → 'three notebooks'.)",
        bn: "Subject বের করার সহজ কৌশল: আগে মূল Verb খুঁজুন, তারপর সেই Verb-কে 'কে?' বা 'কী?' দিয়ে প্রশ্ন করুন—যে উত্তর পাবেন সেটিই Subject।",
      },
    },
    {
      id: "fragments-runons-splices",
      heading: {
        en: "6. Three Classic Sentence Boundary Errors to Avoid",
        bn: "৬. বাক্যগঠনের ৩টি সাধারণ ভুল (Fragment, Run-on ও Comma Splice)",
      },
      body: {
        en: "Once you know what completes a sentence, you can immediately catch three major errors: (1) Sentence Fragment (an incomplete piece dressed like a sentence), (2) Fused / Run-on Sentence (two complete sentences smashed together with zero punctuation), and (3) Comma Splice (two complete sentences joined by only a comma).",
        bn: "পূর্ণ বাক্যের শর্ত জানলে ৩টি বড় ভুল সহজেই ধরা যায়: (১) Fragment — অসম্পূর্ণ অংশকে বাক্য হিসেবে লেখা, (২) Run-on Sentence — কোনো বিরামচিহ্ন ছাড়াই দুটি পূর্ণ বাক্য জুড়ে দেওয়া, এবং (৩) Comma Splice — শুধু কমা (,) দিয়ে দুটি স্বাধীন বাক্য জুড়ে দেওয়া।",
      },
      comparisons: [
        {
          incorrect: "Although we arrived twenty minutes early.",
          correct: "Although we arrived twenty minutes early, the front rows were already full.",
          explanation: {
            en: "Fragment: Starting with 'Although' creates a dependent clause that needs a main clause to complete the thought.",
            bn: "Fragment: 'Although' দিয়ে শুরু অংশটি নির্ভরশীল; এর সাথে একটি স্বাধীন বাক্যাংশ যোগ না করলে অর্থ অসম্পূর্ণ থাকে।",
          },
        },
        {
          incorrect: "The rain stopped the sun came out immediately.",
          correct: "The rain stopped, and the sun came out immediately.",
          explanation: {
            en: "Run-on (Fused) Sentence: Separate two independent clauses with a period, semicolon, or comma + coordinating conjunction (and/but/so).",
            bn: "Run-on ভুল: দুটি সম্পূর্ণ বাক্যকে ফুল-স্টপ, সেমিকোলন অথবা কমা + সংযোজক শব্দ (and/but/so) দিয়ে আলাদা করতে হয়।",
          },
        },
        {
          incorrect: "I checked my notes twice, I still missed one detail.",
          correct: "I checked my notes twice, yet I still missed one detail.",
          explanation: {
            en: "Comma Splice: A comma alone is too weak to glue two independent sentences—add a conjunction ('yet'/'but') or use a semicolon (;).",
            bn: "Comma Splice ভুল: শুধু কমা দুটি স্বাধীন বাক্যকে জুড়তে পারে না; সাথে 'but/yet' বা সেমিকোলন (;) ব্যবহার করুন।",
          },
        },
      ],
    },
  ],
  drill: [
    {
      id: "l02-q1",
      prompt: {
        en: "Which option correctly orders units from smallest to largest?",
        bn: "কোন ক্রমটি ছোট থেকে বড় একক অনুযায়ী সঠিকভাবে সাজানো?",
      },
      options: [
        "Word → Letter → Clause → Phrase → Sentence",
        "Letter → Word → Phrase → Clause → Sentence",
        "Letter → Phrase → Word → Sentence → Clause",
        "Phrase → Word → Clause → Letter → Sentence",
      ],
      correctIndex: 1,
      explanation: {
        en: "Letters build Words, Words group into Phrases, Subject + Verb forms a Clause, and complete independent ideas form Sentences.",
        bn: "বর্ণ থেকে শব্দ, শব্দ থেকে Phrase, Subject+Verb মিলে Clause এবং সম্পূর্ণ অর্থে Sentence গঠিত হয়।",
      },
    },
    {
      id: "l02-q2",
      prompt: {
        en: "Which of the following is a Clause (NOT a Phrase)?",
        bn: "নিচের কোনটি একটি Clause (Phrase নয়)?",
      },
      options: [
        "along the quiet riverbank",
        "to finish the assignment early",
        "while the rain fell steadily",
        "a very tall wooden bookcase",
      ],
      correctIndex: 2,
      explanation: {
        en: "'While the rain fell steadily' contains both a Subject ('the rain') and a finite Verb ('fell'), making it a dependent clause.",
        bn: "'While the rain fell steadily'-এ Subject ('the rain') এবং Tense-যুক্ত Verb ('fell') দুটোই আছে, তাই এটি Clause।",
      },
    },
    {
      id: "l02-q3",
      prompt: {
        en: "Identify the Simple Subject in: 'The bright red umbrella in the corner belongs to Nina.'",
        bn: "'The bright red umbrella in the corner belongs to Nina.' — এখানে Simple Subject কোনটি?",
      },
      options: ["corner", "Nina", "umbrella", "The bright red umbrella in the corner"],
      correctIndex: 2,
      explanation: {
        en: "'The bright red umbrella in the corner' is the Complete Subject; the single core noun 'umbrella' is the Simple Subject.",
        bn: "সম্পূর্ণ অংশটি Complete Subject, আর মূল একক শব্দ 'umbrella' হলো Simple Subject।",
      },
    },
    {
      id: "l02-q4",
      prompt: {
        en: "What is the grammatical Subject in: 'There were five books on the shelf'?",
        bn: "'There were five books on the shelf.' — এই বাক্যের প্রকৃত Subject কোনটি?",
      },
      options: ["There", "were", "five books", "the shelf"],
      correctIndex: 2,
      explanation: {
        en: "'There' is only an introductory placeholder; ask 'What were on the shelf?' → 'five books'.",
        bn: "'There' শুধু বাক্যের সূচনাকারী শব্দ; প্রকৃত Subject হলো 'five books' (যা Verb-এর পরে বসেছে)।",
      },
    },
    {
      id: "l02-q5",
      prompt: {
        en: "What is the subject of the imperative sentence: 'Please turn off the lights'?",
        bn: "'Please turn off the lights.' — এই আদেশমূলক বাক্যের Subject কী?",
      },
      options: ["Please", "the lights", "Implied 'You'", "There is no subject"],
      correctIndex: 2,
      explanation: {
        en: "Imperative commands always have the understood (hidden) subject '(You)'.",
        bn: "আদেশ বা অনুরোধমূলক বাক্যে 'You' সবসময় উহ্য (Implied) Subject হিসেবে থাকে।",
      },
    },
    {
      id: "l02-q6",
      prompt: {
        en: "Identify the error in: 'The traffic was heavy, we arrived on time anyway.'",
        bn: "'The traffic was heavy, we arrived on time anyway.' — এখানে কী ধরনের ভুল হয়েছে?",
      },
      options: [
        "Sentence Fragment",
        "Comma Splice",
        "Missing Verb",
        "No error",
      ],
      correctIndex: 1,
      explanation: {
        en: "Two complete sentences are joined using only a comma (a Comma Splice). Fix it with ', but' or a semicolon.",
        bn: "দুটি পূর্ণ স্বাধীন বাক্যকে শুধু কমা দিয়ে জোড়া হয়েছে, একে Comma Splice বলে। কমার পর 'but' বা সেমিকোলন বসাতে হবে।",
      },
    },
    {
      id: "l02-q7",
      prompt: {
        en: "In the word 'unhelpful', what is 'un-' and what is '-ful'?",
        bn: "'Unhelpful' শব্দে 'un-' এবং '-ful' যথাক্রমে কী?",
      },
      options: [
        "Root and Prefix",
        "Suffix and Prefix",
        "Prefix and Suffix",
        "Two Compound Words",
      ],
      correctIndex: 2,
      explanation: {
        en: "'un-' attaches before the root 'help' (Prefix), and '-ful' attaches after it (Suffix).",
        bn: "মূল শব্দ 'help'-এর আগে বসেছে Prefix ('un-') এবং পরে বসেছে Suffix ('-ful')।",
      },
    },
    {
      id: "l02-q8",
      prompt: {
        en: "Which sentence has a Compound Predicate?",
        bn: "নিচের কোন বাক্যে Compound Predicate (একই Subject-এর একাধিক ক্রিয়া) রয়েছে?",
      },
      options: [
        "Rohan and Kabir play chess.",
        "The cat jumped onto the wall and vanished into the garden.",
        "The tall pine tree swayed gently.",
        "After the rain stopped, we left.",
      ],
      correctIndex: 1,
      explanation: {
        en: "One subject ('The cat') performs two linked verbs ('jumped' and 'vanished'), forming a Compound Predicate.",
        bn: "একই Subject ('The cat') দুটি কাজ ('jumped' এবং 'vanished') করছে, তাই এটি Compound Predicate।",
      },
    },
  ],
};
