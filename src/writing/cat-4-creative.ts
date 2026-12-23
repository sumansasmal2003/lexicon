import type { WritingGuide } from "./types";

export const CREATIVE_WRITING_GUIDES: WritingGuide[] = [
  // =========================================================================
  // W13: STORY WRITING
  // =========================================================================
  {
    number: "13",
    slug: "story-writing",
    category: "creative",
    title: {
      en: "Story Writing (From Outlines & Prompts)",
      bn: "গল্প লিখন (Story Writing)",
    },
    subtitle: {
      en: "Transform bare exam outlines or creative prompts into atmospheric short stories with vivid dialogue, narrative tenses, climax, and moral.",
      bn: "প্রদত্ত সূত্র বা কল্পনা থেকে আকর্ষণীয় চরিত্র, সংলাপ, Narrative Tense, চরম মুহূর্ত (Climax) ও শিক্ষণীয় নীতিবাক্যসহ গল্প রচনা শিখুন।",
    },
    overview: {
      en: "Story Writing tests narrative imagination alongside Past Tense mastery (Past Simple for actions, Past Continuous for backdrop, Past Perfect for earlier events). Turning a dry outline into a memorable story requires naming characters, adding 2–3 crisp lines of direct dialogue, building tension to a clear Climax, and ending with a natural Resolution and Moral.",
      bn: "গল্প লিখনে কল্পনাশক্তির পাশাপাশি Past Tense-এর (Past Simple, Past Continuous, Past Perfect) নিখুঁত ব্যবহার যাচাই করা হয়। চরিত্রের নাম দেওয়া, ২–৩টি প্রাণবন্ত সংলাপ যোগ করা, উত্তেজনার চরম মুহূর্ত (Climax) তৈরি করা এবং যথাযথ সমাপ্তি ও নীতিবাক্য দেওয়াই আদর্শ গল্পের মূল রহস্য।",
    },
    cefr: "A2 – C1",
    wordLimitLabel: "150 – 220 words",
    targetMinWords: 140,
    targetMaxWords: 240,
    tone: { en: "Vivid, Dramatic & Past-Narrative", bn: "প্রাণবন্ত, নাটকীয় ও অতীত কাল" },
    examTags: ["Board Exams (WBBSE/CBSE/ICSE)", "Creative Writing"],
    blueprint: [
      {
        slot: "1. Memorable Title",
        bnSlot: "আকর্ষণীয় শিরোনাম",
        detail: {
          en: "Short, evocative title hinting at the theme without spoiling the twist.",
          bn: "সংক্ষিপ্ত ও কৌতূহল-জাগানিয়া শিরোনাম (প্লট ফাঁস না করে)।",
        },
        exampleLine: "The Lantern on the Canal Bridge",
      },
      {
        slot: "2. Setting & Character Hook (Beginning)",
        bnSlot: "প্রেক্ষাপট ও চরিত্রের পরিচয় (শুরু)",
        detail: {
          en: "Establish WHEN, WHERE, and WHO using Past Continuous + Past Simple ('Dark clouds were gathering over the river when...').",
          bn: "কখন, কোথায় ও কে—তা Past Continuous ও Past Simple দিয়ে জীবন্তভাবে তুলে ধরুন।",
        },
      },
      {
        slot: "3. Rising Action & Conflict (Middle)",
        bnSlot: "ঘটনার বিস্তার ও সংকট (মধ্যভাগ)",
        detail: {
          en: "Introduce the problem/obstacle and weave in 2–3 natural lines of punctuated dialogue.",
          bn: "মূল সমস্যা বা দ্বন্দ্ব তৈরি করুন এবং উদ্ধৃতিচিহ্নসহ ২–৩টি সংলাপ যোগ করুন।",
        },
      },
      {
        slot: "4. Climax & Resolution (Ending)",
        bnSlot: "চরম মুহূর্ত (Climax) ও সমাধান",
        detail: {
          en: "Reach the decisive turning point where wit, kindness, or courage resolves the conflict cleanly.",
          bn: "বুদ্ধি, সাহস বা সততার মাধ্যমে চরম মুহূর্তের সমাধান ঘটিয়ে সন্তোষজনক সমাপ্তি টানুন।",
        },
      },
      {
        slot: "5. Moral (For Fables & Board Outline Stories)",
        bnSlot: "নীতিবাক্য (Moral — প্রযোজ্য ক্ষেত্রে)",
        detail: {
          en: "One crisp proverb-like line summarizing the story's lesson (e.g., 'Presence of mind conquers danger.').",
          bn: "গল্পের শিক্ষাকে একটি সংক্ষিপ্ত প্রবাদের মতো বাক্যে লিখুন।",
        },
      },
    ],
    procedure: [
      {
        step: 1,
        title: { en: "Read Every Outline Hint & Name Your Characters", bn: "সব সূত্র পড়ে চরিত্র ও স্থানের নাম দিন" },
        instruction: {
          en: "Never write 'a boy' or 'a merchant' throughout—give them memorable names ('Aarav', 'old potter Haridas', 'village of Chandipur') so the story feels real.",
          bn: "'a boy' বা 'a man'-এর বদলে চরিত্র ও স্থানের বাস্তবসম্মত নাম দিলে গল্পটি তাৎক্ষণিকভাবে প্রাণ পায়।",
        },
      },
      {
        step: 2,
        title: { en: "Blend All 3 Narrative Tenses", bn: "তিনটি Narrative Tense-এর সঠিক সমন্বয় করুন" },
        instruction: {
          en: "Use Past Continuous for atmosphere ('Rain was hammering the tin roof'), Past Simple for events ('He spotted a cracked rail'), and Past Perfect for backstory ('Floodwater had washed away the gravel').",
          bn: "পরিবেশে Past Continuous, মূল ঘটনায় Past Simple এবং পূর্ববর্তী ঘটনায় Past Perfect ব্যবহার করুন।",
        },
      },
      {
        step: 3,
        title: { en: "Show, Don't Tell — Add 2–3 Crisp Dialogues", bn: "বর্ণনার বদলে দৃশ্য দেখান ও সংলাপ যোগ করুন" },
        instruction: {
          en: "Instead of 'He was scared', write 'His hands trembled as he gripped the torch.' Insert 2–3 short lines of direct speech with proper commas and quotation marks.",
          bn: "সরাসরি 'He was scared' না লিখে তার অনুভূতি ও আচরণ দেখান এবং ২–৩টি ছোট সংলাপ যোগ করুন।",
        },
      },
      {
        step: 4,
        title: { en: "Land the Climax & Add a Crisp Moral", bn: "দৃঢ় সমাপ্তি ও যথাযথ Moral লিখুন" },
        instruction: {
          en: "Avoid rushing the ending in one abrupt line. Show the consequence of the climax, and add a fitting Moral if it is an outline/value-based exam story.",
          bn: "হঠাৎ করে গল্প শেষ না করে সমাধানের ফল দেখিয়ে শেষে একটি মানানসই Moral যোগ করুন।",
        },
      },
    ],
    phraseBank: [
      {
        purpose: { en: "Atmospheric Story Openings", bn: "আকর্ষণীয় গল্পের সূচনা" },
        phrases: [
          { en: "Dusk was settling swiftly over the quiet riverside town when ...", bn: "নীরব নদীতীরের শহরে দ্রুত সন্ধ্যা নেমে আসছিল, ঠিক তখনই..." },
          { en: "Long ago, in a sleepy hamlet nestled beside a mango orchard, lived ...", bn: "অনেক কাল আগে, আমবাগানের কোলে এক শান্ত গ্রামে বাস করতেন..." },
        ],
      },
      {
        purpose: { en: "Suspense & Turning Point Connectors", bn: "রহস্য ও নাটকীয় মোড়" },
        phrases: [
          { en: "Without a second to lose, ... / Suddenly, a sharp sound broke the silence.", bn: "এক মুহূর্ত দেরি না করে... / হঠাৎ এক তীব্র শব্দ নীরবতা ভেঙে দিল।" },
          { en: "At that very instant, a clever idea flashed across his/her mind.", bn: "ঠিক সেই মুহূর্তেই তাঁর মাথায় একটি চতুর বুদ্ধি খেলে গেল।" },
        ],
      },
    ],
    dos: [
      { en: "Give every story a crisp Title and maintain consistent Past Tense throughout (except inside direct speech).", bn: "শিরোনাম দিন এবং সংলাপের বাইরে পুরো গল্পে Past Tense বজায় রাখুন।" },
      { en: "Use every single outline point in logical order while expanding scenes naturally.", bn: "দেওয়া প্রতিটি সূত্র ক্রমানুসারে রেখে দৃশ্যগুলোকে বিস্তারিত করুন।" },
    ],
    donts: [
      { en: "Never slip randomly from Past Tense into Present Tense mid-story.", bn: "গল্পের মাঝখানে হঠাৎ Past Tense থেকে Present Tense-এ চলে যাবেন না।" },
      { en: "Do not leave direct speech unpunctuated (always pair commas + quotation marks).", bn: "সংলাপে কমা ও উদ্ধৃতিচিহ্ন (\"...\") দিতে ভুলবেন না।" },
    ],
    rubric: [
      {
        criterion: { en: "Plot, Title & Moral", bn: "প্লট, শিরোনাম ও নীতিবাক্য" },
        weight: "30%",
        whatExaminersCheck: { en: "Relevant title, logical arc (Beginning → Climax → End), fitting moral.", bn: "মানানসই শিরোনাম, সুসংহত কাহিনি ও যথাযথ Moral।" },
      },
      {
        criterion: { en: "Creativity, Details & Dialogue", bn: "সৃজনশীলতা ও সংলাপ" },
        weight: "35%",
        whatExaminersCheck: { en: "Named characters, sensory imagery, vivid punctuated dialogue.", bn: "জীবন্ত চরিত্র, দৃশ্যকল্প ও স্বাভাবিক সংলাপ।" },
      },
      {
        criterion: { en: "Narrative Tense Accuracy", bn: "Past Tense-এর নির্ভুলতা" },
        weight: "35%",
        whatExaminersCheck: { en: "Smooth Past Simple / Continuous / Perfect control and clean grammar.", bn: "Narrative Tense-এর সঠিক প্রয়োগ ও বানানশুদ্ধি।" },
      },
    ],
    models: [
      {
        id: "story-red-shawl",
        title: { en: "Model 1: Presence of Mind — The Red Shawl on the Railway Track", bn: "নমুনা ১: উপস্থিত বুদ্ধি — রেললাইনে লাল চাদর" },
        level: "Board / B1–B2",
        prompt: {
          en: "Develop a short story (170–200 words) from the outline: Heavy monsoon night — young student cycling home near railway embankment — notices washed-away culvert — hears distant express whistle — thinks fast — waves red shawl beside bicycle headlamp — driver pulls emergency brake — hundreds of lives saved — praised for courage.",
          bn: "প্রদত্ত সূত্র অবলম্বনে উপস্থিত বুদ্ধিতে ট্রেন দুর্ঘটনা রোধ করার একটি ১৭০–২০০ শব্দের গল্প লেখো।",
        },
        sourceInput: {
          label: { en: "Exam Outline Hints", bn: "প্রদত্ত সূত্র" },
          content:
            "Heavy monsoon night — student cycling home near railway track — soil washed away under rails — distant express train approaching — no signal post nearby — waves bright red shawl in front of headlamp — driver spots danger & stops train in time — passengers saved — honoured for bravery.",
        },
        layout: "prose",
        metaHeader: {
          headline: "The Red Shawl in the Rain",
          moral: "Moral: Presence of mind and courage in a crisis can save countless lives.",
        },
        bodyParagraphs: [
          "Torrential monsoon rain was lashing the narrow embankment outside Balichak as sixteen-year-old Kabir pedalled home from his evening tuition. A sudden flash of lightning lit up the railway track running parallel to the road—and froze his breath. Swollen canal water had washed away a wide stretch of gravel right beneath the steel sleepers, leaving the rails dangling dangerously over a dark gap.",
          "Just then, a deep, unmistakable whistle echoed from the bend a kilometre away. The Howrah-bound evening express was hurtling straight toward the broken culvert, and there was no signal cabin in sight. Panic gripped Kabir for a heartbeat, yet he refused to run.",
          "Remembering his mother's crimson woollen shawl folded inside his schoolbag, he yanked it out, switched his bicycle's LED headlamp to bright beam, and sprinted safely along the track's shoulder toward the oncoming train, waving the glowing red cloth wildly from side to side. 'Hold on—stop!' he shouted against the storm.",
          "Spotting the frantic red beacon through the sheets of rain, the alert loco pilot slammed the emergency brakes. With a deafening screech of steel, the express shuddered to a halt barely thirty metres before the collapsed culvert. When the shaken passengers stepped out and saw the chasm ahead, cheers and tearful gratitude surrounded the drenched boy whose quick thinking had saved hundreds of lives.",
        ],
        annotations: [
          { en: "Opens with Past Continuous ('was lashing') + Past Simple ('pedalled', 'lit up') + Past Perfect ('had washed away') — textbook C1 narrative tense mastery.", bn: "তিনটি অতীত কালের নিখুঁত সমন্বয়ে গল্পের পরিবেশ জীবন্ত হয়েছে।" },
          { en: "Includes crisp sensory verbs ('hurtling', 'yanked', 'deafening screech', 'shuddered') and a punchy Moral.", bn: "শক্তিশালী ক্রিয়াপদ, সংলাপ ও যথাযথ নীতিবাক্য গল্পটিকে পূর্ণতা দিয়েছে।" },
        ],
      },
      {
        id: "story-honest-carpenter",
        title: { en: "Model 2: The Last House of the Master Carpenter", bn: "নমুনা ২: প্রবীণ ছুতোরের শেষ বাড়ি" },
        level: "Value-Based / B1–B2",
        prompt: {
          en: "Write an original short story (160–190 words) illustrating the proverb: 'As you sow, so shall you reap.'",
          bn: "'যেমন কর্ম তেমন ফল' (As you sow, so shall you reap) প্রবাদটি অবলম্বনে ১৬০–১৯০ শব্দের একটি গল্প লেখো।",
        },
        layout: "prose",
        metaHeader: {
          headline: "The Carpenter's Final House",
          moral: "Moral: Every careless shortcut eventually comes back to meet us — as you sow, so shall you reap.",
        },
        bodyParagraphs: [
          "For thirty-five years, Haridas was the most respected master carpenter in Chandipur. Every beam he planed and every teak window he fitted stood firm against decades of coastal storms. Yet as his seventieth winter approached, his knees grew stiff, and he told his employer, Seth Narayan, that he wished to retire and spend quiet evenings with his grandchildren.",
          "'I shall miss your honest craft deeply, Haridas,' Seth Narayan replied warmly. 'Grant me just one final favour—build one last cottage on the hill before you lay down your tools.'",
          "Reluctantly, Haridas agreed, though his heart was no longer in the work. Impatient to finish, he chose cheap, unseasoned timber, skipped double-bracing the rafters, and hurried over the door hinges. For the first time in his life, he delivered shabby work masked beneath a coat of glossy varnish.",
          "On the morning of handover, Seth Narayan walked over with a brass key resting on his palm. 'This cottage is my retirement gift to you and your family,' he smiled. Haridas stood speechless, staring at the flimsy walls he himself had built—knowing that every shortcut he had taken would now shelter his own roof.",
        ],
        annotations: [
          { en: "Clean 4-paragraph classic arc: Reputation → Final Request → Careless Shortcuts → Ironic Twist.", bn: "চারটি পরিপাটি অনুচ্ছেদে সুনাম → শেষ কাজ → অবহেলা → চমকপ্রদ পরিণতি ফুটে উঠেছে।" },
        ],
      },
    ],
    checklist: [
      { en: "Does my story have a fitting Title and (where required) a crisp Moral?", bn: "উপযুক্ত শিরোনাম ও (প্রয়োজনে) নীতিবাক্য আছে কি?" },
      { en: "Did I name characters and maintain consistent Past Narrative Tenses?", bn: "চরিত্রের নাম ও ধারাবাহিক Past Tense বজায় রাখা হয়েছে কি?" },
      { en: "Did I include at least 1–2 properly punctuated dialogue lines and a clear Climax?", bn: "সঠিক বিরামচিহ্নসহ সংলাপ ও স্পষ্ট Climax আছে কি?" },
    ],
    practicePrompts: [
      {
        id: "prac-story-1",
        title: { en: "The Lost Wallet on the Morning Train", bn: "সকালের ট্রেনে কুড়িয়ে পাওয়া মানিব্যাগ" },
        prompt: {
          en: "Write a 170-word story from the prompt: College student finds an unguarded leather wallet containing cash and hospital prescriptions on a crowded local train — traces the owner's phone number — returns it intact — unexpected kindness rewarded.",
          bn: "সকালের লোকাল ট্রেনে নগদ টাকা ও হাসপাতালের প্রেসক্রিপশনসহ মানিব্যাগ কুড়িয়ে পেয়ে মালিককে ফিরিয়ে দেওয়ার ওপর ১৭০ শব্দের একটি গল্প লেখো।",
        },
        hints: ["Give student and owner realistic names", "Include 2 lines of dialogue", "End with a natural moral on honesty"],
      },
    ],
  },

  // =========================================================================
  // W14: DIALOGUE WRITING
  // =========================================================================
  {
    number: "14",
    slug: "dialogue-writing",
    category: "creative",
    title: {
      en: "Dialogue Writing",
      bn: "সংলাপ রচনা (Dialogue Writing)",
    },
    subtitle: {
      en: "Craft natural, realistic two-speaker conversations with authentic openings, contractions, polite turn-taking, and logical conclusions.",
      bn: "স্বাভাবিক সূচনা, সংক্ষিপ্ত রূপ, ভদ্র পালাবদল ও বাস্তবসম্মত সমাপ্তিসহ জীবন্ত সংলাপ রচনা শিখুন।",
    },
    overview: {
      en: "Dialogue Writing reproduces a spoken conversation between two characters on a specific situation (doctor–patient, student–teacher, two friends discussing careers/exams, customer–shopkeeper). The secret to full marks is keeping turns brisk (1–3 sentences per speaker), using natural spoken contractions, and avoiding robotic textbook speeches.",
      bn: "কোনো নির্দিষ্ট প্রসঙ্গে দুজন ব্যক্তির মধ্যকার স্বাভাবিক কথোপকথনই Dialogue। প্রতিটি পালায় সংক্ষিপ্ত ১–৩টি বাক্য, স্বাভাবিক কথ্য রূপ (I'm, don't, let's), ভদ্র পালাবদল এবং স্পষ্ট সমাপ্তি রাখলে সংলাপ প্রাণবন্ত হয়।",
    },
    cefr: "A2 – B2",
    wordLimitLabel: "140 – 200 words (10–14 turns)",
    targetMinWords: 130,
    targetMaxWords: 220,
    tone: { en: "Natural, Spoken & Interactive", bn: "স্বাভাবিক, কথ্য ও প্রাণবন্ত" },
    examTags: ["Board Exams (WBBSE/CBSE)", "Spoken English", "Roleplay"],
    blueprint: [
      {
        slot: "1. Title / Context Line",
        bnSlot: "শিরোনাম বা প্রেক্ষাপট",
        detail: {
          en: "State the two speakers and the topic clearly at the top.",
          bn: "শুরুতে দুই বক্তা ও কথোপকথনের বিষয় সংক্ষেপে উল্লেখ করুন।",
        },
        exampleLine: "A Dialogue Between Two Friends on Preparing for Competitive Exams",
      },
      {
        slot: "2. Natural Greeting & Topic Entry (Turns 1–2)",
        bnSlot: "স্বাভাবিক শুভেচ্ছা ও বিষয়ে প্রবেশ (ধাপ ১–২)",
        detail: {
          en: "Open naturally ('Hi Riya! Still buried in your notes?') and move immediately to the topic.",
          bn: "সহজ কুশল বিনিময়ের মাধ্যমে সরাসরি মূল বিষয়ে প্রবেশ করুন।",
        },
      },
      {
        slot: "3. Balanced Back-and-Forth Exchange (Turns 3–10)",
        bnSlot: "ভারসাম্যপূর্ণ প্রশ্নোত্তর ও আলোচনা (ধাপ ৩–১০)",
        detail: {
          en: "Format cleanly as 'Speaker : Line' (NO quotation marks needed in script layout!). Use contractions, follow-up questions, and brief reactions ('Really?', 'That makes sense!').",
          bn: "'বক্তা : সংলাপ' ফরম্যাটে লিখুন (এখানে উদ্ধৃতিচিহ্ন লাগে না)। প্রশ্ন ও স্বাভাবিক প্রতিক্রিয়া যোগ করুন।",
        },
      },
      {
        slot: "4. Agreement / Next Step & Courteous Goodbye (Final 2 Turns)",
        bnSlot: "সিদ্ধান্ত ও ভদ্র বিদায় (শেষ ২ ধাপ)",
        detail: {
          en: "End with a clear takeaway or plan ('Thanks a lot! See you tomorrow at 7.') rather than stopping abruptly.",
          bn: "একটি স্পষ্ট সিদ্ধান্ত ও আন্তরিক বিদায়ের মাধ্যমে সংলাপ শেষ করুন।",
        },
      },
    ],
    procedure: [
      {
        step: 1,
        title: { en: "Match Register to the Relationship", bn: "সম্পর্ক অনুযায়ী ভাষা নির্ধারণ করুন" },
        instruction: {
          en: "Friends use casual warmth ('Hey!', 'Sounds great!'); Teacher–Student or Doctor–Patient exchanges use respectful politeness ('Good morning, Sir', 'Could you please explain...?').",
          bn: "বন্ধুদের মধ্যে ঘরোয়া ভাষা এবং শিক্ষক-শিক্ষার্থী বা ডাক্তার-রোগীর ক্ষেত্রে ভদ্র আনুষ্ঠানিক ভাষা ব্যবহার করুন।",
        },
      },
      {
        step: 2,
        title: { en: "Keep Every Turn Short & Crisp (1–3 Sentences)", bn: "প্রতিটি পালা ১–৩ বাক্যের মধ্যে রাখুন" },
        instruction: {
          en: "Real people do not deliver 10-line essays in conversation. Break long explanations across multiple interactive turns with natural interruptions or clarifying questions.",
          bn: "একজন বক্তার মুখে ১০ লাইনের ভাষণ না দিয়ে ছোট ছোট প্রশ্নোত্তরে আলোচনাটি এগিয়ে নিন।",
        },
      },
      {
        step: 3,
        title: { en: "Use Authentic Spoken Markers & Contractions", bn: "কথ্য চিহ্ন ও সংক্ষিপ্ত রূপ ব্যবহার করুন" },
        instruction: {
          en: "Include natural spoken phrasing ('I've been meaning to ask...', 'Actually...', 'Fair point!', 'Why don't we...?') and skip quotation marks when using the 'Name: text' script format.",
          bn: "'I've', 'don't', 'Actually', 'Fair point' ব্যবহার করলে সংলাপ কৃত্রিম না হয়ে স্বাভাবিক শোনায়।",
        },
      },
      {
        step: 4,
        title: { en: "Close With a Clear Resolution", bn: "যৌক্তিক সমাপ্তি টানুন" },
        instruction: {
          en: "Ensure both speakers reach a helpful conclusion, promise, or farewell so the dialogue feels complete.",
          bn: "উভয় বক্তার সম্মতি, ধন্যবাদ ও বিদায়ের মাধ্যমে সংলাপটিকে সম্পূর্ণতা দিন।",
        },
      },
    ],
    phraseBank: [
      {
        purpose: { en: "Natural Conversational Reactions", bn: "স্বাভাবিক কথ্য প্রতিক্রিয়া" },
        phrases: [
          { en: "That makes total sense! / I hadn't thought of it that way.", bn: "একদম ঠিক বলেছ! / এভাবে তো আগে ভাবিনি।" },
          { en: "Could you give me an example? / What do you suggest I start with?", bn: "একটা উদাহরণ দেবে? / প্রথমে কী দিয়ে শুরু করা উচিত?" },
          { en: "Thanks a ton for the advice—let's catch up again soon!", bn: "পরামর্শের জন্য অনেক ধন্যবাদ—খুব শিগগিরই আবার কথা হবে!" },
        ],
      },
    ],
    dos: [
      { en: "Use 'Speaker Name: dialogue line' format cleanly without enclosing lines in quotation marks.", bn: "'বক্তা: কথা' ফরম্যাটে পরিপাটি লিখুন (অতিরিক্ত উদ্ধৃতিচিহ্ন বাদ দিন)।" },
      { en: "Give BOTH speakers balanced speaking time and distinct personalities.", bn: "দুজন বক্তাকেই সমান সুযোগ ও স্বাভাবিক প্রতিক্রিয়া দিন।" },
    ],
    donts: [
      { en: "Never write essay-length monologues inside one speaker's turn.", bn: "একজনের সংলাপে বিশাল অনুচ্ছেদ ঢেলে দেবেন না।" },
      { en: "Avoid stiff phrasing like 'Yes, I am completely in agreement with your esteemed viewpoint' between friends.", bn: "বন্ধুদের কথোপকথনে বইয়ের খটমটে ভাষা এড়িয়ে চলুন।" },
    ],
    rubric: [
      {
        criterion: { en: "Natural Spoken Tone & Format", bn: "স্বাভাবিক কথ্য সুর ও ফরম্যাট" },
        weight: "35%",
        whatExaminersCheck: { en: "Realistic script layout, contractions, natural turn-taking.", bn: "সঠিক ফরম্যাট ও বাস্তবসম্মত কথোপকথনের ভঙ্গি।" },
      },
      {
        criterion: { en: "Topic Depth & Logical Flow", bn: "বিষয়ের গভীরতা ও যুক্তিপ্রবাহ" },
        weight: "35%",
        whatExaminersCheck: { en: "Meaningful points exchanged smoothly from greeting to resolution.", bn: "শুভেচ্ছা থেকে সমাপ্তি পর্যন্ত যুক্তিপূর্ণ আলোচনা।" },
      },
      {
        criterion: { en: "Grammar & Punctuation", bn: "ব্যাকরণ ও বিরামচিহ্ন" },
        weight: "30%",
        whatExaminersCheck: { en: "Accurate questions, tags, exclamations, and clean spelling.", bn: "নির্ভুল প্রশ্নবোধক ও বিস্ময়বোধক বাক্য।" },
      },
    ],
    models: [
      {
        id: "dialogue-grammar-prep",
        title: { en: "Model 1: Two Friends Discussing How to Master English Grammar & Writing", bn: "নমুনা ১: ইংরেজি গ্রামার ও রাইটিং দক্ষতা বাড়ানো নিয়ে দুই বন্ধুর সংলাপ" },
        level: "Board / B1",
        prompt: {
          en: "Write a dialogue (10–12 turns) between two friends, Suman and Aarav, discussing how to improve English writing accuracy for upcoming competitive exams.",
          bn: "আসন্ন প্রতিযোগিতামূলক পরীক্ষার জন্য ইংরেজি গ্রামার ও রাইটিং উন্নত করার উপায় নিয়ে দুই বন্ধুর মধ্যে একটি সংলাপ লেখো।",
        },
        layout: "dialogue",
        metaHeader: { headline: "Mastering English Grammar & Writing Together" },
        bodyParagraphs: [
          "Aarav: Hey Suman! You look unusually relaxed even though the RRB and SSC notifications are right around the corner.",
          "Suman: Hi Aarav! Well, I stopped trying to memorize random rules overnight and started following a structured plan instead.",
          "Aarav: Really? My biggest headache is still Error Spotting and Formal Letter formats—I keep making silly preposition slips.",
          "Suman: I used to struggle with the exact same traps! What changed everything for me was keeping a Mistake Notebook.",
          "Aarav: A Mistake Notebook? How does that actually work?",
          "Suman: Every time I miss a question on Tense, Voice, or Prepositions, I log it and re-test myself two days later until I get it right twice in a row.",
          "Aarav: That's brilliant! And what about Descriptive Writing like Précis and Editorial Letters?",
          "Suman: For writing, I stick to a strict 3-minute outline before drafting, check the format blueprint first, and read my final draft aloud to catch clunky sentences.",
          "Aarav: No wonder your mock-test scores jumped last week! Would you mind sharing your formula cheat sheet?",
          "Suman: Not at all! Let's meet at the library at 5 p.m. tomorrow and run a 25-question timed mock together.",
          "Aarav: Deal! Thanks a ton, Suman—see you tomorrow!",
          "Suman: Anytime, Aarav. See you at five!",
        ],
        annotations: [
          { en: "Brisk 1–2 sentence turns with natural spoken fillers ('Well,', 'Really?', 'Not at all!', 'Deal!').", bn: "প্রতিটি পালা ১–২ বাক্যের এবং স্বাভাবিক কথ্য ভঙ্গিতে রচিত।" },
          { en: "Progresses cleanly: Greeting → Problem → Actionable Solution → Concrete Plan → Warm Goodbye.", bn: "শুভেচ্ছা থেকে সমস্যা, সমাধান ও আগামীকালের পরিকল্পনায় সুন্দর সমাপ্তি।" },
        ],
      },
      {
        id: "dialogue-doctor-patient",
        title: { en: "Model 2: Semi-Formal Dialogue — Doctor & Patient on Sleep & Screen Fatigue", bn: "নমুনা ২: ডাক্তার ও রোগীর সংলাপ — অনিদ্রা ও চোখের ক্লান্তি" },
        level: "Semi-Formal / B1–B2",
        prompt: {
          en: "Write a polite dialogue (10–12 turns) between a doctor and a college student complaining of frequent headaches and poor sleep.",
          bn: "ঘন ঘন মাথাব্যথা ও ঘুমের সমস্যা নিয়ে একজন ডাক্তার ও কলেজ ছাত্রের মধ্যে একটি সংলাপ লেখো।",
        },
        layout: "dialogue",
        metaHeader: { headline: "At the Clinic: Beating Screen Fatigue & Poor Sleep" },
        bodyParagraphs: [
          "Student: Good morning, Doctor. May I come in?",
          "Doctor: Good morning! Please have a seat. What brings you to the clinic today?",
          "Student: For the past two weeks, I've been getting dull headaches every evening, and I struggle to fall asleep before 2 a.m.",
          "Doctor: I see. How many hours a day are you spending in front of a laptop or phone screen?",
          "Student: Honestly, around nine or ten hours—coding assignments during the day and revising notes on my phone at night.",
          "Doctor: That explains a lot. Continuous screen glare strains your eye muscles, and blue light late at night delays your body's sleep hormone.",
          "Student: Do I need strong painkillers, Doctor?",
          "Doctor: Not unless the pain is severe. Start with the 20-20-20 rule—every twenty minutes, look twenty feet away for twenty seconds—and keep screens off forty-five minutes before bed.",
          "Student: What about hydration? I sometimes forget to drink water while working.",
          "Doctor: Dehydration is another major trigger for evening headaches. Aim for three litres of water daily, plus twenty minutes of morning exercise.",
          "Student: Thank you so much, Doctor. I'll follow this routine strictly and check back in ten days.",
          "Doctor: You're welcome—take good care of your eyes and sleep!",
        ],
        annotations: [
          { en: "Demonstrates polite semi-formal register ('May I come in?', 'Please have a seat', 'Thank you so much, Doctor') appropriate to a clinic.", bn: "ডাক্তার-রোগীর উপযোগী ভদ্র ও স্বাভাবিক ভাষা বজায় রাখা হয়েছে।" },
        ],
      },
    ],
    checklist: [
      { en: "Are turns short (1–3 sentences) and balanced between both speakers?", bn: "প্রতিটি সংলাপ কি সংক্ষিপ্ত (১–৩ বাক্য) এবং উভয়ের মধ্যে ভারসাম্যপূর্ণ?" },
      { en: "Did I match the tone to the speakers' relationship (casual vs. polite)?", bn: "সম্পর্ক অনুযায়ী ভাষা (ঘরোয়া বনাম ভদ্র) ঠিক আছে কি?" },
      { en: "Does the conversation end with a clear takeaway or polite goodbye?", bn: "স্পষ্ট সিদ্ধান্ত ও ভদ্র বিদায়ে শেষ হয়েছে কি?" },
    ],
    practicePrompts: [
      {
        id: "prac-dialogue-1",
        title: { en: "Bookshop Customer & Librarian / Bookseller", bn: "বইয়ের দোকানে ক্রেতা ও বিক্রেতার সংলাপ" },
        prompt: {
          en: "Write a 10-turn dialogue between a student looking for a bilingual English grammar & Bengali classic novel and a helpful bookseller on College Street.",
          bn: "কলেজ স্ট্রিটে একজন শিক্ষার্থী ও বই বিক্রেতার মধ্যে একটি গ্রামার বই ও বাংলা উপন্যাস কেনা নিয়ে ১০ পালার সংলাপ লেখো।",
        },
        hints: ["Polite greeting", "Ask about latest edition & discount", "Thank & close naturally"],
      },
    ],
  },

  // =========================================================================
  // W15: DIARY ENTRY
  // =========================================================================
  {
    number: "15",
    slug: "diary-entry",
    category: "creative",
    title: {
      en: "Diary Entry",
      bn: "দিনলিপি লিখন (Diary Entry)",
    },
    subtitle: {
      en: "Express genuine personal reflections, emotions, and lessons learned in an intimate first-person journal format with exact Day, Date, and Time.",
      bn: "সঠিক দিন, তারিখ, সময় ও আন্তরিক First-Person ভাষায় অনুভূতিপূর্ণ ও শিক্ষণীয় দিনলিপি (Diary Entry) লেখা শিখুন।",
    },
    overview: {
      en: "A Diary Entry is a private, reflective record of an unforgettable day—a triumph, a setback, a trip, or a quiet realization. Unlike a factual report, a great diary entry focuses heavily on FEELINGS and PERSONAL INSIGHT in First Person ('I', 'my'), combining Past Tense (what happened) with Present/Future Tense (how I feel right now and what I resolve to do).",
      bn: "Diary Entry হলো ব্যক্তিগত অনুভূতি, অভিজ্ঞতা ও উপলব্ধির অন্তরঙ্গ বিবরণ। সংবাদ প্রতিবেদনের মতো শুধু ঘটনা না লিখে এখানে First Person ('I', 'my')-এ নিজের মনের ভাব, আনন্দ-বেদনা ও ভবিষ্যৎ সংকল্প তুলে ধরাই মূল কাজ।",
    },
    cefr: "A2 – B2",
    wordLimitLabel: "110 – 160 words",
    targetMinWords: 100,
    targetMaxWords: 175,
    tone: { en: "Intimate, Honest & Reflective", bn: "আন্তরিক, ব্যক্তিগত ও আত্মবিশ্লেষণী" },
    examTags: ["CBSE / ICSE / Board Exams", "Personal Journaling"],
    blueprint: [
      {
        slot: "1. Day, Date & Time (Top Left)",
        bnSlot: "বার, তারিখ ও সময় (ওপরে বামে)",
        detail: {
          en: "Always include Day + Date on Line 1 and Evening/Night Time on Line 2 ('Saturday, 19 December 2026' / '10:15 p.m.').",
          bn: "১ম লাইনে বার ও তারিখ এবং ২য় লাইনে রাতের সময় (যেমন '10:15 p.m.') লিখুন।",
        },
        exampleLine: "Saturday, 19 December 2026  |  10:15 p.m.",
      },
      {
        slot: "2. Salutation (Optional Traditional)",
        bnSlot: "সম্বোধন (Dear Diary,)",
        detail: {
          en: "'Dear Diary,' sets an instant personal journal voice.",
          bn: "'Dear Diary,' লিখে ব্যক্তিগত অন্তরঙ্গতা তৈরি করুন।",
        },
      },
      {
        slot: "3. Emotional Opening + Key Event (Past Tense)",
        bnSlot: "অনুভূতিপূর্ণ সূচনা ও মূল ঘটনা",
        detail: {
          en: "Lead with your emotion right now ('What an unforgettable evening this has been!'), then briefly recount what happened.",
          bn: "বর্তমান অনুভূতি দিয়ে শুরু করে দিনের বিশেষ ঘটনাটি সংক্ষেপে বর্ণনা করুন।",
        },
      },
      {
        slot: "4. Inner Reflection & Future Resolve + First Name",
        bnSlot: "আত্মোপলব্ধি, সংকল্প ও ডাকনাম",
        detail: {
          en: "Share what the day taught you and end gently ('Time to sleep now—tomorrow brings a fresh start.') + First Name only.",
          bn: "আজকের দিন কী শিক্ষা দিল তা লিখে কেবল নিজের ডাকনাম দিয়ে শেষ করুন।",
        },
      },
    ],
    procedure: [
      {
        step: 1,
        title: { en: "Place Day, Date & Night Time at Top Left", bn: "বাম দিকে বার, তারিখ ও রাতের সময় লিখুন" },
        instruction: {
          en: "Diaries are usually written at the end of the day—so pick a realistic evening/night timestamp like '9:45 p.m.' or '10:30 p.m.'.",
          bn: "দিনলিপি সাধারণত দিনের শেষে লেখা হয়, তাই রাত ৯:৩০–১০:৩০-এর মতো বাস্তবসম্মত সময় বসান।",
        },
      },
      {
        step: 2,
        title: { en: "Lead With Feeling, Not Just a Dry Schedule", bn: "কেবল সময়সূচি নয়, অনুভূতি দিয়ে শুরু করুন" },
        instruction: {
          en: "Avoid 'Today I woke up at 7 and brushed my teeth.' Jump straight into the emotional highlight of the day.",
          bn: "সকালে ঘুম থেকে ওঠার একঘেয়ে তালিকা বাদ দিয়ে সরাসরি দিনের সবচেয়ে আবেগঘন মুহূর্তটি দিয়ে শুরু করুন।",
        },
      },
      {
        step: 3,
        title: { en: "Blend Past Events With Present Reflection", bn: "ঘটনার বিবরণের সাথে নিজের উপলব্ধি মেশান" },
        instruction: {
          en: "Use Past Tense to narrate what happened, Present Perfect/Simple for how you feel right now, and 'will / hope to' for your tomorrow's resolve.",
          bn: "ঘটনার জন্য Past Tense, বর্তমান অনুভূতির জন্য Present Tense এবং ভবিষ্যৎ সংকল্পের জন্য Future Tense ব্যবহার করুন।",
        },
      },
      {
        step: 4,
        title: { en: "Close Warmly With First Name Only", bn: "ডাকনাম দিয়ে আন্তরিকভাবে শেষ করুন" },
        instruction: {
          en: "Never write 'Yours sincerely' in a diary! Just sign your first name cleanly at the bottom left.",
          bn: "দিনলিপিতে কখনো 'Yours sincerely' লিখবেন না—শেষে শুধু নিজের ডাকনাম লিখুন।",
        },
      },
    ],
    phraseBank: [
      {
        purpose: { en: "Expressive Journal Openings", bn: "অনুভূতিপূর্ণ দিনলিপির সূচনা" },
        phrases: [
          { en: "What an extraordinary day this has been—my heart is still racing with joy!", bn: "আজ কী অসাধারণ একটা দিন কাটল—আনন্দে এখনো মন ভরে আছে!" },
          { en: "Tonight I feel both exhausted and deeply grateful for how everything turned out.", bn: "আজ রাতে ক্লান্ত লাগলেও সবকিছু সুন্দরভাবে সম্পন্ন হওয়ায় ভীষণ কৃতজ্ঞ বোধ করছি।" },
        ],
      },
      {
        purpose: { en: "Reflective Closings", bn: "আত্মবিশ্লেষণী সমাপ্তি" },
        phrases: [
          { en: "Today taught me a lesson no textbook ever could.", bn: "আজকের দিনটা আমাকে এমন এক শিক্ষা দিল যা কোনো পাঠ্যবই দিতে পারত না।" },
          { en: "It's getting late—time to rest and face tomorrow with renewed calm.", bn: "অনেক রাত হলো—এবার ঘুমিয়ে নতুন উদ্যমে আগামীকাল শুরু করতে হবে।" },
        ],
      },
    ],
    dos: [
      { en: "Always write Day, Date, and Time clearly at the top left.", bn: "ওপরে বামে বার, তারিখ ও সময় অবশ্যই লিখুন।" },
      { en: "Write honestly in First Person ('I', 'me', 'my') highlighting real emotions.", bn: "First Person-এ সত্যিকারের আবেগ ও উপলব্ধি প্রকাশ করুন।" },
    ],
    donts: [
      { en: "Never use formal letter sign-offs ('Yours faithfully', 'Regards') in a diary.", bn: "দিনলিপিতে কখনো 'Yours faithfully' বা দাপ্তরিক সমাপনী লিখবেন না।" },
      { en: "Avoid reciting an entire boring hour-by-hour routine unrelated to the core event.", bn: "মূল ঘটনার বাইরে সকাল থেকে রাতের একঘেয়ে রুটিন লিখবেন না।" },
    ],
    rubric: [
      {
        criterion: { en: "Diary Format", bn: "দিনলিপির ফরম্যাট" },
        weight: "20%",
        whatExaminersCheck: { en: "Day, Date, Time, 'Dear Diary,', first-name signature.", bn: "বার, তারিখ, সময়, সম্বোধন ও ডাকনাম।" },
      },
      {
        criterion: { en: "Emotional Depth & Reflection", bn: "আবেগ ও উপলব্ধির গভীরতা" },
        weight: "45%",
        whatExaminersCheck: { en: "Authentic inner voice, personal insight, and takeaway.", bn: "আন্তরিক অনুভূতি ও ব্যক্তিগত আত্মোপলব্ধি।" },
      },
      {
        criterion: { en: "Language & Tense Control", bn: "ভাষা ও Tense-এর শুদ্ধতা" },
        weight: "35%",
        whatExaminersCheck: { en: "Natural First-Person fluency and clean tense transitions.", bn: "সাবলীল ইংরেজি ও নির্ভুল কাল ব্যবহার।" },
      },
    ],
    models: [
      {
        id: "diary-first-stage-speech",
        title: { en: "Model 1: Overcoming Stage Fright During My First Public Speech", bn: "নমুনা ১: প্রথম মঞ্চভাষণের ভয় জয় করার অনুভূতি" },
        level: "Board / B1–B2",
        prompt: {
          en: "You delivered your first-ever public speech today in front of 300 listeners despite terrible nervousness beforehand. Record your feelings in a diary entry (120–150 words).",
          bn: "প্রচণ্ড ভয় কাটিয়ে আজ ৩০০ শ্রোতার সামনে প্রথমবার মঞ্চে ভাষণ দেওয়ার অভিজ্ঞতা ও অনুভূতি জানিয়ে একটি Diary Entry লেখো।",
        },
        layout: "diary",
        metaHeader: {
          day: "Saturday",
          date: "19 December 2026",
          time: "10:15 p.m.",
          salutation: "Dear Diary,",
          signatureName: "Ananya",
        },
        bodyParagraphs: [
          "I still can't quite believe I did it! All morning my palms were cold and my heart hammered every time I pictured three hundred faces staring up at the auditorium stage. Twice I almost told our teacher that I had a sore throat and wanted to back out.",
          "When my name was finally announced, my voice trembled slightly on the opening greeting. Then I spotted my friends nodding warmly from the third row, took one slow breath, and forgot the cue cards completely. By the second paragraph, the words flowed naturally, and when I finished my closing call to action, the whole hall broke into genuine applause!",
          "Tonight I realize that courage isn't the absence of fear—it's stepping up to the microphone even while your knees shake. I'm so glad I didn't quit. Time to sleep with a quiet smile.",
        ],
        annotations: [
          { en: "Authentic first-person emotional arc: Pre-speech dread → Turning point on stage → Deep personal realization.", bn: "ভয় → সাহস সঞ্চয় → সাফল্য ও আত্মোপলব্ধি—নিখুঁত দিনলিপির ছন্দ।" },
        ],
      },
      {
        id: "diary-tree-planting",
        title: { en: "Model 2: A Fulfilling Sunday at Our Village Tree-Plantation Drive", bn: "নমুনা ২: গ্রামে বৃক্ষরোপণ অভিযানের তৃপ্তিময় অভিজ্ঞতা" },
        level: "Reflective / B1",
        prompt: {
          en: "You spent your Sunday morning planting saplings along the village canal road with friends and neighbors. Write a diary entry (120–150 words) capturing your experience.",
          bn: "বন্ধু ও প্রতিবেশীদের সাথে গ্রামে বৃক্ষরোপণ করে কাটানো এক রবিবারের সকালের অভিজ্ঞতা নিয়ে একটি Diary Entry লেখো।",
        },
        layout: "diary",
        metaHeader: {
          day: "Sunday",
          date: "20 December 2026",
          time: "9:40 p.m.",
          salutation: "Dear Diary,",
          signatureName: "Suman",
        },
        bodyParagraphs: [
          "My boots are still caked with clay and my shoulders ache, yet tonight feels like one of the most meaningful Sundays of the entire year. At 7:30 a.m., nearly forty of us—schoolchildren, college friends, and village elders—gathered near the club ground with spades, bamboo tree-guards, and over two hundred mango, neem, and krishnachura saplings.",
          "What moved me most wasn't just the number of trees we planted, but watching elderly neighbours step out with buckets of water and promise to look after every sapling outside their gates. Even little children insisted on naming the trees they helped plant!",
          "Ten summers from now, travellers walking down that dusty road will rest under shade that began with our muddy hands today. I want to organize a monthly check-up walk so every single sapling survives.",
        ],
        annotations: [
          { en: "Starts with vivid physical sensory detail ('boots still caked with clay') and ends with a forward-looking personal resolve.", bn: "জীবন্ত অনুভূতি দিয়ে শুরু করে ভবিষ্যতের সুন্দর সংকল্পে সমাপ্ত।" },
        ],
      },
    ],
    checklist: [
      { en: "Did I write Day, Date, and Evening/Night Time at top left?", bn: "ওপরে বামে বার, তারিখ ও রাতের সময় লিখেছি কি?" },
      { en: "Did I focus on genuine emotions and reflection in First Person ('I / my')?", bn: "First Person-এ সত্যিকারের অনুভূতি ও উপলব্ধি প্রকাশ হয়েছে কি?" },
      { en: "Did I sign with ONLY my first name (no 'Yours sincerely')?", bn: "কেবল ডাকনাম দিয়ে শেষ করেছি কি?" },
    ],
    practicePrompts: [
      {
        id: "prac-diary-1",
        title: { en: "The Night Before a Big Exam or Interview", bn: "গুরুত্বপূর্ণ পরীক্ষা বা সাক্ষাৎকারের আগের রাত" },
        prompt: {
          en: "Write a 120–150 word diary entry on the night before your biggest examination or job interview, capturing your mix of nerves, gratitude, and quiet confidence.",
          bn: "বড় কোনো পরীক্ষা বা চাকরির ইন্টারভিউয়ের আগের রাতের অনুভূতি ও আত্মবিশ্বাস নিয়ে ১২০–১৫০ শব্দের একটি Diary Entry লেখো।",
        },
        hints: ["Use 10:30 p.m. timestamp", "Contrast nerves with months of preparation", "End with calm resolve & first name"],
      },
    ],
  },

  // =========================================================================
  // W16: CHART, GRAPH & DATA INTERPRETATION (ANALYTICAL PARAGRAPH)
  // =========================================================================
  {
    number: "16",
    slug: "data-interpretation-writing",
    category: "creative",
    title: {
      en: "Chart, Graph & Data Interpretation (Analytical Paragraph)",
      bn: "চার্ট, গ্রাফ ও তথ্য বিশ্লেষণ (Analytical Paragraph / IELTS Task 1)",
    },
    subtitle: {
      en: "Report trends, comparisons, peaks, and proportions objectively with precision data vocabulary for CBSE Analytical Paragraphs and IELTS Academic Task 1.",
      bn: "সারণি, বার-চার্ট বা লাইন-গ্রাফের তথ্য থেকে নিরপেক্ষ Overview, তুলনা ও সঠিক প্রবণতা-শব্দভাণ্ডারসহ বিশ্লেষণ লেখা শিখুন।",
    },
    overview: {
      en: "Data Interpretation / Analytical Paragraph writing turns numbers from a table, bar chart, line graph, or pie chart into crisp, objective English prose. The golden formula is 4 parts: (1) Paraphrased Introduction, (2) High-Level Overview of the biggest trend (NO raw numbers yet!), (3) Key Comparative Figures grouped logically, and (4) Concise Synthesis—with ZERO personal opinions or invented reasons.",
      bn: "টেবিল, পাই-চার্ট বা গ্রাফের সংখ্যাগত তথ্যকে নিরপেক্ষ ও প্রাঞ্জল ইংরেজিতে বিশ্লেষণ করাই Analytical Paragraph / Data Interpretation। এর মূল কাঠামো: (১) বিষয়ের সংক্ষিপ্ত পরিচয়, (২) প্রধান প্রবণতার Overview, (৩) তুলনামূলক পরিসংখ্যান এবং (৪) সংক্ষিপ্ত সারসংক্ষেপ—নিজের মনগড়া কারণ কখনোই জুড়বেন না।",
    },
    cefr: "B2 – C2",
    wordLimitLabel: "140 – 190 words",
    targetMinWords: 130,
    targetMaxWords: 200,
    tone: { en: "Strictly Objective, Analytical & Data-Driven", bn: "সম্পূর্ণ নিরপেক্ষ, বিশ্লেষণাত্মক ও তথ্যনির্ভর" },
    examTags: ["IELTS Academic Task 1", "CBSE Class 10–12", "Corporate Reports"],
    blueprint: [
      {
        slot: "1. Paraphrased Introduction (1–2 Sentences)",
        bnSlot: "ভূমিকা (প্রশ্নকে নিজের ভাষায়)",
        detail: {
          en: "State what the chart/table illustrates, the categories/groups compared, and the time period/units.",
          bn: "চার্ট বা টেবিলটি কী তথ্য, কোন সময়কাল ও কোন এককে দেখাচ্ছে তা নিজের ভাষায় লিখুন।",
        },
        exampleLine: "The bar chart compares the percentage of urban and rural students using four digital study modes between 2021 and 2026.",
      },
      {
        slot: "2. The Overview (Most Important Scoring Slot!)",
        bnSlot: "সামগ্রিক প্রবণতা (Overview — সবচেয়ে গুরুত্বপূর্ণ)",
        detail: {
          en: "Summarize the 2 biggest takeaways (highest, lowest, sharpest rise/drop) WITHOUT cluttering it with every exact number.",
          bn: "সবচেয়ে বড় পরিবর্তন, সর্বোচ্চ ও সর্বনিম্ন প্রবণতা ২টি বাক্যে তুলে ধরুন।",
        },
      },
      {
        slot: "3. Key Feature Details & Comparisons (1–2 Body Paragraphs)",
        bnSlot: "সুনির্দিষ্ট সংখ্যা ও তুলনামূলক বিশ্লেষণ",
        detail: {
          en: "Group related data logically; compare figures using 'nearly double', 'whereas', 'by contrast', 'accounted for', and exact units (%, crores, hours).",
          bn: "সম্পর্কিত তথ্যগুলো দলবদ্ধ করে সঠিক এককসহ ('nearly double', 'whereas', 'accounted for') তুলনা করুন।",
        },
      },
    ],
    procedure: [
      {
        step: 1,
        title: { en: "Scan Axes, Units & Time Period First", bn: "অক্ষ, একক ও সময়কাল আগে ভালোভাবে দেখুন" },
        instruction: {
          en: "Check whether figures are percentages (%), millions, or hours, and check the years to pick the right tense (Past Simple for past years like 2020–2025; Present Simple for timeless surveys).",
          bn: "একক (%, সংখ্যা, ঘণ্টা) এবং সাল দেখে সঠিক Tense (অতীত সাল হলে Past Simple, সাধারণ সমীক্ষা হলে Present Simple) স্থির করুন।",
        },
      },
      {
        step: 2,
        title: { en: "Write an Unmistakable 'Overall,' Overview", bn: "স্পষ্ট 'Overall,' অনুচ্ছেদ লিখুন" },
        instruction: {
          en: "Examiners look immediately for an Overview starting with 'Overall, it is evident that...'. Highlight the dominant leader, biggest loser, and overall direction.",
          bn: "'Overall, it is clear that...' দিয়ে সবচেয়ে বড় প্রবণতা ও সর্বোচ্চ-সর্বনিম্ন চিত্র তুলে ধরুন।",
        },
      },
      {
        step: 3,
        title: { en: "Compare Instead of Mechanically Listing Every Row", bn: "প্রতিটি সারি আলাদা না বলে তুলনা করুন" },
        instruction: {
          en: "Don't write 'A was 20%. B was 40%. C was 10%.' Instead compare: 'B accounted for 40%—exactly double A's share (20%) and four times higher than C (10%).'",
          bn: "একঘেয়েভাবে প্রতি সংখ্যার তালিকা না করে 'double', 'nearly half', 'surpassed', 'whereas' দিয়ে তুলনা করুন।",
        },
      },
      {
        step: 4,
        title: { en: "Report ONLY What the Data Shows", bn: "কেবল প্রদত্ত তথ্যই লিখুন—অনুমান নয়" },
        instruction: {
          en: "Never speculate on outside causes not printed on the chart (e.g., avoid 'This rose because people became richer') and never insert personal advice.",
          bn: "চার্টে না থাকা কোনো বাইরের কারণ অনুমান করবেন না এবং নিজের পরামর্শ দেবেন না।",
        },
      },
    ],
    phraseBank: [
      {
        purpose: { en: "Describing Trends (Up / Down / Steady)", bn: "বৃদ্ধি, হ্রাস ও স্থিতিশীলতার শব্দভাণ্ডার" },
        phrases: [
          { en: "rose steadily / climbed sharply / surged from X to Y / doubled over the five-year period", bn: "ধারাবাহিক বৃদ্ধি / দ্রুত বৃদ্ধি / দ্বিগুণ হওয়া" },
          { en: "declined gradually / dropped sharply / fell by nearly a third / bottomed out at X%", bn: "ধীরে ধীরে হ্রাস / তীব্র পতন / সর্বনিম্নে পৌঁছানো" },
          { en: "remained stable / plateaued at around X% / fluctuated modestly between X and Y", bn: "স্থির থাকা / সামান্য ওঠানামা করা" },
        ],
      },
      {
        purpose: { en: "Proportions & Comparisons", bn: "অনুপাত ও তুলনামূলক বাক্যাংশ" },
        phrases: [
          { en: "accounted for the largest share at X%, whereas [Y] represented only Z%", bn: "সর্বোচ্চ অংশ দখল করে..., যেখানে..." },
          { en: "just over a quarter (26%) · nearly half (48%) · almost two-thirds (65%) · roughly three times as high as", bn: "এক-চতুর্থাংশের সামান্য বেশি · প্রায় অর্ধেক · প্রায় দুই-তৃতীয়াংশ" },
        ],
      },
    ],
    dos: [
      { en: "Include a clear 'Overall,' overview summarizing the main trend.", bn: "অবশ্যই একটি স্পষ্ট 'Overall,' সারসংক্ষেপ অনুচ্ছেদ রাখুন।" },
      { en: "Cite exact figures with their proper units (%, hours, tonnes) to back up every claim.", bn: "প্রতিটি বক্তব্যের সাথে সঠিক এককসহ প্রকৃত সংখ্যা উল্লেখ করুন।" },
      { en: "Match Verb Tense to the chart's dates (Past Simple for past years).", bn: "চার্টের সাল অনুযায়ী সঠিক Tense ব্যবহার করুন।" },
    ],
    donts: [
      { en: "Never invent external reasons or personal opinions not shown in the data.", bn: "চার্টে উল্লেখ নেই এমন কোনো ব্যক্তিগত মত বা কারণ অনুমান করবেন না।" },
      { en: "Do not copy the exact wording of the prompt headline verbatim.", bn: "প্রশ্নের শিরোনাম হুবহু কপি করবেন না—নিজের ভাষায় Paraphrase করুন।" },
    ],
    rubric: [
      {
        criterion: { en: "Overview & Key Trends", bn: "Overview ও মূল প্রবণতা" },
        weight: "35%",
        whatExaminersCheck: { en: "Clear paraphrased intro + sharp overview capturing major peaks/shifts.", bn: "নিজের ভাষায় ভূমিকা ও মূল প্রবণতার স্পষ্ট সারসংক্ষেপ।" },
      },
      {
        criterion: { en: "Data Accuracy & Comparisons", bn: "সংখ্যার নির্ভুলতা ও তুলনা" },
        weight: "35%",
        whatExaminersCheck: { en: "Exact figures, accurate units, meaningful cross-comparisons.", bn: "নির্ভুল পরিসংখ্যান ও অর্থবহ তুলনা।" },
      },
      {
        criterion: { en: "Analytical Vocabulary & Grammar", bn: "বিশ্লেষণী শব্দভাণ্ডার ও ব্যাকরণ" },
        weight: "30%",
        whatExaminersCheck: { en: "Varied trend verbs/adverbs, proportions, zero speculation.", bn: "বৈচিত্র্যময় trend verb ও নিরপেক্ষ ব্যাকরণ।" },
      },
    ],
    models: [
      {
        id: "data-study-modes",
        title: { en: "Model 1: Table Analysis — How High-School Students Spent Daily Study Time (2021 vs. 2026)", bn: "নমুনা ১: সারণি বিশ্লেষণ — শিক্ষার্থীদের দৈনিক পড়াশোনার মাধ্যম (২০২১ বনাম ২০২৬)" },
        level: "IELTS Academic Task 1 / CBSE / B2–C1",
        prompt: {
          en: "The table below shows the percentage of daily self-study time Indian high-school students allocated to four learning mediums in 2021 and 2026. Write an analytical summary (150–180 words).",
          bn: "নিচের সারণিটি ২০২১ ও ২০২৬ সালে শিক্ষার্থীদের দৈনিক স্ব-অধ্যয়নের ৪টি মাধ্যমের শতকরা হার দেখাচ্ছে। ১৫০–১৮০ শব্দে একটি বিশ্লেষণ লেখো।",
        },
        sourceInput: {
          label: { en: "Source Data Table (% of Daily Self-Study Time)", bn: "প্রদত্ত তথ্যসারণি" },
          content:
            "Printed Textbooks & Notes: 2021 = 52%  →  2026 = 34%\nRecorded Video Lectures: 2021 = 28%  →  2026 = 22%\nInteractive Web Platforms & Mock Drills: 2021 = 12%  →  2026 = 32%\nOffline Group Tuition / Peer Study: 2021 = 8%  →  2026 = 12%",
        },
        layout: "prose",
        metaHeader: { headline: "Shift in High-School Self-Study Mediums (2021–2026)" },
        bodyParagraphs: [
          "The given table compares the proportion of daily self-study time that Indian high-school students devoted to four distinct learning mediums in 2021 and 2026.",
          "Overall, while printed textbooks remained the single largest study medium in both years, learners shifted dramatically away from passive reading and video watching toward interactive online platforms and timed practice drills.",
          "In 2021, printed textbooks and handwritten notes accounted for just over half of all study time at 52%, followed by recorded video lectures at 28%. By contrast, interactive web platforms represented only 12%, and offline peer study stood at a modest 8%.",
          "By 2026, however, the distribution became far more balanced. Interactive web platforms and mock drills surged nearly threefold, climbing by 20 percentage points to reach 32%—nearly matching printed textbooks, which declined sharply by 18 points to 34%. Over the same five-year span, recorded video lectures fell modestly to 22%, whereas offline group and peer study rose slightly from 8% to 12%.",
        ],
        annotations: [
          { en: "Follows the exact IELTS Band 8+ / CBSE 4-part blueprint: Paraphrased Intro → Overall Overview → 2021 Baseline → 2026 Comparative Shifts.", bn: "আদর্শ ৪-ধাপের কাঠামো: ভূমিকা → Overview → ২০২১-এর ভিত্তি → ২০২৬-এর তুলনামূলক পরিবর্তন।" },
          { en: "Uses crisp quantitative phrasing ('just over half', 'surged nearly threefold', 'by 20 percentage points', 'declined sharply') with zero outside speculation.", bn: "নিখুঁত সংখ্যাগত শব্দচয়ন ব্যবহৃত হয়েছে এবং কোনো মনগড়া কারণ যোগ করা হয়নি।" },
        ],
      },
      {
        id: "data-household-water",
        title: { en: "Model 2: Pie-Chart Breakdown — Monthly Household Electricity Usage", bn: "নমুনা ২: পাই-চার্ট বিশ্লেষণ — গৃহস্থালির মাসিক বিদ্যুৎ ব্যবহার" },
        level: "CBSE Analytical Paragraph / B2",
        prompt: {
          en: "Write a 140–160 word analytical paragraph interpreting the breakdown of monthly electricity consumption in an average urban Indian home during summer.",
          bn: "গ্রীষ্মকালে একটি শহুরে পরিবারের মাসিক বিদ্যুৎ খরচের শতকরা হার নিয়ে ১৪০–১৬০ শব্দের একটি Analytical Paragraph লেখো।",
        },
        sourceInput: {
          label: { en: "Pie Chart Data (Summer Monthly Electricity Share)", bn: "পাই-চার্টের তথ্য" },
          content:
            "Air Conditioning & Ceiling Fans: 46%  |  Refrigerator & Kitchen Appliances: 22%  |  Lighting (LEDs & Tubes): 14%  |  Computers, TV & Chargers: 11%  |  Water Pump & Miscellaneous: 7%",
        },
        layout: "prose",
        metaHeader: { headline: "Breakdown of Summer Household Electricity Consumption" },
        bodyParagraphs: [
          "The pie chart illustrates how an average urban Indian household distributes its monthly electricity consumption across five domestic categories during summer. Overall, space cooling dominates domestic power demand, accounting for nearly half of the entire electricity bill, whereas water pumping and miscellaneous loads form the smallest share.",
          "Specifically, air conditioners and ceiling fans consume the largest proportion at 46%—more than double the share of refrigerators and kitchen appliances, which rank second at 22%. Together, cooling and kitchen refrigeration alone make up over two-thirds (68%) of total household usage. By comparison, household lighting accounts for a moderate 14%, closely followed by computers, televisions, and personal device chargers at 11%. Water pumps and miscellaneous electrical equipment represent the remaining 7%. In summary, summer electricity consumption is overwhelmingly driven by cooling and kitchen appliances, while lighting and electronics contribute a comparatively modest quarter of total demand.",
        ],
        annotations: [
          { en: "Combines categories intelligently ('Together, cooling and kitchen refrigeration alone make up over two-thirds (68%)') to demonstrate true analytical synthesis.", bn: "দুটি বড় খাতকে একত্র করে দুই-তৃতীয়াংশ (৬৮%) দেখানোয় বিশ্লেষণটি অনেক উচ্চমানের হয়েছে।" },
        ],
      },
    ],
    checklist: [
      { en: "Did I paraphrase the prompt in Sentence 1 instead of copying it verbatim?", bn: "ভূমিকায় প্রশ্নটি কি হুবহু না তুলে নিজের ভাষায় লিখেছি?" },
      { en: "Did I include a clear 'Overall,' overview of the top trends?", bn: "স্পষ্ট 'Overall,' সারসংক্ষেপ দেওয়া হয়েছে কি?" },
      { en: "Did I compare numbers actively (double, nearly half, whereas) with accurate units?", bn: "সঠিক এককসহ সংখ্যাগুলোর মধ্যে তুলনা করা হয়েছে কি?" },
      { en: "Did I stay 100% objective with ZERO invented reasons or opinions?", bn: "বাইরের কোনো অনুমান বা ব্যক্তিগত মতামত বাদ দেওয়া হয়েছে কি?" },
    ],
    practicePrompts: [
      {
        id: "prac-data-1",
        title: { en: "Library Book Borrowing by Genre", bn: "গ্রন্থাগারে বিষয়ভিত্তিক বই ধার নেওয়ার হার" },
        prompt: {
          en: "Write a 140–160 word analytical paragraph based on these annual college-library borrowing shares: Competitive Exam Guides 38%, Fiction & Literature 26%, Science & Tech Reference 20%, Biographies & History 11%, Periodicals & Others 5%.",
          bn: "কলেজ গ্রন্থাগারের বাৎসরিক বই ধার নেওয়ার এই শতকরা হারগুলো নিয়ে ১৪০–১৬০ শব্দের একটি Analytical Paragraph লেখো।",
        },
        hints: ["Paraphrase intro + Overall trend", "Group top two genres (38% + 26% = 64% — nearly two-thirds)", "Contrast highest (38%) vs lowest (5%)"],
      },
    ],
  },
];
