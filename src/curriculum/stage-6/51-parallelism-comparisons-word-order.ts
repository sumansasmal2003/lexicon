import { LessonContent } from "../types";

export const lesson51: LessonContent = {
  number: "51",
  slug: "parallelism-and-comparisons",
  stage: "stage-6",
  cefr: "B2–C1",
  readTime: "28 min read",
  title: {
    en: "Parallelism, Faulty Comparisons & Word Order",
    bn: "সমান্তরাল গঠন (Parallelism), ত্রুটিপূর্ণ তুলনা ও বাক্যে শব্দের ক্রম",
  },
  subtitle: {
    en: "Master three signature C1 editing pillars—grammatical parallelism across lists, clauses, and correlative pairs; repairing illogical and incomplete comparisons ('that of / those of', 'any other'); and both canonical English word order and advanced fronting/inversion.",
    bn: "উচ্চমানের ইংরেজি লেখার তিনটি প্রধান স্তম্ভ আয়ত্ত করুন—তালিকা, ক্লজ ও Correlative জোড়ায় Parallelism, অযৌক্তিক ও অসম্পূর্ণ তুলনা সংশোধন ('that of / those of', 'any other') এবং ইংরেজি বাক্যে স্বাভাবিক ও জোরপ্রদানকারী শব্দের ক্রম।",
  },
  sections: [
    {
      id: "parallelism-golden-balance-law",
      heading: {
        en: "1. Parallelism (Parallel Structure): The Golden Balance Law",
        bn: "১. Parallelism (সমান্তরাল কাঠামো): ব্যাকরণগত ভারসাম্যের সোনালি সূত্র",
      },
      body: {
        en: "Parallelism means expressing two or more equally important ideas in the EXACT SAME grammatical form—noun with noun, gerund with gerund, infinitive with infinitive, clause with clause, and active voice with active voice. Faulty parallelism breaks the rhythm of a sentence and is one of the highest-frequency errors tested in GMAT, SAT, SSC, and IELTS writing.",
        bn: "কোনো বাক্যে সমান গুরুত্বের দুই বা ততোধিক ধারণাকে ঠিক একই ব্যাকরণগত রূপে (Noun-এর সাথে Noun, V-ing-এর সাথে V-ing, Infinitive-এর সাথে Infinitive, Active-এর সাথে Active) সাজানোকে Parallelism বলে। এর ব্যত্যয় ঘটলে বাক্যের ছন্দ ও শুদ্ধতা দুটোই নষ্ট হয়।",
      },
      formula: "Match Form-for-Form:  [Noun, Noun, and Noun]  |  [V-ing, V-ing, and V-ing]  |  [to V1, (to) V1, and (to) V1]  |  [Clause and Clause]",
      table: {
        caption: {
          en: "5 Core Contexts Where Parallelism Is Mandatory",
          bn: "৫টি প্রধান ক্ষেত্র যেখানে Parallelism বাধ্যতামূলক",
        },
        headers: [
          { en: "Context", bn: "ক্ষেত্র" },
          { en: "Faulty (Broken Balance)", bn: "ত্রুটিপূর্ণ (অসম গঠন)" },
          { en: "Parallel (Crisp & Balanced)", bn: "সঠিক Parallel রূপ" },
        ],
        rows: [
          [
            { en: "1. Lists / Series", bn: "১. তালিকা (Series)" },
            "*Riya enjoys sketching, cycling, and to read Bengali poetry.",
            "Riya enjoys sketching, cycling, and reading Bengali poetry. (All Gerunds!)",
          ],
          [
            { en: "2. Mixed Word Classes", bn: "২. মিশ্র Part of Speech" },
            "*The new layout is fast, clean, and works reliably.",
            "The new layout is fast, clean, and reliable. (All Adjectives!)",
          ],
          [
            { en: "3. Infinitive Series ('to' Rule!)", bn: "৩. Infinitive তালিকা ('to'-এর নিয়ম!)" },
            "*He plans to clone the repo, write tests, and to deploy tonight. (Either repeat 'to' on ALL or keep it on the FIRST ONLY!)",
            "He plans to clone the repo, write tests, and deploy tonight.  OR  ...to clone the repo, to write tests, and to deploy tonight.",
          ],
          [
            { en: "4. Voice Consistency (Active vs. Passive)", bn: "৪. Voice-এর সামঞ্জস্য" },
            "*Kabir drafted the syllabus, and the drills were reviewed by Ananya.",
            "Kabir drafted the syllabus, and Ananya reviewed the drills. (Both Active!)",
          ],
          [
            { en: "5. Resume Bullets & Clauses", bn: "৫. সিভি বুলেট ও ক্লজ" },
            "*We checked how fast the page loaded and the accuracy of the query.",
            "We checked how fast the page loaded and how accurately the query ran. (Or: 'page load speed and query accuracy'.)",
          ],
        ],
      },
    },
    {
      id: "parallelism-with-correlatives-and-prepositions",
      heading: {
        en: "2. Parallelism With Correlative Conjunctions & Shared Function Words",
        bn: "২. Correlative Conjunction ও ভাগ করা Preposition/Article-এ Parallelism",
      },
      body: {
        en: "Correlative pairs ('both...and', 'either...or', 'neither...nor', 'not only...but also', 'whether...or') act like a balanced scale: whatever grammatical unit sits IMMEDIATELY after Part 1 MUST match the exact grammatical unit IMMEDIATELY after Part 2! Watch the Shared Function Word test—putting a verb or preposition BEFORE Part 1 lets it govern BOTH sides cleanly.",
        bn: "Correlative জোড়া ('both...and', 'either...or', 'neither...nor', 'not only...but also') দাঁড়িপাল্লার মতো কাজ করে—প্রথম অংশের ঠিক পরে যে ব্যাকরণগত রূপ বসবে, দ্বিতীয় অংশের ঠিক পরেও ঠিক সেই রূপই বসতে হবে!",
      },
      table: {
        caption: {
          en: "Repairing Correlative & Preposition Parallelism",
          bn: "Correlative এবং Preposition-এ Parallelism সংশোধন",
        },
        headers: [
          { en: "Faulty Balance", bn: "ত্রুটিপূর্ণ ভারসাম্য" },
          { en: "Two Clean Parallel Fixes", bn: "সঠিক Parallel সমাধান" },
        ],
        rows: [
          [
            "*She not only fixed the memory leak but also the UI layout. ('not only' + Verb vs. 'but also' + Noun!)",
            "Fix 1 (Shared verb outside): She fixed not only [the memory leak] but also [the UI layout].  |  Fix 2 (Verb on both): She not only [fixed the memory leak] but also [polished the UI layout].",
          ],
          [
            "*You can apply either by email or visiting the office. (Prep Phrase vs. Gerund!)",
            "You can apply either [by email] or [in person].  |  You can apply either [by emailing] or [by visiting the office].",
          ],
          [
            "*Both the speed of the train and it being comfortable impressed us.",
            "Both [the speed] and [the comfort] of the train impressed us.",
          ],
          [
            "*He was praised for his clarity, patience, and he stayed calm. (Shared preposition 'for' broken!)",
            "He was praised for his clarity, patience, and calmness. (And watch DIFFERENT prepositions: NEVER omit a required preposition — 'He is interested IN and devoted TO poetry', NOT *interested and devoted to poetry!)",
          ],
        ],
      },
      note: {
        en: "The Different-Preposition Law (High-Yield Exam Favorite!): When two verbs or adjectives require DIFFERENT prepositions, you MUST state BOTH! Write 'We were shocked AT and angered BY the delay' (NEVER '*shocked and angered by' if the first word needs 'at'!) and 'She is familiar WITH and proud OF her heritage.'",
        bn: "ভিন্ন Preposition-এর নিয়ম: দুটি Verb বা Adjective-এর নির্দিষ্ট Preposition আলাদা হলে দুটোই স্পষ্টভাবে লিখতে হবে—'interested IN and dedicated TO teaching' (কখনো প্রথম 'in' বাদ দেবেন না!)।",
      },
    },
    {
      id: "faulty-and-illogical-comparisons",
      heading: {
        en: "3. Faulty & Illogical Comparisons (Apples-to-Oranges, 'That of / Those of' & 'Any Other')",
        bn: "৩. ত্রুটিপূর্ণ ও অযৌক্তিক তুলনা ('That of / Those of', Possessive ও 'Any Other'-এর নিয়ম)",
      },
      body: {
        en: "A valid comparison MUST compare two items of the EXACT SAME CATEGORY—climate with climate (never climate with a city!), essays with essays (never essays with a person!), and one member against the REST of its group (never against itself!). Master the four major faulty comparison types below.",
        bn: "সঠিক তুলনা সবসময় দুটি সমজাতীয় জিনিসের মধ্যে হতে হয়—জলবায়ুর সাথে জলবায়ু (শহরের নয়!), লেখার সাথে লেখা (লেখকের নয়!)। নিচের ৪টি অযৌক্তিক তুলনা ও তাদের নির্ভুল সমাধান শিখে নিন:",
      },
      formula: "Singular Repeated Noun → 'THAT OF'   |   Plural Repeated Noun → 'THOSE OF'   |   Same Group Exclusion → 'ANY OTHER / ANYONE ELSE'",
      table: {
        caption: {
          en: "All 4 Types of Faulty Comparisons & Exact Repairs",
          bn: "৪ প্রকার ত্রুটিপূর্ণ তুলনা ও তাদের নির্ভুল সংশোধন",
        },
        headers: [
          { en: "Comparison Trap", bn: "তুলনার ফাঁদ" },
          { en: "Illogical / Broken", bn: "অযৌক্তিক / ভুল" },
          { en: "Logical & Exam-Ready", bn: "যৌক্তিক ও নির্ভুল" },
        ],
        rows: [
          [
            { en: "1. Missing 'that of / those of'", bn: "১. 'that of / those of' বাদ পড়া" },
            "*The climate of Darjeeling is cooler than Kolkata. (Compares climate to a city!) · *The lanes of old Kolkata are narrower than New Town.",
            "The climate of Darjeeling is cooler than THAT OF Kolkata. (Sing.) · The lanes of old Kolkata are narrower than THOSE OF New Town. (Plur.)",
          ],
          [
            { en: "2. Missing Possessive ''s'", bn: "২. মালিকানার ''s' বাদ পড়া" },
            "*Riya's handwriting is neater than Kabir. (Compares handwriting to a human being!)",
            "Riya's handwriting is neater than Kabir's (or: than that of Kabir).",
          ],
          [
            { en: "3. Missing 'other / else' (Same Group!)", bn: "৩. একই দলে 'other / else' বাদ পড়া" },
            "*Kolkata is larger than any city in West Bengal. (Kolkata IS in West Bengal—it can't be larger than itself!)",
            "Kolkata is larger than any OTHER city in West Bengal. · She works harder than anyone ELSE on the team. (Note: Different group needs NO 'other': 'Darjeeling is cooler than any city in Gujarat.')",
          ],
          [
            { en: "4. Ambiguous / Incomplete Comparison", bn: "৪. অস্পষ্ট / অসম্পূর্ণ তুলনা" },
            "*Riya helps Kabir more than Ananya. (More than she helps Ananya, OR more than Ananya helps Kabir?!) · *Our new app is 40% faster. (Faster than what?!)",
            "Riya helps Kabir more than Ananya DOES.  VS.  Riya helps Kabir more than SHE HELPS Ananya. · Our new app is 40% faster than Version 1.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "The beaches of Digha are quieter than Puri, and Tagore wrote more songs than any Bengali poet.",
          correct: "The beaches of Digha are quieter than those of Puri, and Tagore wrote more songs than any other Bengali poet.",
          explanation: {
            en: "1) Plural 'beaches' requires plural 'those of' ('those of Puri'). 2) Because Tagore IS a Bengali poet, add 'other' ('any other Bengali poet') to exclude him from the group!",
            bn: "১) বহুবচন 'beaches'-এর জন্য 'those of Puri' বসবে। ২) রবীন্দ্রনাথ নিজেই একজন বাঙালি কবি হওয়ায় 'any other Bengali poet' বসবে।",
          },
        },
      ],
    },
    {
      id: "double-comparatives-and-as-as-frames",
      heading: {
        en: "4. Double Comparatives, Absolute Adjectives & Dual Comparison Frames",
        bn: "৪. Double Comparative, Absolute Adjective এবং যুগ্ম তুলনার কাঠামো",
      },
      body: {
        en: "Three final comparison rules eliminate subtle editing traps in advanced tests: never double-mark a comparative, never omit the second 'as' in dual frames, and respect Latin '-ior' adjectives.",
        bn: "তুলনার আরও তিনটি সূক্ষ্ম নিয়ম মনে রাখলে কোনো পরীক্ষাতেই তুলনামূলক বাক্যে নম্বর কাটা যাবে না:",
      },
      table: {
        caption: {
          en: "4 Advanced Comparison Mechanics",
          bn: "তুলনার ৪টি উচ্চতর নিয়ম",
        },
        headers: [
          { en: "Rule", bn: "নিয়ম" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          ["1. Dual Positive + Comparative Frame", "*This draft is as good, if not better than, the previous one. (Missing second 'as'!)", "This draft is as good AS, if not better THAN, the previous one. (Complete BOTH frames!)"],
          ["2. No Double Comparatives/Superlatives", "*He is more stronger and the most tallest runner.", "He is much stronger and the tallest runner."],
          ["3. Latin '-ior' Comparatives Take 'TO' (Never 'than'!)", "*Cotton is superior than nylon. · *He is senior than me.", "Cotton is superior TO nylon. · He is senior TO me. (senior, junior, superior, inferior, prior, preferable + TO!)"],
          ["4. Absolute Adjectives (Formal Writing)", "*This solution is more unique and very perfect.", "This solution is unique and nearly perfect. (unique, perfect, dead, empty, impossible, universal!)"],
        ],
      },
    },
    {
      id: "canonical-english-word-order",
      heading: {
        en: "5. Canonical English Word Order: SVOPT, Double Objects & End-Weight",
        bn: "৫. ইংরেজি বাক্যে শব্দের স্বাভাবিক ক্রম (SVOPT, দ্বৈত Object ও End-Weight নিয়ম)",
      },
      body: {
        en: "Bengali follows Subject–Object–Verb (SOV: 'আমি বই পড়ি'), whereas English strictly follows Subject–Verb–Object (SVO: 'I read books'). Beyond basic SVO, master four precision word-order laws that make sentences flow naturally like a native speaker's.",
        bn: "বাংলা বাক্য Subject–Object–Verb (SOV) ক্রম অনুসরণ করে, কিন্তু ইংরেজি কঠোরভাবে Subject–Verb–Object (SVO) ক্রম মেনে চলে। স্বাভাবিক ও প্রাঞ্জল ইংরেজির জন্য নিচের ৪টি শব্দক্রম সূত্র আয়ত্ত করুন:",
      },
      formula: "Core Clause:  Subject + Verb + Direct Object + Manner + Place + Time (SVO-MPT)   ||   Motion Verbs ('go/walk/arrive'): Place → Manner → Time (PMT)!",
      table: {
        caption: {
          en: "The 4 Precision Laws of Canonical English Word Order",
          bn: "ইংরেজি বাক্যে শব্দের ক্রমের ৪টি মূল সূত্র",
        },
        headers: [
          { en: "Word-Order Law", bn: "শব্দক্রমের নিয়ম" },
          { en: "Exact Rule", bn: "নির্ভুল নিয়ম" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Never Split Verb + Direct Object!", bn: "১. Verb ও Object-এর মাঝে Adverb নিষিদ্ধ!" },
            "Keep Transitive Verb and Direct Object glued together (unless the Object is huge!).",
            "She speaks Bengali fluently. (NEVER *She speaks fluently Bengali!) · I enjoy rainy evenings very much. (NEVER *I enjoy very much rainy evenings!)",
          ],
          [
            { en: "2. Double Objects With Pronouns!", bn: "২. দুটি Object ও Pronoun-এর বিশেষ নিয়ম!" },
            "Noun + Noun: 'give Riya the book' OR 'give the book to Riya'.  |  If Direct Object is a PRONOUN ('it / them'), you MUST use 'to / for'!",
            "Give it to Riya. / Give it to her. (NEVER *Give Riya it! or *Give her it!)",
          ],
          [
            { en: "3. End Adverb Order (M-P-T vs. P-M-T)", bn: "৩. শেষের Adverb ক্রম (M-P-T বনাম P-M-T)" },
            "General verbs → Manner → Place → Time.  |  Motion verbs ('go, walk, cycle, arrive') → Place → Manner → Time!  |  Multiple times/places → SMALLEST unit FIRST!",
            "She sang softly (M) in the courtyard (P) last night (T). · He cycled to college (P) quickly (M) at 8 a.m. (T). · Born at 6 a.m. on 12 May 2003 in Debra, Paschim Medinipur.",
          ],
          [
            { en: "4. End-Weight & Old-to-New Flow", bn: "৪. End-Weight (ভারী অংশ শেষে রাখা)" },
            "Place SHORT, familiar information early and LONG, heavy phrases/clauses at the END for smooth reading!",
            "Clumsy: 'That you reviewed every single pull request before midnight helped us.'  →  Smooth (Dummy 'It'): 'It helped us that you reviewed every single pull request before midnight.'",
          ],
        ],
      },
    },
    {
      id: "emphatic-word-order-fronting-and-inversion",
      heading: {
        en: "6. Deliberate C1 Word-Order Shifts: Fronting & Place-Adverb Inversion",
        bn: "৬. জোর দেওয়ার জন্য C1 শব্দক্রম পরিবর্তন: Fronting এবং স্থানবাচক Inversion",
      },
      body: {
        en: "Once you control standard SVO order, C1–C2 writers occasionally invert or front elements on purpose for vivid storytelling, emphasis, or dramatic contrast. Watch the ONE crucial Pronoun Exception in Place-Adverb Inversion!",
        bn: "স্বাভাবিক SVO ক্রম আয়ত্ত করার পর বর্ণনা, গল্প বা একাডেমিক লেখায় জোর আনতে সচেতনভাবে শব্দক্রম বদলানো যায়—তবে Pronoun Subject-এর ব্যতিক্রমটি অবশ্যই মনে রাখুন:",
      },
      table: {
        caption: {
          en: "3 Legal Emphatic Word-Order Shifts (+ The Pronoun Subject Exception)",
          bn: "জোর প্রদানের ৩টি বৈধ শব্দক্রম পরিবর্তন (Pronoun ব্যতিক্রমসহ)",
        },
        headers: [
          { en: "Shift Type", bn: "পরিবর্তনের ধরন" },
          { en: "Formula & Rule", bn: "সূত্র ও নিয়ম" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Place-Adverb / Prepositional Inversion (Full Verb Before Noun Subject!)", bn: "১. স্থানবাচক Inversion (Noun Subject-এ Verb আগে!)" },
            "Place Phrase + Intransitive Verb (be/stand/sit/lie/come/go) + NOUN Subject (NO 'do/does/did'!)",
            "On the hilltop stood a terracotta temple. · Into the misty courtyard walked an old storyteller. · Here comes the morning express!",
          ],
          [
            { en: "2. CRITICAL PRONOUN EXCEPTION!", bn: "২. জরুরি Pronoun ব্যতিক্রম!" },
            "If the Subject is a PERSONAL PRONOUN ('he, she, it, they, we'), do NOT invert!",
            "Here it comes! (NEVER *Here comes it!) · Away they flew! (NEVER *Away flew they!) · Down the lane he walked.",
          ],
          [
            { en: "3. Fronted Complement / Object for Contrast", bn: "৩. বৈপরীত্য বা জোরের জন্য শুরুতে আনা" },
            "Front an Adjective/Participle/Object to tie smoothly to the previous sentence",
            "Attached is the revised invoice. · Equally important is daily revision. · That particular bug we fixed last week, yet the timeout remained.",
          ],
        ],
      },
    },
    {
      id: "top-eight-parallelism-comparison-word-order-traps",
      heading: {
        en: "7. Top 8 Parallelism, Comparison & Word-Order Exam Traps Audit",
        bn: "৭. Parallelism, তুলনা ও শব্দক্রমের ৮টি প্রধান পরীক্ষার ফাঁদ",
      },
      body: {
        en: "Review these eight classic mistakes right before starting the practice drill!",
        bn: "অনুশীলনীর আগে নিচের ৮টি ক্লাসিক ভুল ও তাদের নির্ভুল সমাধান এক নজরে ঝালিয়ে নিন:",
      },
      table: {
        caption: {
          en: "8 High-Risk Parallelism, Comparison & Word-Order Mistakes Repaired",
          bn: "৮টি প্রধান ভুল ও তাদের সঠিক রূপ",
        },
        headers: [
          { en: "Trap", bn: "ফাঁদ" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          ["1. Broken List Parallelism", "*She likes reading, to write, and sketching.", "She likes reading, writing, and sketching."],
          ["2. Unbalanced Correlative Pair", "*He not only reads novels but also writes.", "He not only reads novels but also writes poetry. (Or: 'He both reads and writes novels.')"],
          ["3. Dropping a Different Preposition", "*She is interested and skilled in design.", "She is interested IN and skilled AT/IN design."],
          ["4. Apples-to-Oranges Comparison", "*The population of Kolkata is larger than Jaipur.", "The population of Kolkata is larger than THAT OF Jaipur."],
          ["5. Missing 'Other' in Same Group", "*Riya scored higher than any student in her batch.", "Riya scored higher than any OTHER student in her batch."],
          ["6. Incomplete 'As...as' + Comparative", "*He is as tall, if not taller than, his brother.", "He is as tall AS, if not taller THAN, his brother."],
          ["7. Splitting Verb + Direct Object", "*I like very much Bengali folk songs.", "I like Bengali folk songs very much."],
          ["8. Inverting a Personal Pronoun After 'Here/There'", "*There goes she! / *Give me it!", "There she goes! / Give it to me!"],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l51-q1",
      prompt: {
        en: "Choose the ONLY sentence with 100% spotless list Parallelism:",
        bn: "নিচের কোন বাক্যটিতে তালিকার (Series) Parallelism ১০০% নিখুঁত?",
      },
      options: [
        "The workshop teaches learners to plan outlines, drafting clear paragraphs, and how to edit concisely.",
        "The workshop teaches learners to plan outlines, draft clear paragraphs, and edit concisely.",
        "The workshop teaches learners planning outlines, to draft clear paragraphs, and concise editing.",
        "The workshop teaches learners to plan outlines, draft clear paragraphs, and to edit concisely.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'to plan ..., draft ..., and edit ...' shares the initial 'to' cleanly across all three base verbs (Option D wrongly repeats 'to' on the 1st and 3rd while skipping the 2nd!).",
        bn: "'to plan ..., draft ..., and edit ...'—প্রথম 'to' তিনটি সমান্তরাল Verb-কেই সুন্দরভাবে যুক্ত করেছে।",
      },
    },
    {
      id: "l51-q2",
      prompt: {
        en: "Fix the Correlative Parallelism error cleanly: Which option balances 'not only ... but also' accurately?",
        bn: "'Not only ... but also'-এর সম্পূর্ণ নির্ভুল Parallel ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "Suman not only built the backend API but also the admin dashboard.",
        "Suman built not only the backend API but also the admin dashboard.",
        "Not only Suman built the backend API, but also designed the admin dashboard.",
        "Suman built not only the backend API but also was designing the dashboard.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Putting the shared verb 'built' outside leaves two perfectly balanced Noun Phrases: 'not only [the backend API] but also [the admin dashboard]'.",
        bn: "সাধারণ Verb 'built'-কে বাইরে রাখায় দুটি সমান্তরাল Noun Phrase ('not only the backend API but also the admin dashboard') তৈরি হয়েছে।",
      },
    },
    {
      id: "l51-q3",
      prompt: {
        en: "Apply the Different-Preposition Parallelism Law! Choose the ONLY grammatical sentence:",
        bn: "ভিন্ন Preposition-এর Parallelism নিয়ম অনুযায়ী নিচের কোন বাক্যটি একমাত্র শুদ্ধ?",
      },
      options: [
        "Kabir is fascinated and dedicated to classical Indian astronomy.",
        "Kabir is fascinated by and dedicated to classical Indian astronomy.",
        "Kabir is fascinated and dedicated by classical Indian astronomy.",
        "Kabir is fascinated to and dedicated by classical Indian astronomy.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'fascinated' requires 'BY' and 'dedicated' requires 'TO'—because they take DIFFERENT prepositions, BOTH must be written explicitly!",
        bn: "'fascinated by' এবং 'dedicated to'—দুটির Preposition আলাদা হওয়ায় দুটিই স্পষ্টভাবে লিখতে হবে।",
      },
    },
    {
      id: "l51-q4",
      prompt: {
        en: "Repair BOTH Apples-to-Oranges Faulty Comparisons accurately: 'The streets of Santiniketan are cleaner than ___ Kolkata, and the winter air of Darjeeling is crisper than ___ Siliguri.'",
        bn: "বহুবচন ও একবচন তুলনায় 'those of' এবং 'that of'-এর সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "that of / those of",
        "those of / that of",
        "Ø (nothing) / Ø (nothing)",
        "those / that",
      ],
      correctIndex: 1,
      explanation: {
        en: "Plural 'streets' → 'those of Kolkata'; singular uncountable 'winter air' → 'that of Siliguri'.",
        bn: "বহুবচন 'streets'-এর জন্য 'those of' এবং একবচন 'winter air'-এর জন্য 'that of' বসে।",
      },
    },
    {
      id: "l51-q5",
      prompt: {
        en: "Apply the 'Any Other' Same-Group Exclusion Rule! Compare (A) Kolkata vs. West Bengal cities, and (B) Kolkata vs. cities in Rajasthan:",
        bn: "একই দল বনাম ভিন্ন দলের তুলনায় 'other'-এর সঠিক ব্যবহার কোন জোড়াটিতে আছে?",
      },
      options: [
        "(A) Kolkata is larger than any city in West Bengal.  |  (B) Kolkata is larger than any other city in Rajasthan.",
        "(A) Kolkata is larger than any other city in West Bengal.  |  (B) Kolkata is larger than any city in Rajasthan.",
        "(A) Both MUST omit 'other'.",
        "(A) Both MUST include 'other'.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Kolkata IS inside West Bengal → MUST include 'other' ('any other city in West Bengal'). Kolkata is NOT in Rajasthan → OMIT 'other' ('any city in Rajasthan')!",
        bn: "কলকাতা পশ্চিমবঙ্গের ভেতরেই তাই 'any other city in West Bengal'; কিন্তু কলকাতা রাজস্থানে নয় তাই 'any city in Rajasthan' ('other' ছাড়া)।",
      },
    },
    {
      id: "l51-q6",
      prompt: {
        en: "Fix the Possessive Comparison AND Dual 'As...as' Frame: Choose the ONLY completely accurate sentence:",
        bn: "Possessive তুলনা এবং যুগ্ম 'as...as / than' কাঠামোর একমাত্র নির্ভুল প্রয়োগ কোনটি?",
      },
      options: [
        "Ananya's portfolio is as polished, if not more polished than, Riya.",
        "Ananya's portfolio is as polished as, if not more polished than, Riya's.",
        "Ananya's portfolio is as polished as, if not more polished, than Riya.",
        "Ananya's portfolio is more polished as Riya's.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Complete BOTH halves ('as polished AS' and 'more polished THAN'), and compare 'portfolio' to 'Riya's [portfolio]' (not to Riya herself!).",
        bn: "দুটি কাঠামোই সম্পূর্ণ ('as polished as' ও 'more polished than') এবং তুলনাটি 'Riya's'-এর সাথে—সম্পূর্ণ নিখুঁত।",
      },
    },
    {
      id: "l51-q7",
      prompt: {
        en: "Resolve this Ambiguous Comparison so it clearly means 'Meera respects Professor Sen more than Kabir respects him':",
        bn: "'মীরা কবিরের চেয়েও বেশি প্রফেসর সেনকে শ্রদ্ধা করে' — এই অর্থটি দ্ব্যর্থহীনভাবে কোন বাক্যে প্রকাশিত হয়েছে?",
      },
      options: [
        "Meera respects Professor Sen more than Kabir.",
        "Meera respects Professor Sen more than Kabir does.",
        "Meera respects Professor Sen more than she respects Kabir.",
        "Meera respects Professor Sen more than him.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Adding auxiliary 'does' ('more than Kabir does') makes 'Kabir' unmistakably a subject performing the verb 'respects'. (Option C means the opposite: she respects Sen more than she respects Kabir!)",
        bn: "শেষে 'does' ('more than Kabir does') যোগ করায় বোঝা গেল যে কবিরও শ্রদ্ধা করে, কিন্তু মীরা আরও বেশি করে।",
      },
    },
    {
      id: "l51-q8",
      prompt: {
        en: "Apply the Verb–Object Glue Rule & Double-Object Pronoun Rule! Choose the ONLY natural English sentence:",
        bn: "Verb+Object এবং Double Object Pronoun-এর নিয়ম মেনে কোন বাক্যটি একমাত্র সঠিক?",
      },
      options: [
        "She speaks fluently three languages, and please give me it right now.",
        "She speaks three languages fluently, and please give it to me right now.",
        "She speaks fluently three languages, and please give to me it right now.",
        "I like very much Tagore's poetry, so lend her it tomorrow.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Never split Verb + Direct Object ('speaks three languages fluently'), and when the direct object is a pronoun ('it'), ALWAYS use 'give it to me' (NEVER '*give me it').",
        bn: "'speaks three languages fluently' (Verb ও Object অবিচ্ছিন্ন) এবং Pronoun Object-এ 'give it to me'—দুটোই সম্পূর্ণ শুদ্ধ।",
      },
    },
    {
      id: "l51-q9",
      prompt: {
        en: "Apply Canonical End-Adverb Order (M-P-T for general verbs vs. P-M-T for motion verbs): Choose the MOST natural pair:",
        bn: "বাক্যের শেষে Manner, Place ও Time-এর স্বাভাবিক ক্রম কোন জোড়াটিতে সম্পূর্ণ সঠিক?",
      },
      options: [
        "She performed yesterday beautifully on stage.  |  He walked every morning swiftly to the station.",
        "She performed beautifully on stage yesterday.  |  He walked to the station swiftly every morning.",
        "She performed on stage yesterday beautifully.  |  He walked swiftly every morning to the station.",
        "She beautifully performed yesterday on stage.  |  He walked every morning to the station swiftly.",
      ],
      correctIndex: 1,
      explanation: {
        en: "General verb ('performed') follows M → P → T ('beautifully on stage yesterday'); motion verb ('walked') puts destination Place FIRST: P → M → T ('to the station swiftly every morning').",
        bn: "সাধারণ Verb-এ M-P-T ('beautifully on stage yesterday') এবং গতিবাচক Verb ('walked')-এ P-M-T ('to the station swiftly every morning') বসে।",
      },
    },
    {
      id: "l51-q10",
      prompt: {
        en: "Master Place-Adverb Inversion AND the Personal Pronoun Exception: Choose the ONLY completely grammatical pair:",
        bn: "স্থানবাচক Inversion এবং Pronoun ব্যতিক্রম মেনে নিচের কোন জোড়াটি একমাত্র সঠিক?",
      },
      options: [
        "At the edge of the pond stood an ancient banyan tree.  |  Look—here comes it!",
        "At the edge of the pond stood an ancient banyan tree.  |  Look—here it comes!",
        "At the edge of the pond did stand an ancient banyan tree.  |  Look—here comes the bus!",
        "Into the room walked he silently.  |  Away flew they at sunrise.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Invert Full Verb + NOUN Subject ('stood an ancient banyan tree' — no 'did'!), yet NEVER invert a PERSONAL PRONOUN Subject ('here it comes', NEVER '*here comes it' or '*walked he')!",
        bn: "Noun Subject-এ Verb আগে আসে ('stood an ancient banyan tree'), কিন্তু Pronoun Subject-এ কখনো Inversion হয় না ('here it comes')।",
      },
    },
    {
      id: "l51-q11",
      prompt: {
        en: "Choose the sentence that maintains consistent Active Voice Parallelism AND accurate Latin '-ior' Comparison:",
        bn: "Active Voice Parallelism এবং Latin '-ior' তুলনার সম্পূর্ণ নির্ভুল ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "Vector PDFs are superior than canvas screenshots, and Suman builds them while they are also tested by Riya.",
        "Vector PDFs are superior to canvas screenshots, and Suman builds the templates while Riya tests the exports.",
        "Vector PDFs are more superior to canvas screenshots, and Suman builds templates while exports are tested by Riya.",
        "Vector PDFs are superior over canvas screenshots, and Suman builds templates and testing exports.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'superior TO' (no 'more', no 'than') and two crisp Active parallel clauses ('Suman builds ... while Riya tests ...') make Option B spotless.",
        bn: "'superior to' ('more' বা 'than' ছাড়া) এবং দুটি সমান্তরাল Active ক্লজ ('Suman builds ... while Riya tests ...')—সম্পূর্ণ নিখুঁত।",
      },
    },
    {
      id: "l51-q12",
      prompt: {
        en: "Apply Smallest-to-Largest Order for Multiple Places/Times AND End-Weight Flow! Choose the smoothest, most grammatical sentence:",
        bn: "ক্ষুদ্র থেকে বৃহৎ স্থান/সময়ের ক্রম এবং End-Weight নিয়ম অনুযায়ী কোন বাক্যটি সবচেয়ে সাবলীল ও নির্ভুল?",
      },
      options: [
        "The literary meet begins in 2026 on December 20 at 10 a.m. in West Bengal, Paschim Medinipur, Debra.",
        "The literary meet begins at 10 a.m. on 20 December 2026 in Debra, Paschim Medinipur, West Bengal.",
        "The literary meet begins on 20 December 2026 at 10 a.m. in West Bengal, Debra, Paschim Medinipur.",
        "In Debra, Paschim Medinipur, West Bengal begins the literary meet in 2026 on December 20 at 10 a.m.",
      ],
      correctIndex: 1,
      explanation: {
        en: "In English, stack multiple time units and place units from SMALLEST to LARGEST: 'at 10 a.m. on 20 December 2026' and 'in Debra, Paschim Medinipur, West Bengal'.",
        bn: "ইংরেজিতে একাধিক সময় ও স্থান ছোট একক থেকে বড় এককের দিকে সাজানো হয় ('at 10 a.m. on 20 December 2026 in Debra, Paschim Medinipur, West Bengal')।",
      },
    },
  ],
};
