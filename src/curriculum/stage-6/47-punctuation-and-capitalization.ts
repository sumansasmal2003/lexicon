import { LessonContent } from "../types";

export const lesson47: LessonContent = {
  number: "47",
  slug: "punctuation-and-capitalization",
  stage: "stage-6",
  cefr: "B1–C1",
  readTime: "28 min read",
  title: {
    en: "Punctuation & Capitalization Mastery",
    bn: "বিরামচিহ্ন (Punctuation) ও বড় হাতের অক্ষরের (Capitalization) সম্পূর্ণ নিয়ম",
  },
  subtitle: {
    en: "Master every mark that controls clarity and rhythm in English—all 8 comma laws (including Oxford comma & coordinate adjectives), semicolons, colons, hyphens vs. en/em dashes, apostrophes, quotation marks (UK vs. US), and all 10 capitalization rules.",
    bn: "ইংরেজি লেখায় অর্থ ও ছন্দ নিয়ন্ত্রণের প্রতিটি বিরামচিহ্ন নিখুঁতভাবে শিখুন—কমার ৮টি মূল নিয়ম (Oxford Comma ও Coordinate Adjective-সহ), সেমিকোলন, কোলন, হাইফেন বনাম ড্যাশ, অ্যাপোস্ট্রফি, উদ্ধৃতি চিহ্ন এবং Capitalization-এর ১০টি নিয়ম।",
  },
  sections: [
    {
      id: "end-marks-and-abbreviations",
      heading: {
        en: "1. End Punctuation (Period, Question Mark & Exclamation Mark) + Abbreviations",
        bn: "১. বাক্য-সমাপ্তির বিরামচিহ্ন (দাঁড়ি, প্রশ্নবোধক ও বিস্ময়চিহ্ন) এবং সংক্ষিপ্ত রূপ",
      },
      body: {
        en: "Punctuation is not decoration—it is the traffic signal system of written English. Changing one mark can flip the entire meaning of a sentence ('Let's eat, Grandma!' vs. 'Let's eat Grandma!'). Start with the three End Marks and how periods behave with abbreviations.",
        bn: "বিরামচিহ্ন কেবল সাজসজ্জা নয়—এটি লিখিত ইংরেজির অর্থ-নিয়ন্ত্রক। একটি মাত্র চিহ্নের ভুলে পুরো বাক্যের অর্থ উল্টে যেতে পারে। প্রথমে বাক্য-সমাপ্তির তিনটি চিহ্ন ও সংক্ষিপ্ত রূপের নিয়ম দেখুন:",
      },
      table: {
        caption: {
          en: "The 3 End Marks & Exact Rules",
          bn: "৩টি সমাপ্তি বিরামচিহ্ন ও তাদের সঠিক ব্যবহার",
        },
        headers: [
          { en: "Mark", bn: "চিহ্ন" },
          { en: "Core Uses", bn: "প্রধান ব্যবহার" },
          { en: "Worked Examples & Watchouts", bn: "উদাহরণ ও সতর্কতা" },
        ],
        rows: [
          [
            "Period / Full Stop (.)",
            { en: "Declarative statements, mild imperatives, INDIRECT questions, and abbreviations (a.m., e.g., etc.)", bn: "বিবৃতিমূলক বাক্য, সাধারণ আদেশ, পরোক্ষ প্রশ্ন এবং সংক্ষিপ্ত রূপ" },
            "I wonder when the train arrives. (Indirect question → period, NOT '?'!) · If a sentence ends with 'etc.' or 'a.m.', NEVER double the period: 'The express leaves at 6 a.m.' (NOT *6 a.m..)",
          ],
          [
            "Question Mark (?)",
            { en: "Direct questions, tag questions, and polite requests phrased as direct questions", bn: "সরাসরি প্রশ্ন এবং Question Tag" },
            "Where did you keep the notes? · You tested the build, didn't you? · Avoid '?' after indirect questions ('Ask him where he lives.').",
          ],
          [
            "Exclamation Mark (!)",
            { en: "Sudden strong emotion, urgent commands, and true exclamations ('What a... / How...')", bn: "তীব্র আবেগ, জরুরি সতর্কতা এবং বিস্ময়সূচক বাক্য" },
            "Watch out! · What a serene sunrise! · Academic Rule: Avoid exclamation marks in formal essays, reports, and technical docs—let strong verbs carry emphasis.",
          ],
        ],
      },
    },
    {
      id: "eight-golden-laws-of-the-comma",
      heading: {
        en: "2. The 8 Golden Laws of the Comma (And the 3 Places Commas Are FORBIDDEN!)",
        bn: "২. কমা (,)-এর ৮টি সোনালি নিয়ম এবং যে ৩টি স্থানে কমা বসানো সম্পূর্ণ নিষিদ্ধ!",
      },
      body: {
        en: "The comma causes more mistakes than all other punctuation marks combined because learners often drop commas 'wherever they pause to breathe.' Instead of guessing by breath, follow these 8 exact grammatical laws—and memorize the 3 forbidden zones.",
        bn: "শ্বাস নেওয়ার জায়গায় অনুমান করে কমা বসানোই সবচেয়ে বড় ভুল। ব্যাকরণের নিচের ৮টি সুনির্দিষ্ট নিয়ম ও ৩টি নিষিদ্ধ স্থান মনে রাখলে কমা ব্যবহারে আর কখনো বিভ্রান্তি হবে না।",
      },
      table: {
        caption: {
          en: "All 8 Mandatory Comma Rules + 3 Forbidden Comma Traps",
          bn: "কমার ৮টি আবশ্যিক নিয়ম এবং ৩টি নিষিদ্ধ ক্ষেত্র",
        },
        headers: [
          { en: "Rule", bn: "নিয়ম" },
          { en: "Exact Mechanism", bn: "সঠিক যুক্তি" },
          { en: "Worked Example", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Series & Oxford (Serial) Comma", bn: "১. তালিকা ও Oxford Comma" },
            "Separate 3+ items; the Oxford comma before 'and' prevents misreading!",
            "We invited my mentors, Riya, and Kabir. (Without the Oxford comma, 'my mentors, Riya and Kabir' sounds as if Riya and Kabir ARE the mentors!)",
          ],
          [
            { en: "2. Compound Sentence (IC , + FANBOYS + IC)", bn: "২. Compound বাক্য (, FANBOYS)" },
            "Put a comma before for/and/nor/but/or/yet/so ONLY when joining two full clauses.",
            "The fog lifted, so the ferry sailed. (NO comma for 1 subject + 2 verbs: 'She opened the tab and fixed the bug.')",
          ],
          [
            { en: "3. Introductory Elements", bn: "৩. বাক্যের শুরুর Adverb Clause / Phrase / Transition" },
            "Place a comma after fronted adverb clauses, participial phrases, and transitions.",
            "Although it rained, we walked. · Exhausted by the shift, he slept. · However, all tests passed.",
          ],
          [
            { en: "4. Non-Essential (Non-Defining) Interrupters", bn: "৪. অতিরিক্ত তথ্য (দুই দিকেই কমা!)" },
            "Enclose non-defining relative clauses, appositives, and parentheticals in a PAIR of commas.",
            "Kolkata, the capital of West Bengal, hosts a famous book fair. · The result, in fact, surprised everyone.",
          ],
          [
            { en: "5. Direct Address (Vocatives) & Tags", bn: "৫. সম্বোধন ও Question Tag" },
            "Separate names spoken to directly, 'yes/no/well', and question tags.",
            "Kabir, please check this line. · Yes, I agree. · It's crisp today, isn't it?",
          ],
          [
            { en: "6. Coordinate vs. Cumulative Adjectives", bn: "৬. Coordinate বনাম Cumulative Adjective" },
            "Coordinate (swappable + take 'and') → COMMA! · Cumulative (fixed order, different OSASCOMP categories) → NO COMMA!",
            "Coordinate: 'a warm, generous host' ('generous and warm' works!).  |  Cumulative: 'three antique wooden chairs' (NO commas!)",
          ],
          [
            { en: "7. Dates, Places & Numbers", bn: "৭. তারিখ, ঠিকানা ও বড় সংখ্যা" },
            "Comma after day/year in US dates, between village/district/state, and every 3 digits.",
            "On December 18, 2026, we started Stage 6. (UK: 'On 18 December 2026 we...' needs no commas!) · Debra, Paschim Medinipur, West Bengal.",
          ],
          [
            { en: "8. Contrast & Direct Quotations", bn: "৮. সরাসরি বৈপরীত্য ও উদ্ধৃতি" },
            "Before 'not / whereas / though' contrasts and to introduce dialogue.",
            "We need steady habits, not last-minute cramming. · Riya said, \"Let's deploy now.\"",
          ],
          [
            { en: "FORBIDDEN 1–3: Never Split Core Grammar!", bn: "নিষিদ্ধ ১–৩: মূল ব্যাকরণ ভাঙবেন না!" },
            "1) NEVER 1 comma between Subject & Verb!  2) NEVER comma between Verb & Object ('that'-clause)!  3) NEVER join 2 full clauses with a comma alone (Comma Splice)!",
            "*The student who sat in front, won. → Remove comma! · *She said, that she was ready. → Remove comma!",
          ],
        ],
      },
    },
    {
      id: "semicolon-colon-hyphen-and-dashes",
      heading: {
        en: "3. Semicolon (;), Colon (:), Hyphen (-) & En/Em Dashes (– / —)",
        bn: "৩. সেমিকোলন (;), কোলন (:), হাইফেন (-) এবং En/Em ড্যাশ (– / —)",
      },
      body: {
        en: "Mastering these four precision marks instantly elevates prose from B1 to C1–C2. Pay special attention to the Colon Rule (an independent clause MUST precede a colon!) and the visual difference between a short Hyphen (-), medium En-Dash (–), and wide Em-Dash (—).",
        bn: "সেমিকোলন, কোলন, হাইফেন এবং ড্যাশের সঠিক প্রয়োগ লেখাকে সরাসরি C1–C2 মানে পৌঁছে দেয়। নিচের নিয়মগুলো স্পষ্টভাবে জেনে নিন:",
      },
      table: {
        caption: {
          en: "Exact Rules for Semicolon, Colon, Hyphen, En-Dash & Em-Dash",
          bn: "সেমিকোলন, কোলন, হাইফেন ও ড্যাশের নির্ভুল ব্যবহার",
        },
        headers: [
          { en: "Mark", bn: "চিহ্ন" },
          { en: "Exact Rules", bn: "সঠিক নিয়ম" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            "Semicolon (;)",
            "1) Joins 2 closely linked Independent Clauses (NO FANBOYS!).  2) Precedes conjunctive adverbs ('; however,').  3) 'Super-Comma' separating complex list items that already contain commas!",
            "The logs cleared; the stream stabilized. · She revised daily; therefore, she topped the test. · Visits: Debra, West Bengal; Pune, Maharashtra; and Mysuru, Karnataka.",
          ],
          [
            "Colon (:)",
            "1) Introduces a list, explanation, definition, or quote — MUST follow a COMPLETE clause!  2) Ratios, time & subtitles (NEVER put a colon directly after a verb like 'are:' or preposition like 'of:'!).",
            "Bring three essentials: a pen, an ID, and water. (WRONG: *Bring: a pen, an ID, and water!) · 6:30 p.m. · Stage 6: Mastery & Style.",
          ],
          [
            "Hyphen (-)",
            "1) Compound modifiers BEFORE a noun ('well-known poet', 'up-to-date notes' — NOT after 'be': 'The poet is well known'!).  2) Compound numbers 21–99 ('twenty-four').  3) Prefixes 'ex-, self-, all-' or clarity ('re-sign' vs. 'resign').  4) NEVER hyphenate '-ly' adverbs ('a freshly baked cake', NOT *freshly-baked)!",
            "a five-year-old boy (vs. 'The boy is five years old') · a high-speed train · self-reliant · a closely guarded secret (no hyphen after '-ly'!)",
          ],
          [
            "En-Dash (–)",
            "Shows numeric/time RANGES (= 'to / through') and connections/routes ('Kolkata–Delhi express').",
            "Lessons 47–50 · 2024–2026 · 9:00 a.m.–5:00 p.m. · the Howrah–Kharagpur route.",
          ],
          [
            "Em-Dash (—)",
            "Dramatic pause, sharp emphasis, sudden interruption, or vivid parenthetical aside (replaces commas/parentheses with higher energy).",
            "Only one habit guarantees fluency—daily active practice. · Three modules—auth, payments, and alerts—passed on the first run.",
          ],
        ],
      },
    },
    {
      id: "apostrophe-mastery",
      heading: {
        en: "4. The Apostrophe ('): Possession, Contractions & The 'Greengrocer's Apostrophe' Trap",
        bn: "৪. অ্যাপোস্ট্রফি ('): মালিকানা, সংক্ষেপণ এবং বহুবচনে ভুল অ্যাপোস্ট্রফি বর্জন",
      },
      body: {
        en: "The apostrophe has ONLY TWO true jobs in English: (1) showing Contraction/Omission ('don't', 'it's' = 'it is') and (2) showing Possession ('Riya's laptop'). It is ALMOST NEVER used to form ordinary plural nouns (*apple's for sale, *1990's, *CD's = wrong!).",
        bn: "ইংরেজিতে অ্যাপোস্ট্রফির কাজ মাত্র দুটি: (১) বর্ণ বাদ দিয়ে সংক্ষেপণ ('can't', 'it's') এবং (২) মালিকানা বোঝানো ('Riya's book')। সাধারণ বহুবচন বানাতে কখনোই অ্যাপোস্ট্রফি বসে না!",
      },
      table: {
        caption: {
          en: "Every Apostrophe Rule You Need (With All Edge Cases)",
          bn: "অ্যাপোস্ট্রফির সকল নিয়ম ও ব্যতিক্রম",
        },
        headers: [
          { en: "Case", bn: "ক্ষেত্র" },
          { en: "Exact Rule", bn: "সঠিক নিয়ম" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          ["1. Singular Noun", "Add 's (for names ending in -s like 'James / Charles', 'James's' is modern standard; 'James'' also accepted in journalism)", "Kabir's scooter · the child's toy · Keats's poetry (or: Keats' poetry)"],
          ["2. Regular Plural (-s)", "Add ONLY ' after the -s!", "the students' notebooks · both teachers' rooms · two weeks' leave"],
          ["3. Irregular Plural (No -s)", "Add 's!", "children's literature · women's hostel · people's choice"],
          ["4. Joint vs. Separate Ownership", "Shared → 's on 2nd name ONLY  |  Separate → 's on BOTH names!", "Riya and Kabir's startup (1 shared startup)  VS.  Riya's and Kabir's laptops (2 separate laptops!)"],
          ["5. Possessive Pronouns (NO Apostrophe!)", "its, yours, hers, ours, theirs, whose NEVER take an apostrophe!", "The dog wagged its tail. (vs. 'It's [= It is] raining.') · Whose bag is this? (vs. 'Who's [= Who is] there?')"],
          ["6. Plurals of Years, Acronyms & Ordinary Nouns", "Add plain -s (NO apostrophe!) — ONLY use 's for single lowercase letters ('dot your i's and cross your t's')!", "the 1990s · three PDFs · two PhDs · fresh mangoes (NEVER *mango's / *1990's / *PDF's!)"],
        ],
      },
    },
    {
      id: "quotation-marks-brackets-ellipsis",
      heading: {
        en: "5. Quotation Marks (UK vs. US Rules), Parentheses, Brackets & Ellipsis",
        bn: "৫. উদ্ধৃতি চিহ্ন (UK বনাম US নিয়ম), বন্ধনী (Parentheses/Brackets) ও ইলিপসিস (...)",
      },
      body: {
        en: "Quotation marks frame direct speech, short work titles (poems, articles, songs — while books/films use italics!), and words discussed as words. Notice the famous British vs. American split on where periods and commas sit next to closing quotes.",
        bn: "সরাসরি সংলাপ, কবিতা/গানের শিরোনাম এবং উদ্ধৃতিতে Quotation Marks বসে। সমাপ্তি উদ্ধৃতি চিহ্নের ভেতরে নাকি বাইরে দাঁড়ি ও কমা বসবে—তা নিয়ে ব্রিটিশ ও আমেরিকান ইংরেজিতে সুনির্দিষ্ট পার্থক্য রয়েছে।",
      },
      table: {
        caption: {
          en: "Quotation Marks, Parentheses (), Square Brackets [] & Ellipsis (...)",
          bn: "উদ্ধৃতি চিহ্ন, বন্ধনী ও ইলিপসিসের ব্যবহার",
        },
        headers: [
          { en: "Mark", bn: "চিহ্ন" },
          { en: "Rules & UK vs. US Difference", bn: "নিয়ম ও UK বনাম US পার্থক্য" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            "Quotation Marks (\" \" / ' ')",
            "US: Double quotes primary; periods & commas ALWAYS go INSIDE closing quotes.  |  UK (Logical): Single quotes often primary; periods/commas go INSIDE only if part of the original quote!  |  BOTH UK & US: '?' and '!' go inside ONLY if the quote itself is a question/exclamation!",
            "US: She called it \"brilliant,\" then smiled.  |  UK: She called it 'brilliant', then smiled.  |  BOTH: Did she really say, \"I quit\"? (Outer question → '?' outside!)  VS.  She asked, \"Are you ready?\" (Inner question → '?' inside!)",
          ],
          [
            "Quotes Inside Quotes",
            "Alternate double and single quotes cleanly.",
            "\"Kabir whispered, 'Check the logs,' right before leaving,\" said Riya.",
          ],
          [
            "Parentheses ( )",
            "De-emphasize low-priority asides, dates, or acronyms. Period goes OUTSIDE for a partial aside, INSIDE for a full standalone parenthetical sentence.",
            "We upgraded the API (version 3.2) last night. · (Remember to save your backup first.)",
          ],
          [
            "Square Brackets [ ]",
            "Insert YOUR editorial clarification or '[sic]' inside someone else's direct quote.",
            "The memo stated, \"He [the district engineer] approved the bridge design.\"",
          ],
          [
            "Ellipsis (...)",
            "Exactly THREE dots showing omitted words inside a quote OR a trailing-off thought in dialogue.",
            "\"Four score and seven years ago ... a new nation.\" · \"I thought I locked it, unless...\"",
          ],
        ],
      },
    },
    {
      id: "ten-capitalization-rules",
      heading: {
        en: "6. Capitalization Mastery: All 10 Rules (+ Seasons, Directions & Titles Traps!)",
        bn: "৬. বড় হাতের অক্ষর (Capitalization)-এর ১০টি সম্পূর্ণ নিয়ম (ঋতু, দিক ও পদবির ফাঁদসহ!)",
      },
      body: {
        en: "Capitalization is governed by clear rules—not by how 'important' a word feels! Three everyday words trip learners up constantly: seasons ('winter', 'monsoon' = lowercase!), compass directions ('drive north' = lowercase, but regions 'North Bengal' = Capital!), and job titles ('President Sen' = Capital before a name, but 'Sen, the president of the club' = lowercase after!).",
        bn: "শব্দটি গুরুত্বপূর্ণ মনে হলেই Capital Letter বসানো ভুল! নিচের ১০টি নির্ভুল নিয়ম মনে রাখুন—বিশেষ করে ঋতু, দিকনির্দেশ এবং পদবির ফাঁদগুলো খেয়াল রাখুন:",
      },
      table: {
        caption: {
          en: "All 10 Capitalization Laws (Capitalize vs. Keep Lowercase)",
          bn: "Capitalization-এর ১০টি অকাট্য নিয়ম (কখন Capital, কখন ছোট হাতের অক্ষর)",
        },
        headers: [
          { en: "Category", bn: "বিভাগ" },
          { en: "CAPITALIZE", bn: "Capital Letter বসে" },
          { en: "Keep lowercase (Trap!)", bn: "ছোট হাতের অক্ষর থাকে (ফাঁদ!)" },
        ],
        rows: [
          ["1. Sentence Start, Pronoun 'I' & Direct Quotes", "First word of a sentence, standalone 'I', and start of a full quoted sentence", "Resumed quote after a tag: \"Wait,\" he said, \"the train is early.\""],
          ["2. Proper Nouns & Adjectives", "Suman, Kolkata, Hooghly River, Bengali, Indian, TypeScript, UNESCO", "Common nouns: a river, a language, a city, a developer"],
          ["3. Days, Months & Holidays vs. Seasons", "Monday, December, Durga Puja, Independence Day", "Seasons are ALWAYS lowercase: spring, summer, monsoon, autumn, winter!"],
          ["4. Regions vs. Compass Directions", "Geographical regions: North Bengal, the South, East Asia, Western Europe", "Directions: 'Drive north for two kilometers, then turn east.'"],
          ["5. Official Titles (Before Name vs. After/Alone)", "Directly BEFORE a name: Professor Sen, Dr. Roy, Prime Minister Nehru", "After a name or with 'a/the': 'Sen, a professor of physics' · 'the prime minister spoke'"],
          ["6. Family Relationships ('Mom / Uncle')", "Used AS a name (no possessive): 'Please ask Grandma.' / 'Uncle Kabir'", "With a possessive ('my/his/your'): 'my grandmother', 'his uncle'"],
          ["7. School Subjects vs. Languages / Course Codes", "Languages & numbered courses: English, Bengali, Physics 101", "General academic subjects: 'I study mathematics, physics, and history.'"],
          ["8. Brand Names & Historical Eras", "Next.js, Tailwind CSS, the Renaissance, World War II, the Victorian Era", "Generic items & centuries: 'the twenty-first century', 'a laptop'"],
          ["9. Title Case (Books, Articles & Headings)", "First word, last word, and all major words (Nouns, Verbs, Adjs, Advs, Pronouns, 4+ letter prepositions)", "Short articles, coordinating conjunctions & short prepositions mid-title ('a, an, the, and, but, or, of, in, on, to, for'): 'The Rise and Fall of the Tide'"],
          ["10. After a Colon (:) — UK vs. US", "Complete sentence after colon (US/APA style) or proper noun", "Sentence fragment / list after colon is ALWAYS lowercase: 'Bring two items: a pen and paper.'"],
        ],
      },
    },
    {
      id: "top-eight-punctuation-capitalization-traps",
      heading: {
        en: "7. Top 8 Punctuation & Capitalization Exam Traps Audit",
        bn: "৭. বিরামচিহ্ন ও Capitalization-এর ৮টি প্রধান পরীক্ষার ফাঁদ ও সমাধান",
      },
      body: {
        en: "Run this 8-point audit right before starting the practice drill—spotting these eight errors instantly sharpens every essay, email, and exam script.",
        bn: "অনুশীলনীর আগে নিচের ৮টি ক্লাসিক ভুল ও তাদের নির্ভুল সমাধান এক নজরে ঝালিয়ে নিন:",
      },
      table: {
        caption: {
          en: "8 High-Frequency Punctuation & Capitalization Errors Repaired",
          bn: "বিরামচিহ্ন ও Capitalization-এর ৮টি বড় ভুল ও সঠিক রূপ",
        },
        headers: [
          { en: "Trap", bn: "ফাঁদ" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          ["1. Comma Between Subject & Verb", "*The tall student sitting in the front row, answered first.", "The tall student sitting in the front row answered first."],
          ["2. Apostrophe in 'Its' or Plurals", "*The cat licked it's paws in the 1990's.", "The cat licked its paws in the 1990s."],
          ["3. Colon After a Verb or Preposition", "*My favorite subjects are: English, math, and history.", "My favorite subjects are English, math, and history. (OR: 'I have three favorite subjects: English, math, and history.')"],
          ["4. Hyphenating an '-ly' Adverb", "*A newly-built bridge opened yesterday.", "A newly built bridge opened yesterday."],
          ["5. Question Mark on an Indirect Question", "*I wonder when the results will be published?", "I wonder when the results will be published."],
          ["6. Capitalizing Seasons & General Subjects", "*In Winter, I study History and Physics.", "In winter, I study history and physics. (Languages stay Capital: 'English and Bengali'!)"],
          ["7. Capitalizing Compass Directions", "*Head West until you reach Debra.", "Head west until you reach Debra. (Region stays Capital: 'West Bengal'!)"],
          ["8. Capitalizing Resumed Direct Speech", "*\"Wait,\" Kabir called, \"The gate is locked.\"", "\"Wait,\" Kabir called, \"the gate is locked.\""],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l47-q1",
      prompt: {
        en: "Apply the Coordinate vs. Cumulative Adjective Comma Rule: Which sentence is punctuated with 100% accuracy?",
        bn: "Coordinate বনাম Cumulative Adjective-এর কমার নিয়ম অনুযায়ী কোন বাক্যটি সম্পূর্ণ নিখুঁত?",
      },
      options: [
        "She lives in a bright, spacious apartment with three, antique, wooden bookshelves.",
        "She lives in a bright, spacious apartment with three antique wooden bookshelves.",
        "She lives in a bright spacious apartment with three, antique wooden bookshelves.",
        "She lives in a bright, spacious, apartment with three antique wooden bookshelves.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'bright' and 'spacious' are coordinate (swappable: 'spacious and bright' → comma!), while 'three antique wooden' are cumulative across number/age/material (→ NO commas!). Never put a comma between the final adjective and its noun!",
        bn: "'bright, spacious' হলো Coordinate Adjective (মাঝে কমা বসবে), কিন্তু 'three antique wooden' হলো Cumulative (কোনো কমা বসবে না)।",
      },
    },
    {
      id: "l47-q2",
      prompt: {
        en: "Apply the Semicolon 'Super-Comma' & Colon Rule! Choose the ONLY spotless sentence:",
        bn: "সেমিকোলন এবং কোলনের নিয়ম মেনে নিচের কোন বাক্যটি একমাত্র নির্ভুল?",
      },
      options: [
        "We visited: Debra, West Bengal, Shantiniketan, West Bengal, and Puri, Odisha.",
        "We visited three cultural towns: Debra, West Bengal; Shantiniketan, West Bengal; and Puri, Odisha.",
        "We visited three cultural towns; Debra, West Bengal: Shantiniketan, West Bengal: and Puri, Odisha.",
        "We visited: Debra, West Bengal; Shantiniketan, West Bengal; and Puri, Odisha.",
      ],
      correctIndex: 1,
      explanation: {
        en: "A colon MUST follow a complete clause ('We visited three cultural towns:'), and semicolons act as super-commas to separate complex list items that already contain internal commas!",
        bn: "কোলনের আগে পূর্ণাঙ্গ বাক্য ('We visited three cultural towns:') এবং ভেতরে কমা-যুক্ত তালিকার আইটেম আলাদা করতে সেমিকোলন (;) ব্যবহার করা হয়েছে।",
      },
    },
    {
      id: "l47-q3",
      prompt: {
        en: "Master Apostrophes (Joint vs. Separate Ownership, Irregular Plurals & 'Its'): Choose the ONLY completely error-free sentence:",
        bn: "অ্যাপোস্ট্রফির সবকটি নিয়ম মেনে নিচের কোন বাক্যটি একমাত্র সম্পূর্ণ নির্ভুল?",
      },
      options: [
        "The children's library opened in the 1980s, its collection grew rapidly, and Riya's and Kabir's essays both won prizes.",
        "The childrens' library opened in the 1980's, it's collection grew rapidly, and Riya and Kabir's essays both won prizes.",
        "The children's library opened in the 1980's, its collection grew rapidly, and Riya's and Kabir's essay's won prizes.",
        "The childrens's library opened in the 1980s, it's collection grew rapidly, and Riya and Kabirs' essays won prizes.",
      ],
      correctIndex: 0,
      explanation: {
        en: "Irregular plural → 'children's'; decade plural → '1980s' (no apostrophe); possessive pronoun → 'its'; two separate essays owned individually → 'Riya's and Kabir's essays'.",
        bn: "'children's', '1980s' (অ্যাপোস্ট্রফি ছাড়া), 'its' (মালিকানা) এবং দুটি আলাদা প্রবন্ধের জন্য 'Riya's and Kabir's essays'—সবকটিই নিখুঁত।",
      },
    },
    {
      id: "l47-q4",
      prompt: {
        en: "Master Hyphens Before Nouns vs. After 'Be' (and the '-ly' Adverb Rule): Choose the ONLY completely spotless sentence:",
        bn: "হাইফেন ব্যবহারের সবকটি নিয়ম মেনে নিচের কোন বাক্যটি একমাত্র সঠিক?",
      },
      options: [
        "That well-known poet wrote a richly-detailed novel, and his work is still well-known today.",
        "That well-known poet wrote a richly detailed novel, and his work is still well known today.",
        "That well known poet wrote a richly-detailed novel, and his work is still well-known today.",
        "That well-known poet wrote a richly detailed novel, and his work is still well-known today.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Hyphenate compound modifiers BEFORE a noun ('well-known poet'), drop the hyphen AFTER 'be' ('is still well known'), and NEVER hyphenate '-ly' adverbs ('richly detailed')!",
        bn: "Noun-এর আগে 'well-known poet', 'be'-এর পরে হাইফেন ছাড়া 'well known', এবং '-ly' Adverb-এ হাইফেন ছাড়া 'richly detailed'—তিনটিই নিখুঁত।",
      },
    },
    {
      id: "l47-q5",
      prompt: {
        en: "Distinguish Question Mark Placement With Quotation Marks! Choose the sentence where BOTH outer and inner questions are punctuated accurately:",
        bn: "উদ্ধৃতি চিহ্নের ভেতরে বনাম বাইরে প্রশ্নবোধক চিহ্ন (?)-এর সঠিক প্রয়োগ কোন বিকল্পটিতে আছে?",
      },
      options: [
        "Did Kabir really say, \"I finished early?\"  |  Ananya asked, \"Are the tests passing\"?",
        "Did Kabir really say, \"I finished early\"?  |  Ananya asked, \"Are the tests passing?\"",
        "Did Kabir really say, \"I finished early?\"  |  Ananya asked, \"Are the tests passing?\"",
        "Did Kabir really say \"I finished early.\"?  |  Ananya asked, \"Are the tests passing?\"",
      ],
      correctIndex: 1,
      explanation: {
        en: "When the WHOLE sentence asks a question about a quoted statement, put '?' OUTSIDE (\"I finished early\"?); when the quote ITSELF is a question, put '?' INSIDE (\"Are the tests passing?\").",
        bn: "বাইরের বাক্যটি প্রশ্ন হলে '?' বাইরে (\"I finished early\"?), আর উদ্ধৃতিটি নিজেই প্রশ্ন হলে '?' ভেতরে (\"Are the tests passing?\") বসে।",
      },
    },
    {
      id: "l47-q6",
      prompt: {
        en: "Spot the ONLY sentence completely free of the Subject–Verb Comma Trap & Interrupted-Quote Capitalization Error:",
        bn: "Subject–Verb কমা ফাঁদ এবং বিভক্ত উদ্ধৃতির Capitalization নিয়ম মেনে কোন বাক্যটি একমাত্র সঠিক?",
      },
      options: [
        "\"Honestly,\" Riya whispered, \"The backup saved our launch,\" and the mentor who reviewed it, smiled.",
        "\"Honestly,\" Riya whispered, \"the backup saved our launch,\" and the mentor who reviewed it smiled.",
        "\"Honestly\" Riya whispered, \"the backup saved our launch\" and the mentor, who reviewed it smiled.",
        "\"Honestly,\" Riya whispered, \"The backup saved our launch.\" and the mentor who reviewed it smiled.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Keep the resumed half of a split quoted sentence lowercase ('\"the backup...\"'), and NEVER drop a single comma between a Subject ('the mentor who reviewed it') and its Verb ('smiled')!",
        bn: "মাঝপথে থেমে আবার চালু হওয়া উদ্ধৃতি ছোট হাতের অক্ষরে ('\"the backup...\"') এবং Subject ও Verb-এর মাঝে কোনো কমা থাকবে না।",
      },
    },
    {
      id: "l47-q7",
      prompt: {
        en: "Master Capitalization of Seasons, Subjects & Languages: Choose the ONLY correctly capitalized sentence:",
        bn: "ঋতু, পাঠ্যবিষয় এবং ভাষার Capitalization নিয়ম অনুযায়ী কোন বাক্যটি একমাত্র সঠিক?",
      },
      options: [
        "Every Winter in West Bengal, Suman studies Mathematics, Indian Geography, and bengali literature.",
        "Every winter in West Bengal, Suman studies mathematics, Indian geography, and Bengali literature.",
        "Every Winter in west Bengal, Suman studies Mathematics, Indian geography, and Bengali Literature.",
        "Every winter in West Bengal, Suman studies Mathematics, indian geography, and Bengali literature.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Keep seasons ('winter') and general subjects ('mathematics', 'geography') lowercase; capitalize proper nouns and languages/nationalities ('West Bengal', 'Indian', 'Bengali').",
        bn: "ঋতু ('winter') ও সাধারণ বিষয় ('mathematics', 'geography') ছোট হাতের অক্ষরে, আর 'West Bengal', 'Indian', 'Bengali' বড় হাতের অক্ষরে বসবে।",
      },
    },
    {
      id: "l47-q8",
      prompt: {
        en: "Master Capitalization of Compass Directions vs. Regions, and Titles Before vs. After Names: Choose the ONLY flawless sentence:",
        bn: "দিকনির্দেশ বনাম অঞ্চল এবং পদবির Capitalization নিয়ম মেনে কোন বাক্যটি একমাত্র নির্ভুল?",
      },
      options: [
        "Drive North from Kolkata to reach north Bengal, where professor Sen, the Dean of Humanities, lives.",
        "Drive north from Kolkata to reach North Bengal, where Professor Sen, the dean of humanities, lives.",
        "Drive North from Kolkata to reach North Bengal, where Professor Sen, the Dean of Humanities, lives.",
        "Drive north from Kolkata to reach north Bengal, where professor Sen, the dean of humanities, lives.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Direction ('north') = lowercase; named region ('North Bengal') = Capital; title directly before name ('Professor Sen') = Capital; title after name with 'the' ('the dean of humanities') = lowercase!",
        bn: "দিকনির্দেশ ('north') ছোট হাতের, অঞ্চল ('North Bengal') বড় হাতের, নামের আগে পদবি ('Professor Sen') বড় হাতের এবং নামের পরে 'the dean' ছোট হাতের।",
      },
    },
    {
      id: "l47-q9",
      prompt: {
        en: "Distinguish Family Terms ('Grandma' vs. 'my grandmother') & En-Dash vs. Em-Dash: Which sentence is 100% accurate?",
        bn: "আত্মীয়তার নাম এবং En-Dash/Em-Dash-এর সম্পূর্ণ নির্ভুল ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "Please ask grandma if my Grandfather read pages 12–45—the final chapter is unforgettable.",
        "Please ask Grandma if my grandfather read pages 12–45—the final chapter is unforgettable.",
        "Please ask Grandma if my Grandfather read pages 12—45–the final chapter is unforgettable.",
        "Please ask grandma if my grandfather read pages 12–45—the final chapter is unforgettable.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Capitalize 'Grandma' when used directly as a name (no possessive), keep 'my grandfather' lowercase (preceded by 'my'), use an En-Dash for page ranges ('12–45'), and an Em-Dash for a dramatic pause ('—').",
        bn: "possessive ছাড়া নামের মতো বসায় 'Grandma' বড় হাতের, 'my grandfather' ছোট হাতের, সংখ্যার পরিসরে En-Dash (12–45) এবং জোরালো বিরতিতে Em-Dash (—) সঠিক।",
      },
    },
    {
      id: "l47-q10",
      prompt: {
        en: "Choose the sentence that applies Title Case accurately to a book/article title:",
        bn: "শিরোনামের জন্য সঠিক Title Case কোন বিকল্পটিতে প্রয়োগ করা হয়েছে?",
      },
      options: [
        "The Complete Guide To Mastering The Art Of Grammar In Daily Life",
        "The Complete Guide to Mastering the Art of Grammar in Daily Life",
        "the Complete Guide to Mastering the Art of Grammar in daily life",
        "The complete guide to mastering the art of grammar in daily life",
      ],
      correctIndex: 1,
      explanation: {
        en: "In Title Case, capitalize the first word, last word, and all major words, while keeping short articles and short prepositions ('to', 'the', 'of', 'in') lowercase mid-title.",
        bn: "Title Case-এ প্রথম, শেষ ও সব প্রধান শব্দ Capital হয়, আর মাঝের ছোট Article ও Preposition ('to, the, of, in') ছোট হাতের অক্ষরে থাকে।",
      },
    },
    {
      id: "l47-q11",
      prompt: {
        en: "What is the exact purpose of Square Brackets [ ] inside a direct quotation?",
        bn: "সরাসরি উদ্ধৃতির ভেতরে Square Brackets [ ] ব্যবহারের সঠিক উদ্দেশ্য কী?",
      },
      options: [
        "To mark a humorous aside by the original speaker",
        "To insert editorial clarification, context, or '[sic]' added by the writer quoting the source",
        "To replace standard parentheses whenever a sentence is long",
        "To indicate the title of a book",
      ],
      correctIndex: 1,
      explanation: {
        en: "Square brackets signal words inserted or altered by the editor/writer inside someone else's exact quotation (e.g., \"She [the lead architect] signed the plan.\").",
        bn: "অন্যের সরাসরি উদ্ধৃতির ভেতরে লেখক বা সম্পাদকের যোগ করা ব্যাখ্যা বা '[sic]' বোঝাতে Square Brackets [ ] ব্যবহৃত হয়।",
      },
    },
    {
      id: "l47-q12",
      prompt: {
        en: "Spot the ONLY sentence completely free of End-Mark, Abbreviation, and Comma-Splice errors:",
        bn: "নিচের কোন বাক্যটিতে সমাপ্তি চিহ্ন, সংক্ষিপ্ত রূপ ও কমা-সংক্রান্ত কোনো ভুল নেই?",
      },
      options: [
        "I asked whether the morning express leaves at 6 a.m..?",
        "The morning express leaves at 6 a.m., we should reach the station early.",
        "I wonder whether the morning express leaves at 6 a.m.; either way, we should reach the station early.",
        "The morning express leaves at 6 a.m.. Either way we should reach early!",
      ],
      correctIndex: 2,
      explanation: {
        en: "1) Never double a period after 'a.m.' (and indirect 'I wonder...' takes no '?'). 2) A semicolon + conjunctive phrase ('; either way,') joins the two independent clauses cleanly without a comma splice!",
        bn: "'a.m.'-এর পরে বাড়তি দাঁড়ি বা '?' বসানো হয়নি এবং দুটি স্বাধীন ক্লজ '; either way,' দিয়ে নির্ভুলভাবে যুক্ত হয়েছে।",
      },
    },
  ],
};
