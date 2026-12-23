import { LessonContent } from "../types";

export const lesson44: LessonContent = {
  number: "44",
  slug: "conditionals-and-alternatives",
  stage: "stage-5",
  cefr: "B1–C1",
  readTime: "28 min read",
  title: {
    en: "Conditionals (0, 1st, 2nd, 3rd, Mixed) & 'If' Alternatives",
    bn: "শর্তমূলক বাক্য (Conditionals — 0, 1st, 2nd, 3rd, Mixed) ও 'If'-এর বিকল্প",
  },
  subtitle: {
    en: "Master the complete architecture of English Conditionals—all 4 standard types, both Mixed Conditionals, C1 conditional inversion (Should/Were/Had), modal variations, all 10 'if' alternatives (unless, provided that, in case, but for), and the classic 'will/would in if-clauses' trap.",
    bn: "ইংরেজি শর্তমূলক বাক্যের (Conditionals) সম্পূর্ণ কাঠামো আয়ত্ত করুন—৪টি মূল ধরন, ২টি Mixed Conditional, C1 মানের Conditional Inversion (Should/Were/Had), Modal বৈচিত্র্য, 'If'-এর ১০টি বিকল্প (unless, provided that, in case, but for) এবং পরীক্ষায় 'if'-ক্লজে 'will/would' বর্জনের নিয়মসহ।",
  },
  sections: [
    {
      id: "four-standard-conditionals-blueprint",
      heading: {
        en: "1. The 4 Standard Conditionals Master Blueprint (Zero, 1st, 2nd & 3rd)",
        bn: "১. ৪টি মূল Conditional-এর সম্পূর্ণ ছক (Zero, 1st, 2nd এবং 3rd)",
      },
      body: {
        en: "Every Conditional sentence links TWO halves: an IF-CLAUSE (the condition) and a MAIN CLAUSE (the result). Put a comma after the if-clause when it comes FIRST; drop the comma when the main clause comes FIRST. The #1 Golden Law of Conditionals: NEVER put 'will' or 'would' directly inside a standard 'if'-clause ('*If it will rain...' / '*If I would know...' are ALWAYS wrong in standard grammar)!",
        bn: "প্রতিটি Conditional বাক্যে দুটি অংশ থাকে: শর্তের অংশ (If-clause) এবং ফলাফলের অংশ (Main clause)। If-clause আগে বসলে তার শেষে কমা বসে; পরে বসলে কমা বসে না। সবচেয়ে বড় সোনালি নিয়ম: সাধারণ If-clause-এর ভেতরে কখনো 'will' বা 'would' বসে না!",
      },
      formula: "Clause Order: [If-Clause] , [Main Clause]   ||   [Main Clause] [If-Clause] (NO comma!)",
      table: {
        caption: {
          en: "Master Comparison: All 4 Standard English Conditionals",
          bn: "৪ প্রকার মূল Conditional-এর তুলনামূলক ছক",
        },
        headers: [
          { en: "Type", bn: "ধরন" },
          { en: "Exact Tense Formula", bn: "নির্ভুল Tense সূত্র" },
          { en: "Time & Reality", bn: "সময় ও বাস্তবতা" },
          { en: "Worked Example", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "Zero Conditional", bn: "Zero Conditional" },
            "If + Present Simple,  Present Simple",
            { en: "Always true — scientific laws, habits, general facts (100%)", bn: "চিরন্তন সত্য, বিজ্ঞান বা নিয়মিত অভ্যাস (১০০%)" },
            "If you heat water to 100°C, it boils. · If I skip breakfast, I get a headache.",
          ],
          [
            { en: "1st Conditional", bn: "1st Conditional" },
            "If + Present Simple,  will / can / may / must + V1 (or Imperative)",
            { en: "REAL & LIKELY future condition (50%–90%)", bn: "ভবিষ্যতের বাস্তব ও সম্ভাব্য শর্ত" },
            "If it rains tonight, we will hold the session indoors. · If you see Kabir, tell him to call.",
          ],
          [
            { en: "2nd Conditional", bn: "2nd Conditional" },
            "If + Past Simple (or WERE),  would / could / might + V1",
            { en: "UNREAL / IMAGINARY present or UNLIKELY future (0%–5%)", bn: "বর্তমানের অবাস্তব কল্পনা বা ভবিষ্যতের অসম্ভাব্য শর্ত" },
            "If I had a studio in Darjeeling, I would write every morning. · If I were you, I would back up first.",
          ],
          [
            { en: "3rd Conditional", bn: "3rd Conditional" },
            "If + Past Perfect (had + V3),  would / could / might + have + V3",
            { en: "UNREAL PAST — impossible to change now (regret / hindsight: 0%)", bn: "অতীতের অবাস্তব শর্ত — যা আর বদলানো সম্ভব নয় (অনুশোচনা)" },
            "If we had left ten minutes earlier, we would have caught the express.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "If the train will arrive on time, we will reach before noon. · If she would have studied harder, she would have passed.",
          correct: "If the train arrives on time, we will reach before noon. · If she had studied harder, she would have passed.",
          explanation: {
            en: "Keep 'will' OUT of 1st-Conditional if-clauses (use Present Simple 'arrives'), and keep 'would have' OUT of 3rd-Conditional if-clauses (use Past Perfect 'had studied')!",
            bn: "1st Conditional-এর If-ক্লজে 'will' নয় Present Simple ('arrives'), আর 3rd Conditional-এর If-ক্লজে '*would have' নয় Past Perfect ('had studied') বসবে।",
          },
        },
      ],
    },
    {
      id: "real-conditionals-nuances",
      heading: {
        en: "2. Real Conditionals in Depth (Variations & When 'Will / Should' IS Allowed in 'If'!)",
        bn: "২. Real Conditionals-এর গভীর সূক্ষ্মতা (বৈচিত্র্য এবং কখন If-ক্লজে 'will / should' বৈধ!)",
      },
      body: {
        en: "At the B2–C1 level, Real Conditionals go far beyond plain 'If + Present Simple, will + V1'. You can use Present Continuous or Present Perfect inside the if-clause, soften certainty with 'may/might/should', AND recognize two rare, prestigious cases where 'should' or 'will' actually IS completely valid inside an if-clause!",
        bn: "উচ্চতর ইংরেজিতে Zero ও 1st Conditional-এ Present Continuous, Present Perfect ও বিভিন্ন Modal ব্যবহার করে সূক্ষ্ম ভাব প্রকাশ করা যায়। পাশাপাশি জেনে নিন কখন If-ক্লজের ভেতরে 'should' বা 'will' বসানো সম্পূর্ণ বৈধ:",
      },
      table: {
        caption: {
          en: "High-Precision Real Conditional Variations",
          bn: "Real Conditional-এর উচ্চতর বৈচিত্র্য ও ব্যতিক্রম",
        },
        headers: [
          { en: "Variation", bn: "বৈচিত্র্য" },
          { en: "Meaning / Effect", bn: "অর্থ / সূক্ষ্ম ভাব" },
          { en: "Example", bn: "উদাহরণ" },
        ],
        rows: [
          [
            "If + Present Cont. / Present Perf.",
            { en: "Ongoing situation right now OR completed prerequisite", bn: "এখন চলছে এমন কাজ বা পূর্বশর্ত সম্পন্ন হলে" },
            "If you are still editing the doc, I'll wait. · If you have finished Stage 4, you can start Stage 5.",
          ],
          [
            "If + Present Simple,  may / might / could / should / Imperative",
            { en: "Adjusts certainty, permission, advice, or instructions", bn: "সম্ভাবনা, অনুমতি, উপদেশ বা নির্দেশ বোঝাতে" },
            "If the fog thickens, flights might be delayed. · If the build fails, check the environment variables.",
          ],
          [
            "If + S + SHOULD + V1 (Polite / Tentative 1st!)",
            { en: "Makes the event sound LESS likely ('by any chance') — very polite in formal emails!", bn: "'যদি কোনোক্রমে ঘটে' — আনুষ্ঠানিক ও ভদ্র সম্ভাবনা" },
            "If you should need any further documents, please let me know. (= If by any chance you need...)",
          ],
          [
            "RARE EXCEPTION: If + S + WILL / WON'T (Willingness, Polite Request, or Stubborn Refusal!)",
            { en: "Here 'will' is NOT future tense—it means 'be willing to' or 'stubbornly insist/refuse'!", bn: "ভবিষ্যৎ নয়—এখানে 'will' মানে 'ভদ্রভাবে রাজি হওয়া' বা 'একগুঁয়েমি'!" },
            "Polite: 'If you will just sign here, I'll issue your pass.'  |  Stubbornness: 'If he won't listen to advice, he'll learn the hard way.'",
          ],
        ],
      },
    },
    {
      id: "unreal-conditionals-and-contraction-trap",
      heading: {
        en: "3. Unreal Conditionals (2nd & 3rd): Subjunctive 'Were' & The ''d' Contraction Trap",
        bn: "৩. Unreal Conditionals (2nd ও 3rd): Subjunctive 'Were' এবং ''d' সংক্ষেপণের ফাঁদ",
      },
      body: {
        en: "In 2nd Conditionals, notice that Past Simple does NOT refer to the past—it signals UNREALITY right now! In formal writing and exams, use Subjunctive 'WERE' for ALL subjects ('If I were', 'If she were', 'If it were') instead of 'was'—and NEVER say '*If I was you' in formal advice. In 3rd Conditionals, watch out for the sneaky contraction ''d', which stands for 'HAD' in the if-clause and 'WOULD' in the main clause!",
        bn: "2nd Conditional-এ Past Simple অতীত সময় বোঝায় না, বরং বর্তমানের 'অবাস্তব কল্পনা' বোঝায়—এবং ফর্মাল ও পরীক্ষামূলক ইংরেজিতে সব Subject-এর সাথেই 'were' ('If I were', 'If he were') বসে। আর 3rd Conditional-এ দুটি ''d'-এর পার্থক্য চিনুন: If-ক্লজে ''d' = 'had', আর Main ক্লজে ''d' = 'would'!",
      },
      table: {
        caption: {
          en: "2nd & 3rd Conditional Nuances + Modal Swaps",
          bn: "2nd ও 3rd Conditional-এর সূক্ষ্ম প্রয়োগ ও Modal পরিবর্তন",
        },
        headers: [
          { en: "Feature", bn: "বৈশিষ্ট্য" },
          { en: "Rule & Nuance", bn: "নিয়ম ও সূক্ষ্মতা" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            "Subjunctive 'WERE' & 'If I were you'",
            "Use 'were' with I/he/she/it in formal & exam English; 'If I were you' gives polite advice",
            "If she were here, she would spot the typo immediately. · If I were you, I would test on mobile too.",
          ],
          [
            "2nd Conditional 'If + S + were to + V1'",
            "Makes a future hypothetical sound even MORE remote, polite, or formal",
            "If the company were to adopt our design, traffic would double.",
          ],
          [
            "2nd & 3rd Modal Swaps ('could' / 'might')",
            "would = certain result  |  could = ability/possibility ('would be able to')  |  might = uncertain possibility",
            "2nd: If I knew Bengali calligraphy, I could design posters.  |  3rd: If he had checked the map, he might not have got lost.",
          ],
          [
            "Decoding Double ''d' in 3rd Conditional",
            "If-clause: 'd + V3 = HAD  ||  Main clause: 'd + have + V3 = WOULD",
            "\"If I'd [= I had] known you were in Kolkata, I'd [= I would] have met you at College Street!\"",
          ],
        ],
      },
    },
    {
      id: "mixed-conditionals-mastery",
      heading: {
        en: "4. Mixed Conditionals: Bridging Past Causes & Present States Across Time",
        bn: "৪. Mixed Conditionals: অতীত ও বর্তমানের মধ্যে সময়-সেতু (২টি মূল ধরন)",
      },
      body: {
        en: "Real life does not stay trapped inside one time zone: a mistake you made FIVE YEARS AGO can affect your life RIGHT NOW, or a permanent trait you have TODAY can explain why something went differently YESTERDAY! Mixed Conditionals pair the If-clause of one conditional with the Main clause of another.",
        bn: "বাস্তব জীবনে অতীতের কোনো সিদ্ধান্তের ফল আমরা আজ ভোগ করি, অথবা বর্তমানের কোনো স্থায়ী স্বভাবের কারণে অতীতে ভিন্ন ঘটনা ঘটতে পারত! এভাবে 2nd ও 3rd Conditional-এর দুটি ভিন্ন অংশ জুড়েই Mixed Conditional তৈরি হয়।",
      },
      formula: "Mixed A (Past Cause → Present Result): If + Past Perfect (3rd),  would/could + V1 (2nd)   ||   Mixed B (Present State → Past Result): If + Past Simple/were (2nd),  would/could have + V3 (3rd)",
      table: {
        caption: {
          en: "Both Mixed Conditional Types Side by Side",
          bn: "দুই প্রকার Mixed Conditional-এর সম্পূর্ণ তুলনা",
        },
        headers: [
          { en: "Mixed Type", bn: "ধরন" },
          { en: "Formula & Time Bridge", bn: "সূত্র ও সময়ের সেতু" },
          { en: "Worked Examples (Watch Time Clues!)", bn: "উদাহরণ (সময়ের চিহ্ন লক্ষ্য করুন!)" },
        ],
        rows: [
          [
            { en: "Mixed Type A (Most Common!)", bn: "Mixed ধরন ক (সবচেয়ে প্রচলিত)" },
            "If + had + V3 (Past)  →  would + V1 (NOW / Today!)",
            "If Kabir had taken that Bengaluru offer in 2024, he would be living there NOW. · If we hadn't missed the morning train, we would be in Darjeeling right now.",
          ],
          [
            { en: "Mixed Type B", bn: "Mixed ধরন খ" },
            "If + Past Simple / were (Permanent General State)  →  would have + V3 (Past Event!)",
            "If Riya weren't afraid of heights (she STILL is!), she would have climbed the watchtower yesterday. · If I spoke Japanese, I would have translated the manual last week.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "If I had saved money last year, I would have had a bike right now.",
          correct: "If I had saved money last year, I would have a bike now.",
          explanation: {
            en: "Because the result holds RIGHT NOW ('now'), use 2nd-Conditional 'would have' (= would own now), NOT 3rd-Conditional 'would have had'!",
            bn: "ফলাফলটি যেহেতু 'এখন' ('now') সত্য, তাই Main Clause-এ 2nd Conditional ('would have a bike now') বসবে।",
          },
        },
      ],
    },
    {
      id: "c1-conditional-inversion",
      heading: {
        en: "5. C1 Formal Conditional Inversion: Dropping 'If' With 'Should', 'Were' & 'Had'",
        bn: "৫. উচ্চতর C1 Conditional Inversion: 'If' বাদ দিয়ে 'Should', 'Were' ও 'Had' শুরুতে আনা",
      },
      body: {
        en: "In formal essays, official emails, and IELTS Band 8+ writing, you can delete 'If' completely and move 'Should' (1st), 'Were' (2nd), or 'Had' (3rd) to the VERY FRONT of the clause! Master the ONE strict negation rule here: NEVER contract 'not' with the fronted auxiliary ('*Hadn't he left' and '*Weren't she here' are 100% WRONG—keep 'not' AFTER the subject!).",
        bn: "আনুষ্ঠানিক প্রবন্ধ, ব্যবসায়িক ইমেইল ও C1 স্তরের ইংরেজিতে 'If' সম্পূর্ণ বাদ দিয়ে 'Should' (1st), 'Were' (2nd) বা 'Had' (3rd)-কে বাক্যের একদম শুরুতে এনে Inversion করা হয়। একটি কঠোর নিয়ম: না-বাচক হলে কখনো '*Hadn't he / *Weren't she' লেখা যাবে না—'not' সবসময় Subject-এর পরে বসবে!",
      },
      formula: "1st: Should + S + (not) + V1   |   2nd: Were + S + (not) + [Adj/Noun OR to + V1]   |   3rd: Had + S + (not) + V3",
      table: {
        caption: {
          en: "Standard 'If' Clause → Formal Inverted Conditional (All 3 Levels)",
          bn: "সাধারণ 'If'-ক্লজ থেকে আনুষ্ঠানিক C1 Conditional Inversion",
        },
        headers: [
          { en: "Conditional", bn: "Conditional" },
          { en: "Standard With 'If'", bn: "'If'-সহ সাধারণ রূপ" },
          { en: "Formal Inverted Form (NO 'If'!)", bn: "আনুষ্ঠানিক Inversion ('If' ছাড়া)" },
        ],
        rows: [
          [
            "1st Conditional",
            "If you should require further details, email our desk.",
            "Should you require further details, email our desk.",
          ],
          [
            "2nd Conditional ('be')",
            "If I were in your position, I would accept the fellowship.",
            "Were I in your position, I would accept the fellowship.",
          ],
          [
            "2nd Conditional (Action Verb → MUST add 'to'!)",
            "If the server crashed tonight, backups would restore it.",
            "Were the server TO crash tonight, backups would restore it. (NEVER *Did the server crash...!)",
          ],
          [
            "3rd Conditional (Positive)",
            "If he had checked the logs, he would have caught the leak.",
            "Had he checked the logs, he would have caught the leak.",
          ],
          [
            "3rd Conditional (Negative — NO Contraction!)",
            "If they had not acted swiftly, the dam would have breached.",
            "Had they NOT acted swiftly, the dam would have breached. (NEVER *Hadn't they acted!)",
          ],
        ],
      },
    },
    {
      id: "ten-if-alternatives-and-but-for",
      heading: {
        en: "6. All 10 'If' Alternatives & Prepositional Conditionals ('But For', 'Without')",
        bn: "৬. 'If'-এর ১০টি বিকল্প সংযোজক ও Prepositional শর্ত ('But For', 'Without')",
      },
      body: {
        en: "Repeating 'if' in every paragraph weakens style. English offers ten sharper conditional connectors and phrases—each adding exact nuance (exclusivity, precaution, concession, or crisp noun-phrase brevity).",
        bn: "প্রতিটি বাক্যে শুধু 'if' ব্যবহার না করে শর্তের ধরন (একমাত্র শর্ত, আগাম সতর্কতা, নেতিবাচক শর্ত বা সংক্ষিপ্ত Noun Phrase) অনুযায়ী নিচের ১০টি বিকল্প ব্যবহার করুন:",
      },
      table: {
        caption: {
          en: "Master Bank of 'If' Alternatives (Exact Grammar & Nuance)",
          bn: "'If'-এর ১০টি বিকল্পের সঠিক ব্যবহার ও সূক্ষ্ম অর্থ",
        },
        headers: [
          { en: "Alternative", bn: "বিকল্প শব্দ" },
          { en: "Exact Meaning & Grammar Rule", bn: "সঠিক অর্থ ও ব্যাকরণ নিয়ম" },
          { en: "Worked Example", bn: "উদাহরণ" },
        ],
        rows: [
          [
            "1. unless (= if ... not)",
            "Negative condition — takes POSITIVE verb! (Works for 1st/Zero; avoid in unreal 2nd/3rd!)",
            "You won't master syntax unless you drill regularly. (NOT *unless you don't drill!)",
          ],
          [
            "2. provided (that) / providing (that)",
            "Strong formal condition = 'ONLY IF' (common in rules & contracts)",
            "You may borrow the textbook provided (that) you return it by Monday.",
          ],
          [
            "3. as long as / so long as",
            "Condition emphasizing duration or essential minimum requirement",
            "I don't mind working late as long as the Wi-Fi stays stable.",
          ],
          [
            "4. on condition that",
            "Strict formal/legal agreement condition",
            "The club approved the event on condition that volunteers clean the ground afterward.",
          ],
          [
            "5. in case (vs. if)",
            "PRECAUTION taken beforehand (+ Present/Past — NEVER 'will'!)",
            "Save a local copy in case the cloud server goes down. (Compare: 'in case of + Noun': 'In case of fire, use the stairs.')",
          ],
          [
            "6. suppose / supposing (that) / what if",
            "Conversational invitation to imagine a scenario (often starts a question!)",
            "Supposing the ferry is canceled—how will we reach the island?",
          ],
          [
            "7. even if",
            "Concessive condition ('whether or not — the outcome won't change!')",
            "Even if it pours tomorrow, we will finish the tree-planting drive.",
          ],
          [
            "8. otherwise / or else",
            "Replaces an entire negative 'if'-clause between two main ideas!",
            "Lock the balcony door; otherwise, monkeys will enter. (= If you don't lock it...)",
          ],
          [
            "9. but for + Noun Phrase (C1 Favorite!)",
            "Formal equivalent of 'If it weren't for / If it hadn't been for + Noun' (2nd & 3rd ONLY!)",
            "But for Ananya's quick patch, the portal would have crashed. (= If it hadn't been for Ananya's quick patch...)",
          ],
          [
            "10. without + Noun / V-ing & Participles",
            "Ultra-compact conditional phrase ('Given...', 'Watered daily...')",
            "Without your guidance, I couldn't have solved this. · Given enough time, anyone can master grammar.",
          ],
        ],
      },
    },
    {
      id: "top-eight-conditional-traps",
      heading: {
        en: "7. Top 8 Conditional Sentence Exam Traps Audit",
        bn: "৭. Conditional Sentence-এর ৮টি সবচেয়ে বড় পরীক্ষার ফাঁদ ও সমাধান",
      },
      body: {
        en: "Run this 8-point checklist before starting the practice drill—these eight mistakes cover almost every error made on conditionals in board and competitive tests.",
        bn: "অনুশীলনীর আগে নিচের ৮টি ক্লাসিক ভুল ও তাদের নির্ভুল সমাধান এক নজরে ঝালিয়ে নিন:",
      },
      table: {
        caption: {
          en: "8 High-Frequency Conditional Traps Repaired",
          bn: "Conditional-এর ৮টি বড় ভুল ও সঠিক রূপ",
        },
        headers: [
          { en: "Trap", bn: "ফাঁদ" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          ["1. 'Will' in 1st-Conditional If-Clause", "*If it will rain, we will stay inside.", "If it rains, we will stay inside."],
          ["2. '*Would have' in 3rd-Conditional If-Clause", "*If he would have called, I would have come.", "If he had called, I would have come."],
          ["3. Mixing Tense Levels Accidentally", "*If I won the lottery, I will buy a library.", "If I won the lottery, I WOULD buy a library. (2nd + 2nd!)"],
          ["4. Double Negative in 'Unless'", "*Unless you don't hurry, you'll miss it.", "Unless you hurry, you'll miss it."],
          ["5. Contracted Negative in Inversion", "*Hadn't he warned us, we would have failed.", "Had he not warned us, we would have failed."],
          ["6. Missing 'to' in 2nd Action Inversion", "*Were the power fail, the UPS would kick in.", "Were the power TO fail, the UPS would kick in."],
          ["7. Confusing 'In case' vs. 'In case of'", "*In case of it rains, bring a raincoat.", "In case it rains (Clause)  |  In case of rain (Noun)"],
          ["8. Using 'But for' With a Full Clause", "*But for he helped me, I would have lost.", "But for his help (Noun Phrase!), I would have lost."],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l44-q1",
      prompt: {
        en: "Contrast 1st vs. 2nd vs. 3rd Conditionals accurately: 'If Kabir ___ the email in time yesterday, he ___ the flight; right now, if I ___ you, I would book the morning express instead.'",
        bn: "3rd ও 2nd Conditional-এর সঠিক ক্রম বেছে নিন:",
      },
      options: [
        "saw / wouldn't miss / am",
        "had seen / wouldn't have missed / were",
        "would have seen / wouldn't have missed / were",
        "had seen / wouldn't miss / was",
      ],
      correctIndex: 1,
      explanation: {
        en: "Unreal past ('yesterday') → 3rd Conditional ('had seen ... wouldn't have missed'); present advice ('right now') → 2nd Conditional subjunctive ('if I were you').",
        bn: "অতীতের অবাস্তব শর্তে 3rd Conditional ('had seen ... wouldn't have missed') এবং বর্তমানের উপদেশে 'if I were you' বসবে।",
      },
    },
    {
      id: "l44-q2",
      prompt: {
        en: "Master Mixed Conditional Type A (Past Cause → Present Result): 'If Riya ___ that scholarship in 2023, she ___ studying in Oxford right now.'",
        bn: "অতীতের কারণ ও বর্তমানের ফলাফল (Mixed Conditional Type A)-এর সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "accepted / would have been",
        "had accepted / would be",
        "had accepted / will be",
        "would have accepted / would be",
      ],
      correctIndex: 1,
      explanation: {
        en: "Past unreal condition ('in 2023' → Past Perfect 'had accepted') + present ongoing result ('right now' → 'would be studying').",
        bn: "অতীত শর্তে Past Perfect ('had accepted') এবং বর্তমানের চলমান ফলে 'would be' বসবে।",
      },
    },
    {
      id: "l44-q3",
      prompt: {
        en: "Master Mixed Conditional Type B (Permanent Present Trait → Past Result): 'If Aarav ___ more fluent in Bengali, he ___ that classic play easily last evening.'",
        bn: "স্থায়ী বর্তমান অবস্থা ও অতীত ফলাফল (Mixed Conditional Type B)-এর সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "were / would have followed",
        "had been / would follow",
        "is / would have followed",
        "were / would follow",
      ],
      correctIndex: 0,
      explanation: {
        en: "General present/permanent state ('were more fluent') + unreal past event ('last evening' → 'would have followed').",
        bn: "বর্তমান স্থায়ী অবস্থায় 'were' এবং অতীতের ('last evening') ফলাফলে 'would have followed' বসবে।",
      },
    },
    {
      id: "l44-q4",
      prompt: {
        en: "Apply C1 Formal Conditional Inversion (Negative 3rd Conditional!): '___ the warning alert before midnight, the entire cluster would have crashed.'",
        bn: "না-বাচক 3rd Conditional Inversion-এর একমাত্র সঠিক রূপ কোনটি?",
      },
      options: [
        "Hadn't Suman spotted",
        "Had Suman not spotted",
        "If hadn't Suman spotted",
        "Should Suman not spotted",
      ],
      correctIndex: 1,
      explanation: {
        en: "In formal negative inversion, NEVER contract 'Hadn't' before the subject—always keep 'not' AFTER the subject: 'Had Suman not spotted...'.",
        bn: "Conditional Inversion-এ কখনো সংক্ষিপ্ত '*Hadn't' বসে না—সঠিক রূপ: 'Had Suman not spotted...'।",
      },
    },
    {
      id: "l44-q5",
      prompt: {
        en: "Apply 1st & 2nd Conditional Inversion cleanly: '___ any unexpected error during the demo, switch to the offline backup; ___ to rain heavily this afternoon, the outdoor stage would be moved inside.'",
        bn: "1st এবং 2nd Conditional Inversion-এর সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "Should you encounter / Were it",
        "If should you encounter / Did it",
        "Would you encounter / Were it",
        "Should you encountered / Had it",
      ],
      correctIndex: 0,
      explanation: {
        en: "1st inversion: 'Should you encounter' (= If you should encounter); 2nd action-verb inversion: 'Were it to rain' (= If it were to rain).",
        bn: "1st-এ 'Should you encounter' এবং 2nd-এ 'Were it (to rain)'—উভয়ই সম্পূর্ণ নির্ভুল।",
      },
    },
    {
      id: "l44-q6",
      prompt: {
        en: "Master 'But for' (= If it hadn't been for): '___ our neighbor's quick first aid, the injured cyclist would have lost a lot of blood.'",
        bn: "Noun Phrase-এর আগে 'যদি না থাকত' অর্থে সঠিক বিকল্প কোনটি?",
      },
      options: [
        "Unless",
        "But for",
        "Provided that",
        "In case",
      ],
      correctIndex: 1,
      explanation: {
        en: "'But for + Noun Phrase' cleanly replaces 'If it hadn't been for...' in 3rd (and 2nd) Conditionals. ('Unless' and 'Provided that' require full clauses.)",
        bn: "Noun Phrase-এর আগে 'If it hadn't been for'-এর চমৎকার আনুষ্ঠানিক বিকল্প হলো 'But for' ('But for our neighbor's quick first aid...')।",
      },
    },
    {
      id: "l44-q7",
      prompt: {
        en: "Distinguish 'in case' vs. 'in case of' vs. 'unless': 'Carry a torch ___ the village feeder trips tonight, and keep the emergency number handy ___ a sudden storm; you won't reach before dusk ___ you leave by 4 p.m.'",
        bn: "'in case', 'in case of' এবং 'unless'-এর সঠিক ক্রম বেছে নিন:",
      },
      options: [
        "in case of / in case / unless",
        "in case / in case of / unless",
        "unless / in case of / in case",
        "in case / in case / unless not",
      ],
      correctIndex: 1,
      explanation: {
        en: "'in case' + Clause ('the village feeder trips'), 'in case of' + Noun ('a sudden storm'), and 'unless' + positive verb ('you leave').",
        bn: "ক্লজের আগে 'in case', Noun-এর আগে 'in case of' এবং নেতিবাচক শর্তে 'unless' (হ্যাঁ-বাচক Verb-সহ) বসে।",
      },
    },
    {
      id: "l44-q8",
      prompt: {
        en: "Decode the double ''d' contraction accurately: 'If she'd checked the timetable, she'd have caught the 7:10 train.' What do the two ''d's stand for?",
        bn: "'If she'd checked the timetable, she'd have caught the 7:10 train.' — দুটি ''d' যথাক্রমে কী বোঝাচ্ছে?",
      },
      options: [
        "would / would",
        "had / had",
        "had / would",
        "would / had",
      ],
      correctIndex: 2,
      explanation: {
        en: "In a 3rd Conditional, ''d + V3' inside the if-clause is ALWAYS 'HAD' ('she had checked'), and ''d + have + V3' in the main clause is ALWAYS 'WOULD' ('she would have caught').",
        bn: "If-ক্লজে ''d + V3' = 'had' ('she had checked'), আর মূল ক্লজে ''d + have + V3' = 'would' ('she would have caught')।",
      },
    },
    {
      id: "l44-q9",
      prompt: {
        en: "In which sentence is 'will' 100% GRAMMATICAL inside an 'if'-clause (expressing polite willingness rather than simple future)?",
        bn: "ভবিষ্যৎ নয়, বরং ভদ্র সম্মতি (Willingness) বোঝানোয় নিচের কোন বাক্যটিতে If-ক্লজের ভেতরে 'will' সম্পূর্ণ শুদ্ধ?",
      },
      options: [
        "If it will rain tomorrow morning, the match will be postponed.",
        "If you will kindly wait in the lounge for five minutes, Dr. Sen will see you shortly.",
        "If the parcel will arrive before noon, please sign for it.",
        "If prices will rise next month, sales will dip.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'If you will kindly wait...' uses modal 'will' for polite willingness ('If you are willing to wait...')—a legitimate formal exception! The other three wrongly use future 'will' in standard 1st conditionals.",
        bn: "'If you will kindly wait...' এখানে ভদ্র অনুরোধ বা সম্মতি বোঝাচ্ছে, তাই এটি সম্পূর্ণ বৈধ ব্যতিক্রম।",
      },
    },
    {
      id: "l44-q10",
      prompt: {
        en: "Distinguish 'otherwise' vs. 'provided that' vs. 'even if': 'You can use the conference room ___ you leave it tidy, lock the main gate ___ stray cattle will wander in, and ___ the wind picks up, we'll still finish the drill.'",
        bn: "সঠিক ক্রম বেছে নিন:",
      },
      options: [
        "provided that / otherwise / even if",
        "otherwise / provided that / even if",
        "even if / otherwise / provided that",
        "unless / otherwise / provided that",
      ],
      correctIndex: 0,
      explanation: {
        en: "'provided that' = only if; 'otherwise' = if you don't; 'even if' = whether or not (outcome unchanged).",
        bn: "'provided that' (এই শর্তে যে), 'otherwise' (নতুবা) এবং 'even if' (যদিও বা ... তবুও)।",
      },
    },
    {
      id: "l44-q11",
      prompt: {
        en: "Contrast Zero Conditional vs. 1st Conditional accurately: (A) 'Whenever you mix blue and yellow paint, you ___ green.' (B) 'If you mix this blue and yellow paint right now, you ___ enough green for the banner.'",
        bn: "Zero Conditional (চিরন্তন নিয়ম) বনাম 1st Conditional (নির্দিষ্ট ভবিষ্যৎ)-এর সঠিক জোড়া কোনটি?",
      },
      options: [
        "will get / get",
        "get / will have",
        "got / would have",
        "would get / will have",
      ],
      correctIndex: 1,
      explanation: {
        en: "(A) General timeless law → Zero Conditional ('get'). (B) Specific future situation ('right now') → 1st Conditional ('will have').",
        bn: "(A) সর্বজনীন নিয়মে Zero Conditional ('get'); (B) নির্দিষ্ট বর্তমান/ভবিষ্যৎ পরিস্থিতিতে 1st Conditional ('will have')।",
      },
    },
    {
      id: "l44-q12",
      prompt: {
        en: "Spot the ONLY sentence completely free of Conditional errors:",
        bn: "নিচের কোন Conditional বাক্যটিতে কোনো ভুল নেই?",
      },
      options: [
        "Were the bridge to reopen next week, commuters would save forty minutes every day.",
        "If I would have known about the detour, I would have taken NH-16.",
        "Unless you don't save a backup, you might lose your changes.",
        "Hadn't Riya caught the typo, the newsletter would have been printed with an error.",
      ],
      correctIndex: 0,
      explanation: {
        en: "'Were the bridge to reopen...' properly uses 2nd Conditional action-verb inversion paired with 'would save'. The others contain '*would have' in the if-clause, double negative '*unless...don't', and contracted '*Hadn't' in inversion.",
        bn: "'Were the bridge to reopen...' + 'would save'—2nd Conditional Inversion সম্পূর্ণ নিখুঁত।",
      },
    },
  ],
};
