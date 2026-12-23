import type { WritingGuide } from "./types";

export const ACADEMIC_WRITING_GUIDES: WritingGuide[] = [
  // =========================================================================
  // W01: PARAGRAPH WRITING
  // =========================================================================
  {
    number: "01",
    slug: "paragraph-writing",
    category: "academic",
    title: {
      en: "Paragraph Writing",
      bn: "অনুচ্ছেদ রচনা (Paragraph Writing)",
    },
    subtitle: {
      en: "Master the single-unit PEEL architecture for descriptive, narrative, expository, and argumentative paragraphs.",
      bn: "একটি একক অনুচ্ছেদে মূল ভাব, যুক্তি, উদাহরণ ও উপসংহার সাজানোর নিখুঁত PEEL পদ্ধতি শিখুন।",
    },
    overview: {
      en: "A paragraph is a self-contained miniature essay built around ONE controlling idea. Unlike an essay, it is NEVER split into multiple paragraphs—every sentence must connect smoothly to the opening Topic Sentence and end with a memorable Concluding Sentence.",
      bn: "Paragraph বা অনুচ্ছেদ হলো একটি মাত্র মূল ভাবকে কেন্দ্র করে রচিত স্বয়ংসম্পূর্ণ লেখা। রচনার মতো এখানে একাধিক প্যারা করা যাবে না—প্রতিটি বাক্য প্রথম Topic Sentence-কে সমর্থন করবে এবং একটি সুন্দর উপসংহারে শেষ হবে।",
    },
    cefr: "A2 – B2",
    wordLimitLabel: "100 – 150 words",
    targetMinWords: 100,
    targetMaxWords: 160,
    tone: { en: "Clear, Focused & Cohesive", bn: "স্পষ্ট, সংহত ও প্রাঞ্জল" },
    examTags: ["Board Exams", "WBCS / PSC", "School & College"],
    blueprint: [
      {
        slot: "1. Title (Centered)",
        bnSlot: "শিরোনাম (মাঝখানে)",
        detail: {
          en: "Short, capitalized title naming the exact topic without a full stop.",
          bn: "সংক্ষিপ্ত ও আকর্ষণীয় শিরোনাম (শেষে ফুলস্টপ বসবে না)।",
        },
        exampleLine: "The Value of Reading Books",
      },
      {
        slot: "2. Topic Sentence (P — Point)",
        bnSlot: "সূচনা বাক্য (মূল বক্তব্য)",
        detail: {
          en: "First sentence introducing the topic AND your central angle.",
          bn: "প্রথম বাক্যেই বিষয়ের মূল ধারণা ও দৃষ্টিকোণ স্পষ্ট করুন।",
        },
        exampleLine: "Reading books remains one of the most rewarding habits for sharpening the human mind.",
      },
      {
        slot: "3. Supporting Sentences (E + E — Explain & Example)",
        bnSlot: "ব্যাখ্যা ও উদাহরণ (৪–৬ বাক্য)",
        detail: {
          en: "Develop the main point with reasons, facts, and one concrete example linked via transitions.",
          bn: "কারণ, তথ্য ও বাস্তব উদাহরণ দিয়ে মূল ভাবটিকে সংযোগকারী শব্দসহ ব্যাখ্যা করুন।",
        },
        exampleLine: "Firstly, ... Moreover, ... For instance, ...",
      },
      {
        slot: "4. Clincher / Concluding Sentence (L — Link)",
        bnSlot: "সমাপ্তি বাক্য (উপসংহার)",
        detail: {
          en: "Restate the core message in fresh words and leave a lasting takeaway.",
          bn: "নতুন ভাষায় মূল বক্তব্যটির সারমর্ম টেনে সুন্দরভাবে শেষ করুন।",
        },
        exampleLine: "In short, a daily reading habit quietly builds wisdom that lasts a lifetime.",
      },
    ],
    procedure: [
      {
        step: 1,
        title: { en: "Decode the Prompt & Pick One Angle", bn: "প্রশ্ন বুঝে একটি মূল দিক ঠিক করুন" },
        instruction: {
          en: "Read the topic or given hints carefully. Decide whether the paragraph is descriptive (painting a picture), expository (explaining causes/benefits), or narrative (recounting an event).",
          bn: "বিষয় ও দেওয়া সূত্রগুলো মন দিয়ে পড়ুন। লেখাটি বর্ণনামূলক, ব্যাখ্যামূলক নাকি ঘটনাবিবরণী—তা স্থির করুন।",
        },
      },
      {
        step: 2,
        title: { en: "Draft a Crisp Topic Sentence", bn: "শক্তিশালী Topic Sentence লিখুন" },
        instruction: {
          en: "Write one direct opening sentence stating both the subject and the controlling idea. Avoid generic fillers like 'Today I am going to write about...'.",
          bn: "সরাসরি মূল বক্তব্য দিয়ে শুরু করুন। 'Today I am going to write about...'-এর মতো দুর্বল বাক্য এড়িয়ে চলুন।",
        },
        proTip: {
          en: "If a reader reads only your first sentence, they should immediately know what the entire paragraph argues.",
          bn: "প্রথম বাক্যটি পড়লেই পাঠক যেন পুরো অনুচ্ছেদের মূল সুর বুঝে যায়।",
        },
      },
      {
        step: 3,
        title: { en: "Expand Using PEEL (3–4 Supporting Ideas)", bn: "PEEL পদ্ধতিতে ৩–৪টি যুক্তি সাজান" },
        instruction: {
          en: "Group your hints in logical order—chronological, cause-to-effect, or general-to-specific. Back every claim with a brief reason or real-life illustration.",
          bn: "দেওয়া পয়েন্টগুলো যুক্তিগত ক্রমে (কারণ → ফল বা সময়ক্রম) সাজিয়ে প্রতিটি বক্তব্যের সপক্ষে সংক্ষিপ্ত উদাহরণ দিন।",
        },
      },
      {
        step: 4,
        title: { en: "Weave Smooth Transitions", bn: "সংযোগকারী শব্দ দিয়ে প্রবাহ তৈরি করুন" },
        instruction: {
          en: "Connect adjacent sentences with cohesive markers (Furthermore, However, As a result, For instance) and vary sentence lengths so the prose flows naturally.",
          bn: "বাক্যগুলোর মাঝে Furthermore, However, For instance, As a result ব্যবহার করুন এবং ছোট-বড় বাক্যের বৈচিত্র্য রাখুন।",
        },
      },
      {
        step: 5,
        title: { en: "Write the Clincher & Audit Word Count", bn: "সমাপ্তি বাক্য লিখে শব্দসংখ্যা ও ব্যাকরণ যাচাই করুন" },
        instruction: {
          en: "Close with a summarizing sentence without introducing a brand-new topic. Keep everything in ONE single paragraph and check tense consistency and subject–verb agreement.",
          bn: "কোনো নতুন বিষয় না এনে সুন্দর উপসংহার টানুন। পুরো লেখাটি একটিই অনুচ্ছেদে রাখুন এবং Tense ও বানান যাচাই করুন।",
        },
      },
    ],
    phraseBank: [
      {
        purpose: { en: "Strong Opening Frames", bn: "শক্তিশালী শুরুর বাক্য" },
        phrases: [
          { en: "[Topic] plays an indispensable role in shaping modern life.", bn: "আধুনিক জীবন গঠনে [বিষয়] অপরিহার্য ভূমিকা পালন করে।" },
          { en: "In today's fast-paced world, few habits are as valuable as [Topic].", bn: "আজকের দ্রুতগতির বিশ্বে [বিষয়]-এর মতো মূল্যবান অভ্যাস খুব কমই আছে।" },
          { en: "Among the pressing challenges of our time, [Topic] demands urgent attention.", bn: "আমাদের সময়ের জরুরি সমস্যাগুলোর মধ্যে [বিষয়] দ্রুত মনোযোগ দাবি করে।" },
        ],
      },
      {
        purpose: { en: "Adding Points & Examples", bn: "যুক্তি ও উদাহরণ যোগ করতে" },
        phrases: [
          { en: "First and foremost, ...", bn: "সর্বপ্রথম ও সবচেয়ে গুরুত্বপূর্ণ হলো..." },
          { en: "Furthermore / In addition to this, ...", bn: "অধিকন্তু / এর পাশাপাশি..." },
          { en: "For instance / A clear illustration of this is ...", bn: "উদাহরণস্বরূপ / এর একটি স্পষ্ট দৃষ্টান্ত হলো..." },
        ],
      },
      {
        purpose: { en: "Concluding Clinchers", bn: "সমাপ্তি বাক্যের কাঠামো" },
        phrases: [
          { en: "In short, cultivating [Topic] enriches both the individual and society.", bn: "সংক্ষেপে, [বিষয়] চর্চা ব্যক্তি ও সমাজ উভয়কেই সমৃদ্ধ করে।" },
          { en: "Therefore, timely collective action is the only path toward lasting change.", bn: "অতএব, স্থায়ী পরিবর্তনের জন্য সময়োপযোগী সম্মিলিত উদ্যোগই একমাত্র পথ।" },
        ],
      },
    ],
    dos: [
      { en: "Keep the entire composition strictly within ONE single indented/block paragraph.", bn: "সম্পূর্ণ অনুচ্ছেদটি অবশ্যই একটি মাত্র প্যারায় লিখুন।" },
      { en: "Stick to one dominant tense (Present Simple for facts/habits; Past Simple for past experiences).", bn: "পুরো লেখায় একই মূল Tense বজায় রাখুন।" },
      { en: "Cover every single hint provided in the exam prompt naturally.", bn: "প্রশ্নে দেওয়া প্রতিটি সূত্র স্বাভাবিকভাবে অন্তর্ভুক্ত করুন।" },
    ],
    donts: [
      { en: "Never break a paragraph writing answer into 2 or 3 separate paragraphs.", bn: "Paragraph-কে কখনো ২–৩টি আলাদা অনুচ্ছেদে ভাঙবেন না।" },
      { en: "Avoid bullet points or numbered subheadings inside a paragraph.", bn: "অনুচ্ছেদের ভেতরে বুলেট পয়েন্ট বা সাব-হেডিং ব্যবহার করবেন না।" },
      { en: "Do not introduce an unrelated new argument in the final sentence.", bn: "শেষ বাক্যে সম্পূর্ণ নতুন কোনো যুক্তি তুলবেন না।" },
    ],
    rubric: [
      {
        criterion: { en: "Title & Unity", bn: "শিরোনাম ও একতা" },
        weight: "20%",
        whatExaminersCheck: { en: "Relevant title and every sentence focused on one central idea.", bn: "মানানসই শিরোনাম এবং একটি মাত্র মূল ভাবের ওপর কেন্দ্রিত লেখা।" },
      },
      {
        criterion: { en: "Content & Coverage", bn: "বিষয়বস্তু ও তথ্য" },
        weight: "40%",
        whatExaminersCheck: { en: "All prompt hints covered with clear reasoning and concrete examples.", bn: "দেওয়া সব পয়েন্টের যুক্তিপূর্ণ ও উদাহরণসহ ব্যাখ্যা।" },
      },
      {
        criterion: { en: "Coherence & Grammar", bn: "প্রবাহ ও ব্যাকরণ" },
        weight: "40%",
        whatExaminersCheck: { en: "Smooth linkers, accurate tense/agreement, clean punctuation, word limit.", bn: "সঠিক সংযোগকারী শব্দ, নির্ভুল Tense, বিরামচিহ্ন ও শব্দসীমা।" },
      },
    ],
    models: [
      {
        id: "para-reading",
        title: { en: "Model 1: The Importance of Tree Plantation", bn: "নমুনা ১: বৃক্ষরোপণের গুরুত্ব" },
        level: "Board / B1",
        prompt: {
          en: "Write a paragraph (120–150 words) on 'The Importance of Tree Plantation' using the hints: oxygen and shade — prevents soil erosion — combats global warming — community drives — duty of every citizen.",
          bn: "প্রদত্ত সূত্র অবলম্বনে 'The Importance of Tree Plantation' বিষয়ে ১২০–১৫০ শব্দের একটি অনুচ্ছেদ লেখো।",
        },
        layout: "prose",
        metaHeader: { headline: "The Importance of Tree Plantation" },
        bodyParagraphs: [
          "Tree plantation is one of the simplest yet most effective ways to safeguard life on Earth. Trees serve as the green lungs of our planet by absorbing harmful carbon dioxide and releasing life-giving oxygen while offering cool shade during scorching summers. Beyond purifying the air, their deep roots bind the topsoil firmly, preventing devastating soil erosion and lowering the intensity of monsoon floods. In an era of rising global temperatures and rapid urbanization, planting native saplings directly combats climate change and restores habitats for birds and pollinators. Moreover, community initiatives such as planting a sapling along roadsides, school grounds, and village embankments foster environmental awareness among young citizens. However, merely planting trees is not enough; nurturing and protecting them until maturity is equally vital. In short, planting a tree today is a timeless investment in a healthier, greener, and more livable tomorrow.",
        ],
        annotations: [
          { en: "Opens with a crisp Topic Sentence stating the controlling idea immediately.", bn: "প্রথম বাক্যেই বৃক্ষরোপণের মূল গুরুত্ব স্পষ্টভাবে তুলে ধরা হয়েছে।" },
          { en: "Uses smooth transitions ('Beyond purifying', 'In an era of', 'Moreover', 'However', 'In short') to glue every idea into one seamless block.", bn: "'Moreover', 'However', 'In short'-এর মতো সংযোগকারী শব্দ বাক্যগুলোর প্রবাহ অটুট রেখেছে।" },
          { en: "Exact length: ~143 words — squarely inside the 120–150 word exam sweet spot.", bn: "শব্দসংখ্যা প্রায় ১৪৩—পরীক্ষার নির্ধারিত সীমার একদম নিখুঁত মধ্যে।" },
        ],
      },
      {
        id: "para-rainy-day",
        title: { en: "Model 2: A Memorable Rainy Evening in My Village", bn: "নমুনা ২: আমার গ্রামে একটি স্মরণীয় বর্ষার সন্ধ্যা" },
        level: "Descriptive / B2",
        prompt: {
          en: "Write a descriptive paragraph (120–150 words) depicting a memorable rainy evening in your hometown or village.",
          bn: "তোমার গ্রাম বা শহরে কাটানো একটি স্মরণীয় বর্ষার সন্ধ্যার বর্ণনামূলক অনুচ্ছেদ লেখো।",
        },
        layout: "prose",
        metaHeader: { headline: "A Memorable Rainy Evening in My Village" },
        bodyParagraphs: [
          "Few sights match the serene magic of a monsoon evening settling over a Bengal village. Last July, towering slate-grey clouds gathered swiftly over the paddy fields, turning the late afternoon into twilight before a steady downpour broke across the tin roofs. Almost instantly, the earthy fragrance of wet soil drifted through the open windows, cooling the humid air. Along the narrow lane outside, rain-washed hibiscus petals floated beside tiny paper boats launched by laughing children, while frogs began their rhythmic chorus near the overflowing pond. Indoors, as the power flickered off, our family gathered on the verandah around a warm solar lantern, sipping steaming cups of ginger tea with crisp puffed rice and reciting old poems to the drumming of rain. That quiet, unhurried evening reminded me that life's richest joys rarely cost anything at all.",
        ],
        annotations: [
          { en: "Uses sensory details (sight: slate-grey clouds, smell: wet soil, sound: drumming of rain, taste: ginger tea) for vivid descriptive depth.", bn: "দৃশ্য, গন্ধ, শব্দ ও স্বাদের সূক্ষ্ম বর্ণনায় লেখাটি জীবন্ত হয়ে উঠেছে।" },
          { en: "Maintains consistent Past Simple narrative tense after a timeless Present Simple opening hook.", bn: "ভূমিকার পর পুরো বর্ণনায় নির্ভুল Past Simple Tense বজায় রাখা হয়েছে।" },
        ],
      },
    ],
    checklist: [
      { en: "Is there a short, relevant Title at the top?", bn: "ওপরে একটি সংক্ষিপ্ত ও প্রাসঙ্গিক শিরোনাম আছে কি?" },
      { en: "Is the entire piece written as ONE single paragraph (no extra paragraph breaks)?", bn: "পুরো লেখাটি কি একটি মাত্র অনুচ্ছেদে রাখা হয়েছে?" },
      { en: "Does Sentence 1 clearly state the main topic and angle?", bn: "প্রথম বাক্যেই কি মূল বক্তব্য স্পষ্ট হয়েছে?" },
      { en: "Did I include transitions (Moreover, However, For instance) and a closing clincher?", bn: "সংযোগকারী শব্দ ও সুন্দর সমাপ্তি বাক্য যোগ করা হয়েছে কি?" },
      { en: "Is the word count within the 100–150 word target?", bn: "শব্দসংখ্যা কি ১০০–১৫০ শব্দের মধ্যে রয়েছে?" },
    ],
    practicePrompts: [
      {
        id: "prac-para-1",
        title: { en: "Discipline in Student Life", bn: "ছাত্রজীবনে শৃঙ্খলা" },
        prompt: {
          en: "Write a 120–150 word paragraph on 'The Value of Discipline in Student Life'.",
          bn: "'ছাত্রজীবনে শৃঙ্খলার গুরুত্ব' বিষয়ে ১২০–১৫০ শব্দের একটি অনুচ্ছেদ লেখো।",
        },
        hints: ["Meaning of discipline", "Daily study routine", "Balance of rest & focus", "Long-term success"],
      },
      {
        id: "prac-para-2",
        title: { en: "Smartphones: Boon or Distraction?", bn: "স্মার্টফোন: আশীর্বাদ না বিভ্রান্তি?" },
        prompt: {
          en: "Write a balanced 120–150 word paragraph evaluating how smartphones affect daily learning.",
          bn: "দৈনন্দিন পড়াশোনায় স্মার্টফোনের প্রভাব নিয়ে ১২০–১৫০ শব্দের একটি ভারসাম্যপূর্ণ অনুচ্ছেদ লেখো।",
        },
        hints: ["Instant access to courses", "Risk of endless scrolling", "Digital boundaries", "Smart usage"],
      },
    ],
  },

  // =========================================================================
  // W02: ESSAY WRITING
  // =========================================================================
  {
    number: "02",
    slug: "essay-writing",
    category: "academic",
    title: {
      en: "Essay Writing (Argumentative & Expository)",
      bn: "প্রবন্ধ রচনা (Essay Writing)",
    },
    subtitle: {
      en: "Engineer high-scoring multi-paragraph essays with a compelling hook, sharp thesis statement, PEEL body paragraphs, and a decisive conclusion.",
      bn: "আকর্ষণীয় ভূমিকা, স্পষ্ট Thesis Statement, যুক্তিপূর্ণ মূল অনুচ্ছেদ ও দৃঢ় উপসংহারসহ উচ্চমানের প্রবন্ধ রচনার কৌশল শিখুন।",
    },
    overview: {
      en: "An essay explores a broad theme across 4 to 5 well-proportioned paragraphs: an Introduction ending in a clear Thesis Statement, 2–3 distinct Body Paragraphs (each proving one major pillar with evidence), an optional Counterargument/Rebuttal, and a synthesized Conclusion.",
      bn: "প্রবন্ধ বা Essay হলো ৪–৫টি সুবিন্যস্ত অনুচ্ছেদে কোনো বিষয়ের গভীর বিশ্লেষণ। এর সূচনায় একটি স্পষ্ট Thesis Statement, মাঝের অনুচ্ছেদগুলোতে আলাদা আলাদা যুক্তি ও উদাহরণ এবং শেষে একটি সংহত উপসংহার থাকে।",
    },
    cefr: "B1 – C2",
    wordLimitLabel: "250 – 400 words",
    targetMinWords: 250,
    targetMaxWords: 450,
    tone: { en: "Formal, Analytical & Objective", bn: "আনুষ্ঠানিক, বিশ্লেষণাত্মক ও যুক্তিনিষ্ঠ" },
    examTags: ["IELTS Task 2", "WBCS / UPSC / SSC", "Board Exams"],
    blueprint: [
      {
        slot: "1. Introduction (15%)",
        bnSlot: "ভূমিকা (১৫%)",
        detail: {
          en: "Hook (context/question/fact) → Narrowing bridge → Clear Thesis Statement outlining your stance.",
          bn: "প্রেক্ষাপট বা আকর্ষণীয় সূচনা → বিষয়ের অবতারণা → স্পষ্ট Thesis Statement (আপনার মূল অবস্থান)।",
        },
        exampleLine: "While artificial intelligence automates routine tasks, human judgment remains irreplaceable in education.",
      },
      {
        slot: "2. Body Paragraph 1 — Core Argument A (25%)",
        bnSlot: "মূল অনুচ্ছেদ ১ — প্রথম প্রধান যুক্তি (২৫%)",
        detail: {
          en: "PEEL: Topic sentence → Explanation → Real-world example/evidence → Link back to thesis.",
          bn: "একটি প্রধান যুক্তি তুলে ধরে ব্যাখ্যা ও বাস্তব উদাহরণ দিয়ে প্রমাণ করুন।",
        },
      },
      {
        slot: "3. Body Paragraph 2 — Core Argument B (25%)",
        bnSlot: "মূল অনুচ্ছেদ ২ — দ্বিতীয় প্রধান যুক্তি (২৫%)",
        detail: {
          en: "Introduce your second independent pillar without repeating Paragraph 1.",
          bn: "পুনরাবৃত্তি এড়িয়ে দ্বিতীয় স্বতন্ত্র যুক্তিটি উদাহরণসহ উপস্থাপন করুন।",
        },
      },
      {
        slot: "4. Body Paragraph 3 — Counterargument & Balance (20%)",
        bnSlot: "মূল অনুচ্ছেদ ৩ — ভিন্নমত ও ভারসাম্য (২০%)",
        detail: {
          en: "Acknowledge the opposing viewpoint fairly ('Critics argue that...') and refute or qualify it.",
          bn: "বিপরীত মতকে সংক্ষেপে স্বীকার করে যুক্তি দিয়ে নিজের অবস্থানকে আরও শক্তিশালী করুন।",
        },
      },
      {
        slot: "5. Conclusion (15%)",
        bnSlot: "উপসংহার (১৫%)",
        detail: {
          en: "Paraphrase the thesis, synthesize key pillars, and end with a forward-looking call to action.",
          bn: "নতুন ভাষায় মূল সিদ্ধান্তটি সংক্ষেপে তুলে ধরে ভবিষ্যতের দিকনির্দেশনা দিয়ে শেষ করুন।",
        },
      },
    ],
    procedure: [
      {
        step: 1,
        title: { en: "Spend 3 Minutes Outlining Before Writing", bn: "লেখার আগে ৩ মিনিটে খসড়া রূপরেখা তৈরি করুন" },
        instruction: {
          en: "Identify the exact essay type: Opinion (Agree/Disagree), Discussion (Both Views), Problem–Solution, or Advantages–Disadvantages. Jot down 1 thesis and 3 distinct paragraph points.",
          bn: "প্রবন্ধের ধরন (মতামত, সমস্যা-সমাধান, সুবিধা-অসুবিধা) বুঝে ১টি মূল অবস্থান ও ৩টি আলাদা অনুচ্ছেদের পয়েন্ট ঠিক করুন।",
        },
      },
      {
        step: 2,
        title: { en: "Craft an Authoritative Thesis Statement", bn: "দৃঢ় Thesis Statement লিখুন" },
        instruction: {
          en: "Place your Thesis Statement as the final sentence of Paragraph 1. It acts as the roadmap telling the examiner your exact stance and the 2–3 reasons you will prove.",
          bn: "প্রথম অনুচ্ছেদের শেষ বাক্যে আপনার মূল বক্তব্য (Thesis) স্পষ্টভাবে লিখুন, যা পুরো প্রবন্ধের দিকনির্দেশনা দেবে।",
        },
      },
      {
        step: 3,
        title: { en: "Follow One-Idea-Per-Paragraph Discipline", bn: "প্রতি অনুচ্ছেদে একটি করে প্রধান যুক্তি রাখুন" },
        instruction: {
          en: "Begin every body paragraph with a clear Topic Sentence. Use formal discourse markers (Consequently, Conversely, Notably) and avoid casual contractions ('don't' → 'do not').",
          bn: "প্রতিটি অনুচ্ছেদের শুরুতে মূল যুক্তিটি লিখুন। ফর্মাল ইংরেজিতে সংক্ষিপ্ত রূপ ('don't', 'can't') পরিহার করুন।",
        },
      },
      {
        step: 4,
        title: { en: "Include a Balanced Counterpoint", bn: "ভিন্নমত উল্লেখ করে যুক্তি ভারসাম্যপূর্ণ করুন" },
        instruction: {
          en: "Top-band essays (IELTS Band 8+ / WBCS Mains) never sound one-sided. Concede a valid limitation using 'Admittedly' or 'While it is true that...', then explain why your thesis still holds.",
          bn: "'Admittedly' বা 'While it is true that...' দিয়ে সীমাবদ্ধতা স্বীকার করে পরে নিজের মূল যুক্তি প্রতিষ্ঠা করলে নম্বর অনেক বাড়ে।",
        },
      },
      {
        step: 5,
        title: { en: "Synthesize — Never Introduce New Arguments at the End", bn: "উপসংহারে সারমর্ম টানুন, নতুন যুক্তি নয়" },
        instruction: {
          en: "Echo your thesis in fresh vocabulary, tie the body paragraphs together, and conclude with a realistic recommendation or reflection. Proofread for cohesion and academic register.",
          bn: "নতুন কোনো যুক্তি না এনে আগের যুক্তিগুলোর সমন্বয়ে একটি বাস্তবসম্মত সমাধান বা বার্তা দিয়ে শেষ করুন।",
        },
      },
    ],
    phraseBank: [
      {
        purpose: { en: "Thesis & Framing", bn: "ভূমিকা ও মূল অবস্থান" },
        phrases: [
          { en: "This essay contends that ... because ... and ...", bn: "এই প্রবন্ধের মূল বক্তব্য হলো..." },
          { en: "Although [View A] offers short-term appeal, a balanced assessment reveals that ...", bn: "যদিও [মত ক] সাময়িকভাবে আকর্ষণীয়, তবু ভারসাম্যপূর্ণ বিশ্লেষণে দেখা যায় যে..." },
        ],
      },
      {
        purpose: { en: "Counterargument & Rebuttal", bn: "ভিন্নমত ও খণ্ডন" },
        phrases: [
          { en: "Admittedly, skeptics point out that ...; nevertheless, ...", bn: "এটা স্বীকার্য যে সমালোচকেরা বলেন...; তথাপি..." },
          { en: "While it is undeniable that ..., this concern can be mitigated through ...", bn: "যদিও এটি অনস্বীকার্য যে..., তবুও এর সমাধান সম্ভব..." },
        ],
      },
      {
        purpose: { en: "Concluding Synthesis", bn: "উপসংহারের বাক্য" },
        phrases: [
          { en: "In conclusion, balancing [Factor A] with [Factor B] is essential for ...", bn: "পরিশেষে বলা যায়, [ক] এবং [খ]-এর সমন্বয় অপরিহার্য..." },
          { en: "Ultimately, sustainable progress hinges on ...", bn: "চূড়ান্ত বিচারে, টেকসই অগ্রগতি নির্ভর করে..." },
        ],
      },
    ],
    dos: [
      { en: "Leave clear blank lines between paragraphs so visual structure is effortless to scan.", bn: "প্রতিটি অনুচ্ছেদের মাঝে স্পষ্ট ফাঁকা স্থান রাখুন।" },
      { en: "Use formal vocabulary, academic hedging ('tends to', 'may contribute to'), and varied sentence structures.", bn: "পরিমিত একাডেমিক শব্দচয়ন ও বাক্যের বৈচিত্র্য বজায় রাখুন।" },
      { en: "Support abstract arguments with concrete examples rather than vague generalizations.", bn: "বিমূর্ত যুক্তির বদলে বাস্তব উদাহরণ দিয়ে বক্তব্য প্রমাণ করুন।" },
    ],
    donts: [
      { en: "Do not use slang, contractions ('isn't', 'won't'), or overly emotional exclamation marks.", bn: "স্ল্যাং, সংক্ষিপ্ত রূপ বা অপ্রয়োজনীয় বিস্ময়বোধক চিহ্ন (!) এড়িয়ে চলুন।" },
      { en: "Never copy the question prompt word-for-word in your introduction.", bn: "ভূমিকায় প্রশ্নের বাক্য হুবহু নকল করবেন না—নিজের ভাষায় লিখুন।" },
    ],
    rubric: [
      {
        criterion: { en: "Task Response & Thesis", bn: "বিষয়ের প্রতি সুবিচার ও Thesis" },
        weight: "25%",
        whatExaminersCheck: { en: "Fully answers all parts of the prompt with a clear, consistent thesis.", bn: "প্রশ্নের সব অংশের স্পষ্ট ও ধারাবাহিক উত্তর।" },
      },
      {
        criterion: { en: "Coherence & Paragraphing", bn: "সংহতি ও অনুচ্ছেদ বিন্যাস" },
        weight: "25%",
        whatExaminersCheck: { en: "Logical paragraph progression, topic sentences, and natural transitions.", bn: "যুক্তিগত অনুচ্ছেদ বিন্যাস ও সাবলীল প্রবাহ।" },
      },
      {
        criterion: { en: "Lexical Precision", bn: "শব্দভাণ্ডারের মান" },
        weight: "25%",
        whatExaminersCheck: { en: "Formal register, accurate collocations, and zero wordy repetition.", bn: "মানসম্পন্ন শব্দচয়ন, সঠিক Collocation ও পুনরাবৃত্তিহীনতা।" },
      },
      {
        criterion: { en: "Grammatical Range & Accuracy", bn: "ব্যাকরণগত বৈচিত্র্য ও শুদ্ধতা" },
        weight: "25%",
        whatExaminersCheck: { en: "Error-free mix of simple, complex, compound, and C1 structures.", bn: "ভুলহীন ও বৈচিত্র্যময় বাক্যগঠন।" },
      },
    ],
    models: [
      {
        id: "essay-ai-education",
        title: { en: "Model 1: Artificial Intelligence in Modern Education", bn: "নমুনা ১: আধুনিক শিক্ষায় কৃত্রিম বুদ্ধিমত্তা" },
        level: "IELTS Band 8+ / C1",
        prompt: {
          en: "Artificial intelligence is rapidly reshaping how students learn. Do its benefits outweigh the risks? Write a well-structured essay (300–350 words).",
          bn: "কৃত্রিম বুদ্ধিমত্তা (AI) শিক্ষাব্যবস্থাকে দ্রুত বদলে দিচ্ছে। এর সুবিধা কি ঝুঁকির চেয়ে বেশি? ৩০০–৩৫০ শব্দে একটি প্রবন্ধ লেখো।",
        },
        layout: "prose",
        metaHeader: { headline: "Artificial Intelligence in Modern Education: Partner, Not Replacement" },
        bodyParagraphs: [
          "Over the past decade, digital classrooms have evolved from static video lectures into adaptive learning ecosystems driven by artificial intelligence. While critics warn that automated tools could erode independent thinking, this essay argues that the educational benefits of artificial intelligence substantially outweigh its risks—provided institutions pair technology with deliberate human guidance.",
          "First and foremost, intelligent learning platforms democratize personalized tutoring at a scale no single teacher can achieve alone. In crowded classrooms where forty learners advance at different paces, an adaptive system can instantly diagnose weak grammar patterns, generate targeted practice drills, and supply bilingual explanations in real time. For students in rural or under-resourced regions, such round-the-clock support bridges historic gaps in coaching quality and exam readiness.",
          "Secondly, automation relieves educators of repetitive administrative burdens such as grading objective quizzes and tracking attendance trends. When teachers reclaim these hours, they can dedicate far greater energy to mentorship, Socratic discussion, ethical reasoning, and creative feedback—dimensions of learning that demand empathy rather than algorithms.",
          "Admittedly, unrestricted reliance on generative systems poses legitimate concerns, including plagiarism and superficial comprehension when learners copy answers without wrestling through the underlying concepts. Nevertheless, this hazard stems from outdated assessment design rather than the technology itself. By shifting evaluations toward oral defenses, project-based problem solving, and supervised analytical writing, schools can encourage responsible AI use while safeguarding authentic mastery.",
          "In conclusion, artificial intelligence is neither a miracle cure nor an existential threat to genuine scholarship. When harnessed as a personalized scaffold alongside skilled teachers and thoughtful assessment, it empowers learners to study more deeply, equitably, and creatively than ever before.",
        ],
        annotations: [
          { en: "Paragraph 1 ends with a crisp qualified thesis ('substantially outweigh its risks—provided...').", bn: "প্রথম অনুচ্ছেদের শেষ বাক্যে শর্তসাপেক্ষ ও ভারসাম্যপূর্ণ Thesis Statement দেওয়া হয়েছে।" },
          { en: "Paragraphs 2 & 3 advance two completely distinct arguments (student personalization + teacher empowerment), followed by a fair Concession/Rebuttal in Paragraph 4.", bn: "২য় ও ৩য় অনুচ্ছেদে দুটি স্বতন্ত্র যুক্তি এবং ৪র্থ অনুচ্ছেদে ভিন্নমত ও তার সমাধান উপস্থাপিত হয়েছে।" },
          { en: "Zero contractions, strong academic collocations ('adaptive learning ecosystems', 'Socratic discussion', 'outdated assessment design').", bn: "কোনো সংক্ষিপ্ত রূপ নেই এবং উচ্চমানের একাডেমিক শব্দচয়ন ব্যবহৃত হয়েছে।" },
        ],
      },
      {
        id: "essay-renewable-energy",
        title: { en: "Model 2: Renewable Energy and Sustainable Development", bn: "নমুনা ২: নবায়নযোগ্য শক্তি ও টেকসই উন্নয়ন" },
        level: "WBCS / SSC Mains / B2–C1",
        prompt: {
          en: "Write a 280–340 word expository essay on 'The Role of Renewable Energy in Sustainable Development'.",
          bn: "'টেকসই উন্নয়নে নবায়নযোগ্য শক্তির ভূমিকা' বিষয়ে ২৮০–৩৪০ শব্দের একটি প্রবন্ধ লেখো।",
        },
        layout: "prose",
        metaHeader: { headline: "The Role of Renewable Energy in Sustainable Development" },
        bodyParagraphs: [
          "Economic growth has historically depended on coal, oil, and natural gas, yet the escalating costs of air pollution and erratic climate patterns have exposed the limits of fossil-fuel dependence. Transitioning to renewable energy—particularly solar, wind, and micro-hydro power—is no longer merely an ecological ideal; it has become the cornerstone of sustainable national development.",
          "Environmental protection represents the most immediate dividend of clean energy. Unlike thermal power plants that emit greenhouse gases and fine particulates, solar arrays and wind turbines generate electricity without degrading air quality or depleting finite reserves. For densely populated nations facing intense heatwaves and coastal vulnerability, curbing carbon emissions directly protects public health and agricultural stability.",
          "Equally significant is the economic resilience that decentralized renewables bring to rural communities. Rooftop solar panels and village micro-grids can power irrigation pumps, cold-storage units, and digital study centers even in remote areas far from central power stations. Furthermore, manufacturing, installing, and maintaining clean-energy infrastructure creates millions of skilled green jobs while reducing costly fuel imports.",
          "To be sure, renewable grids face technical hurdles such as intermittent sunlight, battery-storage costs, and upfront capital investment. However, falling solar-panel prices, smart-grid engineering, and targeted public-private incentives are steadily overcoming these bottlenecks across India and the wider world.",
          "Ultimately, genuine development must meet present energy needs without compromising the security of future generations. By accelerating investment in renewable power and modern grid storage, nations can simultaneously drive prosperity, energy independence, and a cleaner planet.",
        ],
        annotations: [
          { en: "Moves logically from Environmental impact → Rural & Economic resilience → Honest technical hurdles → Forward-looking synthesis.", bn: "পরিবেশ → গ্রামীণ অর্থনীতি → প্রযুক্তিগত চ্যালেঞ্জ → ভবিষ্যৎ সমাধান—এই স্পষ্ট ধাপে লেখাটি সাজানো।" },
          { en: "Strong topic sentences open every body paragraph so an examiner can grasp the full argument in seconds.", bn: "প্রতিটি অনুচ্ছেদের প্রথম বাক্যই মূল ধারণাটি তাৎক্ষণিকভাবে স্পষ্ট করে।" },
        ],
      },
    ],
    checklist: [
      { en: "Does my Introduction end with a clear Thesis Statement?", bn: "ভূমিকার শেষ বাক্যে কি স্পষ্ট Thesis Statement আছে?" },
      { en: "Does every Body Paragraph focus on ONE distinct argument with a real example?", bn: "প্রতিটি মূল অনুচ্ছেদে কি একটি করে আলাদা যুক্তি ও উদাহরণ আছে?" },
      { en: "Did I acknowledge a counterargument or limitation fairly?", bn: "বিপরীত মত বা সীমাবদ্ধতা কি ভারসাম্যপূর্ণভাবে উল্লেখ করা হয়েছে?" },
      { en: "Did I avoid contractions (don't, can't) and slang throughout?", bn: "পুরো প্রবন্ধে কি সংক্ষিপ্ত রূপ ও কথ্য শব্দ এড়িয়ে চলা হয়েছে?" },
      { en: "Does the Conclusion synthesize my stance without introducing brand-new ideas?", bn: "উপসংহারে কি নতুন যুক্তি ছাড়া মূল সিদ্ধান্তের সারমর্ম টানা হয়েছে?" },
    ],
    practicePrompts: [
      {
        id: "prac-essay-1",
        title: { en: "Public Transport vs. Private Vehicles", bn: "গণপরিবহন বনাম ব্যক্তিগত যানবাহন" },
        prompt: {
          en: "Should governments invest more in public rail and bus networks than in wider highways for private cars? Write a 280–350 word essay.",
          bn: "সরকারের কি ব্যক্তিগত গাড়ির রাস্তার চেয়ে গণপরিবহনে বেশি বিনিয়োগ করা উচিত? ২৮০–৩৫০ শব্দে প্রবন্ধ লেখো।",
        },
        hints: ["Urban congestion & emissions", "Affordability & last-mile access", "Counterpoint: rural/freight roads", "Balanced transport vision"],
      },
      {
        id: "prac-essay-2",
        title: { en: "Lifelong Learning in the Digital Economy", bn: "ডিজিটাল অর্থনীতিতে আজীবন শিক্ষা" },
        prompt: {
          en: "Write a 280–350 word essay on why continuous upskilling matters more than a single university degree today.",
          bn: "বর্তমান যুগে শুধু একটি ডিগ্রির চেয়ে নিরন্তর দক্ষতা বৃদ্ধি কেন বেশি জরুরি—২৮০–৩৫০ শব্দে প্রবন্ধ লেখো।",
        },
        hints: ["Rapidly changing skills", "Online micro-learning", "Foundational value of degrees", "Blending fundamentals + adaptability"],
      },
    ],
  },

  // =========================================================================
  // W03: PRÉCIS & SUMMARY WRITING
  // =========================================================================
  {
    number: "03",
    slug: "precis-and-summary-writing",
    category: "academic",
    title: {
      en: "Précis & Summary Writing",
      bn: "সারাংশ ও সারমর্ম লিখন (Précis & Summary)",
    },
    subtitle: {
      en: "Compress any passage accurately to exactly one-third of its length in your own words, third person, and indirect speech.",
      bn: "মূল অনুচ্ছেদকে নিজের ভাষায়, Third Person ও পরোক্ষ উক্তিতে ঠিক এক-তৃতীয়াংশে (১/৩) সংক্ষিপ্ত করার নির্ভুল নিয়ম শিখুন।",
    },
    overview: {
      en: "A Précis (pronounced 'pray-see') is a disciplined condensation of a passage to roughly ONE-THIRD (33%) of its original word count—capturing every essential idea with ZERO personal opinions, ZERO copied full sentences, and a crisp Title. It is a compulsory high-scoring question in WBCS, UPSC, SSC, and Board exams.",
      bn: "Précis হলো কোনো মূল রচনার মূল ভাব অক্ষুণ্ণ রেখে সেটিকে নিজের ভাষায় প্রায় এক-তৃতীয়াংশ (১/৩) শব্দে সংক্ষিপ্ত করা। এতে নিজস্ব কোনো মতামত, মূল বাক্যের হুবহু নকল বা অপ্রয়োজনীয় উদাহরণ রাখা যাবে না এবং অবশ্যই একটি যথাযথ শিরোনাম দিতে হবে।",
    },
    cefr: "B2 – C2",
    wordLimitLabel: "1/3rd of Original Passage",
    targetMinWords: 45,
    targetMaxWords: 80,
    tone: { en: "Objective, Concise & Third-Person", bn: "নিরপেক্ষ, সংক্ষিপ্ত ও Third Person" },
    examTags: ["WBCS / UPSC / PSC", "Board Exams", "Banking Mains"],
    blueprint: [
      {
        slot: "1. Suitable Title",
        bnSlot: "যথাযথ শিরোনাম (বাধ্যতামূলক)",
        detail: {
          en: "3–6 words capturing the central theme (often carries 1–2 dedicated marks in exams).",
          bn: "৩–৬ শব্দের মধ্যে মূল ভাব প্রকাশক শিরোনাম (এতে আলাদা নম্বর থাকে)।",
        },
        exampleLine: "The Secret of True Perseverance",
      },
      {
        slot: "2. Single Condensed Paragraph (≈ 1/3rd Words)",
        bnSlot: "একটি সংক্ষিপ্ত অনুচ্ছেদ (মূল শব্দের ১/৩)",
        detail: {
          en: "Include ONLY core ideas in logical flow; drop anecdotes, statistics, quotes, and rhetorical flourishes.",
          bn: "কেবল মূল বক্তব্যগুলো যুক্তিগত ক্রমে লিখুন; গল্প, উদ্ধৃতি, উদাহরণ ও পুনরাবৃত্তি বাদ দিন।",
        },
      },
      {
        slot: "3. Exact Word Count Note (Optional/Exam Standard)",
        bnSlot: "শব্দসংখ্যা উল্লেখ (পরীক্ষার নিয়ম অনুযায়ী)",
        detail: {
          en: "Write the final word count neatly at the bottom-right in parentheses if requested.",
          bn: "প্রয়োজনে ডানদিকে নিচে বন্ধনীতে মোট শব্দসংখ্যা উল্লেখ করুন।",
        },
        exampleLine: "(Words: 54)",
      },
    ],
    procedure: [
      {
        step: 1,
        title: { en: "Read Twice & Calculate the 1/3rd Target", bn: "দুবার পড়ুন এবং ১/৩ শব্দসীমা হিসাব করুন" },
        instruction: {
          en: "Count the original passage's words and divide by 3 (e.g., 165 words → target ~55 words, +/- 5 words). On the first read grasp the theme; on the second underline key ideas.",
          bn: "মূল অনুচ্ছেদের শব্দসংখ্যা গুনে ৩ দিয়ে ভাগ করুন (যেমন ১৬৫ শব্দ → লক্ষ্য ~৫৫ শব্দ)। প্রথম পাঠে মূল সুর এবং দ্বিতীয় পাঠে প্রধান পয়েন্টগুলো দাগান।",
        },
      },
      {
        step: 2,
        title: { en: "Strip Out Non-Essential Fat", bn: "অপ্রয়োজনীয় অংশ ছেঁটে ফেলুন" },
        instruction: {
          en: "Delete all examples, anecdotes, metaphors, repetitions, rhetorical questions, and decorative adjectives. Keep ONLY the skeleton of core claims.",
          bn: "সমস্ত উদাহরণ, উপমা, পুনরাবৃত্তি, প্রশ্নবোধক অলংকার ও বাড়তি বিশেষণ বাদ দিয়ে কেবল মূল বক্তব্যটুকু রাখুন।",
        },
      },
      {
        step: 3,
        title: { en: "Convert to 3rd Person & Indirect Speech", bn: "Third Person ও Indirect Speech-এ রূপান্তর করুন" },
        instruction: {
          en: "Even if the passage uses 'I / We' or direct dialogue, rewrite it objectively in the Third Person ('the author argues', 'people', 'one') and Indirect Speech.",
          bn: "মূল অংশে 'I / We' বা প্রত্যক্ষ উক্তি থাকলেও Précis সবসময় Third Person ও পরোক্ষ উক্তিতে লিখতে হয়।",
        },
        proTip: {
          en: "Use one-word substitutions and nominalization to compress clauses (e.g., 'people who cannot read or write' → 'illiterate citizens').",
          bn: "এক কথায় প্রকাশ ও সংক্ষিপ্ত বাক্যাংশ ব্যবহার করে শব্দসংখ্যা সহজেই কমানো যায়।",
        },
      },
      {
        step: 4,
        title: { en: "Paraphrase in Your Own Words", bn: "নিজের ভাষায় মূল ভাব সাজান" },
        instruction: {
          en: "Never lift entire sentences verbatim from the passage. Re-express the author's ideas concisely without adding a single opinion or outside fact of your own.",
          bn: "মূল অনুচ্ছেদের বাক্য হুবহু তুলবেন না এবং লেখকের বক্তব্যের বাইরে নিজের কোনো মতামত বা মন্তব্য জুড়বেন না।",
        },
      },
      {
        step: 5,
        title: { en: "Pick the Title Last & Verify Exact Word Count", bn: "শেষে শিরোনাম দিন ও শব্দসংখ্যা গুনুন" },
        instruction: {
          en: "Once your single-paragraph précis reads smoothly, write a tight 3–6 word title reflecting its exact essence and recount every word (articles and prepositions count too!).",
          bn: "লেখা শেষ করে ৩–৬ শব্দের একটি যথাযথ শিরোনাম দিন এবং প্রতিটি শব্দ (a, the, in সহ) গুনে সীমা নিশ্চিত করুন।",
        },
      },
    ],
    phraseBank: [
      {
        purpose: { en: "Compression Substitutions", bn: "শব্দ কমানোর চতুর প্রতিস্থাপন" },
        phrases: [
          { en: "at the present moment in time → now / today", bn: "দীর্ঘ সময়ের বাক্যাংশ → now / today" },
          { en: "in spite of the fact that → although / despite", bn: "in spite of the fact that → although" },
          { en: "people who live in villages → rural residents / villagers", bn: "গ্রামে বসবাসকারী মানুষ → villagers" },
          { en: "made a decision to start → decided to begin", bn: "made a decision → decided" },
        ],
      },
      {
        purpose: { en: "Objective Reporting Stems (When Needed)", bn: "নিরপেক্ষ উপস্থাপনার বাক্যাংশ" },
        phrases: [
          { en: "True progress depends on ...", bn: "প্রকৃত অগ্রগতি নির্ভর করে..." },
          { en: "Rather than ..., lasting success requires ...", bn: "...-এর বদলে স্থায়ী সাফল্যের জন্য প্রয়োজন..." },
        ],
      },
    ],
    dos: [
      { en: "Always supply an appropriate, concise Title even if the prompt forgets to remind you.", bn: "প্রশ্নে উল্লেখ না থাকলেও সর্বদা একটি যথাযথ শিরোনাম দিন।" },
      { en: "Stay strictly within ±5 words of one-third of the original passage.", bn: "মূল শব্দের এক-তৃতীয়াংশের (±৫ শব্দ) মধ্যে থাকুন।" },
      { en: "Keep the précis in ONE cohesive paragraph using your own wording.", bn: "নিজের ভাষায় একটি মাত্র সংহত অনুচ্ছেদে লিখুন।" },
    ],
    donts: [
      { en: "Never add personal comments ('I agree with the author', 'In my opinion').", bn: "কখনোই নিজস্ব মতামত বা মন্তব্য ('I think', 'The author rightly says') লিখবেন না।" },
      { en: "Never copy-paste full sentences directly from the source passage.", bn: "মূল অনুচ্ছেদ থেকে হুবহু বাক্য টুকে দেবেন না।" },
      { en: "Never retain examples, quotes, or filler anecdotes.", bn: "মূল লেখার গল্প, উদ্ধৃতি বা বাড়তি উদাহরণ রাখবেন না।" },
    ],
    rubric: [
      {
        criterion: { en: "Suitable Title", bn: "যথাযথ শিরোনাম" },
        weight: "15%",
        whatExaminersCheck: { en: "Brief, accurate, and captures the central idea.", bn: "সংক্ষিপ্ত ও মূল ভাবের সাথে সম্পূর্ণ সংগতিপূর্ণ।" },
      },
      {
        criterion: { en: "One-Third Length & Compression", bn: "১/৩ শব্দসীমা ও সংক্ষেপণ" },
        weight: "30%",
        whatExaminersCheck: { en: "Hits ~33% word count without dropping main points.", bn: "মূল তথ্য না হারিয়ে প্রায় এক-তৃতীয়াংশে সংক্ষেপণ।" },
      },
      {
        criterion: { en: "Own Words & Neutrality", bn: "নিজস্ব ভাষা ও নিরপেক্ষতা" },
        weight: "30%",
        whatExaminersCheck: { en: "Original paraphrasing, third-person voice, zero personal opinions.", bn: "নিজের ভাষায় অনুবাদ ও নিজস্ব মতামতমুক্ত উপস্থাপনা।" },
      },
      {
        criterion: { en: "Cohesion & Grammar", bn: "প্রবাহ ও ব্যাকরণ" },
        weight: "25%",
        whatExaminersCheck: { en: "Reads like a natural mini-paragraph, not fragmented telegraphic notes.", bn: "টুকরো নোট নয়, বরং সাবলীল ও নির্ভুল অনুচ্ছেদ।" },
      },
    ],
    models: [
      {
        id: "precis-habit",
        title: { en: "Model 1: Power of Small Daily Habits (165 → 54 Words)", bn: "নমুনা ১: ছোট দৈনন্দিন অভ্যাসের শক্তি (১৬৫ → ৫৪ শব্দ)" },
        level: "WBCS / SSC / B2",
        prompt: {
          en: "Write a précis of the following 165-word passage in about one-third of its length and add a suitable title.",
          bn: "নিচের ১৬৫ শব্দের অনুচ্ছেদটির এক-তৃতীয়াংশে একটি Précis লেখো এবং উপযুক্ত শিরোনাম দাও।",
        },
        sourceInput: {
          label: { en: "Original Passage (165 Words)", bn: "মূল অনুচ্ছেদ (১৬৫ শব্দ)" },
          content:
            "Most people believe that dramatic success requires dramatic action. Whether it is mastering a language, building a career, or improving physical health, we often wait for a sudden burst of inspiration or a massive lifestyle overhaul. Yet real transformation rarely arrives overnight. Just as a single drop of water appears powerless on its own but carves a canyon over centuries, tiny daily improvements compound quietly into extraordinary results. Reading ten pages every morning may look insignificant on day one; however, by the end of a year it equals more than a dozen complete books. Conversely, small neglected flaws—skipping practice, delaying revision, or tolerating constant distractions—accumulate into steep setbacks. Therefore, rather than obsessing over distant goals or waiting for perfect motivation, wise learners design reliable everyday systems. When consistent effort becomes automatic through habit, willpower is no longer exhausted, and steady growth becomes inevitable.",
        },
        layout: "precis",
        metaHeader: { headline: "The Compounding Power of Daily Habits" },
        bodyParagraphs: [
          "Lasting achievement comes not from occasional bursts of intense effort, but from small, consistent daily improvements that compound over time. Just as minor disciplined routines yield remarkable progress, tiny neglected flaws gradually cause serious setbacks. Hence, wise learners build dependable daily systems instead of awaiting sudden motivation, making steady growth automatic and effortless.",
        ],
        annotations: [
          { en: "Exact compression: 165 words → 54 words (32.7% — right on the 1/3rd bullseye!).", bn: "নিখুঁত সংক্ষেপণ: ১৬৫ শব্দ থেকে ৫৪ শব্দ (ঠিক এক-তৃতীয়াংশ)।" },
          { en: "Cut the 'drop of water / canyon' metaphor and the 'ten pages / dozen books' example while keeping 100% of the author's logic.", bn: "জলবিন্দু ও ১০ পাতা পড়ার উদাহরণ ছেঁটে দিয়ে মূল যুক্তিটি সম্পূর্ণ অটুট রাখা হয়েছে।" },
          { en: "Written completely in Third Person with zero copied sentences.", bn: "সম্পূর্ণ Third Person-এ এবং নিজের ভাষায় রচিত।" },
        ],
      },
      {
        id: "precis-trees-cities",
        title: { en: "Model 2: Urban Green Spaces (156 → 51 Words)", bn: "নমুনা ২: নগরের সবুজ উদ্যান (১৫৬ → ৫১ শব্দ)" },
        level: "Board / UPSC / C1",
        prompt: {
          en: "Condense the 156-word passage below into a précis of roughly 52 words with an apt title.",
          bn: "নিচের ১৫৬ শব্দের অনুচ্ছেদটি প্রায় ৫২ শব্দে সংক্ষিপ্ত করে উপযুক্ত শিরোনাম দাও।",
        },
        sourceInput: {
          label: { en: "Original Passage (156 Words)", bn: "মূল অনুচ্ছেদ (১৫৬ শব্দ)" },
          content:
            "As modern cities expand vertically with glass towers and concrete expressways, public parks are frequently dismissed as luxuries that occupy valuable commercial land. This narrow financial view overlooks the indispensable services urban greenery silently provides. Tree-lined avenues and neighborhood gardens lower scorching summer temperatures by several degrees, filter harmful vehicular dust, and absorb stormwater that would otherwise flood paved streets. Beyond ecological protection, accessible parks play a vital social and psychological role. Residents who live within walking distance of green spaces report lower stress levels, healthier exercise habits, and stronger community bonds across age groups—from elderly morning walkers to children playing after school. Urban planners who sacrifice open parks for short-term real-estate revenue ultimately burden their cities with higher healthcare and cooling expenses. Protecting urban greenery is therefore not an aesthetic indulgence, but an economic and civic necessity.",
        },
        layout: "precis",
        metaHeader: { headline: "Urban Parks: A Civic Necessity" },
        bodyParagraphs: [
          "Dismissing city parks as commercial waste ignores their vital ecological and social value. Urban greenery cools cities, cleans polluted air, prevents street flooding, reduces stress, encourages fitness, and strengthens community ties. Sacrificing open spaces for short-term profit raises health and cooling costs, proving that public parks are an essential civic necessity.",
        ],
        annotations: [
          { en: "Exact compression: 156 words → 51 words (32.6%).", bn: "১৫৬ শব্দ থেকে ৫১ শব্দে (৩২.৬%) নিখুঁত সংক্ষেপণ।" },
          { en: "Replaced multi-clause descriptions ('elderly morning walkers to children playing') with tight nouns ('fitness', 'community ties').", bn: "দীর্ঘ উদাহরণ বাদ দিয়ে সংক্ষিপ্ত বিশেষ্য ব্যবহার করে মূল ভাব অক্ষুণ্ণ রাখা হয়েছে।" },
        ],
      },
    ],
    checklist: [
      { en: "Did I include a short, accurate Title (3–6 words)?", bn: "৩–৬ শব্দের যথাযথ শিরোনাম দেওয়া হয়েছে কি?" },
      { en: "Is my word count close to 1/3rd of the source passage?", bn: "শব্দসংখ্যা কি মূল অনুচ্ছেদের প্রায় এক-তৃতীয়াংশ?" },
      { en: "Did I remove all examples, quotes, anecdotes, and personal opinions?", bn: "সব উদাহরণ, উদ্ধৃতি ও নিজস্ব মতামত বাদ দেওয়া হয়েছে কি?" },
      { en: "Is it written in Third Person, Indirect Speech, and my own words?", bn: "লেখাটি কি Third Person ও নিজের ভাষায় রচিত?" },
    ],
    practicePrompts: [
      {
        id: "prac-precis-1",
        title: { en: "Précis Practice: The Art of Listening", bn: "অনুশীলন: মনোযোগী শ্রবণের শিল্প" },
        prompt: {
          en: "Summarize this 126-word passage in ~42 words with a title: 'Many people equate effective communication solely with eloquent speaking, forgetting that attentive listening is half of every meaningful conversation. When we listen merely to prepare our next reply, we miss unspoken concerns, subtle objections, and valuable ideas. In classrooms, workplaces, and families alike, people feel genuinely respected when someone listens without interrupting or glancing at a phone. Good listeners ask clarifying questions, reflect key points accurately, and pause before judging. Far from being passive, disciplined listening prevents costly misunderstandings, builds deep trust, and often resolves conflicts before they escalate. Consequently, anyone aspiring to lead or collaborate well must cultivate the quiet discipline of listening first and speaking second.'",
          bn: "প্রদত্ত ১২৬ শব্দের অনুচ্ছেদটিকে উপযুক্ত শিরোনামসহ প্রায় ৪২ শব্দে সংক্ষিপ্ত করো।",
        },
        hints: ["Target: ~42 words", "Drop classroom/workplace/phone list", "Keep core contrast: speaking vs. active listening benefits"],
      },
    ],
  },

  // =========================================================================
  // W04: PROCESS & FLOW-CHART DESCRIPTION
  // =========================================================================
  {
    number: "04",
    slug: "process-and-flowchart-writing",
    category: "academic",
    title: {
      en: "Process & Flow-Chart Description",
      bn: "প্রক্রিয়া বর্ণনা (Process Writing)",
    },
    subtitle: {
      en: "Convert step-by-step flow-chart points into crisp technical prose using Present Simple Passive Voice and sequence linkers.",
      bn: "Flow-Chart বা ধাপের সূত্র থেকে Present Simple Passive Voice ও Sequence Linker ব্যবহার করে প্রাঞ্জল প্রক্রিয়া বর্ণনা শিখুন।",
    },
    overview: {
      en: "Process Writing explains HOW something is manufactured, prepared, or accomplished step by step (e.g., making tea, recycling paper, preparing mango pickle, purifying water). Its golden grammar rule is Present Simple Passive Voice ('is/are + V3') paired with smooth chronological linkers.",
      bn: "কোনো পণ্য তৈরি বা কোনো কাজ ধাপে ধাপে কীভাবে সম্পন্ন হয় তা বর্ণনা করাই Process Writing। এর প্রধান ব্যাকরণগত সূত্র হলো Present Simple Passive Voice ('is/are + V3') এবং ধারাবাহিক সংযোগকারী শব্দ (First, Next, Then, Finally)।",
    },
    cefr: "A2 – B2",
    wordLimitLabel: "110 – 160 words",
    targetMinWords: 110,
    targetMaxWords: 170,
    tone: { en: "Objective, Procedural & Passive-Focused", bn: "নিরপেক্ষ, ধাপভিত্তিক ও Passive-নির্ভর" },
    examTags: ["Board Exams (WBBSE/CBSE)", "IELTS Academic Task 1"],
    blueprint: [
      {
        slot: "1. Title",
        bnSlot: "শিরোনাম",
        detail: {
          en: "State the exact process clearly ('How [Product] Is Made' or 'Preparation of ...').",
          bn: "প্রক্রিয়ার স্পষ্ট নাম লিখুন ('How ... Is Made' বা 'Preparation of ...')।",
        },
        exampleLine: "How Recycled Paper Is Manufactured",
      },
      {
        slot: "2. Introductory Overview Sentence",
        bnSlot: "সূচনা বাক্য (সামগ্রিক ধারণা)",
        detail: {
          en: "Introduce the product and state that it passes through a series of systematic stages.",
          bn: "বস্তুটি কী এবং এটি কয়েকটি ধারাবাহিক ধাপে তৈরি হয় তা একটি বাক্যে বলুন।",
        },
        exampleLine: "Recycled paper is produced through a clean, eco-friendly sequence of seven interrelated stages.",
      },
      {
        slot: "3. Sequential Stages (Present Simple Passive)",
        bnSlot: "ধাপে ধাপে বর্ণনা (is/are + V3)",
        detail: {
          en: "Convert every flow-chart verb into 'is/are + V3' and join stages with varied linkers.",
          bn: "প্রতিটি ধাপের Verb-কে 'is/are + V3' করে ভিন্ন ভিন্ন সংযোগকারী শব্দে জুড়ুন।",
        },
        exampleLine: "First, waste paper is collected... Next, it is sorted and soaked...",
      },
      {
        slot: "4. Final Outcome / Distribution Sentence",
        bnSlot: "চূড়ান্ত ফলাফল ও বাজারজাতকরণ",
        detail: {
          en: "Close with the finished product being packed, inspected, or delivered for use.",
          bn: "প্রস্তুত পণ্যটি মোড়কজাত, বিতরণ বা ব্যবহারের উপযোগী হওয়ার কথা জানিয়ে শেষ করুন।",
        },
        exampleLine: "Finally, the dried sheets are cut to size, packed, and dispatched to markets.",
      },
    ],
    procedure: [
      {
        step: 1,
        title: { en: "Identify Input, Stages & Final Output", bn: "কাঁচামাল, ধাপ ও চূড়ান্ত পণ্য চিনুন" },
        instruction: {
          en: "Read every box in the flow chart from start to finish so you understand what raw material enters and what finished product emerges.",
          bn: "ফ্লো-চার্টের প্রথম থেকে শেষ ধাপ পর্যন্ত পড়ে কাঁচামাল থেকে চূড়ান্ত পণ্যের যাত্রাটি বুঝে নিন।",
        },
      },
      {
        step: 2,
        title: { en: "Convert Every Action Verb to Present Simple Passive", bn: "প্রতিটি Verb-কে Present Simple Passive করুন" },
        instruction: {
          en: "Use 'is + V3' for singular/uncountable nouns ('water is boiled', 'pulp is filtered') and 'are + V3' for plural nouns ('bottles are washed', 'leaves are dried').",
          bn: "একবচন বা Uncountable Noun-এ 'is + V3' এবং বহুবচনে 'are + V3' ব্যবহার করুন।",
        },
        proTip: {
          en: "Combine two tiny adjacent steps into one smooth complex sentence using 'after being + V3' or 'before it is + V3' (e.g., 'After being sorted, the mangoes are washed thoroughly').",
          bn: "দুটি ছোট ধাপকে 'After being + V3' বা 'Once it is + V3' দিয়ে একটি সুন্দর বাক্যে যুক্ত করুন।",
        },
      },
      {
        step: 3,
        title: { en: "Rotate Sequence Linkers (Never Repeat 'Then... Then...')", bn: "সংযোগকারী শব্দে বৈচিত্র্য আনুন" },
        instruction: {
          en: "Vary your connectors naturally: At first → Next → After that → Subsequently → Following this → Meanwhile → At the final stage / Finally.",
          bn: "বারবার 'Then... Then...' না লিখে First, Next, Subsequently, Thereafter, Following this, Finally ব্যবহার করুন।",
        },
      },
      {
        step: 4,
        title: { en: "Add Precise Manner/Purpose Details", bn: "সংক্ষিপ্ত উদ্দেশ্য বা ধরন যোগ করুন" },
        instruction: {
          en: "Enrich bare flow-chart hints with short adverbs or purpose infinitives ('washed thoroughly to remove dust', 'heated gently until it thickens').",
          bn: "সূত্রগুলোকে শুধু খটমটে না রেখে 'thoroughly', 'carefully', 'to remove impurities'-এর মতো প্রাসঙ্গিক অংশ যোগ করুন।",
        },
      },
      {
        step: 5,
        title: { en: "Audit Subject–Verb Agreement & Omit 'We / You'", bn: "কর্তা-ক্রিয়া মিলিয়ে নিন ও 'We/You' বাদ দিন" },
        instruction: {
          en: "Keep the tone impersonal (avoid 'We wash the fruit' or imperative 'Wash the fruit'). Double-check every singular/plural 'is/are' match.",
          bn: "'We wash' বা 'Wash the fruit' না লিখে নিরপেক্ষ Passive ('The fruit is washed') বজায় রাখুন।",
        },
      },
    ],
    phraseBank: [
      {
        purpose: { en: "Opening & Starting", bn: "শুরুর ধাপ" },
        phrases: [
          { en: "At the initial stage, [raw material] is collected from ...", bn: "প্রাথমিক ধাপে ... থেকে [কাঁচামাল] সংগ্রহ করা হয়।" },
          { en: "The process begins when [items] are sorted and cleaned thoroughly.", bn: "প্রক্রিয়াটি শুরু হয় যখন [বস্তুগুলো] বাছাই ও পরিষ্কার করা হয়।" },
        ],
      },
      {
        purpose: { en: "Middle Transitions & Merging Steps", bn: "মাঝের ধাপ ও বাক্য সংযোজন" },
        phrases: [
          { en: "Next / Following this / Subsequently, ...", bn: "এরপর / এর পরবর্তী ধাপে..." },
          { en: "Once [X] is thoroughly dried, it is transferred to ...", bn: "[X] সম্পূর্ণ শুকিয়ে গেলে সেটিকে ...-এ স্থানান্তর করা হয়।" },
          { en: "After being crushed, the pulp is filtered to remove ...", bn: "চূর্ণ করার পর মণ্ডটি ছেঁকে নেওয়া হয়..." },
        ],
      },
      {
        purpose: { en: "Closing the Process", bn: "শেষ ধাপ" },
        phrases: [
          { en: "Finally, the finished product is sealed, labeled, and dispatched to markets.", bn: "অবশেষে প্রস্তুত পণ্যটি সিল ও লেবেল লাগিয়ে বাজারে পাঠানো হয়।" },
        ],
      },
    ],
    dos: [
      { en: "Use Present Simple Passive ('is/are + V3') consistently for manufacturing/preparation steps.", bn: "প্রক্রিয়ার প্রতিটি ধাপে Present Simple Passive ('is/are + V3') ব্যবহার করুন।" },
      { en: "Merge very short consecutive hints using 'once', 'after being', or 'and then'.", bn: "খুব ছোট দুটি ধাপকে 'once' বা 'after being' দিয়ে একত্রে যুক্ত করুন।" },
    ],
    donts: [
      { en: "Never write a process paragraph as a recipe with imperative verbs ('Take oranges. Wash them.').", bn: "রান্নার রেসিপির মতো আদেশসূচক ('Take...', 'Cut...') ভঙ্গিতে লিখবেন না।" },
      { en: "Do not start every sentence with 'Then' or 'Next'.", bn: "প্রতিটি বাক্যের শুরুতে একঘেয়ে 'Then' বা 'Next' লিখবেন না।" },
    ],
    rubric: [
      {
        criterion: { en: "Complete Step Sequence", bn: "সকল ধাপের ধারাবাহিকতা" },
        weight: "35%",
        whatExaminersCheck: { en: "Every flow-chart step included in exact chronological order.", bn: "ফ্লো-চার্টের প্রতিটি ধাপ সঠিক ক্রমে উল্লেখ করা।" },
      },
      {
        criterion: { en: "Passive Voice Accuracy", bn: "Passive Voice-এর নির্ভুলতা" },
        weight: "35%",
        whatExaminersCheck: { en: "Accurate 'is/are + V3' forms with singular/plural agreement.", bn: "সঠিক 'is/are + V3' এবং একবচন-বহুবচনের মিল।" },
      },
      {
        criterion: { en: "Cohesion & Linkers", bn: "সংযোগকারী শব্দ ও প্রবাহ" },
        weight: "30%",
        whatExaminersCheck: { en: "Varied sequence markers and clean intro/outro sentences.", bn: "বৈচিত্র্যময় Sequence Linker ও পরিপাটি সূচনা-সমাপ্তি।" },
      },
    ],
    models: [
      {
        id: "proc-orange-juice",
        title: { en: "Model 1: How Packaged Orange Juice Is Prepared", bn: "নমুনা ১: বোতলজাত কমলার রস তৈরির প্রক্রিয়া" },
        level: "Board / B1",
        prompt: {
          en: "Study the flow chart and write a process description (120–150 words) on how packaged orange juice is prepared.",
          bn: "ফ্লো-চার্ট অনুসরণ করে বোতলজাত কমলার রস তৈরির প্রক্রিয়া ১২০–১৫০ শব্দে বর্ণনা করো।",
        },
        sourceInput: {
          label: { en: "Input Flow Chart", bn: "প্রদত্ত ফ্লো-চার্ট" },
          content:
            "Ripe oranges bought from market → sorted & rotten ones discarded → washed in clean water → peeled & crushed in extractor → juice strained to remove seeds/pulp → sugar & preservatives added → boiled/pasteurized & cooled → poured into sterilized bottles → sealed, labeled & sent to market.",
        },
        layout: "prose",
        metaHeader: { headline: "How Packaged Orange Juice Is Prepared" },
        bodyParagraphs: [
          "Packaged orange juice is a refreshing drink manufactured through a hygienic, step-by-step industrial process. At the initial stage, fresh ripe oranges are procured from orchards or wholesale markets and carefully sorted so that bruised or rotten fruits are discarded. Next, the selected oranges are washed thoroughly in clean water to remove surface dust. After being peeled, the fruit segments are fed into a mechanical extractor where they are crushed to draw out pure juice. Subsequently, the raw liquid is passed through fine strainers to separate seeds and coarse pulp. Measured quantities of sugar and permitted preservatives are then blended into the strained juice, which is gently pasteurized to eliminate bacteria and left to cool. Finally, the cooled juice is poured into sterilized bottles, which are tightly sealed, labeled with expiry dates, and dispatched to retail markets for sale.",
        ],
        annotations: [
          { en: "Every single manufacturing action uses crisp Present Simple Passive ('are procured', 'are discarded', 'are washed', 'is passed', 'is poured', 'are dispatched').", bn: "প্রতিটি ধাপে নির্ভুল Present Simple Passive Voice ব্যবহৃত হয়েছে।" },
          { en: "Merges adjacent hints smoothly ('After being peeled...', 'which is gently pasteurized...') instead of choppy one-verb sentences.", bn: "ছোট ধাপগুলোকে সুন্দরভাবে সংযুক্ত করে সাবলীল বাক্য তৈরি করা হয়েছে।" },
        ],
      },
      {
        id: "proc-paper-recycling",
        title: { en: "Model 2: How Waste Paper Is Recycled", bn: "নমুনা ২: ব্যবহৃত কাগজ পুনর্ব্যবহার (Recycling) প্রক্রিয়া" },
        level: "IELTS Academic Task 1 / B2",
        prompt: {
          en: "Describe the process of recycling waste paper into fresh sheets using the given stages (130–160 words).",
          bn: "প্রদত্ত ধাপগুলো ব্যবহার করে পুরোনো কাগজ থেকে নতুন কাগজ তৈরির প্রক্রিয়া বর্ণনা করো।",
        },
        sourceInput: {
          label: { en: "Input Flow Chart", bn: "প্রদত্ত ধাপসমূহ" },
          content:
            "Used paper collected from homes & offices → sorted by grade & staples removed → shredded & soaked in warm water with chemicals (pulping) → de-inked & washed → bleached to brighten → rolled through heated cylinders to press & dry → cut into standard sheets → bundled & supplied to printers.",
        },
        layout: "prose",
        metaHeader: { headline: "The Process of Recycling Waste Paper" },
        bodyParagraphs: [
          "Recycling waste paper conserves forests and water by transforming discarded paper products into crisp new sheets through a systematic industrial cycle. The process begins when used newspapers, office documents, and cardboard are collected from households and institutions and transported to a recycling mill. First, the paper is graded by quality while foreign items such as staples, plastic clips, and adhesive tape are removed. Once sorted, the clean stock is shredded and soaked in large vats of warm water mixed with mild chemicals until it breaks down into a soft slurry called pulp. Following this, the pulp is filtered and de-inked by washing away old print dyes, and if bright white paper is required, it is lightly bleached. Thereafter, the refined wet pulp is spread onto moving wire meshes and pressed between heated steel rollers to squeeze out moisture and dry evenly. Finally, the dry continuous paper web is trimmed into standard sheets, bundled neatly, and supplied to publishers and stationery makers.",
        ],
        annotations: [
          { en: "Highlights natural IELTS-grade linking ('The process begins when...', 'Once sorted...', 'Following this...', 'Thereafter...', 'Finally...').", bn: "উন্নত মানের Sequence Linker পুরো প্রক্রিয়াটিকে প্রাঞ্জল করেছে।" },
          { en: "Careful Subject–Verb Agreement: plural 'newspapers... are collected' vs. uncountable 'the pulp is filtered'.", bn: "বহুবচন ও Uncountable Noun-এর সাথে নির্ভুল 'are' ও 'is' ব্যবহৃত হয়েছে।" },
        ],
      },
    ],
    checklist: [
      { en: "Did I include a clear Title and a 1-sentence introductory overview?", bn: "স্পষ্ট শিরোনাম ও একটি সূচনা বাক্য আছে কি?" },
      { en: "Is every manufacturing action written in Present Simple Passive ('is/are + V3')?", bn: "প্রতিটি ধাপে কি Present Simple Passive ('is/are + V3') ব্যবহার হয়েছে?" },
      { en: "Did I cover every single box in the flow chart in exact order?", bn: "ফ্লো-চার্টের প্রতিটি ধাপ কি সঠিক ক্রমে এসেছে?" },
      { en: "Did I rotate linkers (First, Next, Subsequently, Thereafter, Finally)?", bn: "সংযোগকারী শব্দে কি বৈচিত্র্য রাখা হয়েছে?" },
    ],
    practicePrompts: [
      {
        id: "prac-proc-1",
        title: { en: "How Lemon Squash / Lemonade Is Made", bn: "লেবুর শরবত তৈরির প্রক্রিয়া" },
        prompt: {
          en: "Write a 120–140 word process description using: fresh lemons bought → washed & cut in halves → juice squeezed → strained to remove seeds → mixed with chilled water, sugar & a pinch of black salt → stirred well → poured into glasses with ice & mint leaves → served.",
          bn: "প্রদত্ত ধাপগুলো ব্যবহার করে লেবুর শরবত তৈরির প্রক্রিয়া ১২০–১৪০ শব্দে লেখো।",
        },
        hints: ["Start with an overview sentence", "Use 'are washed', 'is squeezed', 'is stirred', 'is served'"],
      },
    ],
  },
];
