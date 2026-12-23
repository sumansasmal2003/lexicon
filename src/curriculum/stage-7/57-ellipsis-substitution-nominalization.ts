import { LessonContent } from "../types";

export const lesson57: LessonContent = {
  number: "57",
  slug: "ellipsis-substitution-nominalization",
  stage: "stage-7",
  cefr: "C1–C2",
  readTime: "28 min read",
  title: {
    en: "Ellipsis, Substitution & Nominalization",
    bn: "শব্দ-লোপ (Ellipsis), প্রতিস্থাপন (Substitution) ও বিশেষ্যকরণ (Nominalization)",
  },
  subtitle: {
    en: "Master the three C1–C2 engines of cohesion and academic conciseness—situational & grammatical ellipsis (including infinitive 'to'-ellipsis), nominal/verbal/clausal substitution ('one/ones', 'do so', 'I hope not' vs. 'I don't think so'), academic nominalization, and curing bloated 'Zombie Nouns'.",
    bn: "পুনরাবৃত্তি দূর করে সংক্ষিপ্ত, সুসংহত ও C1–C2 একাডেমিক ইংরেজি লেখার তিনটি শক্তিশালী কৌশল আয়ত্ত করুন—Ellipsis ('to'-ellipsis সহ), Substitution ('one/ones', 'do so', 'I hope not' বনাম 'I don't think so'), একাডেমিক Nominalization এবং অতিরিক্ত 'Zombie Noun' বর্জন।",
  },
  sections: [
    {
      id: "ellipsis-mastery",
      heading: {
        en: "1. Ellipsis (Ø): Deleting Predictable Words Without Losing Meaning",
        bn: "১. Ellipsis (শব্দ-লোপ): অর্থ অটুট রেখে পুনরাবৃত্ত শব্দ বাদ দেওয়ার ৫টি নিয়ম",
      },
      body: {
        en: "ELLIPSIS omits words that the reader or listener can recover 100% from context—turning clunky repetition into crisp, natural English. Pay sharpest attention to Pattern 4: in Infinitive 'to'-Ellipsis, NEVER drop 'be' or 'have' after 'to'!",
        bn: "প্রসঙ্গ থেকে সহজেই বোঝা যায় এমন পুনরাবৃত্ত শব্দ বাদ দেওয়াই Ellipsis। বিশেষভাবে ৪ নম্বর নিয়ম মনে রাখুন: 'to'-Ellipsis-এ উহ্য ক্রিয়া 'be' বা 'have' হলে তা অবশ্যই 'to'-এর পরে রাখতে হবে!",
      },
      formula: "ELLIPSIS = Leave it OUT (Ø)   ||   SUBSTITUTION = Swap it for a compact PRO-FORM (one/ones, do so, so/not)",
      table: {
        caption: {
          en: "All 5 Types of English Ellipsis (Deleted Words in Brackets)",
          bn: "৫ প্রকার Ellipsis এবং উহ্য অংশের বিশ্লেষণ",
        },
        headers: [
          { en: "Ellipsis Type", bn: "Ellipsis-এর ধরন" },
          { en: "Rule & Worked Examples", bn: "নিয়ম ও উদাহরণ" },
        ],
        rows: [
          ["1. Situational (Spoken)", "Drop predictable openers: '[Are you] Ready to deploy?' · '[It] Sounds great!' · '[Have you] Seen Kabir?'"],
          ["2. Coordinated Clauses", "Drop repeated S/Aux/Verb: 'Riya drafted the intro, and Kabir [drafted] the drills.' · 'She can code and [she can] design.'"],
          ["3. Post-Auxiliary Ellipsis", "Keep ONLY the first auxiliary: 'Ananya hasn't visited Darjeeling yet, but Suman HAS [visited it].' · 'He said he'd call, and he DID.'"],
          ["4. Infinitive 'To'-Ellipsis (KEEP 'be / have'!)", "Keep 'to' after 'want, hope, try, used, ought, would like': 'I didn't go, though I wanted TO.'  ||  MUST keep 'be/have': 'She isn't as nervous as she used TO BE.' (NOT *used to!) · 'He ought TO HAVE.'"],
          ["5. Comparative & Reduced Clauses", "'She revises more consistently than her peers [do].' · 'While [he was] waiting, he read.' · 'Fix it if [it is] necessary.'"],
        ],
      },
    },
    {
      id: "substitution-nominal-verbal-clausal",
      heading: {
        en: "2. Substitution Mastery: Nominal ('One/Ones'), Verbal ('Do So') & Clausal ('So / Not')",
        bn: "২. Substitution-এর ৩টি স্তর: Nominal ('One/Ones'), Verbal ('Do So') এবং Clausal ('So / Not')",
      },
      body: {
        en: "Instead of deleting words, SUBSTITUTION replaces a Noun, Verb Phrase, or Entire Clause with a tiny stand-in word. Lock down three iron C1 constraints: (1) NEVER use 'one' for Uncountable Nouns! (2) NEVER use 'do so' for Stative Verbs! (3) Separate 'I hope NOT' from 'I don't think SO'!",
        bn: "Noun, Verb Phrase ও পূর্ণ ক্লজ প্রতিস্থাপনের ৩টি পদ্ধতি ও তাদের ৩টি কঠোর C1 সীমাবদ্ধতা নিচে দেখুন:",
      },
      table: {
        caption: {
          en: "All 3 Substitution Systems & Exact C1 Constraints",
          bn: "৩ প্রকার Substitution এবং কঠোর C1 সীমাবদ্ধতা",
        },
        headers: [
          { en: "Type", bn: "ধরন" },
          { en: "Rules & Constraints", bn: "নিয়ম ও সীমাবদ্ধতা" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            "1A. Nominal: 'one / ones'",
            "COUNTABLE nouns ONLY! NEVER for Uncountables (*fresh milk and sour one) and NEVER directly after possessives or bare numbers (*Riya's one / *two ones)!",
            "This pen is dry; pass me the blue ONE. · Which notes? The revised ONES. · 'My bag is heavier than Riya's [Ø].'",
          ],
          [
            "1B. Formal Nominal: 'that / those'",
            "Replaces BOTH countable & uncountable nouns before 'of / which / participle'!",
            "The scent of jasmine is sweeter than THAT of marigold. · Students here and THOSE online both joined.",
          ],
          [
            "2. Verbal: 'do so'",
            "Replaces a VOLUNTARY ACTION verb phrase + object/adverb ONLY! NEVER for stative/involuntary verbs (*He knows Bengali, and I do so too → 'and so do I')!",
            "Suman asked Kabir to verify the logs, and he DID SO immediately. · She wanted to quit, yet lacked the courage to DO SO.",
          ],
          [
            "3A. Clausal Positive: 'so'",
            "Replaces a positive 'that'-clause after 'think, believe, hope, suppose, expect, guess, assume, seem, be afraid' (NEVER '*I think it / *I hope it'!)",
            "Q: 'Will the train arrive on time?' — A: 'I hope SO.' / 'I think SO.' / 'It appears SO.'",
          ],
          [
            "3B. Clausal Negative: 'not' vs. 'don't ... so'",
            "ONLY 'not' (NEVER '*don't hope so'!): hope not · be afraid not · guess not · assume not  ||  Usually 'don't ... so': don't think so · don't believe so · don't expect so  ||  Conditional: 'If so / If not'",
            "Q: 'Will it rain?' — A: 'I HOPE NOT!' · 'I'm AFRAID NOT.' · 'I DON'T THINK SO.' · 'Are you free? If so, join us; if not, see you Monday.'",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Q: 'Did the build fail?' — A: 'I don't hope so!'  |  'I prefer hot tea to cold one, and Riya knows the shortcut, and Kabir does so too.'",
          correct: "I hope not!  |  'I prefer hot tea to cold tea, and Riya knows the shortcut, and so does Kabir (or: Kabir does too).'",
          explanation: {
            en: "1) 'Hope' negates ONLY as 'I hope not'. 2) Uncountable 'tea' rejects 'one'. 3) Stative 'know' rejects 'do so'.",
            bn: "১) 'I hope not' (*I don't hope so ভুল)। ২) Uncountable 'tea'-তে 'one' বসে না। ৩) Stative 'know'-এ 'do so' বসে না।",
          },
        },
      ],
    },
    {
      id: "nominalization-academic-power",
      heading: {
        en: "3. Academic Nominalization: Compressing Clauses Into High-Impact Noun Phrases",
        bn: "৩. একাডেমিক Nominalization: Verb ও Adjective-কে শক্তিশালী Noun Phrase-এ রূপান্তর",
      },
      body: {
        en: "NOMINALIZATION turns Verbs and Adjectives into abstract NOUNS ('decide → decision', 'grow rapidly → rapid growth'), letting C1–C2 essays and IELTS Task 2 paragraphs compress wordy multi-clause chains into crisp, objective prose—while automatically shifting Adverbs into Adjectives ('analyzed carefully' → 'careful analysis')!",
        bn: "Verb ও Adjective-কে ভাববাচক Noun-এ রূপান্তর করে একাধিক ক্লজকে একটি সংক্ষিপ্ত, বস্তুনিষ্ঠ একাডেমিক বাক্যে প্রকাশ করাই Nominalization—এবং এতে Verb-এর Adverb-টি Adjective হয়ে নতুন Noun-এর আগে বসে!",
      },
      formula: "Clause + Clause: [Because S + V + Adv] , [Result]   →   Nominalized: [Adj + Abstract Noun] + [Strong Causal Verb] + [Abstract Noun]",
      table: {
        caption: {
          en: "Conversational Clauses → C1–C2 Nominalized Academic Prose",
          bn: "সাধারণ কথ্য বাক্য → উন্নত Nominalized একাডেমিক বাক্য",
        },
        headers: [
          { en: "Verb-Heavy Conversational Style", bn: "সাধারণ কথ্য শৈলী" },
          { en: "Nominalized Academic Style", bn: "উন্নত Nominalized শৈলী" },
        ],
        rows: [
          ["Because the river flooded rapidly, many crops failed.", "Rapid river flooding caused widespread crop failure."],
          ["When the team analyzed the logs carefully, they found why it crashed.", "Careful log analysis revealed the cause of the crash."],
          ["People use phones excessively, which makes it hard to focus.", "Excessive smartphone usage impairs concentration."],
          ["Although the policy rolled out slowly, attendance improved sharply.", "Despite the slow rollout of the policy, attendance showed sharp improvement."],
          ["Anaphoric Summary ('This + Nominalization'): 'They removed duplicate listeners and added backoff. This optimization cut errors by 99%.'", "Summarizes an entire prior sentence in 2 words for effortless C2 paragraph flow!"],
        ],
      },
    },
    {
      id: "smart-nominalization-vs-zombie-nouns",
      heading: {
        en: "4. Knowing When to De-Nominalize: Curing Bloated 'Zombie Nouns'",
        bn: "৪. পরিমিতিবোধ: দুর্বোধ্য ও ভারী 'Zombie Nouns' বর্জন করে প্রাণবন্ত Verb ব্যবহার",
      },
      body: {
        en: "Used purposefully, nominalization creates authoritative cohesion; overused with weak filler verbs ('make, conduct, perform, give'), it creates stiff bureaucratic jargon called ZOMBIE NOUNS. Great C1–C2 writers know BOTH how to nominalize for academic compression AND how to cut Zombie Nouns for crisp executive clarity!",
        bn: "দুর্বল Verb ('make, conduct, perform')-এর সাথে অযথা বড় বড় Noun জুড়লে লেখা প্রাণহীন হয়ে পড়ে ('Zombie Nouns')। নিচের ছকে দেখুন কীভাবে ভারী শৈলীকে প্রাণবন্ত ও স্পষ্ট করতে হয়:",
      },
      table: {
        caption: {
          en: "Curing Bloated 'Zombie Noun' Jargon",
          bn: "ভারী 'Zombie Noun' বাদ দিয়ে প্রাণবন্ত Verb ব্যবহার",
        },
        headers: [
          { en: "Bloated 'Zombie Noun' Jargon (Cut!)", bn: "দুর্বোধ্য ভারী শৈলী (বর্জনীয়)" },
          { en: "Crisp Active Verb (Use This!)", bn: "স্পষ্ট ও সক্রিয় Verb (সঠিক)" },
        ],
        rows: [
          ["make a decision regarding the launch", "decide on the launch"],
          ["conduct an investigation into the outage", "investigate the outage"],
          ["give consideration to the proposal", "consider the proposal"],
          ["perform an analysis of the dataset", "analyze the dataset"],
          ["arrive at a conclusion about the bug", "conclude what caused the bug"],
          ["provide an explanation of the rule", "explain the rule"],
        ],
      },
    },
    {
      id: "top-eight-cohesion-traps",
      heading: {
        en: "5. Top 8 Ellipsis, Substitution & Nominalization Exam Traps Audit",
        bn: "৫. Ellipsis, Substitution ও Nominalization-এর ৮টি প্রধান পরীক্ষার ফাঁদ",
      },
      body: {
        en: "Review these eight classic C1–C2 errors right before taking the final drill!",
        bn: "চূড়ান্ত অনুশীলনীর আগে নিচের ৮টি ক্লাসিক ভুল ও তাদের নির্ভুল সমাধান এক নজরে দেখে নিন:",
      },
      table: {
        caption: {
          en: "8 High-Risk Cohesion & Style Mistakes Repaired",
          bn: "৮টি প্রধান ভুল ও সঠিক রূপ",
        },
        headers: [
          { en: "Trap", bn: "ফাঁদ" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          ["1. Dropping 'be' in 'to'-Ellipsis", "*He isn't as patient as he used to.", "He isn't as patient as he used to BE."],
          ["2. Using 'one' for Uncountables", "*We need fresh milk, not sour one.", "We need fresh milk, not sour milk."],
          ["3. 'one' After Possessive/Number", "*Her laptop beats Kabir's one. / *two ones", "Her laptop beats Kabir's. / two."],
          ["4. 'do so' for Stative Verbs", "*She loves poetry, and I do so too.", "She loves poetry, and so do I (or: I do too)."],
          ["5. '*I don't hope so'", "*Will it flood? — *I don't hope so.", "I hope NOT. / I'm afraid NOT."],
          ["6. '*I think it / I hope it'", "*Is it open? — *I think it.", "I think SO. / I hope SO."],
          ["7. Adverb Before Nominalized Noun", "*The rapidly growth of the town...", "The RAPID growth of the town..."],
          ["8. Over-Nominalized Passive Jargon", "*A decision was made for implementation.", "The team decided to implement it."],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l57-q1",
      prompt: {
        en: "Apply Infinitive 'To'-Ellipsis ('be / have' Rule): 'Debra is much busier than it used ___, and Kabir didn't back up the folder even though he knows he ought ___.'",
        bn: "'To'-Ellipsis-এ 'be' ও 'have' রাখার নিয়ম মেনে সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "to / to",
        "to be / to have",
        "to being / to having",
        "be / have",
      ],
      correctIndex: 1,
      explanation: {
        en: "Retain 'be' and 'have' directly after 'to' whenever the omitted infinitive includes them ('used to be', 'ought to have').",
        bn: "উহ্য ক্রিয়ায় 'be' বা 'have' থাকলে 'to'-এর পরে সেগুলো রাখা বাধ্যতামূলক ('used to be', 'ought to have')।",
      },
    },
    {
      id: "l57-q2",
      prompt: {
        en: "Beat the Countable vs. Uncountable 'One / Ones' Trap! Choose the ONLY grammatically spotless sentence:",
        bn: "'One / ones'-এর নিয়ম মেনে একমাত্র শুদ্ধ বাক্য কোনটি?",
      },
      options: [
        "I prefer warm filter coffee to iced one, and my umbrella is sturdier than Riya's one.",
        "I have two fountain pens—take the black one, and if you need fresh ink, use the blue ink on the shelf.",
        "She ordered three notebooks, yet the shop delivered only two ones.",
        "We replaced the faulty equipment with a brand-new one.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'the black one' replaces countable 'pen', while uncountable 'ink' avoids 'one'. Never use 'one' for uncountables ('coffee', 'equipment') or directly after possessives ('Riya's') or bare numbers ('two').",
        bn: "গণনাযোগ্য 'pen'-এ 'the black one' এবং অগণনাযোগ্য 'ink'-এ 'one' বর্জন—তাই এটিই একমাত্র নির্ভুল বাক্য।",
      },
    },
    {
      id: "l57-q3",
      prompt: {
        en: "Master Clausal Substitution ('so / not'): Q: 'Do you think the fog will delay the 7 a.m. express?' — Choose the ONLY completely natural pair of negative replies:",
        bn: "'hope' এবং 'think'-এর সঠিক না-বাচক প্রতিস্থাপন (Clausal Substitution) জোড়া কোনটি?",
      },
      options: [
        "I don't hope so, and I am not afraid so.",
        "I hope not, and honestly I don't think so.",
        "I don't hope it, and I think not it.",
        "I hope no, and I don't think it.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Hope' ALWAYS negates as 'I hope not' (never '*I don't hope so'), while 'think' naturally negates as 'I don't think so'.",
        bn: "'hope' সর্বদা 'I hope not' এবং 'think' স্বাভাবিকভাবে 'I don't think so' হয়।",
      },
    },
    {
      id: "l57-q4",
      prompt: {
        en: "Beat the Stative Verb 'Do So' Trap! Compare: (A) 'Riya asked Kabir to archive the old logs, and he ___ immediately.' (B) 'Riya understands Bengali prosody deeply, and ___.'",
        bn: "Action Verb বনাম Stative Verb-এ 'do so'-এর সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "did so / Kabir does so too",
        "did so / so does Kabir",
        "made so / so does Kabir",
        "did it / Kabir does so too",
      ],
      correctIndex: 1,
      explanation: {
        en: "(A) 'archive the logs' is a voluntary action → 'did so' is spotless! (B) 'understand' is a STATIVE verb → NEVER use 'do so'; use 'so does Kabir' (or 'Kabir does too')!",
        bn: "(A) ইচ্ছাকৃত কাজে 'did so' সঠিক; কিন্তু (B) Stative Verb 'understand'-এ 'do so' নয়, 'so does Kabir' বসবে।",
      },
    },
    {
      id: "l57-q5",
      prompt: {
        en: "Apply Conditional Clausal Substitution cleanly: 'Are all seven recovery tests passing locally? ___, open the pull request; ___, check the timeout threshold.'",
        bn: "শর্তমূলক ক্লজ প্রতিস্থাপনে সঠিক জোড়া কোনটি?",
      },
      options: [
        "If yes / If no",
        "If so / If not",
        "If it / If not it",
        "If do so / If don't",
      ],
      correctIndex: 1,
      explanation: {
        en: "'If so' (= if that is true) and 'If not' (= if that is not true) are the crisp standard C1–C2 conditional pro-forms.",
        bn: "'If so' এবং 'If not' হলো মান্য C1–C2 শর্তমূলক প্রতিস্থাপন।",
      },
    },
    {
      id: "l57-q6",
      prompt: {
        en: "Apply Formal Nominal Substitution ('that / those') across BOTH uncountable and plural nouns: 'The aroma of Darjeeling first flush is subtler than ___ Assam tea, and trainees in Kolkata collaborate closely with ___ in Bengaluru.'",
        bn: "আনুষ্ঠানিক 'that / those' প্রতিস্থাপনের সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "one of / ones",
        "that of / those",
        "those of / that",
        "that of / them",
      ],
      correctIndex: 1,
      explanation: {
        en: "Uncountable singular 'aroma' → 'that of Assam tea'; plural 'trainees' → 'those in Bengaluru'.",
        bn: "একবচন অগণনাযোগ্য 'aroma'-র জন্য 'that of' এবং বহুবচন 'trainees'-এর জন্য 'those' বসবে।",
      },
    },
    {
      id: "l57-q7",
      prompt: {
        en: "Apply Post-Auxiliary Ellipsis accurately: 'None of the juniors had used Sandpack before last week, but Ananya ___; she promised she would guide them, and she ___.'",
        bn: "Post-Auxiliary Ellipsis-এর সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "did / had",
        "had / did",
        "has / would",
        "was / did",
      ],
      correctIndex: 1,
      explanation: {
        en: "Match the first auxiliary of each preceding verb: Past Perfect 'had used' → 'had'; Past Simple action 'would guide' fulfilled in the past → 'did'.",
        bn: "Past Perfect 'had used'-এর সাথে 'had' এবং প্রতিশ্রুতি পূরণের অতীতে 'did' বসবে।",
      },
    },
    {
      id: "l57-q8",
      prompt: {
        en: "Transform this conversational two-clause sentence into crisp C1–C2 NOMINALIZED prose: 'Because urban traffic expanded rapidly, air quality declined severely.'",
        bn: "কথ্য বাক্যটির সবচেয়ে নিখুঁত Nominalized একাডেমিক রূপ কোনটি?",
      },
      options: [
        "Rapid urban traffic expansion caused a severe decline in air quality.",
        "Rapidly urban traffic expansion caused a severely decline in air quality.",
        "Because of rapid urban traffic expanded, air quality declined severely.",
        "The expansion of urban traffic was rapidly, so air quality was decline.",
      ],
      correctIndex: 0,
      explanation: {
        en: "Converts verbs ('expanded', 'declined') into nouns ('expansion', 'decline') AND shifts adverbs ('rapidly', 'severely') into adjectives ('rapid', 'severe') linked by causal verb 'caused'!",
        bn: "Verb → Noun ('expansion', 'decline') এবং Adverb → Adjective ('rapid', 'severe') রূপান্তরটি সম্পূর্ণ নিখুঁত।",
      },
    },
    {
      id: "l57-q9",
      prompt: {
        en: "Use Anaphoric Summary Nominalization ('This + Nominalization') to link cleanly after: 'The team replaced canvas screenshots with vector PDFs and switched to custom dropdowns.'",
        bn: "পূর্ববর্তী বাক্যের সাথে সুসংহত সংযোগের জন্য সবচেয়ে কার্যকর C2 Nominalized সূচনা কোনটি?",
      },
      options: [
        "This thing made the app feel much crisper.",
        "This modernization made the platform noticeably sharper and faster.",
        "Because they did those two things, it became faster.",
        "This modernizingly upgrade made it faster.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'This modernization' (anaphoric abstract noun) packs the entire previous sentence into two authoritative words with zero repetition.",
        bn: "'This modernization' আগের পুরো বাক্যটিকে মাত্র দুই শব্দে অভিজাত একাডেমিক রূপে সংক্ষিপ্ত করেছে।",
      },
    },
    {
      id: "l57-q10",
      prompt: {
        en: "Cure the Bloated 'Zombie Noun' Jargon! Replace '*The board conducted an evaluation of the proposal and made a decision to give approval to it' with crisp C1 prose:",
        bn: "অপ্রয়োজনীয় ভারী 'Zombie Noun' বাদ দিয়ে সবচেয়ে স্পষ্ট ও প্রাণবন্ত বাক্য কোনটি?",
      },
      options: [
        "The board performed a thorough evaluation and arrived at a decision of approval.",
        "The board evaluated the proposal and decided to approve it.",
        "An evaluation was conducted by the board for the approval decision.",
        "The board gave evaluation to the proposal and made approval of it.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Replacing 'conducted an evaluation of', 'made a decision', and 'give approval to' with direct verbs ('evaluated', 'decided', 'approve') cuts wordiness in half without losing a single detail!",
        bn: "দুর্বল Filler Verb + ভারী Noun বাদ দিয়ে সরাসরি 'evaluated', 'decided' এবং 'approve' বসানোয় বাক্যটি অনেক স্পষ্ট ও গতিশীল হয়েছে।",
      },
    },
    {
      id: "l57-q11",
      prompt: {
        en: "Identify whether each bolded shortcut is ELLIPSIS or SUBSTITUTION: (A) 'Suman brought the tripod, and Kabir [Ø] the microphone.'  (B) 'My charger failed, so I borrowed a spare ONE.'",
        bn: "(A) এবং (B) বাক্যে যথাক্রমে কোন কৌশল ব্যবহৃত হয়েছে?",
      },
      options: [
        "(A) Substitution  |  (B) Ellipsis",
        "(A) Ellipsis  |  (B) Substitution",
        "Both are Ellipsis",
        "Both are Nominalization",
      ],
      correctIndex: 1,
      explanation: {
        en: "(A) deletes repeated 'brought' completely (Ellipsis); (B) replaces 'charger' with pro-form 'one' (Nominal Substitution).",
        bn: "(A)-তে 'brought' সরাসরি বাদ পড়েছে (Ellipsis); (B)-তে 'charger'-এর বদলে 'one' বসেছে (Substitution)।",
      },
    },
    {
      id: "l57-q12",
      prompt: {
        en: "Spot the ONLY sentence completely free of Ellipsis, Substitution, and Nominalization errors:",
        bn: "নিচের কোন বাক্যটিতে Ellipsis, Substitution ও Nominalization-এর কোনো ভুল নেই?",
      },
      options: [
        "Q: 'Is the museum open on Mondays?' — A: 'I'm afraid not, though I wish it used to.'",
        "Q: 'Will the monsoon hit early?' — A: 'I don't hope so, because the rapidly flooding hurts crops.'",
        "Q: 'Will the ferry resume before noon?' — A: 'I'm afraid not; however, if it does, rapid passenger boarding will clear the queue.'",
        "She likes classical music, and her brother does so too, especially the older one.",
      ],
      correctIndex: 2,
      explanation: {
        en: "'I'm afraid not' (exact negative clausal substitution), 'if it does' (post-auxiliary ellipsis), and 'rapid passenger boarding' (clean adjective + nominalized noun) are all 100% spotless!",
        bn: "'I'm afraid not', 'if it does' এবং 'rapid passenger boarding'—তিনটিই সম্পূর্ণ নিখুঁত C1–C2 প্রয়োগ।",
      },
    },
  ],
};
