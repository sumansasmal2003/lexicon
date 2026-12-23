import { LessonContent } from "../types";

export const lesson56: LessonContent = {
  number: "56",
  slug: "cleft-sentences",
  stage: "stage-7",
  cefr: "C1–C2",
  readTime: "24 min read",
  title: {
    en: "Cleft & Pseudo-Cleft Sentences",
    bn: "Cleft ও Pseudo-Cleft বাক্য (একটি নির্দিষ্ট অংশে আলোকপাত ও জোর প্রদান)",
  },
  subtitle: {
    en: "Master how C1–C2 writers split a single clause into two to spotlight ONE exact element—covering It-Clefts, Wh-Clefts (Pseudo-Clefts), Action Clefts ('What I did was...'), Reversed Wh-Clefts, All-Clefts, Specific-Head Clefts, and formal agreement laws.",
    bn: "একটি সাধারণ বাক্যকে দুই ভাগে ভেঙে ঠিক একটি নির্দিষ্ট অংশের ওপর জোরালো আলো ফেলার C1–C2 কৌশল শিখুন—It-Cleft, Wh-Cleft (Pseudo-Cleft), Action Cleft ('What I did was...'), Reversed Wh-Cleft, All-Cleft, Specific-Head Cleft এবং নির্ভুল Agreement নিয়মসহ।",
  },
  sections: [
    {
      id: "what-is-a-cleft-sentence",
      heading: {
        en: "1. What Is a Cleft Sentence? The 4 Cleft Families at a Glance",
        bn: "১. Cleft Sentence কী? এক নজরে ৪ প্রকার Cleft বাক্য",
      },
      body: {
        en: "'Cleft' means split in two. Because readers cannot hear spoken voice stress on paper, CLEFT SENTENCES split one simple sentence into two clauses to shine a laser spotlight on ONE specific person, object, action, place, time, or reason.",
        bn: "লিখিত ইংরেজিতে কণ্ঠস্বরের জোর বোঝাতে একটি সাধারণ বাক্যকে দুটি ক্লজে ভাগ করে ঠিক একটি নির্দিষ্ট অংশের ওপর ফোকাস করাই Cleft Sentence-এর কাজ।",
      },
      formula: "Plain: Riya fixed the bug yesterday.   →   It-Cleft: It was RIYA who fixed the bug.   |   Wh-Cleft: What Riya fixed was THE BUG.",
      table: {
        caption: {
          en: "Overview of the 4 Cleft Families",
          bn: "৪ প্রকার Cleft বাক্যের পরিচিতি",
        },
        headers: [
          { en: "Family", bn: "ধরন" },
          { en: "Core Formula", bn: "মূল সূত্র" },
          { en: "Worked Example", bn: "উদাহরণ" },
        ],
        rows: [
          ["1. It-Cleft", "It + is/was + [FOCUS] + that/who + [Rest]", "It was dense fog that delayed the Howrah express."],
          ["2. Wh-Cleft (Pseudo-Cleft)", "What + S + V + is/was + [FOCUS]", "What learners need most is steady daily practice."],
          ["3. Reversed Wh-Cleft", "[FOCUS] + is/was + what + S + V", "Steady daily practice is what learners need most."],
          ["4. All-Cleft & Specific-Head Cleft", "All (that) S + V + is...  |  The person who / The reason why... + is...", "All I ask is five minutes of quiet. · The reason why we tested early is that stability matters."],
        ],
      },
    },
    {
      id: "it-clefts-mastery",
      heading: {
        en: "2. It-Clefts in Depth: Spotlighting Any Part & Correcting Misconceptions",
        bn: "২. It-Cleft-এর বিস্তারিত: যেকোনো অংশে জোর এবং ভুল ধারণা সংশোধন",
      },
      body: {
        en: "Watch ONE sentence ('Kabir gifted Riya a Tagore book in Kolkata last Sunday') shift spotlight five ways. Remember three iron laws: (1) Always start with SINGULAR 'It is / It was' even for plural focus ('It was the two interns who...', NEVER '*It were...'). (2) Match 'is/was' to the event tense. (3) Use 'THAT' (NOT 'where/when') right after focused prepositional phrases ('It was in Kolkata THAT...', NOT '*where...')!",
        bn: "তিনটি কঠোর নিয়ম: (১) ফোকাস বহুবচন হলেও শুরুতে সবসময় একবচন 'It is / It was' বসে (*It were ভুল)। (২) সময়ের সাথে 'is/was' মেলাতে হয়। (৩) 'in Kolkata' বা 'last Sunday'-এর মতো Prepositional Phrase ফোকাস করলে 'where/when' নয়, 'THAT' বসে!",
      },
      table: {
        caption: {
          en: "Spotlighting 6 Elements With It-Clefts",
          bn: "৬টি ভিন্ন অংশে It-Cleft প্রয়োগ",
        },
        headers: [
          { en: "Focused Element", bn: "ফোকাসকৃত অংশ" },
          { en: "It-Cleft Sentence", bn: "It-Cleft বাক্য" },
        ],
        rows: [
          ["1. Subject (Person)", "It was KABIR who (or: that) gifted Riya a Tagore book in Kolkata last Sunday."],
          ["2. Direct Object (Thing)", "It was A TAGORE BOOK that Kabir gifted Riya in Kolkata last Sunday."],
          ["3. Place Adverbial", "It was IN KOLKATA that Kabir gifted Riya a Tagore book last Sunday. (Use 'THAT'!)"],
          ["4. Time / 'Not until'", "It was LAST SUNDAY that Kabir gifted it. · It was NOT UNTIL MIDNIGHT that the server stabilized."],
          ["5. Reason ('Because')", "It was BECAUSE OF HEAVY FOG that the ferry stopped. (NEVER *why!)"],
          ["6. Negative Contrastive", "It wasn't the backend that slowed down; it was an unindexed database query!"],
        ],
      },
      comparisons: [
        {
          incorrect: "It were the three volunteers who planted the saplings, and it was in Debra where we met.",
          correct: "It was the three volunteers who planted the saplings, and it was in Debra that we met.",
          explanation: {
            en: "Use singular 'It was' before plural 'volunteers', and 'that' (not 'where') after prepositional phrase 'in Debra'.",
            bn: "বহুবচনের আগেও একবচন 'It was' এবং 'in Debra'-র পরে 'where' নয় 'that' বসবে।",
          },
        },
      ],
    },
    {
      id: "wh-clefts-pseudo-clefts-and-action-focus",
      heading: {
        en: "3. Wh-Clefts (Pseudo-Clefts) & Focusing ACTIONS ('What S Did Was...')",
        bn: "৩. Wh-Cleft (Pseudo-Cleft) এবং ক্রিয়ার ওপর ফোকাস ('What S Did Was...')",
      },
      body: {
        en: "It-Clefts CANNOT spotlight a verb directly (*It was fix the bug that Suman did), whereas Wh-Clefts spotlight BOTH nouns AND full actions cleanly using dummy 'do / did / done' inside the 'What'-clause!",
        bn: "It-Cleft দিয়ে সরাসরি ক্রিয়ার ওপর ফোকাস করা যায় না, কিন্তু Wh-Cleft ('What S did was...') দিয়ে Noun এবং ক্রিয়া উভয়ের ওপরই স্পষ্টভাবে ফোকাস করা যায়।",
      },
      formula: "Noun Focus: What + S + V + is/was + Noun   |   Action Focus: What + S + do/did + is/was + (to) + V1   |   Whole Event: What happened was (that) + Clause",
      table: {
        caption: {
          en: "All 5 Shapes of Wh-Clefts & Reversed Wh-Clefts",
          bn: "Wh-Cleft এবং Reversed Wh-Cleft-এর ৫টি রূপ",
        },
        headers: [
          { en: "Type", bn: "ধরন" },
          { en: "Formula", bn: "সূত্র" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          ["1. Noun / Fact Focus", "What + S + V + is/was + Noun / that-Clause", "What impressed reviewers was her clean architecture. · What matters is that tests pass."],
          ["2. Simple Action Focus", "What + S + do/does/did + is/was + (to) + V1", "What Suman did was (to) add exponential backoff. · What you should do is (to) revise tonight."],
          ["3. Continuous / Perfect Action", "What S is doing is + V-ing  |  What S has done is + (to) V1", "What we are doing is rebuilding the live stream. · What she has done is simplify onboarding."],
          ["4. Whole-Event Focus", "What happened was (that) + Clause", "What happened was that the power blinked right before upload finished."],
          ["5. Reversed Wh-Cleft", "[Focus / This / That] + is/was + what + S + V", "Consistency is what separates B2 from C2. · That is exactly what I meant!"],
        ],
      },
    },
    {
      id: "all-clefts-and-specific-head-clefts",
      heading: {
        en: "4. All-Clefts & Specific-Head Clefts ('The Person Who', 'The Reason Why', 'The Place Where')",
        bn: "৪. All-Cleft এবং Specific-Head Cleft ('All I Want', 'The Person Who', 'The Reason Why')",
      },
      body: {
        en: "Because opening a Wh-cleft directly with bare 'Who' or 'Why' (*Who fixed it was Kabir) sounds awkward, English uses ALL-CLEFTS (meaning 'the only thing') and SPECIFIC-HEAD CLEFTS instead.",
        bn: "সরাসরি 'Who' বা 'Why' দিয়ে Wh-Cleft না করে 'All (that)...', 'The person who...', 'The place where...', 'The reason why...' ব্যবহার করা হয়।",
      },
      table: {
        caption: {
          en: "All-Cleft & Specific-Head Cleft Templates",
          bn: "All-Cleft ও Specific-Head Cleft কাঠামো",
        },
        headers: [
          { en: "Template", bn: "কাঠামো" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          ["All (that) + S + V + is/was ...", "All I want is reliable Wi-Fi. · All she did was (to) clear the cache. (NEVER *All what!)"],
          ["The person / one who ... is/was ...", "The person who spotted the memory leak was Ananya."],
          ["The thing (that) / place where / day when ...", "The place where Tagore founded Visva-Bharati is Shantiniketan."],
          ["The reason (why) ... is/was THAT ...", "The reason why the build failed was THAT an env key was missing. (NEVER *was because!)"],
        ],
      },
    },
    {
      id: "agreement-pronouns-and-top-traps",
      heading: {
        en: "5. Formal Agreement Rules & Top 8 Cleft Exam Traps Audit",
        bn: "৫. আনুষ্ঠানিক Agreement নিয়ম এবং Cleft বাক্যের ৮টি প্রধান পরীক্ষার ফাঁদ",
      },
      body: {
        en: "Two fine C1–C2 details: (1) In formal exam grammar, 'It is I who AM responsible / It is you who ARE right' matches subject pronoun + verb (everyday speech uses 'It's me who's...'). (2) When a Wh-cleft complement is PLURAL, plural 'are/were' is preferred ('What we need ARE clearer examples').",
        bn: "আনুষ্ঠানিক গ্রামারে 'It is I who am / It is you who are' এবং বহুবচন Complement-এ 'What we need are clearer examples' ব্যবহৃত হয়। নিচের ৮টি ফাঁদ ঝালিয়ে নিন:",
      },
      table: {
        caption: {
          en: "8 High-Risk Cleft & Pseudo-Cleft Mistakes Repaired",
          bn: "Cleft বাক্যের ৮টি বড় ভুল ও সঠিক রূপ",
        },
        headers: [
          { en: "Trap", bn: "ফাঁদ" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          ["1. Plural '*It were / It are'", "*It were my parents who guided me.", "It WAS my parents who guided me."],
          ["2. '*Where/When' After Prep. Focus", "*It was in 1964 when the club started.", "It was in 1964 THAT the club started."],
          ["3. '*The reason why ... is because'", "*The reason why he left is because he fell ill.", "The reason why he left is THAT he fell ill."],
          ["4. Missing 'do/did' in Action Cleft", "*What she wrote was fix the error.", "What she DID was (to) fix the error."],
          ["5. Bare 'Who' Opening Wh-Cleft", "*Who built MathVault was Suman.", "The person who built MathVault was Suman."],
          ["6. Focusing a Verb in an It-Cleft", "*It was resign that Kabir did.", "What Kabir did was (to) resign."],
          ["7. '*All what' in All-Cleft", "*All what he asked was quiet.", "All (that) he asked was quiet."],
          ["8. Dropping 'that' in Subject It-Cleft", "*It was dense fog delayed the train.", "It was dense fog THAT delayed the train."],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l56-q1",
      prompt: {
        en: "Apply Singular-'It' & Prepositional-Focus laws: '___ the heavy monsoon showers ___ damaged the culvert, and ___ on Sunday evening ___ repairs began.'",
        bn: "It-Cleft-এর নিয়ম মেনে সঠিক ক্রম বেছে নিন:",
      },
      options: [
        "It were / that / it was / when",
        "It was / that / it was / that",
        "It was / what / it is / when",
        "It were / which / it was / that",
      ],
      correctIndex: 1,
      explanation: {
        en: "Always use singular 'It was' (even before plural 'showers') and 'that' (not 'when') after prepositional phrase 'on Sunday evening'.",
        bn: "বহুবচন Noun-এর আগেও 'It was' এবং 'on Sunday evening'-এর পরে 'that' বসে।",
      },
    },
    {
      id: "l56-q2",
      prompt: {
        en: "Spotlight the ACTION in 'Riya redesigned the mobile menu' using a clean Wh-Cleft:",
        bn: "কাজটির (Action) ওপর ফোকাস করে সঠিক Wh-Cleft কোনটি?",
      },
      options: [
        "It was redesign the mobile menu that Riya did.",
        "What Riya did was (to) redesign the mobile menu.",
        "What Riya was doing redesign the mobile menu.",
        "Who redesigned the mobile menu was Riya.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Action Wh-Cleft formula: 'What + Subject + did + was + (to) + V1'.",
        bn: "সঠিক সূত্র: 'What Riya did was (to) redesign the mobile menu.'",
      },
    },
    {
      id: "l56-q3",
      prompt: {
        en: "Choose the ONLY grammatically spotless Specific-Head Cleft expressing a REASON:",
        bn: "কারণের ওপর ফোকাসকারী একমাত্র নির্ভুল Specific-Head Cleft কোনটি?",
      },
      options: [
        "The reason why the live stream dropped is because the token expired.",
        "It was because the token expired why the live stream dropped.",
        "The reason why the live stream dropped was that the token had expired.",
        "Why the live stream dropped was because the token expired.",
      ],
      correctIndex: 2,
      explanation: {
        en: "Pair 'The reason (why) ... was' strictly with 'THAT' (never 'because')!",
        bn: "'The reason why ... was'-এর পরে সবসময় 'that' বসে ('because' নয়)।",
      },
    },
    {
      id: "l56-q4",
      prompt: {
        en: "Rewrite as a crisp Negative Contrastive It-Cleft: 'We didn't miss the train because of traffic; we missed it because of a flat tire.'",
        bn: "সঠিক Contrastive It-Cleft কোনটি?",
      },
      options: [
        "It wasn't traffic what made us miss the train; it was a flat tire.",
        "It wasn't because of traffic that we missed the train; it was because of a flat tire.",
        "It didn't traffic that we missed the train; it was a flat tire.",
        "It wasn't because of traffic why we missed the train; it was because of a flat tire.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Negative contrastive It-Cleft pairs 'It wasn't [X] that ...; it was [Y]' without 'what' or 'why'.",
        bn: "'It wasn't because of traffic that ...; it was because of a flat tire' সম্পূর্ণ নির্ভুল।",
      },
    },
    {
      id: "l56-q5",
      prompt: {
        en: "Choose the ONLY grammatically accurate ALL-CLEFT:",
        bn: "সঠিক All-Cleft ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "All what Kabir did was restart the router.",
        "All Kabir did was (to) restart the router.",
        "All that Kabir did were restarting the router.",
        "All Kabir did is restart the router yesterday.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Follow 'All (that) + S + did + was + (to) + V1'—never '*All what'!",
        bn: "সঠিক গঠন: 'All (that) Kabir did was (to) restart the router' ('*All what' ভুল)।",
      },
    },
    {
      id: "l56-q6",
      prompt: {
        en: "Identify the REVERSED Wh-Cleft among the four options:",
        bn: "নিচের চারটির মধ্যে কোনটি একটি Reversed Wh-Cleft?",
      },
      options: [
        "What inspires me most is Bibhutibhushan's portrayal of rural Bengal.",
        "Bibhutibhushan's portrayal of rural Bengal is what inspires me most.",
        "It is Bibhutibhushan's portrayal of rural Bengal that inspires me most.",
        "The thing that inspires me most is Bibhutibhushan's portrayal of rural Bengal.",
      ],
      correctIndex: 1,
      explanation: {
        en: "A Reversed Wh-Cleft puts the FOCUSED element FIRST and the 'what'-clause AFTER 'be'.",
        bn: "Reversed Wh-Cleft-এ ফোকাসকৃত অংশ শুরুতে এবং 'what'-ক্লজটি 'is'-এর পরে বসে।",
      },
    },
    {
      id: "l56-q7",
      prompt: {
        en: "Apply FORMAL Pronoun Case & Agreement in an It-Cleft: 'It is ___ who ___ responsible for reviewing the PR, and it is ___ who ___ approving the release.'",
        bn: "আনুষ্ঠানিক It-Cleft-এ Pronoun ও Verb Agreement-এর সঠিক ক্রম বেছে নিন:",
      },
      options: [
        "me / am / you / is",
        "I / am / you / are",
        "I / is / you / is",
        "me / is / you / are",
      ],
      correctIndex: 1,
      explanation: {
        en: "Formal exam grammar pairs Subject Pronouns ('I', 'you') with matching verbs ('who am', 'who are').",
        bn: "আনুষ্ঠানিক গ্রামারে Subject Pronoun ('I', 'you') এবং তার সাথে মিলিয়ে 'am / are' বসে।",
      },
    },
    {
      id: "l56-q8",
      prompt: {
        en: "Convert into a 'Not until' It-Cleft (NO inversion!): 'We didn't discover the typo until we printed the proof.'",
        bn: "'Not until'-যুক্ত সঠিক It-Cleft রূপান্তর কোনটি?",
      },
      options: [
        "It was not until we printed the proof that we discovered the typo.",
        "It was not until we printed the proof did we discover the typo.",
        "It was not until we printed the proof when we discovered the typo.",
        "It wasn't until printing the proof what we discovered the typo.",
      ],
      correctIndex: 0,
      explanation: {
        en: "An It-Cleft uses 'It was not until ... THAT + normal S + V' (NO inversion—unlike Lesson 55's fronted 'Not until... did we')!",
        bn: "It-Cleft-এ Inversion হয় না, বরং 'that'-সহ স্বাভাবিক ক্রম ('that we discovered') বসে।",
      },
    },
    {
      id: "l56-q9",
      prompt: {
        en: "Complete the Whole-Event Wh-Cleft: 'Why did the demo pause? — ___ the projector cable came loose right before Slide 4.'",
        bn: "সম্পূর্ণ ঘটনার ওপর ফোকাসকারী Wh-Cleft-এর সঠিক সূচনা কোনটি?",
      },
      options: [
        "What did happen was",
        "What happened was that",
        "It happened was that",
        "What happening was",
      ],
      correctIndex: 1,
      explanation: {
        en: "Whole-event pseudo-cleft: 'What happened was (that) + Full Clause'.",
        bn: "পুরো ঘটনাকে ফোকাস করতে 'What happened was that' বসে।",
      },
    },
    {
      id: "l56-q10",
      prompt: {
        en: "Replace the awkward '*Who...' opening naturally: '*Who suggested adding Bengali glosses was Meera.'",
        bn: "অস্বাভাবিক '*Who...' সূচনাটির সবচেয়ে স্বাভাবিক C1 বিকল্প কোনটি?",
      },
      options: [
        "What suggested adding Bengali glosses was Meera.",
        "The person who suggested adding Bengali glosses was Meera.",
        "Which suggested adding Bengali glosses was Meera.",
        "All who suggested adding Bengali glosses were Meera.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Use 'The person who ... was Meera' (or 'It was Meera who ...') instead of opening a Wh-cleft with bare 'Who'.",
        bn: "'The person who suggested... was Meera' সবচেয়ে স্বাভাবিক ও শুদ্ধ।",
      },
    },
    {
      id: "l56-q11",
      prompt: {
        en: "Focus an ONGOING action with a Continuous Wh-Cleft: 'Right now, we are migrating the registry to TypeScript.'",
        bn: "চলমান কাজের ওপর ফোকাসকারী সঠিক Continuous Wh-Cleft কোনটি?",
      },
      options: [
        "What we are doing right now is migrating the registry to TypeScript.",
        "What we do right now is migrated the registry to TypeScript.",
        "It is migrating the registry that we are doing right now.",
        "What we are doing right now are migrate the registry to TypeScript.",
      ],
      correctIndex: 0,
      explanation: {
        en: "Match Continuous 'What we are doing' with V-ing ('is migrating ...').",
        bn: "চলমান কাজের Wh-Cleft-এ 'What we are doing ... is + V-ing' বসে।",
      },
    },
    {
      id: "l56-q12",
      prompt: {
        en: "Spot the ONLY sentence completely free of Cleft & Pseudo-Cleft errors:",
        bn: "নিচের কোন বাক্যটিতে Cleft বা Pseudo-Cleft-এর কোনো ভুল নেই?",
      },
      options: [
        "It were the crisp examples that helped me, and what we need is fewer distractions.",
        "It was in Shantiniketan that Tagore composed many songs, and what readers cherish most are his timeless melodies.",
        "It is last Tuesday that Kabir submitted the draft, and all what he asked was a quick review.",
        "The reason why we waited was because the bus broke down.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'It was in Shantiniketan that...' and 'what readers cherish most are his timeless melodies' are both 100% spotless.",
        bn: "উভয় অংশই ('It was in Shantiniketan that...' ও বহুবচন 'are his timeless melodies') সম্পূর্ণ নির্ভুল।",
      },
    },
  ],
};
