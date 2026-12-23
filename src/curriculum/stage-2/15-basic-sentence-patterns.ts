import { LessonContent } from "../types";

export const lesson15: LessonContent = {
  number: "15",
  slug: "basic-sentence-patterns",
  stage: "stage-2",
  cefr: "A1–B1",
  readTime: "22 min read",
  title: {
    en: "Basic Sentence Patterns & Word Order",
    bn: "বাক্যগঠনের মূল কাঠামো (SVO, SVOO, SVOC ও শব্দক্রম)",
  },
  subtitle: {
    en: "Master the complete architecture of English sentences—from English SVO vs. Bengali SOV and all 7 core clause patterns to to/for object swaps, SVOO vs. SVOC tests, Manner–Place–Time order, and End-Weight.",
    bn: "ইংরেজি বাক্যের সম্পূর্ণ কাঠামো আয়ত্ত করুন—ইংরেজি SVO বনাম বাংলা SOV, ৭টি মূল বাক্য-প্যাটার্ন, to/for-এর নিয়ম, SVOO ও SVOC পার্থক্য, Manner–Place–Time ক্রম এবং End-Weight নীতিসহ।",
  },
  sections: [
    {
      id: "english-svo-vs-bengali-sov",
      heading: {
        en: "1. Why Word Order Is King in English (English SVO vs. Bengali SOV)",
        bn: "১. ইংরেজিতে শব্দক্রম কেন এত জরুরি (ইংরেজি SVO বনাম বাংলা SOV)",
      },
      body: {
        en: "Bengali is an SOV (Subject–Object–Verb) language with flexible case endings, so moving words around rarely changes who did what. English is strictly an SVO (Subject–Verb–Object) language: nouns do not carry subject/object endings, so POSITION alone decides who performs the action and who receives it!",
        bn: "বাংলা একটি SOV (কর্তা–কর্ম–ক্রিয়া) ভাষা এবং এতে বিভক্তি (-কে, -রা) থাকায় শব্দের স্থান বদলালেও অর্থ প্রায়ই ঠিক থাকে। কিন্তু ইংরেজি কঠোরভাবে SVO (Subject–Verb–Object) ভাষা—এখানে Noun-এর আলাদা বিভক্তি না থাকায় কেবল শব্দের 'অবস্থান' দেখেই ঠিক হয় কে কাজটি করছে আর কার ওপর কাজটি হচ্ছে!",
      },
      formula: "Bengali: Subject + Object + Verb (আমি বই পড়ি)   ||   English: Subject + Verb + Object (I read a book.)",
      examples: [
        {
          en: "Position flips meaning completely: 'The dog chased the cat.' (Doer = dog)  ≠  'The cat chased the dog.' (Doer = cat)",
          bn: "অবস্থান বদলালে পুরো অর্থ উল্টে যায়: কুকুরটি বিড়ালটিকে তাড়া করল ≠ বিড়ালটি কুকুরটিকে তাড়া করল।",
        },
        {
          en: "Think in English order: [Riya] (S) + [baked] (V) + [a mango cake] (O) + [yesterday] (A). — NOT '*Riya a mango cake baked.'",
          bn: "ইংরেজি বাক্য সাজানোর সময় সর্বদা Subject-এর ঠিক পরেই Verb আনুন, তারপর Object এবং শেষে স্থান-কাল বসান।",
        },
      ],
    },
    {
      id: "seven-core-sentence-patterns",
      heading: {
        en: "2. The 7 Core Clause Patterns of English (5 Classic + 2 Obligatory Adverbial)",
        bn: "২. ইংরেজি বাক্যের ৭টি মূল কাঠামো (৫টি প্রধান + ২টি আবশ্যিক Adverbial কাঠামো)",
      },
      body: {
        en: "Every simple English sentence—no matter how long or advanced—is built on one of seven fundamental blueprints made from five elements: Subject (S), Verb (V), Object (O), Complement (C), and Adverbial (A). Notice the last two patterns (SVA and SVOA): certain verbs like 'live', 'be', and 'put' REQUIRE a place/time adverbial to feel complete.",
        bn: "যত দীর্ঘ বা জটিলই হোক না কেন, প্রতিটি সরল ইংরেজি বাক্য নিচের ৭টি মূল কাঠামোর যেকোনো একটির ওপর দাঁড়িয়ে থাকে। শেষের দুটি কাঠামো (SVA ও SVOA) লক্ষ করুন—'live', 'put', 'place'-এর মতো কিছু Verb-এ স্থান বা সময়সূচক অংশ (Adverbial) না বসালে বাক্য অসম্পূর্ণ থেকে যায়।",
      },
      table: {
        caption: {
          en: "All 7 Fundamental English Sentence Patterns",
          bn: "ইংরেজি বাক্যগঠনের ৭টি সম্পূর্ণ কাঠামো",
        },
        headers: [
          { en: "Pattern", bn: "কাঠামো" },
          { en: "Verb Type Needed", bn: "প্রয়োজনীয় Verb" },
          { en: "Worked Examples (Broken Down)", bn: "উদাহরণ ও বিশ্লেষণ" },
        ],
        rows: [
          [
            "1. S + V",
            { en: "Intransitive Verb", bn: "অকর্মক ক্রিয়া (Vi)" },
            "[Birds] (S) [fly] (V). · [The train] (S) [arrived] (V). · [Something] (S) [happened] (V).",
          ],
          [
            "2. S + V + O",
            { en: "Monotransitive Verb", bn: "এককর্মক ক্রিয়া (Vt)" },
            "[Ananya] (S) [solved] (V) [the riddle] (O). · [We] (S) [enjoyed] (V) [the concert] (O).",
          ],
          [
            "3. S + V + C",
            { en: "Linking (Copular) Verb", bn: "সংযোজক ক্রিয়া (Linking)" },
            "[Suman] (S) [is] (V) [a developer] (C-Noun). · [The tea] (S) [tastes] (V) [fresh] (C-Adj).",
          ],
          [
            "4. S + V + IO + DO",
            { en: "Ditransitive Verb (2 Objects)", bn: "দ্বিকর্মক ক্রিয়া (Ditransitive)" },
            "[She] (S) [sent] (V) [me] (IO) [an email] (DO). · [He] (S) [bought] (V) [his sister] (IO) [a watch] (DO).",
          ],
          [
            "5. S + V + O + OC",
            { en: "Complex-Transitive (Factitive) Verb", bn: "Factitive Verb" },
            "[They] (S) [elected] (V) [Riya] (O) [captain] (OC-Noun). · [The joke] (S) [made] (V) [everyone] (O) [happy] (OC-Adj).",
          ],
          [
            "6. S + V + A (Obligatory)",
            { en: "'Be' / Location / Movement Verb", bn: "অবস্থান বা গতিসূচক Verb" },
            "[My keys] (S) [are] (V) [on the shelf] (A). · [She] (S) [lives] (V) [in Debra] (A). (Drop A → incomplete!)",
          ],
          [
            "7. S + V + O + A (Obligatory)",
            { en: "Placement Verb (put, place, keep, lay)", bn: "স্থাপনসূচক Verb (put, keep)" },
            "[He] (S) [put] (V) [the laptop] (O) [in the bag] (A). (You CANNOT say '*He put the laptop.' alone!)",
          ],
        ],
      },
      note: {
        en: "Optional Adverbials can be added onto ANY of these 7 patterns without changing the core pattern: 'She [S] read [V] the novel [O] quietly [A] in the garden [A] yesterday [A]' is still fundamentally an SVO pattern.",
        bn: "ঐচ্ছিক সময়, স্থান বা ধরন (Adverbial) এই ৭টির যেকোনোটির সাথে যোগ করা যায়, তাতে মূল কাঠামো বদলায় না।",
      },
    },
    {
      id: "svoo-to-vs-for-and-pronouns",
      heading: {
        en: "3. Deep Dive Into SVOO: Swapping Objects ('to' vs. 'for') & The Pronoun Rule",
        bn: "৩. দ্বিকর্মক বাক্য (SVOO): Object অদলবদল ('to' বনাম 'for') ও Pronoun-এর নিয়ম",
      },
      body: {
        en: "Ditransitive sentences (SVOO) can be written in TWO ways: Person first without a preposition (S + V + IO + DO), OR Thing first with 'to' or 'for' (S + V + DO + to/for + Recipient). Knowing which verbs take 'to' vs. 'for'—and when the swap becomes MANDATORY—eliminates three major errors.",
        bn: "দ্বিকর্মক বাক্য (SVOO) দুইভাবে লেখা যায়: (১) ব্যক্তিকে আগে রেখে Preposition ছাড়া, অথবা (২) বস্তুকে আগে রেখে ব্যক্তির আগে 'to' বা 'for' বসিয়ে। কোন Verb-এ 'to' আর কোনটিতে 'for' বসে—এবং কখন এই রূপান্তর বাধ্যতামূলক—তা নিচের ছকে দেখুন।",
      },
      formula: "S + V + Recipient (IO) + Thing (DO)   ↔   S + V + Thing (DO) + to / for + Recipient",
      table: {
        caption: {
          en: "Choosing 'to' vs. 'for' + Non-Ditransitive Verb Traps",
          bn: "'to' বনাম 'for' নির্বাচন এবং যেসব Verb-এ সরাসরি SVOO বসে না",
        },
        headers: [
          { en: "Category", bn: "শ্রেণি" },
          { en: "Verbs", bn: "Verb তালিকা" },
          { en: "Examples (Both Forms)", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Transfer Verbs → use 'TO'", bn: "১. হস্তান্তর বা যোগাযোগ → 'TO'" },
            "give, send, lend, show, teach, tell, offer, pass, hand, write, read, bring, promise, owe, pay, sell, throw",
            "He lent Kabir his charger. ↔ He lent his charger to Kabir. · She showed us the map. ↔ She showed the map to us.",
          ],
          [
            { en: "2. Benefit / Creation Verbs → use 'FOR'", bn: "২. কারো জন্য তৈরি বা কেনা → 'FOR'" },
            "buy, make, cook, bake, build, find, get, save, reserve, book, choose, order, fetch, keep, leave, pour",
            "She bought her brother a pen. ↔ She bought a pen for her brother. · He made us tea. ↔ He made tea for us.",
          ],
          [
            { en: "3. NEVER Allow SVOO (MUST Use 'to / for'!)", bn: "৩. সরাসরি SVOO নিষিদ্ধ (অবশ্যই 'to / for' বসবে!)" },
            "explain, suggest, describe, introduce, mention, say, report, announce, admit, prove, recommend, repeat, open, repair",
            "Explain the rule to me. (NOT *Explain me the rule) · Introduce him to us. (NOT *Introduce us him) · Open the door for me. (NOT *Open me the door)",
          ],
          [
            { en: "4. Normally SVOO ONLY (Rarely take 'to/for')", bn: "৪. সাধারণত কেবল SVOO রূপেই বসে" },
            "cost, charge, fine, envy, forgive, wish, ask (a question)",
            "The repair cost me ₹800. · She wished him luck. · He asked me a question. (Avoid *cost ₹800 to me)",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Here is your umbrella—please give me it, and could you suggest me a good book?",
          correct: "Here is your umbrella—please give it to me, and could you suggest a good book to me?",
          explanation: {
            en: "Mandatory Pronoun Rule: Whenever the Direct Object (Thing) is a personal pronoun ('it', 'them', 'him'), you MUST put it first and use 'to/for' ('give it to me', 'buy them for her'). And 'suggest' always requires 'to + person'.",
            bn: "বাধ্যতামূলক Pronoun নিয়ম: Direct Object (বস্তু) যদি 'it' বা 'them' হয়, তবে সবসময় সেটিকে আগে রেখে 'to/for' ব্যবহার করতে হয় ('give it to me', কখনো '*give me it' নয়)। আর 'suggest'-এ সবসময় 'to me' বসে।",
          },
        },
      ],
    },
    {
      id: "distinguishing-patterns",
      heading: {
        en: "4. Mastering the Tricky Distinctions: SVO vs. SVC and SVOO vs. SVOC",
        bn: "৪. সূক্ষ্ম পার্থক্য চেনার উপায়: SVO বনাম SVC এবং SVOO বনাম SVOC",
      },
      body: {
        en: "At first glance, 'She became a doctor' and 'She met a doctor' look identical (Noun + Verb + Noun). Likewise, 'He called me a cab' and 'He called me a hero' look identical (Noun + Verb + Pronoun + Noun). Use the Equals (=) Test and the Passive Test to distinguish them in two seconds flat!",
        bn: "বাইরে থেকে 'She became a doctor' ও 'She met a doctor' দেখতে এক মনে হয়; আবার 'He called me a cab' এবং 'He called me a hero' দেখতে হুবহু এক! কিন্তু সমান চিহ্ন (=) পরীক্ষা দিয়ে মাত্র দুই সেকেন্ডেই এদের আলাদা করা যায়।",
      },
      table: {
        caption: {
          en: "Diagnostic Tests: SVO vs. SVC & SVOO vs. SVOC",
          bn: "SVO বনাম SVC এবং SVOO বনাম SVOC চেনার নির্ভুল পরীক্ষা",
        },
        headers: [
          { en: "Contrast Pair", bn: "তুলনামূলক জোড়া" },
          { en: "The '=' Identity Test", bn: "'=' পরিচয় পরীক্ষা" },
          { en: "Pattern & Explanation", bn: "কাঠামো ও ব্যাখ্যা" },
        ],
        rows: [
          [
            "She met a doctor.",
            "She ≠ a doctor (Two different people!)",
            { en: "SVO — 'a doctor' is the Direct Object (Passive works: 'A doctor was met by her').", bn: "SVO — দুজন আলাদা ব্যক্তি, তাই 'a doctor' হলো Object।" },
          ],
          [
            "She became a doctor.",
            "She = a doctor (Same single person!)",
            { en: "SVC — 'a doctor' is a Subject Complement (Passive is impossible!).", bn: "SVC — একই ব্যক্তিকে বোঝাচ্ছে, তাই 'a doctor' হলো Subject Complement।" },
          ],
          [
            "He called me a taxi.",
            "me ≠ a taxi (I am NOT a taxi!)",
            { en: "SVOO — 'me' (IO) + 'a taxi' (DO) = 'He called a taxi FOR me.' Two separate entities.", bn: "SVOO — 'আমি' আর 'ট্যাক্সি' আলাদা জিনিস ('আমার জন্য ট্যাক্সি ডাকল')।" },
          ],
          [
            "He called me a genius.",
            "me = a genius ('genius' renames 'me'!)",
            { en: "SVOC — 'me' (O) + 'a genius' (OC). You CANNOT rewrite this as '*called a genius for me'.", bn: "SVOC — 'genius' শব্দটি 'me'-কে পরিচয় দিচ্ছে (একই ব্যক্তি), তাই এটি Object Complement।" },
          ],
          [
            "She made him a sandwich.",
            "him ≠ a sandwich",
            { en: "SVOO — 'She made a sandwich for him.'", bn: "SVOO — তার জন্য স্যান্ডউইচ বানাল (দুটি আলাদা জিনিস)।" },
          ],
          [
            "She made him angry / captain.",
            "him = angry / captain",
            { en: "SVOC — 'angry' (Adj) / 'captain' (Noun) describes/renames 'him'.", bn: "SVOC — 'angry/captain' এখানে 'him'-এর অবস্থা বা পদবি বোঝাচ্ছে।" },
          ],
        ],
      },
    },
    {
      id: "verb-object-and-mpt-order",
      heading: {
        en: "5. Golden Word Order Rules: Never Split V + O, and Manner–Place–Time (M-P-T)",
        bn: "৫. শব্দক্রমের সোনালি নিয়ম: Verb ও Object-এর মাঝে বাধা নয়, এবং Manner–Place–Time (M-P-T)",
      },
      body: {
        en: "Two ironclad word-order rules instantly make non-native sentences sound natural and polished: (1) NEVER wedge an adverb of manner, place, or time between a Transitive Verb and its Direct Object. (2) When stacking multiple adverbials at the end of a sentence, follow Manner → Place → Time—EXCEPT with verbs of movement, where Place comes FIRST!",
        bn: "দুটি অত্যন্ত গুরুত্বপূর্ণ নিয়ম মেনে চললে ইংরেজি বাক্য একদম স্বাভাবিক ও প্রাঞ্জল শোনায়: (১) Transitive Verb ও তার Direct Object-এর মাঝখানে কখনো Manner, Place বা Time-এর Adverb বসাবেন না। (২) বাক্যের শেষে একাধিক Adverbial বসলে ক্রম হবে Manner → Place → Time—তবে গতিসূচক Verb (go, come, walk, travel)-এর ক্ষেত্রে Place সবার আগে বসে!",
      },
      formula: "Normal Verbs: S + V + O + Manner (How) + Place (Where) + Time (When)   ||   Movement Verbs (go/come/walk): S + V + Place + Manner + Time",
      table: {
        caption: {
          en: "Mastering Adverbial Order & Nested Smallest → Largest Sequences",
          bn: "Adverbial সাজানোর ক্রম ও ছোট থেকে বড় (Smallest → Largest) নিয়ম",
        },
        headers: [
          { en: "Rule", bn: "নিয়ম" },
          { en: "Correct Example", bn: "সঠিক উদাহরণ" },
          { en: "Why?", bn: "কারণ" },
        ],
        rows: [
          [
            { en: "1. Glue Verb + Direct Object", bn: "১. Verb ও Object পাশাপাশি থাকবে" },
            "She speaks English very well. (NOT *speaks very well English)",
            { en: "Keep 'speaks' directly attached to its object 'English'.", bn: "'speaks' ও 'English'-এর মাঝে 'very well' বসানো ভুল।" },
          ],
          [
            { en: "2. Standard M → P → T", bn: "২. সাধারণ Verb: Manner → Place → Time" },
            "The choir sang [beautifully] (M) [at the auditorium] (P) [last night] (T).",
            { en: "How ('beautifully') → Where ('at the auditorium') → When ('last night').", bn: "কীভাবে → কোথায় → কখন।" },
          ],
          [
            { en: "3. Movement Verbs: P → M → T", bn: "৩. গতিসূচক Verb: Place → Manner → Time" },
            "He cycled [to college] (P) [quickly] (M) [this morning] (T).",
            { en: "Verbs of motion (go, come, walk, drive, fly, arrive) bond tightly with destination Place first.", bn: "গতিসূচক Verb (go, walk, cycle, arrive)-এর সাথে আগে গন্তব্য (Place), তারপর Manner ও Time বসে।" },
          ],
          [
            { en: "4. Nested Places & Times: Smallest → Largest", bn: "৪. একাধিক স্থান বা সময়: ছোট থেকে বড়" },
            "The lecture begins [at 9:30 a.m.] [on Monday] [in October]. · She lives [in Sijgeria], [Paschim Medinipur], [West Bengal].",
            { en: "Move from most specific unit (clock time / village) to broadest unit (month / state).", bn: "ক্ষুদ্রতম একক (ঘড়ির সময় / গ্রাম) থেকে বৃহত্তম একক (মাস / রাজ্য) অনুযায়ী সাজাতে হয়।" },
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "I like very much Bengali poetry, and we visited yesterday the museum quietly.",
          correct: "I like Bengali poetry very much, and we visited the museum quietly yesterday.",
          explanation: {
            en: "Keep 'like + Bengali poetry' and 'visited + the museum' tightly glued—then place Manner ('quietly') before Time ('yesterday').",
            bn: "'like' ও 'Bengali poetry' এবং 'visited' ও 'the museum'-এর মাঝে কিছু ঢোকাবেন না; শেষে Manner ('quietly')-এর পরে Time ('yesterday') বসান।",
          },
        },
      ],
    },
    {
      id: "fronting-and-end-weight",
      heading: {
        en: "6. Flexible Fronting & The End-Weight Principle (Natural Polishing)",
        bn: "৬. বাক্যের শুরুতে Time/Place আনা এবং End-Weight নীতি (প্রাঞ্জল শৈলী)",
      },
      body: {
        en: "Strict SVO does not mean robotic writing! Two professional techniques keep long English sentences crisp and balanced: (1) Fronting Time (or Place) to the start of a sentence to avoid clutter at the end, and (2) the End-Weight Principle—placing long, heavy phrases at the END of the sentence rather than squeezing them in the middle.",
        bn: "SVO মানার অর্থ এই নয় যে সব বাক্য একঘেয়ে শোনাবে। লেখা প্রাঞ্জল করতে দুটি দারুণ কৌশল আছে: (১) শেষে ভিড় কমাতে Time-কে বাক্যের শুরুতে নিয়ে আসা (কমাসহ), এবং (২) End-Weight নীতি—দীর্ঘ বা ভারী Phrase-কে মাঝখানে না গুঁজে বাক্যের শেষের দিকে বসানো।",
      },
      examples: [
        {
          en: "Time Fronting (keeps end clean): 'Last Tuesday, the students presented their prototypes confidently in the main hall.'",
          bn: "বাক্যের শেষে ভিড় না জমিয়ে Time ('Last Tuesday,') শুরুতে আনা হয়েছে।",
        },
        {
          en: "End-Weight with SVOO (heavy recipient → use 'to'): Clumsy: 'She handed the student who had won three national medals a trophy.' → Polished: 'She handed a trophy to the student who had won three national medals.'",
          bn: "প্রাপকের অংশটি দীর্ঘ হলে তাকে 'to' দিয়ে শেষে রাখলে বাক্য অনেক স্পষ্ট হয়।",
        },
        {
          en: "End-Weight with Heavy Object (exception to V+O glue): When the Direct Object is very long (a full clause), a short adverb can precede it: 'He described briefly everything that had happened during the storm.'",
          bn: "Direct Object খুব দীর্ঘ (পুরো ক্লজ) হলে ভারসাম্য রাখতে ছোট Adverb-টি তার আগে বসানো যায়।",
        },
        {
          en: "Mid-Position Adverbs (Frequency: always, never, often, usually): Sit BEFORE main verbs ('She usually writes early'), AFTER 'be' ('She is usually early'), and AFTER the first auxiliary ('She has always worked hard').",
          bn: "Frequency Adverb-এর অবস্থান: মূল Verb-এর আগে, 'be' Verb-এর পরে এবং প্রথম Auxiliary-র ঠিক পরে।",
        },
      ],
    },
    {
      id: "when-english-flips-order",
      heading: {
        en: "7. Preview: When English Intentionally Flips Subject–Verb Order (Inversion)",
        bn: "৭. পূর্ব-পরিচিতি: কখন ইংরেজি ইচ্ছাকৃতভাবে Subject ও Verb-এর স্থান উল্টে দেয় (Inversion)",
      },
      body: {
        en: "Now that you know standard S + V order inside out, keep a mental map of the five clear situations where English DELIBERATELY puts the Auxiliary or Verb BEFORE the Subject (each will be mastered in depth in upcoming lessons).",
        bn: "সাধারণ S + V ক্রম আয়ত্ত করার পর জেনে রাখুন কোন ৫টি নির্দিষ্ট ক্ষেত্রে ইংরেজি ব্যাকরণগত কারণেই Auxiliary বা Verb-কে Subject-এর আগে নিয়ে আসে:",
      },
      table: {
        caption: {
          en: "5 Situations Where Subject–Verb Order Inverts",
          bn: "যে ৫টি ক্ষেত্রে Subject ও Verb-এর ক্রম উল্টে যায়",
        },
        headers: [
          { en: "Context", bn: "ক্ষেত্র" },
          { en: "Inverted Pattern", bn: "উল্টো গঠন" },
          { en: "Example (Where We Master It)", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Direct Questions", bn: "১. সরাসরি প্রশ্ন" },
            "Aux + S + V",
            "Are you ready? · Where did she go? (Lesson 18)",
          ],
          [
            { en: "2. Introductory 'There' & 'Here'", bn: "২. 'There' ও 'Here' দিয়ে শুরু" },
            "There/Here + V + S",
            "There are two chairs inside. · Here comes the bus! (Lesson 16)",
          ],
          [
            { en: "3. 'So / Neither' Replies", bn: "৩. 'So / Neither' একমত প্রকাশ" },
            "So/Neither + Aux + S",
            "So do I. · Neither have they. (Lesson 13)",
          ],
          [
            { en: "4. Exclamations & Wishes", bn: "৪. আবেগ ও প্রার্থনা" },
            "May + S + V",
            "May you succeed! · Long live the republic! (Lesson 17)",
          ],
          [
            { en: "5. Negative Adverbials (C1 Emphasis)", bn: "৫. নেতিবাচক জোরপ্রদান (Advanced)" },
            "Neg. Adv + Aux + S + V",
            "Never have I seen such a sunset. · Rarely does he complain. (Lesson 55)",
          ],
        ],
      },
      note: {
        en: "Watch 'Here comes the bus!' vs. 'Here it comes!': When the subject after 'Here/There' is a NOUN, invert ('Here comes the bus'); when it is a PRONOUN, do NOT invert ('Here it comes!', NOT '*Here comes it!').",
        bn: "মজার নিয়ম: 'Here/There'-এর পরে Subject যদি Noun হয় তবে Verb আগে বসে ('Here comes the train!'), কিন্তু Pronoun হলে Verb পরেই থাকে ('Here it comes!', কখনো '*Here comes it!' নয়)।",
      },
    },
  ],
  drill: [
    {
      id: "l15-q1",
      prompt: {
        en: "Identify the exact sentence pattern of: 'The audience elected Ananya chairperson.'",
        bn: "'The audience elected Ananya chairperson.' — এই বাক্যটির সঠিক কাঠামো (Pattern) কোনটি?",
      },
      options: ["S + V + O", "S + V + C", "S + V + IO + DO", "S + V + O + OC"],
      correctIndex: 3,
      explanation: {
        en: "'Ananya' = 'chairperson' (same person renamed after the object), so 'chairperson' is an Object Complement → SVOC.",
        bn: "এখানে 'Ananya' ও 'chairperson' একই ব্যক্তি, তাই 'chairperson' হলো Object Complement → SVOC।",
      },
    },
    {
      id: "l15-q2",
      prompt: {
        en: "Identify the exact pattern of: 'He made his mother a cup of ginger tea.'",
        bn: "'He made his mother a cup of ginger tea.' — এই বাক্যটির কাঠামো কী?",
      },
      options: ["S + V + C", "S + V + IO + DO", "S + V + O + OC", "S + V + O + A"],
      correctIndex: 1,
      explanation: {
        en: "'His mother' ≠ 'a cup of ginger tea' (two separate entities: recipient + thing = made a cup of tea FOR his mother) → SVOO.",
        bn: "'His mother' (প্রাপক) এবং 'a cup of ginger tea' (বস্তু) দুটি আলাদা জিনিস ('মায়ের জন্য বানাল'), তাই এটি SVOO।",
      },
    },
    {
      id: "l15-q3",
      prompt: {
        en: "Which pair correctly distinguishes 'SVC' from 'SVO'?",
        bn: "কোন বিকল্পটি সঠিকভাবে প্রথম বাক্যটিকে SVC এবং দ্বিতীয়টিকে SVO হিসেবে চিহ্নিত করেছে?",
      },
      options: [
        "SVC: Riya painted a landscape.  |  SVO: Riya became an artist.",
        "SVC: Riya became an artist.  |  SVO: Riya painted a landscape.",
        "Both sentences are SVO.",
        "Both sentences are SVC.",
      ],
      correctIndex: 1,
      explanation: {
        en: "In 'Riya became an artist', Riya = an artist (Linking Verb + Subject Complement → SVC). In 'Riya painted a landscape', Riya ≠ a landscape (Transitive Verb + Direct Object → SVO).",
        bn: "'Riya = an artist' হওয়ায় প্রথমটি SVC, আর 'Riya ≠ a landscape' হওয়ায় দ্বিতীয়টি SVO।",
      },
    },
    {
      id: "l15-q4",
      prompt: {
        en: "Which verb group takes 'FOR' (not 'to') when you swap SVOO to 'S + V + DO + prep + Recipient'?",
        bn: "বস্তুকে আগে এনে Preposition বসালে কোন Verb-গুলোতে 'to'-এর বদলে 'FOR' বসে?",
      },
      options: [
        "give, lend, tell, send",
        "buy, cook, build, reserve",
        "show, teach, hand, offer",
        "write, pass, owe, promise",
      ],
      correctIndex: 1,
      explanation: {
        en: "Creation/benefit verbs ('buy', 'cook', 'build', 'reserve', 'make', 'find') take 'for' ('bought a gift for him'); transfer/communication verbs take 'to'.",
        bn: "কারো জন্য তৈরি বা কেনা বোঝায় এমন Verb ('buy, cook, build, reserve')-এ 'for' বসে।",
      },
    },
    {
      id: "l15-q5",
      prompt: {
        en: "Choose the sentence that obeys the Mandatory Pronoun Object Order rule:",
        bn: "Pronoun Object সাজানোর বাধ্যতামূলক নিয়ম অনুযায়ী কোন বাক্যটি সঠিক?",
      },
      options: [
        "That is my charger—please hand me it.",
        "That is my charger—please hand it to me.",
        "Please explain me it before the test.",
        "She bought him them yesterday.",
      ],
      correctIndex: 1,
      explanation: {
        en: "When the Direct Object is a pronoun ('it', 'them'), place it directly after the verb followed by 'to/for + recipient' ('hand it to me').",
        bn: "Direct Object যদি 'it' বা 'them' হয়, তবে সেটিকে Verb-এর ঠিক পরে বসিয়ে 'to/for' ব্যবহার করতে হয় ('hand it to me')।",
      },
    },
    {
      id: "l15-q6",
      prompt: {
        en: "Why is 'She put the keys.' grammatically incomplete?",
        bn: "'She put the keys.' — এই বাক্যটি ব্যাকরণগতভাবে অসম্পূর্ণ কেন?",
      },
      options: [
        "Because 'put' is an intransitive verb",
        "Because 'put' follows the SVOA pattern and requires an obligatory place adverbial (e.g. 'on the desk')",
        "Because 'keys' cannot be a direct object",
        "Because 'put' needs a subject complement",
      ],
      correctIndex: 1,
      explanation: {
        en: "Placement verbs like 'put', 'place', and 'lay' belong to the SVOA pattern—they require a location adverbial ('She put the keys on the desk').",
        bn: "'Put' একটি SVOA Verb—Object-এর পরে অবশ্যই স্থানসূচক অংশ ('on the desk') বসাতে হয়।",
      },
    },
    {
      id: "l15-q7",
      prompt: {
        en: "Which sentence follows natural English Verb–Object and Manner–Place–Time order?",
        bn: "Verb–Object এবং Manner–Place–Time-এর সঠিক ক্রম কোন বাক্যটিতে আছে?",
      },
      options: [
        "She plays every evening very well the sitar at home.",
        "She plays the sitar very well at home every evening.",
        "She plays very well the sitar every evening at home.",
        "She at home plays the sitar very well every evening.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Keep Verb + Object together ('plays the sitar'), then follow Manner ('very well') → Place ('at home') → Time ('every evening').",
        bn: "আগে Verb + Object ('plays the sitar'), এরপর Manner ('very well') → Place ('at home') → Time ('every evening')।",
      },
    },
    {
      id: "l15-q8",
      prompt: {
        en: "With a verb of MOVEMENT ('walked'), which word order sounds most natural?",
        bn: "গতিসূচক Verb ('walked')-এর সাথে কোন শব্দক্রমটি সবচেয়ে স্বাভাবিক?",
      },
      options: [
        "They walked slowly yesterday to the station.",
        "They walked to the station slowly yesterday.",
        "They yesterday walked slowly to the station.",
        "They walked yesterday slowly to the station.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Verbs of movement (go, come, walk, drive, travel) place Destination (Place) FIRST, followed by Manner and Time: 'walked to the station slowly yesterday'.",
        bn: "গতিসূচক Verb-এর সাথে আগে Place ('to the station'), তারপর Manner ('slowly') এবং শেষে Time ('yesterday') বসে।",
      },
    },
    {
      id: "l15-q9",
      prompt: {
        en: "Choose the sentence that orders nested time expressions from Smallest to Largest properly:",
        bn: "একাধিক সময়সূচক অংশ ছোট থেকে বড় ক্রমানুসারে সঠিকভাবে সাজানো হয়েছে কোন বাক্যে?",
      },
      options: [
        "The workshop starts in December on Friday at 10 a.m.",
        "The workshop starts at 10 a.m. on Friday in December.",
        "The workshop starts on Friday in December at 10 a.m.",
        "The workshop starts in December at 10 a.m. on Friday.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Order nested time units from smallest to largest: clock time ('at 10 a.m.') → day ('on Friday') → month ('in December').",
        bn: "ছোট থেকে বড় সময়ের ক্রম: ঘড়ির সময় ('at 10 a.m.') → দিন ('on Friday') → মাস ('in December')।",
      },
    },
    {
      id: "l15-q10",
      prompt: {
        en: "Which option correctly applies the 'Here/There' Noun vs. Pronoun inversion rule?",
        bn: "'Here / There'-এর সাথে Noun ও Pronoun-এর সঠিক শব্দক্রম কোন জোড়াটিতে আছে?",
      },
      options: [
        "Here the train comes!  /  Here comes it!",
        "Here comes the train!  /  Here it comes!",
        "Here comes the train!  /  Here comes it!",
        "Here the train comes!  /  There goes she!",
      ],
      correctIndex: 1,
      explanation: {
        en: "Invert with a Noun subject ('Here comes the train!'), but keep normal S + V order with a Pronoun subject ('Here it comes!').",
        bn: "Subject যদি Noun হয় তবে Verb আগে বসে ('Here comes the train!'), আর Pronoun হলে Subject আগে বসে ('Here it comes!')।",
      },
    },
  ],
};
