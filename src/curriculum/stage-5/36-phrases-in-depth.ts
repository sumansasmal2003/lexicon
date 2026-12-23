import { LessonContent } from "../types";

export const lesson36: LessonContent = {
  number: "36",
  slug: "phrases-in-depth",
  stage: "stage-5",
  cefr: "B1–C1",
  readTime: "26 min read",
  title: {
    en: "Phrases in Depth (All 8 Phrase Types)",
    bn: "বাক্যাংশের গভীর বিশ্লেষণ (Phrases — ৮টি মূল প্রকারভেদ)",
  },
  subtitle: {
    en: "Master the building blocks of complex English syntax—distinguishing Phrases from Clauses, analyzing all 8 core phrase types (Noun, Verb, Adjective, Adverb, Prepositional, Infinitive, Gerund & Participial), plus Appositive & Absolute phrases and misplaced-phrase repairs.",
    bn: "জটিল ইংরেজি বাক্যগঠনের মূল ভিত্তি আয়ত্ত করুন—Phrase বনাম Clause-এর পার্থক্য, ৮টি মূল Phrase (Noun, Verb, Adjective, Adverb, Prepositional, Infinitive, Gerund ও Participial), Appositive ও Absolute Phrase এবং ভুল অবস্থানের সংশোধনসহ।",
  },
  sections: [
    {
      id: "phrase-vs-clause-vs-sentence",
      heading: {
        en: "1. What Is a Phrase? (Phrase vs. Clause vs. Sentence — The Finite Verb Test)",
        bn: "১. Phrase (বাক্যাংশ) কী? Phrase, Clause ও Sentence-এর নির্ভুল পার্থক্য",
      },
      body: {
        en: "A Phrase is a group of two or more words that work together as ONE single grammatical unit (like a single noun, adjective, or adverb), WITHOUT containing a Subject + Finite Verb pair. That single test separates Phrases from Clauses 100% of the time: if there is a Subject + Finite Verb, it is a CLAUSE; if not, it is a PHRASE!",
        bn: "দুই বা ততোধিক শব্দ একত্রে বসে যখন একটি একক পদ (যেমন একটি Noun, Adjective বা Adverb)-এর মতো কাজ করে, কিন্তু তার ভেতরে কোনো Subject + Finite Verb (সমাপিকা ক্রিয়া) থাকে না, তখন তাকে Phrase (বাক্যাংশ) বলে। Subject + Finite Verb থাকলেই সেটি Clause, আর না থাকলেই সেটি Phrase!",
      },
      formula: "PHRASE = Group of words, NO Subject + Finite Verb   |   CLAUSE = Has Subject + Finite Verb   |   SENTENCE = 1+ Independent Clauses expressing a complete thought",
      table: {
        caption: {
          en: "Side-by-Side Comparison: Word → Phrase → Clause → Sentence",
          bn: "শব্দ, Phrase, Clause এবং Sentence-এর তুলনামূলক ছক",
        },
        headers: [
          { en: "Unit", bn: "একক" },
          { en: "Has Subject + Finite Verb?", bn: "Subject + Finite Verb আছে?" },
          { en: "Example", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Single Word", bn: "১. একক শব্দ" },
            "No",
            "morning",
          ],
          [
            { en: "2. Phrase", bn: "২. Phrase (বাক্যাংশ)" },
            "No (Acts as ONE part of speech)",
            "on a misty winter morning (Prepositional Phrase — no verb!)",
          ],
          [
            { en: "3. Dependent Clause", bn: "৩. অধীন Clause" },
            "Yes (Subject: 'mist' + Finite Verb: 'settled') — incomplete alone",
            "while thick mist settled over Debra",
          ],
          [
            { en: "4. Complete Sentence", bn: "৪. পূর্ণাঙ্গ Sentence" },
            "Yes (Complete independent thought)",
            "We cycled to the station on a misty winter morning.",
          ],
        ],
      },
      note: {
        en: "Watch the Non-Finite Verb Trap! Phrases like 'walking down the lane' or 'to master English grammar' contain verb-like words ('walking', 'to master'), yet they are STILL PHRASES—not clauses—because participles, gerunds, and infinitives are Non-Finite Verbs without tense or a grammatical subject!",
        bn: "সতর্কতা: 'walking down the lane' বা 'to master grammar'-এর ভেতরে Verb-জাত শব্দ থাকলেও এগুলো Clause নয়, Phrase! কারণ V-ing এবং to+V1 হলো Non-Finite Verb—এদের নিজস্ব Subject ও Tense নেই।",
      },
    },
    {
      id: "four-core-structural-phrases",
      heading: {
        en: "2. The First 4 Core Phrases: Noun, Verb, Adjective & Adverb Phrases",
        bn: "২. প্রথম ৪টি মূল Phrase: Noun, Verb, Adjective এবং Adverb Phrase",
      },
      body: {
        en: "Every core phrase is named after its HEAD WORD—the central word that carries the phrase's main meaning and decides what grammatical slot it fills in the sentence.",
        bn: "প্রতিটি মূল Phrase-এর নামকরণ করা হয় তার কেন্দ্রীয় শব্দ বা Head Word অনুযায়ী—যা ঠিক করে পুরো বাক্যাংশটি বাক্যে কোন পদের কাজ করবে।",
      },
      table: {
        caption: {
          en: "Phrase Types 1–4: Head Word, Structure & Roles",
          bn: "Phrase ১–৪: Head Word, গঠন এবং বাক্যে ভূমিকা",
        },
        headers: [
          { en: "Phrase Type", bn: "Phrase-এর ধরন" },
          { en: "Head Word & Structure", bn: "Head Word ও গঠন" },
          { en: "Worked Examples (Phrase in Brackets)", bn: "উদাহরণ (Phrase ব্র্যাকেটে)" },
        ],
        rows: [
          [
            { en: "1. Noun Phrase (NP)", bn: "১. Noun Phrase" },
            "Head = NOUN (Pre-modifiers: determiner/adj + Noun + Post-modifiers: prep phrase/clause) · Acts as Subject, Object, or Complement",
            "[The antique wooden bookshelf in the corner] holds rare Tagore editions. · She bought [a sleek matte-black mechanical keyboard].",
          ],
          [
            { en: "2. Verb Phrase (VP)", bn: "২. Verb Phrase" },
            "Head = MAIN VERB + all its Auxiliaries / Modals (am/is/have/will/must/been) · Expresses tense, aspect, mood & voice",
            "Riya [has been preparing] for the exam since March. · The database [should have been backed up] earlier.",
          ],
          [
            { en: "3. Adjective Phrase (AdjP)", bn: "৩. Adjective Phrase" },
            "Head = ADJECTIVE + modifiers/complements (intensifiers, prepositional phrases, or infinitives) · Modifies a Noun/Pronoun",
            "The explanation was [remarkably clear and easy to follow]. · A student [keen on astronomy] borrowed that telescope.",
          ],
          [
            { en: "4. Adverb Phrase (AdvP)", bn: "৪. Adverb Phrase" },
            "Head = ADVERB + degree modifiers (or multi-word adverbial unit) · Modifies a Verb, Adjective, or another Adverb",
            "The express train arrived [much earlier than expected]. · She solved the bug [quite effortlessly].",
          ],
        ],
      },
      examples: [
        {
          en: "Substitution Test: Replace the entire bracketed phrase with ONE single word to verify its type! '[The antique wooden bookshelf in the corner]' → 'IT' (Noun Phrase). '[remarkably clear and easy to follow]' → 'CLEAR' (Adjective Phrase). '[much earlier than expected]' → 'EARLY' (Adverb Phrase).",
          bn: "সহজ পরীক্ষা: পুরো বাক্যাংশটির বদলে একটি মাত্র শব্দ বসিয়ে দেখুন—'It' বসলে Noun Phrase, 'clear' বসলে Adjective Phrase, আর 'early' বসলে Adverb Phrase!",
        },
      ],
    },
    {
      id: "prepositional-phrases-dual-role",
      heading: {
        en: "3. Phrase Type 5: Prepositional Phrases (Adjectival vs. Adverbial Dual Role)",
        bn: "৩. ৫ম প্রকার Phrase: Prepositional Phrase (Adjective ও Adverb হিসেবে দ্বৈত ভূমিকা)",
      },
      body: {
        en: "A Prepositional Phrase ALWAYS starts with a Preposition and ends with its Object (a noun, pronoun, or gerund + any modifiers). Crucially, a Prepositional Phrase NEVER acts as a Noun in normal clauses—instead, it plays ONE of two roles: ADJECTIVAL (modifying a noun right before it: 'Which one?') or ADVERBIAL (modifying a verb/adjective: 'Where? When? How? Why?').",
        bn: "Prepositional Phrase সবসময় একটি Preposition দিয়ে শুরু হয় এবং তার Object (Noun/Pronoun/Gerund) দিয়ে শেষ হয়। এটি বাক্যে দুটি কাজ করে: কোনো Noun-এর ঠিক পরে বসে তাকে চিহ্নিত করলে Adjectival, আর Verb-এর স্থান, সময়, ধরন বা কারণ বোঝালে Adverbial।",
      },
      formula: "Prepositional Phrase  =  Preposition  +  (Modifiers)  +  Object of Preposition",
      table: {
        caption: {
          en: "Distinguishing Adjectival vs. Adverbial Prepositional Phrases",
          bn: "Adjectival বনাম Adverbial Prepositional Phrase-এর পার্থক্য",
        },
        headers: [
          { en: "Function", bn: "কাজ" },
          { en: "Question Answered & Position", bn: "কোন প্রশ্নের উত্তর দেয় ও অবস্থান" },
          { en: "Examples (Phrase in Brackets)", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "Adjectival Prep. Phrase", bn: "Adjectival (বিশেষণ রূপে)" },
            "Answers 'Which one?' / 'What kind?' · Sits DIRECTLY AFTER the noun it describes (CANNOT move freely!)",
            "The café [across the street] brews great filter coffee. · The notebook [with the violet cover] belongs to Kabir.",
          ],
          [
            { en: "Adverbial Prep. Phrase", bn: "Adverbial (ক্রিয়াবিশেষণ রূপে)" },
            "Answers 'Where? When? How? Why?' · Modifies a Verb/Adj (CAN often move to the front of the sentence!)",
            "We met [across the street]. · [Before sunrise], farmers reached the fields. · She handled the outage [with remarkable calm].",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Misplaced Prepositional Phrase: 'Kabir spotted a stray puppy driving to Debra in a red sweater.'",
          correct: "While driving to Debra, Kabir spotted a stray puppy wearing a red sweater. (Or: 'Wearing a red sweater, Kabir spotted a stray puppy while driving to Debra.')",
          explanation: {
            en: "Place every Adjectival Prepositional Phrase directly next to the exact noun it modifies—otherwise it attaches to the wrong noun and creates hilarious ambiguity!",
            bn: "Prepositional Phrase সবসময় ঠিক যে Noun-কে বর্ণনা করছে তার পাশেই বসান, নতুবা ভুল Noun-এর সাথে জুড়ে গিয়ে হাস্যকর অর্থ তৈরি হয়।",
          },
        },
      ],
    },
    {
      id: "three-verbal-phrases",
      heading: {
        en: "4. Phrase Types 6, 7 & 8: The 3 Verbal Phrases (Infinitive, Gerund & Participial)",
        bn: "৪. ৬ষ্ঠ, ৭ম ও ৮ম প্রকার: ৩টি Verbal Phrase (Infinitive, Gerund ও Participial Phrase)",
      },
      body: {
        en: "Building directly on Lessons 33 and 34, each Non-Finite verb expands into a full VERBAL PHRASE by taking its own objects, complements, or adverbs. Even though they start with verb forms, each verbal phrase plays a distinct part-of-speech role in the sentence.",
        bn: "পাঠ ৩৩ ও ৩৪-এ শেখা তিনটি Non-Finite Verb (Infinitive, Gerund ও Participle) যখন নিজেদের Object বা Adverb নিয়ে বড় হয়, তখন তারা ৩টি Verbal Phrase গঠন করে:",
      },
      table: {
        caption: {
          en: "Phrase Types 6–8: Infinitive, Gerund & Participial Phrases Side by Side",
          bn: "Infinitive, Gerund ও Participial Phrase-এর তুলনামূলক ছক",
        },
        headers: [
          { en: "Verbal Phrase", bn: "Verbal Phrase" },
          { en: "Starts With", bn: "কী দিয়ে শুরু হয়" },
          { en: "Grammatical Roles & Worked Examples", bn: "ব্যাকরণগত ভূমিকা ও উদাহরণ" },
        ],
        rows: [
          [
            { en: "6. Infinitive Phrase", bn: "৬. Infinitive Phrase" },
            "to + V1 (+ object/modifiers)",
            "Acts as NOUN, ADJECTIVE, or ADVERB! · Noun: '[To build a bilingual grammar platform] takes patience.' · Adj: 'She has a clear plan [to upgrade the server].' · Adv (Purpose): 'He stayed late [to finish the unit tests].'",
          ],
          [
            { en: "7. Gerund Phrase", bn: "৭. Gerund Phrase" },
            "V-ing (+ object/modifiers)",
            "Acts ONLY as a NOUN (Subject, Object, Complement, or Object of Preposition)! · Subject: '[Writing clean TypeScript daily] sharpens logic.' · Object: 'She enjoys [reading classic Bengali novels].'",
          ],
          [
            { en: "8. Participial Phrase", bn: "৮. Participial Phrase" },
            "V-ing / V3 / Having + V3 (+ object/modifiers)",
            "Acts ONLY as an ADJECTIVE modifying a noun/pronoun! · '[Exhausted by the humid trek], we rested under a banyan tree.' · 'The bridge [built across the Kangsabati] shortened the route.'",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Confusing Gerund Phrase vs. Participial Phrase: (A) '[Cycling through the village] refreshes my mind.' vs. (B) '[Cycling through the village], I spotted a kingfisher.'",
          correct: "In (A), the phrase IS the Subject of 'refreshes' (replace with 'IT refreshes my mind' → GERUND PHRASE). In (B), it is set off by a comma and describes 'I' (cannot replace with 'IT' → PARTICIPIAL PHRASE)!",
          explanation: {
            en: "Both begin with 'Cycling through the village', yet their function in the sentence separates them instantly: Subject/Object = Gerund Phrase; Modifier of a noun = Participial Phrase.",
            bn: "প্রথম বাক্যে 'Cycling through the village' হলো 'refreshes'-এর Subject (Gerund Phrase); আর দ্বিতীয় বাক্যে এটি কমা দিয়ে 'I'-কে বর্ণনা করছে (Participial Phrase)!",
          },
        },
      ],
    },
    {
      id: "appositive-and-absolute-phrases",
      heading: {
        en: "5. Bonus C1 Structures: Appositive Phrases & Absolute Phrases",
        bn: "৫. অতিরিক্ত C1 কাঠামো: Appositive Phrase এবং Absolute Phrase",
      },
      body: {
        en: "Beyond the classic 8 phrase types, two specialized structures—Appositive Phrases (a special Noun Phrase that renames another noun) and Absolute Phrases (a Noun + Participle that modifies the entire sentence)—give advanced writing remarkable conciseness and rhythm.",
        bn: "মূল ৮ প্রকার Phrase-এর পাশাপাশি আরও দুটি বিশেষ কাঠামো উচ্চতর লেখাকে অত্যন্ত সংক্ষিপ্ত ও প্রাঞ্জল করে তোলে: Appositive Phrase (কোনো Noun-এর পাশে বসে তার পরিচয় দেওয়া) এবং Absolute Phrase (স্বাধীন Subject + Participle)।",
      },
      table: {
        caption: {
          en: "Appositive Phrases (Essential vs. Non-Essential) & Absolute Phrases",
          bn: "Appositive Phrase (কমার নিয়মসহ) এবং Absolute Phrase",
        },
        headers: [
          { en: "Structure", bn: "গঠন" },
          { en: "Punctuation & Exact Rule", bn: "বিরামচিহ্ন ও সঠিক নিয়ম" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Non-Essential Appositive Phrase", bn: "১. Non-Essential Appositive (অতিরিক্ত পরিচয়)" },
            "Extra info about an already-identified noun → MUST be enclosed in COMMAS (or dashes)!",
            "Rabindranath Tagore, [Asia's first Nobel laureate], founded Visva-Bharati. · We visited Debra, [a quiet town in Paschim Medinipur].",
          ],
          [
            { en: "2. Essential Appositive Phrase", bn: "২. Essential Appositive (অপরিহার্য পরিচয়)" },
            "Narrows down WHICH person/thing → NO COMMAS!",
            "My cousin [Kabir] works in Bengaluru. (You have multiple cousins — 'Kabir' is essential!) · The novel [Aranyak] celebrates nature.",
          ],
          [
            { en: "3. Absolute Phrase", bn: "৩. Absolute Phrase" },
            "Own Subject + Participle (NO finite verb!) → modifies the ENTIRE main clause, set off by a comma",
            "[The monsoon clouds gathering overhead], the shopkeepers pulled down their shutters. · [Her revision complete], Riya closed her laptop.",
          ],
        ],
      },
      note: {
        en: "Appositive Comma Meaning Shift! 'My brother, Aarav, lives in Kolkata.' (Commas = I have ONLY ONE brother, and his name is Aarav.)  VS.  'My brother Aarav lives in Kolkata.' (No commas = I have MORE than one brother, and I am specifying the one named Aarav!)",
        bn: "কমার সূক্ষ্ম অর্থবদল: 'My brother, Aarav, ...' (আমার একজনই ভাই, নাম আরভ), কিন্তু 'My brother Aarav ...' (আমার একাধিক ভাই আছে, তাদের মধ্যে আরভের কথা বলছি)!",
      },
    },
    {
      id: "nesting-and-phrase-analysis",
      heading: {
        en: "6. How Phrases Nest Inside Each Other (Real-World Sentence Anatomy)",
        bn: "৬. একটি বাক্যে একাধিক Phrase কীভাবে পরস্পরের ভেতরে বসে (বাক্য বিশ্লেষণ)",
      },
      body: {
        en: "Real English sentences rarely contain just one isolated phrase—phrases nest cleanly inside bigger phrases like Russian dolls! Being able to see these layers lets you read dense academic prose effortlessly and avoid agreement errors.",
        bn: "বাস্তব ইংরেজি বাক্যে একটি Phrase-এর ভেতরে আরেকটি Phrase স্তরে স্তরে সাজানো থাকে। এই স্তরবিন্যাস চিনতে পারলে যেকোনো জটিল ইংরেজি বাক্য সহজেই বোঝা যায়।",
      },
      examples: [
        {
          en: "Sentence: 'The senior developer in the violet hoodie has been fixing the memory leak to stabilize the live stream.'",
          bn: "বাক্যটির স্তরভিত্তিক বিশ্লেষণ নিচে দেখুন:",
        },
        {
          en: "1) Subject Noun Phrase: 'The senior developer in the violet hoodie' (contains an Adjectival Prepositional Phrase: 'in the violet hoodie'!)",
          bn: "১) Noun Phrase (Subject): 'The senior developer in the violet hoodie' (যার ভেতরেই আছে Adjectival Prepositional Phrase: 'in the violet hoodie')",
        },
        {
          en: "2) Verb Phrase: 'has been fixing' (auxiliaries 'has been' + main verb 'fixing')",
          bn: "২) Verb Phrase: 'has been fixing'",
        },
        {
          en: "3) Object Noun Phrase: 'the memory leak'",
          bn: "৩) Noun Phrase (Object): 'the memory leak'",
        },
        {
          en: "4) Adverbial Infinitive Phrase (Purpose): 'to stabilize the live stream' (contains its own object Noun Phrase: 'the live stream'!)",
          bn: "৪) Adverbial Infinitive Phrase (উদ্দেশ্য): 'to stabilize the live stream'",
        },
      ],
    },
    {
      id: "phrase-identification-audit",
      heading: {
        en: "7. Quick Identification Cheat Sheet & Top 6 Phrase Exam Traps",
        bn: "৭. দ্রুত Phrase চেনার চেকলিস্ট এবং পরীক্ষার ৬টি প্রধান ফাঁদ",
      },
      body: {
        en: "Use this 6-point audit to eliminate phrase fragments, misplaced phrases, and Gerund/Participle/Prepositional confusions before taking the drill.",
        bn: "অনুশীলনী শুরুর আগে Phrase সংক্রান্ত ৬টি বড় ভুল ও তাদের সমাধান এক নজরে দেখে নিন:",
      },
      table: {
        caption: {
          en: "6 High-Frequency Phrase Traps Repaired",
          bn: "Phrase-এর ৬টি প্রধান ভুল ও সঠিক রূপ",
        },
        headers: [
          { en: "Trap", bn: "ফাঁদ" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          ["1. Phrase Fragment (Missing Finite Verb)", "*Running toward the station in the pouring rain.", "Running toward the station in the pouring rain, he slipped. (Add an Independent Clause!)"],
          ["2. Prepositional Phrase Triggering Wrong Verb", "*The bundle of old letters were tied with twine.", "The bundle of old letters was tied with twine. (Head noun is singular 'bundle'!)"],
          ["3. Misplaced Prepositional Phrase", "*She served samosas to the guests on paper plates. (Guests on plates?!)", "She served samosas on paper plates to the guests."],
          ["4. Confusing 'to + Noun' (Prep) vs. 'to + V1' (Infinitive)", "Calling 'to the market' an Infinitive Phrase", "'to the market' = Prepositional Phrase ('to' + Noun); 'to buy mangoes' = Infinitive Phrase ('to' + V1)!"],
          ["5. Missing Closing Comma on Non-Essential Appositive", "*Kolkata, the cultural capital of India is vibrant.", "Kolkata, the cultural capital of India, is vibrant. (Needs BOTH opening & closing commas!)"],
          ["6. Treating a Gerund Phrase as Plural Subject", "*Checking all the edge cases take time.", "Checking all the edge cases takes time. (A single Gerund Phrase subject is ALWAYS singular!)"],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l36-q1",
      prompt: {
        en: "Apply the Finite Verb Test: Which of the following is a PHRASE (and NOT a Clause)?",
        bn: "Finite Verb পরীক্ষা অনুযায়ী নিচের কোনটি একটি Phrase (Clause নয়)?",
      },
      options: [
        "because the morning train arrived late",
        "waiting patiently on Platform 4 since dawn",
        "although she had revised every rule",
        "who designed the clean dark interface",
      ],
      correctIndex: 1,
      explanation: {
        en: "'waiting patiently on Platform 4 since dawn' has NO subject and NO finite verb ('waiting' is a non-finite participle), so it is a Participial Phrase. The other three all have a Subject + Finite Verb (Clauses).",
        bn: "'waiting patiently on Platform 4 since dawn'-এ কোনো Subject বা Finite Verb নেই, তাই এটি Phrase। বাকি তিনটিতে Subject + Finite Verb থাকায় সেগুলো Clause।",
      },
    },
    {
      id: "l36-q2",
      prompt: {
        en: "Identify the exact phrase type in brackets: '[The newly restored terracotta temple near the canal] attracts historians.'",
        bn: "ব্র্যাকেটের অংশটি কোন ধরনের Phrase: '[The newly restored terracotta temple near the canal] attracts historians.'",
      },
      options: [
        "Prepositional Phrase",
        "Adjective Phrase",
        "Noun Phrase",
        "Participial Phrase",
      ],
      correctIndex: 2,
      explanation: {
        en: "The entire bracketed unit centers on the head noun 'temple' and acts as the Subject of 'attracts' (replaceable by 'It') → Noun Phrase.",
        bn: "পুরো অংশটির মূল শব্দ (Head Word) হলো 'temple' এবং এটি 'attracts'-এর Subject হিসেবে বসেছে → Noun Phrase।",
      },
    },
    {
      id: "l36-q3",
      prompt: {
        en: "Distinguish 'to + Noun' vs. 'to + V1': Identify the two bracketed phrases in order: 'Riya cycled [to the district library] [to borrow a rare dictionary].'",
        bn: "ব্র্যাকেটের দুটি Phrase-এর সঠিক ক্রম বেছে নিন: 'Riya cycled [to the district library] [to borrow a rare dictionary].'",
      },
      options: [
        "Infinitive Phrase / Prepositional Phrase",
        "Prepositional Phrase / Infinitive Phrase",
        "Both are Infinitive Phrases",
        "Both are Prepositional Phrases",
      ],
      correctIndex: 1,
      explanation: {
        en: "'to the district library' = Preposition 'to' + Noun → Prepositional Phrase. 'to borrow a rare dictionary' = 'to' + Base Verb 'borrow' → Infinitive Phrase (expressing purpose).",
        bn: "'to the district library' (to + Noun) হলো Prepositional Phrase, আর 'to borrow a rare dictionary' (to + V1) হলো Infinitive Phrase।",
      },
    },
    {
      id: "l36-q4",
      prompt: {
        en: "Distinguish Adjectival vs. Adverbial Prepositional Phrases: (A) 'The umbrella [behind the door] is mine.'  (B) 'Leave your wet umbrella [behind the door].'",
        bn: "(A) এবং (B) বাক্যে '[behind the door]' কোন কোন ভূমিকা পালন করছে?",
      },
      options: [
        "(A) Adverbial  |  (B) Adjectival",
        "(A) Adjectival (modifies 'umbrella')  |  (B) Adverbial (modifies 'Leave')",
        "Both are Adjectival",
        "Both are Noun Phrases",
      ],
      correctIndex: 1,
      explanation: {
        en: "In (A), 'behind the door' identifies WHICH umbrella (Adjectival). In (B), it tells WHERE to leave it (Adverbial).",
        bn: "(A)-তে এটি 'কোন ছাতা' বোঝাচ্ছে (Adjectival), আর (B)-তে 'কোথায় রাখবে' বোঝাচ্ছে (Adverbial)।",
      },
    },
    {
      id: "l36-q5",
      prompt: {
        en: "Contrast Gerund Phrase vs. Participial Phrase: (A) '[Solving twenty math problems before breakfast] boosted his confidence.'  (B) '[Solving twenty math problems before breakfast], Kabir felt ready for the exam.'",
        bn: "(A) এবং (B) বাক্যে ব্র্যাকেটের অংশ দুটির সঠিক পরিচয় কী?",
      },
      options: [
        "(A) Participial Phrase  |  (B) Gerund Phrase",
        "(A) Gerund Phrase (Subject of 'boosted')  |  (B) Participial Phrase (Modifies 'Kabir')",
        "Both are Gerund Phrases",
        "Both are Participial Phrases",
      ],
      correctIndex: 1,
      explanation: {
        en: "In (A), the '-ing' phrase acts as the NOUN Subject ('IT boosted his confidence' → Gerund Phrase). In (B), it acts as an ADJECTIVE describing 'Kabir' (→ Participial Phrase).",
        bn: "(A)-তে এটি 'boosted'-এর Subject (Noun → Gerund Phrase), আর (B)-তে এটি 'Kabir'-কে বর্ণনা করছে (Adjective → Participial Phrase)।",
      },
    },
    {
      id: "l36-q6",
      prompt: {
        en: "Identify the exact phrase type in brackets: 'The database migration [must have been completed] before midnight.'",
        bn: "ব্র্যাকেটের অংশটি কোন ধরনের Phrase: 'The database migration [must have been completed] before midnight.'",
      },
      options: [
        "Adverb Phrase",
        "Verb Phrase",
        "Participial Phrase",
        "Prepositional Phrase",
      ],
      correctIndex: 1,
      explanation: {
        en: "'must have been completed' combines modal/auxiliary verbs ('must have been') with the main verb ('completed') → Verb Phrase.",
        bn: "Modal ও Auxiliary Verb-সহ মূল ক্রিয়া ('must have been completed') মিলে Verb Phrase গঠন করেছে।",
      },
    },
    {
      id: "l36-q7",
      prompt: {
        en: "Identify the exact phrase type in brackets: 'The new UI feels [remarkably crisp and responsive].'",
        bn: "ব্র্যাকেটের অংশটি কোন ধরনের Phrase: 'The new UI feels [remarkably crisp and responsive].'",
      },
      options: [
        "Adverb Phrase",
        "Adjective Phrase",
        "Noun Phrase",
        "Verb Phrase",
      ],
      correctIndex: 1,
      explanation: {
        en: "Its heads are the adjectives 'crisp and responsive' (modified by intensifier 'remarkably'), describing the subject 'The new UI' after linking verb 'feels' → Adjective Phrase.",
        bn: "মূল শব্দ 'crisp and responsive' (Adjective) যা 'The new UI'-কে বর্ণনা করছে → Adjective Phrase।",
      },
    },
    {
      id: "l36-q8",
      prompt: {
        en: "Identify the exact phrase type in brackets: 'The express train arrived [far more punctually than last week].'",
        bn: "ব্র্যাকেটের অংশটি কোন ধরনের Phrase: 'The express train arrived [far more punctually than last week].'",
      },
      options: [
        "Adjective Phrase",
        "Prepositional Phrase",
        "Adverb Phrase",
        "Infinitive Phrase",
      ],
      correctIndex: 2,
      explanation: {
        en: "The head word is the adverb 'punctually', modifying the verb 'arrived' (answering 'How?') → Adverb Phrase.",
        bn: "মূল শব্দ 'punctually' (Adverb) যা 'arrived' Verb-কে বিশেষিত করছে → Adverb Phrase।",
      },
    },
    {
      id: "l36-q9",
      prompt: {
        en: "What grammatical role does the Infinitive Phrase play in: 'Suman built a clean dashboard [to track daily study progress]'?",
        bn: "'Suman built a clean dashboard [to track daily study progress].' — এখানে Infinitive Phrase-টি কোন পদের কাজ করছে?",
      },
      options: [
        "Noun (Subject)",
        "Adverb (explaining WHY / the purpose of 'built')",
        "Verb Phrase",
        "Appositive Phrase",
      ],
      correctIndex: 1,
      explanation: {
        en: "'to track daily study progress' answers 'Why did Suman build it?' (purpose modifying the verb 'built') → Adverbial Infinitive Phrase.",
        bn: "এটি 'কেন তৈরি করল' (উদ্দেশ্য) প্রশ্নের উত্তর দিয়ে 'built' Verb-কে বিশেষিত করছে → Adverbial Infinitive Phrase।",
      },
    },
    {
      id: "l36-q10",
      prompt: {
        en: "Choose the sentence that punctuates a Non-Essential Appositive Phrase accurately:",
        bn: "Non-Essential Appositive Phrase-এর সঠিক বিরামচিহ্ন কোন বাক্যটিতে আছে?",
      },
      options: [
        "Shantiniketan, the university town founded by Tagore attracts visitors year-round.",
        "Shantiniketan, the university town founded by Tagore, attracts visitors year-round.",
        "Shantiniketan the university town founded by Tagore, attracts visitors year-round.",
        "My friend, Ananya lives in Kolkata (when you have many friends).",
      ],
      correctIndex: 1,
      explanation: {
        en: "A Non-Essential Appositive Phrase sitting mid-sentence MUST have BOTH an opening comma AND a closing comma ('Shantiniketan, ..., attracts').",
        bn: "বাক্যের মাঝখানে বসা Non-Essential Appositive-এর দুই পাশেই কমা বসানো বাধ্যতামূলক।",
      },
    },
    {
      id: "l36-q11",
      prompt: {
        en: "Identify the bonus structure in brackets: '[The final unit tests having passed], the team deployed the release.'",
        bn: "ব্র্যাকেটের কাঠামোটির সঠিক নাম কী: '[The final unit tests having passed], the team deployed the release.'",
      },
      options: [
        "Gerund Phrase",
        "Absolute Phrase",
        "Appositive Phrase",
        "Prepositional Phrase",
      ],
      correctIndex: 1,
      explanation: {
        en: "It pairs its own independent subject ('The final unit tests') with a participle ('having passed') and modifies the whole main clause → Absolute Phrase.",
        bn: "নিজস্ব Subject ('The final unit tests') + Participle ('having passed') মিলে পুরো বাক্যকে বিশেষিত করায় এটি Absolute Phrase।",
      },
    },
    {
      id: "l36-q12",
      prompt: {
        en: "Spot the ONLY sentence completely free of Phrase Fragments, Misplaced Phrases, and Agreement errors:",
        bn: "নিচের কোন বাক্যটিতে Phrase Fragment, Misplaced Phrase বা Agreement-এর কোনো ভুল নেই?",
      },
      options: [
        "Walking along the misty riverfront at dawn with a warm cup of tea.",
        "The stack of freshly printed question papers are waiting on the desk.",
        "Riya handed the freshly printed notes in a blue folder to her study partner.",
        "Checking all seven modules before deployment take less than five minutes.",
      ],
      correctIndex: 2,
      explanation: {
        en: "'Riya handed the freshly printed notes in a blue folder to her study partner' places the prepositional phrase cleanly next to 'notes' with a complete subject + finite verb. The others are a fragment, a plural-verb trap ('stack ... is'), and a plural verb after a singular gerund phrase ('Checking ... takes').",
        bn: "'notes in a blue folder' সঠিক স্থানে বসেছে এবং বাক্যটিতে পূর্ণ Subject + Finite Verb রয়েছে। বাকি তিনটিতে Fragment এবং Verb Agreement-এর ভুল আছে।",
      },
    },
  ],
};
