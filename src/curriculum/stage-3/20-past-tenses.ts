import { LessonContent } from "../types";

export const lesson20: LessonContent = {
  number: "20",
  slug: "past-tenses",
  stage: "stage-3",
  cefr: "A2–B1",
  readTime: "25 min read",
  title: {
    en: "Past Tenses (All 4 Forms & Narrative Tenses)",
    bn: "অতীত কাল (Past — ৪টি ভাগ ও বর্ণনামূলক কাল)",
  },
  subtitle: {
    en: "Master all four English Past Tenses—Simple, Continuous, Perfect, and Perfect Continuous—including when vs. while, before/after & no sooner...than sequencing, meaning shifts, and how to weave Narrative Tenses smoothly in stories.",
    bn: "অতীত কালের ৪টি ভাগই সম্পূর্ণ শিখুন—Simple, Continuous, Perfect ও Perfect Continuous, when বনাম while, before/after ও no sooner...than-এর ধারাবাহিকতা, অর্থের সূক্ষ্ম পরিবর্তন এবং গল্প বলার Narrative Tense কৌশল।",
  },
  sections: [
    {
      id: "past-overview-and-matrix",
      heading: {
        en: "1. Overview of the 4 Past Tenses (+ Interactive Matrix)",
        bn: "১. এক নজরে অতীত কালের ৪টি ভাগ (ইন্টারঅ্যাক্টিভ ছকসহ)",
      },
      body: {
        en: "Every Past Tense places an event strictly BEFORE 'NOW'—disconnected from the present moment. Switch the matrix below to 'Past' to compare how each of the four aspects maps onto the past timeline.",
        bn: "অতীত কালের প্রতিটি রূপই বর্তমান সময়ের ('NOW') আগের কোনো ঘটনাকে প্রকাশ করে। নিচের ছকে 'Past' ফিল্টারে ক্লিক করে চারটি রূপের সূত্র ও টাইমলাইন দেখে নিন।",
      },
      widget: "tense-matrix",
      table: {
        caption: {
          en: "Quick Map: The 4 Past Tenses & Bengali Recognition Cues",
          bn: "এক নজরে ৪টি Past Tense ও বাংলায় চেনার উপায়",
        },
        headers: [
          { en: "Tense", bn: "কাল (Tense)" },
          { en: "Core Formula", bn: "মূল গঠন" },
          { en: "Core Idea", bn: "মূল ভাব" },
          { en: "Bengali Cue", bn: "বাংলায় চেনার উপায়" },
        ],
        rows: [
          [
            { en: "1. Past Simple", bn: "১. সাধারণ অতীত" },
            "S + V2 (or was/were)",
            { en: "Finished past event at a definite time; main story plot", bn: "অতীতে নির্দিষ্ট সময়ে ঘটে শেষ হওয়া কাজ" },
            "করলাম, করলে, করল, গিয়েছিল, পড়েছিল",
          ],
          [
            { en: "2. Past Continuous", bn: "২. ঘটমান অতীত" },
            "S + was/were + V-ing",
            { en: "In progress at a past moment; background scene", bn: "অতীতে কোনো মুহূর্তে চলমান ছিল" },
            "করছিলাম, করছিলে, করছিল, পড়ছিল",
          ],
          [
            { en: "3. Past Perfect", bn: "৩. পুরাঘটিত অতীত" },
            "S + had + V3",
            { en: "The EARLIER of two past actions ('past before the past')", bn: "অতীতের দুটি কাজের মধ্যে যেটি আগে শেষ হয়েছিল" },
            "আগেই করেছিল, আগেই চলে গিয়েছিল",
          ],
          [
            { en: "4. Past Perfect Continuous", bn: "৪. পুরাঘটিত ঘটমান অতীত" },
            "S + had been + V-ing",
            { en: "Ongoing duration leading UP TO a past moment", bn: "অতীতে কোনো ঘটনার আগে নির্দিষ্ট সময় ধরে চলছিল" },
            "ধরে / থেকে করছিল, বৃষ্টি হচ্ছিল",
          ],
        ],
      },
    },
    {
      id: "past-simple-complete",
      heading: {
        en: "2. Past Simple (Past Indefinite): All 6 Uses & Structures",
        bn: "২. Past Simple (সাধারণ অতীত): গঠন ও ৬টি সম্পূর্ণ ব্যবহার",
      },
      body: {
        en: "Past Simple is the backbone of everyday past conversation, history, biographies, and storytelling. Use V2 ONLY in affirmative statements—the moment 'did' enters for a negative or question, snap the main verb right back to bare V1! (For 'be', invert or negate 'was/were' directly without 'did'.)",
        bn: "দৈনন্দিন অতীতের কথা, ইতিহাস ও গল্প বলার মূল ভিত্তি হলো Past Simple। কেবল হ্যাঁ-বাচক বাক্যে V2 বসে—প্রশ্ন বা না-বাচক বাক্যে 'did' এলেই মূল Verb আবার V1 হয়ে যায়! ('Be' Verb-এ সরাসরি was/were বসে, 'did' লাগে না।)",
      },
      formula: "(+) S + V2   |   (−) S + did not (didn't) + V1   |   (?) Did + S + V1 ...?   ||   Be: S + was/were",
      table: {
        caption: {
          en: "All 6 Uses of Past Simple",
          bn: "Past Simple-এর ৬টি সম্পূর্ণ ব্যবহার",
        },
        headers: [
          { en: "Use", bn: "ব্যবহার" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Single Completed Action at a Definite Past Time", bn: "১. অতীতের নির্দিষ্ট সময়ে শেষ হওয়া কাজ" },
            "She submitted the PR yesterday. · India gained independence in 1947. · We met two weeks ago.",
          ],
          [
            { en: "2. Sequence of Completed Actions (Plot Beats)", bn: "২. পরপর ঘটে যাওয়া ধারাবাহিক ঘটনা" },
            "He unlocked the studio, switched on the monitor, and brewed a cup of tea.",
          ],
          [
            { en: "3. Finished Past Habits & Past States", bn: "৩. অতীতের অভ্যাস ও স্থায়ী অবস্থা (এখন আর নেই)" },
            "As a child, I walked to school every morning. · My grandfather lived in Sijgeria for seventy years.",
          ],
          [
            { en: "4. Duration Completely Closed in the Past (with 'for')", bn: "৪. অতীতেই সম্পূর্ণ শেষ হয়ে যাওয়া সময়কাল ('for')" },
            "She worked in Pune for three years before moving back. (She no longer works there — contrast Present Perfect!)",
          ],
          [
            { en: "5. Polite / Softened Present Inquiries", bn: "৫. বর্তমানের বিনয়ী অনুরোধ বা জিজ্ঞাসা" },
            "Excuse me, did you want to see the manager? · I wondered if you could spare five minutes.",
          ],
          [
            { en: "6. Unreal Present / Future (Preview: Conditionals, Wish, 'It's time')", bn: "৬. অবাস্তব বর্তমান কল্পনা (Unreal Past)" },
            "I wish I knew her phone number. · It is high time we left. · If I had a bicycle, I would cycle there.",
          ],
        ],
      },
      note: {
        en: "Classic Past Simple Signal Words: yesterday, the day before yesterday, last night/week/month/year, ... ago (two days ago), in 2020, when I was young, once, then, in those days. Whenever ANY of these closed past markers appear, use Past Simple—NEVER Present Perfect!",
        bn: "চেনার সংকেত শব্দ: yesterday, last night/week/year, ago, in 2020, once, long ago, when I was a child। এই সমাপ্ত অতীত চিহ্নগুলো থাকলে সর্বদা Past Simple বসে (কখনো Present Perfect নয়)।",
      },
    },
    {
      id: "past-continuous-and-when-while",
      heading: {
        en: "3. Past Continuous & Complete 'When' vs. 'While' vs. 'As' Rules",
        bn: "৩. Past Continuous (ঘটমান অতীত) এবং 'When', 'While' ও 'As'-এর নিয়ম",
      },
      body: {
        en: "Past Continuous captures an action mid-stream at a particular moment in the past—creating the background canvas against which shorter Past Simple events happen. Mastering how 'while', 'when', and 'as' link Past Continuous and Past Simple is essential for clean writing.",
        bn: "অতীতের কোনো নির্দিষ্ট মুহূর্তে একটি কাজ চলমান ছিল বোঝাতে Past Continuous বসে। বিশেষ করে একটি দীর্ঘ চলমান কাজের মাঝে হঠাৎ আরেকটি ছোট ঘটনা ঘটে গেলে কীভাবে 'while', 'when' এবং 'as' ব্যবহার করতে হয় তা নিচের ছকে দেখুন।",
      },
      formula: "(+) S + was / were + V-ing   |   (−) S + was / were + not + V-ing   |   (?) Was / Were + S + V-ing ...?",
      table: {
        caption: {
          en: "All 6 Uses of Past Continuous (+ When / While / As)",
          bn: "Past Continuous-এর ৬টি ব্যবহার এবং When / While / As-এর পার্থক্য",
        },
        headers: [
          { en: "Use / Connector", bn: "ব্যবহার / সংযোজক" },
          { en: "Structure & Examples", bn: "গঠন ও উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. In Progress at an Exact Past Time", bn: "১. অতীতের নির্দিষ্ট সময়ে চলছিল" },
            "At 9 p.m. last night, we were watching the match. · What were you doing at noon yesterday?",
          ],
          [
            { en: "2. Interrupted Background Action (Long + Short)", bn: "২. চলমান কাজের মাঝে হঠাৎ বাধা (দীর্ঘ + হঠাৎ ঘটনা)" },
            "I was reading (long) when the power went out (short interruption). · While she was cooking, the phone rang.",
          ],
          [
            { en: "3. Two Parallel Ongoing Actions (Simultaneous)", bn: "৩. একই সময়ে পাশাপাশি দুটি চলমান কাজ" },
            "While Aarav was sketching the diagram, Meera was writing the notes. (Both in Past Continuous!)",
          ],
          [
            { en: "4. Atmosphere & Scene-Setting in Stories", bn: "৪. গল্পের পরিবেশ ও পটভূমি বর্ণনা" },
            "A cool breeze was blowing, crickets were chirping, and mist was rising over the fields.",
          ],
          [
            { en: "5. Irritating Past Habits (+ always / constantly)", bn: "৫. অতীতের বিরক্তিকর অভ্যাস (+ always / constantly)" },
            "My old laptop was constantly freezing right before deadlines!",
          ],
          [
            { en: "6. Extra-Polite Tentative Requests", bn: "৬. অত্যন্ত বিনয়ী ও নম্র অনুরোধ" },
            "I was wondering if you could review my résumé. · I was hoping we might reschedule.",
          ],
        ],
      },
      examples: [
        {
          en: "WHILE + Long Ongoing Action (Past Continuous): 'While I was walking home, it started to pour.' (Also allows two short parallel facts or contrast: 'While I like tea, he prefers coffee.')",
          bn: "'While'-এর ঠিক পরে সাধারণত দীর্ঘ চলমান কাজ (Past Continuous) বসে।",
        },
        {
          en: "WHEN + Short Interrupting Action (Past Simple) OR Background Action: 'I was walking home when it started to pour.' / 'When I was walking home, I met Kabir.'",
          bn: "'When'-এর পরে হঠাৎ ঘটে যাওয়া ছোট কাজ (Past Simple) এবং কখনো কখনো চলমান কাজও বসতে পারে।",
        },
        {
          en: "AS + Simultaneous Gradual Change or Action: 'As the sun was setting, the sky turned crimson.' · 'Just as I stepped outside, the taxi arrived.'",
          bn: "'As' দুটি একসাথে ঘটা বা ক্রমপরিবর্তনশীল কাজ যুক্ত করে ('ঠিক যখন সূর্য অস্ত যাচ্ছিল...')।",
        },
      ],
      comparisons: [
        {
          incorrect: "When the teacher entered, the students were knowing the answer and were chatting.",
          correct: "When the teacher entered, the students already knew the answer and were chatting.",
          explanation: {
            en: "Even in the past, Stative Verbs ('know', 'understand', 'want', 'own') reject Continuous '-ing'—use Past Simple ('knew').",
            bn: "অতীতকালেও Stative Verb ('know')-এর Continuous ('*were knowing') হয় না—Past Simple ('knew') বসবে।",
          },
        },
      ],
    },
    {
      id: "past-perfect-complete",
      heading: {
        en: "4. Past Perfect ('The Past Before the Past') & All Sequencing Formulas",
        bn: "৪. Past Perfect (পুরাঘটিত অতীত) এবং ধারাবাহিকতার সকল সূত্র",
      },
      body: {
        en: "Past Perfect NEVER exists for a single isolated past action (*I had visited Kolkata yesterday is WRONG!). Its sole job is to show which of TWO past events happened FIRST (Event 1 = had + V3; Event 2 = V2). Mastering its five classic exam structures—before, after, by the time, no sooner...than, and hardly/scarcely...when—gives you total command.",
        bn: "অতীতের একটি মাত্র সাধারণ ঘটনার জন্য কখনো একা Past Perfect বসে না (*I had gone there yesterday ভুল!)। অতীতে ঘটা দুটি কাজের মধ্যে কোনটি 'আগে' শেষ হয়েছিল তা দেখাতেই Past Perfect (had + V3) এবং পরের কাজটিতে Past Simple (V2) বসে।",
      },
      formula: "(+) S + had + V3   |   (−) S + had not (hadn't) + V3   |   (?) Had + S + V3 ...?",
      table: {
        caption: {
          en: "All 7 Classic Past Perfect Structures (Must-Know Exam Formulas)",
          bn: "Past Perfect-এর ৭টি আবশ্যিক সূত্র ও উদাহরণ",
        },
        headers: [
          { en: "Structure / Connector", bn: "গঠন / সংযোজক" },
          { en: "Exact Formula", bn: "নির্ভুল সূত্র" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. BEFORE (Event 1 before Event 2)", bn: "১. BEFORE (আগে)" },
            "Past Perfect (had + V3)  +  before  +  Past Simple (V2)",
            "The train had departed before we reached the platform. · The patient had died before the doctor came.",
          ],
          [
            { en: "2. AFTER (Event 2 after Event 1)", bn: "২. AFTER (পরে)" },
            "Past Simple (V2)  +  after  +  Past Perfect (had + V3)",
            "We reached the platform after the train had departed. · She submitted the form after she had checked it twice.",
          ],
          [
            { en: "3. BY / BY THE TIME", bn: "৩. BY / BY THE TIME (ততক্ষণে)" },
            "By the time + Past Simple (V2),  S + had + V3",
            "By the time the fire engine arrived, the neighbors had put out the flames. · By 2024, he had written four apps.",
          ],
          [
            { en: "4. NO SOONER ... THAN (Immediate Sequence)", bn: "৪. NO SOONER ... THAN (হতে না হতেই)" },
            "No sooner + had + S + V3 + ... + THAN + S + V2",
            "No sooner had I stepped out than it began to pour. (NEVER use 'when' with 'No sooner'!)",
          ],
          [
            { en: "5. HARDLY / SCARCELY ... WHEN", bn: "৫. HARDLY / SCARCELY ... WHEN" },
            "Hardly / Scarcely + had + S + V3 + ... + WHEN (or before) + S + V2",
            "Hardly had the concert begun when the lights flickered. (NEVER use 'than' with 'Hardly / Scarcely'!)",
          ],
          [
            { en: "6. 'It was the first/second time...'", bn: "৬. 'It was the first/second time...'" },
            "It was the first/second time + S + had + V3",
            "It was the first time I had ever seen snow. (Compare Present: 'It is the first time I have seen snow.')",
          ],
          [
            { en: "7. Unfulfilled Past Hope / Intention", bn: "৭. অপূর্ণ অতীত আশা বা পরিকল্পনা" },
            "had hoped / had meant / had intended / had expected + to-V1",
            "I had hoped to meet you at the fair, but I caught a cold. (= I hoped, yet it didn't happen.)",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "No sooner had the bell rung when the students rushed out. · I had watched a great movie yesterday.",
          correct: "No sooner had the bell rung than the students rushed out. · I watched a great movie yesterday.",
          explanation: {
            en: "'No sooner' ALWAYS pairs with 'than' (and 'Hardly/Scarcely' pairs with 'when'). Never use Past Perfect for a single past action with 'yesterday'—use Past Simple ('watched').",
            bn: "'No sooner'-এর সাথে সবসময় 'than' (আর 'Hardly'-এর সাথে 'when') বসে। আর 'yesterday'-যুক্ত একক অতীত ঘটনায় কখনো Past Perfect নয়, Past Simple ('watched') বসে।",
          },
        },
      ],
      note: {
        en: "When is Past Perfect OPTIONAL? When 'before' or 'after' already makes the sequence crystal clear ('After she finished dinner, she read a book'), everyday English often allows Past Simple in both clauses—though in grammar exams, using 'had + V3' for the earlier action is always the gold standard. Notice also: with 'before' in the middle, 'had + V3' comes BEFORE 'before'; with 'after', 'had + V3' comes AFTER 'after'!",
        bn: "সহজ মনে রাখার কৌশল: 'before'-এর আগে (before) বসে 'had + V3', আর 'after'-এর পরে (after) বসে 'had + V3'!",
      },
    },
    {
      id: "past-perfect-continuous-complete",
      heading: {
        en: "5. Past Perfect Continuous: Duration & Cause Before a Past Moment",
        bn: "৫. Past Perfect Continuous (পুরাঘটিত ঘটমান অতীত): অতীতের আগে চলমান সময়কাল ও কারণ",
      },
      body: {
        en: "Past Perfect Continuous is the exact past mirror of Present Perfect Continuous: instead of measuring duration up to NOW, it measures how long an ongoing activity had been running UP TO A SPECIFIC PAST MOMENT—or explains visible past evidence of a recently stopped activity.",
        bn: "Present Perfect Continuous যেমন 'এখন' পর্যন্ত চলমান সময়কাল দেখায়, Past Perfect Continuous তেমনি অতীতের কোনো নির্দিষ্ট ঘটনার আগ পর্যন্ত একটি কাজ কতক্ষণ ধরে চলছিল—অথবা ঠিক তার আগে থেমে গিয়ে কী চিহ্ন রেখে গিয়েছিল—তা প্রকাশ করে।",
      },
      formula: "(+) S + had been + V-ing   |   (−) S + had not been + V-ing   |   (?) Had + S + been + V-ing ...?",
      table: {
        caption: {
          en: "The 2 Core Uses of Past Perfect Continuous (+ Stative Limit)",
          bn: "Past Perfect Continuous-এর ২টি মূল ব্যবহার ও Stative সতর্কতা",
        },
        headers: [
          { en: "Use", bn: "ব্যবহার" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Duration Leading Up to a Past Point (for / since + before / when)", bn: "১. অতীতের কোনো ঘটনার আগে নির্দিষ্ট সময় ধরে চলছিল" },
            "We had been waiting at Debra station for forty minutes when the express finally arrived. · She had been teaching since 2015 before she became principal in 2023.",
          ],
          [
            { en: "2. Visible Cause / Evidence of a Past Result", bn: "২. অতীতে কোনো ফলাফলের দৃশ্যমান কারণ" },
            "When I woke up, the courtyard was flooded—it had been raining all night. · His hands were dusty because he had been cleaning the attic.",
          ],
          [
            { en: "3. Stative Verbs & Completed Counts → Switch to Past Perfect Simple!", bn: "৩. Stative Verb ও সংখ্যার ক্ষেত্রে Past Perfect Simple বসবে!" },
            "We had known each other for ten years before we started the company (NOT *had been knowing). · By 5 p.m., she had written four essays (NOT *had been writing four essays).",
          ],
        ],
      },
    },
    {
      id: "dramatic-past-contrasts",
      heading: {
        en: "6. Deep Contrasts: How Changing One Past Tense Changes the Entire Timeline",
        bn: "৬. সূক্ষ্ম পার্থক্য: একটি Past Tense বদলালে পুরো ঘটনার ক্রম কীভাবে পাল্টে যায়",
      },
      body: {
        en: "Look closely at the three sentences below—all share the exact same words except the verb tense, yet each describes a completely different real-world event!",
        bn: "নিচের তিনটি বাক্যের পার্থক্য দেখুন—সব শব্দ একই, শুধু Tense বদলে যাওয়ায় প্রতিটি বাক্যের অর্থ ও ঘটনার সময়ক্রম সম্পূর্ণ পাল্টে গেছে!",
      },
      table: {
        caption: {
          en: "Meaning-Shift Showdown Across All 4 Past Tenses",
          bn: "৪টি Past Tense-এর অর্থগত পার্থক্যের তুলনামূলক ছক",
        },
        headers: [
          { en: "Sentence", bn: "বাক্য" },
          { en: "Exact Timeline & Meaning", bn: "সঠিক সময়ক্রম ও অর্থ" },
        ],
        rows: [
          [
            "1. When I arrived, Kabir left.",
            { en: "First I arrived → THEN Kabir left (Past Simple + Past Simple = sequential).", bn: "আগে আমি পৌঁছালাম → তারপর কবির চলে গেল (পরপর দুটি ঘটনা)।" },
          ],
          [
            "2. When I arrived, Kabir was leaving.",
            { en: "Kabir was ALREADY in the middle of walking out the door at the exact moment I arrived (overlap).", bn: "আমি পৌঁছানোর ঠিক মুহূর্তে কবির বেরিয়ে যাচ্ছিল (দেখা হলো দরজায়)।" },
          ],
          [
            "3. When I arrived, Kabir had left.",
            { en: "Kabir left BEFORE I arrived—I missed him completely!", bn: "আমি পৌঁছানোর আগেই কবির চলে গিয়েছিল—আমার সাথে দেখাই হলো না!" },
          ],
          [
            "4. When I arrived, Kabir had been waiting for an hour.",
            { en: "Kabir started waiting 60 minutes earlier and was still waiting up to the moment I arrived (focus on duration).", bn: "আমি পৌঁছানোর আগ পর্যন্ত কবির পুরো এক ঘণ্টা ধরে অপেক্ষা করছিল।" },
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "When the power failed, I was coding for three hours.",
          correct: "When the power failed, I had been coding for three hours. (Without duration: 'When the power failed, I was coding.')",
          explanation: {
            en: "Past Continuous shows what was happening AT that instant ('was coding'); the moment you add a duration up to that past point ('for three hours'), switch to Past Perfect Continuous ('had been coding')!",
            bn: "শুধু ওই মুহূর্তের কাজ বোঝালে Past Continuous ('was coding'), কিন্তু সময়কাল ('for three hours') যোগ হলেই Past Perfect Continuous ('had been coding') বসবে।",
          },
        },
      ],
    },
    {
      id: "narrative-tenses-storytelling",
      heading: {
        en: "7. Weaving Narrative Tenses Together (Annotated Storytelling Blueprint)",
        bn: "৭. গল্প ও বিবরণে ৪টি Past Tense একসাথে ব্যবহারের কৌশল (Narrative Tenses)",
      },
      body: {
        en: "Great writers never tell an entire story in flat Past Simple sentences. Instead, they combine all four Past Tenses like camera angles: Past Continuous paints the atmosphere, Past Perfect & Past Perfect Continuous supply flashbacks and prior buildup, and Past Simple drives the main action forward.",
        bn: "চমৎকার গল্প বা অভিজ্ঞতা লিখতে শুধু Past Simple যথেষ্ট নয়—ভালো লেখকরা সিনেমার ক্যামেরার মতো চারটি Past Tense একসাথে বোনেন: Past Continuous দিয়ে পরিবেশ আঁকেন, Past Perfect ও Past Perfect Continuous দিয়ে পূর্বের পটভূমি দেন, আর Past Simple দিয়ে মূল ঘটনা এগিয়ে নেন।",
      },
      examples: [
        {
          en: "[Scene — Past Cont.]: Dusk was settling over Debra, and warm lights were flickering on along the lane.",
          bn: "[পরিবেশ — Past Continuous]: ডেবরার আকাশে সন্ধ্যা নামছিল এবং গলির ধারে আলো জ্বলে উঠছিল।",
        },
        {
          en: "[Prior Duration — Past Perf. Cont.]: Riya had been cycling against a sharp autumn wind for nearly an hour, so her shoulders ached.",
          bn: "[আগের সময়কাল — Past Perfect Continuous]: রিয়া প্রায় এক ঘণ্টা ধরে শরতের ঝোড়ো বাতাসের বিপরীতে সাইকেল চালাচ্ছিল, তাই তার কাঁধে ব্যথা হচ্ছিল।",
        },
        {
          en: "[Earlier Flashback — Past Perf.]: Earlier that afternoon, she had promised her grandmother that she would bring fresh jaggery before sunset.",
          bn: "[পূর্বের ঘটনা — Past Perfect]: সেদিন বিকেলেই সে ঠাকুমাকে কথা দিয়েছিল যে সূর্যাস্তের আগে নতুন গুড় নিয়ে ফিরবে।",
        },
        {
          en: "[Main Plot Beats — Past Simple]: Suddenly, the chain slipped off the sprocket. She braked, stepped onto the grass, and fixed it within two minutes.",
          bn: "[মূল ঘটনা — Past Simple]: হঠাৎ চেইনটা খুলে গেল। সে ব্রেক কষল, ঘাসের ওপর নামল এবং দুই মিনিটের মধ্যেই সেটি ঠিক করে ফেলল।",
        },
      ],
      note: {
        en: "Writing Rule of Thumb: Use Past Simple for 70% of your narrative (what happened next), Past Continuous for 15% (what was happening around it), and Past Perfect / Past Perfect Continuous for 15% (what had happened earlier to explain why).",
        bn: "লেখার চমৎকার অনুপাত: গল্পের মূল ধারায় Past Simple, পটভূমি বা দৃশ্যপটে Past Continuous, এবং ফ্ল্যাশব্যাক বা পূর্ব-কারণ বোঝাতে Past Perfect / Past Perfect Continuous ব্যবহার করুন।",
      },
    },
  ],
  drill: [
    {
      id: "l20-q1",
      prompt: {
        en: "Choose the correct sequence using 'before': 'The audience ___ their seats before the curtain ___.'",
        bn: "'Before'-এর সঠিক নিয়ম অনুযায়ী শূন্যস্থান পূরণ করুন: 'The audience ___ their seats before the curtain ___.'",
      },
      options: [
        "took / had risen",
        "had taken / rose",
        "have taken / rose",
        "were taking / had risen",
      ],
      correctIndex: 1,
      explanation: {
        en: "Event 1 (taking seats) comes BEFORE 'before' in Past Perfect ('had taken'), and Event 2 (curtain rising) comes AFTER 'before' in Past Simple ('rose').",
        bn: "'Before'-এর আগে প্রথম কাজটিতে Past Perfect ('had taken') এবং পরে দ্বিতীয় কাজটিতে Past Simple ('rose') বসে।",
      },
    },
    {
      id: "l20-q2",
      prompt: {
        en: "Choose the correct sequence using 'after': 'She ___ the email after she ___ every attachment twice.'",
        bn: "'After'-এর সঠিক নিয়ম অনুযায়ী শূন্যস্থান পূরণ করুন: 'She ___ the email after she ___ every attachment twice.'",
      },
      options: [
        "had sent / checked",
        "sent / had checked",
        "was sending / checked",
        "has sent / had checked",
      ],
      correctIndex: 1,
      explanation: {
        en: "With 'after', the earlier action sits AFTER 'after' in Past Perfect ('had checked'), while the later action takes Past Simple ('sent').",
        bn: "'After'-এর পরে প্রথম সম্পন্ন কাজটিতে Past Perfect ('had checked') এবং আগে দ্বিতীয় কাজটিতে Past Simple ('sent') বসে।",
      },
    },
    {
      id: "l20-q3",
      prompt: {
        en: "Complete BOTH correlative Past Perfect structures accurately: 'No sooner had the train stopped ___ passengers hurried out; hardly had they reached the gate ___ the announcement echoed.'",
        bn: "সঠিক সংযোজক জোড়াটি বেছে নিন: 'No sooner had the train stopped ___ passengers hurried out; hardly had they reached the gate ___ the announcement echoed.'",
      },
      options: [
        "when / than",
        "than / when",
        "then / when",
        "than / than",
      ],
      correctIndex: 1,
      explanation: {
        en: "'No sooner' ALWAYS pairs with 'than' (not 'then' or 'when'), and 'Hardly / Scarcely' pairs with 'when' (or 'before').",
        bn: "'No sooner'-এর সাথে সবসময় 'than' এবং 'Hardly / Scarcely'-এর সাথে 'when' বসে।",
      },
    },
    {
      id: "l20-q4",
      prompt: {
        en: "Which sentence means 'I completely MISSED meeting Kabir because he left earlier'?",
        bn: "কোন বাক্যটির অর্থ 'আমি পৌঁছানোর আগেই কবির চলে গিয়েছিল, তাই আমার সাথে তার দেখা হয়নি'?",
      },
      options: [
        "When I reached the café, Kabir left.",
        "When I reached the café, Kabir was leaving.",
        "When I reached the café, Kabir had left.",
        "When I reached the café, Kabir was going to leave.",
      ],
      correctIndex: 2,
      explanation: {
        en: "Past Perfect ('had left') places Kabir's departure strictly BEFORE your arrival.",
        bn: "Past Perfect ('had left') বোঝায় কবিরের চলে যাওয়া আমার পৌঁছানোর আগেই সম্পন্ন হয়েছিল।",
      },
    },
    {
      id: "l20-q5",
      prompt: {
        en: "Choose the ONLY grammatically correct sentence for a single completed event yesterday:",
        bn: "গতকাল ঘটা একটি মাত্র সাধারণ ঘটনার জন্য কোন বাক্যটি একমাত্র সঠিক?",
      },
      options: [
        "I had met my old schoolteacher yesterday afternoon.",
        "I have met my old schoolteacher yesterday afternoon.",
        "I met my old schoolteacher yesterday afternoon.",
        "I had been meeting my old schoolteacher yesterday afternoon.",
      ],
      correctIndex: 2,
      explanation: {
        en: "Never use Past Perfect or Present Perfect for a single isolated event with 'yesterday'—use Past Simple ('met').",
        bn: "'Yesterday'-যুক্ত একটি মাত্র অতীত ঘটনার জন্য কখনো Past Perfect বা Present Perfect নয়, Past Simple ('met') বসে।",
      },
    },
    {
      id: "l20-q6",
      prompt: {
        en: "Contrast Past Continuous vs. Past Perfect Continuous accurately: 'When the lights went out at 10 p.m., we ___ chess, and we ___ for nearly two hours.'",
        bn: "সঠিক জোড়াটি বেছে নিন: 'When the lights went out at 10 p.m., we ___ chess, and we ___ for nearly two hours.'",
      },
      options: [
        "had been playing / were playing",
        "were playing / had been playing",
        "played / were playing",
        "were playing / have been playing",
      ],
      correctIndex: 1,
      explanation: {
        en: "Action in progress at that instant → Past Continuous ('were playing'); duration leading up to that past moment ('for nearly two hours') → Past Perfect Continuous ('had been playing').",
        bn: "ওই মুহূর্তে চলমান কাজ → 'were playing', আর দুই ঘণ্টা ধরে চলার সময়কাল → 'had been playing'।",
      },
    },
    {
      id: "l20-q7",
      prompt: {
        en: "Watch the Stative Verb! Fill in the blank: 'Before they launched the studio in 2025, Suman and Kabir ___ each other for six years.'",
        bn: "Stative Verb-এর নিয়ম মেনে শূন্যস্থান পূরণ করুন: 'Before they launched the studio in 2025, Suman and Kabir ___ each other for six years.'",
      },
      options: [
        "had been knowing",
        "were knowing",
        "had known",
        "have known",
      ],
      correctIndex: 2,
      explanation: {
        en: "'Know' is a stative verb and cannot take '-ing', so duration up to a past event uses Past Perfect Simple ('had known').",
        bn: "'Know' Stative Verb হওয়ায় 'had been knowing' ভুল—অতীতের আগের সময়কালে Past Perfect Simple ('had known') বসবে।",
      },
    },
    {
      id: "l20-q8",
      prompt: {
        en: "Fill in the blank for two parallel actions happening simultaneously in the past: 'While the potter ___ the clay, his assistant ___ the kiln.'",
        bn: "অতীতে একই সময়ে পাশাপাশি দুটি চলমান কাজের সঠিক জোড়া বেছে নিন: 'While the potter ___ the clay, his assistant ___ the kiln.'",
      },
      options: [
        "shaped / was heating",
        "was shaping / was heating",
        "had shaped / heated",
        "was shaping / had heated",
      ],
      correctIndex: 1,
      explanation: {
        en: "Two simultaneous ongoing past activities linked by 'while' both take Past Continuous ('was shaping ... was heating').",
        bn: "'While' দিয়ে যুক্ত দুটি সমান্তরাল চলমান অতীত কাজে উভয় অংশেই Past Continuous বসে।",
      },
    },
    {
      id: "l20-q9",
      prompt: {
        en: "Complete the past 'first time' structure accurately: 'Last winter was the first time Meera ___ snowfall in person.'",
        bn: "অতীতকালের 'first time' গঠনে সঠিক Verb বেছে নিন: 'Last winter was the first time Meera ___ snowfall in person.'",
      },
      options: [
        "saw",
        "has seen",
        "had seen",
        "was seeing",
      ],
      correctIndex: 2,
      explanation: {
        en: "'It IS the first time + Present Perfect' shifts to 'It WAS the first time + Past Perfect' ('had seen') in the past.",
        bn: "'It was the first time...'-এর পরে সবসময় Past Perfect ('had seen') বসে।",
      },
    },
    {
      id: "l20-q10",
      prompt: {
        en: "Choose the sentence that explains visible PAST evidence of an activity that had just stopped:",
        bn: "অতীতে ঠিক তার আগে থেমে যাওয়া কাজের দৃশ্যমান ফলাফল ব্যাখ্যা করতে কোন বাক্যটি সবচেয়ে নিখুঁত?",
      },
      options: [
        "His shoes were muddy because he had been walking through the paddy fields.",
        "His shoes were muddy because he walked through the paddy fields now.",
        "His shoes were muddy because he has been walking through the paddy fields.",
        "His shoes were muddy because he walks through the paddy fields.",
      ],
      correctIndex: 0,
      explanation: {
        en: "Past result ('were muddy') + prior ongoing cause → Past Perfect Continuous ('had been walking').",
        bn: "অতীতের দৃশ্যমান ফলাফল ('were muddy')-এর পূর্ববর্তী চলমান কারণ বোঝাতে Past Perfect Continuous ('had been walking') বসে।",
      },
    },
    {
      id: "l20-q11",
      prompt: {
        en: "Which option correctly uses 'By the time' with past events?",
        bn: "'By the time'-এর সঠিক অতীত ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "By the time we had reached the hall, the keynote ended.",
        "By the time we reached the hall, the keynote had already ended.",
        "By the time we reach the hall, the keynote had already ended.",
        "By the time we were reaching the hall, the keynote has ended.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Follow the formula: 'By the time + Past Simple (reached), S + Past Perfect (had already ended)'.",
        bn: "সঠিক সূত্র: 'By the time + Past Simple ('reached'), S + Past Perfect ('had already ended')'।",
      },
    },
    {
      id: "l20-q12",
      prompt: {
        en: "Spot the ONLY sentence completely free of Past Tense errors:",
        bn: "নিচের কোন বাক্যটিতে Past Tense-এর কোনো ভুল নেই?",
      },
      options: [
        "Did you saw how quickly the storm passed?",
        "By 6 p.m., she had been writing five complete reports.",
        "I had intended to visit Debra last Sunday, but heavy rain delayed my trip.",
        "When I arrived home, my brother was already eating all the mangoes—none were left!",
      ],
      correctIndex: 2,
      explanation: {
        en: "'Had intended to...' cleanly expresses an unfulfilled past plan. The others should be 'Did you see', 'had written five complete reports' (completed count), and 'had already eaten' (none left).",
        bn: "অপূর্ণ অতীত পরিকল্পনা বোঝাতে 'had intended to...' সম্পূর্ণ সঠিক। বাকিগুলোতে 'Did you see', 'had written' (সম্পন্ন সংখ্যা) এবং 'had already eaten' হওয়া উচিত ছিল।",
      },
    },
  ],
};
