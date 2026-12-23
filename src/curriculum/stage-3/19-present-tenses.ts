import { LessonContent } from "../types";

export const lesson19: LessonContent = {
  number: "19",
  slug: "present-tenses",
  stage: "stage-3",
  cefr: "A2–B1",
  readTime: "24 min read",
  title: {
    en: "Present Tenses (All 4 Forms)",
    bn: "বর্তমান কাল (Present — ৪টি ভাগ)",
  },
  subtitle: {
    en: "Master every aspect of the English Present—Simple, Continuous, Perfect, and Perfect Continuous—including timetables, future time clauses, been vs. gone, already/yet/still, for vs. since, and how to choose accurately between all four.",
    bn: "ইংরেজি বর্তমান কালের ৪টি ভাগই খুঁটিনাটিসহ সম্পূর্ণ শিখুন—Simple, Continuous, Perfect ও Perfect Continuous, সময়সূচি ও ভবিষ্যৎ ব্যবহার, been বনাম gone, already/yet/still, for বনাম since এবং চারটি রূপের সূক্ষ্ম পার্থক্য।",
  },
  sections: [
    {
      id: "present-overview-and-matrix",
      heading: {
        en: "1. What Is Tense & Aspect? (+ Interactive 12-Tense Matrix)",
        bn: "১. Tense ও Aspect কী? (ইন্টারঅ্যাক্টিভ ১২-Tense ছকসহ)",
      },
      body: {
        en: "Tense shows WHEN an action happens (Past, Present, Future), while Aspect shows HOW the speaker views it across time (habit/fact, ongoing in progress, completed with present link, or ongoing duration). Click the 'Present' filter in the interactive matrix below to inspect all four Present Tenses visually before diving into every rule.",
        bn: "Tense বোঝায় কাজটি 'কখন' ঘটে (অতীত, বর্তমান, ভবিষ্যৎ), আর Aspect বোঝায় কাজটির 'অবস্থা' কী (অভ্যাস/সত্য, চলমান, সম্পন্ন হয়ে ফল বর্তমান, নাকি নির্দিষ্ট সময় ধরে চলমান)। নিচের ইন্টারঅ্যাক্টিভ ছকে 'Present' ফিল্টারে ক্লিক করে বর্তমান কালের ৪টি রূপ এক নজরে দেখে নিন।",
      },
      widget: "tense-matrix",
      table: {
        caption: {
          en: "Quick Map: The 4 Present Tenses & Bengali Recognition Cues",
          bn: "এক নজরে ৪টি Present Tense ও বাংলায় চেনার উপায়",
        },
        headers: [
          { en: "Tense", bn: "কাল (Tense)" },
          { en: "Core Formula", bn: "মূল গঠন" },
          { en: "Core Idea", bn: "মূল ভাব" },
          { en: "Bengali Cue", bn: "বাংলায় চেনার উপায়" },
        ],
        rows: [
          [
            { en: "1. Present Simple", bn: "১. সাধারণ বর্তমান" },
            "S + V1 / V5 (-s/-es)",
            { en: "Habits, facts, routines, timetables", bn: "অভ্যাস, চিরন্তন সত্য, নিয়মিত কাজ" },
            "করি, করো, করে, যায়, পড়ে",
          ],
          [
            { en: "2. Present Continuous", bn: "২. ঘটমান বর্তমান" },
            "S + am/is/are + V-ing",
            { en: "Happening right now, temporary, arranged near future", bn: "এই মুহূর্তে চলছে বা সাময়িকভাবে চলছে" },
            "করছি, করছ, করছে, যাচ্ছে, পড়ছে",
          ],
          [
            { en: "3. Present Perfect", bn: "৩. পুরাঘটিত বর্তমান" },
            "S + have/has + V3",
            { en: "Completed with present result, life experience, unfinished time", bn: "এইমাত্র শেষ হয়েছে বা ফল এখনো বর্তমান" },
            "করেছি, করেছ, করেছে, গিয়েছি, পড়েছি",
          ],
          [
            { en: "4. Present Perfect Continuous", bn: "৪. পুরাঘটিত ঘটমান বর্তমান" },
            "S + have/has been + V-ing",
            { en: "Started in the past and STILL continuing (duration!)", bn: "অতীত থেকে শুরু হয়ে নির্দিষ্ট সময় ধরে এখনো চলছে" },
            "ধরে / থেকে করছি, পড়ছে, বৃষ্টি হচ্ছে",
          ],
        ],
      },
    },
    {
      id: "present-simple-complete",
      heading: {
        en: "2. Present Simple (Present Indefinite): All 7 Uses & Structures",
        bn: "২. Present Simple (সাধারণ বর্তমান): গঠন ও ৭টি সম্পূর্ণ ব্যবহার",
      },
      body: {
        en: "Despite its name, Present Simple rarely describes an action happening at this exact second—instead, it describes permanent truths, repeated habits, schedules, and rules. Remember: ONLY 3rd-Person Singular affirmative statements take '-s/-es' (V5); negatives and questions use 'do / does + V1'.",
        bn: "নাম Present Simple হলেও এটি সাধারণত 'এই মুহূর্তে ঘটছে' এমন কাজ বোঝায় না—বরং চিরন্তন সত্য, অভ্যাস, স্থায়ী অবস্থা ও নির্ধারিত সময়সূচি বোঝায়। মনে রাখুন: কেবল হ্যাঁ-বাচক বাক্যে He/She/It/একবচন কর্তার সাথে Verb-এ '-s/-es' (V5) বসে; প্রশ্ন ও না-বাচকে 'do / does + V1' বসে।",
      },
      formula: "(+) S + V1 / V5   |   (−) S + do/does + not + V1   |   (?) Do/Does + S + V1 ...?",
      table: {
        caption: {
          en: "All 7 Uses of Present Simple (Basic to Advanced)",
          bn: "Present Simple-এর ৭টি সম্পূর্ণ ব্যবহার",
        },
        headers: [
          { en: "Use", bn: "ব্যবহার" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Habits, Routines & Repeated Actions", bn: "১. অভ্যাস ও নিয়মিত কাজ" },
            "I wake up at 6 a.m. · She practices coding every evening. · They seldom eat fast food.",
          ],
          [
            { en: "2. Universal Truths, Scientific Laws & Proverbs", bn: "২. চিরন্তন সত্য, বৈজ্ঞানিক নিয়ম ও প্রবাদ" },
            "The earth revolves around the sun. · Water boils at 100°C. · Slow and steady wins the race.",
          ],
          [
            { en: "3. Permanent Situations & Stative Verbs", bn: "৩. স্থায়ী অবস্থা ও Stative Verb" },
            "He lives in Paschim Medinipur. · This laptop belongs to me. · I understand the concept now.",
          ],
          [
            { en: "4. Fixed Timetables & Official Schedules (Future Meaning!)", bn: "৪. নির্ধারিত সময়সূচি (ভবিষ্যৎ অর্থে!)" },
            "The Howrah local departs at 7:15 a.m. tomorrow. · Our semester exam begins next Monday.",
          ],
          [
            { en: "5. Live Sports Commentary, Demonstrations & Instructions", bn: "৫. খেলার ধারাভাষ্য ও রান্না/নির্দেশনা" },
            "Kohli steps out and drives the ball past cover! · First, you boil the water and add tea leaves.",
          ],
          [
            { en: "6. Historic Present (Newspaper Headlines, Book/Film Plots, Quotes)", bn: "৬. সংবাদপত্রের শিরোনাম, গল্পের সারসংক্ষেপ ও উদ্ধৃতি" },
            "ISRO launches new weather satellite. · In 'Gora', Tagore explores identity and nationalism. · Keats says, 'A thing of beauty is a joy forever.'",
          ],
          [
            { en: "7. Future Time & Conditional Clauses (NEVER use 'will' here!)", bn: "৭. ভবিষ্যৎ সময় বা শর্তযুক্ত ক্লজে ('will' নিষিদ্ধ!)" },
            "Call me as soon as you reach Debra. (NOT *will reach) · We will start when she arrives. · If it rains, we will stay indoors.",
          ],
        ],
      },
      note: {
        en: "Common Signal Words: always, usually, often, frequently, sometimes, occasionally, rarely, seldom, never, every day/week/year, on Mondays, once/twice a week, generally, normally.",
        bn: "চেনার সংকেত শব্দ: always, usually, often, sometimes, rarely, seldom, never, every day, daily, regularly, generally, on Sundays।",
      },
    },
    {
      id: "present-continuous-complete",
      heading: {
        en: "3. Present Continuous (Progressive): All 6 Uses & The 'Always' Nuance",
        bn: "৩. Present Continuous (ঘটমান বর্তমান): গঠন ও ৬টি সম্পূর্ণ ব্যবহার",
      },
      body: {
        en: "Present Continuous paints an action as TEMPORARY and IN PROGRESS around now—like a video clip paused in the middle. Beyond actions happening at the exact moment of speaking, it also handles ongoing temporary phases, changing trends, confirmed personal future plans, and irritated complaints.",
        bn: "Present Continuous কোনো কাজকে সাময়িক ও চলমান অবস্থায় দেখায়। শুধু 'ঠিক এখন ঘটছে' এমন কাজই নয়—বরং সাম্প্রতিক সাময়িক কাজ, ক্রমপরিবর্তনশীল অবস্থা, নিশ্চিত ভবিষ্যৎ পরিকল্পনা এবং বিরক্তিকর অভ্যাস বোঝাতেও এটি ব্যবহৃত হয়।",
      },
      formula: "(+) S + am / is / are + V-ing   |   (−) S + am / is / are + not + V-ing   |   (?) Am / Is / Are + S + V-ing ...?",
      table: {
        caption: {
          en: "All 6 Uses of Present Continuous",
          bn: "Present Continuous-এর ৬টি সম্পূর্ণ ব্যবহার",
        },
        headers: [
          { en: "Use", bn: "ব্যবহার" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Action Happening Right Now (At Speech Moment)", bn: "১. ঠিক এই মুহূর্তে ঘটমান কাজ" },
            "Listen—someone is knocking at the door. · Look! It is starting to drizzle.",
          ],
          [
            { en: "2. Temporary Activity Around Now (Not Necessarily This Second)", bn: "২. বর্তমানে সাময়িকভাবে চলছে এমন কাজ" },
            "I am reading Bibhutibhushan's 'Aranyak' this month. · She is staying with her aunt until her flat is painted.",
          ],
          [
            { en: "3. Changing, Developing or Trending Situations", bn: "৩. ক্রমপরিবর্তনশীল পরিস্থিতি বা প্রবণতা" },
            "The days are getting shorter. · Your English is improving rapidly. · Fuel prices are rising again.",
          ],
          [
            { en: "4. Definite Personal Future Arrangements (With Time Marker)", bn: "৪. নিশ্চিত ব্যক্তিগত ভবিষ্যৎ পরিকল্পনা" },
            "We are meeting the client at 4 p.m. tomorrow. · I am flying to Delhi next Friday. (Tickets/time already fixed!)",
          ],
          [
            { en: "5. Annoying / Surprising Repeated Habits (+ always / constantly / forever)", bn: "৫. বিরক্তিকর বা অতিরিক্ত পুনরাবৃত্তি (+ always / constantly)" },
            "He is always losing his keys! · You are constantly interrupting me! (Compare neutral fact: 'He always wakes up at 6.')",
          ],
          [
            { en: "6. Temporary Unusual Behavior ('be + being + Adj')", bn: "৬. সাময়িক অস্বাভাবিক আচরণ ('be being + Adj')" },
            "Why are you being so stubborn today? (Normally you are cooperative — only works with controllable behavior adjectives, NEVER '*is being tall/hungry'!)",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "She is knowing three languages, and I am preferring coffee right now.",
          correct: "She knows three languages, and I prefer coffee right now.",
          explanation: {
            en: "Remember Stative Verbs (Lesson 12): mental/possession/preference verbs like 'know', 'prefer', 'belong', 'own', 'contain', and 'understand' stay in Present Simple even when referring to right now.",
            bn: "Stative Verb ('know', 'prefer', 'belong', 'understand') 'এই মুহূর্তে' বোঝালেও Present Continuous হয় না—সবসময় Present Simple বসে।",
          },
        },
      ],
    },
    {
      id: "present-perfect-complete",
      heading: {
        en: "4. Present Perfect: The Bridge Between Past & Now (+ Been vs. Gone & Adverbs)",
        bn: "৪. Present Perfect (পুরাঘটিত বর্তমান): অতীত ও বর্তমানের সেতু (Been বনাম Gone ও Adverb)",
      },
      body: {
        en: "Present Perfect is NOT a past tense—it is a PRESENT tense that links a past event to the PRESENT moment (through its result now, life experience up to now, or an unfinished time period). Whenever a CLOSED, finished past timestamp appears ('yesterday', 'last week', 'in 2020', 'two hours ago'), Present Perfect is FORBIDDEN—you must switch to Past Simple!",
        bn: "Present Perfect আসলে অতীত কাল নয়—এটি একটি বর্তমান কাল যা অতীতের কোনো কাজকে বর্তমানের সাথে যুক্ত করে (বর্তমান ফলাফল, এ পর্যন্ত জীবনের অভিজ্ঞতা বা অসমাপ্ত সময়কাল)। মনে রাখবেন: কোনো নির্দিষ্ট সমাপ্ত অতীত সময় ('yesterday', 'last night', 'in 2022', 'ago') উল্লেখ থাকলে কখনো Present Perfect বসে না—তখন Past Simple বসে!",
      },
      formula: "(+) S + have / has + V3   |   (−) S + have / has + not + V3   |   (?) Have / Has + S + V3 ...?",
      table: {
        caption: {
          en: "All 6 Core Uses of Present Perfect",
          bn: "Present Perfect-এর ৬টি প্রধান ব্যবহার",
        },
        headers: [
          { en: "Use", bn: "ব্যবহার" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Past Action with Visible PRESENT Result", bn: "১. কাজ শেষ, কিন্তু ফল এখনো বর্তমান" },
            "I have lost my wallet. (= I still don't have it now.) · Someone has broken the mug. (= Look at the pieces now.)",
          ],
          [
            { en: "2. Life Experience (Up to Now — No Specific Past Date)", bn: "২. জীবনের অভিজ্ঞতা (কবে ঘটেছে তা উল্লেখ নেই)" },
            "Have you ever visited Darjeeling? · I have never seen snow. · She has read 'Byomkesh' twice.",
          ],
          [
            { en: "3. Recent News & Announcements (just / already / recently)", bn: "৩. সাম্প্রতিক খবর বা এইমাত্র শেষ হওয়া কাজ" },
            "The train has just arrived. · Scientists have discovered a new exoplanet.",
          ],
          [
            { en: "4. Unfinished Time Period (today, this week, this year, so far, up to now)", bn: "৪. অসমাপ্ত সময়কাল (today, this week, so far)" },
            "We have published three lessons this week. (The week is still open!) · She has drunk two cups of tea today.",
          ],
          [
            { en: "5. State Continuing From Past to Present (Stative Verbs + for/since)", bn: "৫. অতীত থেকে বর্তমান পর্যন্ত চলমান অবস্থা (Stative Verb)" },
            "I have known Kabir since 2019. (NOT *I know Kabir since 2019 / *I have been knowing!) · She has owned this studio for five years.",
          ],
          [
            { en: "6. 'It is the first / second / only time...' + Present Perfect", bn: "৬. 'It is the first/second time...' গঠন" },
            "It is the first time I have driven on a highway. (NOT *I drive / *I am driving!) · This is the best mango I have ever tasted.",
          ],
        ],
      },
      examples: [
        {
          en: "BEEN TO vs. GONE TO: 'Riya has been to Sikkim.' (= She visited Sikkim and RETURNED — she is back here now.)  VS.  'Riya has gone to Sikkim.' (= She went to Sikkim and is STILL THERE or on her way now!)",
          bn: "'has been to' = গিয়ে ঘুরে চলে এসেছে (এখন এখানে আছে); 'has gone to' = চলে গেছে এবং এখনো সেখানেই আছে (ফিরে আসেনি)!",
        },
        {
          en: "JUST / ALREADY (Mid-position: between have/has and V3): 'She has just finished.' · 'I have already paid.' ('Already' in questions shows surprise: 'Have you already finished?!')",
          bn: "'just' (এইমাত্র) ও 'already' (ইতিমধ্যেই) সাধারণত have/has এবং V3-এর মাঝখানে বসে।",
        },
        {
          en: "YET (End of Negatives & Questions = 'until now'): 'Have you emailed them yet?' · 'No, I haven't sent it yet.'",
          bn: "'yet' (এখনো) না-বাচক ও প্রশ্নবোধক বাক্যের একদম শেষে বসে।",
        },
        {
          en: "STILL (Before haven't/hasn't — emphasizes frustrated delay!): 'He STILL hasn't replied to my message!' (Stronger than 'He hasn't replied yet.')",
          bn: "'still' বসে haven't/hasn't-এর ঠিক আগে—বিরক্তি বা দীর্ঘ বিলম্বের ওপর জোর দেয় ('সে এখনো উত্তর দেয়নি!')।",
        },
      ],
      comparisons: [
        {
          incorrect: "I have visited Kolkata yesterday, and it is the first time I am eating hilsa.",
          correct: "I visited Kolkata yesterday, and it is the first time I have eaten hilsa.",
          explanation: {
            en: "'Yesterday' is a finished past time → Past Simple ('visited'). After 'It is the first/second time...', English requires Present Perfect ('have eaten').",
            bn: "'Yesterday' নির্দিষ্ট সমাপ্ত অতীত তাই Past Simple ('visited')। আর 'It is the first time...'-এর পরে সবসময় Present Perfect ('have eaten') বসে।",
          },
        },
      ],
    },
    {
      id: "present-perfect-continuous-and-for-since",
      heading: {
        en: "5. Present Perfect Continuous & Complete 'For' vs. 'Since' Rules",
        bn: "৫. Present Perfect Continuous এবং 'For' বনাম 'Since'-এর সম্পূর্ণ নিয়ম",
      },
      body: {
        en: "Present Perfect Continuous focuses on the DURATION and ONGOING ACTIVITY of an action that started in the past and continues into the present—or just stopped moments ago leaving visible proof right in front of our eyes.",
        bn: "কোনো কাজ অতীতে শুরু হয়ে নির্দিষ্ট সময় ধরে বর্তমান পর্যন্ত চলতে থাকলে—অথবা এইমাত্র থেমে গিয়ে তার স্পষ্ট চিহ্ন বর্তমানে রেখে গেলে—Present Perfect Continuous Tense হয়।",
      },
      formula: "(+) S + have / has + been + V-ing   |   (−) S + have / has + not + been + V-ing   |   (?) Have / Has + S + been + V-ing ...?",
      table: {
        caption: {
          en: "3 Core Uses of Present Perfect Continuous + Complete 'For' vs. 'Since' Guide",
          bn: "Present Perfect Continuous-এর ৩টি ব্যবহার এবং 'For' বনাম 'Since'",
        },
        headers: [
          { en: "Category", bn: "বিষয়" },
          { en: "Rule & Exact Usage", bn: "নিয়ম ও সঠিক প্রয়োগ" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "Use 1: Ongoing Action From Past to Now", bn: "ব্যবহার ১: অতীত থেকে এখনো চলছে" },
            { en: "Answers 'How long?' for dynamic activities still in progress", bn: "'কতক্ষণ ধরে চলছে?' বোঝাতে" },
            "It has been raining since 6 a.m. · How long have you been learning Next.js?",
          ],
          [
            { en: "Use 2: Recently Stopped Action with Present Evidence", bn: "ব্যবহার ২: এইমাত্র থেমেছে, কিন্তু চিহ্ন দৃশ্যমান" },
            { en: "Explains a visible sign RIGHT NOW (often NO for/since needed!)", bn: "বর্তমানে দৃশ্যমান প্রমাণের কারণ ব্যাখ্যা করতে" },
            "Your clothes are covered in paint—have you been painting the wall? · The roads are wet; it has been raining.",
          ],
          [
            { en: "Use 3: Repeated Temporary Activity Lately", bn: "ব্যবহার ৩: সাম্প্রতিককালে বারবার ঘটছে" },
            { en: "Pairs with 'lately', 'recently', 'all week', 'these days'", bn: "'lately / recently / all week'-এর সাথে" },
            "She has been jogging every morning lately. · They have been practicing hard all week.",
          ],
          [
            { en: "FOR = Period / Duration (কতক্ষণ ধরে)", bn: "FOR = মোট সময়কাল (ব্যাপ্তি)" },
            { en: "Countable length of time (seconds → centuries, 'a long time', 'ages')", bn: "মোট কত সময় (ধরে/যাবৎ)" },
            "for ten minutes · for three hours · for two weeks · for six years · for ages · for a long time",
          ],
          [
            { en: "SINCE = Starting Point (কখন থেকে)", bn: "SINCE = শুরুর নির্দিষ্ট বিন্দু (থেকে/হতে)" },
            { en: "Exact point when action began — OR 'since + Past Simple clause'!", bn: "শুরুর নির্দিষ্ট সময় অথবা 'since + Past Simple' ক্লজ" },
            "since 7 a.m. · since Monday · since October · since 2021 · since childhood · since I moved to Debra (Past Simple after 'since'!)",
          ],
          [
            { en: "OMIT 'for' before 'all'!", bn: "'all'-এর আগে 'for' বসে না!" },
            { en: "Say 'all day / all morning / all week' (NEVER *for all day!)", bn: "'all day / all morning'-এর আগে 'for' বসাবেন না" },
            "He has been coding all morning. (NOT *for all morning)",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "It is raining since morning, and I am living here for five years.",
          correct: "It has been raining since morning, and I have been living (or: have lived) here for five years.",
          explanation: {
            en: "THE #1 BENGALI-TO-ENGLISH TRAP! Bengali says 'সকাল থেকে বৃষ্টি হচ্ছে' using a present continuous verb ending, so learners write '*It is raining since morning'. In English, ANY action continuing from a past starting point up to now MUST use Present Perfect Continuous (or Present Perfect for stative verbs), NEVER Present Continuous or Present Simple!",
            bn: "সবচেয়ে বড় বাংলা-টু-ইংরেজি ফাঁদ! বাংলায় 'সকাল থেকে বৃষ্টি হচ্ছে' বা 'পাঁচ বছর ধরে থাকছি' বললেও ইংরেজিতে সময় (since/for) উল্লেখ থাকলে কখনো 'is raining' বা 'am living' বসে না—অবশ্যই 'has been raining' / 'have been living' বসাতে হয়!",
          },
        },
        {
          incorrect: "I haven't met Kabir since three months, and she has been working here since she has graduated.",
          correct: "I haven't met Kabir for three months, and she has been working here since she graduated.",
          explanation: {
            en: "'Three months' is a duration → 'for'. After 'since' as a conjunction, use PAST SIMPLE ('since she graduated'), not Present Perfect.",
            bn: "'Three months' সময়কাল (ব্যাপ্তি) তাই 'for' বসবে। আর 'since'-এর পরের ক্লজটি সবসময় Past Simple ('since she graduated') হয়।",
          },
        },
      ],
    },
    {
      id: "key-present-tense-contrasts",
      heading: {
        en: "6. Deep Contrasts: Simple vs. Continuous & Perfect Simple vs. Perfect Continuous",
        bn: "৬. সূক্ষ্ম পার্থক্য: Simple বনাম Continuous এবং Perfect বনাম Perfect Continuous",
      },
      body: {
        en: "Knowing each formula individually is only half the battle—real fluency comes from picking the RIGHT present tense when two options both look tempting.",
        bn: "প্রতিটি Tense-এর গঠন আলাদাভাবে জানার চেয়েও বড় দক্ষতা হলো—একই পরিস্থিতিতে কোন দুটি Tense-এর মধ্যে কোনটি বেশি সঠিক তা নির্ভুলভাবে বেছে নেওয়া।",
      },
      table: {
        caption: {
          en: "Head-to-Head Comparison of Present Tense Contrasts",
          bn: "বর্তমান কালের সূক্ষ্ম তুলনামূলক ছক",
        },
        headers: [
          { en: "Contrast", bn: "তুলনা" },
          { en: "Option A", bn: "প্রথম রূপ" },
          { en: "Option B", bn: "দ্বিতীয় রূপ" },
        ],
        rows: [
          [
            { en: "Permanent vs. Temporary", bn: "স্থায়ী বনাম সাময়িক" },
            "Present Simple: 'She lives in Kolkata.' (Permanent home)",
            "Present Continuous: 'She is living in Kolkata this summer.' (Temporary stay)",
          ],
          [
            { en: "Timetable vs. Personal Plan (Future)", bn: "সময়সূচি বনাম ব্যক্তিগত পরিকল্পনা" },
            "Present Simple: 'The train leaves at 6 a.m.' (Official timetable)",
            "Present Continuous: 'I am leaving at 6 a.m. tomorrow.' (Personal arrangement)",
          ],
          [
            { en: "Neutral Habit vs. Irritated Complaint ('always')", bn: "স্বাভাবিক অভ্যাস বনাম বিরক্তি" },
            "Present Simple: 'He always arrives early.' (Neutral fact)",
            "Present Continuous: 'He is always forgetting his umbrella!' (Annoyance/criticism)",
          ],
          [
            { en: "Completion / Result vs. Ongoing Activity", bn: "সম্পন্ন ফলাফল বনাম চলমান প্রক্রিয়া" },
            "Present Perfect: 'I have painted the room.' (Finished! Look at the new walls.)",
            "Present Perfect Cont.: 'I have been painting the room.' (Focus on effort/activity; maybe not done yet.)",
          ],
          [
            { en: "'How many / How much?' vs. 'How long?'", bn: "'কয়টি/কতটা?' বনাম 'কতক্ষণ ধরে?'" },
            "Present Perfect (ALWAYS for counts!): 'She has written 4 poems today.' (NOT *has been writing 4 poems!)",
            "Present Perfect Cont. (Duration): 'She has been writing poetry all afternoon.'",
          ],
          [
            { en: "Stative vs. Dynamic Duration", bn: "অবস্থাবাচক বনাম কাজবাচক সময়কাল" },
            "Present Perfect (MANDATORY for stative): 'We have known each other for ten years.'",
            "Present Perfect Cont. (Dynamic): 'We have been working together for ten years.'",
          ],
          [
            { en: "Verbs Where BOTH Work ('live', 'work', 'study', 'teach')", bn: "যেখানে উভয়ই সঠিক ('live', 'work')" },
            "Present Perfect: 'He has worked here since 2020.' (Slightly more permanent feel)",
            "Present Perfect Cont.: 'He has been working here since 2020.' (Slightly more temporary/ongoing feel — both 100% correct!)",
          ],
        ],
      },
    },
    {
      id: "decision-checklist",
      heading: {
        en: "7. 5-Second Present Tense Decision Checklist",
        bn: "৭. মাত্র ৫ সেকেন্ডে সঠিক Present Tense চেনার চেকলিস্ট",
      },
      body: {
        en: "Whenever you face a blank in an exam or hesitate while writing an email, run these five questions in order from top to bottom:",
        bn: "পরীক্ষায় শূন্যস্থান পূরণ বা ইংরেজি লেখার সময় দ্বিধা হলে নিচের ৫টি প্রশ্ন ক্রমানুসারে নিজেকে করুন:",
      },
      examples: [
        {
          en: "Step 1 — Is there a finished past time word (yesterday, ago, last year, in 2021)? → STOP! Use PAST SIMPLE, not any Present Tense.",
          bn: "ধাপ ১ — কোনো সমাপ্ত অতীত সময় (yesterday, ago, in 2021) আছে? → তাহলে Present নয়, Past Simple বসবে!",
        },
        {
          en: "Step 2 — Is it a habit, fact, timetable, or inside a future 'if/when/until' clause? → Use PRESENT SIMPLE.",
          bn: "ধাপ ২ — অভ্যাস, সত্য, সময়সূচি বা 'if/when'-যুক্ত ভবিষ্যৎ ক্লজ? → Present Simple।",
        },
        {
          en: "Step 3 — Is it happening right now / temporarily around now (with NO 'for/since' duration from the past) and NOT a stative verb? → Use PRESENT CONTINUOUS.",
          bn: "ধাপ ৩ — ঠিক এখন বা সাময়িকভাবে চলছে (কিন্তু অতীত থেকে 'since/for' সময়কাল নেই) এবং Stative Verb নয়? → Present Continuous।",
        },
        {
          en: "Step 4 — Does it link past to now via a finished result, count ('3 times / 5 pages'), experience ('ever/never'), 'just/already/yet', 'first time', OR a stative verb with 'for/since'? → Use PRESENT PERFECT.",
          bn: "ধাপ ৪ — বর্তমান ফলাফল, সংখ্যা ('৩ বার / ৫ পৃষ্ঠা'), অভিজ্ঞতা ('ever/never'), 'just/already/yet', 'first time' বা Stative + for/since? → Present Perfect।",
        },
        {
          en: "Step 5 — Is it a dynamic activity started in the past and continuing for a duration ('for/since/all day') OR just stopped leaving visible present proof? → Use PRESENT PERFECT CONTINUOUS.",
          bn: "ধাপ ৫ — অতীতে শুরু হয়ে নির্দিষ্ট সময় ধরে এখনো চলছে (অথবা এইমাত্র থেমে চিহ্ন রেখে গেছে)? → Present Perfect Continuous।",
        },
      ],
    },
  ],
  drill: [
    {
      id: "l19-q1",
      prompt: {
        en: "Translate 'সকাল সাতটা থেকে টানা বৃষ্টি হচ্ছে' into completely grammatical English:",
        bn: "'সকাল সাতটা থেকে টানা বৃষ্টি হচ্ছে' — এর একমাত্র সঠিক ইংরেজি অনুবাদ কোনটি?",
      },
      options: [
        "It is raining steadily since 7 a.m.",
        "It rains steadily since 7 a.m.",
        "It has been raining steadily since 7 a.m.",
        "It is raining steadily for 7 a.m.",
      ],
      correctIndex: 2,
      explanation: {
        en: "An action starting at a past point ('since 7 a.m.') and continuing right now MUST use Present Perfect Continuous ('has been raining'), never '*is raining since'.",
        bn: "অতীতের নির্দিষ্ট সময় ('since 7 a.m.') থেকে শুরু হয়ে এখনো চলমান কাজে সবসময় Present Perfect Continuous ('has been raining') বসে।",
      },
    },
    {
      id: "l19-q2",
      prompt: {
        en: "Choose the correct verb for a future time clause: 'Please message me as soon as the train ___ at Howrah Station.'",
        bn: "ভবিষ্যৎ সময়সূচক ক্লজে সঠিক Verb বেছে নিন: 'Please message me as soon as the train ___ at Howrah Station.'",
      },
      options: ["will arrive", "arrives", "is arriving", "has been arriving"],
      correctIndex: 1,
      explanation: {
        en: "After future time conjunctions ('when', 'as soon as', 'until', 'before', 'after', 'if'), use Present Simple ('arrives'), NEVER 'will'.",
        bn: "'as soon as', 'when', 'if', 'until'-এর পরের ভবিষ্যৎ ক্লজে কখনো 'will' বসে না—Present Simple ('arrives') বসে।",
      },
    },
    {
      id: "l19-q3",
      prompt: {
        en: "Which sentence means 'Kabir is NOT here right now—he is still in Darjeeling'?",
        bn: "কোন বাক্যটির অর্থ 'কবির এখন এখানে নেই—সে এখনো দার্জিলিংয়েই আছে'?",
      },
      options: [
        "Kabir has been to Darjeeling.",
        "Kabir has gone to Darjeeling.",
        "Kabir has been going to Darjeeling.",
        "Kabir goes to Darjeeling.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Has gone to' means the person went and has not returned yet. 'Has been to' means they visited and came back.",
        bn: "'Has gone to' মানে গিয়ে এখনো সেখানেই আছে; আর 'has been to' মানে ঘুরে ফিরে এসেছে।",
      },
    },
    {
      id: "l19-q4",
      prompt: {
        en: "Fill in the blank with the ONLY grammatically valid tense (watch the Stative Verb!): 'I ___ Ananya since our first year of college.'",
        bn: "Stative Verb-এর নিয়ম মেনে সঠিক উত্তর বেছে নিন: 'I ___ Ananya since our first year of college.'",
      },
      options: [
        "know",
        "am knowing",
        "have been knowing",
        "have known",
      ],
      correctIndex: 3,
      explanation: {
        en: "With 'since', a stative verb like 'know' cannot take Present Simple or any Continuous form—Present Perfect Simple ('have known') is mandatory.",
        bn: "'Know' একটি Stative Verb হওয়ায় 'since'-এর সাথে Continuous বা Simple Present নয়, Present Perfect ('have known') বসে।",
      },
    },
    {
      id: "l19-q5",
      prompt: {
        en: "Choose accurately between Present Perfect Simple and Continuous (watch 'How many'!): 'She ___ six chapters so far today, and she ___ since 8 a.m.'",
        bn: "সঠিক জোড়াটি বেছে নিন: 'She ___ six chapters so far today, and she ___ since 8 a.m.'",
      },
      options: [
        "has been revising / has revised",
        "has revised / has been revising",
        "revises / is revising",
        "revised / has revised",
      ],
      correctIndex: 1,
      explanation: {
        en: "Counted completed results ('six chapters') take Present Perfect Simple ('has revised'); ongoing duration ('since 8 a.m.') takes Present Perfect Continuous ('has been revising').",
        bn: "সম্পন্ন সংখ্যা ('six chapters') বোঝাতে Present Perfect Simple ('has revised') এবং চলমান সময়কাল ('since 8 a.m.') বোঝাতে Present Perfect Continuous ('has been revising') বসবে।",
      },
    },
    {
      id: "l19-q6",
      prompt: {
        en: "Complete the 'first time' structure accurately: 'It is the second time I ___ this classic Bengali novel.'",
        bn: "সঠিক Tense বসিয়ে শূন্যস্থান পূরণ করুন: 'It is the second time I ___ this classic Bengali novel.'",
      },
      options: [
        "read",
        "am reading",
        "have read",
        "will read",
      ],
      correctIndex: 2,
      explanation: {
        en: "After 'It is the first / second / third / only time...', standard English always requires Present Perfect ('have read').",
        bn: "'It is the first / second time...'-এর পরে সবসময় Present Perfect ('have read') বসে।",
      },
    },
    {
      id: "l19-q7",
      prompt: {
        en: "Fill in the blanks with 'for', 'since', or Ø (nothing): 'They have been rehearsing ___ all afternoon, and she hasn't taken a break ___ two hours ___ she arrived.'",
        bn: "'for', 'since' নাকি কোনো শব্দ নয় (Ø) বেছে নিন: 'They have been rehearsing ___ all afternoon, and she hasn't taken a break ___ two hours ___ she arrived.'",
      },
      options: [
        "for / since / since",
        "Ø / for / since",
        "for / for / since",
        "Ø / since / for",
      ],
      correctIndex: 1,
      explanation: {
        en: "Omit 'for' before 'all afternoon' (Ø); use 'for' with duration ('for two hours'); use 'since' before a Past Simple starting event ('since she arrived').",
        bn: "'all afternoon'-এর আগে 'for' বসে না (Ø); 'two hours' সময়কাল তাই 'for'; আর Past Simple শুরুর ঘটনার আগে 'since' বসবে।",
      },
    },
    {
      id: "l19-q8",
      prompt: {
        en: "Which sentence uses 'already', 'yet', and 'still' in completely natural positions?",
        bn: "'Already', 'yet' এবং 'still'-এর সঠিক অবস্থান কোন বাক্যে আছে?",
      },
      options: [
        "I have sent yet the report, and he hasn't still replied.",
        "I have already sent the report, I haven't received his feedback yet, and he still hasn't called.",
        "I already have sent yet the report, and he still has replied.",
        "Have you finished already yet? No, I still didn't finished.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Already' sits between have/has and V3, 'yet' sits at the end of a negative/question, and 'still' sits directly BEFORE 'hasn't' to stress delay.",
        bn: "'Already' বসে have ও V3-এর মাঝে, 'yet' বসে না-বাচক বাক্যের শেষে, আর 'still' বসে 'hasn't'-এর ঠিক আগে।",
      },
    },
    {
      id: "l19-q9",
      prompt: {
        en: "Why is Present Continuous used in 'You are always leaving the lights on!'?",
        bn: "'You are always leaving the lights on!' — এখানে 'always' থাকা সত্ত্বেও Present Continuous ব্যবহৃত হয়েছে কেন?",
      },
      options: [
        "It is a grammatical mistake; 'always' only goes with Present Simple",
        "It describes a fixed official timetable",
        "It expresses the speaker's irritation or complaint about a repeated habit",
        "It describes an action happening for the very first time",
      ],
      correctIndex: 2,
      explanation: {
        en: "Present Continuous + 'always / constantly / forever' expresses annoyance, criticism, or surprise at a frequent habit.",
        bn: "'Always / constantly'-এর সাথে Present Continuous বসিয়ে পুনরাবৃত্তিমূলক কোনো অভ্যাসের প্রতি বিরক্তি বা অভিযোগ প্রকাশ করা হয়।",
      },
    },
    {
      id: "l19-q10",
      prompt: {
        en: "Choose the sentence that contrasts an Official Timetable vs. a Personal Future Arrangement correctly:",
        bn: "সরকারি/নির্ধারিত সময়সূচি বনাম ব্যক্তিগত ভবিষ্যৎ পরিকল্পনার সঠিক ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "The express train is leaving at 6:05 a.m. daily, and I meet my cousin at 5 p.m. tomorrow.",
        "The express train leaves at 6:05 a.m. tomorrow, and I am meeting my cousin at the station at 5:30.",
        "The express train has left at 6:05 a.m. tomorrow, and I am meet my cousin.",
        "The express train is leave at 6:05 a.m. tomorrow, and I am meeting my cousin.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Use Present Simple for fixed transport/exam timetables ('leaves at 6:05 a.m. tomorrow') and Present Continuous for confirmed personal arrangements ('am meeting').",
        bn: "ট্রেন বা পরীক্ষার নির্ধারিত সময়সূচিতে Present Simple ('leaves') এবং ব্যক্তিগত নিশ্চিত পরিকল্পনায় Present Continuous ('am meeting') বসে।",
      },
    },
    {
      id: "l19-q11",
      prompt: {
        en: "You notice your friend's eyes are red and watery. Which question best explains that visible PRESENT evidence?",
        bn: "বন্ধুর চোখ লাল ও ভেজা দেখে এইমাত্র থেমে যাওয়া কোনো কাজের কারণ জানতে কোন প্রশ্নটি সবচেয়ে স্বাভাবিক?",
      },
      options: [
        "Have you chopped onions?",
        "Have you been chopping onions?",
        "Do you chop onions?",
        "Did you chopping onions?",
      ],
      correctIndex: 1,
      explanation: {
        en: "Present Perfect Continuous ('Have you been chopping onions?') is the natural choice for a recently stopped activity that left visible physical evidence right now.",
        bn: "এইমাত্র শেষ হওয়া কাজের দৃশ্যমান চিহ্ন (চোখ লাল হওয়া) ব্যাখ্যা করতে Present Perfect Continuous ('Have you been chopping...?') সবচেয়ে স্বাভাবিক।",
      },
    },
    {
      id: "l19-q12",
      prompt: {
        en: "Spot the ONLY sentence completely free of Present Tense errors:",
        bn: "নিচের কোন বাক্যটিতে Present Tense-এর কোনো ভুল নেই?",
      },
      options: [
        "She has graduated from university in 2024.",
        "We have been owning this ancestral house since 1985.",
        "Why are you being so impatient today? You are usually very calm.",
        "He didn't reply since last Tuesday.",
      ],
      correctIndex: 2,
      explanation: {
        en: "'Are you being so impatient today?' properly shows temporary controllable behavior contrasted with permanent habit ('are usually very calm'). The others should be 'graduated in 2024', 'have owned since 1985', and 'hasn't replied since last Tuesday'.",
        bn: "'Are you being so impatient today?' (সাময়িক আচরণ) বনাম 'are usually very calm' (স্থায়ী স্বভাব) সম্পূর্ণ সঠিক। বাকিগুলোতে 'graduated', 'have owned' ও 'hasn't replied' হওয়া উচিত ছিল।",
      },
    },
  ],
};
