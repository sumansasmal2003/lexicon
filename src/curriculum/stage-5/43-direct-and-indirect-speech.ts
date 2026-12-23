import { LessonContent } from "../types";

export const lesson43: LessonContent = {
  number: "43",
  slug: "direct-and-reported-speech",
  stage: "stage-5",
  cefr: "B1–C1",
  readTime: "34 min read",
  title: {
    en: "Direct & Indirect (Reported) Speech",
    bn: "প্রত্যক্ষ ও পরোক্ষ উক্তি (Direct ও Indirect Speech / Narration)",
  },
  subtitle: {
    en: "Complete, exam-ready mastery of Narration—backshift across all 12 tenses and modals, the S-O-N pronoun rule, time/place shifts, all 5 no-backshift exceptions, dedicated rules for all 5 sentence types (Assertive, Interrogative, Imperative & 'Let', Optative, Exclamatory), C1 reporting verbs, and passage narration.",
    bn: "Narration-এর সম্পূর্ণ ও স্বয়ংসম্পূর্ণ অধ্যায়—১২টি Tense ও Modal-এর Backshift, Pronoun পরিবর্তনের S-O-N সূত্র, সময়/স্থানের পরিবর্তন, ৫টি ব্যতিক্রম, ৫ প্রকার বাক্যের (Assertive, Interrogative, Imperative ও 'Let', Optative, Exclamatory) বিস্তারিত নিয়ম, C1 Reporting Verb এবং Passage Narration-সহ।",
  },
  sections: [
    {
      id: "anatomy-and-all-12-tenses-backshift",
      heading: {
        en: "1. Anatomy of Narration & Complete Backshift Across All 12 Tenses + Modals",
        bn: "১. Narration-এর মূল কাঠামো এবং ১২টি Tense ও Modal-এর সম্পূর্ণ Backshift ছক",
      },
      body: {
        en: "Direct Speech quotes a speaker's exact words inside quotation marks ('Riya said, \"I am revising.\"'). Indirect (Reported) Speech reports the message without quotation marks ('Riya said that she was revising.'). Two foundation laws come first: (1) 'SAY' needs 'to' before a listener ('said to me'), while 'TELL' takes the listener directly with NO 'to' ('told me', NEVER '*told to me'!). (2) When the Reporting Verb is in the PAST ('said, told, asked'), every tense in the Reported Speech shifts back according to the complete 12-tense matrix below.",
        bn: "বক্তার হুবহু কথা উদ্ধৃতি চিহ্নের ভেতরে থাকলে Direct Speech, আর পরোক্ষভাবে বিবৃত হলে Indirect Speech। দুটি মূল নিয়ম: (১) 'say'-এর পরে ব্যক্তির আগে 'to' বসে ('said to me'), কিন্তু 'tell'-এর পরে কখনো 'to' বসে না ('told me')। (২) Reporting Verb Past Tense হলে নিচের ১২টি Tense ও Modal-এর সম্পূর্ণ ছক অনুযায়ী পরিবর্তন ঘটে।",
      },
      formula: "Reporting Verb (PAST)  →  All 4 Present → Matching Past  |  Past Simple → Past Perfect  |  Past Cont. → Past Perf. Cont.  |  All 4 Future ('will/shall') → 'would'",
      table: {
        caption: {
          en: "All 12 Tenses + 'Going to' & Modals in Direct → Indirect Speech",
          bn: "১২টি Tense, 'Going to' এবং সকল Modal-এর সম্পূর্ণ পরিবর্তনের ছক",
        },
        headers: [
          { en: "Direct Speech Tense / Modal", bn: "Direct Speech-এর Tense / Modal" },
          { en: "Indirect Speech Shift", bn: "Indirect Speech-এর রূপ" },
          { en: "Worked Example (He said, \"...\")", bn: "উদাহরণ" },
        ],
        rows: [
          ["1. Present Simple (V1/V5)", "Past Simple (V2)", "\"I write poems.\" → He said that he wrote poems."],
          ["2. Present Continuous", "Past Continuous", "\"She is coding.\" → He said that she was coding."],
          ["3. Present Perfect", "Past Perfect", "\"I have finished the drill.\" → He said that he had finished the drill."],
          ["4. Present Perfect Cont.", "Past Perfect Cont.", "\"It has been raining since dawn.\" → He said that it had been raining since dawn."],
          ["5. Past Simple (V2)", "Past Perfect (had + V3)", "\"We visited Debra yesterday.\" → He said that they had visited Debra the previous day."],
          ["6. Past Continuous", "Past Perfect Cont. (had been + V-ing)", "\"I was reading Aranyak.\" → He said that he had been reading Aranyak."],
          ["7. Past Perfect", "NO CHANGE (had + V3)", "\"She had already left.\" → He said that she had already left."],
          ["8. Past Perfect Cont.", "NO CHANGE (had been + V-ing)", "\"We had been waiting for an hour.\" → He said that they had been waiting for an hour."],
          ["9. Future Simple (will/shall + V1)", "Future in the Past (would + V1)", "\"I will call you tomorrow.\" → He said that he would call me the next day."],
          ["10. Future Continuous (will be + V-ing)", "would be + V-ing", "\"I will be travelling at noon.\" → He said that he would be travelling at noon."],
          ["11. Future Perfect (will have + V3)", "would have + V3", "\"She will have reached Kolkata by 6.\" → He said that she would have reached Kolkata by 6."],
          ["12. Future Perfect Cont. (will have been + V-ing)", "would have been + V-ing", "\"By May, I will have been teaching for five years.\" → He said that by May he would have been teaching for five years."],
          ["Going to (am/is/are going to)", "was / were going to", "\"I am going to deploy tonight.\" → He said that he was going to deploy that night."],
          ["can / may / shall (offer/advice)", "could / might / should", "\"I can fix it.\" → He said he could fix it. · \"Shall I wait?\" → He asked if he should wait."],
          ["must (obligation) / must (future) / must (deduction)", "had to (present) / would have to (future) / must (deduction or permanent rule!)", "\"I must leave now.\" → He said he had to leave then. · \"He must be tired.\" → She said he must be tired."],
          ["would / could / might / should / ought to / used to / had better", "NO CHANGE!", "\"You ought to rest.\" → She said that I ought to rest."],
        ],
      },
      comparisons: [
        {
          incorrect: "Kabir told to me that he will be waiting at Gate 2, and Riya said me that she was ready.",
          correct: "Kabir told me that he would be waiting at Gate 2, and Riya told me (or: said to me) that she was ready.",
          explanation: {
            en: "1) Drop 'to' after 'told' ('told me'), and keep 'to' after 'said' before a person ('said to me'). 2) Backshift Future Continuous 'will be waiting' → 'would be waiting'.",
            bn: "১) 'told'-এর পরে 'to' বসে না, আর 'said'-এর পরে ব্যক্তি থাকলে 'to' বসে। ২) Future Continuous 'will be waiting' বদলে 'would be waiting' হয়।",
          },
        },
      ],
    },
    {
      id: "pronoun-son-rule-time-place-and-exceptions",
      heading: {
        en: "2. Pronoun Rule (S-O-N), Time/Place Shifts & All 5 No-Backshift Exceptions",
        bn: "২. Pronoun-এর S-O-N সূত্র, সময়/স্থানের পরিবর্তন এবং Backshift না হওয়ার ৫টি ব্যতিক্রম",
      },
      body: {
        en: "Pronouns always follow the speaker-listener perspective (S-O-N Rule), and near time/place expressions shift to distant forms when reported later or elsewhere. Equally critical: NEVER backshift the verb in the 5 mandatory exception cases below!",
        bn: "বক্তা ও শ্রোতার অবস্থান অনুযায়ী Pronoun (S-O-N সূত্র) এবং কাছের সময়/স্থানবাচক শব্দগুলো বদলায়। তবে নিচের ৫টি বিশেষ ক্ষেত্রে Reported Speech-এর Tense কখনো Backshift হয় না।",
      },
      formula: "S-O-N:  1st Person (I/we/my) → Subject  |  2nd Person (you/your) → Object  |  3rd Person (he/she/they) → No Change",
      table: {
        caption: {
          en: "Time/Place Distance Shifts & All 5 No-Backshift Exceptions",
          bn: "সময়/স্থানের পরিবর্তন এবং Backshift না হওয়ার ৫টি ব্যতিক্রম",
        },
        headers: [
          { en: "Category / Direct", bn: "বিভাগ / প্রত্যক্ষ" },
          { en: "Indirect Shift / Rule", bn: "পরোক্ষ পরিবর্তন / নিয়ম" },
          { en: "Worked Example", bn: "উদাহরণ" },
        ],
        rows: [
          ["now / today / tonight / here", "then / that day / that night / there", "\"I am busy here today.\" → He said he was busy there that day."],
          ["yesterday / tomorrow", "the previous day (day before) / the next day (following day)", "\"We met yesterday.\" → She said they had met the previous day."],
          ["last week / next month / ago / this / these / thus", "the previous week / the following month / before / that / those / so", "\"I bought this two days ago.\" → He said he had bought that two days before."],
          ["Exception 1: Present / Present Perfect / Future Reporting Verb", "NO tense backshift! (Change pronouns ONLY!)", "Riya says, \"I have passed.\" → Riya says that she has passed. · He will say, \"I am ready.\" → He will say that he is ready."],
          ["Exception 2: Universal Truth, Scientific Law & Proverb", "Keep Present Simple!", "The teacher said, \"The earth moves round the sun.\" → The teacher said that the earth moves round the sun."],
          ["Exception 3: Fixed Historical Past Date", "Keep Past Simple (NOT Past Perfect!)", "He said, \"Tagore won the Nobel Prize in 1913.\" → He said that Tagore won the Nobel Prize in 1913."],
          ["Exception 4: Two Simultaneous Past Clauses ('When / While')", "Keep both tenses intact for timeline clarity", "She said, \"While I was cooking, the bell rang.\" → She said that while she was cooking, the bell rang."],
          ["Exception 5: Unreal Conditionals (2nd/3rd), 'Wish' & 'It is high time'", "Keep unreal past forms unchanged", "He said, \"If I were a bird, I would fly.\" → He said that if he were a bird, he would fly."],
        ],
      },
      note: {
        en: "Universal 'We' & Same-Time Reality Check: When 'we' means all humanity ('He said, \"We are mortal\"'), keep 'we' unchanged ('He said that we are mortal'). And if you report speech ON THE SAME DAY in the SAME ROOM, keep 'today' and 'here' naturally!",
        bn: "সমগ্র মানবজাতি বোঝাতে 'We' ('We are mortal') কখনো 'they' হয় না; আর একই দিনে একই স্থানে কথাটি বললে 'today / here' বদলানোর প্রয়োজন নেই।",
      },
    },
    {
      id: "assertive-and-interrogative-sentences",
      heading: {
        en: "3. Sentence Types 1 & 2: Assertive (Statements) & Interrogative (Questions)",
        bn: "৩. বাক্য-ধরন ১ ও ২: Assertive (বিবৃতিমূলক) এবং Interrogative (প্রশ্নবোধক) বাক্যের Narration",
      },
      body: {
        en: "Every sentence type follows its own reporting verb, linker, and word-order rule. Start with Assertive sentences (positive and negative statements) and Interrogative sentences (Yes/No questions, Wh-questions, Tag Questions, and polite requests disguised as questions).",
        bn: "প্রতিটি বাক্য-ধরনের নিজস্ব Reporting Verb, সংযোজক এবং শব্দক্রম রয়েছে। প্রথমে Assertive (বিবৃতিমূলক) এবং Interrogative (প্রশ্নবোধক) বাক্যের সম্পূর্ণ নিয়ম দেখুন:",
      },
      table: {
        caption: {
          en: "Complete Rules for Assertive & Interrogative Sentences",
          bn: "Assertive এবং Interrogative বাক্যের সম্পূর্ণ রূপান্তর ছক",
        },
        headers: [
          { en: "Sentence / Subtype", bn: "বাক্যের ধরন ও উপধরন" },
          { en: "Reporting Verb & Linker Rule", bn: "Reporting Verb ও সংযোজকের নিয়ম" },
          { en: "Direct → Indirect Examples", bn: "প্রত্যক্ষ → পরোক্ষ উদাহরণ" },
        ],
        rows: [
          [
            { en: "1A. Assertive (No Listener)", bn: "১ক. Assertive (শ্রোতা নেই)" },
            "Keep 'said' (or replied / stated / added) + 'that' + S + V",
            "Riya said, \"I do not like crowded buses.\" → Riya said that she did not like crowded buses.",
          ],
          [
            { en: "1B. Assertive (With Listener)", bn: "১খ. Assertive (শ্রোতা আছে)" },
            "'said to + Obj' → 'told + Obj' (NO 'to'!) + 'that' + S + V",
            "Kabir said to me, \"You have done well.\" → Kabir told me that I had done well.",
          ],
          [
            { en: "2A. Interrogative — Yes/No (Auxiliary / Do / Does / Did)", bn: "২ক. Yes/No প্রশ্ন" },
            "'asked / inquired of / wanted to know' + IF / WHETHER (NEVER 'that'!) + S + V (drop do/does/did!) + '.'",
            "He said to me, \"Did you receive the OTP?\" → He asked me if/whether I had received the OTP. · \"Do you want tea or coffee?\" → She asked whether I wanted tea or coffee.",
          ],
          [
            { en: "2B. Interrogative — Wh-Questions (Object & Subject)", bn: "২খ. Wh-প্রশ্ন" },
            "'asked' + SAME Wh-word (NEVER 'that'!) + S + V (statement order!) + '.'",
            "She asked him, \"Where are you going now?\" → She asked him where he was going then. · \"Who broke the vase?\" → He asked who had broken the vase.",
          ],
          [
            { en: "2C. Tag Questions & Polite Question-Requests", bn: "২গ. Tag Question ও ভদ্র অনুরোধমূলক প্রশ্ন" },
            "Drop the tag (report as Yes/No!) · Polite 'Could you / Would you please...' → 'requested + Obj + to + V1'!",
            "\"You live in Debra, don't you?\" → He asked if I lived in Debra. · \"Could you please pass the salt?\" → She requested me to pass the salt.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "She asked me that where did I live? · He asked that if I was tired.",
          correct: "She asked me where I lived. · He asked if (or: whether) I was tired.",
          explanation: {
            en: "NEVER place 'that' before 'if/whether' or a Wh-word, NEVER keep 'did', NEVER invert 'was I', and ALWAYS end an indirect question with a full stop (.).",
            bn: "'if/whether' বা Wh-শব্দের আগে কখনো 'that' বসে না, 'did' বাদ যায়, Subject আগে বসে এবং শেষে দাঁড়ি (.) হয়।",
          },
        },
      ],
    },
    {
      id: "imperative-and-let-sentences",
      heading: {
        en: "4. Sentence Type 3: Imperative Sentences & All 3 Uses of 'Let'",
        bn: "৪. বাক্য-ধরন ৩: Imperative (আদেশ/অনুরোধ/নিষেধ) এবং 'Let'-এর ৩টি ভিন্ন ব্যবহার",
      },
      body: {
        en: "Imperative sentences NEVER use 'that' (except 'Let'-clauses)—instead they link with an Infinitive ('to + V1' or 'not to + V1') after a verb matching the speaker's exact tone (ordered, requested, advised, urged, warned, forbade). Master all three distinct uses of 'Let' below, especially the 'we should' vs. 'they should' pronoun rule!",
        bn: "সাধারণ Imperative বাক্যে 'that' নয়, 'to + V1' (বা 'not to + V1') বসে এবং ভাব অনুযায়ী ordered, requested, advised, warned বা forbade ব্যবহৃত হয়। পাশাপাশি 'Let'-এর ৩টি ভিন্ন ব্যবহার নিখুঁতভাবে দেখে নিন:",
      },
      table: {
        caption: {
          en: "Complete Rules for Imperatives & All 3 'Let' Structures",
          bn: "Imperative এবং ৩ প্রকার 'Let' বাক্যের সম্পূর্ণ রূপান্তর ছক",
        },
        headers: [
          { en: "Imperative / 'Let' Subtype", bn: "উপধরন" },
          { en: "Exact Formula", bn: "নির্ভুল সূত্র" },
          { en: "Direct → Indirect Examples", bn: "প্রত্যক্ষ → পরোক্ষ উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Order / Command", bn: "১. আদেশ (Order)" },
            "ordered / commanded + Obj + to + V1",
            "The captain said to the soldiers, \"March forward.\" → The captain commanded the soldiers to march forward.",
          ],
          [
            { en: "2. Request ('Please / Kindly')", bn: "২. অনুরোধ (Request)" },
            "requested + Obj + to + V1 (DROP 'please / kindly'!)",
            "She said to me, \"Please lend me your notes.\" → She requested me to lend her my notes.",
          ],
          [
            { en: "3. Advice / Urge / Warning", bn: "৩. উপদেশ / সতর্কতা" },
            "advised / urged / warned + Obj + to + V1",
            "The doctor said to him, \"Walk thirty minutes daily.\" → The doctor advised him to walk thirty minutes daily.",
          ],
          [
            { en: "4. Negative ('Do not / Never')", bn: "৪. নিষেধ ('Do not / Never')" },
            "ordered/advised/warned + Obj + NOT TO + V1  |  OR: forbade + Obj + TO + V1 (NO 'not'!)  |  'Never' → advised + Obj + never to + V1",
            "\"Don't touch the wire,\" he said. → He warned us not to touch the wire. / He forbade us to touch the wire. · \"Never tell a lie.\" → Father advised me never to tell a lie.",
          ],
          [
            { en: "5. 'Let us / Let's' (Proposal — 'we' vs. 'they'!)", bn: "৫. 'Let's' (যৌথ প্রস্তাব — we বনাম they!)" },
            "proposed / suggested + (to Obj) + that + WE/THEY + SHOULD + V1 (Use 'WE' if either speaker OR listener is 'I/me/we/us'; otherwise 'THEY'!)  |  OR: suggested + V-ing",
            "Riya said to ME, \"Let's revise.\" → Riya proposed to me that WE should revise.  ||  Riya said to KABIR, \"Let's revise.\" → Riya proposed to Kabir that THEY should revise.",
          ],
          [
            { en: "6. 'Let me / him / her / them' (Permission / Wish)", bn: "৬. 'Let me/him' (অনুমতি / ইচ্ছা)" },
            "requested/wished + (Obj) + that + S + MIGHT (be allowed to) + V1  |  OR: asked + Obj + to let + Obj + V1",
            "Kabir said to the guard, \"Let me enter.\" → Kabir requested the guard that he might be allowed to enter (or: asked the guard to let him enter).",
          ],
          [
            { en: "7. 'Let' for Supposition (Math / Logic)", bn: "৭. গাণিতিক অনুমান ('ধরি...')" },
            "supposed / assumed + Obj + to be ...",
            "The teacher said, \"Let ABC be an equilateral triangle.\" → The teacher supposed ABC to be an equilateral triangle.",
          ],
        ],
      },
    },
    {
      id: "optative-and-exclamatory-sentences",
      heading: {
        en: "5. Sentence Types 4 & 5: Optative (Wishes/Prayers) & Exclamatory (Emotions)",
        bn: "৫. বাক্য-ধরন ৪ ও ৫: Optative (ইচ্ছা/প্রার্থনা) এবং Exclamatory (বিস্ময়সূচক) বাক্যের Narration",
      },
      body: {
        en: "Optative sentences express prayers, blessings, goodwill, or strong wishes (with or without the word 'May'), while Exclamatory sentences express sudden joy, grief, praise, disgust, or wonder. In BOTH types, turn the reported clause back into normal Assertive (Subject + Verb) statement order and replace '!' with a full stop (.).",
        bn: "Optative বাক্য প্রার্থনা, আশীর্বাদ বা শুভ কামনা প্রকাশ করে (অনেক সময় 'May' উহ্য থাকে), আর Exclamatory বাক্য হঠাৎ আনন্দ, দুঃখ, প্রশংসা, ঘৃণা বা বিস্ময় প্রকাশ করে। উভয় ক্ষেত্রেই পরোক্ষ উক্তিতে সাধারণ Assertive শব্দক্রম (Subject + Verb) বসে এবং '!' বদলে দাঁড়ি (.) হয়।",
      },
      table: {
        caption: {
          en: "Complete Rules for Optative & Exclamatory Sentences (All Subtypes)",
          bn: "Optative এবং Exclamatory বাক্যের সকল উপধরনের সম্পূর্ণ রূপান্তর ছক",
        },
        headers: [
          { en: "Sentence & Subtype", bn: "বাক্যের ধরন ও উপধরন" },
          { en: "Exact Conversion Rule", bn: "নির্ভুল নিয়ম" },
          { en: "Direct → Indirect Examples", bn: "প্রত্যক্ষ → পরোক্ষ উদাহরণ" },
        ],
        rows: [
          [
            { en: "4A. Optative With 'May' (Blessing / Wish)", bn: "৪ক. 'May'-যুক্ত আশীর্বাদ / ইচ্ছা" },
            "wished + that + S + MIGHT + V1 (Drop 'to me' after 'wished' when using a 'that'-clause!)",
            "Grandma said to me, \"May you succeed in life!\" → Grandma wished that I might succeed in life.",
          ],
          [
            { en: "4B. Optative With 'God' (Prayer)", bn: "৪খ. 'God'-যুক্ত প্রার্থনা" },
            "prayed + that + God + MIGHT + V1 (Drop listener directly after 'prayed'!)",
            "Mother said to her son, \"May God bless you.\" → Mother prayed that God might bless her son.",
          ],
          [
            { en: "4C. Optative WITHOUT 'May' (Implied 'May' / 'Would that')", bn: "৪গ. 'May' উহ্য থাকলে ('Long live... / Would that...')" },
            "Supply 'might' cleanly! · 'Would that / O that / Had I' → 'wished that + S + were / had...'",
            "The crowd shouted, \"Long live our republic!\" → The crowd wished/prayed that their republic might live long. · \"Would that I were a child again!\" → He wished that he were a child again.",
          ],
          [
            { en: "4D. Optative Greetings & Farewells", bn: "৪ঘ. শুভেচ্ছা ও বিদায়" },
            "Good morning/evening/Happy Puja → 'wished + Obj + ...'  |  Good night / Goodbye / Farewell → 'bade + Obj + ...'",
            "He said to me, \"Good morning!\" → He wished me good morning. · She said to us, \"Goodbye, friends!\" → She bade her friends goodbye.",
          ],
          [
            { en: "5A. Exclamatory With Interjections (Joy, Sorrow, Disgust, Wonder)", bn: "৫ক. Interjection-যুক্ত (Hurrah, Alas, Fie, Oh)" },
            "Hurrah/Aha → exclaimed with joy · Alas/Ah → exclaimed with sorrow/grief · Fie/Ugh → exclaimed with disgust/contempt · Oh/Good heavens → exclaimed with wonder/surprise (DROP the interjection!)",
            "\"Hurrah! We have won!\" → They exclaimed with joy that they had won. · \"Alas! The old tree has fallen!\" → He exclaimed with sorrow that the old tree had fallen.",
          ],
          [
            { en: "5B. Exclamatory Praise ('Bravo! / Well done!')", bn: "৫খ. প্রশংসা ('Bravo! / Well done!')" },
            "applauded + Obj + saying that ...",
            "The coach said to Riya, \"Bravo! You played brilliantly.\" → The coach applauded Riya, saying that she had played brilliantly.",
          ],
          [
            { en: "5C. Exclamatory 'What a/an...' & 'How...' ('very' vs. 'great'!)", bn: "৫গ. 'What a...' ও 'How...' ('very' বনাম 'great'!)" },
            "Before an ADJECTIVE/ADVERB → 'very'  |  Before a BARE NOUN (no adjective!) → 'great'!  |  Supply 'it was' for elliptical phrases!",
            "\"How fast he runs!\" → He exclaimed in wonder that he ran very fast. · \"What a fool I am!\" → He exclaimed that he was a great fool. · \"What a pity!\" → She exclaimed that it was a great pity.",
          ],
        ],
      },
      note: {
        en: "Swearing & Calling Out: \"By God! I did not touch it,\" he said → 'Swearing by God, he said that he had not touched it.' Notice also: NEVER keep 'Hurrah', 'Alas', 'What', or 'How' as exclamations inside Indirect Speech!",
        bn: "শপথসূচক বাক্য ('By God!') হলে 'Swearing by God, he said that...' বসে; আর পরোক্ষ উক্তিতে কখনোই 'Hurrah', 'Alas' বা বিস্ময়সূচক 'What/How' রাখা যাবে না।",
      },
    },
    {
      id: "advanced-reporting-verbs-and-passage-narration",
      heading: {
        en: "6. C1 Reporting Verbs (Beyond 'Said') & Passage Narration Rules",
        bn: "৬. উচ্চতর Reporting Verb প্যাটার্ন এবং Passage Narration-এর বিশেষ নিয়ম",
      },
      body: {
        en: "Instead of repeating 'said... said... said...', C1 writers summarize speech concisely using expressive reporting verbs grouped by exact grammatical pattern—plus essential conventions for converting full multi-sentence dialogues (Passage Narration).",
        bn: "বারবার 'said' ব্যবহার না করে বক্তব্যের আসল ভাব অনুযায়ী নিখুঁত Reporting Verb ব্যবহার করলে ইংরেজি অনেক উন্নত শোনায়। পাশাপাশি সম্পূর্ণ সংলাপ (Passage Narration) পরিবর্তনের জরুরি নিয়মগুলো নিচে দেখুন:",
      },
      table: {
        caption: {
          en: "C1 Reporting Verb Patterns & Passage Narration Conversions",
          bn: "উচ্চতর Reporting Verb-এর গঠন এবং Passage Narration-এর বিশেষ নিয়ম",
        },
        headers: [
          { en: "Pattern / Dialogue Element", bn: "গঠন / সংলাপের উপাদান" },
          { en: "Verbs / Direct Words", bn: "Verb / প্রত্যক্ষ শব্দ" },
          { en: "Indirect Example", bn: "Indirect উদাহরণ" },
        ],
        rows: [
          [
            { en: "Pattern A: Verb + to + V1", bn: "গঠন ক: Verb + to + V1" },
            "agree, offer, promise, refuse, threaten, claim, demand",
            "\"I'll fix it tonight.\" → Kabir promised to fix it that night. · \"I won't sign.\" → She refused to sign.",
          ],
          [
            { en: "Pattern B: Verb + Object + to + V1", bn: "গঠন খ: Verb + Obj + to + V1" },
            "advise, beg, convince, encourage, invite, remind, urge, warn",
            "\"Don't forget your charger.\" → Riya reminded me to bring my charger.",
          ],
          [
            { en: "Pattern C: Verb + (Prep) + V-ing", bn: "গঠন গ: Verb + (Prep) + V-ing" },
            "admit, deny, suggest, recommend, apologize for, insist on, accuse sb of, congratulate sb on, blame sb for",
            "\"I'm sorry I arrived late.\" → He apologized for arriving late. · \"Well done on passing!\" → She congratulated me on passing.",
          ],
          [
            { en: "Passage Rule 1: 'Yes' / 'No' & 'Sir / Madam'", bn: "প্যাসেজ ১: Yes/No ও Sir/Madam" },
            "\"Yes\" / \"No\" · \"Sir / Madam\"",
            "'Yes' → replied in the affirmative (and said that...) · 'No' → replied in the negative · 'Sir/Madam' → politely / respectfully ('He respectfully asked the principal...').",
          ],
          [
            { en: "Passage Rule 2: Consecutive Sentences, Thanks & Vocatives", bn: "প্যাসেজ ২: পরপর বাক্য, ধন্যবাদ ও সম্বোধন" },
            "\"Thank you\" · \"Friends, listen!\" · 2+ sentences by same speaker",
            "thanked me · Addressing them as friends, he urged them to listen · Join same-speaker sentences cleanly with 'added that / further asked / also told'.",
          ],
        ],
      },
    },
    {
      id: "top-eight-narration-traps",
      heading: {
        en: "7. Top 8 Direct & Indirect Speech Exam Traps Audit",
        bn: "৭. Narration-এর ৮টি সবচেয়ে বড় পরীক্ষার ফাঁদ ও সমাধান",
      },
      body: {
        en: "Scan this 8-point error audit before tackling the drill—eliminating these eight habits secures top marks in both sentence-level and passage narration.",
        bn: "অনুশীলনী শুরু করার আগে নিচের ৮টি ক্লাসিক ভুল ও তাদের নির্ভুল সমাধান এক নজরে দেখে নিন:",
      },
      table: {
        caption: {
          en: "8 High-Frequency Narration Mistakes Repaired",
          bn: "Narration-এর ৮টি প্রধান ভুল ও সঠিক রূপ",
        },
        headers: [
          { en: "Trap", bn: "ফাঁদ" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          ["1. '*Told to me'", "*She told to me that she was busy.", "She told me that she was busy."],
          ["2. '*Asked that if/where'", "*He asked me that where I lived.", "He asked me where I lived."],
          ["3. Question Order in Indirect Speech", "*She asked what was my name?", "She asked what my name was."],
          ["4. Backshifting Universal Truths", "*He said that water boiled at 100°C.", "He said that water boils at 100°C."],
          ["5. Double Negative After 'Forbade'", "*Father forbade me not to go out.", "Father forbade me to go out."],
          ["6. Wrong Pronoun in 'Let's' ('we' vs. 'they')", "He said to me, \"Let's go.\" → *...that they should go.", "He proposed to me that WE should go. (Includes 'me' → 'we'!)"],
          ["7. Dropping 'to' After 'Proposed / Suggested'", "*He proposed me that we should walk.", "He proposed TO me that we should walk."],
          ["8. Keeping 'What/How' or Using 'Very' Before a Bare Noun", "*He exclaimed that he was a very fool.", "He exclaimed that he was a GREAT fool. ('very' before Adj, 'great' before bare Noun!)"],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l43-q1",
      prompt: {
        en: "Convert ALL THREE Future Tenses into Indirect Speech accurately: 'Riya said, \"By noon I will be travelling, and by 6 p.m. I will have reached Kolkata.\"'",
        bn: "Future Continuous এবং Future Perfect Tense-যুক্ত বাক্যটির সঠিক Indirect রূপ বেছে নিন:",
      },
      options: [
        "Riya said that by noon she will be travelling, and by 6 p.m. she will have reached Kolkata.",
        "Riya said that by noon she would be travelling, and by 6 p.m. she would have reached Kolkata.",
        "Riya said that by noon she was travelling, and by 6 p.m. she had reached Kolkata.",
        "Riya told that by noon she would be travelling, and by 6 p.m. she would reach Kolkata.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Future Continuous ('will be travelling') shifts to 'would be travelling', and Future Perfect ('will have reached') shifts to 'would have reached' (and 'said' without an object stays 'said', never bare '*told that').",
        bn: "Future Continuous → 'would be travelling' এবং Future Perfect → 'would have reached' (শ্রোতা না থাকায় 'said' অপরিবর্তিত থাকে)।",
      },
    },
    {
      id: "l43-q2",
      prompt: {
        en: "Apply the No-Backshift Exceptions accurately: (A) 'The astronomer said, \"Light travels faster than sound.\"' (B) 'She says, \"I have deployed the build.\"'",
        bn: "ব্যতিক্রম নিয়ম মেনে দুটি বাক্যের সঠিক Indirect জোড়া বেছে নিন:",
      },
      options: [
        "(A) ...that light traveled faster than sound.  |  (B) She says that she had deployed the build.",
        "(A) ...that light travels faster than sound.  |  (B) She says that she has deployed the build.",
        "(A) ...that light travels faster than sound.  |  (B) She said that she has deployed the build.",
        "(A) ...that light had traveled faster than sound.  |  (B) She says that she deployed the build.",
      ],
      correctIndex: 1,
      explanation: {
        en: "(A) Universal scientific truth keeps Present Simple ('travels'). (B) Present reporting verb ('says') keeps Present Perfect ('has deployed').",
        bn: "(A) চিরন্তন বৈজ্ঞানিক সত্যে 'travels' এবং (B) Reporting Verb Present ('says') হওয়ায় 'has deployed' অপরিবর্তিত থাকে।",
      },
    },
    {
      id: "l43-q3",
      prompt: {
        en: "Convert this Wh-Question into Indirect Speech accurately: 'The stationmaster said to us, \"Why did you miss the 6 a.m. express?\"'",
        bn: "Wh-প্রশ্নটির সঠিক Indirect রূপ বেছে নিন:",
      },
      options: [
        "The stationmaster asked us that why did we miss the 6 a.m. express.",
        "The stationmaster asked us why had we missed the 6 a.m. express?",
        "The stationmaster asked us why we had missed the 6 a.m. express.",
        "The stationmaster asked us why we missed the 6 a.m. express?",
      ],
      correctIndex: 2,
      explanation: {
        en: "Drop 'that' and 'did', keep statement order ('we had missed'), backshift Past Simple → Past Perfect, and end with a full stop (.).",
        bn: "'that' ও 'did' বাদ যাবে, Subject ('we') আগে বসবে, Past Perfect ('had missed') হবে এবং শেষে দাঁড়ি (.) বসবে।",
      },
    },
    {
      id: "l43-q4",
      prompt: {
        en: "Convert this Past Continuous statement accurately: 'Kabir said to me, \"I was debugging your script yesterday evening.\"'",
        bn: "Past Continuous-যুক্ত বাক্যটির সঠিক Indirect রূপ কোনটি?",
      },
      options: [
        "Kabir told me that he was debugging my script the previous evening.",
        "Kabir told me that he had been debugging my script the previous evening.",
        "Kabir told to me that he had debugged my script the previous evening.",
        "Kabir said me that he had been debugging his script yesterday evening.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Past Continuous ('was debugging') backshifts to Past Perfect Continuous ('had been debugging'), 'your' → 'my' (Object 'me'), and 'yesterday evening' → 'the previous evening'.",
        bn: "Past Continuous বদলে Past Perfect Continuous ('had been debugging') এবং 'yesterday evening' বদলে 'the previous evening' বসে।",
      },
    },
    {
      id: "l43-q5",
      prompt: {
        en: "Convert this Negative Imperative using BOTH valid reporting styles: 'The mentor said to the interns, \"Do not push untested code to main.\"'",
        bn: "না-বাচক Imperative বাক্যটির সঠিক দুটি Indirect রূপ কোন বিকল্পটিতে আছে?",
      },
      options: [
        "The mentor advised the interns not to push untested code to main.  |  The mentor forbade the interns to push untested code to main.",
        "The mentor forbade the interns not to push untested code to main.  |  The mentor told them to not push it.",
        "The mentor ordered the interns that they don't push untested code to main.",
        "The mentor warned the interns not pushing untested code to main.",
      ],
      correctIndex: 0,
      explanation: {
        en: "'advised ... not to push' OR 'forbade ... to push' (NEVER put 'not' after 'forbade'!).",
        bn: "'advised ... not to push' অথবা 'forbade ... to push' ('forbade'-এর সাথে 'not' বসে না)—দুটোই নির্ভুল।",
      },
    },
    {
      id: "l43-q6",
      prompt: {
        en: "Watch 'we should' vs. 'they should' with 'Let's'! Convert BOTH accurately: (A) 'Riya said to ME, \"Let's revise.\"' (B) 'Suman said to HIS FRIENDS, \"Let's plant fifty saplings.\"'",
        bn: "'Let's'-এ 'we should' বনাম 'they should'-এর নিয়ম মেনে সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "(A) Riya proposed to me that they should revise.  |  (B) Suman proposed to his friends that we should plant fifty saplings.",
        "(A) Riya proposed to me that we should revise.  |  (B) Suman proposed to his friends that they should plant fifty saplings.",
        "(A) Riya proposed me that we should revise.  |  (B) Suman suggested his friends to plant fifty saplings.",
        "(A) Both MUST use 'they should'.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Keep 'to' after 'proposed'. When either the speaker OR the listener is 1st person ('me'), use 'we should'; when both are 3rd person ('Suman' + 'his friends'), use 'they should'!",
        bn: "বক্তা বা শ্রোতার মধ্যে 'I/me' থাকলে 'we should', আর উভয়ই 3rd Person হলে 'they should' বসে (এবং 'proposed to'-তে 'to' অটুট থাকে)।",
      },
    },
    {
      id: "l43-q7",
      prompt: {
        en: "Convert BOTH Optative sentences (one with 'May', one with implied 'May') accurately: (A) 'Grandma said to me, \"May God protect you!\"' (B) 'The villagers shouted, \"Long live our club!\"'",
        bn: "'May'-সহ এবং 'May' উহ্য থাকা দুটি Optative বাক্যের সঠিক Indirect জোড়া কোনটি?",
      },
      options: [
        "(A) Grandma prayed that God might protect me.  |  (B) The villagers wished that their club might live long.",
        "(A) Grandma prayed me that God may protect me.  |  (B) The villagers shouted that long lived their club.",
        "(A) Grandma wished to me that God might protect me.  |  (B) The villagers wished their club to live long.",
        "(A) Grandma prayed that may God protect me.  |  (B) The villagers prayed that their club will live long.",
      ],
      correctIndex: 0,
      explanation: {
        en: "(A) 'prayed that God might protect me' (drop listener right after 'prayed'). (B) Supply 'might' in normal S + V order ('that their club might live long').",
        bn: "(A) 'prayed that God might protect me' এবং (B) উহ্য 'May' থেকে 'might' এনে 'that their club might live long'—দুটোই নির্ভুল।",
      },
    },
    {
      id: "l43-q8",
      prompt: {
        en: "Master Exclamatory 'Bravo!' AND 'What a + bare Noun' ('great' vs. 'very'): (A) 'The captain said to Kabir, \"Bravo! You saved the match.\"' (B) 'He said, \"What a fool I have been!\"'",
        bn: "'Bravo!' এবং 'What a fool!'—এই দুটি Exclamatory বাক্যের সঠিক Indirect জোড়া বেছে নিন:",
      },
      options: [
        "(A) The captain applauded Kabir, saying that he had saved the match.  |  (B) He exclaimed that he had been a great fool.",
        "(A) The captain exclaimed with bravo that he saved the match.  |  (B) He exclaimed that he had been a very fool.",
        "(A) The captain applauded to Kabir that he saved the match.  |  (B) He exclaimed what a great fool he was.",
        "(A) The captain told Kabir bravo that he had saved the match.  |  (B) He said that he was a great fool.",
      ],
      correctIndex: 0,
      explanation: {
        en: "'Bravo!' → 'applauded + Obj + saying that...'; 'What a + bare Noun (fool)' uses 'great' (never '*a very fool') + backshifted Past Perfect ('had been').",
        bn: "'Bravo!' → 'applauded Kabir, saying that...', এবং সরাসরি Noun ('fool')-এর আগে 'very' নয় 'great' ('a great fool') বসে।",
      },
    },
    {
      id: "l43-q9",
      prompt: {
        en: "Distinguish Obligation 'must' vs. Deduction 'must' in Indirect Speech: (A) 'He said, \"I must submit the report by 5.\"' (B) 'She said, \"Kabir must be exhausted after his shift.\"'",
        bn: "বাধ্যবাধকতা 'must' এবং যৌক্তিক অনুমান 'must'-এর সঠিক Indirect জোড়া কোনটি?",
      },
      options: [
        "(A) He said he had to submit the report by 5.  |  (B) She said Kabir must be exhausted after his shift.",
        "(A) He said he musted submit the report by 5.  |  (B) She said Kabir had to be exhausted.",
        "(A) He said he would submit the report by 5.  |  (B) She said Kabir had been exhausted.",
        "(A) Both MUST change to 'had to'.",
      ],
      correctIndex: 0,
      explanation: {
        en: "Obligation 'must' backshifts to 'had to', whereas logical deduction 'must' stays 'must' ('must be exhausted').",
        bn: "বাধ্যবাধকতার 'must' বদলে 'had to' হয়, কিন্তু যৌক্তিক অনুমানের 'must' অপরিবর্তিত থাকে।",
      },
    },
    {
      id: "l43-q10",
      prompt: {
        en: "Report a Polite Question-Request AND a Tag Question accurately: (A) 'She said to me, \"Could you please check this link?\"' (B) 'He said to me, \"You know Bengali, don't you?\"'",
        bn: "অনুরোধমূলক প্রশ্ন এবং Tag Question-এর সঠিক Indirect জোড়া বেছে নিন:",
      },
      options: [
        "(A) She requested me to check that link.  |  (B) He asked me if I knew Bengali.",
        "(A) She asked me if could I please check that link.  |  (B) He asked me if I knew Bengali, didn't I.",
        "(A) She requested me that I check that link.  |  (B) He asked me that whether I knew Bengali.",
        "(A) She ordered me to check that link.  |  (B) He asked me did I know Bengali.",
      ],
      correctIndex: 0,
      explanation: {
        en: "(A) Polite 'Could you please...?' reports naturally as 'requested me to + V1'. (B) Tag questions drop the tag and report as a clean Yes/No indirect question ('asked me if I knew Bengali').",
        bn: "(A) ভদ্র অনুরোধ → 'requested me to check that link', (B) Tag Question-এ Tag বাদ গিয়ে সাধারণ Yes/No প্রশ্ন ('asked me if I knew Bengali') হয়।",
      },
    },
    {
      id: "l43-q11",
      prompt: {
        en: "Apply Passage Narration & Greeting conventions accurately: (A) 'The student said, \"Sir, yes, I have completed all drills.\"' (B) 'She said to us, \"Goodbye, friends!\"'",
        bn: "Passage Narration এবং বিদায়-সম্ভাষণের সঠিক Indirect জোড়া কোনটি?",
      },
      options: [
        "(A) The student told sir yes that he had completed all drills.  |  (B) She wished her friends goodbye.",
        "(A) The student respectfully replied in the affirmative and added that he had completed all drills.  |  (B) She bade her friends goodbye.",
        "(A) The student said sir in the affirmative that he completed all drills.  |  (B) She told her friends goodbye.",
        "(A) The student asked respectfully that yes he had completed all drills.  |  (B) She wished goodbye to us.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Sir' → 'respectfully', 'Yes' → 'replied in the affirmative and added that...', and farewells ('Goodbye / Good night / Farewell') use 'bade' ('bade her friends goodbye').",
        bn: "'Sir' → 'respectfully', 'Yes' → 'replied in the affirmative', আর বিদায়ে 'bade' ('bade her friends goodbye') বসে।",
      },
    },
    {
      id: "l43-q12",
      prompt: {
        en: "Spot the ONLY Indirect Speech sentence completely free of errors:",
        bn: "নিচের কোন Indirect Speech বাক্যটিতে কোনো ভুল নেই?",
      },
      options: [
        "He warned me that not to skip the backup, and she accused me for deleting the file.",
        "The historian reminded us that Tagore won the Nobel Prize in 1913, and Aarav apologized to Meera for breaking her mug.",
        "She asked me where was the bus stand located, and he denied to touch the switch.",
        "He exclaimed with joy that hurrah they had reached the summit.",
      ],
      correctIndex: 1,
      explanation: {
        en: "A fixed historical date keeps Past Simple ('won in 1913'), and 'apologize TO someone FOR + V-ing' is spotless! Remember: 'accuse sb OF', 'deny + V-ing', and drop 'hurrah' once you write 'exclaimed with joy'.",
        bn: "ঐতিহাসিক সনে Past Simple ('won in 1913') এবং 'apologized to Meera for breaking'—দুটোই সম্পূর্ণ নির্ভুল।",
      },
    },
  ],
};
