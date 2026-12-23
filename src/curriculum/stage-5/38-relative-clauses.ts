import { LessonContent } from "../types";

export const lesson38: LessonContent = {
  number: "38",
  slug: "relative-clauses",
  stage: "stage-5",
  cefr: "B1–C1",
  readTime: "28 min read",
  title: {
    en: "Relative (Adjective) Clauses",
    bn: "Relative বা Adjective Clause (বিশেষণ খণ্ডবাক্য)",
  },
  subtitle: {
    en: "Master how full clauses describe and identify nouns—covering all 8 relative words, Defining vs. Non-Defining comma rules, Subject vs. Object omission, Preposition + whom/which, Quantifiers (most of whom/which), Sentential ', which', the Where vs. Which trap, and Reduced Relative Clauses.",
    bn: "পূর্ণাঙ্গ Clause কীভাবে Noun-কে চিহ্নিত ও বর্ণনা করে তা সম্পূর্ণ শিখুন—৮টি Relative শব্দ, Defining বনাম Non-Defining কমার নিয়ম, কখন Pronoun বাদ দেওয়া যায়, Preposition + whom/which, most of whom/which, সম্পূর্ণ বাক্যের জন্য ', which', Where বনাম Which ফাঁদ এবং সংক্ষিপ্ত Relative Clause-সহ।",
  },
  sections: [
    {
      id: "what-is-a-relative-clause",
      heading: {
        en: "1. What Is a Relative (Adjective) Clause? + All 8 Relative Pronouns & Adverbs",
        bn: "১. Relative (Adjective) Clause কী? ৮টি Relative Pronoun ও Relative Adverb",
      },
      body: {
        en: "A Relative Clause (also called an Adjective Clause) is a dependent clause that sits directly AFTER a noun or pronoun (called its ANTECEDENT) to identify or describe it—answering 'Which one?' or 'What kind?'. Unlike Bengali, which places relative markers before the noun or uses 'যে...সে' pairs ('যে বইটি তুমি দিলে, সেটি ভালো'), English locks the relative clause immediately AFTER its antecedent using five Relative Pronouns (who, whom, whose, which, that) or three Relative Adverbs (where, when, why).",
        bn: "Relative Clause (বা Adjective Clause) হলো এমন একটি অধীন খণ্ডবাক্য যা কোনো Noun বা Pronoun (Antecedent)-এর ঠিক পরে বসে সেটিকে চিহ্নিত বা বর্ণনা করে। বাংলায় আমরা বলি 'যে বইটি তুমি দিলে, সেটি দারুণ', কিন্তু ইংরেজিতে 'যে' অংশটি (Relative Clause) Noun-টির ঠিক পরে বসে এবং ৫টি Relative Pronoun (who, whom, whose, which, that) বা ৩টি Relative Adverb (where, when, why) দিয়ে যুক্ত হয়।",
      },
      formula: "Antecedent (Noun/Pronoun)  +  Relative Word (who/whom/whose/which/that/where/when/why)  +  Clause (NO repeated pronoun!)",
      table: {
        caption: {
          en: "Complete Reference: All 8 Relative Words & Their Exact Jobs",
          bn: "৮টি Relative Pronoun ও Relative Adverb-এর সম্পূর্ণ তালিকা",
        },
        headers: [
          { en: "Relative Word", bn: "Relative শব্দ" },
          { en: "Refers To", bn: "কাকে নির্দেশ করে" },
          { en: "Role & Worked Examples", bn: "ভূমিকা ও উদাহরণ" },
        ],
        rows: [
          [
            "WHO",
            { en: "People (Subject — and informal Object)", bn: "ব্যক্তি (Subject — কথ্য ইংরেজিতে Object)" },
            "The developer who built this theme uses Tailwind CSS. · The doctor who(m) we consulted was calm.",
          ],
          [
            "WHOM",
            { en: "People (Object — formal & MANDATORY right after a preposition!)", bn: "ব্যক্তি (Object — ফর্মাল ও Preposition-এর পরে বাধ্যতামূলক!)" },
            "The mentor whom everyone admires lives in Debra. · The colleague with whom I collaborated moved to Pune.",
          ],
          [
            "WHOSE",
            { en: "Possession for PEOPLE, ANIMALS, AND THINGS!", bn: "মালিকানা — মানুষ, প্রাণী ও জড়বস্তু সবার জন্যই!" },
            "A student whose notes are organized revises faster. · We crossed a bridge whose pillars date back to 1920. (Replaces 'of which' smoothly!)",
          ],
          [
            "WHICH",
            { en: "Things, animals, ideas & entire clauses", bn: "বস্তু, প্রাণী, ধারণা ও সম্পূর্ণ বাক্য" },
            "The express train which leaves at 6 a.m. stops at Kharagpur. · She passed with distinction, which delighted her parents.",
          ],
          [
            "THAT",
            { en: "People OR Things — DEFINING clauses ONLY (NEVER after a comma or preposition!)", bn: "ব্যক্তি বা বস্তু — কেবল Defining Clause-এ (কমা বা Preposition-এর পরে নিষিদ্ধ!)" },
            "The poem that she recited moved the hall. · She is the only engineer that spotted the leak.",
          ],
          [
            "WHERE (= in/at/on which)",
            { en: "Place / situation (where something happens)", bn: "স্থান / পরিস্থিতি (যেখানে কিছু ঘটে)" },
            "This is the village where my grandfather grew up. · We reached a stage where automated tests became vital.",
          ],
          [
            "WHEN (= on/in/at which)",
            { en: "Time (day, year, era, moment)", bn: "সময় (দিন, বছর, মুহূর্ত)" },
            "I still recall the autumn morning when we visited Shantiniketan.",
          ],
          [
            "WHY (= for which)",
            { en: "Reason (almost always follows 'the reason')", bn: "কারণ (সাধারণত 'the reason'-এর পরে বসে)" },
            "That is the exact reason why we added exponential backoff. (Never write '*the reason why ... is because'!)",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Here is the classic Bengali novel what you asked for, and the friend who's laptop crashed is Kabir.",
          correct: "Here is the classic Bengali novel that (or: which) you asked for, and the friend whose laptop crashed is Kabir.",
          explanation: {
            en: "1) NEVER use 'what' after an antecedent noun! 'What' means 'the thing(s) that' and already contains its own noun ('Here is what you asked for' = NO noun before 'what'!). 2) 'Whose' = possession; 'who's' = 'who is / who has'.",
            bn: "১) কোনো Noun-এর পরে কখনো 'what' বসে না ('novel that/which', কিন্তু Noun ছাড়া 'what you asked for' সঠিক!)। ২) মালিকানায় 'whose' বসে, 'who's' মানে 'who is / who has'।",
          },
        },
      ],
    },
    {
      id: "defining-vs-non-defining",
      heading: {
        en: "2. Defining (Restrictive) vs. Non-Defining (Non-Restrictive) Relative Clauses",
        bn: "২. Defining (অপরিহার্য) বনাম Non-Defining (অতিরিক্ত) Relative Clause — কমার সম্পূর্ণ নিয়ম",
      },
      body: {
        en: "This single distinction governs punctuation, pronoun choice, omission, and exact meaning across all of English! A DEFINING clause narrows down WHICH person or thing you mean—remove it and the sentence loses its core identification. A NON-DEFINING clause adds extra bonus information about a noun that is ALREADY uniquely identified (like a proper name, 'my mother', or 'the sun')—set it off with commas!",
        bn: "এই একটি পার্থক্যই Relative Clause-এর বিরামচিহ্ন, Pronoun নির্বাচন এবং সূক্ষ্ম অর্থ নিয়ন্ত্রণ করে! Defining Clause নির্দিষ্ট করে দেয় কোন ব্যক্তি বা বস্তুর কথা বলা হচ্ছে (এটি বাদ দিলে অর্থ অসম্পূর্ণ হয় — তাই কোনো কমা বসে না)। আর Non-Defining Clause ইতিমধ্যেই চেনা কোনো Noun সম্পর্কে কেবল বাড়তি তথ্য দেয় (দুপাশে কমা আবশ্যিক)!",
      },
      table: {
        caption: {
          en: "Head-to-Head Rules: Defining vs. Non-Defining Relative Clauses",
          bn: "Defining বনাম Non-Defining Clause-এর ৫টি মূল পার্থক্য",
        },
        headers: [
          { en: "Feature", bn: "বৈশিষ্ট্য" },
          { en: "Defining (Restrictive)", bn: "Defining (অপরিহার্য)" },
          { en: "Non-Defining (Non-Restrictive)", bn: "Non-Defining (অতিরিক্ত তথ্য)" },
        ],
        rows: [
          [
            { en: "1. Commas", bn: "১. কমা (Comma)" },
            "NO commas!",
            "ALWAYS separated by commas (opening AND closing comma mid-sentence!)",
          ],
          [
            { en: "2. Can You Use 'THAT'?", bn: "২. 'THAT' ব্যবহার করা যাবে?" },
            "YES — 'who', 'which', or 'that' all work.",
            "NEVER! '*Kolkata, that is my favorite city, ...' is 100% WRONG — use ONLY 'who / whom / whose / which / where / when'!",
          ],
          [
            { en: "3. Can You Omit the Object Pronoun?", bn: "৩. Object Pronoun বাদ দেওয়া যাবে?" },
            "YES — 'The book (that) I read was brilliant.'",
            "NEVER! You MUST keep 'who / whom / which' ('Gitanjali, which I read twice, is timeless.').",
          ],
          [
            { en: "4. Removable Without Breaking Core Identity?", bn: "৪. বাদ দিলে মূল পরিচয় অটুট থাকে?" },
            "NO — removing it leaves the noun vague or changes the truth!",
            "YES — removing the comma-enclosed clause still leaves a clear, true sentence.",
          ],
          [
            { en: "5. Classic Antecedents", bn: "৫. সাধারণ Antecedent" },
            "Common nouns ('students', 'the train', 'anyone', 'something')",
            "Proper names ('Rabindranath Tagore', 'Kolkata'), unique nouns ('the sun'), or 'my/this + unique person'",
          ],
        ],
      },
      examples: [
        {
          en: "DRAMATIC MEANING SHIFT WITH COMMAS — Pair 1: 'My brother who lives in Bengaluru is an architect.' (NO commas = I have TWO OR MORE brothers; I am specifying the Bengaluru one.)  VS.  'My brother, who lives in Bengaluru, is an architect.' (WITH commas = I have ONLY ONE brother, and by the way he lives in Bengaluru!)",
          bn: "কমার অসাধারণ অর্থবদল: কমা ছাড়া 'My brother who lives in Bengaluru...' মানে আমার একাধিক ভাই আছে; আর কমাসহ 'My brother, who lives in Bengaluru, ...' মানে আমার একজনই ভাই!",
        },
        {
          en: "DRAMATIC MEANING SHIFT — Pair 2: 'The students who revised daily passed the mock test.' (ONLY the daily revisers passed—others failed!)  VS.  'The students, who revised daily, passed the mock test.' (ALL the students revised daily, and ALL of them passed!)",
          bn: "কমা ছাড়া = শুধু যারা প্রতিদিন পড়েছে তারাই পাস করেছে; আর কমাসহ = সকল শিক্ষার্থীই প্রতিদিন পড়েছে এবং সবাই পাস করেছে!",
        },
      ],
      comparisons: [
        {
          incorrect: "Rabindranath Tagore, that won the Nobel Prize in 1913, wrote Gitanjali. · Howrah Bridge, which crosses the Hooghly is iconic.",
          correct: "Rabindranath Tagore, who won the Nobel Prize in 1913, wrote Gitanjali. · Howrah Bridge, which crosses the Hooghly, is iconic.",
          explanation: {
            en: "1) NEVER use 'that' inside a Non-Defining clause after a comma—use 'who' for people and 'which' for things. 2) Always include BOTH the opening AND closing comma around a mid-sentence Non-Defining clause.",
            bn: "১) কমার পরে Non-Defining Clause-এ কখনো 'that' বসে না—মানুষে 'who' ও বস্তুতে 'which' বসে। ২) বাক্যের মাঝখানে বসলে দুই দিকেই কমা বসাতে হয়।",
          },
        },
      ],
    },
    {
      id: "subject-vs-object-and-omission",
      heading: {
        en: "3. Subject vs. Object Relative Pronouns & The Zero-Relative (Omission) Rule",
        bn: "৩. Subject বনাম Object Relative Pronoun এবং কখন Pronoun বাদ দেওয়া যায়",
      },
      body: {
        en: "One of the quickest ways to sound fluent—and avoid grammar errors—is knowing when a relative pronoun can be dropped completely (creating a crisp Contact Clause like 'the song I heard'). Run one 1-second test: look at the word IMMEDIATELY after 'who / which / that'!",
        bn: "কখন 'who / which / that' বাদ দিলে বাক্য আরও স্বাভাবিক শোনায় এবং কখন তা বাদ দেওয়া নিষিদ্ধ—তা মাত্র ১ সেকেন্ডেই বোঝা যায়: Relative Pronoun-এর ঠিক পরের শব্দটি দেখুন!",
      },
      formula: "Next word = VERB → SUBJECT Relative (MUST KEEP!)   ||   Next word = NEW SUBJECT (I/you/she/Kabir) in a DEFINING clause → OBJECT Relative (CAN OMIT!)",
      table: {
        caption: {
          en: "When to Keep vs. When to Omit Relative Pronouns",
          bn: "Relative Pronoun রাখা বাধ্যতামূলক বনাম বাদ দেওয়ার নিয়ম",
        },
        headers: [
          { en: "Situation", bn: "পরিস্থিতি" },
          { en: "Can Omit?", bn: "বাদ দেওয়া যাবে?" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Defining OBJECT Relative (New Subject follows)", bn: "১. Defining Object Relative (পরে নতুন Subject)" },
            "YES (Very natural!)",
            "The keyboard (that/which) Suman bought is silent. · The mentor (who/whom/that) we met gave great advice.",
          ],
          [
            { en: "2. Defining SUBJECT Relative (Verb follows directly)", bn: "২. Defining Subject Relative (পরে সরাসরি Verb)" },
            "NO — MUST KEEP!",
            "The bus that stops at Debra leaves at 7. (NEVER *The bus stops at Debra leaves at 7!)",
          ],
          [
            { en: "3. ANY Non-Defining Clause (After a comma)", bn: "৩. যেকোনো Non-Defining Clause (কমার পরে)" },
            "NO — MUST KEEP!",
            "This mug, which Riya gifted me, is handmade. (NEVER *This mug, Riya gifted me, ...)",
          ],
          [
            { en: "4. Immediately After a Preposition OR 'Whose'", bn: "৪. Preposition-এর ঠিক পরে এবং 'Whose'" },
            "NO — MUST KEEP!",
            "The friend with whom I traveled (cannot drop 'whom' — though if preposition moves to end: 'the friend I traveled with' works!). · NEVER drop 'whose'!",
          ],
          [
            { en: "5. Relative Adverbs 'When' & 'Why' (Defining)", bn: "৫. Defining 'When' এবং 'Why'" },
            "YES (Often omitted or replaced by 'that'!)",
            "The day (when/that) we launched was unforgettable. · That's the reason (why/that) I called. (Careful with 'where': only drop 'where' if you add a preposition at the end, e.g., 'the town I grew up in'!)",
          ],
        ],
      },
    },
    {
      id: "prepositions-and-quantifier-relatives",
      heading: {
        en: "4. Prepositions in Relative Clauses & Quantifiers ('All of Whom', 'Most of Which')",
        bn: "৪. Relative Clause-এ Preposition-এর অবস্থান এবং 'All of Whom / Most of Which'",
      },
      body: {
        en: "When the verb inside a relative clause takes a preposition ('talk about', 'rely on', 'wait for'), you can place the preposition in TWO positions depending on formality. At the B2–C1 level, you also unlock one of the cleanest academic structures in English: Non-Defining Quantifier Relative Clauses ('ten essays, three of which...').",
        bn: "Relative Clause-এর ভেতরে Preposition থাকলে কথ্য ও আনুষ্ঠানিক ইংরেজিতে তার অবস্থান বদলায়। আর C1 একাডেমিক ইংরেজিতে 'most of whom', 'several of which'-এর মতো কাঠামো দিয়ে দুটি বাক্যকে অত্যন্ত মার্জিতভাবে একত্র করা যায়।",
      },
      formula: "Informal/Standard: ... (that/who/which) + S + V + Prep   ||   Formal: ... Prep + WHOM / WHICH + S + V (NEVER Prep + *that / *who!)",
      table: {
        caption: {
          en: "Preposition Placement + Formal Quantifier & Noun-of-Which Patterns",
          bn: "Preposition-এর অবস্থান এবং Quantifier + whom/which কাঠামো",
        },
        headers: [
          { en: "Pattern", bn: "কাঠামো" },
          { en: "Rule & Register", bn: "নিয়ম ও শৈলী" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. End-Placed Preposition (Everyday)", bn: "১. শেষে Preposition (স্বাভাবিক শৈলী)" },
            "Works with who / which / that / Ø (zero relative)",
            "The colleague (who/that) I rely on is Ananya. · The framework (which/that) we talked about is fast.",
          ],
          [
            { en: "2. Fronted Preposition (Formal Academic)", bn: "২. শুরুতে Preposition (আনুষ্ঠানিক শৈলী)" },
            "MUST use ONLY 'whom' (people) or 'which' (things) — NEVER '*on that' or '*with who'!",
            "The colleague on whom I rely is Ananya. · The framework about which we talked is fast. · The date by which you must apply is May 10.",
          ],
          [
            { en: "3. Quantifier + 'of whom / of which / of whose'", bn: "৩. Quantifier + 'of whom / of which'" },
            "all, most, many, some, several, half, both, neither, none, two, the majority + of whom/which (Non-Defining — ALWAYS after a comma!)",
            "Thirty candidates applied, most of whom had strong portfolios. · We built twelve modules, none of which failed testing. · He interviewed two authors, both of whose books won awards.",
          ],
          [
            { en: "4. Phrasal Verb Exception (NEVER Front the Particle!)", bn: "৪. Phrasal Verb ব্যতিক্রম (Particle সামনে আনা নিষিদ্ধ!)" },
            "Keep inseparable phrasal verb particles ('look after', 'put up with', 'bring up') glued to the verb!",
            "The children whom she looked after are grown now. (NEVER *The children after whom she looked!)",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "The mentor to who I owe my career retired, and the club has 40 members, most of them live in Sijgeria.",
          correct: "The mentor to whom I owe my career retired, and the club has 40 members, most of whom live in Sijgeria. (OR: ...40 members; most of them live in Sijgeria.)",
          explanation: {
            en: "1) Immediately after a preposition ('to'), ALWAYS use 'whom' (never 'who' or 'that'). 2) Joining two full clauses with a comma + 'most of them' creates a Comma Splice—use relative 'most of whom' (or a semicolon before 'most of them')!",
            bn: "১) Preposition ('to')-এর ঠিক পরে সবসময় 'whom' বসে ('who' নয়)। ২) দুটি পূর্ণ ক্লজের মাঝে কমা দিয়ে '*most of them' লেখা Comma Splice ভুল—সঠিক হবে ', most of whom' (অথবা সেমিকোলন দিয়ে '; most of them')।",
          },
        },
      ],
    },
    {
      id: "sentential-which-where-vs-which-and-that-rules",
      heading: {
        en: "5. Sentential ', Which', The 'Where' vs. 'Which' Trap & When 'That' Is Preferred",
        bn: "৫. সম্পূর্ণ বাক্যের জন্য ', Which', 'Where' বনাম 'Which' ফাঁদ এবং কোথায় 'That' আবশ্যিক",
      },
      body: {
        en: "Three razor-sharp B2–C1 rules catch even experienced English users off guard: (1) referring back to an ENTIRE clause with ', which', (2) avoiding the classic '*the city where I visited' trap, and (3) knowing the five contexts where 'that' strongly beats 'which/who'.",
        bn: "তিনটি অত্যন্ত সূক্ষ্ম B2–C1 নিয়ম প্রায়ই অভিজ্ঞ শিক্ষার্থীদেরও বিভ্রান্ত করে: (১) পুরো বাক্যকে নির্দেশ করতে ', which', (২) '*the city where I visited'-এর মতো 'where' বনাম 'which' ফাঁদ, এবং (৩) যে ৫টি ক্ষেত্রে 'that' বসানোই সর্বোত্তম।",
      },
      table: {
        caption: {
          en: "Sentential ', Which', Where vs. Which, and Mandatory-'That' Contexts",
          bn: "Sentential ', Which', Where বনাম Which এবং 'That' প্রাধান্যের ক্ষেত্রসমূহ",
        },
        headers: [
          { en: "Rule", bn: "নিয়ম" },
          { en: "Exact Mechanism", bn: "সঠিক যুক্তি" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Sentential Relative Clause (', which')", bn: "১. সম্পূর্ণ বাক্য-নির্দেশক ', which'" },
            "Refers to the ENTIRE preceding clause — ALWAYS needs a comma, ALWAYS uses 'which' (NEVER 'what' or 'that'!), and ALWAYS takes a SINGULAR verb!",
            "He arrived two hours late, which frustrated the entire team. · The backup succeeded automatically, which means zero data loss.",
          ],
          [
            { en: "2. The 'WHERE' vs. 'WHICH' Trap (#1 Error!)", bn: "২. 'WHERE' বনাম 'WHICH' ফাঁদ (সবচেয়ে বড় ভুল!)" },
            "Use 'WHERE' ONLY if the place needs a preposition inside the clause ('live IN it', 'born IN it'). If the verb takes the place directly as SUBJECT or OBJECT ('visit it', 'is famous', 'built it'), you MUST use 'WHICH / THAT'!",
            "WHERE: 'The town where [= in which] I was born is peaceful.'  VS.  WHICH: 'The town which/that I visited last winter is peaceful.' (NEVER *where I visited!) · 'The town which lies near the river...' (Subject!)",
          ],
          [
            { en: "3. Where 'THAT' Strongly Beats 'Which / Who'", bn: "৩. যে ৫টি ক্ষেত্রে 'THAT' সর্বোত্তম" },
            "1) Superlatives ('the best', 'the tallest')  2) 'all, everything, nothing, anything, much, little, none'  3) 'the only, the same, the very, the first/last'  4) Mixed Person + Thing/Animal antecedent  5) After 'Who' to avoid repetition ('Who that knows him...')",
            "This is the cleanest UI that I have ever seen. · All that glitters is not gold. · Everything that matters is saved. · The cyclist and his dog that crossed the bridge vanished into the mist.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Darjeeling is a hill station where I want to visit, and he forgot the password, what delayed our demo.",
          correct: "Darjeeling is a hill station that (or: which) I want to visit, and he forgot the password, which delayed our demo.",
          explanation: {
            en: "1) We say 'visit Darjeeling' (direct object, NO 'in'!), so use 'which / that'—never 'where'. 2) Referring to an entire previous clause ALWAYS uses ', which' (never ', what' or ', that').",
            bn: "১) 'visit' সরাসরি Object নেয় ('visit Darjeeling', '*visit in' নয়!), তাই 'where' নয়, 'that / which' বসবে। ২) পুরো পূর্ববর্তী বাক্যকে নির্দেশ করতে সবসময় ', which' বসে (', what' নয়)।",
          },
        },
      ],
    },
    {
      id: "reduced-relative-clauses",
      heading: {
        en: "6. Reduced Relative Clauses: Cutting Clutter With V-ing, V3, Infinitives & Adjectives",
        bn: "৬. সংক্ষিপ্ত Relative Clause (Reduced Relative): V-ing, V3, to-V1 ও Adjective দিয়ে প্রাঞ্জল বাক্য",
      },
      body: {
        en: "You can make Defining (and some Non-Defining) Subject Relative Clauses noticeably tighter and more polished by deleting the relative pronoun + 'be' (or converting an active verb to V-ing). Follow four clean reduction patterns—and watch the two situations where reduction is FORBIDDEN!",
        bn: "Subject Relative Clause থেকে Relative Pronoun ও 'be' Verb বাদ দিয়ে (অথবা সক্রিয় Verb-কে V-ing করে) বাক্যকে অনেক মেদহীন ও C1 মানের করা যায়। নিচের ৪টি বৈধ পদ্ধতি ও ২টি নিষিদ্ধ ক্ষেত্র জেনে নিন।",
      },
      table: {
        caption: {
          en: "All 4 Ways to Reduce a Relative Clause (+ When NOT to Reduce)",
          bn: "Relative Clause সংক্ষিপ্ত করার ৪টি পদ্ধতি এবং কখন সংক্ষিপ্ত করা যাবে না",
        },
        headers: [
          { en: "Reduction Pattern", bn: "সংক্ষিপ্ত করার ধরন" },
          { en: "Full Relative Clause", bn: "পূর্ণ Relative Clause" },
          { en: "Crisp Reduced Form", bn: "সংক্ষিপ্ত রূপ" },
        ],
        rows: [
          [
            { en: "1. Active Verb → Present Participle (V-ing)", bn: "১. Active Verb → V-ing" },
            "Students who live near Debra walk to school. · The boy who is carrying a violin is Aarav.",
            "Students living near Debra walk to school. · The boy carrying a violin is Aarav.",
          ],
          [
            { en: "2. Passive Verb → Past Participle (V3)", bn: "২. Passive Verb → V3" },
            "The poems that were translated into English reached global readers. · Lessons which are marked green are complete.",
            "The poems translated into English reached global readers. · Lessons marked green are complete.",
          ],
          [
            { en: "3. 'The first / second / last / only / superlative' → Infinitive (to + V1 / to be + V3)", bn: "৩. first / last / only / Superlative → to + V1" },
            "Riya was the first student who solved the riddle. · The next task that must be checked is auth.",
            "Riya was the first student to solve the riddle. · The next task to be checked is auth.",
          ],
          [
            { en: "4. Relative + 'be' + Prep. Phrase / Adj / Appositive → Drop Relative + 'be'", bn: "৪. Relative + 'be' বাদ দিয়ে Phrase রাখা" },
            "The parcel that is on the counter is yours. · Anyone who is interested in poetry can join.",
            "The parcel on the counter is yours. · Anyone interested in poetry can join.",
          ],
          [
            { en: "WHEN NOT TO REDUCE!", bn: "কখন সংক্ষিপ্ত করা যাবে না!" },
            "1) Single COMPLETED active past event: 'The technician who fixed the router left.'  2) Active Modal verbs: 'The student who should present is absent.'",
            "NEVER reduce #1 to *The technician fixing the router left (changes meaning to ongoing 'was fixing'!) and NEVER reduce active modals directly to V-ing!",
          ],
        ],
      },
    },
    {
      id: "top-eight-relative-clause-traps",
      heading: {
        en: "7. Top 8 Relative Clause Exam Traps Audit",
        bn: "৭. Relative Clause-এর ৮টি সবচেয়ে বড় পরীক্ষার ফাঁদ ও সমাধান",
      },
      body: {
        en: "Audit these eight ultra-common relative clause traps right before attempting the practice drill—spotting resumptive pronouns, misplaced clauses, and agreement errors will instantly sharpen your editing eye.",
        bn: "অনুশীলনী শুরুর আগে নিচের ৮টি ক্লাসিক ভুল ও তাদের নির্ভুল রূপ এক নজরে ঝালিয়ে নিন:",
      },
      table: {
        caption: {
          en: "8 High-Frequency Relative Clause Mistakes Repaired",
          bn: "Relative Clause-এর ৮টি প্রধান ভুল ও সঠিক রূপ",
        },
        headers: [
          { en: "Trap", bn: "ফাঁদ" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          ["1. Resumptive (Repeated) Pronoun (#1 ESL Error!)", "*The notebook that I lent it to Kabir is blue.", "The notebook that I lent to Kabir is blue. ('that' IS already the object — delete 'it'!)"],
          ["2. Comma + 'That'", "*Howrah Station, that is very busy, has 23 platforms.", "Howrah Station, which is very busy, has 23 platforms."],
          ["3. 'Where' With Direct Object Verb", "*The museum where we visited yesterday was closed.", "The museum that/which we visited yesterday was closed."],
          ["4. 'What' After a Noun Antecedent", "*Everything what he explained made sense.", "Everything that he explained made sense. (Or: What he explained made sense.)"],
          ["5. Preposition + 'Who' or 'That'", "*The author about who we read / *the town in that I live", "The author about whom we read / the town in which I live"],
          ["6. Subject–Verb Agreement With Antecedent", "*She is one of the coders who writes clean tests.", "She is one of the coders who write clean tests. (Contrast: 'the ONLY one ... who writes'!)"],
          ["7. Comma Splice Instead of 'of whom / of which'", "*He wrote four scripts, two of them crashed.", "He wrote four scripts, two of which crashed. (Or: ...four scripts; two of them crashed.)"],
          ["8. Misplaced Relative Clause (Far From Antecedent!)", "*A mug sat on the desk that my aunt painted. (Did she paint the desk?!)", "A mug that my aunt painted sat on the desk. (Keep the clause right next to 'mug'!)"],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l38-q1",
      prompt: {
        en: "Beat the Resumptive Pronoun & 'What' traps! Choose the ONLY grammatically spotless sentence:",
        bn: "অতিরিক্ত Pronoun ও 'What'-এর ফাঁদ এড়িয়ে নিচের কোন বাক্যটি একমাত্র সম্পূর্ণ সঠিক?",
      },
      options: [
        "The Bengali detective novel that I borrowed it yesterday is gripping.",
        "Everything what Kabir promised in the meeting was delivered on time.",
        "The Bengali detective novel that I borrowed yesterday is gripping, and everything that Kabir promised was delivered.",
        "Here is the exact tool what we used to parse the PDF files.",
      ],
      correctIndex: 2,
      explanation: {
        en: "Do NOT repeat 'it' after 'borrowed' (since 'that' already functions as the object!), and use 'that' (never 'what') after an antecedent like 'everything' or 'tool'.",
        bn: "'that' নিজেই Object হওয়ায় শেষে অতিরিক্ত 'it' বসবে না, এবং 'everything' বা কোনো Noun-এর পরে 'what' নয়, 'that' বসে।",
      },
    },
    {
      id: "l38-q2",
      prompt: {
        en: "Apply Defining vs. Non-Defining rules accurately: 'Shantiniketan, ___ Tagore established in 1901, draws scholars from abroad, whereas the small café ___ stands near the station opens at 6 a.m.'",
        bn: "Defining ও Non-Defining-এর নিয়ম মেনে সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "that / that",
        "which / that",
        "where / what",
        "what / which",
      ],
      correctIndex: 1,
      explanation: {
        en: "1) Non-Defining clause after a comma + direct-object verb 'established' ('established Shantiniketan') → 'which' (never 'that' or 'where'!). 2) Defining clause for a thing → 'that' (or 'which').",
        bn: "১) কমার পরে Non-Defining Clause এবং 'established'-এর Direct Object হওয়ায় 'which' বসবে ('that' বা 'where' নয়)। ২) Defining Clause-এ 'that' সম্পূর্ণ সঠিক।",
      },
    },
    {
      id: "l38-q3",
      prompt: {
        en: "What is the EXACT difference in meaning between (A) 'My uncle who lives in Kharagpur owns a bookshop' and (B) 'My uncle, who lives in Kharagpur, owns a bookshop'?",
        bn: "(A) 'My uncle who lives in Kharagpur owns a bookshop' এবং (B) 'My uncle, who lives in Kharagpur, owns a bookshop' — দুটির মধ্যে সূক্ষ্ম অর্থগত পার্থক্য কী?",
      },
      options: [
        "(A) implies the speaker has only ONE uncle; (B) implies multiple uncles",
        "(A) implies the speaker has MORE than one uncle (identifying which one); (B) implies only ONE uncle (adding extra info)",
        "Both sentences imply the speaker has multiple uncles",
        "(B) is grammatically incorrect because commas cannot surround 'who'",
      ],
      correctIndex: 1,
      explanation: {
        en: "No commas (Defining) narrows down ONE uncle out of several; Commas (Non-Defining) treat 'My uncle' as already uniquely identified (only one uncle).",
        bn: "কমা ছাড়া (Defining) = একাধিক মামা/কাকার মধ্যে যিনি খড়গপুরে থাকেন; কমাসহ (Non-Defining) = একজনই মামা/কাকা আছেন এবং অতিরিক্ত তথ্য হিসেবে তাঁর ঠিকানা বলা হচ্ছে।",
      },
    },
    {
      id: "l38-q4",
      prompt: {
        en: "Master the Zero-Relative (Omission) Rule: In which sentence can the bracketed relative pronoun be SAFELY OMITTED?",
        bn: "নিচের কোন বাক্যটিতে ব্র্যাকেটের Relative Pronoun-টি ব্যাকরণগতভাবে সঠিকভাবে বাদ (Omit) দেওয়া যাবে?",
      },
      options: [
        "The train [which] stops at Debra is running five minutes late.",
        "Bibhutibhushan's Aranyak, [which] I read last monsoon, stayed with me.",
        "The documentary [that] Ananya recommended last night won two awards.",
        "The colleague with [whom] we designed the API moved to Delhi.",
      ],
      correctIndex: 2,
      explanation: {
        en: "In 'The documentary (that) Ananya recommended...', it is a DEFINING OBJECT relative (followed by new subject 'Ananya'), so 'that' can be dropped freely. The others are a Subject relative, a Non-Defining clause, and a pronoun right after a preposition—none can be dropped!",
        bn: "Defining Object Relative ('Ananya recommended'-এ নতুন Subject আছে) হওয়ায় এখানে 'that' বাদ দেওয়া যায়। বাকি তিনটিতে Subject Relative, Non-Defining এবং Preposition-এর ঠিক পরের Pronoun বাদ দেওয়া নিষিদ্ধ।",
      },
    },
    {
      id: "l38-q5",
      prompt: {
        en: "Beat the 'Where' vs. 'Which' Trap! Fill in BOTH blanks accurately: 'Sijgeria is the quiet village ___ I grew up, and Digha is the coastal town ___ we visited last December.'",
        bn: "'Where' বনাম 'which'-এর সঠিক জোড়া বেছে নিন: 'Sijgeria is the quiet village ___ I grew up, and Digha is the coastal town ___ we visited last December.'",
      },
      options: [
        "which / where",
        "where / which",
        "where / where",
        "which / which",
      ],
      correctIndex: 1,
      explanation: {
        en: "'grow up IN the village' (needs preposition 'in') → 'where'; 'visit the town' (direct object, no preposition) → 'which / that'.",
        bn: "'grow up IN the village' হওয়ায় 'where', আর 'visit the town' সরাসরি Object হওয়ায় 'which' বসবে।",
      },
    },
    {
      id: "l38-q6",
      prompt: {
        en: "Master Formal Fronted Prepositions & Quantifier Relatives: 'The senior architect ___ we collaborated designed six schools, four ___ won national green awards.'",
        bn: "আনুষ্ঠানিক Preposition ও Quantifier Relative-এর সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "with who / of them",
        "with whom / of which",
        "with that / of which",
        "with whom / of whom",
      ],
      correctIndex: 1,
      explanation: {
        en: "After preposition 'with' for a person → 'with whom' (never 'who/that'). Referring to 'six schools' (things) after a comma → 'four of which' (never 'of them', which creates a comma splice!).",
        bn: "ব্যক্তির জন্য 'with whom' এবং ছয়টি স্কুলের (বস্তু) মধ্যে চারটির জন্য ', four of which' সম্পূর্ণ সঠিক।",
      },
    },
    {
      id: "l38-q7",
      prompt: {
        en: "Choose the sentence that uses a Sentential Relative Clause (referring to the ENTIRE preceding clause) accurately:",
        bn: "সম্পূর্ণ পূর্ববর্তী বাক্যকে নির্দেশ করে এমন Sentential Relative Clause-এর একমাত্র সঠিক প্রয়োগ কোনটি?",
      },
      options: [
        "All seven recovery tests passed on the first run, that relieved the whole team.",
        "All seven recovery tests passed on the first run, what relieved the whole team.",
        "All seven recovery tests passed on the first run, which relieved the whole team.",
        "All seven recovery tests passed on the first run, which relieve the whole team.",
      ],
      correctIndex: 2,
      explanation: {
        en: "A Sentential Relative Clause MUST use a comma + 'which' (never 'that' or 'what') + a singular/past verb ('which relieved').",
        bn: "সম্পূর্ণ বাক্যকে নির্দেশ করতে সবসময় কমা + 'which' ('that' বা 'what' নয়) এবং একবচন ক্রিয়া বসে।",
      },
    },
    {
      id: "l38-q8",
      prompt: {
        en: "Choose the right pronoun for possession with BOTH a person AND a non-living thing: 'We interviewed a weaver ___ craft spans four generations, inside a workshop ___ mud walls stay cool all summer.'",
        bn: "মানুষ এবং জড়বস্তু—উভয়ের মালিকানায় সঠিক Relative Pronoun জোড়া বেছে নিন:",
      },
      options: [
        "who's / which",
        "whose / whose",
        "whose / that's",
        "whom / of which",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Whose' works cleanly for possession of BOTH people ('a weaver whose craft...') AND non-living things ('a workshop whose mud walls...').",
        bn: "'Whose' মানুষ ('weaver whose craft') এবং জড়বস্তু ('workshop whose mud walls')—উভয়ের মালিকানাতেই নির্ভুলভাবে বসে।",
      },
    },
    {
      id: "l38-q9",
      prompt: {
        en: "Apply Reduced Relative Clause rules accurately: 'Riya was the only finalist ___ the bonus proof, and the scripts ___ in TypeScript ran without errors.'",
        bn: "সংক্ষিপ্ত Relative Clause (Reduced Relative)-এর সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "solving / writing",
        "to solve / written",
        "to solving / written",
        "solved / writing",
      ],
      correctIndex: 1,
      explanation: {
        en: "After 'the first / second / last / only', reduce with an Infinitive ('the only finalist to solve'). Passive 'which were written' reduces to Past Participle 'written'.",
        bn: "'the only finalist'-এর পরে Infinitive ('to solve') এবং Passive 'which were written' সংক্ষিপ্ত হয়ে 'written' বসবে।",
      },
    },
    {
      id: "l38-q10",
      prompt: {
        en: "Why should you NOT reduce 'The engineer who repaired the server left at 8 p.m.' to '*The engineer repairing the server left at 8 p.m.'?",
        bn: "'The engineer who repaired the server left at 8 p.m.' — এটিকে '*The engineer repairing the server left at 8 p.m.' করা ভুল কেন?",
      },
      options: [
        "Because 'engineer' is a person and cannot take a participle",
        "Because reducing a single completed active past event to V-ing falsely suggests he was still repairing it WHILE leaving",
        "Because 'repaired' is a passive verb",
        "Because Defining clauses can never be reduced",
      ],
      correctIndex: 1,
      explanation: {
        en: "Present Participle reduction ('repairing') signals simultaneous/ongoing or habitual action, so using it for a single finished past event ('who repaired') distorts the timeline!",
        bn: "V-ing ('repairing') চলমান বা সমকালীন কাজ বোঝায়—তাই অতীতে শেষ হয়ে যাওয়া একটি একক সক্রিয় কাজকে সরাসরি V-ing করলে সময়ক্রম বদলে যায়!",
      },
    },
    {
      id: "l38-q11",
      prompt: {
        en: "Watch the Phrasal Verb Fronting Trap & Subject–Verb Agreement! Choose the ONLY spotless sentence:",
        bn: "Phrasal Verb ও Subject–Verb Agreement মেনে নিচের কোন বাক্যটি একমাত্র নির্ভুল?",
      },
      options: [
        "The mentor up to whom every intern looks is retiring this spring.",
        "Kabir is one of the contributors who always checks documentation carefully.",
        "The elderly neighbor whom Riya looks after baked fresh coconut sweets, and Kabir is the only one of the contributors who writes Bengali poetry.",
        "The terrace from where we watched the eclipse from was breezy.",
      ],
      correctIndex: 2,
      explanation: {
        en: "Keep phrasal verb particles ('looks after') attached to the verb, and match 'the only one ... who' with singular verb 'writes'. Notice also: never double the preposition ('*from where ... from')!",
        bn: "'looks after'-এর Particle Verb-এর সাথেই রয়েছে এবং 'the only one ... who'-এর সাথে একবচন 'writes' বসেছে—দুটোই সম্পূর্ণ নিখুঁত।",
      },
    },
    {
      id: "l38-q12",
      prompt: {
        en: "Fix the Misplaced Relative Clause! Which sentence states clearly that the POTTER'S GRANDFATHER made the clay teapot (not the wooden shelf)?",
        bn: "Misplaced Relative Clause সংশোধন করে নিচের কোন বাক্যটি স্পষ্টভাবে বোঝায় যে 'মাটির কেটলিটি' কুমোরের ঠাকুরদা বানিয়েছিলেন (তাকটি নয়)?",
      },
      options: [
        "A clay teapot sat on the wooden shelf that the potter's grandfather had shaped by hand.",
        "On the wooden shelf sat a clay teapot that the potter's grandfather had shaped by hand.",
        "A clay teapot on the wooden shelf sat that the potter's grandfather had shaped by hand.",
        "The wooden shelf held a clay teapot, that the potter's grandfather had shaped by hand.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Place the relative clause immediately after its true antecedent ('a clay teapot that the potter's grandfather had shaped by hand')—with NO comma before 'that'!",
        bn: "Relative Clause-টি তার প্রকৃত Antecedent ('a clay teapot')-এর ঠিক পাশেই বসেছে এবং 'that'-এর আগে কোনো কমা নেই।",
      },
    },
  ],
};
