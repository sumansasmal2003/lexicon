import { LessonContent } from "../types";

export const lesson40: LessonContent = {
  number: "40",
  slug: "embedded-questions-and-tags",
  stage: "stage-5",
  cefr: "B1–C1",
  readTime: "26 min read",
  title: {
    en: "Advanced Questions, Embedded Questions & Question Tags",
    bn: "উচ্চতর প্রশ্ন গঠন, পরোক্ষ প্রশ্ন (Embedded) এবং Question Tags",
  },
  subtitle: {
    en: "Master every advanced question form in English—embedded indirect question syntax, all 12 irregular Question Tag rules (aren't I, Let's, semi-negatives, I don't think), rising vs. falling intonation, same-polarity tags, reply tags, and rhetorical/echo questions.",
    bn: "ইংরেজিতে প্রশ্ন গঠনের সব উচ্চতর নিয়ম আয়ত্ত করুন—Embedded Question-এর শব্দক্রম, Question Tag-এর ১২টি বিশেষ ও ব্যতিক্রমী নিয়ম (aren't I, Let's, Semi-Negative, I don't think), কণ্ঠস্বরের ওঠানামা, Same-Polarity Tag, Reply Tag এবং আলংকারিক প্রশ্নসহ।",
  },
  sections: [
    {
      id: "embedded-questions-mastery",
      heading: {
        en: "1. Embedded (Indirect) Questions: Politeness Openers, Word Order & Punctuation",
        bn: "১. Embedded (পরোক্ষ) প্রশ্ন: ভদ্র সূচনা, শব্দক্রম ও বিরামচিহ্ন",
      },
      body: {
        en: "Direct questions ('Where is the station?') can sound abrupt with strangers, seniors, or clients. Placing a polite lead-in phrase before a question softens it into an EMBEDDED QUESTION. Because the inner question is now a Noun Clause, you MUST switch from question order back to STATEMENT order (Subject BEFORE Verb) and delete 'do / does / did'!",
        bn: "অপরিচিত ব্যক্তি, শিক্ষক বা সহকর্মীকে সরাসরি প্রশ্ন করলে তা কখনো কখনো রূঢ় শোনাতে পারে। শুরুতে একটি ভদ্র বাক্যাংশ ('Could you tell me...', 'Do you know...', 'I was wondering...') জুড়ে দিলে তা Embedded (পরোক্ষ) প্রশ্ন হয়ে যায়। এর ভেতরের অংশটি যেহেতু Noun Clause, তাই এখানে 'do / does / did' বাদ পড়ে এবং Subject সবসময় Verb-এর আগে বসে!",
      },
      formula: "Polite Opener  +  Wh-word / if / whether  +  Subject  +  Verb  (NO do/does/did! NO Aux+S inversion!)",
      table: {
        caption: {
          en: "Direct Question → Polished Embedded Question Transformations",
          bn: "সরাসরি প্রশ্ন থেকে মার্জিত Embedded প্রশ্নে রূপান্তর",
        },
        headers: [
          { en: "Question Type", bn: "প্রশ্নের ধরন" },
          { en: "Direct Question", bn: "সরাসরি প্রশ্ন" },
          { en: "Polished Embedded Form", bn: "সঠিক Embedded রূপ" },
        ],
        rows: [
          [
            { en: "1. Wh- with 'do / does / did'", bn: "১. do/does/did-যুক্ত Wh-প্রশ্ন" },
            "When did the express depart?",
            "Could you tell me when the express departed? (Drop 'did', restore V2!)",
          ],
          [
            { en: "2. Wh- with 'be' / Auxiliary / Modal", bn: "২. be / Auxiliary / Modal-যুক্ত" },
            "Where is the registrar's office? · How long will it take?",
            "Do you happen to know where the registrar's office is? · I wonder how long it will take.",
          ],
          [
            { en: "3. Yes / No Question (Add 'if / whether'!)", bn: "৩. Yes/No প্রশ্ন ('if / whether' যোগ করুন)" },
            "Has the parcel arrived yet?",
            "Do you know whether (or: if) the parcel has arrived yet?",
          ],
          [
            { en: "4. Subject Wh-Question (Order Stays Same!)", bn: "৪. Subject Wh-প্রশ্ন (ক্রম বদলায় না!)" },
            "Who designed this syllabus?",
            "Can you tell me who designed this syllabus? ('Who' is already the Subject!)",
          ],
          [
            { en: "5. Extra-Polite 'Would you mind telling me...'", bn: "৫. অতি ভদ্র সূচনা ('Would you mind telling me...')" },
            "Why was the meeting moved?",
            "Would you mind telling me why the meeting was moved? (Ends in '?' because 'Would you mind...?' is a question!)",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "I was wondering what time does the library close? · Could you tell me is this seat free?",
          correct: "I was wondering what time the library closes. · Could you tell me whether (or: if) this seat is free?",
          explanation: {
            en: "1) Drop 'does', conjugate 'closes', and end 'I was wondering...' with a PERIOD (.) because it is a statement! 2) Embedded Yes/No questions MUST insert 'if / whether' and un-invert 'this seat is'.",
            bn: "১) 'does' বাদ দিয়ে 'closes' বসবে এবং 'I was wondering...' একটি বিবৃতি বলে শেষে দাঁড়ি (.) বসবে। ২) Yes/No প্রশ্নে 'if / whether' বসিয়ে 'this seat is' লিখতে হবে।",
          },
        },
      ],
    },
    {
      id: "question-tags-core-mechanics",
      heading: {
        en: "2. Question Tags: Core Polarity Law & Auxiliary Matching",
        bn: "২. Question Tag-এর মূল সূত্র (বিপরীত মেরু ও Auxiliary নির্বাচন)",
      },
      body: {
        en: "A Question Tag is a mini-question clipped onto the end of a statement (after a comma) to check facts or invite agreement ('You revised Stage 4, didn't you?'). Four mechanical rules govern every standard tag: (1) Reverse the polarity (Positive → Negative; Negative → Positive). (2) Reuse the FIRST auxiliary/modal from the statement—or bring in 'do / does / did' if none exists. (3) Always use CONTRACTED negative forms in tags ('isn't', 'doesn't', 'won't' — NEVER '*is not he?'). (4) Always end with a SUBJECT PRONOUN (NEVER repeat a noun like '*didn't Kabir?').",
        bn: "কোনো বিবৃতির শেষে কমা দিয়ে যে ছোট প্রশ্ন জুড়ে দিয়ে তথ্য যাচাই বা সম্মতি চাওয়া হয়, তাকে Question Tag বলে। মূল ৪টি নিয়ম: (১) বাক্য হ্যাঁ-বাচক হলে Tag না-বাচক, আর বাক্য না-বাচক হলে Tag হ্যাঁ-বাচক হয়। (২) প্রথম Auxiliary-টি ব্যবহার করুন (না থাকলে do/does/did)। (৩) না-বাচক Tag সবসময় সংক্ষিপ্ত ('isn't, didn't, won't') হয়। (৪) Tag-এর শেষে কখনো Noun বসে না—সবসময় Subject Pronoun বসে!",
      },
      formula: "Positive Statement , Negative Aux (n't) + Pronoun?   ||   Negative Statement , Positive Aux + Pronoun?",
      table: {
        caption: {
          en: "Standard Question Tags Across Tenses & Modals",
          bn: "বিভিন্ন Tense ও Modal-এ সাধারণ Question Tag-এর রূপ",
        },
        headers: [
          { en: "Statement", bn: "মূল বিবৃতি" },
          { en: "Question Tag", bn: "সঠিক Question Tag" },
          { en: "Rule Applied", bn: "প্রযুক্ত নিয়ম" },
        ],
        rows: [
          ["Riya speaks fluent Bengali,", "doesn't she?", "Present Simple 3rd sing. → doesn't + pronoun"],
          ["They didn't miss the train,", "did they?", "Negative Past Simple → positive 'did'"],
          ["Suman has been coding since dawn,", "hasn't he?", "Reuse ONLY the FIRST auxiliary ('has')"],
          ["You won't forget the admit card,", "will you?", "'won't' flips cleanly to 'will'"],
          ["He shouldn't have rushed,", "should he?", "Reuse modal 'should'"],
          ["We have to submit it by Friday,", "don't we?", "'have to' uses do-support ('don't / didn't')!"],
          ["She has a quiet study room,", "doesn't she? (UK also: hasn't she?)", "Possessive main verb 'have' takes 'doesn't' in modern global English"],
        ],
      },
    },
    {
      id: "twelve-irregular-question-tags",
      heading: {
        en: "3. Master Exam Bank: All 12 Special & Irregular Question Tag Rules",
        bn: "৩. পরীক্ষার মাস্টার তালিকা: Question Tag-এর ১২টি ব্যতিক্রমী ও বিশেষ নিয়ম",
      },
      body: {
        en: "Standard tags are easy—board and competitive exams score you almost exclusively on the 12 special exceptions below! Memorize this table row by row to eliminate every single tag trap permanently.",
        bn: "বোর্ড ও চাকরির পরীক্ষায় সাধারণ Question Tag নয়, বরং নিচের ১২টি বিশেষ ও ব্যতিক্রমী নিয়ম থেকেই প্রায় শতভাগ প্রশ্ন আসে। প্রতিটি সারি মনোযোগ দিয়ে আয়ত্ত করুন:",
      },
      table: {
        caption: {
          en: "All 12 High-Yield Irregular Question Tag Rules",
          bn: "Question Tag-এর ১২টি সর্বাধিক গুরুত্বপূর্ণ ব্যতিক্রমী নিয়ম",
        },
        headers: [
          { en: "Special Case", bn: "বিশেষ ক্ষেত্র" },
          { en: "Exact Tag Formula", bn: "নির্ভুল Tag" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. 'I am' (Positive) vs. 'I am not' (Negative)", bn: "১. 'I am' বনাম 'I am not'" },
            "I am → AREN'T I?   |   I'm not → AM I?",
            "I'm on the right platform, aren't I? (NEVER *amn't I!) · I'm not interrupting you, am I?",
          ],
          [
            { en: "2. 'Let's' (Proposal) vs. 'Let me/him/us' (Permission)", bn: "২. 'Let's' (প্রস্তাব) বনাম 'Let + Obj' (অনুমতি)" },
            "Let's → SHALL WE?   |   Let me/him/us → WILL YOU?",
            "Let's revise Lesson 40, shall we? · Let's not waste time, shall we? · Let him finish, will you?",
          ],
          [
            { en: "3. Imperatives (Positive & Negative)", bn: "৩. আদেশ / অনুরোধ (Imperative)" },
            "Positive → will you? / won't you? / would you?  |  Negative ('Don't...') → WILL YOU? ONLY!",
            "Pass me the folder, will you? · Have a seat, won't you? (warm invitation) · Don't tell anyone, will you? (NEVER *won't you? after 'Don't'!)",
          ],
          [
            { en: "4. Semi-Negatives (Already Negative!)", bn: "৪. Semi-Negative শব্দ (আগে থেকেই না-বাচক!)" },
            "hardly, scarcely, barely, seldom, rarely, never, little, few, nothing, nobody → POSITIVE TAG!",
            "He seldom complains, does he? · She can barely hear us, can she? · Little was done, was it? (Contrast: 'A little' & 'A few' are POSITIVE → 'A few students came, didn't they?')",
          ],
          [
            { en: "5. Indefinite People (Everyone, Somebody, Nobody, Neither)", bn: "৫. অনির্দিষ্ট ব্যক্তি (Everyone, Nobody, Somebody)" },
            "Use plural pronoun THEY (+ plural auxiliary!)",
            "Everyone enjoyed the concert, didn't they? · Somebody left their umbrella, didn't they? · Nobody called, did they? (Positive tag for 'Nobody'!)",
          ],
          [
            { en: "6. Indefinite Things (Everything, Something, Nothing)", bn: "৬. অনির্দিষ্ট বস্তু (Everything, Something, Nothing)" },
            "Use singular pronoun IT",
            "Everything is backed up, isn't it? · Nothing went wrong, did it?",
          ],
          [
            { en: "7. Demonstratives & Existential 'There'", bn: "৭. This/That, These/Those ও 'There'" },
            "This/That → it · These/Those → they · There → there",
            "That was an inspiring talk, wasn't it? · Those aren't yours, are they? · There used to be a pond here, didn't there?",
          ],
          [
            { en: "8. 'Used to', 'Had better' & 'Would rather'", bn: "৮. Used to, Had better ও Would rather" },
            "used to → didn't · 'd better → hadn't · 'd rather → wouldn't",
            "She used to live in Debra, didn't she? · We'd better leave now, hadn't we? · You'd rather walk, wouldn't you?",
          ],
          [
            { en: "9. Opinion Openers ('I think / I believe / I suppose' + Clause)", bn: "৯. 'I think / I don't think' + ক্লজ (বড় ফাঁদ!)" },
            "1st Person 'I think/don't think/suppose' → Tag matches the SUBORDINATE clause! (2nd/3rd Person 'He thinks' → matches 'He'!)",
            "I think Riya is right, isn't she? (NOT *don't I?) · I don't think he will fail, will he? (Negative on 'I don't think' makes the tag POSITIVE!) · Contrast: Kabir thinks she is right, doesn't he?",
          ],
          [
            { en: "10. 'One' as General Subject & Collective Nouns", bn: "১০. সাধারণ কর্তা 'One' এবং Collective Noun" },
            "One → one (formal) / you · United collective → it · Divided → they",
            "One shouldn't judge hastily, should one? · The jury has reached its verdict, hasn't it? · The jury were divided, weren't they?",
          ],
          [
            { en: "11. 'Must' (Obligation vs. Logical Deduction)", bn: "১১. 'Must' (বাধ্যবাধকতা বনাম যৌক্তিক অনুমান)" },
            "Obligation → mustn't / needn't  |  Deduction → match the REAL verb/tense behind 'must'!",
            "Obligation: 'You must carry an ID, mustn't you?'  |  Deduction: 'You must be exhausted, aren't you?' · 'He must have missed the bus, didn't he / hasn't he?'",
          ],
          [
            { en: "12. 'All / Some / Most / None of us / you / them'", bn: "১২. 'All / Most / None of us / you / them'" },
            "Match the pronoun after 'of' ('us' → we, 'you' → you, 'them' → they)!",
            "Most of us enjoyed the workshop, didn't we? · None of them were late, were they?",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "I don't think the server crashed, do I? · Few passengers noticed the detour, didn't they?",
          correct: "I don't think the server crashed, did it? · Few passengers noticed the detour, did they?",
          explanation: {
            en: "1) With 1st-person 'I don't think...', match the embedded clause ('the server crashed' → 'it'), and carry the negative polarity from 'don't' to make the tag POSITIVE ('did it?'). 2) Bare 'few' (= almost none) is negative, so it takes a POSITIVE tag ('did they?').",
            bn: "১) 'I don't think...'-এর Tag পরের ক্লজের Subject ('it') অনুযায়ী হয় এবং 'don't' না-বাচক হওয়ায় Tag হ্যাঁ-বাচক ('did it?') হয়। ২) 'a' ছাড়া 'Few' নিজেই না-বাচক, তাই Tag হবে 'did they?'।",
          },
        },
      ],
    },
    {
      id: "intonation-same-polarity-and-reply-tags",
      heading: {
        en: "4. Intonation, Same-Polarity Tags & Conversational Reply Tags",
        bn: "৪. কণ্ঠস্বরের ওঠানামা (Intonation), Same-Polarity Tag ও Reply Tag",
      },
      body: {
        en: "In spoken English, the exact same question tag carries two totally different meanings depending on your voice pitch! Furthermore, native speakers frequently break the standard opposite-polarity rule on purpose using Same-Polarity Tags and short Reply Questions to keep dialogue warm and expressive.",
        bn: "কথ্য ইংরেজিতে কেবল কণ্ঠস্বর উঁচু বা নিচু করার ফলে একই Question Tag-এর অর্থ বদলে যায়। পাশাপাশি কথোপকথনকে প্রাণবন্ত রাখতে Same-Polarity Tag এবং সংক্ষিপ্ত Reply Question ব্যাপকভাবে ব্যবহৃত হয়।",
      },
      table: {
        caption: {
          en: "Pragmatics of Spoken Question Tags & Reply Questions",
          bn: "কথ্য ইংরেজিতে Tag-এর সুর, Same-Polarity ও Reply Question",
        },
        headers: [
          { en: "Feature", bn: "বৈশিষ্ট্য" },
          { en: "Pattern / Pitch", bn: "গঠন / কণ্ঠস্বর" },
          { en: "Meaning & Example", bn: "অর্থ ও উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Rising Pitch (↗) on Tag", bn: "১. উঁচু স্বর (Rising ↗)" },
            "Voice rises at the end of the tag",
            "GENUINE QUESTION — you are NOT sure and truly want confirmation: 'The train stops at Debra, doesn't it? ↗'",
          ],
          [
            { en: "2. Falling Pitch (↘) on Tag", bn: "২. নিচু স্বর (Falling ↘)" },
            "Voice drops at the end of the tag",
            "SEEKING AGREEMENT / SMALL TALK — you already know it's true: 'It's a lovely misty morning, isn't it? ↘'",
          ],
          [
            { en: "3. Same-Polarity Tag (+ , +)", bn: "৩. একই মেরুর Tag (+ , +)" },
            "Positive Statement + Positive Tag (ONLY +/+; never -/- in standard English!)",
            "Expresses SURPRISE, INTEREST, SUSPICION, or MILD SARCASM: 'Oh, so you built the entire site in one weekend, did you?' · 'You think you can outrun the rain, do you?'",
          ],
          [
            { en: "4. Conversational Reply Questions", bn: "৪. কথোপকথনের Reply Question" },
            "Same polarity as what Speaker A just said (Aux + Pronoun?)",
            "Shows active listening ('Really?!'): A: 'I've just published Lesson 40.' → B: 'Have you? That's awesome!'  |  A: 'I didn't sleep well.' → B: 'Didn't you? What happened?'",
          ],
        ],
      },
    },
    {
      id: "advanced-question-structures",
      heading: {
        en: "5. Five Advanced Question Forms (Negative, Rhetorical, Emphatic, Echo & Elliptical)",
        bn: "৫. আরও ৫টি উচ্চতর প্রশ্নের ধরন (Negative, Rhetorical, Emphatic, Echo ও Elliptical)",
      },
      body: {
        en: "Beyond basic Yes/No and Wh-questions, C1 English uses five expressive question patterns in debates, essays, journalism, and everyday conversation.",
        bn: "সাধারণ Yes/No ও Wh-প্রশ্নের বাইরে বিতর্ক, প্রবন্ধ, সংবাদ ও দৈনন্দিন সংলাপে নিচের ৫টি উচ্চতর প্রশ্ন-কাঠামো ব্যবহৃত হয়:",
      },
      table: {
        caption: {
          en: "5 Advanced Question Types for Fluent Speaking & Writing",
          bn: "সাবলীল ইংরেজির ৫টি উচ্চতর প্রশ্ন-ধরন",
        },
        headers: [
          { en: "Question Form", bn: "প্রশ্নের ধরন" },
          { en: "Purpose & Tone", bn: "উদ্দেশ্য ও ভাব" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Negative Questions (Polite Suggestion / Disbelief)", bn: "১. না-বাচক প্রশ্ন (পরামর্শ / অবিশ্বাস)" },
            "Why don't we...? · Wouldn't it be better...? · Didn't you hear...?",
            "Why don't we take a ten-minute break? · Wouldn't it be safer to back up first? · Haven't you read Byomkesh yet?!",
          ],
          [
            { en: "2. Rhetorical Questions", bn: "২. আলংকারিক প্রশ্ন (উত্তর জানাই আছে!)" },
            "Makes a strong persuasive point without expecting an answer (great in essays & speeches!)",
            "Who doesn't dream of fluent confidence? (= Everyone does!) · What use is speed without accuracy? (= None!)",
          ],
          [
            { en: "3. Emphatic Wh-Questions ('on earth / ever')", bn: "৩. বিস্ময় ও হতাশার জোরালো প্রশ্ন" },
            "Wh-word + on earth / in the world / ever (2 words!)",
            "Where on earth did I leave my glasses? · How ever did you fix that in five minutes? (Avoid 'whatever' as 1 word in formal questions!)",
          ],
          [
            { en: "4. Echo & Checking Questions", bn: "৪. Echo প্রশ্ন (বিস্ময় বা পুনঃশ্রবণ)" },
            "Keep the Wh-word IN PLACE at the end instead of fronting it!",
            "A: 'He cycled 140 kilometers yesterday.' → B: 'He cycled HOW FAR?!' · 'You met WHO at the book fair?'",
          ],
          [
            { en: "5. Short Elliptical & 'What/How about' Questions", bn: "৫. সংক্ষিপ্ত Elliptical এবং 'What/How about' প্রশ্ন" },
            "Drop predictable words in casual speech; use 'What/How about + Noun / V-ing?' for suggestions",
            "Ready to start? (= Are you ready?) · Need a hand? · How about testing this on mobile? · What about tomorrow morning?",
          ],
        ],
      },
    },
    {
      id: "top-eight-question-tag-traps",
      heading: {
        en: "6. Top 8 Embedded Question & Question Tag Traps Audit",
        bn: "৬. Embedded Question ও Question Tag-এর ৮টি প্রধান পরীক্ষার ফাঁদ",
      },
      body: {
        en: "Review these eight high-frequency traps right before starting the practice drill—every single one is a classic competitive-exam favorite.",
        bn: "অনুশীলনীর আগে নিচের ৮টি ক্লাসিক পরীক্ষার ভুল ও তাদের সঠিক রূপ এক নজরে ঝালিয়ে নিন:",
      },
      table: {
        caption: {
          en: "8 High-Risk Question & Tag Traps Repaired",
          bn: "প্রশ্ন ও Question Tag-এর ৮টি বড় ভুল ও সমাধান",
        },
        headers: [
          { en: "Trap", bn: "ফাঁদ" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          ["1. Inverted Embedded Question", "*Do you know where does Riya live?", "Do you know where Riya lives?"],
          ["2. '*Amn't I?' or '*Isn't I?'", "*I am next in line, amn't I?", "I am next in line, aren't I?"],
          ["3. Negative Tag After Semi-Negatives", "*He rarely misses class, doesn't he?", "He rarely misses class, does he?"],
          ["4. Singular 'he/she' After 'Everyone / Nobody'", "*Everyone passed the test, didn't he?", "Everyone passed the test, didn't they?"],
          ["5. Wrong Tag After 'I don't think'", "*I don't think she knows, do I?", "I don't think she knows, does she?"],
          ["6. '*Won't you?' After Negative Imperative", "*Don't touch the wet paint, won't you?", "Don't touch the wet paint, will you?"],
          ["7. Noun Repeated in Tag", "*Kolkata is humid in June, isn't Kolkata?", "Kolkata is humid in June, isn't it?"],
          ["8. Confusing 'A little' (+) vs. 'Little' (−)", "*A little sugar is left, is it?", "A little sugar is left, isn't it? (Contrast: 'Little hope remains, does it?')"],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l40-q1",
      prompt: {
        en: "Convert into a polite Embedded Question cleanly: 'What time did the Rupasi Bangla Express arrive?' → 'Could you tell me ___?'",
        bn: "সঠিক Embedded Question-এ রূপান্তর করুন: 'Could you tell me ___?'",
      },
      options: [
        "what time did the Rupasi Bangla Express arrive",
        "what time arrived the Rupasi Bangla Express",
        "what time the Rupasi Bangla Express arrived",
        "did what time the Rupasi Bangla Express arrive",
      ],
      correctIndex: 2,
      explanation: {
        en: "Drop 'did', conjugate the main verb back to Past Simple ('arrived'), and keep Subject BEFORE Verb: 'what time the Rupasi Bangla Express arrived'.",
        bn: "'did' বাদ দিয়ে Verb-কে Past Simple ('arrived') করতে হবে এবং Subject-কে Verb-এর আগে বসাতে হবে।",
      },
    },
    {
      id: "l40-q2",
      prompt: {
        en: "Choose the ONLY correctly punctuated and ordered pair of Embedded Questions:",
        bn: "শব্দক্রম ও বিরামচিহ্ন উভয় দিক থেকে একমাত্র সঠিক জোড়া কোনটি?",
      },
      options: [
        "I wonder whether the café is still open?  |  Do you know who wrote this poem.",
        "I wonder whether the café is still open.  |  Do you know who wrote this poem?",
        "I wonder if is the café still open.  |  Do you know who did write this poem?",
        "I wonder whether the café is still open.  |  Do you know who did wrote this poem?",
      ],
      correctIndex: 1,
      explanation: {
        en: "'I wonder...' is a statement (ends in '.'), while 'Do you know...?' is a question (ends in '?'), and subject Wh-question 'who wrote' keeps its order without 'did'.",
        bn: "'I wonder...' বিবৃতি বলে শেষে দাঁড়ি (.), আর 'Do you know...?' প্রশ্ন বলে শেষে '?' এবং Subject প্রশ্ন 'who wrote'-এ 'did' বসে না।",
      },
    },
    {
      id: "l40-q3",
      prompt: {
        en: "Complete BOTH 'I am' tags accurately: 'I'm still invited to the seminar, ___? After all, I'm not too late, ___?'",
        bn: "'I am' ও 'I am not'-এর সঠিক Question Tag জোড়া বেছে নিন:",
      },
      options: [
        "amn't I / am I",
        "aren't I / am I",
        "aren't I / aren't I",
        "isn't I / am I",
      ],
      correctIndex: 1,
      explanation: {
        en: "Positive 'I am' ALWAYS takes 'aren't I?', while negative 'I'm not' takes standard 'am I?'.",
        bn: "হ্যাঁ-বাচক 'I am'-এ সবসময় 'aren't I?' এবং না-বাচক 'I'm not'-এ 'am I?' বসে।",
      },
    },
    {
      id: "l40-q4",
      prompt: {
        en: "Contrast 'Let's' (proposal) vs. 'Let + person' (permission) vs. Negative Imperative: 'Let's review the logs, ___? And don't delete the backup, ___?'",
        bn: "'Let's' এবং না-বাচক Imperative-এর সঠিক Tag জোড়া বেছে নিন:",
      },
      options: [
        "will we / won't you",
        "shall we / will you",
        "shall we / won't you",
        "don't we / will you",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Let's' (joint proposal) ALWAYS takes 'shall we?'; Negative Imperative ('Don't...') ALWAYS takes positive 'will you?'.",
        bn: "'Let's'-এর Tag সর্বদা 'shall we?' এবং না-বাচক Imperative ('Don't...')-এর Tag সর্বদা 'will you?' হয়।",
      },
    },
    {
      id: "l40-q5",
      prompt: {
        en: "Beat the Semi-Negative & 'Little vs. A little' Trap: 'Kabir hardly ever misses practice, ___? Still, a little extra rehearsal helps, ___?'",
        bn: "Semi-Negative এবং 'a little'-এর নিয়ম মেনে সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "doesn't he / doesn't it",
        "does he / doesn't it",
        "does he / does it",
        "doesn't he / does it",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Hardly ever' is negative → POSITIVE tag ('does he?'). 'A little' (= some) is POSITIVE → NEGATIVE tag ('doesn't it?').",
        bn: "'Hardly ever' না-বাচক বলে Tag হ্যাঁ-বাচক ('does he?'); আর 'a little' হ্যাঁ-বাচক বলে Tag না-বাচক ('doesn't it?')।",
      },
    },
    {
      id: "l40-q6",
      prompt: {
        en: "Contrast Indefinite People vs. Indefinite Things: 'Nobody remembered to lock the shed, ___? Thankfully, nothing inside was damaged, ___?'",
        bn: "'Nobody' এবং 'Nothing'-এর সঠিক Question Tag জোড়া বেছে নিন:",
      },
      options: [
        "didn't they / wasn't it",
        "did they / was it",
        "did he / was it",
        "did they / were they",
      ],
      correctIndex: 1,
      explanation: {
        en: "Both 'Nobody' and 'Nothing' are negative → POSITIVE tags! People indefinites use 'they' ('did they?'); thing indefinites use 'it' ('was it?').",
        bn: "'Nobody' ও 'Nothing' উভয়ই না-বাচক তাই হ্যাঁ-বাচক Tag বসবে; ব্যক্তিতে 'they' ('did they?') এবং বস্তুতে 'it' ('was it?')।",
      },
    },
    {
      id: "l40-q7",
      prompt: {
        en: "Master the 'I don't think...' Tag Rule: 'I don't think the express train stops at this small halt, ___?'",
        bn: "'I don't think...'-এর নিয়ম মেনে সঠিক Question Tag বেছে নিন:",
      },
      options: [
        "do I?",
        "doesn't it?",
        "does it?",
        "don't I?",
      ],
      correctIndex: 2,
      explanation: {
        en: "With 1st-person opinion openers ('I think / I don't think / I suppose'), form the tag from the subordinate clause ('the express train stops' → 'it') and flip polarity from 'don't' → POSITIVE 'does it?'.",
        bn: "'I don't think' থাকলে Tag পরের ক্লজের Subject ('it') অনুযায়ী হয় এবং 'don't' না-বাচক বলে Tag হ্যাঁ-বাচক ('does it?') হয়।",
      },
    },
    {
      id: "l40-q8",
      prompt: {
        en: "Now watch 3rd-Person Opinion Openers! Complete: 'Ananya thinks the new theme looks sharp, ___?'",
        bn: "3rd-Person ('Ananya thinks...')-এর ক্ষেত্রে সঠিক Question Tag কোনটি?",
      },
      options: [
        "doesn't it?",
        "doesn't she?",
        "does she?",
        "isn't it?",
      ],
      correctIndex: 1,
      explanation: {
        en: "The subordinate-clause tag rule applies ONLY to 1st-person 'I think / I suppose'; with 2nd/3rd person ('Ananya thinks'), form the tag normally from the main clause ('doesn't she?').",
        bn: "3rd Person ('Ananya thinks') থাকলে মূল ক্লজের Subject অনুযায়ীই সাধারণ নিয়মে 'doesn't she?' বসে।",
      },
    },
    {
      id: "l40-q9",
      prompt: {
        en: "Distinguish ''d better' vs. ''d rather' vs. 'used to': 'We'd better carry raincoats, ___? She'd rather cycle, ___? And there used to be a bridge here, ___?'",
        bn: "'d better, 'd rather এবং used to-এর সঠিক Tag ক্রম বেছে নিন:",
      },
      options: [
        "wouldn't we / hadn't she / wasn't there",
        "hadn't we / wouldn't she / didn't there",
        "didn't we / wouldn't she / wasn't it",
        "hadn't we / hadn't she / didn't it",
      ],
      correctIndex: 1,
      explanation: {
        en: "'We'd better' = 'We had better' → 'hadn't we?'; 'She'd rather' = 'She would rather' → 'wouldn't she?'; 'There used to' → 'didn't there?'.",
        bn: "'had better' → 'hadn't we?', 'would rather' → 'wouldn't she?', এবং 'There used to' → 'didn't there?'।",
      },
    },
    {
      id: "l40-q10",
      prompt: {
        en: "Apply the Deduction 'Must' Tag Rule & 'Most of us' Rule: 'You must be exhausted after that twelve-hour shift, ___? Most of us need a good rest, ___?'",
        bn: "যৌক্তিক অনুমানের 'must' এবং 'Most of us'-এর সঠিক Tag জোড়া বেছে নিন:",
      },
      options: [
        "mustn't you / don't they",
        "aren't you / don't we",
        "aren't you / don't they",
        "don't you / don't we",
      ],
      correctIndex: 1,
      explanation: {
        en: "Logical deduction 'You must be exhausted' (= You are surely exhausted) takes 'aren't you?'; 'Most of us' takes 'we' ('don't we?').",
        bn: "যৌক্তিক অনুমানের 'must be' = 'aren't you?' এবং 'Most of us'-এর সাথে Subject Pronoun 'we' ('don't we?') বসে।",
      },
    },
    {
      id: "l40-q11",
      prompt: {
        en: "What does a FALLING tone (↘) on the tag express in: 'Bengal winters feel wonderfully crisp, don't they? ↘'",
        bn: "'Bengal winters feel wonderfully crisp, don't they? ↘' — এখানে Tag-এর শেষে নিচু স্বর (Falling Intonation) কী বোঝাচ্ছে?",
      },
      options: [
        "The speaker has no idea what Bengal winters feel like and is asking a genuine factual question",
        "The speaker is confident the statement is true and is inviting friendly agreement",
        "The speaker is expressing disbelief or sarcasm",
        "The speaker is giving a strict order",
      ],
      correctIndex: 1,
      explanation: {
        en: "Falling intonation (↘) invites agreement on something you already know; rising intonation (↗) asks a genuine verification question.",
        bn: "নিচু স্বর (Falling ↘) মানে বক্তা কথাটি জানেন এবং শ্রোতার সহজ সম্মতি চাইছেন; উঁচু স্বর (Rising ↗) মানে প্রকৃত সংশয় দূর করার প্রশ্ন।",
      },
    },
    {
      id: "l40-q12",
      prompt: {
        en: "Identify the Conversational Reply Question & Same-Polarity Tag accurately: A: 'I haven't visited Digha in five years.' → B: '___? Oh, so you're finally planning a trip next week, ___?'",
        bn: "কথোপকথনের Reply Question এবং Same-Polarity Tag-এর সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "Have you / aren't you",
        "Haven't you / are you",
        "Did you / do you",
        "Haven't you / aren't you",
      ],
      correctIndex: 1,
      explanation: {
        en: "1) A conversational Reply Question matches the SAME polarity as Speaker A's statement ('haven't' → 'Haven't you?' = 'Really?!'). 2) A Same-Polarity Tag ('you're planning..., are you?') expresses lively interest or surprise!",
        bn: "১) Reply Question আগের বাক্যের মতোই মেরু রাখে ('haven't' → 'Haven't you?')। ২) আগ্রহ বা বিস্ময় প্রকাশে Same-Polarity Tag ('you're planning..., are you?') বসে।",
      },
    },
  ],
};
