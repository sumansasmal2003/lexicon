import { LessonContent } from "../types";

export const lesson50: LessonContent = {
  number: "50",
  slug: "misplaced-dangling-modifiers",
  stage: "stage-6",
  cefr: "B2–C1",
  readTime: "26 min read",
  title: {
    en: "Misplaced, Dangling & Squinting Modifiers",
    bn: "বিশেষক পদ বা Modifier-এর ত্রুটি (Misplaced, Dangling ও Squinting Modifiers)",
  },
  subtitle: {
    en: "Achieve surgical clarity in academic and professional writing—mastering the Proximity Law, single-word limiting modifiers ('only, almost, just'), misplaced phrases and clauses, all 4 types of dangling modifiers with 2 universal fixes, squinting two-way adverbs, stacked noun modifiers, and legitimate impersonal exceptions.",
    bn: "প্রাঞ্জল ও দ্ব্যর্থহীন ইংরেজি লেখার দক্ষতা অর্জন করুন—নৈকট্যের নিয়ম, এক-শব্দের Limiting Modifier ('only, almost, just'), স্থানচ্যুত Phrase/Clause, ৪ প্রকার Dangling Modifier ও সংশোধনের ২টি উপায়, দ্বিমুখী Squinting Modifier এবং বৈধ ব্যতিক্রমসহ।",
  },
  sections: [
    {
      id: "proximity-law-and-three-errors",
      heading: {
        en: "1. The Proximity Law of Modification & All 3 Modifier Errors at a Glance",
        bn: "১. Modifier-এর নৈকট্য সূত্র (Proximity Law) এবং ৩টি মূল ত্রুটির পরিচিতি",
      },
      body: {
        en: "A Modifier is any word, phrase, or clause that describes, limits, or clarifies another element in a sentence. Because English relies on WORD ORDER rather than heavy case endings, readers automatically connect every modifier to the NEAREST logical word beside it! Break that Proximity Law and you create one of three classic clarity defects: a Misplaced Modifier, a Dangling Modifier, or a Squinting Modifier.",
        bn: "বাক্যের যেকোনো শব্দ, Phrase বা Clause যা অন্য কোনো পদকে বর্ণনা বা সীমাবদ্ধ করে, তাকে Modifier বলে। ইংরেজি বাক্যে Modifier সবসময় তার সবচেয়ে কাছের শব্দটির সাথে অর্থগতভাবে যুক্ত হয় (Proximity Law)। এই নিয়ম ভাঙলেই ৩ ধরনের ত্রুটি তৈরি হয়: Misplaced, Dangling এবং Squinting Modifier।",
      },
      formula: "PROXIMITY LAW:  Place every modifier as CLOSE as possible to the EXACT word it modifies—and make sure that target word actually EXISTS in the sentence!",
      table: {
        caption: {
          en: "Comparing All 3 Modifier Errors Side by Side",
          bn: "৩ প্রকার Modifier ত্রুটির তুলনামূলক ছক",
        },
        headers: [
          { en: "Error Type", bn: "ত্রুটির ধরন" },
          { en: "What Went Wrong?", bn: "সমস্যাটি কোথায়?" },
          { en: "Broken Sentence → Crisp Fix", bn: "ত্রুটিপূর্ণ বাক্য → নির্ভুল সমাধান" },
        ],
        rows: [
          [
            { en: "1. Misplaced Modifier", bn: "১. Misplaced Modifier (ভুল স্থানে বসা)" },
            "The target word IS in the sentence, yet the modifier sits far away next to the WRONG word!",
            "*Kabir spotted a stray kitten walking to Debra station. (Was the kitten commuting?!)  →  Walking to Debra station, Kabir spotted a stray kitten.",
          ],
          [
            { en: "2. Dangling Modifier", bn: "২. Dangling Modifier (লক্ষ্য শব্দই নেই!)" },
            "The opening phrase has NO logical subject right after the comma—the real doer is MISSING or buried!",
            "*After revising all night, the mock exam felt easy. (The exam didn't revise!)  →  After revising all night, Riya found the mock exam easy.",
          ],
          [
            { en: "3. Squinting Modifier", bn: "৩. Squinting Modifier (দ্বিমুখী অস্পষ্টতা)" },
            "An adverb sits right BETWEEN two verbs so the reader cannot tell whether it modifies the verb BEFORE or AFTER it!",
            "*Students who skip drills frequently fail the quiz. (Skip frequently? Or fail frequently?!)  →  Students who frequently skip drills fail the quiz.",
          ],
        ],
      },
    },
    {
      id: "misplaced-modifiers-in-depth",
      heading: {
        en: "2. Misplaced Modifiers: Limiting Words, Prepositional Phrases & Relative Clauses",
        bn: "২. Misplaced Modifier-এর বিস্তারিত: Limiting শব্দ, Prepositional Phrase ও Relative Clause",
      },
      body: {
        en: "Misplaced modifiers appear in three everyday forms—single limiting adverbs ('only, almost, nearly, merely, just, even, hardly'), stray prepositional phrases, and drifting relative clauses. Sliding just ONE word fixes hidden ambiguity immediately.",
        bn: "Misplaced Modifier সাধারণত ৩টি রূপে দেখা দেয়: এক-শব্দের Limiting Adverb ('only, almost, nearly, just'), ভুল স্থানে বসা Prepositional Phrase এবং দূরে সরে যাওয়া Relative Clause।",
      },
      table: {
        caption: {
          en: "3 Categories of Misplaced Modifiers & Exact Repairs",
          bn: "৩ ধরনের Misplaced Modifier এবং তাদের নির্ভুল সংশোধন",
        },
        headers: [
          { en: "Category", bn: "ধরন" },
          { en: "Misplaced (Wrong / Absurd!)", bn: "ত্রুটিপূর্ণ অবস্থান" },
          { en: "Repaired (Crystal Clear!)", bn: "সঠিক ও স্পষ্ট অবস্থান" },
        ],
        rows: [
          [
            { en: "1A. Limiting Modifier ('almost / nearly')", bn: "১ক. 'almost / nearly'" },
            "*She almost solved all fifty problems. (= She started NONE of them—nearly solved, then didn't!)",
            "She solved almost all fifty problems. (= She solved ~48 or 49 of them!)",
          ],
          [
            { en: "1B. Limiting Modifier ('only / just')", bn: "১খ. 'only / just'" },
            "*He only earns ₹500 on Sundays. (= Does he do nothing else on Sundays?)",
            "He earns only ₹500 on Sundays. (OR: 'He earns ₹500 only on Sundays' — place 'only' right before the exact item restricted!)",
          ],
          [
            { en: "2. Misplaced Prepositional Phrase", bn: "২. স্থানচ্যুত Prepositional Phrase" },
            "*The waiter served hot samosas to the travelers on steel plates. (Travelers sitting on steel plates?!)",
            "The waiter served hot samosas on steel plates to the travelers.",
          ],
          [
            { en: "3. Misplaced Relative Clause", bn: "৩. স্থানচ্যুত Relative Clause" },
            "*A silver fountain pen lay on the teak desk that belonged to my grandfather. (Was the desk or the pen his?!)",
            "On the teak desk lay a silver fountain pen that belonged to my grandfather.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "The charity collected winter blankets for flood victims that were freshly washed.",
          correct: "The charity collected freshly washed winter blankets for flood victims.",
          explanation: {
            en: "Keep 'freshly washed' directly attached to 'winter blankets'—not stranded after 'flood victims'!",
            bn: "'freshly washed' সরাসরি 'winter blankets'-এর আগেই বসবে, 'flood victims'-এর পরে নয়!",
          },
        },
      ],
    },
    {
      id: "dangling-modifiers-all-four-types",
      heading: {
        en: "3. Dangling Modifiers: All 4 Classic Types & The 2 Universal Repair Methods",
        bn: "৩. Dangling Modifier-এর ৪টি প্রধান ধরন এবং সংশোধনের ২টি সর্বজনীন উপায়",
      },
      body: {
        en: "Most students only look for dangling participles ('Walking down the lane...'), yet Dangling Modifiers actually strike in FOUR different grammatical shapes: Participial phrases, Infinitive phrases of purpose, Prepositional Gerund phrases, and Elliptical ('When / While / Although') clauses! Thankfully, TWO universal surgical tools repair ALL four types 100% of the time.",
        bn: "অনেকেই ভাবেন কেবল Participle-ই Dangling হয়—আসলে ৪ ধরনের সূচনামূলক বাক্যাংশেই Dangling ত্রুটি ঘটতে পারে: Participle, Infinitive, Prepositional Gerund এবং Elliptical ক্লজ! আর মাত্র ২টি সহজ পদ্ধতিতে চার ধরনের ত্রুটিই নিখুঁতভাবে সারা যায়।",
      },
      formula: "Fix A (Keep Phrase): Put the REAL DOER immediately after the comma!   ||   Fix B (Expand Phrase): Turn the opening phrase into a full Clause with its own Subject + Verb!",
      table: {
        caption: {
          en: "All 4 Shapes of Dangling Modifiers & Both Universal Fixes",
          bn: "৪ প্রকার Dangling Modifier এবং দুটি করে নির্ভুল সমাধান",
        },
        headers: [
          { en: "Dangling Type", bn: "Dangling-এর ধরন" },
          { en: "Dangling Error", bn: "ত্রুটিপূর্ণ বাক্য" },
          { en: "Repaired (Method A & Method B)", bn: "সংশোধিত রূপ (পদ্ধতি ক ও খ)" },
        ],
        rows: [
          [
            { en: "1. Dangling Participle", bn: "১. Dangling Participle" },
            "*Rushing to catch the 7 a.m. local, his wallet slipped out. (The wallet wasn't rushing!)",
            "Method A: Rushing to catch the 7 a.m. local, he dropped his wallet.  |  Method B: While he was rushing to catch the 7 a.m. local, his wallet slipped out.",
          ],
          [
            { en: "2. Dangling Infinitive Phrase", bn: "২. Dangling Infinitive" },
            "*To improve server latency, unused indexes were deleted. (Did the indexes want to improve latency?!)",
            "Method A: To improve server latency, Suman deleted unused indexes.  |  Method B: So that server latency would improve, unused indexes were deleted.",
          ],
          [
            { en: "3. Dangling Prepositional Gerund", bn: "৩. Dangling Prepositional Gerund" },
            "*After reading Byomkesh Somogro, the detective genre became my favorite. (The genre didn't read the book!)",
            "Method A: After reading Byomkesh Somogro, I fell in love with the detective genre.  |  Method B: After I read Byomkesh Somogro, the detective genre became my favorite.",
          ],
          [
            { en: "4. Dangling Elliptical Clause ('When / While / Though')", bn: "৪. Dangling Elliptical Clause" },
            "*When only seven years old, my grandfather taught me chess. (Was Grandfather seven years old?!)",
            "Method A: When only seven years old, I learned chess from my grandfather.  |  Method B: When I was only seven years old, my grandfather taught me chess.",
          ],
        ],
      },
      note: {
        en: "The Hidden Possessive Trap! Watch out for sentences like '*Reading the syllabus, Riya's confidence grew.' Because the true grammatical subject after the comma is 'confidence' (NOT 'Riya'—'Riya's' is just a possessive modifier!), the participle STILL dangles! Repair: 'Reading the syllabus, Riya felt her confidence grow.'",
        bn: "লুকানো Possessive ফাঁদ! '*Reading the syllabus, Riya's confidence grew' বাক্যে কমার পরের আসল Subject হলো 'confidence' (Riya নয়!)—তাই এটিও Dangling ভুল! সঠিক হবে: 'Reading the syllabus, Riya gained confidence.'।",
      },
    },
    {
      id: "squinting-modifiers",
      heading: {
        en: "4. Squinting (Two-Way) Modifiers: Eliminating Middle-of-the-Sentence Ambiguity",
        bn: "৪. Squinting (দ্বিমুখী) Modifier: মাঝখানের অস্পষ্টতা দূর করার কৌশল",
      },
      body: {
        en: "A Squinting Modifier is a sneaky adverb (often of frequency, time, or manner like 'often, frequently, quickly, quietly, eventually, immediately') wedged directly BETWEEN two verbs or clauses—so it 'squints' both left and right at the same time! Reposition it clearly next to the ONE verb you actually mean.",
        bn: "কোনো Adverb যখন দুটি Verb-এর ঠিক মাঝখানে বসে পড়ে, তখন বোঝা যায় না সেটি আগের Verb-কে না কি পরের Verb-কে বিশেষিত করছে—একে Squinting Modifier বলে। একে স্পষ্টভাবে কাঙ্ক্ষিত Verb-এর পাশে সরিয়ে দিলেই অস্পষ্টতা দূর হয়।",
      },
      table: {
        caption: {
          en: "Spotting & Splitting Squinting Modifiers Into Two Unmistakable Meanings",
          bn: "Squinting Modifier চিহ্নিতকরণ ও দুটি স্পষ্ট অর্থে সংশোধন",
        },
        headers: [
          { en: "Squinting (Ambiguous!)", bn: "অস্পষ্ট (Squinting)" },
          { en: "Clear Meaning 1 (Modifies Left)", bn: "স্পষ্ট অর্থ ১ (বাম দিকে)" },
          { en: "Clear Meaning 2 (Modifies Right)", bn: "স্পষ্ট অর্থ ২ (ডান দিকে)" },
        ],
        rows: [
          [
            "*Cycling uphill quickly strengthens leg muscles.",
            "Quickly cycling uphill strengthens leg muscles. (fast cycling!)",
            "Cycling uphill strengthens leg muscles quickly. (fast results!)",
          ],
          [
            "*Kabir promised after lunch he would review the code.",
            "After lunch, Kabir promised he would review the code. (when he promised!)",
            "Kabir promised he would review the code after lunch. (when he will review!)",
          ],
          [
            "*Reading poetry aloud often improves pronunciation.",
            "Often reading poetry aloud improves pronunciation. (frequent reading!)",
            "Reading poetry aloud improves pronunciation often (or: regularly improves pronunciation).",
          ],
        ],
      },
    },
    {
      id: "noun-stacks-and-split-constructions",
      heading: {
        en: "5. Clarity Upgrades: Untangling Stacked Noun Modifiers & Heavy Splits",
        bn: "৫. লেখার প্রাঞ্জলতা বৃদ্ধি: Stacked Noun Modifier ও ভারী Split এড়ানোর কৌশল",
      },
      body: {
        en: "In technical documentation, resumes, and business memos, two additional modifier habits make prose hard to read: (1) piling 4–5 nouns in a row before a head noun (Noun Stacks), and (2) stuffing a huge clause between a Subject and its Verb or inside a Verb Phrase.",
        bn: "টেকনিক্যাল ডকুমেন্টেশন, সিভি ও অফিশিয়াল রিপোর্টে পরপর ৪-৫টি Noun গাদাগাদি করে বসালে (Noun Stack) বা Subject ও Verb-এর মাঝে বিশাল বাক্যাংশ ঢুকিয়ে দিলে পাঠকের বুঝতে কষ্ট হয়।",
      },
      table: {
        caption: {
          en: "Untangling Heavy Modifiers for Executive Clarity",
          bn: "জটিল ও ভারী Modifier সহজ করার কৌশল",
        },
        headers: [
          { en: "Clarity Issue", bn: "অস্পষ্টতার ধরন" },
          { en: "Dense / Clumsy", bn: "ভারী ও দুর্বোধ্য" },
          { en: "Crisp & Readable", bn: "স্পষ্ট ও প্রাঞ্জল" },
        ],
        rows: [
          [
            { en: "1. Stacked Noun Modifiers (4+ Nouns)", bn: "১. অতিরিক্ত Noun Stack" },
            "The client portal real-time notification stream error recovery policy",
            "The error-recovery policy for the real-time notification stream in the client portal (Break up with 'for / of / in'!)",
          ],
          [
            { en: "2. Awkward Heavy Split Infinitive", bn: "২. অতি-দীর্ঘ Split Infinitive" },
            "She plans to, after reviewing every single edge case in Stage 5, publish the guide.",
            "After reviewing every edge case in Stage 5, she plans to publish the guide. (Short 1-word splits like 'to clearly show' are fine; huge multi-word splits hurt clarity!)",
          ],
          [
            { en: "3. Missing Hyphen in Ambiguous Compound Modifier", bn: "৩. হাইফেন না থাকায় দ্ব্যর্থতা" },
            "'a little used car' (Small car that is used? Or a car rarely used?) · 'a man eating tiger'",
            "'a little-used car' (= rarely used) vs. 'a little, used car' · 'a man-eating tiger' (Hyphen saves lives!)",
          ],
        ],
      },
    },
    {
      id: "legitimate-exceptions-impersonal-modifiers",
      heading: {
        en: "6. Don't Over-Correct! Legitimate Impersonal & Absolute Modifiers",
        bn: "৬. অযথা ভুল ধরবেন না! ব্যাকরণগতভাবে বৈধ Impersonal ও Absolute Modifier",
      },
      body: {
        en: "Once you spot dangling modifiers everywhere, avoid over-correcting sentences that are 100% grammatical! Three opening constructions are completely valid even when their subject differs from the main clause.",
        bn: "নিচের ৩টি কাঠামো দেখতে Dangling মনে হলেও ব্যাকরণগতভাবে ১০০% শুদ্ধ—তাই এগুলোকে ভুল ভেবে বদলে ফেলবেন না:",
      },
      table: {
        caption: {
          en: "3 Completely Legal Opening Modifiers (NOT Dangling Errors!)",
          bn: "৩টি সম্পূর্ণ বৈধ প্রারম্ভিক Modifier (Dangling ভুল নয়!)",
        },
        headers: [
          { en: "Valid Exception", bn: "বৈধ ব্যতিক্রম" },
          { en: "Examples (100% Grammatical!)", bn: "সম্পূর্ণ শুদ্ধ উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Fixed Impersonal Speaker Participles", bn: "১. বক্তার মন্তব্যসূচক স্থির Participle" },
            "Generally speaking, winter mornings in Debra are misty. · Judging by the radar, rain will start by 5 p.m. · Strictly speaking, a peanut is a legume. · Considering the tight budget, the event went smoothly.",
          ],
          [
            { en: "2. Sentence-Comment Infinitives", bn: "২. মন্তব্যসূচক Infinitive" },
            "To be honest, this layout feels much cleaner. · To put it simply, proximity drives clarity. · To summarize, all tests passed.",
          ],
          [
            { en: "3. Nominative Absolute Phrases (Own Subject Stated!)", bn: "৩. Nominative Absolute (নিজস্ব Subject উল্লেখ থাকলে!)" },
            "It being a public holiday, all offices stayed shut. · The server having restarted, live alerts resumed immediately.",
          ],
        ],
      },
    },
    {
      id: "top-eight-modifier-clarity-traps",
      heading: {
        en: "7. Top 8 Modifier Clarity Exam Traps Audit",
        bn: "৭. Modifier-এর ৮টি সবচেয়ে বড় পরীক্ষার ফাঁদ ও সমাধান",
      },
      body: {
        en: "Scan this 8-point audit right before starting the practice drill!",
        bn: "অনুশীলনীর আগে নিচের ৮টি ক্লাসিক Modifier ফাঁদ ও তাদের নির্ভুল সমাধান এক নজরে ঝালিয়ে নিন:",
      },
      table: {
        caption: {
          en: "8 High-Frequency Modifier Errors Repaired",
          bn: "Modifier-এর ৮টি প্রধান ভুল ও সঠিক রূপ",
        },
        headers: [
          { en: "Trap", bn: "ফাঁদ" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          ["1. Dangling Passive Main Clause", "*To pass the exam, daily drills must be done.", "To pass the exam, you must do daily drills."],
          ["2. Hidden Possessive Subject Trap", "*Checking the logs, Kabir's eyes widened.", "Checking the logs, Kabir felt his eyes widen. (OR: 'As Kabir checked the logs, his eyes widened.')"],
          ["3. Dangling 'When / While + Age/State'", "*When a boy, my father took me to Digha.", "When I was a boy, my father took me to Digha."],
          ["4. Dangling Prepositional Gerund", "*Without saving a backup, all records vanished.", "Without saving a backup, we lost all records."],
          ["5. Misplaced 'Almost / Nearly'", "*He nearly failed all ten tests (actually passed 9!).", "He passed almost all ten tests (or: 'He nearly failed the exam')."],
          ["6. Squinting Adverb Between 2 Verbs", "*People who exercise regularly feel energetic.", "People who regularly exercise feel energetic. / People who exercise feel energetic regularly."],
          ["7. Misplaced Relative Clause", "*She wore a silk sari to the recital that came from Bishnupur.", "She wore a silk sari that came from Bishnupur to the recital."],
          ["8. Missing Hyphen in Ambiguous Compound", "*We saw a man eating shark near the pier.", "We saw a man-eating shark near the pier."],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l50-q1",
      prompt: {
        en: "Identify the EXACT modifier error in: 'Students who revise their notes consistently score above 90%.'",
        bn: "'Students who revise their notes consistently score above 90%.' — এই বাক্যে কোন ধরনের Modifier ত্রুটি রয়েছে?",
      },
      options: [
        "Dangling Participle",
        "Squinting Modifier ('consistently' could modify 'revise' OR 'score'!)",
        "Misplaced Prepositional Phrase",
        "No modifier error at all",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Consistently' sits directly between 'revise their notes' and 'score', creating two-way ambiguity (Squinting Modifier). Fix: 'Students who consistently revise their notes score above 90%.'",
        bn: "'consistently' দুটি Verb-এর ('revise' ও 'score') ঠিক মাঝখানে বসে দ্বিমুখী অস্পষ্টতা তৈরি করেছে → Squinting Modifier।",
      },
    },
    {
      id: "l50-q2",
      prompt: {
        en: "Spot the ONLY sentence completely FREE of a Dangling Infinitive Modifier:",
        bn: "Dangling Infinitive-এর ত্রুটি থেকে মুক্ত একমাত্র সঠিক বাক্য কোনটি?",
      },
      options: [
        "To prevent memory leaks, old listeners must be removed before reconnecting.",
        "To prevent memory leaks, developers must remove old listeners before reconnecting.",
        "To prevent memory leaks, the server's listeners were cleaned up automatically.",
        "To prevent memory leaks, careful code review was conducted.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Put the human agent who intends 'to prevent memory leaks' ('developers') immediately after the comma!",
        bn: "'To prevent memory leaks'-এর আসল কর্তা ('developers') কমার ঠিক পরে বসেছে—তাই এটিই একমাত্র নির্ভুল বাক্য।",
      },
    },
    {
      id: "l50-q3",
      prompt: {
        en: "Beat the Hidden Possessive Subject Trap! Which repair fixes '*After reviewing the pull request, Ananya's relief was obvious' cleanest?",
        bn: "লুকানো Possessive Subject ফাঁদ সংশোধন করে নিচের কোন বাক্যটি সবচেয়ে নিখুঁত?",
      },
      options: [
        "After reviewing the pull request, Ananya's obvious relief showed.",
        "After reviewing the pull request, Ananya felt obvious relief.",
        "After reviewing the pull request, relief was obviously felt by Ananya.",
        "Reviewing the pull request, Ananya's relief grew immediately.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Ananya's relief' makes 'relief' the grammatical subject (relief cannot review a PR!). Making 'Ananya' the true subject after the comma fixes the dangling gerund cleanly.",
        bn: "'Ananya's relief'-এ Subject হলো 'relief', কিন্তু PR রিভিউ করেছে 'Ananya'—তাই কমার পরে সরাসরি 'Ananya' বসানোই সঠিক সমাধান।",
      },
    },
    {
      id: "l50-q4",
      prompt: {
        en: "Fix the Dangling Elliptical Clause: '*When only ten years old, my uncle gifted me a chess set.'",
        bn: "Dangling Elliptical Clause-এর সঠিক সমাধান কোনটি?",
      },
      options: [
        "When only ten years old, a chess set was gifted to me by my uncle.",
        "When I was only ten years old, my uncle gifted me a chess set.",
        "When only ten years old, my uncle's chess set was gifted to me.",
        "Being ten years old, my uncle gifted me a chess set.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Expand the elliptical clause with its own Subject + Verb ('When I was only ten years old,') so nobody thinks the uncle was ten years old!",
        bn: "'When I was only ten years old,' লিখে নিজস্ব Subject + Verb যোগ করায় আর কোনো অস্পষ্টতা রইল না।",
      },
    },
    {
      id: "l50-q5",
      prompt: {
        en: "Compare the limiting modifier 'almost' in two sentences: (A) 'Riya almost baked twenty muffins.' vs. (B) 'Riya baked almost twenty muffins.' Which statement is TRUE?",
        bn: "(A) 'Riya almost baked twenty muffins.' এবং (B) 'Riya baked almost twenty muffins.' — কোন ব্যাখ্যাটি সঠিক?",
      },
      options: [
        "Both mean Riya baked 18 or 19 muffins",
        "(A) means Riya baked ZERO muffins (she nearly did, then didn't); (B) means she baked about 18 or 19 muffins",
        "(A) means she baked 18 or 19 muffins; (B) means she baked zero muffins",
        "(B) is grammatically incorrect because 'almost' must precede the verb",
      ],
      correctIndex: 1,
      explanation: {
        en: "Limiting modifiers ('almost, nearly, only, just') modify the exact word directly AFTER them: 'almost baked' = didn't bake at all; 'almost twenty' = ~18–19!",
        bn: "'almost baked' মানে প্রায় বেক করতে গিয়েছিল কিন্তু করেনি (০টি); আর 'almost twenty' মানে প্রায় ২০টি (১৮-১৯টি)! ",
      },
    },
    {
      id: "l50-q6",
      prompt: {
        en: "Fix the Misplaced Prepositional Phrase so it clearly describes the SARI (not the wedding!): '*Meera wore a handloom sari to her cousin's wedding with intricate gold borders.'",
        bn: "'with intricate gold borders' যেন শাড়িটিকে বোঝায় (বিয়েকে নয়!)—সঠিক বাক্য কোনটি?",
      },
      options: [
        "Meera wore to her cousin's wedding a handloom sari with intricate gold borders.",
        "Meera wore a handloom sari with intricate gold borders to her cousin's wedding.",
        "With intricate gold borders, Meera wore a handloom sari to her cousin's wedding.",
        "Meera, with intricate gold borders, wore a handloom sari to her cousin's wedding.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Place 'with intricate gold borders' immediately after 'a handloom sari'—the exact noun it modifies!",
        bn: "'with intricate gold borders' ঠিক 'a handloom sari'-র পাশে বসায় বাক্যটি একদম স্পষ্ট হয়েছে।",
      },
    },
    {
      id: "l50-q7",
      prompt: {
        en: "Fix the Misplaced Relative Clause: '*We donated two cartons of classic Bengali books to the village school that were out of print.'",
        bn: "Misplaced Relative Clause সংশোধন করে সঠিক বাক্য কোনটি (বইগুলো Out of print, স্কুল নয়!)?",
      },
      options: [
        "We donated two cartons of classic Bengali books that were out of print to the village school.",
        "To the village school that were out of print, we donated two cartons of classic Bengali books.",
        "We donated to the village school, two cartons of classic Bengali books, that were out of print.",
        "Out of print, we donated two cartons of classic Bengali books to the village school.",
      ],
      correctIndex: 0,
      explanation: {
        en: "Keep 'that were out of print' directly adjacent to 'classic Bengali books'!",
        bn: "'that were out of print' ঠিক তার Antecedent ('classic Bengali books')-এর পাশে বসেছে।",
      },
    },
    {
      id: "l50-q8",
      prompt: {
        en: "Fix the Dangling Prepositional Gerund: '*Before deploying the release to production, all seven unit tests should be verified.'",
        bn: "Dangling Prepositional Gerund সংশোধনের সবচেয়ে নির্ভুল রূপ কোনটি?",
      },
      options: [
        "Before deploying the release to production, the team should verify all seven unit tests.",
        "Before deploying the release to production, verification of all seven unit tests is essential.",
        "Before deploying the release to production, the server's seven unit tests should pass.",
        "Deploying the release to production, all seven unit tests should be verified.",
      ],
      correctIndex: 0,
      explanation: {
        en: "'the team' performs 'deploying' and sits immediately after the comma as the active Subject of 'should verify'.",
        bn: "'deploying' কাজটি করবে 'the team', তাই কমার ঠিক পরে 'the team' বসানোই একমাত্র নির্ভুল সমাধান।",
      },
    },
    {
      id: "l50-q9",
      prompt: {
        en: "Don't Over-Correct! Which sentence contains a 100% VALID Impersonal or Sentence-Comment Modifier (NOT a dangling error)?",
        bn: "অযথা ভুল ধরবেন না—নিচের কোন বাক্যটির প্রারম্ভিক Modifier ব্যাকরণগতভাবে ১০০% বৈধ (Dangling নয়)?",
      },
      options: [
        "Walking along the Hooghly riverfront, the suspension bridge looked breathtaking.",
        "To be completely honest, this clean dark UI reads far more comfortably at night.",
        "Having boiled the ginger tea, the clay cups were arranged on the tray.",
        "Exhausted from the twelve-hour bus ride, my luggage felt twice as heavy.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Fixed speaker-comment infinitives ('To be completely honest', 'To put it simply', 'To summarize') modify the speaker's stance toward the whole sentence and are 100% standard English!",
        bn: "'To be completely honest' হলো বক্তার মন্তব্যসূচক স্থির Infinitive, যা ব্যাকরণগতভাবে সম্পূর্ণ শুদ্ধ।",
      },
    },
    {
      id: "l50-q10",
      prompt: {
        en: "Untangle this dense Stacked Noun Modifier into crisp, executive English: 'The user login session token expiry warning banner'",
        bn: "ভারী Noun Stack-টি ভেঙে সবচেয়ে প্রাঞ্জল ও স্পষ্ট ইংরেজি কোনটি?",
      },
      options: [
        "The user-login-session-token-expiry-warning-banner",
        "The warning banner for user login session-token expiry",
        "The warning banner, user login, session, token expiry",
        "The expiry warning banner user login session token",
      ],
      correctIndex: 1,
      explanation: {
        en: "Breaking a 7-noun stack with a preposition ('for') and one clarifying hyphen ('session-token') makes the hierarchy readable in a single glance.",
        bn: "'for' এবং একটি প্রয়োজনীয় হাইফেন ব্যবহার করে Noun Stack ভেঙে দেওয়ায় অর্থ মুহূর্তেই স্পষ্ট হয়েছে।",
      },
    },
    {
      id: "l50-q11",
      prompt: {
        en: "Repair this Squinting Modifier so it clearly means 'he will email the invoice TOMORROW' (not that he promised tomorrow!): '*Kabir promised tomorrow he would email the revised invoice.'",
        bn: "Squinting Modifier সংশোধন করে 'সে আগামীকাল ইনভয়েসটি ইমেইল করবে'—এই অর্থটি স্পষ্টভাবে কোন বাক্য প্রকাশ করছে?",
      },
      options: [
        "Tomorrow Kabir promised he would email the revised invoice.",
        "Kabir promised he would email the revised invoice tomorrow.",
        "Kabir tomorrow promised to email the revised invoice.",
        "Kabir promised tomorrow to email the revised invoice.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Placing 'tomorrow' cleanly at the end attaches it unambiguously to 'email the revised invoice'.",
        bn: "'tomorrow'-কে বাক্যের শেষে রাখায় তা নিশ্চিতভাবে 'email the revised invoice'-কেই নির্দেশ করছে।",
      },
    },
    {
      id: "l50-q12",
      prompt: {
        en: "Spot the ONLY sentence completely free of Misplaced, Dangling, and Squinting Modifier errors:",
        bn: "নিচের কোন বাক্যটিতে Misplaced, Dangling বা Squinting Modifier-এর কোনো ত্রুটি নেই?",
      },
      options: [
        "Driving through the dense winter fog, the roadside tea stall finally appeared.",
        "Judging by the dark clouds, the monsoon shower will begin shortly, and Riya bought a little-used bicycle.",
        "Only I borrowed two books from the district library (meaning just two books, not three).",
        "Having fixed the memory leak, the application's speed doubled overnight.",
      ],
      correctIndex: 1,
      explanation: {
        en: "In Option B, 'Judging by the dark clouds' is a legal impersonal participle and 'a little-used bicycle' properly uses a hyphen to mean 'rarely used'. Options A & D dangle, and Option C misplaces 'Only' before 'I' instead of 'two books'!",
        bn: "বিকল্প B-তে 'Judging by...' বৈধ Impersonal Participle এবং 'little-used bicycle'-এ সঠিক হাইফেন রয়েছে।",
      },
    },
  ],
};
