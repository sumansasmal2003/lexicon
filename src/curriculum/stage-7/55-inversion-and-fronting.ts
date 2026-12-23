import { LessonContent } from "../types";

export const lesson55: LessonContent = {
  number: "55",
  slug: "inversion-and-fronting",
  stage: "stage-7",
  cefr: "C1–C2",
  readTime: "28 min read",
  title: {
    en: "Inversion & Fronting for Emphasis",
    bn: "জোর প্রদানের জন্য Inversion ও Fronting (C1–C2 বাক্যশৈলী)",
  },
  subtitle: {
    en: "Master inverted and fronted syntax for C1–C2 emphasis—negative/restrictive adverbials, delayed inversion with 'Not until' & 'Only when/by', 'So/Such' result inversion, concessive 'as/though' fronting, full-verb place inversion with the pronoun exception, and fronting without inversion.",
    bn: "বাক্যে নাটকীয় জোর ও C1–C2 আভিজাত্য আনতে Inversion ও Fronting-এর সম্পূর্ণ কৌশল শিখুন—নেতিবাচক Adverbial, 'Not until' ও 'Only when/by'-এর বিলম্বিত Inversion, 'So/Such', 'as/though' Fronting এবং Pronoun ব্যতিক্রমসহ স্থানবাচক Inversion।",
  },
  sections: [
    {
      id: "two-inversion-engines",
      heading: {
        en: "1. The 2 Inversion Engines: Subject–Auxiliary vs. Full-Verb Inversion",
        bn: "১. Inversion-এর ২টি নিয়ম: Auxiliary Inversion বনাম পূর্ণ-Verb Inversion",
      },
      body: {
        en: "INVERSION places the Auxiliary or Verb BEFORE the Subject ('Never have I seen such a sunrise!') for dramatic emphasis or formal elegance. English runs TWO completely separate inversion engines—never mix them!",
        bn: "জোরালো প্রভাব বা আনুষ্ঠানিক গাম্ভীর্য আনতে Auxiliary বা Verb-কে Subject-এর আগে নিয়ে আসাকে Inversion বলে। এর ২টি আলাদা নিয়ম আছে:",
      },
      formula: "Engine 1 (Negative / Restrictive / So-Such / Conditional): [Trigger] + AUXILIARY + S + Main Verb   ||   Engine 2 (Place / Participle): [Place/Participle] + FULL VERB + NOUN Subject (NO do/did!)",
      table: {
        caption: {
          en: "Comparing the 2 Inversion Engines",
          bn: "২ প্রকার Inversion পদ্ধতির তুলনা",
        },
        headers: [
          { en: "Engine", bn: "পদ্ধতি" },
          { en: "Triggers & Mechanism", bn: "ব্যবহার ও নিয়ম" },
          { en: "Example", bn: "উদাহরণ" },
        ],
        rows: [
          ["Engine 1: Subject–Auxiliary", "Negative/restrictive adverbials, 'So/Such', 'Not only', 'Little', Conditionals — adds 'do/does/did' for Simple tenses", "Rarely DOES a beginner master this so fast. · Never HAVE we seen such calm teamwork."],
          ["Engine 2: Full-Verb (NO 'do/did'!)", "Fronted Place/Direction, Participles, or Adjectives + intransitive verb ('be, stand, sit, lie, come, go') + NOUN Subject", "Beside the canal STOOD an indigo factory. (NEVER *did stand!) · Attached IS the invoice."],
        ],
      },
    },
    {
      id: "negative-and-restrictive-adverbials",
      heading: {
        en: "2. Negative & Restrictive Adverbial Inversion (Engine 1 Master Bank)",
        bn: "২. নেতিবাচক ও সীমাবদ্ধকারী Adverbial Inversion (সম্পূর্ণ তালিকা)",
      },
      body: {
        en: "Whenever a negative, semi-negative, or restrictive adverbial opens a sentence, Engine 1 fires automatically (while the sentence still ends with a full stop, not '?').",
        bn: "যেকোনো না-বাচক বা সীমাবদ্ধকারী Adverbial বাক্যের একদম শুরুতে বসলেই প্রথম Auxiliary-টি Subject-এর আগে চলে আসে (শেষে দাঁড়ি থাকে, '?' নয়)।",
      },
      table: {
        caption: {
          en: "Fronted Negative & Restrictive Inversion Triggers",
          bn: "বাক্যের শুরুতে Inversion ঘটানো সকল নেতিবাচক Adverbial",
        },
        headers: [
          { en: "Fronted Trigger", bn: "প্রারম্ভিক শব্দ/বাক্যাংশ" },
          { en: "Inverted C1–C2 Example", bn: "সঠিক Inversion উদাহরণ" },
        ],
        rows: [
          ["Never / Never before / Not once", "Never before have I read such lucid prose. · Not once did Kabir lose his temper."],
          ["Seldom / Rarely / Hardly ever", "Seldom does this express arrive early. · Rarely have engineers fixed a P0 outage so cleanly."],
          ["Little (= not at all!)", "Little did Riya realize that her open-source CLI would reach ten thousand downloads!"],
          ["Nowhere / In no way / At no time", "Nowhere else can you find such quiet lanes. · At no time was user data exposed."],
          ["Under no circumstances / On no account", "Under no circumstances should you commit API keys to GitHub."],
          ["No sooner ... than  |  Hardly / Scarcely ... when", "No sooner had we stepped off the train than the monsoon shower began."],
          ["Not only ... but (also)", "Not only did she design the UI, but she also wrote all twelve drills! (Invert ONLY the 1st clause!)"],
          ["Neither / Nor (2nd negative clause)", "He didn't skip a single revision, nor did he rush through the drills."],
        ],
      },
    },
    {
      id: "delayed-inversion-not-until-and-only",
      heading: {
        en: "3. The #1 C2 Trap: DELAYED Inversion With 'Not Until' & 'Only After / When / By / If'",
        bn: "৩. C2-এর সবচেয়ে সূক্ষ্ম ফাঁদ: 'Not Until' এবং 'Only After / When / By / If'-এর বিলম্বিত Inversion!",
      },
      body: {
        en: "When a sentence begins with 'Not until...', 'Only when...', 'Only after...', 'Only if...', or 'Only by...', NEVER invert the first clause! Finish the first clause in NORMAL order, and invert the MAIN CLAUSE immediately after it!",
        bn: "বাক্যটি 'Not until', 'Only when', 'Only after', 'Only if' বা 'Only by' দিয়ে শুরু হলে প্রথম অংশ সাধারণ ক্রমে শেষ করে তার পরের মূল ক্লজে (Main Clause) Inversion ঘটাতে হয়!",
      },
      formula: "[Not until / Only when / Only after + NORMAL S + V]  +  [AUXILIARY + Subject + Main Verb (INVERTED MAIN CLAUSE!)]",
      table: {
        caption: {
          en: "Delayed Main-Clause Inversion (Wrong vs. Right)",
          bn: "বিলম্বিত Inversion-এর নির্ভুল উদাহরণ",
        },
        headers: [
          { en: "Trigger", bn: "সংযোজক" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right (Delayed Inversion!)", bn: "সঠিক (মূল ক্লজে Inversion!)" },
        ],
        rows: [
          ["Not until + Clause / Time", "*Not until did the fog lift, the ferry sailed.", "Not until the fog lifted DID the ferry sail. · Not until midnight DID the backup finish."],
          ["Only when + Clause", "*Only when did I check logs, I found it.", "Only when I checked the logs DID I find the race condition."],
          ["Only after + Clause / Noun", "*Only after had he finished, he relaxed.", "Only after he had finished Stage 5 DID he feel confident."],
          ["Only by + V-ing", "*Only by practicing daily you can improve.", "Only by practicing daily CAN you master syntax."],
          ["Only if + Clause", "*Only if do tests pass, we will merge.", "Only if all tests pass WILL we merge the PR."],
          ["Only then / Only now / Only here", "*Only then she understood the rule.", "Only then DID she understand the rule. (Compare Subject 'Only Riya knows' → NO inversion!)"],
        ],
      },
    },
    {
      id: "so-such-comparison-and-concessive-fronting",
      heading: {
        en: "4. 'So / Such' Inversion, Formal 'As / Than' & Concessive Fronting ('As / Though')",
        bn: "৪. 'So / Such' Inversion, আনুষ্ঠানিক 'As / Than' এবং Concessive Fronting ('As / Though')",
      },
      body: {
        en: "Fronting 'So/Such' intensifies cause-and-result sentences, while fronting an Adjective, Adverb, Bare Noun, or Base Verb before 'as / though' creates crisp literary concessions (= 'Although').",
        bn: "একাডেমিক ও সাহিত্যিক লেখায় নাটকীয় মাত্রা ও বৈপরীত্য আনতে নিচের ৫টি উচ্চতর প্যাটার্ন ব্যবহৃত হয়:",
      },
      table: {
        caption: {
          en: "Degree, Comparative & Concessive Fronting Blueprints",
          bn: "মাত্রা, তুলনা ও বৈপরীত্যমূলক Inversion ও Fronting",
        },
        headers: [
          { en: "Pattern", bn: "গঠন" },
          { en: "Formula", bn: "সূত্র" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          ["1. 'So + Adj/Adv' Result", "So + Adj/Adv + Aux/Be + S ... that", "So fierce WAS the gale that palms bent double. · So lucidly DID she explain it that all passed."],
          ["2. 'Such' Result", "Such + be + Noun Phrase + that", "Such WAS his perseverance that he cleared the exam on his first attempt."],
          ["3. 'So / Neither' & Formal 'As / Than'", "So/Neither + Aux + S  |  as/than + Aux + NOUN S", "Riya loves Tagore, and so DOES Kabir. · Bengal celebrates poetry, as DO few regions."],
          ["4. Concessive Adj/Adv/Bare Noun", "Adj/Adv/Bare Sing. Noun (NO 'a/an'!) + as/though + S + V", "Exhausted though she was, Ananya reviewed every PR. · Beginner though he was (NOT *A beginner!), he caught the leak!"],
          ["5. Concessive Verb Fronting", "Base V1 + as + S + may / might / would", "Try as he might, Kabir could not reproduce the bug locally."],
        ],
      },
    },
    {
      id: "full-verb-place-inversion-and-non-inverted-fronting",
      heading: {
        en: "5. Full-Verb Place/Participle Inversion (+ Pronoun Guardrail) & Non-Inverted Fronting",
        bn: "৫. পূর্ণ-Verb স্থান/Participle Inversion (Pronoun ব্যতিক্রমসহ) ও Inversion-বিহীন Fronting",
      },
      body: {
        en: "Engine 2 moves the ENTIRE verb before a NOUN Subject after fronted place/direction phrases, participles, or adjectives—with ZERO 'do/did'. Remember two guardrails: (1) NEVER invert a PERSONAL PRONOUN subject ('Here it comes!', NOT '*Here comes it!'). (2) Fronted Objects and Echo Predicates ('...and finish them she did!') create punchy contrast WITHOUT inversion!",
        bn: "স্থান, দিক বা Participle শুরুতে আনলে 'do/did' ছাড়াই পূর্ণ Verb Noun Subject-এর আগে আসে—কিন্তু Subject Personal Pronoun ('he, she, it, they') হলে কখনো Inversion হয় না!",
      },
      table: {
        caption: {
          en: "Full-Verb Inversion vs. Pronoun Exception vs. Non-Inverted Fronting",
          bn: "Full-Verb Inversion, Pronoun ব্যতিক্রম ও সাধারণ Fronting",
        },
        headers: [
          { en: "Pattern", bn: "ধরন" },
          { en: "Noun Subject / Structure", bn: "সঠিক উদাহরণ" },
          { en: "Pronoun / Rule Watchout", bn: "সতর্কতা" },
        ],
        rows: [
          ["Place Phrase / Here / Away", "At the lane's end stood a sunlit bookshop. · Here comes the 6:15 local!", "Pronoun = NO inversion: 'Here it comes!' · 'Away they flew!'"],
          ["Fronted Participle / Adj", "Standing beside the podium was Prof. Sen. · Attached are the charts. · Equally vital is daily practice.", "Verb agrees with the delayed Noun Subject ('charts → are', 'practice → is')!"],
          ["Contrastive Object Fronting", "The backend refactor I finished yesterday; the CSS I'll polish tonight.", "NO inversion — keeps normal S + V order!"],
          ["Predicate Echo Fronting", "She vowed to ship all drills before dusk—and ship them she did!", "Base Verb Phrase + normal 'S + Aux' ('she did', NOT '*did she')!"],
        ],
      },
    },
    {
      id: "top-eight-inversion-traps",
      heading: {
        en: "6. Top 8 Inversion & Fronting Exam Traps Audit",
        bn: "৬. Inversion ও Fronting-এর ৮টি প্রধান পরীক্ষার ফাঁদ",
      },
      body: {
        en: "Audit these eight classic C1–C2 traps right before attempting the practice drill.",
        bn: "অনুশীলনীর আগে নিচের ৮টি ক্লাসিক ভুল ও তাদের সমাধান ঝালিয়ে নিন:",
      },
      table: {
        caption: {
          en: "8 High-Risk Inversion & Fronting Mistakes Repaired",
          bn: "Inversion ও Fronting-এর ৮টি বড় ভুল ও সঠিক রূপ",
        },
        headers: [
          { en: "Trap", bn: "ফাঁদ" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          ["1. Early Inversion After 'Not until / Only when'", "*Not until did the rain stop, we left.", "Not until the rain stopped DID we leave."],
          ["2. Missing Inversion After 'Only by / Not until'", "*Only by testing early we can stop bugs.", "Only by testing early CAN we stop bugs."],
          ["3. Inverting 'Only + Subject'", "*Only did Riya finish the proof.", "Only Riya finished the proof."],
          ["4. Adding 'did' in Place Inversion", "*On the bench did sit an old poet.", "On the bench sat an old poet."],
          ["5. Inverting a Personal Pronoun", "*Away ran they! / *Here comes she!", "Away they ran! / Here she comes!"],
          ["6. Keeping 'a/an' in Concessive Noun Fronting", "*A student though he was, he led.", "Student though he was, he led."],
          ["7. Double Inversion in 'Not only...but also'", "*Not only did he write it, but also did he test it.", "Not only did he write it, but he also tested it."],
          ["8. Inverting Ordinary Fronted Time + Transitive V", "*Yesterday bought Kabir a fountain pen.", "Yesterday, Kabir bought a fountain pen."],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l55-q1",
      prompt: {
        en: "Beat the #1 Delayed Inversion Trap! Complete: 'Not until the backup script ___ completely ___ the team shut down the legacy server.'",
        bn: "'Not until'-এর বিলম্বিত Inversion নিয়ম মেনে সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "did finish / did",
        "finished / did",
        "had finished / Ø",
        "did finish / Ø",
      ],
      correctIndex: 1,
      explanation: {
        en: "Keep the 'Not until' clause in normal order ('finished'), and invert the MAIN clause ('did the team shut down').",
        bn: "'Not until' ক্লজ স্বাভাবিক ক্রমে ('finished') থাকবে, আর পরের মূল ক্লজে 'did' দিয়ে Inversion হবে।",
      },
    },
    {
      id: "l55-q2",
      prompt: {
        en: "Apply Delayed Inversion with 'Only by' & 'Only when': 'Only by reading original texts ___ true rhythm, and only when the fog lifted ___ the hills.'",
        bn: "'Only by' ও 'Only when'-এর সঠিক Inversion জোড়া বেছে নিন:",
      },
      options: [
        "you can absorb / we spotted",
        "can you absorb / did we spot",
        "can you absorb / we spotted",
        "do you can absorb / did we spotted",
      ],
      correctIndex: 1,
      explanation: {
        en: "Invert the main clause after both fronted 'Only' adverbials: 'can you absorb' and 'did we spot'.",
        bn: "উভয় ক্ষেত্রেই মূল ক্লজে Auxiliary আগে বসবে: 'can you absorb' এবং 'did we spot'।",
      },
    },
    {
      id: "l55-q3",
      prompt: {
        en: "Contrast 'Only + Subject' vs. 'Only + Adverbial': Which pair is 100% grammatical?",
        bn: "'Only + Subject' বনাম 'Only + Adverbial'-এর সঠিক জোড়া কোনটি?",
      },
      options: [
        "Only did Ananya spot the bug.  |  Only then she reported it.",
        "Only Ananya spotted the bug.  |  Only then did she report it.",
        "Only Ananya spotted the bug.  |  Only then she reported it.",
        "Only did Ananya spot the bug.  |  Only then did she report it.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Only Ananya' modifies the Subject (NO inversion!); 'Only then' is an Adverbial (INVERT: 'did she report')!",
        bn: "'Only Ananya' Subject হওয়ায় Inversion হয় না, কিন্তু 'Only then' Adverbial হওয়ায় 'did she report' হয়।",
      },
    },
    {
      id: "l55-q4",
      prompt: {
        en: "Complete BOTH Negative Adverbial Inversions: 'Little ___ that her poem would win, and under no circumstances ___ those credentials publicly.'",
        bn: "'Little' এবং 'Under no circumstances'-এর সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "Riya knew / you must share",
        "did Riya know / must you share",
        "did Riya knew / should you to share",
        "knew Riya / must you share",
      ],
      correctIndex: 1,
      explanation: {
        en: "Subject–Auxiliary Inversion: 'Little did Riya know' and 'under no circumstances must you share'.",
        bn: "'Little did Riya know' এবং 'under no circumstances must you share'—উভয়ই নির্ভুল।",
      },
    },
    {
      id: "l55-q5",
      prompt: {
        en: "Apply 'So' & 'Such' Result Inversion: 'So ___ the monsoon gale that ferries halted, and such ___ her composure that the hall fell silent.'",
        bn: "'So' ও 'Such' Inversion-এর সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "fierce the gale was / was",
        "fierce was / was",
        "was fierce / her composure was",
        "fiercely was / were",
      ],
      correctIndex: 1,
      explanation: {
        en: "'So + Adj + be + S' ('So fierce was the monsoon gale') and 'Such + be + Noun Phrase' ('such was her composure').",
        bn: "'So fierce was...' এবং 'such was her composure'—দুটোই সঠিক C1 Inversion।",
      },
    },
    {
      id: "l55-q6",
      prompt: {
        en: "Master Concessive Fronting ('as / though')! Choose the ONLY spotless sentence:",
        bn: "Concessive Fronting-এর নিয়ম মেনে নিচের কোন বাক্যটি একমাত্র নির্ভুল?",
      },
      options: [
        "A novice though he was, Kabir debugged the entire stream.",
        "Novice though he was, Kabir debugged the entire stream, and try as he might, the error never returned.",
        "Though novice he was, Kabir debugged the entire stream.",
        "Trying as he might, Kabir could not locate the file.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Drop 'a/an' before a fronted singular noun ('Novice though he was') and use base V1 before 'as' ('try as he might').",
        bn: "Fronted Noun-এ 'a' বাদ যায় ('Novice though he was') এবং Verb Fronting-এ bare V1 ('try as he might') বসে।",
      },
    },
    {
      id: "l55-q7",
      prompt: {
        en: "Apply Full-Verb Place Inversion AND the Pronoun Exception: Choose the ONLY error-free pair:",
        bn: "স্থানবাচক পূর্ণ-Verb Inversion এবং Pronoun ব্যতিক্রম মেনে সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "Beside the lotus pond did stand an old shrine.  |  Look—away they flew!",
        "Beside the lotus pond stood an old shrine.  |  Look—away they flew!",
        "Beside the lotus pond stood an old shrine.  |  Look—away flew they!",
        "Beside the lotus pond stood an old shrine.  |  Look—here comes it!",
      ],
      correctIndex: 1,
      explanation: {
        en: "Place Inversion moves the full verb directly before a Noun Subject (NO 'did'), yet NEVER inverts a personal pronoun ('away they flew').",
        bn: "Noun Subject-এ 'did' ছাড়াই 'stood an old shrine' এবং Pronoun-এ Inversion ছাড়া 'away they flew' সঠিক।",
      },
    },
    {
      id: "l55-q8",
      prompt: {
        en: "Apply Fronted Participle & Adjective Inversion: '___ to this email are the updated charts, and equally ___ daily active recall.'",
        bn: "Participle ও Adjective Fronting Inversion-এর সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "Attaching / important are",
        "Attached / important is",
        "Attached / is important",
        "Are attached / important is",
      ],
      correctIndex: 1,
      explanation: {
        en: "Passive participle 'Attached ... are [plural charts]' and fronted adjective 'equally important is [singular recall]'.",
        bn: "বহুবচন 'charts'-এ 'Attached ... are' এবং একবচন 'recall'-এ 'equally important is' বসে।",
      },
    },
    {
      id: "l55-q9",
      prompt: {
        en: "Spot the ONLY sentence using 'Not only ... but also' Inversion accurately:",
        bn: "'Not only ... but also' Inversion-এর একমাত্র নির্ভুল প্রয়োগ কোনটি?",
      },
      options: [
        "Not only Suman fixed the race condition, but he also added seven recovery tests.",
        "Not only did Suman fix the race condition, but also did he add seven recovery tests.",
        "Not only did Suman fix the race condition, but he also added seven recovery tests.",
        "Not only did Suman fixed the race condition, but he also added seven recovery tests.",
      ],
      correctIndex: 2,
      explanation: {
        en: "Invert ONLY the first clause with bare V1 ('Not only did Suman fix...') and keep the second clause in normal order ('but he also added...').",
        bn: "কেবল প্রথম ক্লজেই Inversion ('Not only did Suman fix') হবে এবং দ্বিতীয় ক্লজ স্বাভাবিক ক্রমে থাকবে।",
      },
    },
    {
      id: "l55-q10",
      prompt: {
        en: "Choose the sentence using Predicate (Echo) Fronting accurately:",
        bn: "Predicate (Echo) Fronting-এর সঠিক ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "Riya vowed to finish all drills before dusk, and finish them did she!",
        "Riya vowed to finish all drills before dusk, and finish them she did!",
        "Riya vowed to finish all drills before dusk, and finished them she did!",
        "Riya vowed to finish all drills before dusk, and did finish them she!",
      ],
      correctIndex: 1,
      explanation: {
        en: "Front the base verb phrase + normal 'Subject + Aux' ('and finish them she did!').",
        bn: "Base Verb Phrase শুরুতে বসে এবং শেষে স্বাভাবিক 'Subject + Aux' ('and finish them she did!') থাকে।",
      },
    },
    {
      id: "l55-q11",
      prompt: {
        en: "Complete BOTH 'nor' and formal 'as' inversions: 'The club never skips its plantation drive, nor ___ the youth volunteers; the district values green cover, as ___ few industrial towns.'",
        bn: "'nor' এবং আনুষ্ঠানিক 'as'-এর সঠিক Inversion জোড়া বেছে নিন:",
      },
      options: [
        "do / do",
        "don't / does",
        "does / do",
        "did / are",
      ],
      correctIndex: 0,
      explanation: {
        en: "Both 'the youth volunteers' and 'few industrial towns' are plural Present Simple subjects → positive 'do' in both blanks.",
        bn: "উভয় Subject বহুবচন ও Present Simple হওয়ায় দুই স্থানেই হ্যাঁ-বাচক 'do' বসবে।",
      },
    },
    {
      id: "l55-q12",
      prompt: {
        en: "Spot the ONLY sentence completely free of Inversion & Fronting errors:",
        bn: "নিচের কোন বাক্যটিতে Inversion এবং Fronting-এর কোনো ভুল নেই?",
      },
      options: [
        "Yesterday visited Kabir his uncle in Kharagpur, and rarely he misses a festival.",
        "Seldom has a village library inspired so many readers, and at no time were its doors closed to students.",
        "At no time the doors were closed, and nowhere else you can find such rare editions.",
        "Not once did she complained about the heat, even though tired was she.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Both 'Seldom has a village library inspired...' and 'at no time were its doors closed...' apply spotless Auxiliary Inversion.",
        bn: "'Seldom has a village library inspired...' এবং 'at no time were its doors closed...'—উভয়ই নির্ভুল।",
      },
    },
  ],
};
