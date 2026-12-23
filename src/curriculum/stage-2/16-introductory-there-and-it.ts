import { LessonContent } from "../types";

export const lesson16: LessonContent = {
  number: "16",
  slug: "introductory-there-and-it",
  stage: "stage-2",
  cefr: "A1–B1",
  readTime: "20 min read",
  title: {
    en: "Introductory 'There' & Dummy 'It'",
    bn: "সূচনাকারী 'There' ও 'It'-এর ব্যবহার",
  },
  subtitle: {
    en: "Learn why English requires placeholder subjects—mastering Existential 'There' across all tenses and modals, agreement traps, all 6 uses of Dummy 'It' (including extraposition and 'find it + adj'), and 'There' vs. 'It' contrasts.",
    bn: "ইংরেজিতে কেন সূচনাকারী Subject লাগে তা বুঝুন—সকল Tense ও Modal-এ Introductory 'There', বচন ও সামঞ্জস্যের নিয়ম, Dummy 'It'-এর ৬টি মূল ব্যবহার এবং 'There' বনাম 'It'-এর সূক্ষ্ম পার্থক্য সম্পূর্ণ শিখুন।",
  },
  sections: [
    {
      id: "why-dummy-subjects-exist",
      heading: {
        en: "1. Why English Needs 'Empty' Subjects (Bengali vs. English)",
        bn: "১. ইংরেজিতে সূচনাকারী (Dummy) Subject কেন লাগে? (বাংলা বনাম ইংরেজি)",
      },
      body: {
        en: "In Bengali, you can naturally write sentences without a grammatical subject: 'বৃষ্টি হচ্ছে' (Raining), 'সাতটা বাজে' (Seven o'clock), or 'ঘরে দুটি চেয়ার আছে' (In the room two chairs exist). English, however, has a strict structural law: EVERY declarative sentence MUST have a visible grammatical subject before the verb. When there is no real doer—or when we want to push the true subject later for smooth flow—English fills the opening slot with one of two dummy (expletive) subjects: 'There' or 'It'.",
        bn: "বাংলায় কর্তা ছাড়াই স্বাভাবিক বাক্য তৈরি হয়: 'বৃষ্টি হচ্ছে', 'সকাল আটটা বাজে', 'আমাদের গ্রামে একটি লাইব্রেরি আছে'। কিন্তু ইংরেজির কঠোর নিয়ম হলো—প্রতিটি বর্ণনামূলক বাক্যে Verb-এর আগে অবশ্যই একটি দৃশ্যমান Subject বসতে হবে। প্রকৃত কর্তা না থাকলে বা মূল Subject-কে পরে সরিয়ে নিতে ইংরেজি বাক্যের শুরুতে দুটি সূচনাকারী (Dummy) শব্দ বসায়: 'There' অথবা 'It'।",
      },
      formula: "THERE = signals EXISTENCE / PRESENCE ('আছে / ছিল / হবে')   ||   IT = signals TIME, WEATHER, DISTANCE, IDENTITY, or a POSTPONED HEAVY SUBJECT",
      comparisons: [
        {
          incorrect: "Is raining outside. · In our village has a large playground.",
          correct: "It is raining outside. · There is a large playground in our village.",
          explanation: {
            en: "Never omit the subject before 'is raining', and never translate 'আছে' with 'In our village has...'—use 'There is / There are' to state that something exists in a place.",
            bn: "Verb-এর আগে Subject ছাড়া '*Is raining' লেখা ভুল। আর কোনো স্থানে কিছু 'আছে' বোঝাতে কখনো 'has' নয়, 'There is / There are' ব্যবহার করতে হয়।",
          },
        },
      ],
    },
    {
      id: "introductory-there-all-tenses",
      heading: {
        en: "2. Introductory (Existential) 'There' Across All Tenses, Modals & Questions",
        bn: "২. সকল Tense, Modal ও প্রশ্নে Introductory 'There'-এর সম্পূর্ণ গঠন",
      },
      body: {
        en: "Introductory 'There' does NOT mean 'in that place'—it is completely unstressed and simply introduces the existence of something. In fact, Introductory 'There' and Place Adverb 'there' can even appear in the SAME sentence! Notice how 'There' works smoothly across every tense, modal, negative, question, and question tag.",
        bn: "Introductory 'There'-এর নিজস্ব কোনো 'সেখানে' অর্থ নেই—এটি কেবল কোনো কিছুর অস্তিত্ব বা উপস্থিতি ঘোষণা করে। তাই একই বাক্যে শুরুতে Introductory 'There' এবং শেষে স্থানবাচক 'there' ('সেখানে') একসাথে বসতে পারে! নিচে সব Tense ও Modal-এ এর রূপ দেখুন।",
      },
      table: {
        caption: {
          en: "Complete Forms of Existential 'There'",
          bn: "বিভিন্ন Tense, Modal ও প্রশ্নে 'There'-এর রূপ",
        },
        headers: [
          { en: "Structure / Tense", bn: "কাঠামো / কাল" },
          { en: "Singular / Uncountable", bn: "একবচন / Uncountable" },
          { en: "Plural Countable", bn: "বহুবচন Countable" },
        ],
        rows: [
          [{ en: "Present Simple", bn: "বর্তমান" }, "There is (There's) a library nearby.", "There are two libraries nearby."],
          [{ en: "Past Simple", bn: "অতীত" }, "There was heavy fog yesterday.", "There were thirty guests at the hall."],
          [{ en: "Future Simple", bn: "ভবিষ্যৎ" }, "There will be a holiday tomorrow.", "There will be two workshops next week."],
          [{ en: "Present Perfect", bn: "পুরাঘটিত বর্তমান" }, "There has been an error in the log.", "There have been three power cuts today."],
          [{ en: "Past Perfect", bn: "পুরাঘটিত অতীত" }, "There had been no rain for months.", "There had been several warnings earlier."],
          [{ en: "Modals & Semi-Modals", bn: "Modal ও Used to" }, "There must be a simpler way. · There might be rain. · There used to be a banyan tree here.", "There should be clearer signs. · There could be five options."],
          [{ en: "Going to / Seem to", bn: "Going to ও Seem to" }, "There is going to be a storm. · There seems to be a misunderstanding.", "There are going to be delays. · There seem to be two missing files."],
          [{ en: "Negatives (2 Ways)", bn: "না-বাচক (২ভাবে)" }, "There isn't any sugar left. / There is no sugar left.", "There aren't any seats left. / There are no seats left."],
          [{ en: "Questions & Tags", bn: "প্রশ্ন ও Question Tag" }, "Is there a pharmacy nearby? · How much time is there? · There's a shortcut, isn't there?", "Are there any questions? · How many stages are there? · There weren't any issues, were there?"],
        ],
      },
      examples: [
        {
          en: "Introductory 'There' + Place Adverb 'there' together: 'There is a quiet café right over there.'",
          bn: "প্রথম 'There' কেবল সূচনাকারী (অর্থহীন), আর শেষের 'there' মানে 'ওখানে/সেখানে'।",
        },
        {
          en: "Literary & Formal Verbs with 'There' (live, exist, remain, come, follow, stand): 'Once upon a time, there lived a wise weaver.' · 'There remains one crucial question.' · 'There exists a strong link between practice and fluency.'",
          bn: "গল্প ও আনুষ্ঠানিক ইংরেজিতে 'be' ছাড়াও live, exist, remain, stand, come-এর সাথেও Introductory 'There' বসে।",
        },
      ],
    },
    {
      id: "there-agreement-and-traps",
      heading: {
        en: "3. Verb Agreement, Indefinite Nouns & Common 'There' Traps",
        bn: "৩. 'There'-এর সাথে Verb-এর সামঞ্জস্য এবং ৪টি বড় ফাঁদ",
      },
      body: {
        en: "With Introductory 'There', the word 'There' is NOT singular or plural by itself—the verb ALWAYS looks FORWARD to the true subject sitting AFTER the verb! Also learn the compound-subject proximity rule, why 'There' normally introduces indefinite nouns, and why '*There have' is always wrong.",
        bn: "'There' নিজে একবচন বা বহুবচন নয়—Verb-এর ঠিক পরে যে আসল Noun বসে, তার বচন দেখেই 'is/are' বা 'was/were' ঠিক হয়। নিচের ৪টি গুরুত্বপূর্ণ নিয়ম মনে রাখুন।",
      },
      table: {
        caption: {
          en: "4 Essential Rules & Traps for Introductory 'There'",
          bn: "'There' ব্যবহারের ৪টি আবশ্যিক নিয়ম ও সতর্কতা",
        },
        headers: [
          { en: "Rule", bn: "নিয়ম" },
          { en: "Correct Usage", bn: "সঠিক প্রয়োগ" },
          { en: "Trap to Avoid", bn: "যে ভুল এড়াতে হবে" },
        ],
        rows: [
          [
            { en: "1. Match the True Subject AFTER the Verb", bn: "১. Verb-এর পরের আসল Subject মিলান" },
            "There is some water in the jug (uncountable → is). · There are several books on the desk (plural → are).",
            "*There are some water... · *There is many students... (Note: In casual speech people say 'There's two books', but NEVER write that in formal/exam English!)",
          ],
          [
            { en: "2. Compound List (Proximity Rule)", bn: "২. একাধিক Noun-এর তালিকায় কাছের Noun" },
            "There is a pen and two notebooks on the desk. (1st item singular → 'is') · There are two notebooks and a pen on the desk. (1st item plural → 'are')",
            "Modern Oxford/Cambridge grammar matches the FIRST noun in a 'There' list; keep it consistent and clean.",
          ],
          [
            { en: "3. Indefinite (New) Info vs. Definite (Known) Info", bn: "৩. অনির্দিষ্ট (নতুন) বনাম নির্দিষ্ট তথ্য" },
            "New info: 'There is a stranger at the door.' · Known subject: 'The postman is at the door.'",
            "Avoid '*There is the book on the table' unless listing choices: 'Who can drive? Well, there's Riya and there's Kabir.'",
          ],
          [
            { en: "4. NEVER Use '*There have / has' to Mean 'Exist'!", bn: "৪. কখনো '*There have / has' বসাবেন না!" },
            "There are twelve months in a year. · There has been a delay (Present Perfect = has + been, NOT bare 'has').",
            "*There have twelve months in a year. · *There has a temple near the river.",
          ],
        ],
      },
    },
    {
      id: "dummy-it-time-weather-distance",
      heading: {
        en: "4. Dummy 'It' — Uses 1 to 4: Time, Weather, Distance ('It Takes') & Identification",
        bn: "৪. Dummy 'It'-এর প্রথম ৪টি ব্যবহার: সময়, আবহাওয়া, দূরত্ব ('It takes') ও পরিচয়",
      },
      body: {
        en: "Notice the difference between Personal Pronoun 'it' (referring back to a specific thing: 'I bought a pen; it writes smoothly') and Dummy (Impersonal) 'It' (which refers to NO earlier noun at all!). The first four everyday uses cover time, weather, distance/duration, and identifying people.",
        bn: "সাধারণ Pronoun 'it' কোনো আগের Noun-এর বদলে বসে, কিন্তু Dummy 'It' কোনো আগের বস্তুকে বোঝায় না—এটি কেবল বাক্যের শূন্য Subject পূরণ করে। এর প্রথম ৪টি দৈনন্দিন ব্যবহার নিচে দেখুন:",
      },
      table: {
        caption: {
          en: "First 4 Everyday Uses of Dummy 'It'",
          bn: "Dummy 'It'-এর ৪টি প্রাত্যহিক ব্যবহার",
        },
        headers: [
          { en: "Use", bn: "ব্যবহার" },
          { en: "Key Structures", bn: "মূল গঠন" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Time, Days, Dates & Seasons", bn: "১. সময়, বার, তারিখ ও ঋতু" },
            "It is / was + time / day / date / season",
            "It is 8:15 a.m. · It's Friday, December 18. · It was late at night. · It's winter in West Bengal. · It's time to leave.",
          ],
          [
            { en: "2. Weather & Temperature", bn: "২. আবহাওয়া ও তাপমাত্রা" },
            "It + rain/snow (verb)  |  It is + Adj (sunny/cold/humid)",
            "It is raining heavily. · It snowed in Darjeeling. · It is 18°C today. · It feels humid this afternoon. · It was a foggy morning.",
          ],
          [
            { en: "3. Distance & Duration ('It takes')", bn: "৩. দূরত্ব ও প্রয়োজনীয় সময় ('It takes')" },
            "It is + distance + from A to B  ||  It takes (+ person) + time + to + V1",
            "It is 15 kilometers from Debra to Kharagpur. · How far is it to the station? · It takes 25 minutes to walk there. · It took me two hours to debug the API.",
          ],
          [
            { en: "4. Identifying People (Door, Phone, Photos)", bn: "৪. মানুষ শনাক্ত করতে (দরজা, ফোন, ছবি)" },
            "Who is it? → It is + Name / Pronoun",
            "'Who's knocking?' — 'It's Kabir.' · 'Hello, it's Suman calling.' · 'Look at this old photo—is it your grandfather?' (NEVER say '*He is Kabir' on the phone!)",
          ],
        ],
      },
      note: {
        en: "Also use Dummy 'It' for general surroundings & vague situations: 'It is very quiet in the library.' · 'It's crowded at Howrah Station.' · 'How is it going?'",
        bn: "পরিবেশ ও সামগ্রিক পরিস্থিতি বোঝাতেও Dummy 'It' বসে: 'It is peaceful here.' ('এখানে পরিবেশটা খুব শান্ত।'), 'It was chaotic outside.'",
      },
    },
    {
      id: "preparatory-it-extraposition",
      heading: {
        en: "5. Dummy 'It' — Use 5: Preparatory Subject 'It' (Extraposition)",
        bn: "৫. Dummy 'It'-এর ৫ম ব্যবহার: ভারী Subject-কে শেষে সরানো (Extraposition)",
      },
      body: {
        en: "Starting a sentence with a long 'to'-infinitive or a 'that'-clause sounds stiff and top-heavy ('To master all tenses in one evening is impossible'). Instead, English puts Preparatory 'It' at the front as a lightweight placeholder and moves the real, heavy subject neatly to the end (End-Weight!).",
        bn: "দীর্ঘ Infinitive বা 'that'-Clause দিয়ে বাক্য শুরু করলে তা ভারী ও অস্বাভাবিক শোনায় ('That she won surprised us')। তাই ইংরেজিতে শুরুতে হালকা Preparatory 'It' বসিয়ে আসল দীর্ঘ Subject-টিকে বাক্যের শেষে নিয়ে যাওয়া হয়।",
      },
      formula: "It + is/was + Adj / Noun + (for + person) + to + V1   ||   It + is/was + Adj / Noun + that-clause / wh-clause / V-ing",
      table: {
        caption: {
          en: "All 4 Patterns of Preparatory Subject 'It'",
          bn: "Preparatory Subject 'It'-এর ৪টি সম্পূর্ণ গঠন",
        },
        headers: [
          { en: "Postponed Real Subject", bn: "শেষে সরে যাওয়া আসল Subject" },
          { en: "Heavy Fronted Form", bn: "ভারী রূপ" },
          { en: "Natural Preparatory 'It' Form", bn: "স্বাভাবিক ও প্রাঞ্জল 'It' রূপ" },
        ],
        rows: [
          [
            { en: "1. Infinitive ('to + V1')", bn: "১. Infinitive ('to + V1')" },
            "To learn grammar step by step is rewarding.",
            "It is rewarding to learn grammar step by step. · It was kind of you to help. · It is hard for beginners to remember irregular verbs.",
          ],
          [
            { en: "2. 'That'-Clause", bn: "২. 'That'-Clause" },
            "That he forgot the deadline surprised everyone.",
            "It surprised everyone that he forgot the deadline. · It is obvious that she practiced hard. · It seems that the train is delayed.",
          ],
          [
            { en: "3. 'Wh-' / 'Whether' Clause", bn: "৩. 'Wh-' বা 'Whether' Clause" },
            "Whether we leave now or later doesn't matter.",
            "It doesn't matter whether we leave now or later. · It is unclear why the server restarted.",
          ],
          [
            { en: "4. Fixed Gerund ('-ing') Idioms", bn: "৪. নির্দিষ্ট Gerund ('-ing') গঠন" },
            "Crying over spilled milk is no use.",
            "It is no use / no good crying over spilled milk. · It is worth reading this chapter twice. · It was lovely meeting your family.",
          ],
        ],
      },
      note: {
        en: "Watch 'of' vs. 'for' with Preparatory 'It': Use 'OF + person' after adjectives judging a person's character or behavior ('It was generous OF you to donate' / 'silly of him' / 'polite of her'). Use 'FOR + person' after all other adjectives ('It is essential FOR students to revise' / 'easy for her').",
        bn: "'of' বনাম 'for' সতর্কতা: মানুষের চারিত্রিক গুণ/আচরণ (kind, generous, foolish, brave, rude) বোঝালে 'of' বসে ('It was kind OF you to wait')। বাকি সব ক্ষেত্রে 'for' বসে ('It is easy FOR him to code')।",
      },
    },
    {
      id: "preparatory-object-it-and-cleft",
      heading: {
        en: "6. Dummy 'It' — Use 6: Preparatory Object 'It' (SVOC) & Emphasis Preview",
        bn: "৬. Dummy 'It'-এর ৬ষ্ঠ ব্যবহার: Preparatory Object 'It' এবং জোরপ্রদান (Cleft)",
      },
      body: {
        en: "When verbs like 'find', 'make', 'think', 'consider', 'feel', or 'believe' take an Object Complement (an adjective or noun) followed by an infinitive or 'that'-clause, you MUST insert Preparatory Object 'it' right after the verb! Leaving 'it' out is one of the highest-frequency advanced ESL errors.",
        bn: "'find', 'make', 'consider', 'think', 'believe'-এর পরে যখন একটি Adjective এবং তারপর 'to + V1' বা 'that'-Clause আসে, তখন Verb-এর ঠিক পরেই Object হিসেবে 'it' বসানো বাধ্যতামূলক! এই 'it' বাদ দিলে বাক্যটি অশুদ্ধ হয়ে যায়।",
      },
      formula: "S + find / make / consider / think / believe + IT + Adjective / Noun + to-V1 / that-clause",
      examples: [
        { en: "I find it relaxing to read Bengali poetry at night. (NEVER *I find relaxing to read...)", bn: "রাতে বাংলা কবিতা পড়তে আমার খুব প্রশান্তি লাগে।" },
        { en: "She made it clear that the deadline could not move. (NEVER *She made clear that...)", bn: "তিনি স্পষ্ট করে জানিয়ে দিলেন যে সময়সীমা পিছোনো যাবে না।" },
        { en: "We consider it an honour to host the symposium.", bn: "এই আলোচনাসভা আয়োজন করাকে আমরা সম্মানের বিষয় মনে করি।" },
        { en: "Also after 'owe / leave / take': I owe it to my teachers that I passed. · Leave it to me to arrange the chairs. · I take it that you agree.", bn: "'owe it to', 'leave it to', 'take it that' — এই গঠনগুলোতেও 'it' বাধ্যতামূলক।" },
        { en: "Cleft Emphasis Preview (Mastered in Lesson 56): 'It was Riya who spotted the typo.' (Highlights 'Riya' — NOT 'She was Riya who...'!)", bn: "নির্দিষ্ট অংশে জোর দিতে (Cleft Sentence): 'রিয়াই বানান ভুলটা ধরেছিল।'" },
      ],
      comparisons: [
        {
          incorrect: "Many learners find difficult to pronounce silent letters, and he made obvious that he was tired.",
          correct: "Many learners find it difficult to pronounce silent letters, and he made it obvious that he was tired.",
          explanation: {
            en: "Insert the mandatory preparatory object 'it' between 'find / make' and the adjective complement ('find it difficult to...', 'made it obvious that...').",
            bn: "'Find' ও 'make'-এর পরে Adjective + to-V1 / that-clause থাকলে মাঝখানে 'it' বসানো আবশ্যিক ('find it difficult', 'made it obvious')।",
          },
        },
      ],
    },
    {
      id: "there-vs-it-showdown",
      heading: {
        en: "7. Head-to-Head Showdown: 'There' vs. 'It' (Every Confusing Pair Solved)",
        bn: "৭. সরাসরি তুলনা: 'There' বনাম 'It' (সব বিভ্রান্তিকর জোড়ার সমাধান)",
      },
      body: {
        en: "Whenever you hesitate between starting a sentence with 'There' or 'It', check the word class right after 'be': 'There + be' introduces a NOUN (stating that something exists); 'It + be' introduces an ADJECTIVE, a WEATHER VERB, a TIME/DISTANCE measure, or a POSTPONED CLAUSE.",
        bn: "'There' বসবে নাকি 'It' বসবে তা নিয়ে দ্বিধা হলে 'be'-এর ঠিক পরের শব্দটি দেখুন: কোনো Noun-এর অস্তিত্ব বোঝালে 'There + be + Noun', আর অবস্থা (Adjective), আবহাওয়ার ক্রিয়া, সময়/দূরত্ব বা পরে থাকা 'to/that' অংশ বোঝালে 'It + be' বসবে।",
      },
      table: {
        caption: {
          en: "Side-by-Side Contrast: 'There' vs. 'It'",
          bn: "'There' বনাম 'It'-এর পাশাপাশি তুলনা",
        },
        headers: [
          { en: "Context", bn: "প্রসঙ্গ" },
          { en: "Use 'THERE' (+ Noun = Existence)", bn: "'THERE' (+ Noun = অস্তিত্ব)" },
          { en: "Use 'IT' (+ Adj / Verb / Clause)", bn: "'IT' (+ Adj / Verb / Clause)" },
        ],
        rows: [
          [
            { en: "Weather", bn: "আবহাওয়া" },
            "There is heavy rain / thick fog / a cool breeze today. (Nouns!)",
            "It is raining / foggy / breezy / cold today. (Verb / Adjectives!)",
          ],
          [
            { en: "Time & Distance", bn: "সময় ও দূরত্ব" },
            "There is still plenty of time. · There are ten minutes left.",
            "It is 9 o'clock. · It is late. · It is a ten-minute walk.",
          ],
          [
            { en: "Necessity & Usefulness", bn: "প্রয়োজনীয়তা ও উপযোগিতা" },
            "There is no need to rush. · There is no point in arguing.",
            "It is not necessary to rush. · It is no use arguing. · It is worth trying.",
          ],
          [
            { en: "Describing a Place", bn: "স্থানের বর্ণনা" },
            "There is a huge crowd at the station. (Noun: crowd)",
            "It is very crowded at the station. (Adjective: crowded)",
          ],
          [
            { en: "Introducing vs. Referring Back", bn: "প্রথম পরিচয় বনাম পুনরুল্লেখ" },
            "There is a new café on Park Street. (1st mention: existence)",
            "It serves incredible filter coffee. (2nd sentence: personal pronoun referring back to 'café')",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "It is a lot of traffic on the highway today, and there is very humid outside.",
          correct: "There is a lot of traffic on the highway today, and it is very humid outside.",
          explanation: {
            en: "'A lot of traffic' is a noun stating existence → 'There is'. 'Very humid' is an adjective describing weather → 'It is'.",
            bn: "'A lot of traffic' (Noun-এর উপস্থিতি) তাই 'There is', আর 'very humid' (আবহাওয়ার Adjective) তাই 'It is' বসবে।",
          },
        },
      ],
    },
  ],
  drill: [
    {
      id: "l16-q1",
      prompt: {
        en: "Choose the sentence that translates 'আমাদের গ্রামে দুটি স্কুল আছে' naturally and grammatically:",
        bn: "'আমাদের গ্রামে দুটি স্কুল আছে' — এর সঠিক ইংরেজি অনুবাদ কোনটি?",
      },
      options: [
        "In our village have two schools.",
        "There have two schools in our village.",
        "There are two schools in our village.",
        "It is two schools in our village.",
      ],
      correctIndex: 2,
      explanation: {
        en: "Use 'There are' (never '*There have' or '*In our village have') to state the existence of plural countable nouns.",
        bn: "কোনো স্থানে একাধিক জিনিস 'আছে' বোঝাতে সবসময় 'There are' বসে (কখনো '*There have' নয়)।",
      },
    },
    {
      id: "l16-q2",
      prompt: {
        en: "Fill in the blanks using the correct Weather rules: '___ thick fog on the highway, so ___ very dangerous to drive fast.'",
        bn: "সঠিক জোড়াটি বেছে নিন: '___ thick fog on the highway, so ___ very dangerous to drive fast.'",
      },
      options: [
        "It is / there is",
        "There is / it is",
        "There are / it is",
        "It has / there is",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Thick fog' is an uncountable noun (existence → 'There is'); 'very dangerous to drive fast' uses preparatory 'It is' + adjective + to-infinitive.",
        bn: "'Thick fog' একটি Noun (অস্তিত্ব → 'There is'), আর 'very dangerous to drive' হলো Preparatory 'It is' + Adj + to-V1।",
      },
    },
    {
      id: "l16-q3",
      prompt: {
        en: "Which verb fits accurately in Present Perfect: '___ three power outages in this area since morning.'?",
        bn: "Present Perfect Tense-এ সঠিক অংশটি বেছে নিন: '___ three power outages in this area since morning.'",
      },
      options: [
        "There has been",
        "There have been",
        "There had",
        "It has been",
      ],
      correctIndex: 1,
      explanation: {
        en: "The true subject after the verb is plural ('three power outages'), so Present Perfect takes 'There have been'.",
        bn: "Verb-এর পরের আসল Subject ('three power outages') বহুবচন হওয়ায় 'There have been' বসবে।",
      },
    },
    {
      id: "l16-q4",
      prompt: {
        en: "Apply the Proximity Rule cleanly: '___ a notebook and three pens on the desk, and ___ three pens and a notebook in my bag.'",
        bn: "সঠিক জোড়া বেছে নিন: '___ a notebook and three pens on the desk, and ___ three pens and a notebook in my bag.'",
      },
      options: [
        "There are / there is",
        "There is / there are",
        "It is / there are",
        "There is / there is",
      ],
      correctIndex: 1,
      explanation: {
        en: "Under standard modern proximity agreement, match the first noun immediately after the verb ('a notebook' → 'There is'; 'three pens' → 'there are').",
        bn: "আধুনিক Proximity নিয়ম অনুযায়ী Verb-এর ঠিক পরের প্রথম Noun দেখে একবচন/বহুবচন ঠিক হয় ('a notebook' → 'is', 'three pens' → 'are')।",
      },
    },
    {
      id: "l16-q5",
      prompt: {
        en: "Spot the ONLY sentence that correctly uses Preparatory Object 'it':",
        bn: "Preparatory Object 'it'-এর সঠিক ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "She finds easy to memorize poems.",
        "She made clear that she would not attend.",
        "She considers it essential to back up her files daily.",
        "We think foolish to ignore the warning.",
      ],
      correctIndex: 2,
      explanation: {
        en: "'Consider / find / make / think' + Adjective + 'to-V1 / that-clause' MUST include preparatory object 'it' ('considers it essential to...').",
        bn: "'Consider'-এর পরে Adjective + to-V1 থাকায় মাঝে 'it' ('considers it essential to...') বসানো সম্পূর্ণ সঠিক।",
      },
    },
    {
      id: "l16-q6",
      prompt: {
        en: "Choose the right prepositions ('of' vs. 'for') with Preparatory 'It': 'It was thoughtful ___ you to bring an umbrella, because it is hard ___ anyone to walk in this downpour.'",
        bn: "সঠিক Preposition ('of' বনাম 'for') বেছে নিন: 'It was thoughtful ___ you to bring an umbrella, because it is hard ___ anyone to walk in this downpour.'",
      },
      options: [
        "for / of",
        "of / for",
        "of / of",
        "for / for",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Thoughtful' evaluates a person's character/kindness → 'of you'. 'Hard' describes difficulty of a task → 'for anyone'.",
        bn: "ব্যক্তির গুণ/আচরণ ('thoughtful') বোঝালে 'of', আর কাজের সহজ/কঠিনতা ('hard') বোঝালে 'for' বসে।",
      },
    },
    {
      id: "l16-q7",
      prompt: {
        en: "How should you express duration accurately using 'It takes'?",
        bn: "'স্টেশনে পৌঁছাতে আমার তিরিশ মিনিট লেগেছিল' — এর সঠিক ইংরেজি কোনটি?",
      },
      options: [
        "There took me thirty minutes to reach the station.",
        "It took me thirty minutes to reach the station.",
        "It took for me thirty minutes reaching the station.",
        "I took it thirty minutes to reach the station.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Follow the standard pattern: 'It + take(s)/took + (person) + time + to + V1'.",
        bn: "সঠিক গঠন হলো: 'It took + ব্যক্তি + সময় + to + V1' ('It took me thirty minutes to reach the station')।",
      },
    },
    {
      id: "l16-q8",
      prompt: {
        en: "Someone knocks on your door and asks 'Who is it?' — which reply is natural English?",
        bn: "দরজায় টোকা পড়লে বা ফোনে পরিচয় দিতে কোন উত্তরটি স্বাভাবিক ও সঠিক ইংরেজি?",
      },
      options: [
        "There is me, Aarav.",
        "He is Aarav.",
        "It's me, Aarav.",
        "This am Aarav.",
      ],
      correctIndex: 2,
      explanation: {
        en: "English uses Dummy 'It' to identify people on the phone, at the door, or in photos ('It's me, Aarav').",
        bn: "দরজায়, ফোনে বা ছবিতে কাউকে শনাক্ত করতে সবসময় Dummy 'It' ('It's me, Aarav') ব্যবহৃত হয়।",
      },
    },
    {
      id: "l16-q9",
      prompt: {
        en: "Choose the sentence that pairs 'There' and 'It' correctly with 'point / use / worth':",
        bn: "'Point', 'use' এবং 'worth'-এর সাথে 'There' ও 'It'-এর সঠিক ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "It is no point in waiting, and there is no use complaining.",
        "There is no point in waiting, and it is no use complaining.",
        "There is worth reading this guide twice.",
        "It is no need to worry about the exam.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Standard idioms: 'There is no point in + V-ing' and 'There is no need to + V1', contrasted with 'It is no use + V-ing' and 'It is worth + V-ing'.",
        bn: "সঠিক বাগধারা: 'There is no point in waiting' এবং 'It is no use complaining' (আর 'It is worth reading')।",
      },
    },
    {
      id: "l16-q10",
      prompt: {
        en: "Which question tag correctly completes: 'There used to be a pond behind the school, ___?'",
        bn: "সঠিক Question Tag বেছে নিন: 'There used to be a pond behind the school, ___?'",
      },
      options: [
        "didn't it?",
        "wasn't there?",
        "didn't there?",
        "isn't there?",
      ],
      correctIndex: 2,
      explanation: {
        en: "Tags for 'There' sentences ALWAYS repeat 'there' (never 'it'), and 'used to' takes the past auxiliary 'didn't' → 'didn't there?'.",
        bn: "'There' দিয়ে শুরু বাক্যের Question Tag-এ সবসময় 'there' ফিরে আসে (কখনো 'it' নয়), আর 'used to'-এর জন্য 'didn't there?' বসে।",
      },
    },
  ],
};
