import { LessonContent } from "../types";

export const lesson28: LessonContent = {
  number: "28",
  slug: "perfect-modals",
  stage: "stage-3",
  cefr: "B1–C1",
  readTime: "26 min read",
  title: {
    en: "Perfect Modals (Past Deduction, Regret & Possibility)",
    bn: "অতীত ও Perfect Modal (অনুমান, অনুশোচনা, সম্ভাবনা ও অপচয়িত শ্রম)",
  },
  subtitle: {
    en: "Complete Stage 3 by mastering past modals and all Perfect Modals (Modal + have + V3)—including could vs. was able to, must have vs. can't have, should have for regret, could/would/might have, and the classic didn't need to vs. needn't have split.",
    bn: "অতীত ও Perfect Modal (Modal + have + V3)-এর সম্পূর্ণ দখল নিয়ে Stage 3 শেষ করুন—could বনাম was able to, must have বনাম can't have, অনুশোচনা ও সমালোচনায় should have, could/would/might have এবং didn't need to বনাম needn't have-এর সূক্ষ্ম পার্থক্যসহ।",
  },
  sections: [
    {
      id: "past-ability-and-obligation",
      heading: {
        en: "1. Past Modals of Ability & Obligation ('Could' vs. 'Was Able To' & 'Had To')",
        bn: "১. অতীতের সামর্থ্য ও বাধ্যবাধকতা ('Could' বনাম 'Was Able To' এবং 'Had To')",
      },
      body: {
        en: "Before stepping into Perfect Modals ('Modal + have + V3'), lock down how SIMPLE past ability and past obligation work. The #1 trap here is positive 'could': you can use 'could' for a GENERAL past skill, but NEVER for ONE specific difficult past success—there you MUST use 'was/were able to' or 'managed to'!",
        bn: "Perfect Modal ('Modal + have + V3') শেখার আগে অতীতের সাধারণ সামর্থ্য ও বাধ্যবাধকতার নিয়ম স্পষ্ট করে নিন। সবচেয়ে বড় ফাঁদ হলো হ্যাঁ-বাচক 'could': অতীতের সাধারণ দক্ষতায় 'could' বসলেও কোনো একক কঠিন কাজে সফল হওয়া বোঝাতে কখনোই 'could' বসে না—তখন অবশ্যই 'was/were able to' বা 'managed to' বসাতে হয়!",
      },
      table: {
        caption: {
          en: "Past Ability & Past Obligation Rules (General vs. Specific)",
          bn: "অতীতের সামর্থ্য ও বাধ্যবাধকতার সম্পূর্ণ ছক",
        },
        headers: [
          { en: "Situation", bn: "পরিস্থিতি" },
          { en: "Correct Past Form", bn: "সঠিক অতীত রূপ" },
          { en: "Examples & Watchouts", bn: "উদাহরণ ও সতর্কতা" },
        ],
        rows: [
          [
            { en: "1. General Past Skill (Over a Period)", bn: "১. অতীতের সাধারণ দক্ষতা" },
            "could  OR  was/were able to",
            "My grandfather could recite entire Tagore poems from memory. · She could swim by age six.",
          ],
          [
            { en: "2. ONE Specific Difficult Past Achievement (Affirmative)", bn: "২. নির্দিষ্ট একটি কঠিন কাজে সফল হওয়া (হ্যাঁ-বাচক)" },
            "was/were able to  OR  managed to  (NEVER positive 'could'!)",
            "The server crashed, yet Suman was able to (managed to) restore the backup in ten minutes. (NOT *Suman could restore...)",
          ],
          [
            { en: "3. Sense & Mental Verbs (Even Single Occasion!)", bn: "৩. ইন্দ্রিয় ও মানসিক Verb (একক ঘটনাতেও 'could' চলে!)" },
            "could + see / hear / smell / taste / feel / remember / understand",
            "From the balcony, I could see the lights of Kharagpur. · We could smell wet earth before the rain.",
          ],
          [
            { en: "4. Negative Past Ability (General OR Specific)", bn: "৪. অতীতে না পারা (সাধারণ ও নির্দিষ্ট উভয়ই!)" },
            "couldn't  OR  wasn't/weren't able to",
            "I couldn't find my keys last night. · Despite trying twice, they couldn't open the jammed gate.",
          ],
          [
            { en: "5. Past Obligation ('Must' has NO past form!)", bn: "৫. অতীতের বাধ্যবাধকতা ('Must'-এর অতীত রূপ নেই!)" },
            "had to + V1  |  Neg: didn't have to + V1  |  Q: Did ... have to + V1?",
            "Because the bridge was closed, we had to take a longer detour. (NEVER *we musted take / *we must take yesterday!)",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "The exam was tough, but Kabir could finish all fifty questions on time, and yesterday I must visit the clinic.",
          correct: "The exam was tough, but Kabir was able to (or: managed to) finish all fifty questions on time, and yesterday I had to visit the clinic.",
          explanation: {
            en: "1) Finishing one specific tough exam is a single achievement → 'was able to / managed to'. 2) Past obligation ALWAYS uses 'had to' (never 'must' for past facts).",
            bn: "১) নির্দিষ্ট একটি কঠিন পরীক্ষায় সফল হওয়া বোঝাতে 'was able to / managed to' বসে। ২) অতীতের বাধ্যবাধকতায় সর্বদা 'had to' বসে।",
          },
        },
      ],
    },
    {
      id: "perfect-modals-architecture",
      heading: {
        en: "2. Architecture of Perfect Modals: Simple, Continuous & Passive Forms",
        bn: "২. Perfect Modal-এর কাঠামো: Simple, Continuous ও Passive রূপ",
      },
      body: {
        en: "To look BACK at a past event through a modal lens—deducing what happened, regretting a mistake, or imagining an alternative outcome—attach 'have + V3' directly after the modal. Notice that 'have' NEVER changes to 'has' or 'had' after a modal, and in natural speech it contracts to '-ve' (NEVER spell it '*of'!).",
        bn: "অতীতের কোনো ঘটনা নিয়ে অনুমান, অনুশোচনা, সমালোচনা বা বিকল্প কল্পনা প্রকাশ করতে Modal-এর পরে 'have + V3' বসে। মনে রাখবেন: Modal-এর পরে 'have' কখনো 'has' বা 'had' হয় না—সব Subject-এর সাথেই 'have' থাকে!",
      },
      formula: "Simple: Modal + have + V3   |   Continuous: Modal + have been + V-ing   |   Passive: Modal + have been + V3",
      table: {
        caption: {
          en: "The 3 Structural Shapes of Every Perfect Modal",
          bn: "Perfect Modal-এর ৩টি গঠনগত রূপ",
        },
        headers: [
          { en: "Form", bn: "রূপ" },
          { en: "Formula", bn: "সূত্র" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Active Simple", bn: "১. Active Simple (সম্পন্ন কাজ)" },
            "Modal + have + V3",
            "She must have reached Howrah by now. · You should have saved a backup.",
          ],
          [
            { en: "2. Active Continuous", bn: "২. Active Continuous (অতীতে চলমান কাজ)" },
            "Modal + have been + V-ing",
            "The courtyard is soaked—it must have been raining all night. · He might have been driving when you called.",
          ],
          [
            { en: "3. Passive Voice", bn: "৩. Passive Voice (কাজটি করা হয়েছিল)" },
            "Modal + have been + V3",
            "This invoice must have been sent by mistake. · The roof should have been repaired before the monsoon.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "He should of checked the timetable, and she must has forgotten her umbrella.",
          correct: "He should have (or: should've) checked the timetable, and she must have forgotten her umbrella.",
          explanation: {
            en: "1) 'Should've / could've / would've / must've' sounds like 'of' when spoken fast, yet '*should of' is always a spelling error—write 'have' or ''ve'. 2) After ANY modal, ALWAYS use base 'have' (never 'has').",
            bn: "১) দ্রুত উচ্চারণে 'should've' অনেকটা 'of'-এর মতো শোনালেও '*should of' মারাত্মক বানান ভুল—সঠিক হলো 'should have / should've'। ২) Modal-এর পরে 'he/she' থাকলেও সবসময় 'have' বসে, 'has' নয়।",
          },
        },
      ],
    },
    {
      id: "past-logical-deduction",
      heading: {
        en: "3. Past Logical Deduction & Speculation (95% → 0% Certainty Scale)",
        bn: "৩. অতীতের যৌক্তিক অনুমান ও সম্ভাবনা (Past Deduction: ৯৫% থেকে ০%)",
      },
      body: {
        en: "When you see clues in the present and work backward like a detective to explain what happened earlier, you use Perfect Modals of Deduction. Just as in Lesson 27, remember two golden laws: (1) Positive certainty uses 'must have + V3', while Negative impossibility uses 'can't have / couldn't have + V3' (NEVER '*mustn't have'!). (2) Negative uncertainty ('maybe it didn't happen') uses 'may not have / might not have + V3'—never 'couldn't have'!",
        bn: "বর্তমানের কোনো প্রমাণ বা সূত্র দেখে গোয়েন্দার মতো অতীতে কী ঘটেছিল তা অনুমান করতে নিচের Perfect Modal-গুলো বসে। দুটি অকাট্য নিয়ম: (১) অতীতে 'নিশ্চয়ই ঘটেছিল' = 'must have + V3', আর 'অসম্ভব / মোটেও ঘটেনি' = 'can't have / couldn't have + V3' (কখনো '*mustn't have' নয়!)। (২) 'হয়তো ঘটেনি' (অনিশ্চয়তা) = 'may not have / might not have + V3'!",
      },
      table: {
        caption: {
          en: "Complete Past Deduction & Speculation Spectrum",
          bn: "অতীত অনুমান ও সম্ভাবনার সম্পূর্ণ স্কেল",
        },
        headers: [
          { en: "Certainty Level", bn: "নিশ্চয়তার মাত্রা" },
          { en: "Perfect Modal", bn: "Perfect Modal" },
          { en: "Detective Examples (Clue → Deduction)", bn: "উদাহরণ (প্রমাণ → অনুমান)" },
        ],
        rows: [
          [
            { en: "95%+ Logical Certainty (Positive)", bn: "৯৫%+ নিশ্চিত (নিশ্চয়ই ঘটেছিল)" },
            "must have + V3 / must have been + V-ing",
            "The streets are flooded—it must have poured overnight. · Riya didn't answer; she must have been sleeping.",
          ],
          [
            { en: "40–50% Open Past Possibility", bn: "৪০–৫০% সম্ভাবনা (হয়তো ঘটেছিল)" },
            "may have / might have / could have + V3",
            "Where is my pen? I might have left it in the library. · Kabir could have caught an earlier bus.",
          ],
          [
            { en: "40–50% Negative Uncertainty ('Maybe NOT')", bn: "৪০–৫০% না-বাচক অনিশ্চয়তা (হয়তো ঘটেনি)" },
            "may not have / might not have + V3 (NEVER 'couldn't have'!)",
            "She hasn't replied yet—she might not have seen your message. · They may not have heard the announcement.",
          ],
          [
            { en: "99% Logical Impossibility (Negative)", bn: "৯৯% অসম্ভব (কিছুতেই ঘটতে পারে না)" },
            "can't have / couldn't have + V3 (NEVER '*mustn't have'!)",
            "Aarav can't have broken the vase—he was in Siliguri all week! · You couldn't have seen Ananya at the mall; she is abroad.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "He mustn't have taken your charger—he wasn't even in the room!  |  She couldn't have read my email yet; maybe she's busy.",
          correct: "He can't have (or: couldn't have) taken your charger—he wasn't even in the room!  |  She might not have read my email yet; maybe she's busy.",
          explanation: {
            en: "1) Use 'can't have / couldn't have' for logical impossibility (never '*mustn't have'). 2) When saying 'maybe she didn't' (uncertainty), use 'might not have / may not have'—because 'couldn't have' claims it is 99% IMPOSSIBLE!",
            bn: "১) অতীতের যৌক্তিক অসম্ভাব্যতায় 'can't have / couldn't have' বসে ('*mustn't have' ভুল)। ২) 'হয়তো এখনো পড়েনি' (অনিশ্চয়তা) বোঝাতে 'might not have' বসবে।",
          },
        },
      ],
    },
    {
      id: "regret-criticism-and-expectation",
      heading: {
        en: "4. Past Regret, Criticism & Unfulfilled Expectation ('Should Have' & 'Ought To Have')",
        bn: "৪. অতীতের অনুশোচনা, সমালোচনা ও অপূর্ণ প্রত্যাশা ('Should Have' ও 'Ought To Have')",
      },
      body: {
        en: "'Should have + V3' and 'ought to have + V3' are the classic modals of hindsight—looking back at a past choice and saying it was the RIGHT thing to do, yet it DID NOT HAPPEN (or in the negative, it was the WRONG thing to do, yet it DID HAPPEN). Watch also a second frequent use: expressing a past expectation that should already be complete.",
        bn: "'Should have + V3' এবং 'ought to have + V3' অতীতের ভুল সিদ্ধান্তের প্রতি অনুশোচনা বা অন্যের সমালোচনা প্রকাশ করে—অর্থাৎ কাজটি করা উচিত ছিল কিন্তু করা হয়নি (আর না-বাচকে: করা উচিত হয়নি কিন্তু করা হয়ে গেছে)।",
      },
      formula: "Regret / Criticism: should (not) have + V3  =  ought (not) to have + V3   ||   Continuous Criticism: should have been + V-ing",
      table: {
        caption: {
          en: "All 4 Uses of 'Should Have' & 'Ought To Have'",
          bn: "'Should Have' এবং 'Ought To Have'-এর ৪টি সম্পূর্ণ ব্যবহার",
        },
        headers: [
          { en: "Use", bn: "ব্যবহার" },
          { en: "Fact Behind the Sentence", bn: "বাস্তব ঘটনা কী ঘটেছিল?" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Personal Regret (Affirmative)", bn: "১. নিজের অনুশোচনা (করা উচিত ছিল)" },
            { en: "I DIDN'T do it — and now I regret it.", bn: "কাজটি করিনি, এখন আফসোস হচ্ছে।" },
            "I should have revised irregular verbs before the test. · I ought to have brought a sweater.",
          ],
          [
            { en: "2. Criticism / Regret (Negative)", bn: "২. সমালোচনা বা অনুশোচনা (করা উচিত হয়নি)" },
            { en: "I/You DID do it — and it was a mistake.", bn: "কাজটি করা হয়ে গেছে, যা ভুল ছিল।" },
            "You shouldn't have spoken so harshly to him. · We ought not to have ignored that warning sign.",
          ],
          [
            { en: "3. Criticizing Past Ongoing Behavior", bn: "৩. অতীতের চলমান আচরণের সমালোচনা" },
            { en: "You were doing something else instead!", bn: "তখন অন্য কিছু করা উচিত ছিল।" },
            "You should have been listening to the briefing instead of scrolling on your phone!",
          ],
          [
            { en: "4. Logical Past Expectation (Normal Schedule)", bn: "৪. স্বাভাবিক প্রত্যাশা (এতক্ষণে হয়ে যাওয়ার কথা)" },
            { en: "Expected to be finished by now (though maybe delayed).", bn: "এতক্ষণে সম্পন্ন হয়ে যাওয়ার কথা ছিল।" },
            "The parcel was dispatched Monday morning—it should have arrived by now. · The flight ought to have landed at 9.",
          ],
        ],
      },
    },
    {
      id: "could-might-would-have",
      heading: {
        en: "5. Missed Opportunities, Narrow Escapes & Blocked Willingness ('Could Have', 'Might Have', 'Would Have')",
        bn: "৫. হাতছাড়া সুযোগ, অল্পের জন্য রক্ষা ও অপূর্ণ ইচ্ছা ('Could Have', 'Might Have', 'Would Have')",
      },
      body: {
        en: "'Could have + V3', 'might have + V3', and 'would have + V3' open the door to counterfactual past worlds—things that were possible, nearly happened, or would have happened if circumstances had allowed. Notice how 'could have' alone carries THREE distinct meanings depending on context!",
        bn: "'Could have + V3', 'might have + V3' এবং 'would have + V3' অতীতের অবাস্তব বা বিকল্প সম্ভাবনা প্রকাশ করে—যা করা যেত, অল্পের জন্য ঘটেনি, অথবা সুযোগ থাকলে করা হতো। বিশেষ করে 'could have'-এর ৩টি ভিন্ন অর্থ স্পষ্টভাবে চিনে নিন।",
      },
      table: {
        caption: {
          en: "Comparing Every Meaning of Could Have, Might Have & Would Have",
          bn: "Could Have, Might Have এবং Would Have-এর সকল সূক্ষ্ম অর্থ",
        },
        headers: [
          { en: "Perfect Modal", bn: "Perfect Modal" },
          { en: "Nuance / Function", bn: "সূক্ষ্ম অর্থ / ব্যবহার" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            "could have + V3 (Use 1)",
            { en: "Unused past ability / missed opportunity (I had the chance, yet didn't do it)", bn: "করার সামর্থ্য বা সুযোগ ছিল, কিন্তু করা হয়নি" },
            "She could have won the scholarship, but she missed the application deadline. · I could have taken a taxi, yet I chose to walk.",
          ],
          [
            "could have + V3 (Use 2)",
            { en: "Past possibility / speculation (same as 'might have')", bn: "অতীতের সাধারণ সম্ভাবনা ('হয়তো ঘটেছে')" },
            "Why is Kabir late? He could have got stuck in traffic near Vidyasagar Setu.",
          ],
          [
            "could have / might have + V3 (Use 3)",
            { en: "Narrow escape (danger avoided!) OR mild irritated reproach ('You didn't even bother!')", bn: "অল্পের জন্য বিপদ থেকে রক্ষা অথবা মৃদু অনুযোগ" },
            "Narrow escape: 'Slow down—you could/might have hit that cyclist!'  |  Reproach: 'You could have told me you were bringing five guests!' / 'You might have cleaned up!'",
          ],
          [
            "would have + V3",
            { en: "Past willingness/intention BLOCKED by circumstances (implicit 3rd Conditional!)", bn: "করার ইচ্ছা ছিল, কিন্তু পরিস্থিতির কারণে সম্ভব হয়নি" },
            "I would have joined your celebration, but I had an urgent production deployment. · She would have helped you if you had asked.",
          ],
          [
            "would rather have + V3",
            { en: "Past preference / wishing an earlier choice had been different", bn: "অতীতের অন্য কোনো বিকল্পকে বেশি পছন্দ করা" },
            "I'd rather have taken the morning train than traveled in this afternoon heat.",
          ],
        ],
      },
      note: {
        en: "Sharp Contrast — 'would have' vs. 'could have' vs. 'should have': 'I WOULD have helped' (= I wanted to, but couldn't) · 'I COULD have helped' (= I had the ability/chance, yet didn't) · 'I SHOULD have helped' (= It was my duty, and I regret not helping).",
        bn: "তিনটির সূক্ষ্ম পার্থক্য: 'I would have helped' (ইচ্ছা ছিল, পারিনি) · 'I could have helped' (সামর্থ্য/সুযোগ ছিল, করিনি) · 'I should have helped' (করা উচিত ছিল, এখন অনুশোচনা হচ্ছে)।",
      },
    },
    {
      id: "didnt-need-to-vs-neednt-have",
      heading: {
        en: "6. The #1 C1 Exam Trap: 'Didn't Need To + V1' vs. 'Needn't Have + V3'",
        bn: "৬. C1 পরীক্ষার সবচেয়ে জনপ্রিয় ফাঁদ: 'Didn't Need To + V1' বনাম 'Needn't Have + V3'",
      },
      body: {
        en: "Both expressions tell us a past action was UNNECESSARY—yet they describe TWO COMPLETELY DIFFERENT OUTCOMES! Ask one simple question: DID the person actually do the unnecessary action? If NO (they knew in advance and skipped it), use 'didn't need to + V1'. If YES (they DID it and only realized afterward that it was wasted effort!), you MUST use 'needn't have + V3'!",
        bn: "দুটোই বলে অতীতের কাজটি অপ্রয়োজনীয় ছিল—কিন্তু বাস্তবে কাজটি করা হয়েছিল কি না তা নিয়েই পুরো পার্থক্য! যদি আগে থেকেই জেনে কাজটি না করা হয় → 'didn't need to + V1'। আর যদি অপ্রয়োজনীয় হওয়া সত্ত্বেও কাজটি করে ফেলা হয়ে থাকে (বেকার পরিশ্রম!) → অবশ্যই 'needn't have + V3'!",
      },
      formula: "didn't need to + V1 = Unnecessary (so I DIDN'T do it)   ≠   needn't have + V3 = Unnecessary, YET I DID IT ANYWAY (wasted effort!)",
      table: {
        caption: {
          en: "Side-by-Side Showdown: Didn't Need To vs. Needn't Have",
          bn: "Didn't Need To বনাম Needn't Have-এর পাশাপাশি তুলনা",
        },
        headers: [
          { en: "Context", bn: "পরিস্থিতি" },
          { en: "didn't need to + V1 (Saved Effort)", bn: "didn't need to + V1 (করিনি)" },
          { en: "needn't have + V3 (Wasted Effort!)", bn: "needn't have + V3 (অযথাই করে ফেলেছি!)" },
        ],
        rows: [
          [
            { en: "Umbrella / Weather", bn: "ছাতা ও আবহাওয়া" },
            "The forecast promised sunshine, so I didn't need to carry an umbrella. (= I left it at home.)",
            "I carried a heavy umbrella all day, and it stayed sunny—I needn't have brought it! (= I brought it needlessly.)",
          ],
          [
            { en: "Buying Groceries", bn: "বাজার করা" },
            "I checked the fridge first and saw fresh milk, so I didn't need to buy any. (= I didn't buy milk.)",
            "Oh, you already bought milk! I needn't have bought two more packets! (= I already bought them unnecessarily.)",
          ],
          [
            { en: "Rushing for a Train", bn: "ট্রেনের জন্য তাড়াহুড়ো" },
            "The app showed a 30-minute delay, so we didn't need to rush. (= We walked calmly.)",
            "We sprinted to the platform only to find the train delayed—we needn't have rushed! (= We sprinted for nothing.)",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Thank you for bringing flowers—oh, you didn't need to bring such an expensive bouquet! (when holding the bouquet right now)",
          correct: "Thank you for bringing flowers—oh, you needn't have brought such an expensive bouquet!",
          explanation: {
            en: "The guest ALREADY brought the bouquet (action done, though unnecessary), so polite idiomatic English uses 'you needn't have brought...'!",
            bn: "অতিথি ইতিমধ্যেই ফুল এনে ফেলেছেন (কাজটি হয়ে গেছে), তাই ভদ্রতা বা অপ্রয়োজনীয় শ্রম বোঝাতে 'you needn't have brought...' বসবে।",
          },
        },
      ],
    },
    {
      id: "master-meaning-map-and-audit",
      heading: {
        en: "7. One-Sentence Master Meaning Map & 6 Classic Exam Traps",
        bn: "৭. এক নজরে সব Perfect Modal-এর অর্থবদল এবং ৬টি বড় পরীক্ষার ফাঁদ",
      },
      body: {
        en: "Watch how swapping ONLY the modal in the exact same sentence ('Kabir ___ left early') creates eight completely different meanings—then run through the 6-point audit to lock down Stage 3.",
        bn: "একই বাক্যে কেবল Modal বদলালে কীভাবে ৮টি সম্পূর্ণ ভিন্ন অর্থ তৈরি হয় তা নিচে দেখুন—এরপর ৬টি ক্লাসিক ফাঁদ ঝালিয়ে নিয়ে Stage 3 সম্পন্ন করুন।",
      },
      table: {
        caption: {
          en: "8 Shades of Meaning Using One Sentence ('Kabir ___ left early')",
          bn: "একই বাক্যে ৮টি Perfect Modal-এর সম্পূর্ণ অর্থগত পার্থক্য",
        },
        headers: [
          { en: "Sentence", bn: "বাক্য" },
          { en: "Exact Meaning", bn: "সঠিক অর্থ" },
        ],
        rows: [
          ["Kabir must have left early.", { en: "I'm 95% certain he left early (e.g., his bike is gone).", bn: "কবির নিশ্চয়ই আগে চলে গেছে (প্রমাণ দেখে অনুমান)।" }],
          ["Kabir can't / couldn't have left early.", { en: "It is impossible that he left early (e.g., his bag is still here).", bn: "কবির কিছুতেই আগে চলে যেতে পারে না (অসম্ভব)।" }],
          ["Kabir may / might / could have left early.", { en: "Perhaps he left early—I'm not sure.", bn: "কবির হয়তো আগে চলে গেছে (সম্ভাবনা)।" }],
          ["Kabir might not have left early.", { en: "Perhaps he didn't leave early—maybe he's upstairs.", bn: "কবির হয়তো এখনো যায়নি (অনিশ্চয়তা)।" }],
          ["Kabir should have left early.", { en: "Leaving early was the smart choice, yet he didn't (and got stuck!).", bn: "কবিরের আগে বেরোনো উচিত ছিল, কিন্তু বেরোয়নি (অনুশোচনা/সমালোচনা)।" }],
          ["Kabir shouldn't have left early.", { en: "He left early, and that was a mistake.", bn: "কবিরের আগে চলে যাওয়া উচিত হয়নি (ভুল করেছে)।" }],
          ["Kabir would have left early (but...).", { en: "He intended to leave early, yet something stopped him.", bn: "কবির আগে বেরোতে চেয়েছিল, কিন্তু পারেনি।" }],
          ["Kabir needn't have left early.", { en: "He left early, even though the meeting started late anyway!", bn: "কবির অযথাই আগে বেরিয়ে পড়েছে (প্রয়োজন ছিল না)!" }],
        ],
      },
      examples: [
        {
          en: "Trap Audit — Remember All 6: (1) NEVER '*mustn't have' for deduction → use 'can't / couldn't have'. (2) NEVER '*should of / could of' → use 'should have / could've'. (3) NEVER positive 'could' for ONE tough achievement → use 'was able to / managed to'. (4) NEVER '*couldn't have' for 'maybe not' → use 'might not have'. (5) NEVER '*didn't need to' when the unnecessary act WAS performed → use 'needn't have + V3'. (6) Watch 'was supposed to have + V3' (= scheduled to be done, yet wasn't: 'He was supposed to have emailed it yesterday').",
          bn: "৬টি প্রধান সতর্কতা এক নজরে: (১) অনুমানে '*mustn't have' নয়, 'can't have'; (২) '*should of' নয়, 'should have'; (৩) একক কঠিন সাফল্যে 'was able to / managed to'; (৪) অনিশ্চয়তায় 'might not have'; (৫) অযথা করে ফেলা কাজে 'needn't have + V3'; (৬) 'was supposed to have + V3' (হয়ে যাওয়ার কথা ছিল, হয়নি)।",
        },
      ],
      note: {
        en: "Stage 3 Complete! You have mastered all 12 Tenses, Past Habits, Future in the Past, Sequence of Tenses, all 24 Subject–Verb Agreement rules, Adverbs, Intensifiers, and the complete Modal system. Next up: Stage 4 — Prepositions, Phrasal Verbs & Non-Finite Verbs!",
        bn: "অভিনন্দন—Stage 3 সম্পূর্ণ হলো! আপনি ১২টি Tense, Sequence of Tenses, Subject–Verb Agreement, Adverb, Intensifier এবং সম্পূর্ণ Modal ব্যবস্থা আয়ত্ত করেছেন। এবার Stage 4 শুরু করার পালা!",
      },
    },
  ],
  drill: [
    {
      id: "l28-q1",
      prompt: {
        en: "Single Difficult Achievement vs. General Past Ability: 'Even though the river current was fierce, the lifeguard ___ reach the stranded boat; back in college, he ___ swim five kilometers easily.'",
        bn: "একক কঠিন সাফল্য বনাম সাধারণ অতীত দক্ষতার সঠিক জোড়া বেছে নিন: 'Even though the river current was fierce, the lifeguard ___ reach the stranded boat; back in college, he ___ swim five kilometers easily.'",
      },
      options: [
        "could / was able to",
        "was able to / could",
        "could / could",
        "managed to / must",
      ],
      correctIndex: 1,
      explanation: {
        en: "One specific difficult rescue requires 'was able to / managed to' (NOT positive 'could'), while general past ability freely uses 'could'.",
        bn: "নির্দিষ্ট একটি কঠিন উদ্ধারকাজে 'was able to / managed to' বসে, আর সাধারণ অতীত দক্ষতায় 'could' বসে।",
      },
    },
    {
      id: "l28-q2",
      prompt: {
        en: "Choose the right Perfect Modal for POSITIVE PAST DEDUCTION (95%+ sure): 'The courtyard is covered in wet mango leaves and broken twigs—a heavy Kalbaisakhi storm ___ passed through overnight.'",
        bn: "স্পষ্ট প্রমাণ দেখে অতীতের নিশ্চিত অনুমান (Positive Past Deduction) বেছে নিন: 'The courtyard is covered in wet mango leaves and broken twigs—a heavy Kalbaisakhi storm ___ passed through overnight.'",
      },
      options: [
        "should have",
        "must have",
        "would have",
        "needn't have",
      ],
      correctIndex: 1,
      explanation: {
        en: "Visible physical evidence leading to a near-certain logical conclusion about the past takes 'must have + V3' ('must have passed').",
        bn: "স্পষ্ট প্রমাণ দেখে অতীতে নিশ্চয়ই ঘটেছে এমন যৌক্তিক অনুমানে 'must have + V3' ('must have passed') বসে।",
      },
    },
    {
      id: "l28-q3",
      prompt: {
        en: "Choose the ONLY grammatically correct Negative Past Deduction: 'Riya ___ sent that message at 3 a.m.—her phone was switched off at my house all night!'",
        bn: "অতীতের যৌক্তিক অসম্ভাব্যতার (Negative Past Deduction) একমাত্র সঠিক রূপ কোনটি: 'Riya ___ sent that message at 3 a.m.—her phone was switched off at my house all night!'",
      },
      options: [
        "mustn't have",
        "shouldn't have",
        "can't have",
        "needn't have",
      ],
      correctIndex: 2,
      explanation: {
        en: "Logical impossibility in the past uses 'can't have + V3' or 'couldn't have + V3'—NEVER '*mustn't have'!",
        bn: "অতীতের কোনো ঘটনা অসম্ভব বোঝাতে সর্বদা 'can't have / couldn't have + V3' বসে ('*mustn't have' অশুদ্ধ)।",
      },
    },
    {
      id: "l28-q4",
      prompt: {
        en: "Distinguish Negative Uncertainty ('maybe not') from Impossibility: 'Kabir hasn't replied to the invite yet—he ___ checked his email today.'",
        bn: "'হয়তো এখনো দেখেনি' (অনিশ্চয়তা) বোঝাতে সঠিক Perfect Modal বেছে নিন: 'Kabir hasn't replied to the invite yet—he ___ checked his email today.'",
      },
      options: [
        "couldn't have",
        "can't have",
        "might not have",
        "mustn't have",
      ],
      correctIndex: 2,
      explanation: {
        en: "For uncertain negative speculation ('maybe he didn't'), use 'might not have / may not have + V3'—not 'couldn't have' (which means impossible).",
        bn: "না-বাচক অনিশ্চয়তায় ('হয়তো এখনো করেনি') 'might not have / may not have + V3' বসে; 'couldn't have' মানে 'অসম্ভব'।",
      },
    },
    {
      id: "l28-q5",
      prompt: {
        en: "Master 'didn't need to' vs. 'needn't have': 'We hurried to print thirty handouts, only to discover the workshop was completely paperless—we ___ printed them!'",
        bn: "অযথা কাজটি করে ফেলা হয়েছে—সঠিক রূপটি বেছে নিন: 'We hurried to print thirty handouts, only to discover the workshop was completely paperless—we ___ printed them!'",
      },
      options: [
        "didn't need to",
        "needn't have",
        "mustn't have",
        "didn't have to",
      ],
      correctIndex: 1,
      explanation: {
        en: "Because the thirty handouts WERE actually printed (unnecessary wasted effort, plus V3 'printed' follows the blank!), 'needn't have' is the exact match.",
        bn: "কাজটি অপ্রয়োজনীয় হলেও ইতিমধ্যেই করা হয়ে গেছে (এবং শূন্যস্থানের পরে V3 'printed' আছে), তাই 'needn't have' বসবে।",
      },
    },
    {
      id: "l28-q6",
      prompt: {
        en: "Now choose the contrast case: 'Because the teacher emailed us beforehand that the test was postponed, we ___ stay up all night revising.'",
        bn: "আগে থেকেই জানা থাকায় কাজটি করতে হয়নি—সঠিক বিকল্প বেছে নিন: 'Because the teacher emailed us beforehand that the test was postponed, we ___ stay up all night revising.'",
      },
      options: [
        "needn't have",
        "didn't need to",
        "couldn't have",
        "shouldn't have",
      ],
      correctIndex: 1,
      explanation: {
        en: "They knew in advance it wasn't necessary (and didn't stay up), plus base verb V1 'stay' follows the blank → 'didn't need to' (or 'didn't have to').",
        bn: "আগে থেকেই জানা থাকায় রাত জাগতে হয়নি (এবং পরে V1 'stay' আছে), তাই 'didn't need to' বসবে।",
      },
    },
    {
      id: "l28-q7",
      prompt: {
        en: "Express Past Regret & Criticism accurately: 'I ___ backed up the database before running that migration, and I ___ skipped the staging test!'",
        bn: "অতীতের অনুশোচনা প্রকাশে সঠিক জোড়া বেছে নিন: 'I ___ backed up the database before running that migration, and I ___ skipped the staging test!'",
      },
      options: [
        "must have / can't have",
        "should have / shouldn't have",
        "would have / needn't have",
        "should of / shouldn't of",
      ],
      correctIndex: 1,
      explanation: {
        en: "'should have + V3' regrets something you failed to do; 'shouldn't have + V3' regrets a mistake you actually made (and never write '*should of').",
        bn: "করা উচিত ছিল কিন্তু করিনি → 'should have + V3'; করা উচিত হয়নি কিন্তু করেছি → 'shouldn't have + V3'।",
      },
    },
    {
      id: "l28-q8",
      prompt: {
        en: "Distinguish 'would have' vs. 'could have' vs. 'should have': 'I ___ attended your recital last Friday, but my flight from Delhi was delayed by four hours.'",
        bn: "ইচ্ছা থাকা সত্ত্বেও পরিস্থিতির কারণে না পারা বোঝাতে কোনটি সঠিক: 'I ___ attended your recital last Friday, but my flight from Delhi was delayed by four hours.'",
      },
      options: [
        "would have",
        "must have",
        "needn't have",
        "can't have",
      ],
      correctIndex: 0,
      explanation: {
        en: "'Would have + V3' expresses past willingness/intention that was blocked by outside circumstances.",
        bn: "অতীতে করার ইচ্ছা ছিল কিন্তু বাইরের বাধায় সম্ভব হয়নি—এক্ষেত্রে 'would have + V3' বসে।",
      },
    },
    {
      id: "l28-q9",
      prompt: {
        en: "Identify the Continuous and Passive Perfect Modals accurately: 'The delivery ___ delayed by heavy fog, and the driver ___ waiting at the toll gate for an hour.'",
        bn: "Passive এবং Continuous Perfect Modal-এর সঠিক জোড়া বেছে নিন: 'The delivery ___ delayed by heavy fog, and the driver ___ waiting at the toll gate for an hour.'",
      },
      options: [
        "might have / must have",
        "might have been / must have been",
        "might be / must been",
        "must has been / might has been",
      ],
      correctIndex: 1,
      explanation: {
        en: "Passive Perfect Modal = 'Modal + have been + V3' ('might have been delayed'); Continuous Perfect Modal = 'Modal + have been + V-ing' ('must have been waiting').",
        bn: "Passive-এ 'might have been delayed' (have been + V3) এবং Continuous-এ 'must have been waiting' (have been + V-ing) বসবে।",
      },
    },
    {
      id: "l28-q10",
      prompt: {
        en: "What tone does 'could have' express in: 'You could have called to say you'd be two hours late—we were worried sick!'?",
        bn: "'You could have called to say you'd be two hours late—we were worried sick!' — এখানে 'could have' কী ভাব প্রকাশ করছে?",
      },
      options: [
        "95% positive deduction",
        "Unnecessary wasted effort",
        "Irritated reproach / criticism for not doing something simple and considerate",
        "A general childhood ability",
      ],
      correctIndex: 2,
      explanation: {
        en: "'You could have + V3' (or 'You might have + V3') is widely used to criticize someone for failing to do something easy and expected.",
        bn: "সহজ ও প্রত্যাশিত কোনো কাজ না করায় অনুযোগ বা বিরক্তি প্রকাশ করতে 'You could have + V3' ব্যবহৃত হয়।",
      },
    },
    {
      id: "l28-q11",
      prompt: {
        en: "Which sentence correctly uses 'should have + V3' to express a LOGICAL PAST EXPECTATION (not regret)?",
        bn: "অনুশোচনা নয়, বরং স্বাভাবিক সময়সূচি অনুযায়ী 'এতক্ষণে হয়ে যাওয়ার কথা' (Logical Expectation) বোঝাচ্ছে কোন বাক্যটি?",
      },
      options: [
        "I should have studied harder for the math quiz.",
        "The courier left Kolkata at 7 a.m., so the parcel should have reached Debra by now.",
        "You shouldn't have left the window open in the rain.",
        "She should have been paying attention in class.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'should have reached Debra by now' expresses a logical expectation based on normal transit time, rather than moral regret.",
        bn: "'should have reached Debra by now' = স্বাভাবিক সময় অনুযায়ী এতক্ষণে পৌঁছে যাওয়ার কথা (প্রত্যাশা)।",
      },
    },
    {
      id: "l28-q12",
      prompt: {
        en: "Spot the ONLY sentence completely free of Past & Perfect Modal errors:",
        bn: "নিচের কোন বাক্যটিতে Past ও Perfect Modal-এর কোনো ভুল নেই?",
      },
      options: [
        "You could have been injured crossing there without looking—I'd rather have waited for the green signal!",
        "She must has left early because she could finish the complex migration on her first try.",
        "He should of warned us earlier, and he mustn't have known the shortcut.",
        "We needn't to have worried because the bridge was repaired yesterday.",
      ],
      correctIndex: 0,
      explanation: {
        en: "'could have been injured' (narrow escape passive) and 'would rather have waited' (past preference) are both 100% spotless. The others contain '*must has', positive 'could' for a single tough feat, '*should of', '*mustn't have', and '*needn't to have'.",
        bn: "'could have been injured' (অল্পের জন্য রক্ষা — Passive) এবং 'would rather have waited' (অতীত পছন্দ) দুটিই সম্পূর্ণ নির্ভুল।",
      },
    },
  ],
};
