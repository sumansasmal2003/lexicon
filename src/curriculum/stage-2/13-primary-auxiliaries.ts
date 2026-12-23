import { LessonContent } from "../types";

export const lesson13: LessonContent = {
  number: "13",
  slug: "primary-auxiliaries",
  stage: "stage-2",
  cefr: "A1–A2",
  readTime: "20 min read",
  title: {
    en: "Primary Auxiliaries (Be, Have, Do)",
    bn: "প্রাথমিক সাহায্যকারী ক্রিয়া (Be, Have, Do)",
  },
  subtitle: {
    en: "Master the three workhorse verbs of English—their full conjugation by Person and Tense, their dual life as Helping vs. Main verbs, have vs. have got, emphatic 'do', short answers, and decoding 's and 'd contractions.",
    bn: "ইংরেজির সবচেয়ে শক্তিশালী তিনটি Verb (Be, Have, Do) সম্পূর্ণ শিখুন—পুরুষ ও কালভেদে সব রূপ, Auxiliary বনাম Main Verb ভূমিকা, have বনাম have got, Emphatic Do, সংক্ষিপ্ত উত্তর এবং 's ও 'd সংক্ষিপ্ত রূপের রহস্য।",
  },
  sections: [
    {
      id: "why-primary-auxiliaries-are-special",
      heading: {
        en: "1. What Makes Be, Have & Do Unique? (+ Complete Conjugation Table)",
        bn: "১. Be, Have ও Do কেন অনন্য? (সম্পূর্ণ Conjugation ছক)",
      },
      body: {
        en: "Auxiliary (helping) verbs split into two groups: Primary Auxiliaries (be, have, do) and Modal Auxiliaries (can, may, must, will, should). Primary Auxiliaries have TWO superpowers that Modals lack: (1) They change form for Person, Number, and Tense (is/am/are/was/were; have/has/had; do/does/did), and (2) Each one can stand completely ALONE as a full Main Verb with its own meaning!",
        bn: "সাহায্যকারী ক্রিয়া দুই প্রকার: Primary Auxiliary (be, have, do) এবং Modal Auxiliary (can, must, may ইত্যাদি)। Primary Auxiliary-র দুটি বিশেষ ক্ষমতা আছে যা Modal-এর নেই: (১) Subject-এর পুরুষ, বচন ও Tense অনুযায়ী এদের রূপ বদলায়, এবং (২) অন্য কোনো Verb না থাকলে এরা নিজেরাই পূর্ণাঙ্গ Main Verb হিসেবে কাজ করতে পারে!",
      },
      table: {
        caption: {
          en: "Master Conjugation Chart of Be, Have & Do",
          bn: "Be, Have ও Do-এর সকল রূপের সম্পূর্ণ তালিকা",
        },
        headers: [
          { en: "Subject (Person / Number)", bn: "কর্তা (পুরুষ / বচন)" },
          { en: "BE (Present / Past)", bn: "BE (বর্তমান / অতীত)" },
          { en: "HAVE (Present / Past)", bn: "HAVE (বর্তমান / অতীত)" },
          { en: "DO (Present / Past)", bn: "DO (বর্তমান / অতীত)" },
        ],
        rows: [
          [{ en: "I (1st Singular)", bn: "I (উত্তম পুরুষ, একবচন)" }, "am / was", "have / had", "do / did"],
          [{ en: "We (1st Plural)", bn: "We (উত্তম পুরুষ, বহুবচন)" }, "are / were", "have / had", "do / did"],
          [{ en: "You (2nd Sing. & Plur.)", bn: "You (মধ্যম পুরুষ)" }, "are / were", "have / had", "do / did"],
          [{ en: "He / She / It / Singular Noun (3rd Sing.)", bn: "He / She / It / একবচন Noun" }, "is / was", "has / had", "does / did"],
          [{ en: "They / Plural Noun (3rd Plural)", bn: "They / বহুবচন Noun" }, "are / were", "have / had", "do / did"],
          [
            { en: "Non-Finite Forms (Base / V-ing / V3)", bn: "Non-Finite রূপ (V1 / V-ing / V3)" },
            "be / being / been",
            "have / having / had",
            "do / doing / done",
          ],
        ],
      },
      note: {
        en: "Notice the 3rd-Person Singular pattern: in the Present Simple, ONLY 'He / She / It / Singular Noun' ends in '-s' → 'is', 'has', 'does'. And in the Past Simple, 'had' and 'did' stay identical for EVERY subject—only 'be' splits into 'was' (I/he/she/it) and 'were' (we/you/they).",
        bn: "সহজ মনে রাখার সূত্র: বর্তমান কালে কেবল 3rd Person Singular (he/she/it/একবচন Noun)-এর শেষে '-s' থাকে → 'is', 'has', 'does'। আর অতীতকালে 'had' ও 'did' সব Subject-এর জন্যই এক থাকে; কেবল 'be' ভাগ হয়ে 'was' ও 'were' হয়।",
      },
    },
    {
      id: "verb-be-complete",
      heading: {
        en: "2. The Verb 'BE' (am, is, are, was, were, be, being, been)",
        bn: "২. 'BE' Verb-এর সম্পূর্ণ ব্যবহার (Auxiliary বনাম Main Verb)",
      },
      body: {
        en: "'Be' is the most irregular and most frequent verb in English, with 8 distinct forms. As an Auxiliary, it builds Continuous Tenses, Passive Voice, and formal planned-future structures. As a Main (Linking) Verb, it expresses identity, state, age, time, and location—and NEVER uses 'do/does/did' to form declarative negatives or questions!",
        bn: "'Be' হলো ইংরেজির সবচেয়ে বেশি ব্যবহৃত Verb, যার মোট ৮টি রূপ রয়েছে। Auxiliary হিসেবে এটি Continuous Tense, Passive Voice ও পূর্বনির্ধারিত পরিকল্পনা গঠন করে। আর Main Verb হিসেবে এটি পরিচয়, অবস্থা, বয়স ও অবস্থান বোঝায়—এবং সাধারণ প্রশ্ন বা না-বাচক বাক্যে এর সাথে কখনো 'do/does/did' বসে না।",
      },
      table: {
        caption: {
          en: "Every Role of 'BE' — Auxiliary vs. Main Verb",
          bn: "'BE'-এর সকল ভূমিকা (সাহায্যকারী ও মূল ক্রিয়া)",
        },
        headers: [
          { en: "Role", bn: "ভূমিকা" },
          { en: "Formula", bn: "গঠন" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "Aux 1: Continuous Tenses", bn: "সাহায্যকারী ১: Continuous Tense" },
            "be + V-ing",
            "She is coding. · They were studying. · It has been raining.",
          ],
          [
            { en: "Aux 2: Passive Voice", bn: "সাহায্যকারী ২: Passive Voice" },
            "be + V3 (Past Participle)",
            "The bridge was built in 1998. · This lesson is written clearly. · The parcel is being packed.",
          ],
          [
            { en: "Aux 3: Formal Plans & Orders ('be + to')", bn: "সাহায্যকারী ৩: পূর্বনির্ধারিত পরিকল্পনা / নির্দেশ" },
            "am/is/are/was/were + to + V1",
            "The Minister is to inaugurate the lab tomorrow. · You are to report at 8 a.m. sharp.",
          ],
          [
            { en: "Aux 4: Immediate Future ('be about to')", bn: "সাহায্যকারী ৪: ঠিক ঘটতে চলেছে এমন কাজ" },
            "be + about to + V1",
            "Hurry—the train is about to depart!",
          ],
          [
            { en: "Main Verb (Linking): State / Identity / Age / Location", bn: "মূল ক্রিয়া (Linking): পরিচয়, বয়স, অবস্থান ও অবস্থা" },
            "S + be + Noun / Adj / Place",
            "I am 23 years old. (NOT *I have 23 years) · She is an engineer. · The keys are on the desk.",
          ],
          [
            { en: "Questions & Negatives with 'Be'", bn: "'Be'-দিয়ে প্রশ্ন ও না-বাচক বাক্য" },
            "Swap S ↔ Be  |  Be + not",
            "Are you ready? (NOT *Do you be ready?) · He was not (wasn't) late. (Exception — Imperative uses 'Don't': 'Don't be late!' / 'Do be careful!')",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Do you are tired? No, I don't be tired, and I have 23 years old.",
          correct: "Are you tired? No, I'm not tired, and I am 23 years old.",
          explanation: {
            en: "Invert 'be' directly to ask questions ('Are you...?'), add 'not' directly ('I'm not'), and always express age with 'be', never 'have'.",
            bn: "'Be' দিয়ে প্রশ্ন করতে সরাসরি 'Are you...' এবং না-বাচক করতে 'am not / is not' বসে ('do/don't' নয়)। এবং বয়স বোঝাতে সবসময় 'be' বসে।",
          },
        },
      ],
    },
    {
      id: "verb-have-complete",
      heading: {
        en: "3. The Verb 'HAVE' (have, has, had, having) & 'Have' vs. 'Have Got'",
        bn: "৩. 'HAVE' Verb-এর সম্পূর্ণ ব্যবহার এবং 'Have' বনাম 'Have Got'",
      },
      body: {
        en: "'Have' leads a very distinct double life. As an Auxiliary, it combines with V3 to build all Perfect Tenses and forms questions/negatives by itself ('Have you finished?'). As a Main Verb (meaning own, eat, experience, or obligation 'have to'), modern standard English treats it like any regular action verb—requiring 'do/does/did' for questions and negatives!",
        bn: "'Have'-এর দুটি সম্পূর্ণ ভিন্ন আচরণ রয়েছে। Auxiliary হিসেবে এটি V3-এর সাথে বসে Perfect Tense গঠন করে এবং নিজেই প্রশ্ন/না-বাচক তৈরি করে ('Have you seen it?')। কিন্তু Main Verb (মালিকানা, খাওয়া, অভিজ্ঞতা বা 'have to') হিসেবে আধুনিক ইংরেজিতে প্রশ্ন ও না-বাচক করতে 'do/does/did' ব্যবহার করতে হয়।",
      },
      table: {
        caption: {
          en: "Every Role of 'HAVE' — Auxiliary vs. Main Verb",
          bn: "'HAVE'-এর সকল ভূমিকা (Auxiliary বনাম Main Verb)",
        },
        headers: [
          { en: "Role", bn: "ভূমিকা" },
          { en: "Formula", bn: "গঠন" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "Aux 1: Perfect Tenses", bn: "সাহায্যকারী ১: Perfect Tense" },
            "have/has/had + V3",
            "I have read the book. · She has already left. · They had finished before noon.",
          ],
          [
            { en: "Aux 2: Perfect Continuous", bn: "সাহায্যকারী ২: Perfect Continuous" },
            "have/has/had + been + V-ing",
            "He has been studying since 6 a.m.",
          ],
          [
            { en: "Main 1: Possession / Relationships / Illness (Stative)", bn: "মূল ১: মালিকানা, সম্পর্ক ও অসুস্থতা (Stative)" },
            "S + have/has/had + Noun",
            "We have a garden. · Does she have a brother? · I don't have a headache. (NO -ing!)",
          ],
          [
            { en: "Main 2: Actions & Experiences (Dynamic — CAN take -ing!)", bn: "মূল ২: খাওয়া ও অভিজ্ঞতা (Dynamic — -ing হয়!)" },
            "have + meal / bath / party / rest / look / fun",
            "We are having dinner right now. · Did you have a good trip? · Let's have a quick look.",
          ],
          [
            { en: "Main 3: External Obligation ('have to')", bn: "মূল ৩: বাধ্যবাধকতা ('have to')" },
            "have/has/had + to + V1",
            "You have to submit it by Friday. · Do we have to wear a uniform? · He didn't have to pay.",
          ],
          [
            { en: "Main 4: Double 'Have' (Aux + Main together!)", bn: "মূল ৪: একসাথে দুটি 'Have' (Aux + Main)" },
            "have/has/had + had",
            "I have had lunch already. (Aux 'have' + V3 'had') · Before the storm, we had had three sunny days. (Aux 'had' + V3 'had')",
          ],
        ],
      },
      examples: [
        {
          en: "Have vs. Have got (1 — Tense): 'Have got' works ONLY in the Present Simple ('I've got a new phone'). For Past or Future, ALWAYS switch to 'have': 'I had a phone' / 'I will have a phone' (NEVER *I had got or *I will have got for plain possession).",
          bn: "'Have got' কেবল Present Simple-এ বসে ('I've got a pen')। Past বা Future-এ সবসময় 'had' বা 'will have' বসবে।",
        },
        {
          en: "Have vs. Have got (2 — Questions & Negatives): With 'have', use 'do/does': 'Do you have time?' / 'I don't have time.' With 'have got', invert 'have' directly (NO 'do'!): 'Have you got time?' / 'I haven't got time.'",
          bn: "'Have'-এর প্রশ্নে 'Do you have...?' / 'I don't have...', কিন্তু 'have got'-এ 'Have you got...?' / 'I haven't got...' (এখানে 'do' বসে না)।",
        },
        {
          en: "Have vs. Have got (3 — Actions): NEVER use 'have got' for actions/meals! Say 'I have breakfast at 8' (NOT '*I've got breakfast at 8').",
          bn: "খাওয়া, স্নান বা অভিজ্ঞতা বোঝাতে কখনো 'have got' বসে না—বলুন 'I have lunch at 2', '*I've got lunch at 2' নয়।",
        },
      ],
      comparisons: [
        {
          incorrect: "Do you have got a pen? And did she had enough time yesterday?",
          correct: "Have you got a pen? (or: Do you have a pen?) And did she have enough time yesterday?",
          explanation: {
            en: "Never mix 'do' with 'have got'. And after 'did', always return 'had' to base form 'have' ('did she have').",
            bn: "'Do' এবং 'have got' একসাথে বসে না। আর 'did'-এর পরে 'had' নয়, সবসময় মূল রূপ 'have' বসে।",
          },
        },
      ],
    },
    {
      id: "verb-do-complete",
      heading: {
        en: "4. The Verb 'DO' (do, does, did, doing, done) — Operator, Emphasis & Main Verb",
        bn: "৪. 'DO' Verb-এর সম্পূর্ণ ব্যবহার (প্রশ্ন, না-বাচক, জোরপ্রদান ও মূল ক্রিয়া)",
      },
      body: {
        en: "In Simple Present and Simple Past sentences that have NO other auxiliary verb, English calls in 'do / does / did' as a grammatical helper (called Do-Support) to build questions, negatives, and emphasis. Remember the single most important rule of 'do': the main verb right after do/does/did ALWAYS snaps back to its bare base form (V1)!",
        bn: "Present Simple ও Past Simple-এ অন্য কোনো Auxiliary না থাকলে প্রশ্ন, না-বাচক ও জোরপ্রদানের জন্য 'do / does / did' সাহায্যকারী হিসেবে আসে। এর সবচেয়ে জরুরি নিয়ম: do, does বা did-এর পরে মূল Verb সবসময় তার মূল বেস রূপে (V1) বসে—কখনো '-s/-es' বা V2 হয় না!",
      },
      formula: "do / does / did  +  (not)  +  BASE VERB (V1)   —   NEVER add '-s' or Past '-ed / V2' to the main verb!",
      table: {
        caption: {
          en: "All 6 Jobs of 'DO' in English",
          bn: "ইংরেজিতে 'DO'-এর ৬টি সম্পূর্ণ ব্যবহার",
        },
        headers: [
          { en: "Use", bn: "ব্যবহার" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Forming Questions (Present & Past Simple)", bn: "১. প্রশ্ন গঠন (Present ও Past Simple)" },
            "Do you speak Bengali? · Does she live in Debra? · Did the parcel arrive on time?",
          ],
          [
            { en: "2. Forming Negatives", bn: "২. না-বাচক বাক্য গঠন" },
            "I do not (don't) mind. · He does not (doesn't) drink coffee. · They did not (didn't) forget.",
          ],
          [
            { en: "3. Negative Imperatives (Even with 'Be'!)", bn: "৩. নিষেধসূচক আদেশ ('Be'-এর সাথেও বসে!)" },
            "Don't panic! · Don't touch that wire. · Don't be late! (The ONLY place 'do' pairs with 'be'!)",
          ],
          [
            { en: "4. Emphatic 'Do' (Adding Strong Stress / Politeness)", bn: "৪. জোরপ্রদান ও বিনয়ী অনুরোধ (Emphatic Do)" },
            "I DO understand what you mean! · She DOES work hard! · He DID submit the form yesterday! · Do sit down! / Do come in! (warm, polite invitation)",
          ],
          [
            { en: "5. Pro-Verb Substitution (Avoiding Repetition)", bn: "৫. পুনরাবৃত্তি এড়ানো (Verb-এর বদলে বসে)" },
            "Riya writes faster than Kabir does (= writes). · 'Who broke the cup?' — 'He did (= broke it).'",
          ],
          [
            { en: "6. Full Main Verb (Performing Work / Tasks)", bn: "৬. মূল ক্রিয়া হিসেবে কাজ করা (Aux + Main একসাথে!)" },
            "What do you do? (Aux 'do' + Main 'do') · She does her homework daily. · He didn't do anything wrong. · Did you do the dishes?",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Does he knows the address? No, he didn't went there yesterday.",
          correct: "Does he know the address? No, he didn't go there yesterday.",
          explanation: {
            en: "'Does' already carries the 3rd-person '-s', and 'didn't' already carries the Past Tense—so the main verb must return to bare V1 ('know', 'go').",
            bn: "'Does'-এ '-s' এবং 'didn't'-এ Past Tense চলে আসায় মূল Verb-এ আর '-s' বা V2 বসবে না ('know', 'go')।",
          },
        },
        {
          incorrect: "Wait—when do we NOT use 'do' in a Wh-question?",
          correct: "Subject Wh-Questions take NO 'do': 'Who broke the vase?' / 'What happened?' (Compare Object question: 'Who did you call?')",
          explanation: {
            en: "When Who/What/Which IS the subject performing the verb, omit 'do/does/did' (unless emphasizing: 'Who DID break it?').",
            bn: "যখন Who বা What নিজেই Subject হয়, তখন সাধারণ প্রশ্নে 'do/does/did' বসে না: 'Who called you?' (কিন্তু Object প্রশ্নে: 'Who did you call?')।",
          },
        },
      ],
    },
    {
      id: "short-answers-and-so-neither",
      heading: {
        en: "5. Auxiliaries in Short Answers, Echoes & 'So / Neither' Replies",
        bn: "৫. সংক্ষিপ্ত উত্তর, Echo ও 'So / Neither' গঠনে Auxiliary-র ভূমিকা",
      },
      body: {
        en: "Native English rarely answers a Yes/No question with a bare 'Yes' or 'No' (which can sound abrupt) and rarely repeats the entire verb phrase. Instead, it echoes ONLY the matching Auxiliary Verb—and uses the same auxiliary to agree with someone using 'So' (positive) or 'Neither / Nor' (negative).",
        bn: "স্বাভাবিক ইংরেজিতে হ্যাঁ/না প্রশ্নের উত্তরে পুরো বাক্য না বলে কেবল সঠিক Auxiliary Verb-টি পুনরাবৃত্তি করা হয়। একইভাবে অন্যের কথার সাথে একমত হতে হ্যাঁ-বাচকে 'So' এবং না-বাচকে 'Neither / Nor'-এর সাথে Auxiliary বসানো হয়।",
      },
      formula: "Positive Agreement: So + Aux + Subject (So am I / So do I)   ||   Negative Agreement: Neither/Nor + Aux + Subject (Neither did I / Neither have I)",
      table: {
        caption: {
          en: "Short Answers, Echoes & Agreement Patterns",
          bn: "সংক্ষিপ্ত উত্তর ও একমত প্রকাশের সম্পূর্ণ ছক",
        },
        headers: [
          { en: "Statement / Question", bn: "প্রশ্ন বা উক্তি" },
          { en: "Natural Auxiliary Response", bn: "সঠিক সংক্ষিপ্ত উত্তর / প্রতিক্রিয়া" },
        ],
        rows: [
          [
            "Are you ready?",
            "Yes, I am. (NEVER *Yes, I'm!)  /  No, I'm not.",
          ],
          [
            "Has she finished the draft?",
            "Yes, she has. (NEVER *Yes, she's!)  /  No, she hasn't.",
          ],
          [
            "Did they attend the workshop?",
            "Yes, they did.  /  No, they didn't.",
          ],
          [
            "I am learning TypeScript. / Riya likes green tea.",
            "So am I! (= I am too.)  /  So do I! (= I do too.)",
          ],
          [
            "I wasn't tired. / He didn't watch the match.",
            "Neither was I! (= I wasn't either.)  /  Neither did I! (= I didn't either.)",
          ],
          [
            "Contrast / Disagreement",
            "A: 'He works on Sundays.' → B: 'Does he? I don't.'  |  A: 'I haven't been to Sikkim.' → B: 'Really? I have!'",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Q: 'Is he a developer?' — A: 'Yes, he's.'  |  Statement: 'I don't like humid weather.' — Reply: 'So don't I.'",
          correct: "Q: 'Is he a developer?' — A: 'Yes, he is.'  |  Statement: 'I don't like humid weather.' — Reply: 'Neither do I.' (or: 'I don't either.')",
          explanation: {
            en: "1) NEVER contract a POSITIVE short answer at the end of a sentence (*Yes, I'm / *Yes, he's). 2) Agree with a negative statement using 'Neither + POSITIVE aux + Subject' ('Neither do I'), never 'So don't I'.",
            bn: "১) হ্যাঁ-বাচক সংক্ষিপ্ত উত্তরের শেষে কখনো সংক্ষিপ্ত রূপ বসে না ('Yes, he is', কখনো '*Yes, he's' নয়)। ২) না-বাচক উক্তির সাথে একমত হতে 'Neither + হ্যাঁ-বাচক Aux + Subject' ('Neither do I') বসে।",
          },
        },
      ],
    },
    {
      id: "contractions-and-decoding",
      heading: {
        en: "6. Contractions & Decoding Ambiguous 's and 'd Instantly",
        bn: "৬. সংক্ষিপ্ত রূপ (Contractions) এবং 's ও 'd চেনার নির্ভুল কৌশল",
      },
      body: {
        en: "In spoken and everyday written English, primary auxiliaries contract heavily. Two contractions look identical on paper—'s (could be 'is' or 'has') and 'd (could be 'had' or 'would'). You can decode them in half a second simply by looking at the word immediately following them!",
        bn: "কথ্য ও স্বাভাবিক ইংরেজিতে Primary Auxiliary প্রায়ই সংক্ষিপ্ত হয়ে যায়। এর মধ্যে দুটি সংক্ষিপ্ত রূপ দেখতে এক—'s (যা 'is' বা 'has' হতে পারে) এবং 'd (যা 'had' বা 'would' হতে পারে)। ঠিক পরের শব্দটি দেখেই মুহূর্তে এদের আসল রূপ চেনা যায়।",
      },
      table: {
        caption: {
          en: "How to Decode 's and 'd with 100% Accuracy",
          bn: "'s এবং 'd চেনার ১০০% নির্ভুল ছক",
        },
        headers: [
          { en: "Contraction + Next Word", bn: "সংক্ষিপ্ত রূপ + পরের শব্দ" },
          { en: "Hidden Auxiliary", bn: "আসল Auxiliary" },
          { en: "Example & Full Form", bn: "উদাহরণ ও পূর্ণ রূপ" },
        ],
        rows: [
          ["'s + V-ing", "is", "She's working. = She is working."],
          ["'s + Adjective / Noun / Place", "is", "He's honest. / It's a sunny day. / She's at home."],
          ["'s + V3 (Active — Subject did it)", "has", "He's finished the quiz. = He has finished. · She's gone out. = She has gone out."],
          ["'s + V3 (Passive — Done to Subject)", "is", "This table's made of teak. = This table is made of teak."],
          ["'s + got / been", "has", "He's got a plan. = He has got. · It's been raining. = It has been raining."],
          ["'d + V3 (Past Participle)", "had", "She'd already left. = She had already left."],
          ["'d + better", "had", "You'd better hurry. = You had better hurry."],
          ["'d + Base Verb (V1) / rather", "would", "I'd love some tea. = I would love. · I'd rather stay. = I would rather stay."],
        ],
      },
      examples: [
        {
          en: "Standard Negative Contractions: isn't · aren't · wasn't · weren't · haven't · hasn't · hadn't · don't · doesn't · didn't.",
          bn: "প্রচলিত না-বাচক সংক্ষিপ্ত রূপ (ফর্মাল একাডেমিক প্রবন্ধে পূর্ণ রূপ 'is not', 'does not' লেখাই শ্রেয়)।",
        },
        {
          en: "Special 'am not' rule: In statements use 'I'm not' (never *I amn't). In tag questions & negative questions, standard English uses 'aren't I?' ('I'm on time, aren't I?' / 'Aren't I invited?'). Avoid non-standard slang 'ain't' in formal or exam writing.",
          bn: "'am not'-এর সংক্ষিপ্ত রূপ বিবৃতিতে 'I'm not', কিন্তু প্রশ্ন ও Question Tag-এ সবসময় 'aren't I?' হয়। ফর্মাল বা পরীক্ষার ইংরেজিতে কখনো 'ain't' ব্যবহার করবেন না।",
        },
      ],
    },
    {
      id: "stacking-auxiliaries",
      heading: {
        en: "7. Preview: How Primary Auxiliaries Stack Together in One Verb Phrase",
        bn: "৭. একাধিক Auxiliary একসাথে বসার নির্দিষ্ট ক্রম",
      },
      body: {
        en: "As you move into Tenses and Passive Voice, you will see up to three or four auxiliaries standing in one verb phrase. They ALWAYS appear in one rigid left-to-right order—and ONLY the VERY FIRST verb changes for Tense and Subject agreement!",
        bn: "পরবর্তী অধ্যায়গুলোতে (Tense ও Voice) একই বাক্যে একাধিক Auxiliary একসাথে বসতে দেখবেন। এদের ক্রম সবসময় স্থির থাকে এবং কেবল একেবারে প্রথম Verb-টিই Tense ও Subject অনুযায়ী পরিবর্তিত হয়।",
      },
      formula: "[Modal]  →  [HAVE (Perfect) + V3]  →  [BE (Continuous) + V-ing]  →  [BE (Passive) + V3]  →  [MAIN VERB]",
      examples: [
        {
          en: "1 Aux: She [is] writing. (Be + V-ing)  |  She [has] written. (Have + V3)",
          bn: "১টি Auxiliary: বর্তমান ঘটমান ও পুরাঘটিত রূপ।",
        },
        {
          en: "2 Aux: The letter [has been] written. (Have + been + V3 = Present Perfect Passive)",
          bn: "২টি Auxiliary: চিঠিটি লেখা হয়ে গেছে।",
        },
        {
          en: "3 Aux: The road [will have been] repaired by June. (Modal + Have + Be + V3)",
          bn: "৩টি Auxiliary: জুনের মধ্যে রাস্তাটি মেরামত হয়ে যাবে।",
        },
      ],
    },
  ],
  drill: [
    {
      id: "l13-q1",
      prompt: {
        en: "In 'She has already completed her assignment', what grammatical role does 'has' play?",
        bn: "'She has already completed her assignment.' — এখানে 'has' কোন ভূমিকা পালন করছে?",
      },
      options: [
        "Main Verb (showing possession)",
        "Primary Auxiliary Verb (forming Present Perfect)",
        "Modal Auxiliary Verb",
        "Linking Verb",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Has' combines with the past participle 'completed' (V3) to form the Present Perfect tense, making it a Primary Auxiliary.",
        bn: "'Has' এখানে মূল Verb 'completed' (V3)-কে Present Perfect Tense গঠনে সাহায্য করছে, তাই এটি Primary Auxiliary।",
      },
    },
    {
      id: "l13-q2",
      prompt: {
        en: "In 'He has two notebooks in his backpack', what role does 'has' play?",
        bn: "'He has two notebooks in his backpack.' — এখানে 'has' কোন ধরনের Verb?",
      },
      options: [
        "Auxiliary Verb",
        "Main Verb (showing possession)",
        "Modal Verb",
        "Non-Finite Verb",
      ],
      correctIndex: 1,
      explanation: {
        en: "There is no other verb in the sentence—'has' carries the full meaning of ownership as the Main Verb.",
        bn: "বাক্যে অন্য কোনো Verb নেই এবং 'has' সরাসরি মালিকানা প্রকাশ করছে, তাই এটি এখানে Main Verb।",
      },
    },
    {
      id: "l13-q3",
      prompt: {
        en: "Choose the sentence that uses 'do / does / did' with zero mistakes:",
        bn: "'Do / does / did'-এর সম্পূর্ণ নির্ভুল ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "Does Riya knows where the library is?",
        "Did he finished the report before five?",
        "What does your brother do on weekends?",
        "Why didn't you went to the seminar?",
      ],
      correctIndex: 2,
      explanation: {
        en: "'What does your brother do?' correctly pairs auxiliary 'does' with bare base main verb 'do' (V1). The others wrongly use 'knows', 'finished', and 'went' after does/did.",
        bn: "'Does' (Auxiliary) + 'do' (Main Verb V1) সম্পূর্ণ সঠিক। বাকিগুলোতে does/did-এর পরে ভুলভাবে '-s' বা V2 বসানো হয়েছে।",
      },
    },
    {
      id: "l13-q4",
      prompt: {
        en: "Which sentence uses 'have' vs. 'have got' correctly?",
        bn: "'Have' এবং 'have got'-এর সম্পূর্ণ সঠিক ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "Do you have got an extra charger?",
        "I had got a fever last Tuesday.",
        "She has got breakfast at 8 a.m. every day.",
        "Have you got a spare pen? / Did you have time yesterday?",
      ],
      correctIndex: 3,
      explanation: {
        en: "'Have got' takes NO 'do', works ONLY in Present Simple (not '*had got'), and is NOT used for meals/actions.",
        bn: "'Have got'-এর সাথে 'do' বসে না, এটি অতীতকালে ('*had got') বসে না এবং খাওয়া/কাজের ক্ষেত্রেও বসে না।",
      },
    },
    {
      id: "l13-q5",
      prompt: {
        en: "Where is the ONLY place in standard English that 'do' pairs directly with 'be'?",
        bn: "মান্য ইংরেজিতে কোন একমাত্র ক্ষেত্রে 'do' এবং 'be' একসাথে বসতে পারে?",
      },
      options: [
        "Present Simple questions (*Do you be ready?)",
        "Past Simple negatives (*He didn't be late)",
        "Imperative commands & polite advice (Don't be afraid! / Do be careful!)",
        "Present Continuous (*I do be working)",
      ],
      correctIndex: 2,
      explanation: {
        en: "Imperatives take 'Don't be...' (negative command) and 'Do be...' (emphatic advice). Declaratives and questions never combine 'do' with 'be'.",
        bn: "কেবল আদেশ বা উপদেশমূলক বাক্যে (Imperative) 'Don't be late!' বা 'Do be careful!' রূপে 'do' ও 'be' একসাথে বসে।",
      },
    },
    {
      id: "l13-q6",
      prompt: {
        en: "Choose the completely natural, grammatically correct short answer and agreement pair:",
        bn: "সঠিক সংক্ষিপ্ত উত্তর এবং একমত প্রকাশের জোড়া কোনটি?",
      },
      options: [
        "Q: 'Are you coming?' — A: 'Yes, I'm.'  |  'I didn't see him.' — 'So didn't I.'",
        "Q: 'Are you coming?' — A: 'Yes, I am.'  |  'I didn't see him.' — 'Neither did I.'",
        "Q: 'Are you coming?' — A: 'Yes, I do.'  |  'I didn't see him.' — 'Neither didn't I.'",
        "Q: 'Are you coming?' — A: 'Yes, I'm.'  |  'I didn't see him.' — 'Neither did I.'",
      ],
      correctIndex: 1,
      explanation: {
        en: "Never contract a positive short answer ('Yes, I am'). Agree with a negative past statement using 'Neither + positive aux + Subject' ('Neither did I').",
        bn: "হ্যাঁ-বাচক সংক্ষিপ্ত উত্তরে 'Yes, I am' (অসংক্ষিপ্ত) এবং না-বাচক উক্তির সাথে একমত হতে 'Neither did I' বসবে।",
      },
    },
    {
      id: "l13-q7",
      prompt: {
        en: "Decode the two contractions in: 'She's already left, and he's waiting outside.'",
        bn: "'She's already left, and he's waiting outside.' — এই দুটি 's এর পূর্ণ রূপ যথাক্রমে কী?",
      },
      options: [
        "She is / he is",
        "She has / he has",
        "She has / he is",
        "She is / he has",
      ],
      correctIndex: 2,
      explanation: {
        en: "'s + active V3 ('left') = 'She has'; 's + V-ing ('waiting') = 'he is'.",
        bn: "Active V3 ('left')-এর আগে 's মানে 'has' ('She has left'), আর V-ing ('waiting')-এর আগে 's মানে 'is' ('he is waiting')।",
      },
    },
    {
      id: "l13-q8",
      prompt: {
        en: "Decode the two contractions in: 'I'd love to join, though I'd already promised Kabir.'",
        bn: "'I'd love to join, though I'd already promised Kabir.' — এই দুটি 'd এর পূর্ণ রূপ যথাক্রমে কী?",
      },
      options: [
        "I had / I would",
        "I would / I had",
        "I would / I would",
        "I had / I had",
      ],
      correctIndex: 1,
      explanation: {
        en: "'d + base verb V1 ('love') = 'I would'; 'd + past participle V3 ('promised') = 'I had'.",
        bn: "V1 ('love')-এর আগে 'd মানে 'would', আর V3 ('promised')-এর আগে 'd মানে 'had'।",
      },
    },
    {
      id: "l13-q9",
      prompt: {
        en: "Why is 'She had had dinner before the guests arrived' completely grammatical?",
        bn: "'She had had dinner before the guests arrived.' — বাক্যটিতে পরপর দুবার 'had' বসা সম্পূর্ণ সঠিক কেন?",
      },
      options: [
        "It is a typo and should be one 'had'",
        "The first 'had' is the Past Perfect auxiliary, and the second 'had' is the V3 of main verb 'have' (= eaten)",
        "Both 'had's are modal verbs",
        "The first 'had' is for emphasis like 'did'",
      ],
      correctIndex: 1,
      explanation: {
        en: "Past Perfect requires 'had' (Auxiliary) + V3 of the main verb. Because the main verb is 'have' (= eat), its V3 is also 'had' → 'had had'.",
        bn: "প্রথম 'had' হলো Past Perfect Tense-এর Auxiliary, আর দ্বিতীয় 'had' হলো মূল ক্রিয়া 'have' (খাওয়া)-এর Past Participle (V3)।",
      },
    },
    {
      id: "l13-q10",
      prompt: {
        en: "In 'I DO appreciate your patience!', why is 'DO' placed inside an affirmative statement?",
        bn: "'I DO appreciate your patience!' — হ্যাঁ-বাচক বাক্যে এখানে 'DO' ব্যবহারের উদ্দেশ্য কী?",
      },
      options: [
        "It makes the sentence Past Tense",
        "It is a grammatical error",
        "It is Emphatic 'Do' used to strongly stress sincerity or contrast",
        "It turns 'appreciate' into a noun",
      ],
      correctIndex: 2,
      explanation: {
        en: "Placing stressed 'do / does / did' before V1 in an affirmative sentence adds strong emphasis, sincerity, or contrast.",
        bn: "হ্যাঁ-বাচক বাক্যে V1-এর আগে 'do/does/did' বসিয়ে আন্তরিকতা বা বক্তব্যের ওপর বিশেষ জোর (Emphasis) প্রকাশ করা হয়।",
      },
    },
  ],
};
