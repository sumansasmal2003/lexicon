import { LessonContent } from "../types";

export const lesson41: LessonContent = {
  number: "41",
  slug: "active-and-passive-voice",
  stage: "stage-5",
  cefr: "A2–B2",
  readTime: "26 min read",
  title: {
    en: "Active & Passive Voice — Core System",
    bn: "বাচ্য পরিবর্তন (Active ও Passive Voice — মূল কাঠামো)",
  },
  subtitle: {
    en: "Master the complete mechanical engine of English Voice—the 5-step conversion algorithm, all 8 passive tenses (and the 4 non-passive tenses), modals & perfect modals, double-object verbs, interrogatives (Who → By whom), imperatives, and when to omit the 'by' agent.",
    bn: "ইংরেজি Voice Change-এর সম্পূর্ণ মূল কাঠামো আয়ত্ত করুন—৫-ধাপের রূপান্তর পদ্ধতি, ৮টি Passive Tense (ও যে ৪টির Passive হয় না), Modal ও Perfect Modal, দ্বিকর্মক ক্রিয়া (Double Object), প্রশ্নবোধক (Who → By whom), আদেশমূলক বাক্য এবং কখন 'by + Agent' বাদ দিতে হয়।",
  },
  sections: [
    {
      id: "what-is-voice-and-five-step-algorithm",
      heading: {
        en: "1. Active vs. Passive Voice & The 5-Step Conversion Algorithm",
        bn: "১. Active বনাম Passive Voice এবং ৫-ধাপের নির্ভুল রূপান্তর পদ্ধতি",
      },
      body: {
        en: "Voice shows whether the grammatical Subject PERFORMS the action (Active Voice: 'Riya wrote the essay') or RECEIVES the action (Passive Voice: 'The essay was written by Riya'). One iron rule comes BEFORE everything else: ONLY Transitive Verbs (verbs with a Direct Object) can become Passive! Intransitive verbs like 'arrive, happen, sleep, die, seem, occur, fall, go' have NO object to promote to Subject—so '*It was happened' is ALWAYS wrong!",
        bn: "বাক্যের Subject নিজে কাজটি করছে (Active Voice) নাকি কাজটির ফল ভোগ করছে (Passive Voice), তা-ই Voice বা বাচ্য নির্ধারণ করে। প্রথম এবং প্রধান শর্ত: কেবল Transitive Verb (যার Direct Object আছে)-এরই Passive হয়! অকর্মক ক্রিয়া (arrive, happen, sleep, die, occur, go)-এর কখনো Passive হয় না (*It was happened সম্পূর্ণ ভুল!)।",
      },
      formula: "PASSIVE MASTER FORMULA:  New Subject (Old Object)  +  BE (in original Tense)  +  Past Participle (V3)  +  [by + Agent (Old Subject)]",
      table: {
        caption: {
          en: "The Foolproof 5-Step Active → Passive Algorithm",
          bn: "Active থেকে Passive করার ৫টি নির্ভুল ধাপ",
        },
        headers: [
          { en: "Step", bn: "ধাপ" },
          { en: "Action to Perform", bn: "করণীয়" },
          { en: "Worked Example ('She baked a mango cake.')", bn: "উদাহরণ বিশ্লেষণ" },
        ],
        rows: [
          [
            { en: "Step 1: Verify Object", bn: "ধাপ ১: Object খুঁজুন" },
            "Ask 'Verb + What/Whom?' to locate the Direct Object (must exist!).",
            "Baked what? → 'a mango cake' (Direct Object confirmed!)",
          ],
          [
            { en: "Step 2: Promote Object", bn: "ধাপ ২: Object-কে Subject করুন" },
            "Move the Object to the front as the new Subject (switch pronouns: me → I, him → he, her → she, us → we, them → they).",
            "A mango cake ...",
          ],
          [
            { en: "Step 3: Conjugate 'BE'", bn: "ধাপ ৩: মূল Tense অনুযায়ী 'BE' বসান" },
            "Insert the exact form of 'be' matching BOTH the original Tense AND the NEW Subject's number!",
            "Original = Past Simple ('baked'), New Subject = singular → 'was'",
          ],
          [
            { en: "Step 4: Add V3", bn: "ধাপ ৪: মূল Verb-এর V3 বসান" },
            "Convert the main verb into its Past Participle (V3) — ALWAYS V3 in EVERY passive!",
            "A mango cake was baked ...",
          ],
          [
            { en: "Step 5: Add 'by + Agent' (If Needed)", bn: "ধাপ ৫: প্রয়োজনে 'by + Agent' যোগ করুন" },
            "Move old Subject after 'by' (switch pronouns: I → me, he → him, she → her, we → us, they → them) — or omit if vague/obvious!",
            "A mango cake was baked by her.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "The accident was happened near Kolaghat, and the morning express was arrived late.",
          correct: "The accident happened near Kolaghat, and the morning express arrived late.",
          explanation: {
            en: "'Happen', 'occur', 'arrive', 'die', 'sleep', 'appear', and 'disappear' are INTRANSITIVE verbs—they NEVER take Passive Voice!",
            bn: "'Happen', 'occur', 'arrive', 'die', 'appear' হলো অকর্মক ক্রিয়া (Intransitive)—এদের কখনো Passive ('*was happened / *was arrived') হয় না!",
          },
        },
      ],
    },
    {
      id: "all-eight-passive-tenses",
      heading: {
        en: "2. Master Tense Matrix: All 8 Passive Tenses (& The 4 Tenses Without Standard Passives)",
        bn: "২. Tense অনুযায়ী Voice Change-এর সম্পূর্ণ ছক (৮টি Passive Tense ও ৪টি ব্যতিক্রম)",
      },
      body: {
        en: "Changing voice NEVER changes the Tense! Whatever tense the Active verb carries is carried by the auxiliary 'BE' in the Passive, followed by V3. Out of the 12 English tenses, 8 form clean, standard passives; the remaining 4 (Future Continuous and the three Perfect Continuous tenses) are avoided in standard English because stacking 'be being' or 'been being' sounds painfully clumsy.",
        bn: "Voice পরিবর্তন করলে কখনো Tense বদলায় না! Active বাক্যের Tense-টি Passive-এ বহন করে 'BE' Verb, এবং মূল Verb সবসময় V3 হয়। ১২টি Tense-এর মধ্যে ৮টির স্বাভাবিক Passive হয়; বাকি ৪টিতে ('be being / been being') শ্রুতিকটু হওয়ায় সাধারণত Passive করা হয় না।",
      },
      widget: "voice-transformer",
      table: {
        caption: {
          en: "Complete 8-Tense Active ↔ Passive Conversion Table",
          bn: "৮টি Tense-এর Active থেকে Passive রূপান্তরের মাস্টার ছক",
        },
        headers: [
          { en: "Tense", bn: "Tense" },
          { en: "Active Example", bn: "Active উদাহরণ" },
          { en: "Passive Formula & Example", bn: "Passive সূত্র ও উদাহরণ" },
        ],
        rows: [
          [
            "1. Present Simple",
            "Suman writes clean code.",
            "am / is / are + V3 → Clean code is written by Suman.",
          ],
          [
            "2. Present Continuous",
            "Suman is writing clean code.",
            "am / is / are + BEING + V3 → Clean code is being written by Suman.",
          ],
          [
            "3. Present Perfect",
            "Suman has written clean code.",
            "have / has + BEEN + V3 → Clean code has been written by Suman.",
          ],
          [
            "4. Past Simple",
            "Suman wrote clean code.",
            "was / were + V3 → Clean code was written by Suman.",
          ],
          [
            "5. Past Continuous",
            "Suman was writing clean code.",
            "was / were + BEING + V3 → Clean code was being written by Suman.",
          ],
          [
            "6. Past Perfect",
            "Suman had written clean code.",
            "had + BEEN + V3 → Clean code had been written by Suman.",
          ],
          [
            "7. Future Simple",
            "Suman will write clean code.",
            "will / shall + BE + V3 → Clean code will be written by Suman.",
          ],
          [
            "8. Future Perfect",
            "Suman will have written clean code.",
            "will / shall + HAVE BEEN + V3 → Clean code will have been written by Suman.",
          ],
        ],
      },
      note: {
        en: "Memory Hack for 'BE': Continuous tenses ALWAYS insert 'BEING' (is being / was being + V3); Perfect tenses ALWAYS insert 'BEEN' (has been / had been / will have been + V3)! And remember the 4 non-passive tenses: Present Perfect Continuous, Past Perfect Continuous, Future Continuous, and Future Perfect Continuous.",
        bn: "মনে রাখার সহজ চাবিকাঠি: Continuous Tense মানেই 'being + V3', আর Perfect Tense মানেই 'been + V3'!",
      },
    },
    {
      id: "modals-and-double-objects",
      heading: {
        en: "3. Modals, Semi-Modals & Double-Object (Ditransitive) Verbs in Passive",
        bn: "৩. Modal Verbs এবং দ্বিকর্মক ক্রিয়া (Double Object)-এর Passive Voice",
      },
      body: {
        en: "Modals and Semi-Modals follow one effortless pattern: insert 'be' (simple) or 'have been' (perfect) before V3. For Double-Object verbs (give, send, lend, offer, show, teach, tell, ask, buy, make), you can promote EITHER the Indirect Object (Person) OR the Direct Object (Thing) to Subject—making the PERSON the subject is more natural in everyday English, while making the THING the subject requires restoring 'to' or 'for' before the person!",
        bn: "Modal ও Semi-Modal-এ মূল Verb-এর আগে শুধু 'be + V3' (বা Perfect Modal-এ 'have been + V3') বসালেই Passive হয়ে যায়। আর দুটি Object যুক্ত (Ditransitive) বাক্যে ব্যক্তি বা বস্তু যেকোনোটিকে Subject করা যায়—ব্যক্তিকে Subject করা বেশি স্বাভাবিক, আর বস্তুকে Subject করলে ব্যক্তির আগে 'to' বা 'for' ফিরিয়ে আনতে হয়!",
      },
      formula: "Modal Passive: Modal + be + V3  |  Perfect Modal Passive: Modal + have been + V3  ||  Double Object: Person + be + V3 + Thing  OR  Thing + be + V3 + to/for + Person",
      table: {
        caption: {
          en: "Modals, Semi-Modals & Double-Object Passives",
          bn: "Modal, Semi-Modal এবং Double Object-এর Passive রূপ",
        },
        headers: [
          { en: "Category", bn: "ধরন" },
          { en: "Active Sentence", bn: "Active বাক্য" },
          { en: "Passive Sentence(s)", bn: "Passive রূপ" },
        ],
        rows: [
          [
            { en: "1. Pure Modals (can/must/should/may)", bn: "১. Pure Modal" },
            "We must protect ancient manuscripts.",
            "Ancient manuscripts must be protected.",
          ],
          [
            { en: "2. Semi-Modals (going to / have to / used to)", bn: "২. Semi-Modal" },
            "They are going to launch the app. · You have to verify OTPs.",
            "The app is going to be launched. · OTPs have to be verified.",
          ],
          [
            { en: "3. Perfect Modals (should/must/could have)", bn: "৩. Perfect Modal" },
            "Someone should have locked the gate.",
            "The gate should have been locked.",
          ],
          [
            { en: "4. Double Object (Transfer → 'to')", bn: "৪. দ্বিকর্মক ক্রিয়া ('to')" },
            "The principal awarded Riya a gold medal.",
            "Passive A (Preferred): Riya was awarded a gold medal by the principal.  |  Passive B: A gold medal was awarded TO Riya by the principal.",
          ],
          [
            { en: "5. Double Object (Benefit → 'for')", bn: "৫. দ্বিকর্মক ক্রিয়া ('for')" },
            "Kabir bought his sister a fountain pen.",
            "Passive A: His sister was bought a fountain pen (less common with 'buy').  |  Passive B (Preferred for 'buy/make'): A fountain pen was bought FOR his sister by Kabir.",
          ],
          [
            { en: "6. TRAP: 'Explain / Suggest / Describe / Introduce'", bn: "৬. ফাঁদ: Explain / Suggest / Describe" },
            "The mentor explained the formula to us.",
            "ONLY 1 Passive exists: The formula was explained to us! (NEVER *We were explained the formula!)",
          ],
        ],
      },
      note: {
        en: "Retained Object Term: In 'Riya was awarded a gold medal', the object that stayed behind after the passive verb ('a gold medal') is called the RETAINED OBJECT in traditional grammar.",
        bn: "ব্যাকরণগত পরিভাষা: 'Riya was awarded a gold medal' বাক্যে যে Object-টি Verb-এর পরেই থেকে গেছে ('a gold medal'), তাকে Retained Object বলে।",
      },
    },
    {
      id: "interrogative-passives",
      heading: {
        en: "4. Passive Voice of Questions (Yes/No, Wh-Questions, 'Who' vs. 'Whom')",
        bn: "৪. প্রশ্নবোধক বাক্যের Passive Voice (Yes/No, Wh-প্রশ্ন, 'Who' ও 'Whom')",
      },
      body: {
        en: "A Passive Question MUST remain a Question—keep the first auxiliary BEFORE the new Subject! Never use 'do / does / did' in a Passive Question; replace them with 'am/is/are' (Present Simple) or 'was/were' (Past Simple). Pay extra attention to the classic exam swap between 'Who' and 'Whom'!",
        bn: "প্রশ্নবোধক বাক্যকে Passive করার পরও তার প্রশ্নবোধক গঠন (প্রথম Auxiliary আগে + শেষে '?') অটুট রাখতে হয়। Passive প্রশ্নে কখনো 'do / does / did' থাকে না—তার বদলে am/is/are বা was/were বসে। পাশাপাশি 'Who' এবং 'Whom'-এর বিশেষ নিয়ম দুটি খুব ভালোভাবে মনে রাখুন।",
      },
      formula: "Active 'WHO ...?' → Passive 'BY WHOM + Aux + New Subject + ... + V3?' (or modern: 'Who + Aux + S + V3 + by?')   ||   Active 'WHOM ...?' → Passive 'WHO + Aux + V3 + by ...?'",
      table: {
        caption: {
          en: "Transforming Every Type of Question Into Passive Voice",
          bn: "সব ধরনের প্রশ্নবোধক বাক্যের Passive রূপান্তর",
        },
        headers: [
          { en: "Question Type", bn: "প্রশ্নের ধরন" },
          { en: "Active Question", bn: "Active প্রশ্ন" },
          { en: "Passive Question", bn: "Passive প্রশ্ন" },
        ],
        rows: [
          [
            { en: "1. Do / Does (Present Simple)", bn: "১. Do / Does প্রশ্ন" },
            "Does Riya design these icons?",
            "Are these icons designed by Riya? (Drop 'Does', match plural 'icons' → 'Are'!)",
          ],
          [
            { en: "2. Did (Past Simple)", bn: "২. Did প্রশ্ন" },
            "Did they repair the canal bridge?",
            "Was the canal bridge repaired by them?",
          ],
          [
            { en: "3. Continuous / Perfect / Modal", bn: "৩. Continuous / Perfect / Modal" },
            "Have you tested the API? · Is she painting the gate?",
            "Has the API been tested by you? · Is the gate being painted by her? (Keep ONLY 1st aux before Subject!)",
          ],
          [
            { en: "4. 'WHO' (Subject Question)", bn: "৪. 'WHO' দিয়ে শুরু" },
            "Who wrote 'Byomkesh Somogro'?",
            "Formal/Exam: By whom was 'Byomkesh Somogro' written?  |  Modern: Who was 'Byomkesh Somogro' written by?",
          ],
          [
            { en: "5. 'WHOM' (Object Question)", bn: "৫. 'WHOM' দিয়ে শুরু" },
            "Whom did the committee nominate?",
            "Who was nominated by the committee? ('Whom' becomes Subject 'Who'!)",
          ],
          [
            { en: "6. What / Which / Why / When / Where / How", bn: "৬. অন্যান্য Wh-প্রশ্ন" },
            "Why did he cancel the workshop? · What did she buy?",
            "Why was the workshop canceled by him? · What was bought by her? ('What' stays at the front!)",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Active: 'Who broke the window?' → *By whom the window was broken?  |  Active: 'Did he sign the form?' → *Did the form was signed by him?",
          correct: "By whom was the window broken?  |  Was the form signed by him?",
          explanation: {
            en: "1) Keep question inversion right after 'By whom' ('was the window', NOT '*the window was'). 2) Replace 'Did' completely with 'Was/Were'—never keep both!",
            bn: "১) 'By whom'-এর ঠিক পরেই Auxiliary ('was') বসাতে হবে ('By whom was the window broken?')। ২) Passive প্রশ্নে 'Did' পুরোপুরি বাদ দিয়ে শুধু 'Was/Were' বসে।",
          },
        },
      ],
    },
    {
      id: "imperative-passives",
      heading: {
        en: "5. Passive Voice of Imperative Sentences (Orders, Requests, Advice & 'Let')",
        bn: "৫. আদেশ, অনুরোধ ও উপদেশমূলক (Imperative) বাক্যের Passive Voice",
      },
      body: {
        en: "Imperative sentences have no written subject ('(You) Close the door'), so their Passive follows four clean templates depending on whether the imperative is a Transitive Order, a Negative Order, a Polite Request, Moral Advice, or an Intransitive Command.",
        bn: "Imperative বাক্যে Subject উহ্য থাকায় এর Passive Voice বাক্যের ভাব (আদেশ, নিষেধ, অনুরোধ, উপদেশ নাকি অকর্মক ক্রিয়া) অনুযায়ী ৫টি নির্দিষ্ট সূত্র মেনে চলে:",
      },
      table: {
        caption: {
          en: "All 5 Imperative Passive Templates (Exam Gold Standard)",
          bn: "Imperative বাক্যের Passive করার ৫টি সম্পূর্ণ সূত্র",
        },
        headers: [
          { en: "Imperative Type", bn: "Imperative-এর ধরন" },
          { en: "Active", bn: "Active" },
          { en: "Passive Formula & Example", bn: "Passive সূত্র ও উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Transitive Command / Instruction", bn: "১. সকর্মক আদেশ/নির্দেশ" },
            "Shut the door. · Change the password.",
            "Let + Object + be + V3 → Let the door be shut. · Let the password be changed.",
          ],
          [
            { en: "2. Negative Transitive Command ('Don't')", bn: "২. না-বাচক সকর্মক নিষেধ" },
            "Do not waste clean water. · Never tell a lie.",
            "Let not + Obj + be + V3 (OR: Let + Obj + not be + V3) → Let not clean water be wasted. / Let a lie never be told.",
          ],
          [
            { en: "3. Moral Advice / Universal Duty", bn: "৩. নৈতিক উপদেশ বা কর্তব্য" },
            "Respect your elders. · Help the poor. · Keep your promise.",
            "Object + should be + V3 → Your elders should be respected. · The poor should be helped. · A promise should be kept.",
          ],
          [
            { en: "4. Polite Request ('Please / Kindly')", bn: "৪. বিনয়ী অনুরোধ ('Please / Kindly')" },
            "Please submit the form before noon. · Kindly wait here.",
            "You are requested to + V1 (Drop 'please/kindly'!) → You are requested to submit the form before noon. · You are requested to wait here.",
          ],
          [
            { en: "5. Intransitive Order & 'Let + Person + V1'", bn: "৫. অকর্মক আদেশ এবং 'Let'-যুক্ত বাক্য" },
            "Stand up! · Walk slowly.  ||  Let Kabir finish the task.",
            "Intransitive: You are ordered / advised to + V1 ('You are ordered to stand up.').  ||  'Let' + Obj: Let + Thing + be + V3 + by + Person ('Let the task be finished by Kabir.').",
          ],
        ],
      },
      note: {
        en: "Watch 'Let not' Pronoun Position: With a NOUN object, both 'Let not the door be opened' and 'Let the door not be opened' are accepted; with a PRONOUN object ('him/her/it/them'), place 'not' AFTER the pronoun: 'Let him not be disturbed' (NEVER *Let not him be disturbed!).",
        bn: "সতর্কতা: Object যদি Pronoun ('him/it/them') হয়, তবে 'not' সবসময় Pronoun-এর পরে বসে: 'Let him not be disturbed' (কখনো '*Let not him...' নয়!)।",
      },
    },
    {
      id: "when-to-omit-agent-and-use-passive",
      heading: {
        en: "6. When to OMIT 'by + Agent' & When Passive Beats Active in Real Writing",
        bn: "৬. কখন 'by + Agent' বাদ দিতে হয় এবং কখন Passive Voice বেশি ভালো শোনায়",
      },
      body: {
        en: "Textbooks drill 'by him / by someone' on every sentence, yet in REAL native English over 75% of passive sentences OMIT the 'by'-phrase! Including an unnecessary agent ('*My wallet was stolen by a thief') sounds awkward and redundant. Knowing when to drop the agent—and when Passive actually outperforms Active—turns mechanical rules into genuine C1 writing skill.",
        bn: "বাস্তব ইংরেজির ৭৫%-এরও বেশি Passive বাক্যে 'by + Agent' বাদ দেওয়া হয়! কর্তা অজানা, অপ্রয়োজনীয় বা স্বতঃসিদ্ধ হলে ('My bicycle was stolen by someone') 'by'-অংশটি না লেখাই সঠিক ও প্রাঞ্জল।",
      },
      table: {
        caption: {
          en: "5 Cases to OMIT 'by + Agent' vs. 4 Cases Where Passive Shines",
          bn: "কখন 'by + Agent' বাদ দেবেন এবং কখন Passive ব্যবহার করা উত্তম",
        },
        headers: [
          { en: "Reason to OMIT 'by + Agent'", bn: "'by + Agent' বাদ দেওয়ার কারণ" },
          { en: "Natural Example (Agent Dropped!)", bn: "স্বাভাবিক উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Agent is UNKNOWN", bn: "১. কর্তা অজানা" },
            "My umbrella was stolen outside the bookshop. (Not '*by someone'!)",
          ],
          [
            { en: "2. Agent is OBVIOUS from the verb", bn: "২. কর্তা স্বতঃসিদ্ধ (বলাই বাহুল্য)" },
            "The suspect was arrested at midnight. (Obviously by the police!) · Bengali is spoken in West Bengal. (Obviously by people!)",
          ],
          [
            { en: "3. Vague / General subject ('people, they, someone, one')", bn: "৩. অনির্দিষ্ট কর্তা ('people, someone, one')" },
            "Active: 'People grow Darjeeling tea in the hills.' → Passive: 'Darjeeling tea is grown in the hills.' (Drop '*by people'!)",
          ],
          [
            { en: "4. Focus is strictly on the PROCESS / SCIENCE / NEWS RESULT", bn: "৪. বিজ্ঞান, প্রক্রিয়া বা সংবাদে ফলাফল মুখ্য" },
            "Water is heated to 100°C and then filtered. · Three new metro stations were inaugurated yesterday.",
          ],
          [
            { en: "5. Diplomacy & Tact (Avoiding Direct Blame)", bn: "৫. ভদ্রতা ও কূটনীতি (সরাসরি দোষারোপ এড়ানো)" },
            "A small calculation error was made on page 4. (More tactful than 'You made an error on page 4!')",
          ],
        ],
      },
      note: {
        en: "KEEP 'by + Agent' when the doer adds genuinely NEW, specific, or surprising information: 'Gitanjali was written by Rabindranath Tagore.' · 'The bug was caught by an automated test.'",
        bn: "কখন 'by + Agent' রাখবেন? যখন কর্তার নামটি গুরুত্বপূর্ণ বা নতুন তথ্য দেয়: 'The bridge was designed by a local engineer.'",
      },
    },
    {
      id: "top-eight-core-voice-traps",
      heading: {
        en: "7. Top 8 Core Voice Change Traps Audit",
        bn: "৭. মূল Voice Change-এর ৮টি বড় পরীক্ষার ফাঁদ ও সমাধান",
      },
      body: {
        en: "Check these eight recurring mistakes right before attempting the drill—they cover the vast majority of lost points in school boards and competitive exams.",
        bn: "অনুশীলনীর আগে নিচের ৮টি ক্লাসিক ভুল ও তাদের নির্ভুল সমাধান ঝালিয়ে নিন:",
      },
      table: {
        caption: {
          en: "8 High-Frequency Core Passive Voice Traps Repaired",
          bn: "Passive Voice-এর ৮টি সাধারণ ভুল ও সঠিক রূপ",
        },
        headers: [
          { en: "Trap", bn: "ফাঁদ" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          ["1. Passivizing Intransitives", "*The train was arrived at 6 a.m.", "The train arrived at 6 a.m. (No passive possible!)"],
          ["2. Shifting Tense Accidentally", "Active: 'He writes essays.' → *Essays were written by him.", "Essays ARE written by him. (Keep Present Simple!)"],
          ["3. Forgetting 'being' in Continuous", "Active: 'She is typing it.' → *It is typed by her.", "It is BEING typed by her."],
          ["4. Forgetting 'been' in Perfect", "Active: 'They have built it.' → *It has built by them.", "It has BEEN built by them."],
          ["5. Wrong Number Agreement on New Subject", "Active: 'He broke two mugs.' → *Two mugs was broken.", "Two mugs WERE broken by him."],
          ["6. Keeping 'Did' in Passive Questions", "*Did the mail was sent by Kabir?", "Was the mail sent by Kabir?"],
          ["7. Person Subject After 'Explain / Suggest'", "*We were explained the rule by the teacher.", "The rule was explained to us by the teacher."],
          ["8. Keeping 'Please' After 'You are requested'", "*You are requested to please sign here.", "You are requested to sign here. (Drop 'please'!)"],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l41-q1",
      prompt: {
        en: "Convert this Present Continuous sentence into Passive Voice accurately: 'The municipal crew is repairing the drainage pipes near Debra crossing.'",
        bn: "সঠিক Passive Voice-এ রূপান্তর করুন: 'The municipal crew is repairing the drainage pipes near Debra crossing.'",
      },
      options: [
        "The drainage pipes near Debra crossing are repaired by the municipal crew.",
        "The drainage pipes near Debra crossing is being repaired by the municipal crew.",
        "The drainage pipes near Debra crossing are being repaired by the municipal crew.",
        "The drainage pipes near Debra crossing have been repaired by the municipal crew.",
      ],
      correctIndex: 2,
      explanation: {
        en: "Present Continuous Passive = 'am/is/are + being + V3'. Because the new subject 'The drainage pipes' is PLURAL, use 'are being repaired'.",
        bn: "Present Continuous Passive-এর সূত্র 'am/is/are + being + V3', এবং নতুন Subject 'The drainage pipes' বহুবচন হওয়ায় 'are being repaired' বসবে।",
      },
    },
    {
      id: "l41-q2",
      prompt: {
        en: "Convert this Past Perfect sentence into Passive Voice accurately: 'Before sunset, the volunteers had distributed three hundred blankets.'",
        bn: "Past Perfect বাক্যটির সঠিক Passive রূপ কোনটি: 'Before sunset, the volunteers had distributed three hundred blankets.'",
      },
      options: [
        "Before sunset, three hundred blankets were distributed by the volunteers.",
        "Before sunset, three hundred blankets had distributed by the volunteers.",
        "Before sunset, three hundred blankets had been distributed by the volunteers.",
        "Before sunset, three hundred blankets were being distributed by the volunteers.",
      ],
      correctIndex: 2,
      explanation: {
        en: "Past Perfect Passive ALWAYS follows 'had + been + V3' ('had been distributed').",
        bn: "Past Perfect-এর Passive গঠন হলো 'had + been + V3' ('had been distributed')।",
      },
    },
    {
      id: "l41-q3",
      prompt: {
        en: "Beat the Intransitive Verb Trap! Which sentence CANNOT be converted into Passive Voice?",
        bn: "অকর্মক ক্রিয়ার (Intransitive Verb) ফাঁদ চিনুন—নিচের কোন বাক্যটির Passive Voice সম্ভব নয়?",
      },
      options: [
        "Riya solved the geometry problem.",
        "A sudden thunderstorm occurred right after dusk.",
        "The publisher released a bilingual edition.",
        "Kabir will review the pull request tonight.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Occurred' is strictly INTRANSITIVE (it has no Direct Object), so '*was occurred' is grammatically impossible.",
        bn: "'Occurred' একটি Intransitive Verb (এর কোনো Object নেই), তাই এর Passive Voice হয় না।",
      },
    },
    {
      id: "l41-q4",
      prompt: {
        en: "Convert this Future Perfect & Perfect Modal pair into Passive Voice: 'By Friday, they will have tested the build, and someone should have checked the logs earlier.'",
        bn: "Future Perfect এবং Perfect Modal-এর সঠিক Passive জোড়া বেছে নিন:",
      },
      options: [
        "will be tested / should be checked",
        "will have been tested / should have been checked",
        "will have tested / should have checked",
        "will being tested / should been checked",
      ],
      correctIndex: 1,
      explanation: {
        en: "Future Perfect Passive = 'will have been + V3'; Perfect Modal Passive = 'should have been + V3'.",
        bn: "Future Perfect-এ 'will have been + V3' এবং Perfect Modal-এ 'should have been + V3' বসে।",
      },
    },
    {
      id: "l41-q5",
      prompt: {
        en: "Transform this Double-Object sentence accurately in BOTH valid ways: 'Professor Sen sent Ananya a recommendation letter.'",
        bn: "দ্বিকর্মক বাক্যটির দুটি সঠিক Passive রূপ কোন বিকল্পটিতে আছে?",
      },
      options: [
        "Ananya was sent a recommendation letter by Professor Sen.  |  A recommendation letter was sent to Ananya by Professor Sen.",
        "Ananya was sent to a recommendation letter by Professor Sen.  |  A recommendation letter was sent Ananya by Professor Sen.",
        "Ananya had been sent a recommendation letter.  |  A recommendation letter was sent for Ananya.",
        "Only 'A recommendation letter was sent to Ananya' is grammatically possible.",
      ],
      correctIndex: 0,
      explanation: {
        en: "Promoting the person leaves 'a recommendation letter' as retained object ('Ananya was sent a recommendation letter'); promoting the thing restores 'to' before the person ('was sent to Ananya').",
        bn: "ব্যক্তিকে Subject করলে 'Ananya was sent a recommendation letter', আর বস্তুকে Subject করলে ব্যক্তির আগে 'to' ফেরে ('was sent to Ananya')।",
      },
    },
    {
      id: "l41-q6",
      prompt: {
        en: "Beat the 'Explain / Suggest' Double-Object Trap! Convert into the ONLY grammatical Passive: 'The instructor explained the subtle rule to the beginners.'",
        bn: "'Explain'-এর বিশেষ নিয়ম মেনে একমাত্র সঠিক Passive রূপটি বেছে নিন:",
      },
      options: [
        "The beginners were explained the subtle rule by the instructor.",
        "The subtle rule was explained to the beginners by the instructor.",
        "The beginners were being explained the subtle rule.",
        "Both A and B are equally correct.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Verbs like 'explain', 'suggest', 'describe', and 'introduce' CANNOT promote the recipient to Passive Subject—ONLY the direct object ('The subtle rule') can become the subject!",
        bn: "'Explain', 'suggest', 'describe'-এ ব্যক্তিকে কখনো Passive Subject করা যায় না—কেবল 'The subtle rule was explained to the beginners' সঠিক।",
      },
    },
    {
      id: "l41-q7",
      prompt: {
        en: "Convert this 'Who' question into formal Passive Voice accurately: 'Who composed the national anthem of India?'",
        bn: "'Who composed the national anthem of India?' — এর সঠিক আনুষ্ঠানিক Passive রূপ কোনটি?",
      },
      options: [
        "By whom the national anthem of India was composed?",
        "By whom was the national anthem of India composed?",
        "Who was the national anthem of India composed?",
        "By who was the national anthem of India composed?",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Who' becomes 'By whom' followed immediately by inverted Auxiliary + Subject + V3 ('By whom was the national anthem of India composed?').",
        bn: "'Who' বদলে 'By whom' হয় এবং ঠিক তার পরেই Auxiliary ('was') বসে Subject-এর আগে।",
      },
    },
    {
      id: "l41-q8",
      prompt: {
        en: "Now convert this 'Whom' question into Passive Voice: 'Whom did the club elect as secretary?'",
        bn: "'Whom did the club elect as secretary?' — এর সঠিক Passive রূপ কোনটি?",
      },
      options: [
        "By whom was the club elected as secretary?",
        "Whom was elected as secretary by the club?",
        "Who was elected as secretary by the club?",
        "Who did elected as secretary by the club?",
      ],
      correctIndex: 2,
      explanation: {
        en: "Active Object 'Whom' promotes to Passive Subject 'Who' + 'was elected as secretary by the club?'.",
        bn: "Active Object 'Whom' Passive-এ Subject হয়ে 'Who' হয়: 'Who was elected as secretary by the club?'।",
      },
    },
    {
      id: "l41-q9",
      prompt: {
        en: "Convert this Past Simple Yes/No question into Passive Voice: 'Did the curator preserve those palm-leaf manuscripts?'",
        bn: "Past Simple প্রশ্নবোধক বাক্যটির সঠিক Passive রূপ কোনটি?",
      },
      options: [
        "Did those palm-leaf manuscripts preserved by the curator?",
        "Was those palm-leaf manuscripts preserved by the curator?",
        "Were those palm-leaf manuscripts preserved by the curator?",
        "Have those palm-leaf manuscripts been preserved by the curator?",
      ],
      correctIndex: 2,
      explanation: {
        en: "Replace 'Did' with plural Past 'be' ('Were' to match plural 'those palm-leaf manuscripts') + V3 ('preserved').",
        bn: "'Did' বাদ গিয়ে বহুবচন 'manuscripts'-এর সাথে 'Were' বসবে: 'Were those palm-leaf manuscripts preserved by the curator?'।",
      },
    },
    {
      id: "l41-q10",
      prompt: {
        en: "Convert BOTH Imperatives accurately: (A) 'Do not disturb him.'  (B) 'Please verify your email address.'",
        bn: "দুটি Imperative বাক্যের সঠিক Passive জোড়া কোনটি?",
      },
      options: [
        "(A) Let not him be disturbed.  |  (B) You are requested to please verify your email address.",
        "(A) Let him not be disturbed.  |  (B) You are requested to verify your email address.",
        "(A) Let he not be disturbed.  |  (B) Let your email address be requested to verify.",
        "(A) He is not let disturbed.  |  (B) You are ordered to verify your email address.",
      ],
      correctIndex: 1,
      explanation: {
        en: "(A) With pronoun object 'him', place 'not' AFTER the pronoun ('Let him not be disturbed'). (B) Drop 'please' once you add 'You are requested to...'.",
        bn: "(A) Pronoun 'him'-এর পরে 'not' বসে ('Let him not be disturbed')। (B) 'You are requested to' বসলে 'please' বাদ যায়।",
      },
    },
    {
      id: "l41-q11",
      prompt: {
        en: "Choose the most natural Passive version (applying the Omit-Agent rule) of: 'Someone stole Kabir's bicycle outside Debra station last evening.'",
        bn: "অপ্রয়োজনীয় Agent বর্জনের নিয়ম মেনে সবচেয়ে স্বাভাবিক Passive বাক্য কোনটি?",
      },
      options: [
        "Kabir's bicycle was stolen outside Debra station last evening by someone.",
        "Kabir's bicycle was stolen outside Debra station last evening.",
        "Kabir's bicycle has been stolen outside Debra station last evening.",
        "Kabir's bicycle was being stolen outside Debra station last evening.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Because 'Someone' is an unknown, vague agent, omit '*by someone', and keep Past Simple ('was stolen') to match 'last evening'.",
        bn: "'Someone' অজানা কর্তা হওয়ায় 'by someone' বাদ যাবে এবং 'last evening'-এর সাথে Past Simple Passive ('was stolen') বসবে।",
      },
    },
    {
      id: "l41-q12",
      prompt: {
        en: "Which tense below does NOT have a standard, natural Passive Voice in modern English?",
        bn: "নিচের কোন Tense-টির আধুনিক মান্য ইংরেজিতে স্বাভাবিক Passive Voice হয় না?",
      },
      options: [
        "Past Continuous",
        "Future Perfect",
        "Present Perfect Continuous",
        "Present Perfect",
      ],
      correctIndex: 2,
      explanation: {
        en: "Present Perfect Continuous (*has been being built), Past Perfect Continuous, Future Continuous, and Future Perfect Continuous are avoided in standard Passive Voice.",
        bn: "Present/Past/Future Perfect Continuous এবং Future Continuous-এ 'been being / be being' শ্রুতিকটু হওয়ায় এদের স্বাভাবিক Passive হয় না।",
      },
    },
  ],
};
