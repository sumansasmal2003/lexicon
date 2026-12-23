import { LessonContent } from "../types";

export const lesson23: LessonContent = {
  number: "23",
  slug: "tense-contrasts-and-sequence",
  stage: "stage-3",
  cefr: "B1–C1",
  readTime: "26 min read",
  title: {
    en: "Tense Contrasts & Sequence of Tenses",
    bn: "Tense-এর তুলনামূলক পার্থক্য ও Sequence of Tenses (কালের ধারাবাহিকতা)",
  },
  subtitle: {
    en: "Unify all 12 tenses into one error-free system—mastering the 6 sharpest tense contrasts, the core Sequence of Tenses (backshift) law, all 4 mandatory exceptions, special clauses (so that, lest, as if, since, high time), and paragraph tense consistency.",
    bn: "১২টি Tense-কে একসাথে নিখুঁতভাবে প্রয়োগ করা শিখুন—৬টি প্রধান Tense পার্থক্য, Sequence of Tenses-এর মূল সূত্র, ৪টি আবশ্যিক ব্যতিক্রম, বিশেষ ক্লজ (so that, lest, as if, since, high time) এবং অনুচ্ছেদে কালের সামঞ্জস্যসহ।",
  },
  sections: [
    {
      id: "six-sharpest-tense-contrasts",
      heading: {
        en: "1. Master Showdown: The 6 Most Confused Tense Contrasts in English",
        bn: "১. সবচেয়ে বিভ্রান্তিকর ৬ জোড়া Tense-এর সরাসরি তুলনা",
      },
      body: {
        en: "Now that you know every individual Present, Past, and Future form (Lessons 19–22), real mastery means choosing instantly between two competing tenses that look nearly interchangeable. Keep these six diagnostic pairs permanently locked in mind.",
        bn: "বর্তমান, অতীত ও ভবিষ্যৎ কালের প্রতিটি রূপ আলাদাভাবে শেখার পর আসল দক্ষতা হলো—পাশাপাশি দুটি কাছাকাছি Tense-এর মধ্যে কোনটি সঠিক তা মুহূর্তেই চিনে নেওয়া। নিচের ৬টি তুলনা ভালোভাবে আয়ত্ত করুন।",
      },
      table: {
        caption: {
          en: "The 6 Core Tense Contrasts Side by Side",
          bn: "৬টি প্রধান Tense জোড়ার তুলনামূলক ছক",
        },
        headers: [
          { en: "Contrast Pair", bn: "তুলনামূলক জোড়া" },
          { en: "Tense A (When to Choose)", bn: "প্রথম Tense (কখন বসবে)" },
          { en: "Tense B (When to Choose)", bn: "দ্বিতীয় Tense (কখন বসবে)" },
        ],
        rows: [
          [
            { en: "1. Present Perfect vs. Past Simple", bn: "১. Present Perfect বনাম Past Simple" },
            "Present Perfect (OPEN time / present link): 'I have lost my key.' (= still missing now) · 'Have you seen Riya today?' (today isn't over)",
            "Past Simple (CLOSED past time): 'I lost my key yesterday.' · 'Did you see Riya last night?' (finished time)",
          ],
          [
            { en: "2. Present Simple vs. Present Continuous", bn: "২. Present Simple বনাম Present Continuous" },
            "Present Simple (Permanent / Habit / Stative): 'She teaches physics.' · 'I understand this rule.'",
            "Present Continuous (Temporary / In progress / Changing): 'She is teaching a summer workshop this month.'",
          ],
          [
            { en: "3. Present Perfect vs. Present Perfect Cont.", bn: "৩. Present Perfect বনাম Present Perfect Cont." },
            "Present Perfect (Completed result / Count / Stative): 'He has read 40 pages.' · 'We have known her since 2020.'",
            "Present Perfect Cont. (Ongoing duration / Recent proof): 'He has been reading for two hours.' · 'Your hands are wet—have you been washing dishes?'",
          ],
          [
            { en: "4. Past Simple vs. Past Continuous", bn: "৪. Past Simple বনাম Past Continuous" },
            "Past Simple (Short completed event / Main plot): 'The lamp fell and shattered.'",
            "Past Continuous (Long background / Interrupted): 'I was revising my notes when the lamp fell.'",
          ],
          [
            { en: "5. Past Simple vs. Past Perfect", bn: "৫. Past Simple বনাম Past Perfect" },
            "Past Simple (Chronological / Later event / Single event): 'We arrived at 7, and the concert began at 7:15.'",
            "Past Perfect (EARLIER flashback before another past event): 'When we arrived at 7, the concert had already begun.'",
          ],
          [
            { en: "6. Future Simple vs. Going To vs. Future Perfect", bn: "৬. Future Simple বনাম Going To বনাম Future Perfect" },
            "Will (Instant decision / Belief) vs. Going to (Prior plan / Present evidence): 'I'll help!' vs. 'Look at the clouds—it's going to rain.'",
            "Future Perfect (Finished BEFORE a future deadline): 'By 8 p.m., the storm will have passed.'",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Shakespeare has written 37 plays, and I have seen my cousin two days ago.",
          correct: "Shakespeare wrote 37 plays, and I saw my cousin two days ago.",
          explanation: {
            en: "Deceased historical figures (closed lifetime) and finished past time markers ('two days ago') ALWAYS require Past Simple, never Present Perfect.",
            bn: "মৃত ব্যক্তিদের কর্মজীবন (সমাপ্ত সময়কাল) এবং 'two days ago'-এর মতো সমাপ্ত অতীত চিহ্নে সর্বদা Past Simple বসে, Present Perfect নয়।",
          },
        },
      ],
    },
    {
      id: "core-sequence-of-tenses",
      heading: {
        en: "2. What Is Sequence of Tenses? The 2 Golden Principles",
        bn: "২. Sequence of Tenses (কালের ধারাবাহিকতা) কী? ২টি মূল সূত্র",
      },
      body: {
        en: "Sequence of Tenses governs how the verb in a Subordinate (Dependent) Clause harmonizes with the verb in the Principal (Main) Clause. Everything rests on TWO clean principles: Present/Future main verbs give you TOTAL freedom; Past main verbs pull the subordinate verb back into the Past (Tense Backshift).",
        bn: "একটি জটিল বাক্যে Principal Clause (প্রধান খণ্ডবাক্য)-এর Tense অনুযায়ী Subordinate Clause (অধীন খণ্ডবাক্য)-এর Tense কীভাবে নির্ধারিত হবে, সেই নিয়মকেই Sequence of Tenses বলে। এর মূল ভিত্তি মাত্র ২টি সূত্র:",
      },
      formula: "Principle 1: Main Clause = PRESENT / FUTURE  →  Subordinate Clause = ANY Tense (by meaning)   ||   Principle 2: Main Clause = PAST  →  Subordinate Clause = PAST Tense (Backshift)",
      table: {
        caption: {
          en: "How Principle 1 & Principle 2 Work Across Clauses",
          bn: "প্রধান ক্লজ অনুযায়ী অধীন ক্লজের Tense পরিবর্তন",
        },
        headers: [
          { en: "Main Clause Tense", bn: "Principal Clause-এর কাল" },
          { en: "Subordinate Clause Tense", bn: "Subordinate Clause-এর কাল" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "Principle 1: Present or Future", bn: "সূত্র ১: Present বা Future" },
            { en: "ANY tense required by the real-world meaning (Present, Past, or Future)", bn: "অর্থ অনুযায়ী যেকোনো Tense (বর্তমান, অতীত বা ভবিষ্যৎ)" },
            "She says that he is honest (Pres) / he finished early (Past) / he will arrive tomorrow (Fut). · He will explain why the app crashed.",
          ],
          [
            { en: "Principle 2a: Past → Present Simple shifts to Past Simple", bn: "সূত্র ২ক: Past → Present Simple হয় Past Simple" },
            "Past Simple (Simultaneous state/fact at that past time)",
            "I knew that she lived in Debra. (NOT *I knew that she lives — unless emphasizing still true) · He said he was ready.",
          ],
          [
            { en: "Principle 2b: Past → Present Cont. shifts to Past Cont.", bn: "সূত্র ২খ: Past → Present Cont. হয় Past Cont." },
            "Past Continuous (Ongoing at that past moment)",
            "She noticed that everyone was listening carefully. · They told us it was raining heavily.",
          ],
          [
            { en: "Principle 2c: Past → Present Perfect / Past Simple shifts to Past Perfect", bn: "সূত্র ২গ: Past → Present Perfect / Past Simple হয় Past Perfect" },
            "Past Perfect (Happened BEFORE the main past verb)",
            "He admitted that he had forgotten the password. · I realized I had left my umbrella on the bus.",
          ],
          [
            { en: "Principle 2d: Past → Future / Modals shift to Past Modals", bn: "সূত্র ২ঘ: Past → will/can/may হয় would/could/might" },
            "would / could / might / had to",
            "She promised that she would call. (NOT *will call!) · I hoped he could join us. · He thought it might rain.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "I thought that the train will arrive on time, and he told me he can fix the bug.",
          correct: "I thought that the train would arrive on time, and he told me he could fix the bug.",
          explanation: {
            en: "Because the main verbs ('thought', 'told') are in the Past Tense, backshift 'will → would' and 'can → could' inside the subordinate clauses.",
            bn: "Principal Clause Past Tense ('thought', 'told') হওয়ায় অধীন ক্লজে 'will' বদলে 'would' এবং 'can' বদলে 'could' বসবে।",
          },
        },
      ],
    },
    {
      id: "four-mandatory-exceptions",
      heading: {
        en: "3. The 4 Essential Exceptions to Past-Tense Backshift",
        bn: "৩. Past Tense Backshift-এর ৪টি অত্যন্ত গুরুত্বপূর্ণ ব্যতিক্রম",
      },
      body: {
        en: "Even when the Principal Clause is in the Past Tense, you DO NOT blindly force the Subordinate Clause into the past in four clearly defined grammatical situations. Knowing these four exceptions prevents unnatural and incorrect sentences in exams and real writing.",
        bn: "Principal Clause Past Tense হলেও নিচের ৪টি নির্দিষ্ট ক্ষেত্রে Subordinate Clause-কে জোর করে Past Tense-এ নেওয়া হয় না—বরং অর্থ অনুযায়ী Present বা Future Tense বজায় থাকে:",
      },
      table: {
        caption: {
          en: "4 Exceptions Where a Past Main Clause Does NOT Force a Past Subordinate Verb",
          bn: "যে ৪টি ক্ষেত্রে প্রধান ক্লজ Past হলেও অধীন ক্লজ Past হতে বাধ্য নয়",
        },
        headers: [
          { en: "Exception", bn: "ব্যতিক্রম" },
          { en: "Rule", bn: "নিয়ম" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Universal Truths, Scientific Laws & Proverbs", bn: "১. চিরন্তন সত্য, বৈজ্ঞানিক নিয়ম ও প্রবাদ" },
            { en: "ALWAYS keep Present Simple — truth does not expire!", bn: "সর্বদা Present Simple বজায় থাকে" },
            "Galileo proved that the earth moves around the sun. · The teacher reminded us that honesty is the best policy. · We learned that water boils at 100°C.",
          ],
          [
            { en: "2. Still-True Present Facts / Ongoing Habits", bn: "২. এখনো সত্য এমন বর্তমান তথ্য বা অভ্যাস" },
            { en: "Present Simple is allowed (and preferred when stressing current truth); Past Simple is also grammatically acceptable", bn: "এখনো সত্য হলে Present Simple রাখা যায় (অথবা Past-ও চলে)" },
            "Yesterday Kabir told me that his sister lives in Kolkata. (She still lives there today!) · She mentioned that she prefers dark themes.",
          ],
          [
            { en: "3. Adverb Clauses of Comparison ('than' / 'as ... as')", bn: "৩. তুলনামূলক ক্লজ ('than' / 'as ... as')" },
            { en: "Use ANY tense required by the meaning (Past, Present, or Future!)", bn: "অর্থ অনুযায়ী যেকোনো Tense বসতে পারে" },
            "She helped me more than she helps her own brother. (Past + Present) · He worked harder than anyone else will ever work. (Past + Future) · Riya liked the play better than I do.",
          ],
          [
            { en: "4. Adjective (Relative) Clauses & Present-Result Clauses", bn: "৪. Relative Clause ও বর্তমান ফলাফলমূলক ক্লজ" },
            { en: "Independent of the main verb's tense — match the actual time of the description or result!", bn: "বর্ণনা বা বর্তমান ফলাফলের বাস্তব সময় অনুযায়ী Tense বসে" },
            "Relative: Yesterday I met an engineer who builds solar microgrids. (She still builds them!) · Result: He saved so wisely in his youth that he lives comfortably today.",
          ],
        ],
      },
      note: {
        en: "Also watch Historical Facts with a fixed past year: 'The professor said that India became independent in 1947.' Keep 'became' in Past Simple—you do NOT need to push a dated historical fact into Past Perfect ('had become').",
        bn: "ঐতিহাসিক সন-তারিখযুক্ত তথ্য Past Simple-এ থাকাই স্বাভাবিক: 'The teacher said that Tagore won the Nobel Prize in 1913.' (এখানে 'had won' করার প্রয়োজন নেই)।",
      },
    },
    {
      id: "special-clauses-sequence",
      heading: {
        en: "4. High-Yield Exam Sequence Clauses: So That, Lest, As If, Since & It Is High Time",
        bn: "৪. পরীক্ষার ৫টি বিশেষ Sequence ক্লজ: So That, Lest, As If, Since ও It Is High Time",
      },
      body: {
        en: "Competitive exams and board transformations test five specific conjunctions and sentence frames whose tense sequence follows strict, non-negotiable formulas. Memorize this table word for word.",
        bn: "বোর্ড ও প্রতিযোগিতামূলক পরীক্ষায় নিচের ৫টি বিশেষ সংযোজক ও গঠনের Tense sequence প্রায় প্রতিটি প্রশ্নপত্রেই আসে। প্রতিটি সূত্র নিখুঁতভাবে মনে রাখুন।",
      },
      table: {
        caption: {
          en: "5 Non-Negotiable Special Tense Sequence Formulas",
          bn: "৫টি অকাট্য বিশেষ Tense Sequence সূত্র",
        },
        headers: [
          { en: "Connector / Frame", bn: "সংযোজক / কাঠামো" },
          { en: "Exact Tense Formula", bn: "নির্ভুল Tense সূত্র" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Purpose: so that / in order that", bn: "১. উদ্দেশ্য: so that / in order that" },
            "Present / Future Main → may / can / will + V1   ||   Past Main → might / could / would + V1",
            "We study daily so that we may/can succeed. · He spoke slowly so that everyone could follow him.",
          ],
          [
            { en: "2. Negative Purpose: lest ('পাছে ... হয়')", bn: "২. আশঙ্কা: lest (পাছে ... ঘটে)" },
            "ANY Main Tense + lest + Subject + SHOULD + V1 (or bare V1) — NEVER add 'not' or 'will'!",
            "Walk carefully lest you should slip. · She saved a backup lest the server should crash. (NOT *lest you should not slip / *lest you will slip!)",
          ],
          [
            { en: "3. Unreal Manner: as if / as though ('যেন')", bn: "৩. অবাস্তব ভঙ্গি: as if / as though (যেন)" },
            "Present Main → Past Simple (or 'WERE' for all subjects!)   ||   Past Main → Past Perfect (had + V3)",
            "He talks as if he knew everything. · She orders us as though she were the boss. · He spoke as if he had witnessed the whole event.",
          ],
          [
            { en: "4. Time Elapsed: ... since ...", bn: "৪. অতীত থেকে কত সময় পার হলো: since" },
            "Present Indefinite / Present Perfect + since + PAST SIMPLE   ||   Past Indefinite + since + PAST PERFECT",
            "It is (or: has been) five years since I left school. · Many things have changed since we last met. · It was ten years since they had seen each other.",
          ],
          [
            { en: "5. Urgent Action: It is (high / about) time", bn: "৫. উপযুক্ত সময় পেরিয়ে গেছে: It is high time" },
            "It is (high / about) time + Subject + PAST SIMPLE (V2)   ||   (Without subject: It is time + to + V1)",
            "It is high time we upgraded the server. (NOT *upgrade / *should upgrade) · It is time you went to sleep. · No subject: It is time to leave.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Hurry up lest you will miss the train, and he behaves as if he knows everything (though he doesn't).",
          correct: "Hurry up lest you should miss the train, and he behaves as if he knew everything.",
          explanation: {
            en: "'Lest' ALWAYS takes 'should + V1' (never 'will' or 'not'). For an UNREAL comparison after Present 'behaves', shift 'as if' to Past Simple ('knew'). (Note: if something looks genuinely LIKELY, Present is fine: 'Look at those clouds—it looks as if it is going to rain.')",
            bn: "'Lest'-এর পরে সবসময় 'should + V1' বসে (কখনো 'will' বা 'not' নয়)। আর বর্তমানের অবাস্তব তুলনায় 'as if'-এর পরে Past Simple ('knew' বা 'were') বসে।",
          },
        },
        {
          incorrect: "Five years have passed since I have visited Digha, and it is high time we fix this bug.",
          correct: "Five years have passed since I visited Digha, and it is high time we fixed this bug.",
          explanation: {
            en: "After 'Present Perfect + since', the starting clause MUST be Past Simple ('visited'). After 'It is high time + Subject', use Past Simple ('fixed').",
            bn: "'Present Perfect + since'-এর পরে সবসময় Past Simple ('visited') বসে। আর 'It is high time + Subject'-এর পরেও Past Simple ('fixed') বসে।",
          },
        },
      ],
    },
    {
      id: "paragraph-tense-consistency",
      heading: {
        en: "5. Controlling Tense Consistency Across Full Paragraphs & Essays",
        bn: "৫. সম্পূর্ণ অনুচ্ছেদ ও প্রবন্ধে Tense-এর ধারাবাহিকতা বজায় রাখা",
      },
      body: {
        en: "One of the quickest giveaways of an amateur writer is 'tense drift'—starting a story in the Past Tense, accidentally slipping into Present Tense mid-paragraph, and jumping back to Past Tense at the end. Choose ONE Anchor Tense for your paragraph, and ONLY shift out of it when the actual time frame changes.",
        bn: "অনেক শিক্ষার্থী গল্প বা প্রবন্ধ Past Tense-এ শুরু করে মাঝপথে অজান্তেই Present Tense-এ ঢুকে পড়েন এবং শেষে আবার Past-এ ফিরে আসেন—একে Tense Drift বলে। অনুচ্ছেদের জন্য একটি মূল Anchor Tense ঠিক করুন এবং কেবল বাস্তব সময় বদলালেই কেবল অন্য Tense-এ যান।",
      },
      table: {
        caption: {
          en: "Choosing the Right Anchor Tense by Writing Genre",
          bn: "লেখার ধরন অনুযায়ী সঠিক Anchor Tense নির্বাচন",
        },
        headers: [
          { en: "Writing Type", bn: "লেখার ধরন" },
          { en: "Primary Anchor Tense", bn: "মূল Anchor Tense" },
          { en: "Legitimate Shifts Allowed", bn: "কখন বৈধভাবে Tense বদলানো যায়" },
        ],
        rows: [
          [
            { en: "Stories, Biographies, Reports, Experiences", bn: "গল্প, জীবনী, প্রতিবেদন, অভিজ্ঞতা" },
            "Past Simple",
            "Shift to Past Continuous (background), Past Perfect (earlier flashback), or Present Simple (direct quotes / timeless facts).",
          ],
          [
            { en: "Essays, Articles, Technical Docs, Literature Analysis", bn: "প্রবন্ধ, নিবন্ধ, সাহিত্য বিশ্লেষণ, ডকুমেন্টেশন" },
            "Present Simple",
            "Shift to Past Simple (historical examples), Present Perfect (recent studies/trends), or Future (predictions/recommendations).",
          ],
          [
            { en: "Project Proposals & Roadmaps", bn: "প্রকল্প প্রস্তাবনা ও পরিকল্পনা" },
            "Present Simple + Future ('will / going to')",
            "Shift to Past Simple when citing past benchmarks or previous releases.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Last Sunday I went to the village fair. The lane is crowded with stalls, and children are buying clay toys. Suddenly a magician appeared and pulls a ribbon from his hat.",
          correct: "Last Sunday I went to the village fair. The lane was crowded with stalls, and children were buying clay toys. Suddenly a magician appeared and pulled a ribbon from his hat.",
          explanation: {
            en: "Illegitimate tense drift ('went → is → are buying → appeared → pulls') confuses the reader. Keep every verb anchored in the past frame ('went → was → were buying → appeared → pulled').",
            bn: "অযথা Past থেকে Present ('is', 'are buying', 'pulls')-এ লাফিয়ে যাওয়ায় বাক্যের ধারাবাহিকতা নষ্ট হয়েছে; পুরো বর্ণনাটি Past কাঠামোয় রাখুন।",
          },
        },
        {
          incorrect: "Legitimate Shift Check: 'Last year we migrated our database to MongoDB, which now handles thousands of queries daily and will scale smoothly next quarter.'",
          correct: "100% CORRECT! Every tense shift matches an actual time change: Past ('migrated' — last year) → Present ('handles' — now) → Future ('will scale' — next quarter).",
          explanation: {
            en: "Never confuse intentional time-based shifts with careless tense drift—shifting tenses is completely right whenever the timeline genuinely moves across Past, Present, and Future.",
            bn: "সময়ের প্রকৃত পরিবর্তনের সাথে মিল রেখে Past ('migrated') → Present ('handles') → Future ('will scale') পরিবর্তন করা সম্পূর্ণ সঠিক ও সাবলীল।",
          },
        },
      ],
    },
    {
      id: "master-tense-error-audit",
      heading: {
        en: "6. Complete Stage-3 Tense Error Audit (8 High-Frequency Traps to Eliminate Forever)",
        bn: "৬. সম্পূর্ণ Tense ভুল-সংশোধন তালিকা (চিরতরে এড়িয়ে চলার ৮টি বড় ফাঁদ)",
      },
      body: {
        en: "Before moving on to Subject–Verb Agreement and Modals, use this compact 8-point audit to spot and repair every classic tense sequence error in essays, spoken English, and competitive exams.",
        bn: "পরবর্তী অধ্যায়ে যাওয়ার আগে নিচের ৮টি ক্লাসিক Tense ফাঁদ এক নজরে ঝালিয়ে নিন—পরীক্ষায় ও বাস্তব লেখায় এই ৮টি ভুল সবচেয়ে বেশি ঘটে:",
      },
      table: {
        caption: {
          en: "8-Point Tense Sequence Error Audit",
          bn: "Tense ও Sequence-এর ৮টি প্রধান ভুল ও সমাধান",
        },
        headers: [
          { en: "Trap", bn: "ফাঁদ" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          [
            { en: "1. Missing Backshift after Past Main", bn: "১. Past Main-এর পরে Backshift ভুলে যাওয়া" },
            "*She said she will email me soon.",
            "She said she would email me soon.",
          ],
          [
            { en: "2. Backshifting a Universal Truth", bn: "২. চিরন্তন সত্যকে Past করে ফেলা" },
            "*He taught us that light traveled faster than sound.",
            "He taught us that light travels faster than sound.",
          ],
          [
            { en: "3. Double Future in Time/If Clauses", bn: "৩. Time / If ক্লজে 'will' বসানো" },
            "*I will inform you when the parcel will arrive.",
            "I will inform you when the parcel arrives.",
          ],
          [
            { en: "4. 'Not' or 'Will' after 'Lest'", bn: "৪. 'Lest'-এর পরে 'not' বা 'will' বসানো" },
            "*Study hard lest you should not fail / will fail.",
            "Study hard lest you should fail.",
          ],
          [
            { en: "5. Present Simple after 'It is high time'", bn: "৫. 'It is high time'-এ Present বসানো" },
            "*It is high time we take action.",
            "It is high time we took action.",
          ],
          [
            { en: "6. Present Perfect after 'Since'", bn: "৬. 'Since'-এর পরের ক্লজে Present Perfect" },
            "*Ten years have passed since I have met him.",
            "Ten years have passed since I met him.",
          ],
          [
            { en: "7. Wrong Sequence with 'As if'", bn: "৭. 'As if'-এ ভুল Tense ক্রম" },
            "*He acted as if he knows nothing (past main).",
            "He acted as if he had known nothing (or: knew nothing if simultaneous state).",
          ],
          [
            { en: "8. Present Cont. with 'For / Since'", bn: "৮. 'For / Since'-এর সাথে Present Continuous" },
            "*She is preparing for the exam since March.",
            "She has been preparing for the exam since March.",
          ],
        ],
      },
      note: {
        en: "Nuance on Past Main + 'as if': When 'as if' describes an unreal SIMULTANEOUS state in the past ('He walked as if he were tired / as if he knew the way'), Past Simple / 'were' is also used; when it refers to an unreal EARLIER event ('He looked as if he had seen a ghost'), Past Perfect ('had + V3') is strictly required!",
        bn: "'As if'-এর সূক্ষ্ম নিয়ম: Past Main Clause-এর সাথে 'as if' যদি তারও 'আগের' কোনো অবাস্তব ঘটনা বোঝায় ('যেন ভূত দেখেছিল'), তবে অবশ্যই Past Perfect ('had seen') বসবে।",
      },
    },
  ],
  drill: [
    {
      id: "l23-q1",
      prompt: {
        en: "Apply Principle 2 (Past Main Clause Backshift): 'Kabir told me that he ___ the backend bug and ___ deploy the fix by evening.'",
        bn: "Sequence of Tenses-এর নিয়ম মেনে সঠিক জোড়া বেছে নিন: 'Kabir told me that he ___ the backend bug and ___ deploy the fix by evening.'",
      },
      options: [
        "has fixed / will",
        "fixed / will",
        "had fixed / would",
        "fixes / would",
      ],
      correctIndex: 2,
      explanation: {
        en: "Because 'told' is in the Past Tense, backshift the earlier completed fix to Past Perfect ('had fixed') and 'will' to 'would'.",
        bn: "Principal Clause Past Tense ('told') হওয়ায় আগের সম্পন্ন কাজটিতে Past Perfect ('had fixed') এবং ভবিষ্যতের জন্য 'would' বসবে।",
      },
    },
    {
      id: "l23-q2",
      prompt: {
        en: "Apply Exception 1 (Universal Truth): 'In fifth grade, our science teacher explained that sound ___ faster through water than through air.'",
        bn: "চিরন্তন সত্যের ব্যতিক্রম নিয়ম মেনে সঠিক উত্তর বেছে নিন: 'In fifth grade, our science teacher explained that sound ___ faster through water than through air.'",
      },
      options: [
        "traveled",
        "had traveled",
        "travels",
        "would travel",
      ],
      correctIndex: 2,
      explanation: {
        en: "Scientific laws and universal truths ALWAYS remain in Present Simple ('travels'), even after a Past Tense main verb ('explained').",
        bn: "বৈজ্ঞানিক সত্য বা চিরন্তন সত্য কখনো Past হয় না—Principal Clause Past হলেও Present Simple ('travels') বসে।",
      },
    },
    {
      id: "l23-q3",
      prompt: {
        en: "Apply Principle 1 (Present Main Clause): 'Riya says that she ___ her uncle last week and ___ him again next month.'",
        bn: "Principal Clause Present Tense হলে সঠিক জোড়া বেছে নিন: 'Riya says that she ___ her uncle last week and ___ him again next month.'",
      },
      options: [
        "visited / will visit",
        "had visited / would visit",
        "visits / visits",
        "visited / would visit",
      ],
      correctIndex: 0,
      explanation: {
        en: "When the main verb is Present ('says'), no backshift occurs—use Past Simple ('visited' for 'last week') and Future Simple ('will visit' for 'next month').",
        bn: "প্রধান Verb Present ('says') হওয়ায় কোনো Backshift হবে না—অর্থ অনুযায়ী Past Simple ('visited') ও Future Simple ('will visit') বসবে।",
      },
    },
    {
      id: "l23-q4",
      prompt: {
        en: "Choose the ONLY grammatically correct sentence using 'lest':",
        bn: "'Lest'-এর ব্যবহারে নিচের কোন বাক্যটি একমাত্র সঠিক?",
      },
      options: [
        "Write down the address lest you will forget it.",
        "Write down the address lest you should not forget it.",
        "Write down the address lest you should forget it.",
        "Write down the address lest you forgot it.",
      ],
      correctIndex: 2,
      explanation: {
        en: "'Lest' already means 'for fear that ... not', so NEVER add 'not' or 'will'—always pair it with 'should + V1' (or bare V1 in formal prose).",
        bn: "'Lest' নিজেই নেতিবাচক আশঙ্কা বোঝায়, তাই এর সাথে কখনো 'not' বা 'will' বসে না—সবসময় 'should + V1' ('lest you should forget') বসে।",
      },
    },
    {
      id: "l23-q5",
      prompt: {
        en: "Complete BOTH Purpose Clauses ('so that') accurately: 'We save regularly so that we ___ stay prepared; last year he worked overtime so that he ___ repay his loan.'",
        bn: "'So that'-যুক্ত দুটি Purpose ক্লজ সঠিকভাবে পূরণ করুন: 'We save regularly so that we ___ stay prepared; last year he worked overtime so that he ___ repay his loan.'",
      },
      options: [
        "might / can",
        "can / could",
        "could / will",
        "may / will",
      ],
      correctIndex: 1,
      explanation: {
        en: "Present main clause ('save') pairs with 'can / may'; Past main clause ('worked') pairs with 'could / might'.",
        bn: "Present Main ('save')-এর সাথে 'can / may' এবং Past Main ('worked')-এর সাথে 'could / might' বসে।",
      },
    },
    {
      id: "l23-q6",
      prompt: {
        en: "Complete BOTH 'as if / as though' sentences accurately: (A) 'He commands everyone as if he ___ the owner.' (B) 'She looked pale yesterday, as though she ___ terrible news.'",
        bn: "'As if / as though'-এর সঠিক Tense জোড়া বেছে নিন: (A) 'He commands everyone as if he ___ the owner.' (B) 'She looked pale yesterday, as though she ___ terrible news.'",
      },
      options: [
        "is / received",
        "were / had received",
        "was / has received",
        "had been / receives",
      ],
      correctIndex: 1,
      explanation: {
        en: "Present Main ('commands') + unreal present state → subjunctive 'were'. Past Main ('looked') + earlier unreal event → Past Perfect ('had received').",
        bn: "Present Main-এর সাথে অবাস্তব বর্তমানে 'were' এবং Past Main-এর সাথে পূর্বের অবাস্তব ঘটনায় Past Perfect ('had received') বসে।",
      },
    },
    {
      id: "l23-q7",
      prompt: {
        en: "Apply the 'Since' Sequence Rule cleanly: 'It ___ almost six years since we ___ our school reunion, and back in 2020 it ___ three years since we ___ each other.'",
        bn: "'Since'-এর দুটি নিয়মই মিলিয়ে সঠিক উত্তর বেছে নিন: 'It ___ almost six years since we ___ our school reunion, and back in 2020 it ___ three years since we ___ each other.'",
      },
      options: [
        "is / have held / was / met",
        "has been / held / was / had seen",
        "was / held / is / saw",
        "has been / have held / was / had seen",
      ],
      correctIndex: 1,
      explanation: {
        en: "Rule 1: Present/Present Perfect ('has been') + since + Past Simple ('held'). Rule 2: Past Simple ('was') + since + Past Perfect ('had seen').",
        bn: "Present Perfect ('has been') + since + Past Simple ('held') এবং Past Simple ('was') + since + Past Perfect ('had seen')।",
      },
    },
    {
      id: "l23-q8",
      prompt: {
        en: "Choose the correct verb form after 'It is high time': 'It is high time the municipality ___ the drainage pipes before the monsoon.'",
        bn: "'It is high time'-এর পরে সঠিক Verb রূপ কোনটি: 'It is high time the municipality ___ the drainage pipes before the monsoon.'",
      },
      options: [
        "cleans",
        "will clean",
        "cleaned",
        "has cleaned",
      ],
      correctIndex: 2,
      explanation: {
        en: "'It is (high / about) time + Subject' ALWAYS takes the Past Simple ('cleaned') to express an overdue present/future action.",
        bn: "'It is high time + Subject'-এর পরে সর্বদা Past Simple ('cleaned') বসে।",
      },
    },
    {
      id: "l23-q9",
      prompt: {
        en: "Which sentence demonstrates Exception 3 (Comparison Clause) & Exception 4 (Relative Clause) accurately?",
        bn: "তুলনামূলক ক্লজ (Comparison) এবং Relative Clause-এর ব্যতিক্রম নিয়ম অনুযায়ী কোন বাক্যটি সঠিক?",
      },
      options: [
        "Yesterday I met an architect who designs eco-friendly homes, and she works faster than her predecessor did.",
        "Yesterday I met an architect who will designed eco-friendly homes, and she worked faster than her predecessor does yesterday.",
        "Yesterday I had met an architect who designs eco-friendly homes last year.",
        "Yesterday I met an architect who is designing eco-friendly homes since 2018.",
      ],
      correctIndex: 0,
      explanation: {
        en: "A Relative Clause describing a current profession ('who designs') and a comparison across time ('works faster than her predecessor did') freely take the tenses matching real time.",
        bn: "Relative Clause-এ বর্তমান পেশা ('who designs') এবং তুলনায় বর্তমান বনাম অতীত ('works ... than ... did')—দুটোই বাস্তব সময়ের সাথে সম্পূর্ণ সামঞ্জস্যপূর্ণ।",
      },
    },
    {
      id: "l23-q10",
      prompt: {
        en: "Spot the subtle Tense Contrast: (A) 'Rabindranath Tagore ___ over two thousand songs.' (B) 'My friend ___ three poems this week.'",
        bn: "সঠিক Tense পার্থক্য বেছে নিন: (A) 'Rabindranath Tagore ___ over two thousand songs.' (B) 'My friend ___ three poems this week.'",
      },
      options: [
        "has composed / composed",
        "composed / has written",
        "had composed / wrote",
        "composed / has been writing",
      ],
      correctIndex: 1,
      explanation: {
        en: "(A) Closed lifetime of a historical figure → Past Simple ('composed'). (B) Counted result ('three poems') inside an open time frame ('this week') → Present Perfect Simple ('has written').",
        bn: "(A) প্রয়াত ঐতিহাসিক ব্যক্তিত্বের সমাপ্ত সময়কাল তাই Past Simple ('composed'); (B) অসমাপ্ত সপ্তাহে সম্পন্ন সংখ্যা ('three poems') তাই Present Perfect Simple ('has written')।",
      },
    },
    {
      id: "l23-q11",
      prompt: {
        en: "Which paragraph maintains clean, consistent Tense Sequence with NO unintended tense drift?",
        bn: "নিচের কোন অনুচ্ছেদটিতে Tense-এর ধারাবাহিকতা সম্পূর্ণ নিখুঁত আছে?",
      },
      options: [
        "She opened the door, looks around the empty hall, and realized everyone had left.",
        "She opened the door, looked around the empty hall, and realized everyone had left.",
        "She opens the door, looked around the empty hall, and realizes everyone left.",
        "She had opened the door, looks around the empty hall, and was realizing everyone leaves.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Main actions stay cleanly anchored in Past Simple ('opened', 'looked', 'realized'), with one logical flashback to Past Perfect ('had left').",
        bn: "মূল ঘটনাগুলো Past Simple ('opened, looked, realized')-এ এবং পূর্বের ঘটনাটি Past Perfect ('had left')-এ থাকায় ধারাবাহিকতা নিখুঁত।",
      },
    },
    {
      id: "l23-q12",
      prompt: {
        en: "Spot the ONLY sentence completely free of Sequence of Tenses errors:",
        bn: "Sequence of Tenses-এর নিয়ম অনুযায়ী নিচের কোন বাক্যটি একমাত্র সম্পূর্ণ নির্ভুল?",
      },
      options: [
        "He warned us that the river overflows last monsoon if it rained.",
        "Look at those dark clouds—it looks as if it is going to rain any minute!",
        "She whispered that she will meet us after the ceremony would end.",
        "It was high time that we leave before the bridge closes.",
      ],
      correctIndex: 1,
      explanation: {
        en: "When 'as if' describes a genuinely LIKELY real situation based on visible evidence ('Look at those dark clouds'), Present/Future ('is going to rain') is 100% natural and correct!",
        bn: "'As if' যখন অবাস্তব কল্পনা নয়, বরং চোখের সামনের প্রমাণ দেখে বাস্তব সম্ভাবনার কথা বলে ('Look at those dark clouds'), তখন 'is going to rain' সম্পূর্ণ সঠিক।",
      },
    },
  ],
};
