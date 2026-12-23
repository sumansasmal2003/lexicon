import { LessonContent } from "../types";

export const lesson27: LessonContent = {
  number: "27",
  slug: "modal-verbs",
  stage: "stage-3",
  cefr: "A2–B2",
  readTime: "26 min read",
  title: {
    en: "Modal Verbs — Present & Future",
    bn: "Modal Verbs — বর্তমান ও ভবিষ্যৎ ব্যবহার (Can, May, Must, Should ইত্যাদি)",
  },
  subtitle: {
    en: "Master the 5 iron laws of pure modals and every Present & Future function—ability, permission & politeness ladders, the mustn't vs. don't have to split, urgent warnings (had better), present/future logical deduction, and high-yield idioms.",
    bn: "Pure Modal-এর ৫টি কঠোর নিয়ম এবং বর্তমান ও ভবিষ্যতের সকল ব্যবহার সম্পূর্ণ শিখুন—সামর্থ্য, অনুমতি ও ভদ্রতার স্তর, mustn't বনাম don't have to-এর পার্থক্য, জরুরি সতর্কতা (had better), যৌক্তিক অনুমান এবং গুরুত্বপূর্ণ Modal বাগধারাসহ।",
  },
  sections: [
    {
      id: "five-iron-laws-of-modals",
      heading: {
        en: "1. What Are Modal Verbs? The 5 Iron Laws (Pure Modals vs. Semi-Modals)",
        bn: "১. Modal Verb কী? Pure Modal-এর ৫টি অকাট্য নিয়ম (Pure বনাম Semi-Modal)",
      },
      body: {
        en: "Modal Verbs are special auxiliary verbs that express the speaker's attitude toward an action—ability, permission, obligation, advice, possibility, or certainty—rather than a raw fact. English has 9 Pure Modals (can, could, may, might, must, shall, should, will, would) plus essential Semi-Modals (have to, ought to, be able to, need to, had better, be allowed to) that fill tense gaps where pure modals cannot go.",
        bn: "Modal Verb হলো বিশেষ ধরনের Auxiliary Verb যা কোনো কাজের প্রতি বক্তার মনোভাব—সামর্থ্য, অনুমতি, বাধ্যবাধকতা, উপদেশ, সম্ভাবনা বা নিশ্চয়তা—প্রকাশ করে। ইংরেজিতে ৯টি Pure Modal (can, could, may, might, must, shall, should, will, would) রয়েছে, আর যেখানে এগুলো সব Tense-এ বসতে পারে না সেখানে Semi-Modal (have to, be able to, ought to, had better) শূন্যস্থান পূরণ করে।",
      },
      formula: "Subject + PURE MODAL + Base Verb (V1)   —   NO '-s', NO 'to', NO 'do/does/did', NO double modals!",
      table: {
        caption: {
          en: "The 5 Iron Laws of Pure Modal Verbs",
          bn: "Pure Modal Verb-এর ৫টি অলঙ্ঘনীয় নিয়ম",
        },
        headers: [
          { en: "Iron Law", bn: "মূল নিয়ম" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          [
            { en: "1. NEVER add '-s' for He/She/It", bn: "১. He/She/It-এর সাথে কখনো '-s' বসে না" },
            "*She cans swim. · *He musts go.",
            "She can swim. · He must go.",
          ],
          [
            { en: "2. ALWAYS followed by Bare V1 (NO 'to'!)", bn: "২. পরে সর্বদা 'to' ছাড়া V1 বসে" },
            "*You should to rest. · *He can goes.",
            "You should rest. · He can go. (Exception: Semi-modal 'ought TO' & 'have TO' take 'to'!)",
          ],
          [
            { en: "3. NO 'do / does / did' in Negatives or Questions", bn: "৩. প্রশ্ন বা না-বাচকে 'do/does/did' বসে না" },
            "*Do you can drive? · *I don't must wait.",
            "Can you drive? · I must not wait. (Contrast Semi-modal 'have to': 'Do you have to go?')",
          ],
          [
            { en: "4. NEVER Stack Two Pure Modals!", bn: "৪. দুটি Pure Modal পাশাপাশি বসে না!" },
            "*She will can finish. · *We will must pay.",
            "She will be able to finish. · We will have to pay. (Swap the 2nd modal for a Semi-Modal!)",
          ],
          [
            { en: "5. NO Infinitive, '-ing', or V3 Forms", bn: "৫. এদের to-Infinitive, -ing বা V3 হয় না" },
            "*I want to can code. · *musting / *canned",
            "I want to be able to code. · having to work late",
          ],
        ],
      },
      note: {
        en: "Scope Note: This lesson masters every PRESENT & FUTURE use of modals. Past modals and Perfect Modals ('must have gone', 'should have studied', 'couldn't have been') get their own dedicated deep dive in Lesson 28!",
        bn: "নোট: এই পাঠে Modal-এর বর্তমান ও ভবিষ্যৎ ব্যবহার সম্পূর্ণ শেখা হবে; আর Past ও Perfect Modal ('must have', 'should have', 'could have') বিস্তারিত থাকবে পাঠ ২৮-এ।",
      },
    },
    {
      id: "ability-present-and-future",
      heading: {
        en: "2. Ability & Capability: 'Can' vs. 'Be Able To' (Present & Future)",
        bn: "২. সামর্থ্য ও দক্ষতা: 'Can' বনাম 'Be Able To' (বর্তমান ও ভবিষ্যৎ)",
      },
      body: {
        en: "For present skills and capabilities, 'can' is far more natural and crisp than 'am/is/are able to'. However, because 'can' has NO future, infinitive, or perfect form, 'be able to' steps in whenever you need Future ability ('will be able to'), Present Perfect ('have been able to'), or an infinitive ('to be able to').",
        bn: "বর্তমানের দক্ষতা বা সামর্থ্য বোঝাতে 'can' সবচেয়ে স্বাভাবিক। তবে 'can'-এর কোনো Future, Perfect বা Infinitive রূপ না থাকায় সেসব ক্ষেত্রে 'be able to' ব্যবহার করতে হয়।",
      },
      table: {
        caption: {
          en: "Choosing Between 'Can' and 'Be Able To' in Present & Future",
          bn: "বর্তমান ও ভবিষ্যতে 'Can' বনাম 'Be Able To'-এর সঠিক প্রয়োগ",
        },
        headers: [
          { en: "Situation", bn: "পরিস্থিতি" },
          { en: "Best Choice", bn: "সঠিক পছন্দ" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. General Present Skill / Ability", bn: "১. বর্তমানের সাধারণ দক্ষতা" },
            "can / cannot (can't)",
            "Riya can speak three languages. · Can you debug this API?",
          ],
          [
            { en: "2. Present Sense & Mental Verbs (see, hear, smell, feel, taste, remember, understand)", bn: "২. ইন্দ্রিয় ও মানসিক Verb-এর সাথে (এখনই অনুভব করা)" },
            "can + Sense Verb (Instead of Present Continuous!)",
            "I can smell fresh rain outside. (NOT *I am smelling fresh rain) · Can you hear the train whistle?",
          ],
          [
            { en: "3. Present Decision About a Future Arrangement", bn: "৩. ভবিষ্যৎ সূচি নিয়ে এখন নেওয়া সিদ্ধান্ত" },
            "can (completely natural for arranged future!)",
            "I'm free tomorrow, so I can meet you at 4 p.m. · We can review the draft next Monday.",
          ],
          [
            { en: "4. True Future Ability / Overcoming a Future Hurdle", bn: "৪. ভবিষ্যতে অর্জিত সামর্থ্য (True Future)" },
            "will be able to (NEVER *will can!)",
            "After completing Stage 3, you will be able to choose any tense effortlessly. · Once the bridge opens, commuters will be able to save 30 minutes.",
          ],
          [
            { en: "5. Formal Present Ability / After Modals, 'to', or 'have'", bn: "৫. ফর্মাল বর্তমান বা অন্য Modal/to/have-এর পরে" },
            "am/is/are able to · might be able to · have been able to",
            "We are unable to process your request right now. · I haven't been able to reach Kabir since noon. · She might be able to join us later.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Soon I will can speak fluent English, and right now I am hearing birds singing outside.",
          correct: "Soon I will be able to speak fluent English, and right now I can hear birds singing outside.",
          explanation: {
            en: "1) Never stack 'will' + 'can' → use 'will be able to'. 2) With involuntary perception verbs ('see', 'hear', 'smell'), use 'can + V1' rather than Present Continuous.",
            bn: "১) '*will can' অশুদ্ধ—বসবে 'will be able to'। ২) অনিচ্ছাকৃত ইন্দ্রিয়ক্রিয়া ('hear', 'see', 'smell')-এ Present Continuous নয়, 'can hear' বসে।",
          },
        },
      ],
    },
    {
      id: "permission-requests-and-offers",
      heading: {
        en: "3. Permission, Requests & Offers: The Politeness Ladder",
        bn: "৩. অনুমতি, অনুরোধ ও প্রস্তাব: ভদ্রতার স্তরবিন্যাস (Politeness Ladder)",
      },
      body: {
        en: "English signals social distance and politeness directly through modal choice. Climbing from 'Can' → 'Could' → 'May' → 'Would' softens your tone without changing the core action. Pay sharp attention to the classic reply trap: NEVER grant permission with 'could'!",
        bn: "ইংরেজিতে ভদ্রতা ও আনুষ্ঠানিকতা সরাসরি Modal নির্বাচনের মাধ্যমে প্রকাশ পায়। 'Can' থেকে 'Could / May / Would'-এর দিকে গেলে অনুরোধ আরও নম্র ও শালীন হয়। তবে অনুমতি দেওয়ার উত্তরে কখনো 'could' বসানো যাবে না!",
      },
      table: {
        caption: {
          en: "Politeness Ladder for Permission, Requests, Offers & Suggestions",
          bn: "অনুমতি, অনুরোধ, প্রস্তাব ও পরামর্শে Modal-এর স্তরবিন্যাস",
        },
        headers: [
          { en: "Function", bn: "কাজ" },
          { en: "Casual → Polite → Formal Scale", bn: "সাধারণ → ভদ্র → আনুষ্ঠানিক ক্রম" },
          { en: "Examples & Crucial Rules", bn: "উদাহরণ ও জরুরি নিয়ম" },
        ],
        rows: [
          [
            { en: "1. Asking Permission", bn: "১. অনুমতি চাওয়া" },
            "Can I ...? → Could I ...? → May I ...? → Might I ...? (very formal)",
            "Can I borrow your charger? (friend) · Could I leave ten minutes early? (polite) · May I come in, sir? (formal/respectful)",
          ],
          [
            { en: "2. Giving / Refusing Permission", bn: "২. অনুমতি দেওয়া বা প্রত্যাখ্যান" },
            "ONLY use: can / may / can't / may not / be allowed to (NEVER 'could'!)",
            "Q: 'Could I use your pen?' → A: 'Yes, of course you can!' (NEVER *Yes, you could!) · 'Visitors may not photograph inside the gallery.' · 'You are allowed to bring a water bottle.'",
          ],
          [
            { en: "3. Making Requests", bn: "৩. অনুরোধ করা" },
            "Can you / Will you ...? → Could you / Would you ...? → Would you mind + V-ing?",
            "Can you pass the notebook? · Could you please double-check this line? · Would you mind lowering the volume? (Note: 'No, not at all!' = YES, I'll happily do it!)",
          ],
          [
            { en: "4. Making Offers", bn: "৪. সাহায্যের প্রস্তাব দেওয়া" },
            "I'll + V1 · Can I + V1? · Shall I + V1? · Would you like + Noun / to-V1?",
            "I'll carry that box for you. · Shall I make some tea? · Would you like me to review your draft?",
          ],
          [
            { en: "5. Suggestions & Invitations", bn: "৫. যৌথ পরামর্শ ও আমন্ত্রণ" },
            "Shall we + V1? · We could + V1 · Would you like to + V1?",
            "Shall we start Lesson 28 tomorrow? · We could take the morning express instead. · Would you like to join us for lunch?",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Q: 'Could I open the window?' — A: 'Yes, you could.'  |  'Would you mind to close the door?'",
          correct: "Q: 'Could I open the window?' — A: 'Yes, of course you can (or: you may).'  |  'Would you mind closing the door?'",
          explanation: {
            en: "1) 'Could' works to ASK polite permission, but NEVER to GRANT it—reply with 'can' or 'may'. 2) 'Would you mind' ALWAYS takes a Gerund ('closing'), never 'to + V1'.",
            bn: "১) অনুমতি চাইতে 'Could I...?' বসলেও অনুমতি দেওয়ার উত্তরে সবসময় 'Yes, you can / may' বসে। ২) 'Would you mind'-এর পরে সর্বদা V-ing ('closing') বসে।",
          },
        },
      ],
    },
    {
      id: "obligation-and-prohibition",
      heading: {
        en: "4. Obligation, Necessity & Prohibition: 'Must' vs. 'Have To' & The Critical Negative Split",
        bn: "৪. বাধ্যবাধকতা, প্রয়োজনীয়তা ও নিষেধাজ্ঞা: 'Must' বনাম 'Have To' এবং না-বাচক বিভাজন",
      },
      body: {
        en: "In positive sentences, 'must' and 'have to' are close cousins—'must' expresses INTERNAL conviction or the speaker's direct authority, while 'have to' expresses EXTERNAL rules, laws, or circumstances. In NEGATIVE sentences, however, their meanings split 180 degrees apart! Mixing up 'mustn't' and 'don't have to' is one of the highest-risk mistakes in English.",
        bn: "হ্যাঁ-বাচক বাক্যে 'must' (বক্তার নিজের তাগিদ বা সরাসরি কর্তৃত্ব) এবং 'have to' (বাইরের নিয়ম বা পরিস্থিতির চাপ) কাছাকাছি অর্থ দেয়। কিন্তু না-বাচক বাক্যে এদের অর্থ সম্পূর্ণ বদলে যায়! 'mustn't' মানে কঠোর নিষেধ, আর 'don't have to' মানে কোনো বাধ্যবাধকতা নেই (ঐচ্ছিক)।",
      },
      formula: "MUSTN'T = FORBIDDEN (নিষিদ্ধ — Do NOT do it!)   ≠   DON'T HAVE TO / NEEDN'T = OPTIONAL (প্রয়োজন নেই — Do it only if you want!)",
      table: {
        caption: {
          en: "Complete Positive & Negative Obligation Matrix",
          bn: "হ্যাঁ-বাচক ও না-বাচক বাধ্যবাধকতার সম্পূর্ণ ছক",
        },
        headers: [
          { en: "Form", bn: "রূপ" },
          { en: "Exact Meaning & Source", bn: "সঠিক অর্থ ও উৎস" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            "must + V1",
            { en: "1) Internal feeling / speaker's urgency  2) Written official signs/rules  3) Warm emphatic recommendation", bn: "১) নিজের ভেতরের তাগিদ  ২) লিখিত সরকারি নির্দেশ  ৩) আন্তরিক সুপারিশ" },
            "I must call my grandmother tonight. · Candidates must carry a photo ID. · You must try Medinipur's sweet curd!",
          ],
          [
            "have to / have got to + V1",
            { en: "External obligation (law, boss, exam, schedule) — works in ALL tenses (Future: 'will have to')", bn: "বাইরের নিয়ম বা পরিস্থিতি (ভবিষ্যতে 'will have to' বসে)" },
            "We have to wear helmets on the highway. · Tomorrow she will have to submit the final build. (NOT *will must!)",
          ],
          [
            "must not (mustn't) + V1",
            { en: "STRICT PROHIBITION — it is wrong, dangerous, or forbidden to do this!", bn: "কঠোর নিষেধাজ্ঞা — এটি করা একেবারেই বারণ!" },
            "You mustn't share your OTP with anyone. · Students must not bring phones into the lab.",
          ],
          [
            "don't / doesn't have to + V1",
            { en: "ABSENCE OF OBLIGATION — not necessary, completely optional!", bn: "কোনো বাধ্যবাধকতা নেই — না করলেও চলবে (ঐচ্ছিক)" },
            "Tomorrow is Sunday, so I don't have to wake up at 6 a.m. · You don't have to pay extra for dark mode.",
          ],
          [
            "needn't + V1  vs.  don't need to + V1",
            { en: "Both mean 'no obligation' (identical to 'don't have to'). Watch syntax: Modal 'needn't' takes NO 'to'; Main Verb 'don't need' MUST take 'to'!", bn: "দুটোই 'প্রয়োজন নেই' বোঝায়। সতর্কতা: 'needn't'-এর পরে 'to' বসে না, আর 'don't need'-এর পরে 'to' আবশ্যিক!" },
            "Modal: 'You needn't hurry.' / 'Need I bring a printout?' (formal/UK)  ||  Main Verb: 'You don't need to hurry.' / 'Do I need to bring a printout?'",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Entry to the museum is free, so visitors mustn't buy a ticket. · You needn't to worry.",
          correct: "Entry to the museum is free, so visitors don't have to (or: needn't) buy a ticket. · You needn't worry (or: don't need to worry).",
          explanation: {
            en: "Saying 'visitors mustn't buy a ticket' sounds as if buying a ticket is illegal! Use 'don't have to / needn't' for 'not necessary'. And drop 'to' right after modal 'needn't'.",
            bn: "বিনামূল্যে প্রবেশে 'mustn't' বললে মনে হয় টিকিট কেনা অপরাধ! এখানে 'প্রয়োজন নেই' অর্থে 'don't have to / needn't' বসবে। আর 'needn't'-এর পরে 'to' বসে না।",
          },
        },
      ],
    },
    {
      id: "advice-duty-and-warnings",
      heading: {
        en: "5. Advice, Moral Duty & Urgent Warnings: 'Should' vs. 'Ought To' vs. 'Had Better'",
        bn: "৫. উপদেশ, নৈতিক দায়িত্ব ও জরুরি সতর্কতা: 'Should' বনাম 'Ought To' বনাম 'Had Better'",
      },
      body: {
        en: "All three recommend the right course of action, yet their strength and grammar differ sharply. Remember: 'had better' looks past ('had') on paper, yet it ALWAYS refers to PRESENT or FUTURE—never the past!",
        bn: "তিনটিই সঠিক কাজ করার পরামর্শ দেয়, কিন্তু তাদের জোর ও ব্যাকরণগত গঠন আলাদা। মনে রাখবেন: 'had better' দেখতে Past মনে হলেও এটি সর্বদা বর্তমান বা ভবিষ্যতের জরুরি সতর্কতা বোঝায়!",
      },
      table: {
        caption: {
          en: "Comparing Should, Ought To & Had Better",
          bn: "Should, Ought To এবং Had Better-এর তুলনামূলক ছক",
        },
        headers: [
          { en: "Modal", bn: "Modal" },
          { en: "Tone & Exact Use", bn: "ভাব ও সঠিক ব্যবহার" },
          { en: "Affirmative, Negative & Question Forms", bn: "হ্যাঁ-বাচক, না-বাচক ও প্রশ্ন" },
        ],
        rows: [
          [
            "should + V1",
            { en: "General advice, opinion, mild duty, or logical expectation (most common in all registers)", bn: "সাধারণ উপদেশ, মতামত ও স্বাভাবিক প্রত্যাশা (সবচেয়ে প্রচলিত)" },
            "You should back up your database daily. · You shouldn't skip warm-ups. · Should we deploy tonight?",
          ],
          [
            "ought to + V1",
            { en: "Moral duty, social obligation, or principled advice (slightly stronger/more formal than 'should'; MUST keep 'to'!)", bn: "নৈতিক কর্তব্য ও আদর্শগত উপদেশ ('to' বাধ্যতামূলক!)" },
            "We ought to respect public heritage. · Neg: You ought not to (oughtn't to) interrupt elders. · Q: Ought we to inform him? (Rare — 'Should we...?' is preferred!)",
          ],
          [
            "had better ('d better) + V1",
            { en: "URGENT advice for a SPECIFIC present/future situation — warns of a BAD CONSEQUENCE if ignored! (NO 'to'!)", bn: "নির্দিষ্ট পরিস্থিতিতে জরুরি সতর্কতা — না মানলে ক্ষতি বা বিপদ হবে! ('to' বসে না!)" },
            "The sky is turning black—we'd better leave right now (or we'll get soaked!). · Neg: You'd better NOT forget your admit card! (NEVER *hadn't better!)",
          ],
          [
            "be supposed to + V1",
            { en: "Rules, scheduled duties, or widely held expectations", bn: "নিয়ম, নির্ধারিত দায়িত্ব বা প্রচলিত প্রত্যাশা" },
            "You're supposed to switch off lights before leaving. · The seminar is supposed to start at 10 a.m.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "You had better to leave early, and you hadn't better ignore that warning. · We ought respect our teachers.",
          correct: "You had better leave early, and you had better not ignore that warning. · We ought to respect our teachers.",
          explanation: {
            en: "1) 'Had better' takes BARE V1 ('leave') and negates as 'had better NOT + V1'. 2) 'Ought' ALWAYS requires 'to' before a verb ('ought to respect').",
            bn: "১) 'Had better'-এর পরে 'to' বসে না এবং না-বাচক রূপ হলো 'had better NOT + V1'। ২) 'Ought'-এর সাথে সবসময় 'to' বসে ('ought to respect')।",
          },
        },
      ],
    },
    {
      id: "certainty-deduction-and-possibility",
      heading: {
        en: "6. Logical Deduction & Possibility Spectrum (Present & Future)",
        bn: "৬. বর্তমান ও ভবিষ্যতের যৌক্তিক অনুমান ও সম্ভাবনার স্তর (99% → 0%)",
      },
      body: {
        en: "Modals also express HOW CERTAIN the speaker is about a present situation or future outcome based on clues and evidence. Master two crucial traps here: (1) The logical opposite of deduction 'must' is 'CAN'T' (NEVER '*mustn't'!), and (2) For a specific single future possibility, use 'may / might / could'—NEVER 'can'!",
        bn: "প্রমাণ বা যুক্তির ভিত্তিতে কোনো বর্তমান বা ভবিষ্যৎ ঘটনা কতটা নিশ্চিত তা প্রকাশ করতেও Modal বসে। দুটি বড় ফাঁদ মনে রাখুন: (১) যৌক্তিক নিশ্চয়তা 'must'-এর বিপরীত হলো 'can't' (কখনো '*mustn't' নয়!), এবং (২) নির্দিষ্ট একটি ভবিষ্যৎ সম্ভাবনায় 'may / might / could' বসে, 'can' নয়!",
      },
      formula: "95%+ Positive Deduction: MUST + V1 / be V-ing   ||   30–50% Possibility: MAY / MIGHT / COULD + V1 / be V-ing   ||   99% Negative Deduction: CAN'T + V1 / be V-ing",
      table: {
        caption: {
          en: "The Complete Present & Future Certainty Scale",
          bn: "বর্তমান ও ভবিষ্যতের নিশ্চয়তা ও সম্ভাবনার সম্পূর্ণ স্কেল",
        },
        headers: [
          { en: "Certainty Level", bn: "নিশ্চয়তার মাত্রা" },
          { en: "Modal(s)", bn: "Modal" },
          { en: "Examples (Simple & Continuous)", bn: "উদাহরণ (Simple ও Continuous)" },
        ],
        rows: [
          [
            { en: "95%+ Logical Certainty (Positive)", bn: "৯৫%+ যৌক্তিক নিশ্চয়তা (হ্যাঁ-বাচক)" },
            "must + V1 / must be + V-ing",
            "He has been coding since 6 a.m.—he must be exhausted! · Look at the studio light; Riya must be working late.",
          ],
          [
            { en: "75–85% Strong Expectation", bn: "৭৫–৮৫% জোরালো প্রত্যাশা" },
            "should / ought to + V1",
            "The parcel left Kolkata at dawn, so it should reach Debra by noon. · That fix ought to solve the crash.",
          ],
          [
            { en: "40–50% Open Possibility", bn: "৪০–৫০% বাস্তব সম্ভাবনা" },
            "may / may not + V1 / be V-ing",
            "Take an umbrella—it may rain this evening. · She may not know the revised timetable yet.",
          ],
          [
            { en: "25–40% Slightly Less Certain / Tentative", bn: "২৫–৪০% অপেক্ষাকৃত কম সম্ভাবনা" },
            "might / could + V1 / be V-ing  (Neg: might not — NOT 'couldn't'!)",
            "Where is Kabir? He might be waiting at Gate 2. · Prices could rise before Diwali. · He might not attend.",
          ],
          [
            { en: "General / Theoretical Possibility ONLY", bn: "কেবল সাধারণ বা তাত্ত্বিক সম্ভাবনা" },
            "can + V1 (General facts ONLY — NOT specific future!)",
            "Summers in Paschim Medinipur can reach 43°C. (= Sometimes they do!) · Lightning can strike twice.",
          ],
          [
            { en: "99% Logical Impossibility (Negative Deduction)", bn: "৯৯% যৌক্তিক অসম্ভাব্যতা (না-বাচক)" },
            "can't / couldn't + V1 / be V-ing  (NEVER 'mustn't'!)",
            "That can't be Aarav at the door—he's in Bengaluru this week! · You just ate a full lunch; you can't be hungry already!",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "That knock mustn't be the postman—it's Sunday!  |  Look at the dark clouds—it can rain tonight.",
          correct: "That knock can't be the postman—it's Sunday!  |  Look at the dark clouds—it may / might / could rain tonight.",
          explanation: {
            en: "1) For negative logical deduction ('It is impossible that...'), ALWAYS use 'can't', never 'mustn't'. 2) For a specific future possibility ('tonight'), use 'may / might / could' (never 'can', which only states general recurring possibilities).",
            bn: "১) যুক্তি দিয়ে অসম্ভব বোঝাতে কখনো 'mustn't' নয়, সবসময় 'can't' বসে। ২) নির্দিষ্ট আজ রাতের সম্ভাবনায় 'can' নয়, 'may / might / could' বসবে।",
          },
        },
        {
          incorrect: "Watch 'may not / might not' vs. 'couldn't'!",
          correct: "'He might not be at home' (= Maybe he is not at home: 50% uncertainty)  VS.  'He couldn't / can't be at home' (= It is IMPOSSIBLE for him to be at home: 99% certainty!).",
          explanation: {
            en: "While positive 'could' and 'might' have similar possibility strength, negative 'couldn't' jumps to 99% impossibility—so use 'might not / may not' for uncertainty!",
            bn: "হ্যাঁ-বাচক 'could' ও 'might' কাছাকাছি হলেও না-বাচক 'couldn't' মানে 'অসম্ভব'; তাই 'হয়তো না' বোঝাতে 'may not / might not' ব্যবহার করুন।",
          },
        },
      ],
    },
    {
      id: "modal-idioms-and-audit",
      heading: {
        en: "7. High-Value Present/Future Modal Idioms ('Would Rather', 'May As Well', 'Dare')",
        bn: "৭. গুরুত্বপূর্ণ Modal বাগধারা ('Would Rather', 'May As Well' এবং 'Dare')",
      },
      body: {
        en: "Three expressive modal idioms appear constantly in real conversation, essays, and competitive exams. Notice how each controls verb form cleanly:",
        bn: "বাস্তব কথোপকথন ও পরীক্ষায় অত্যন্ত জনপ্রিয় ৩টি Modal কাঠামো এখানে জেনে নিন:",
      },
      table: {
        caption: {
          en: "3 Essential Present/Future Modal Idioms",
          bn: "৩টি গুরুত্বপূর্ণ Modal কাঠামো ও তাদের নিয়ম",
        },
        headers: [
          { en: "Expression", bn: "কাঠামো" },
          { en: "Exact Formula & Meaning", bn: "নির্ভুল সূত্র ও অর্থ" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            "would rather ('d rather) — Same Subject",
            { en: "S + would rather + (not) + V1 (+ than + V1)  — NO 'to'!", bn: "পছন্দ করা (একই Subject): 'to' ছাড়া V1 বসে" },
            "I'd rather walk than wait for a crowded bus. · She'd rather not discuss it today. (NOT *would rather to walk!)",
          ],
          [
            "would rather — Different Subject (Preview)",
            { en: "S1 + would rather + S2 + PAST SIMPLE (V2) (for present/future preference!)", bn: "ভিন্ন Subject-এর ক্ষেত্রে বর্তমান/ভবিষ্যৎ পছন্দেও Past Simple (V2) বসে!" },
            "I'd rather you stayed home tonight. · She'd rather he didn't drive in heavy fog.",
          ],
          [
            "may / might as well + V1",
            { en: "Suggests doing something because there is no better alternative or nothing to lose", bn: "ভালো বিকল্প না থাকায় কাজটি করাই ভালো ('বরং এটাই করি')" },
            "The bus is delayed by an hour—we might as well walk to the station. · Since you're already up, you may as well have tea.",
          ],
          [
            "dare (Semi-Modal vs. Main Verb)",
            { en: "Modal (questions/negatives/idioms — NO 'to', NO '-s'): 'How dare you!' / 'He daren't speak.'  ||  Main Verb (takes 'do' + 'to'): 'She doesn't dare (to) jump.'", bn: "Modal হিসেবে 'to' ও '-s' ছাড়া ('How dare he!'), আর Main Verb হিসেবে 'does/doesn't dare (to)' বসে" },
            "How dare you open my private folder! · Nobody dared (to) challenge the decision.",
          ],
        ],
      },
      note: {
        en: "Watch 'would rather' vs. 'would prefer': 'I would rather STAY home' (bare V1, followed by 'than')  VS.  'I would prefer TO STAY home' ('to + V1', followed by 'rather than').",
        bn: "পার্থক্য মনে রাখুন: 'would rather' + bare V1 ('would rather read than watch TV'), আর 'would prefer' + to-V1 ('would prefer to read rather than watch TV')।",
      },
    },
  ],
  drill: [
    {
      id: "l27-q1",
      prompt: {
        en: "Fix the Double Modal error: 'Once you finish this module, you ___ spot tense shifts automatically, and tomorrow we ___ revise the remaining clauses.'",
        bn: "Double Modal-এর ভুল এড়িয়ে সঠিক জোড়া বেছে নিন: 'Once you finish this module, you ___ spot tense shifts automatically, and tomorrow we ___ revise the remaining clauses.'",
      },
      options: [
        "will can / will must",
        "will be able to / will have to",
        "will able to / must will",
        "can will / have to will",
      ],
      correctIndex: 1,
      explanation: {
        en: "Never stack two pure modals (*will can / *will must). Replace the second modal with a semi-modal: 'will be able to' and 'will have to'.",
        bn: "দুটি Pure Modal পাশাপাশি বসে না—তাই ভবিষ্যতে 'will be able to' এবং 'will have to' ব্যবহার করতে হয়।",
      },
    },
    {
      id: "l27-q2",
      prompt: {
        en: "Master the #1 Negative Obligation Split: 'Entry to the science exhibition is free, so students ___ buy a pass, but they ___ touch the delicate lenses.'",
        bn: "অর্থ বুঝে 'don't have to' এবং 'mustn't'-এর সঠিক জোড়া বেছে নিন: 'Entry to the science exhibition is free, so students ___ buy a pass, but they ___ touch the delicate lenses.'",
      },
      options: [
        "mustn't / don't have to",
        "don't have to / mustn't",
        "mustn't / needn't",
        "don't have to / don't have to",
      ],
      correctIndex: 1,
      explanation: {
        en: "Free entry = no obligation ('don't have to buy'); fragile lenses = strict prohibition ('mustn't touch').",
        bn: "প্রবেশ বিনামূল্যে অর্থাৎ কেনার বাধ্যবাধকতা নেই ('don't have to'), আর লেন্স স্পর্শ করা কঠোরভাবে নিষিদ্ধ ('mustn't')।",
      },
    },
    {
      id: "l27-q3",
      prompt: {
        en: "Choose the ONLY grammatically correct way to grant polite permission after: 'Could I borrow your umbrella for ten minutes?'",
        bn: "'Could I borrow your umbrella for ten minutes?' — এর উত্তরে অনুমতি দেওয়ার সঠিক ইংরেজি কোনটি?",
      },
      options: [
        "Yes, of course you could!",
        "Yes, of course you can!",
        "Yes, you might have!",
        "Yes, you will could!",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Could' is polite for ASKING permission, but NEVER use 'could' to GRANT permission—reply with 'can' or 'may'.",
        bn: "অনুমতি চাইতে 'Could I...?' ব্যবহৃত হলেও অনুমতি দেওয়ার উত্তরে সবসময় 'can' বা 'may' বসে ('Yes, you can!')।",
      },
    },
    {
      id: "l27-q4",
      prompt: {
        en: "Choose the right modal for NEGATIVE LOGICAL DEDUCTION: 'The bakery closed at 8 p.m. and it's 11 p.m. now—the lights ___ still be on for customers!'",
        bn: "যৌক্তিক অসম্ভাব্যতা (Negative Deduction) বোঝাতে কোন Modal বসবে: 'The bakery closed at 8 p.m. and it's 11 p.m. now—the lights ___ still be on for customers!'",
      },
      options: [
        "mustn't",
        "can't",
        "needn't",
        "shouldn't have",
      ],
      correctIndex: 1,
      explanation: {
        en: "The logical opposite of deduction 'must' (95% sure it IS true) is 'can't' (99% sure it is IMPOSSIBLE)—NEVER 'mustn't'!",
        bn: "যৌক্তিক অনুমানের না-বাচক রূপ সবসময় 'can't' হয়, কখনো 'mustn't' নয়! ('mustn't' কেবল নিষেধাজ্ঞা বোঝায়।)",
      },
    },
    {
      id: "l27-q5",
      prompt: {
        en: "Spot the ONLY grammatically spotless sentence using 'had better' and 'ought to':",
        bn: "'Had better' এবং 'ought to'-এর সম্পূর্ণ নির্ভুল ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "You had better to carry a raincoat, and you hadn't better miss the last bus.",
        "We ought help our neighbors whenever we can.",
        "You'd better not ignore that warning light, and we ought to check the engine now.",
        "You had better not to forget your keys before leaving.",
      ],
      correctIndex: 2,
      explanation: {
        en: "'Had better' takes bare V1 and negates as 'had better NOT + V1' ('You'd better not ignore'), while 'ought' ALWAYS takes 'to' ('ought to check').",
        bn: "'Had better'-এর না-বাচক রূপ 'had better not + V1' ('to' ছাড়া), আর 'ought'-এর পরে সর্বদা 'to' ('ought to check') বসে।",
      },
    },
    {
      id: "l27-q6",
      prompt: {
        en: "Distinguish Specific Future Possibility vs. General Possibility: 'Summers here ___ be fiercely humid, and looking at the forecast, a thunderstorm ___ hit tonight.'",
        bn: "সাধারণ সম্ভাবনা বনাম নির্দিষ্ট আজ রাতের সম্ভাবনার সঠিক জোড়া বেছে নিন: 'Summers here ___ be fiercely humid, and looking at the forecast, a thunderstorm ___ hit tonight.'",
      },
      options: [
        "may / can",
        "can / might",
        "must / can",
        "can / can",
      ],
      correctIndex: 1,
      explanation: {
        en: "Use 'can' for general recurring facts ('Summers can be humid'), and 'may / might / could' for a specific single future event ('might hit tonight')—never 'can' for specific future predictions!",
        bn: "সাধারণ পুনরাবৃত্ত সত্যে 'can' ('Summers can be humid'), কিন্তু নির্দিষ্ট আজ রাতের সম্ভাবনায় 'may / might / could' বসে ('can' নয়)।",
      },
    },
    {
      id: "l27-q7",
      prompt: {
        en: "Compare 'needn't' (Modal) vs. 'don't need' (Main Verb): Which pair is completely correct?",
        bn: "Modal 'needn't' এবং Main Verb 'don't need'-এর সম্পূর্ণ সঠিক জোড়া কোনটি?",
      },
      options: [
        "You needn't to print the ticket.  /  You don't need print the ticket.",
        "You needn't print the ticket.  /  You don't need to print the ticket.",
        "You don't needn't print the ticket.  /  You need not to print it.",
        "Need you to print the ticket?  /  Do you needn't print it?",
      ],
      correctIndex: 1,
      explanation: {
        en: "Modal 'needn't' takes bare V1 (NO 'to'), whereas main verb 'don't need' requires 'to + V1'.",
        bn: "Modal 'needn't'-এর পরে 'to' বসে না ('needn't print'), আর Main Verb 'don't need'-এর পরে 'to' আবশ্যিক ('don't need to print')।",
      },
    },
    {
      id: "l27-q8",
      prompt: {
        en: "Someone politely asks: 'Would you mind turning off the fan?' — You are HAPPY to turn it off. Which reply is natural and polite?",
        bn: "কেউ ভদ্রভাবে বলল: 'Would you mind turning off the fan?' — আপনি সানন্দে ফ্যানটা বন্ধ করতে রাজি। সঠিক উত্তর কী হবে?",
      },
      options: [
        "Yes, I mind!",
        "No, not at all—I'll switch it off right now.",
        "Yes, please!",
        "I wouldn't mind to turn it off.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Do/Would you mind...?' literally asks 'Does it bother you?'. So saying 'No, not at all!' means 'It doesn't bother me—I'm happy to do it!'",
        bn: "'Would you mind...?' মানে 'আপনার কি কোনো আপত্তি আছে?'—তাই সানন্দে রাজি হলে 'No, not at all!' (= কোনো আপত্তি নেই) বলতে হয়।",
      },
    },
    {
      id: "l27-q9",
      prompt: {
        en: "Choose the sentence using Continuous Present Deduction accurately:",
        bn: "বর্তমানে কোনো কাজ 'নিশ্চয়ই চলছে' এমন যৌক্তিক অনুমান (Continuous Deduction) কোন বাক্যটিতে সঠিক?",
      },
      options: [
        "All the lights in Kabir's room are off at 1 a.m.; he must be sleeping.",
        "All the lights in Kabir's room are off at 1 a.m.; he must sleeping.",
        "All the lights in Kabir's room are off at 1 a.m.; he can't be sleep.",
        "All the lights in Kabir's room are off at 1 a.m.; he must to be sleeping.",
      ],
      correctIndex: 0,
      explanation: {
        en: "Follow the formula: 'Modal + be + V-ing' ('must be sleeping', 'might be waiting', 'can't be working').",
        bn: "বর্তমানের চলমান অনুমানে সঠিক গঠন: 'Modal + be + V-ing' ('must be sleeping')।",
      },
    },
    {
      id: "l27-q10",
      prompt: {
        en: "Contrast 'would rather' (Same Subject vs. Different Subject): 'I'd rather ___ by train tonight, and I'd rather you ___ anyone about the surprise yet.'",
        bn: "একই Subject ও ভিন্ন Subject-এ 'would rather'-এর সঠিক জোড়া বেছে নিন: 'I'd rather ___ by train tonight, and I'd rather you ___ anyone about the surprise yet.'",
      },
      options: [
        "to travel / don't tell",
        "travel / didn't tell",
        "travel / don't tell",
        "traveling / didn't tell",
      ],
      correctIndex: 1,
      explanation: {
        en: "Same subject takes bare V1 ('would rather travel'); different subject ('you') takes Past Simple ('didn't tell') even for a present/future preference!",
        bn: "একই Subject-এ bare V1 ('travel'), কিন্তু ভিন্ন Subject ('you') থাকলে বর্তমান/ভবিষ্যৎ পছন্দেও Past Simple ('didn't tell') বসে।",
      },
    },
    {
      id: "l27-q11",
      prompt: {
        en: "Distinguish 'might not' vs. 'couldn't': 'Riya ___ join us tonight because she has a slight fever—she hasn't decided yet.'",
        bn: "অনিশ্চয়তা ('হয়তো না') বোঝাতে কোন Modal-টি সঠিক: 'Riya ___ join us tonight because she has a slight fever—she hasn't decided yet.'",
      },
      options: [
        "couldn't",
        "can't",
        "might not",
        "mustn't",
      ],
      correctIndex: 2,
      explanation: {
        en: "Because she 'hasn't decided yet' (uncertainty, NOT impossibility), use 'might not' (or 'may not'), NEVER 'couldn't' or 'can't'.",
        bn: "যেহেতু সে এখনো সিদ্ধান্ত নেয়নি (অনিশ্চয়তা, অসম্ভব নয়), তাই 'might not' (বা 'may not') বসবে—'couldn't' নয়।",
      },
    },
    {
      id: "l27-q12",
      prompt: {
        en: "What does 'may/might as well' express in: 'Since our train is delayed by 40 minutes, we might as well grab a cup of tea'?",
        bn: "'Since our train is delayed by 40 minutes, we might as well grab a cup of tea.' — এখানে 'might as well'-এর ভাব কী?",
      },
      options: [
        "A strict legal requirement",
        "A practical suggestion because there is nothing better to do / nothing to lose",
        "A past regret",
        "A 99% logical deduction",
      ],
      correctIndex: 1,
      explanation: {
        en: "'may / might as well + V1' suggests a sensible option when there is no better alternative or nothing to lose.",
        bn: "'May / might as well + V1' বোঝায় 'ভালো বিকল্প নেই, তাই বরং এই কাজটাই করা যাক'।",
      },
    },
  ],
};
