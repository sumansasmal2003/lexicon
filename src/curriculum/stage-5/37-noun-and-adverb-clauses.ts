import { LessonContent } from "../types";

export const lesson37: LessonContent = {
  number: "37",
  slug: "noun-and-adverb-clauses",
  stage: "stage-5",
  cefr: "B1–C1",
  readTime: "28 min read",
  title: {
    en: "Noun Clauses & Adverb Clauses",
    bn: "Noun Clause ও Adverb Clause (নাম ও ক্রিয়াবিশেষণ খণ্ডবাক্য)",
  },
  subtitle: {
    en: "Master how full clauses function as Nouns and Adverbs—covering Independent vs. Dependent clauses, all 5 Noun Clause slots, embedded question word order, whether vs. if, all 9 Adverb Clause types, clause reduction, and how to tell Noun, Adverb, and Adjective clauses apart instantly.",
    bn: "পূর্ণাঙ্গ Clause কীভাবে Noun ও Adverb-এর কাজ করে তা সম্পূর্ণ শিখুন—স্বাধীন বনাম অধীন ক্লজ, Noun Clause-এর ৫টি ভূমিকা, Embedded Question-এর শব্দক্রম, whether বনাম if, ৯ প্রকার Adverb Clause, ক্লজ সংক্ষিপ্তকরণ এবং একই সংযোজক দিয়ে ভিন্ন Clause চেনার নির্ভুল কৌশল।",
  },
  sections: [
    {
      id: "independent-vs-dependent-clauses",
      heading: {
        en: "1. Independent vs. Dependent Clauses & The 3 Dependent Families",
        bn: "১. স্বাধীন (Independent) বনাম অধীন (Dependent) Clause এবং ৩টি মূল শ্রেণি",
      },
      body: {
        en: "Every Clause contains a Subject + Finite Verb pair. An INDEPENDENT (Main/Principal) Clause expresses a complete thought and can stand alone as a full sentence ('The rain stopped.'). A DEPENDENT (Subordinate) Clause starts with a subordinator ('because', 'that', 'when', 'whether') and CANNOT stand alone—it leans on a main clause by playing ONE of three part-of-speech roles: a NOUN, an ADVERB, or an ADJECTIVE (covered in depth in Lesson 38).",
        bn: "প্রতিটি Clause-এ একটি Subject ও একটি Finite Verb থাকে। Independent (Principal) Clause নিজেই সম্পূর্ণ অর্থ প্রকাশ করে স্বাধীন বাক্য হতে পারে। কিন্তু Dependent (Subordinate) Clause একা সম্পূর্ণ অর্থ দেয় না—এটি প্রধান ক্লজের ওপর নির্ভর করে এবং বাক্যে ৩টি পদের যেকোনো একটির কাজ করে: Noun Clause, Adverb Clause অথবা Adjective (Relative) Clause।",
      },
      formula: "CLAUSE = Subject + Finite Verb   ||   Independent = Complete Sentence   |   Dependent = Subordinator + S + V (Acts as Noun, Adverb, or Adjective)",
      table: {
        caption: {
          en: "The 3 Families of Dependent Clauses at a Glance",
          bn: "এক নজরে ৩ প্রকার Dependent (Subordinate) Clause",
        },
        headers: [
          { en: "Dependent Clause Type", bn: "Dependent Clause-এর ধরন" },
          { en: "Diagnostic Test", bn: "চেনার পরীক্ষা" },
          { en: "Example (Clause in Brackets)", bn: "উদাহরণ (Clause ব্র্যাকেটে)" },
        ],
        rows: [
          [
            { en: "1. Noun Clause", bn: "১. Noun Clause" },
            { en: "Replace the entire clause with 'IT / SOMETHING'—answers 'What?' or 'Who?'", bn: "পুরো ক্লজটির বদলে 'IT / SOMETHING' বসান—'কী?' প্রশ্নের উত্তর দেয়" },
            "I know [where Kabir lives]. → 'I know IT.'",
          ],
          [
            { en: "2. Adverb Clause", bn: "২. Adverb Clause" },
            { en: "Modifies a Verb/Adj—answers 'When? Where? Why? How? Under what condition?'", bn: "Verb/Adj-কে বিশেষিত করে—'কখন? কোথায়? কেন? কীভাবে?' প্রশ্নের উত্তর দেয়" },
            "We waited [where the bus stops]. (Answers 'Where did we wait?')",
          ],
          [
            { en: "3. Adjective / Relative Clause (Lesson 38)", bn: "৩. Adjective / Relative Clause (পাঠ ৩৮)" },
            { en: "Sits directly AFTER a noun and identifies it—answers 'Which one?'", bn: "কোনো Noun-এর ঠিক পরে বসে তাকে চিহ্নিত করে—'কোনটি?' প্রশ্নের উত্তর দেয়" },
            "This is the village [where Kabir lives]. (Identifies 'the village'!)",
          ],
        ],
      },
    },
    {
      id: "noun-clauses-five-slots",
      heading: {
        en: "2. Noun Clauses: All 5 Grammatical Slots & 3 Starter Types",
        bn: "২. Noun Clause: ৫টি ব্যাকরণগত ভূমিকা এবং ৩ ধরনের সূচনাকারী শব্দ",
      },
      body: {
        en: "A Noun Clause is an entire Subject + Verb clause doing the exact job of a single noun. It opens with one of three starter types: (1) 'that' (for statements), (2) 'whether / if' (for Yes/No ideas), or (3) a Wh-word / '-ever' word ('what, who, where, when, why, how, whoever, whatever'). Like any noun, it can fill FIVE grammatical positions.",
        bn: "Noun Clause হলো এমন একটি পূর্ণ খণ্ডবাক্য যা একক Noun-এর কাজ করে। এটি ৩ ধরনের শব্দ দিয়ে শুরু হয়: (১) 'that' (বিবৃতি), (২) 'whether / if' (হ্যাঁ/না অনিশ্চয়তা), অথবা (৩) Wh-শব্দ / '-ever' শব্দ। সাধারণ Noun-এর মতোই এটি বাক্যে ৫টি স্থানে বসতে পারে।",
      },
      table: {
        caption: {
          en: "All 5 Grammatical Positions of a Noun Clause",
          bn: "বাক্যে Noun Clause-এর ৫টি অবস্থান ও উদাহরণ",
        },
        headers: [
          { en: "Grammatical Slot", bn: "ব্যাকরণগত অবস্থান" },
          { en: "Worked Examples (Noun Clause in Brackets)", bn: "উদাহরণ (Noun Clause ব্র্যাকেটে)" },
          { en: "Key Rule", bn: "জরুরি নিয়ম" },
        ],
        rows: [
          [
            { en: "1. Subject of a Verb", bn: "১. Verb-এর Subject" },
            "[What she said] surprised everyone. · [That he arrived early] was a relief. (More natural with Preparatory 'It': 'It was a relief [that he arrived early].')",
            { en: "ALWAYS takes a SINGULAR verb! ('That he forgot the keys IS frustrating.')", bn: "Subject হলে Verb সর্বদা একবচন (Singular) হয়!" },
          ],
          [
            { en: "2. Direct Object of a Verb", bn: "২. Verb-এর Direct Object" },
            "We noticed [that the server had restarted]. · Do you know [why the train stopped]?",
            { en: "You may omit 'that' after common verbs ('I know [that] she is right'), but NEVER omit 'that' when the Noun Clause is the SUBJECT!", bn: "Object অবস্থানে 'that' উহ্য রাখা যায়, কিন্তু Subject অবস্থানে কখনো 'that' বাদ দেওয়া যায় না!" },
          ],
          [
            { en: "3. Subject Complement (After 'Be')", bn: "৩. Subject Complement ('Be'-এর পরে)" },
            "The truth is [that we need more practice]. · My main concern is [whether the bridge will reopen].",
            { en: "Renames or explains the Subject after linking verb 'be'.", bn: "'Be' Verb-এর পরে বসে Subject-এর পরিচয়/ব্যাখ্যা দেয়।" },
          ],
          [
            { en: "4. Object of a Preposition", bn: "৪. Preposition-এর Object" },
            "Pay close attention to [what the mentor explains]. · It depends on [whether the weather clears].",
            { en: "NEVER put 'that' directly after a preposition (*depends on that...)—use 'the fact that' ('depends on the fact that...'), 'whether', or a Wh-word!", bn: "Preposition-এর ঠিক পরে কখনো 'that' বসে না—বসবে 'the fact that', 'whether' বা Wh-word!" },
          ],
          [
            { en: "5. Appositive to an Abstract Noun", bn: "৫. Abstract Noun-এর Appositive" },
            "The news [that the exam was postponed] spread fast. · I like the idea [that we test every module].",
            { en: "Explains the content of 'news, fact, belief, rumor, idea, hope, doubt'—here 'that' CANNOT be replaced by 'which'!", bn: "news, fact, idea, belief-এর ব্যাখ্যা দেয়—এখানে 'that'-এর বদলে কখনো 'which' বসে না!" },
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "The news which he won the scholarship delighted us. · He passed the exam surprised nobody.",
          correct: "The news that he won the scholarship delighted us. · That he passed the exam surprised nobody.",
          explanation: {
            en: "1) An Appositive Noun Clause explaining 'the news' MUST use conjunction 'that' (never 'which', because 'he won the scholarship' is already a complete clause with its own object!). 2) Never drop 'That' at the start of a Subject Noun Clause.",
            bn: "১) 'the news'-এর পূর্ণ ব্যাখ্যা দিতে Appositive Noun Clause-এ সবসময় 'that' বসে ('which' নয়)। ২) Subject Noun Clause-এর শুরুতে 'That' বাধ্যতামূলক।",
          },
        },
      ],
    },
    {
      id: "embedded-questions-and-whether-vs-if",
      heading: {
        en: "3. The #1 Noun Clause Trap: Embedded Question Word Order & 'Whether' vs. 'If'",
        bn: "৩. Noun Clause-এর সবচেয়ে বড় ফাঁদ: Embedded Question-এর শব্দক্রম এবং 'Whether' বনাম 'If'",
      },
      body: {
        en: "When you place a question INSIDE a larger sentence ('Do you know...', 'Could you tell me...', 'I wonder...'), it stops being a direct question and becomes a NOUN CLAUSE (an Embedded / Indirect Question). Therefore, you MUST drop 'do / does / did' and restore normal STATEMENT word order (Subject BEFORE Verb)!",
        bn: "কোনো প্রশ্নকে যখন বড় বাক্যের ভেতরে ('Do you know...', 'I wonder...', 'Tell me...') বসানো হয়, তখন তা আর সরাসরি প্রশ্ন থাকে না—একটি Noun Clause (Embedded Question) হয়ে যায়। তাই এর ভেতরে কখনোই 'do / does / did' বসে না এবং Verb-এর আগে Subject বসে (সাধারণ বাক্যের ক্রম)!",
      },
      formula: "Direct Question: Where DOES she live?   →   Embedded Noun Clause: Do you know where SHE LIVES? (Subject BEFORE Verb!)",
      table: {
        caption: {
          en: "Direct Question → Embedded Noun Clause + 4 Strict 'Whether' vs. 'If' Rules",
          bn: "সরাসরি প্রশ্ন থেকে Embedded Noun Clause এবং 'Whether' বনাম 'If'-এর ৪টি কঠোর নিয়ম",
        },
        headers: [
          { en: "Rule / Contrast", bn: "নিয়ম / তুলনা" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          [
            { en: "1. Drop 'do / does / did'", bn: "১. 'do / does / did' বাদ দিন" },
            "*Can you tell me where does the train stop?",
            "Can you tell me where the train stops?",
          ],
          [
            { en: "2. Un-invert 'be' & Auxiliaries", bn: "২. 'be' ও Auxiliary-কে Subject-এর পরে নিন" },
            "*I don't know what time is it. · *Ask him when will he arrive.",
            "I don't know what time it is. · Ask him when he will arrive.",
          ],
          [
            { en: "3. 'WHETHER' Mandatory 1: Subject & After Prepositions", bn: "৩. Subject ও Preposition-এর পরে কেবল 'WHETHER'" },
            "*If he comes doesn't matter. · *It depends on if it rains.",
            "Whether he comes doesn't matter. · It depends on whether it rains.",
          ],
          [
            { en: "4. 'WHETHER' Mandatory 2: Directly Before 'or not' & 'to + V1'", bn: "৪. সরাসরি 'or not' ও 'to + V1'-এর আগে কেবল 'WHETHER'" },
            "*I'm unsure if or not to apply. · *Tell me if to wait.",
            "I'm unsure whether or not to apply. · Tell me whether to wait. (Note: 'if ... or not' at the END is okay informally: 'I don't know if he's coming or not.')",
          ],
        ],
      },
      note: {
        en: "Punctuation Rule for Embedded Questions: End with a PERIOD (.) if the outer main clause is a statement ('I wonder where Kabir went.'), and a QUESTION MARK (?) ONLY if the outer main clause is a question ('Could you tell me where Kabir went?').",
        bn: "বিরামচিহ্নের নিয়ম: বাইরের প্রধান ক্লজটি বিবৃতি হলে শেষে দাঁড়ি (.) বসে ('I wonder where he went.'); আর বাইরের ক্লজটি প্রশ্ন হলে শেষে প্রশ্নবোধক চিহ্ন (?) বসে ('Do you know where he went?')।",
      },
    },
    {
      id: "adverb-clauses-nine-types",
      heading: {
        en: "4. Adverb Clauses: All 9 Semantic Types & Their Connectors",
        bn: "৪. Adverb Clause: অর্থ অনুসারে ৯টি সম্পূর্ণ প্রকারভেদ ও সংযোজক",
      },
      body: {
        en: "An Adverb Clause is a dependent clause that modifies a Verb, Adjective, or Adverb in the main clause—answering When, Where, Why, How, Under what condition, or With what result. Unlike Noun Clauses (which are locked into Subject/Object slots), most Adverb Clauses are MOBILE: you can place them at the FRONT (with a comma) or at the END (usually no comma) of a sentence.",
        bn: "Adverb Clause হলো সেই অধীন ক্লজ যা প্রধান ক্লজের Verb, Adjective বা Adverb-কে বিশেষিত করে এবং সময়, স্থান, কারণ, শর্ত, উদ্দেশ্য, ফলাফল, বৈপরীত্য বা তুলনা প্রকাশ করে। Adverb Clause বাক্যের শুরুতে (কমাসহ) অথবা শেষে—দুই জায়গাতেই বসতে পারে।",
      },
      table: {
        caption: {
          en: "All 9 Types of Adverb Clauses With Connectors & Examples",
          bn: "৯ প্রকার Adverb Clause, সংযোজক ও উদাহরণ",
        },
        headers: [
          { en: "Adverb Clause Type", bn: "Adverb Clause-এর ধরন" },
          { en: "Key Subordinators", bn: "প্রধান সংযোজক" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Time", bn: "১. সময় (Time)" },
            "when, while, as, before, after, until, since, as soon as, once, whenever, by the time",
            "As soon as the bell rang, the courtyard filled with voices. (No 'will' for future!)",
          ],
          [
            { en: "2. Place", bn: "২. স্থান (Place)" },
            "where, wherever, everywhere, anywhere",
            "Put the keys where everyone can find them. · Wherever Riya travels, she sketches local temples.",
          ],
          [
            { en: "3. Cause / Reason", bn: "৩. কারণ (Cause)" },
            "because, since, as, now that, seeing that",
            "Because the bridge was flooded, buses took the bypass. · Now that you know phrases, clauses feel easy.",
          ],
          [
            { en: "4. Condition", bn: "৪. শর্ত (Condition)" },
            "if, unless, provided (that), as long as, in case, even if, supposing",
            "You can borrow my notes as long as you return them by Friday. · Don't deploy unless all tests pass.",
          ],
          [
            { en: "5. Concession / Contrast", bn: "৫. ছাড় ও বৈপরীত্য (Contrast)" },
            "although, though, even though, whereas, while",
            "Although the syllabus is vast, steady daily habits make it manageable. · He prefers tea, whereas she prefers filter coffee.",
          ],
          [
            { en: "6. Purpose", bn: "৬. উদ্দেশ্য (Purpose)" },
            "so that, in order that, lest (+ should + V1)",
            "She spoke clearly so that the back row could hear. · Back up your files lest the drive should fail.",
          ],
          [
            { en: "7. Result / Effect", bn: "৭. ফলাফল (Result)" },
            "so + Adj/Adv + that · such + Noun Phrase + that",
            "The fog was so thick that the morning express slowed to a crawl.",
          ],
          [
            { en: "8. Manner", bn: "৮. ধরন (Manner)" },
            "as, as if, as though, the way",
            "Handle the glassware carefully, as I showed you. · He walked as though he owned the whole street.",
          ],
          [
            { en: "9. Comparison / Degree", bn: "৯. তুলনা (Comparison)" },
            "than, as ... as, not so ... as, the + Comp ... the + Comp",
            "She debugs faster than anyone else on the team [does]. (Elliptical verb often understood!)",
          ],
        ],
      },
    },
    {
      id: "punctuation-and-reducing-adverb-clauses",
      heading: {
        en: "5. Punctuating & Reducing Adverb Clauses (Full Clause → Compact Phrase)",
        bn: "৫. Adverb Clause-এর বিরামচিহ্ন এবং সংক্ষিপ্তকরণ (Clause → Phrase)",
      },
      body: {
        en: "Two high-leverage C1 writing skills apply directly to Adverb Clauses: (1) knowing when a comma is required, and (2) REDUCING a Time, Reason, or Contrast Adverb Clause into a crisp Participial or Verbless Phrase—ONLY when BOTH clauses share the EXACT SAME SUBJECT!",
        bn: "উচ্চমানের লেখায় Adverb Clause-এর দুটি গুরুত্বপূর্ণ কৌশল হলো: (১) কমার সঠিক ব্যবহার, এবং (২) উভয় ক্লজের Subject একই হলে দীর্ঘ Adverb Clause-কে সংক্ষিপ্ত করে স্মার্ট Participial বা Verbless Phrase-এ রূপান্তর করা।",
      },
      formula: "Comma Rule: [Adv Clause] , [Main Clause]  |  [Main Clause] [Adv Clause] (No comma — EXCEPT before contrast 'whereas / although'!)",
      table: {
        caption: {
          en: "Reducing Adverb Clauses Safely (Same-Subject Rule Required!)",
          bn: "Adverb Clause সংক্ষিপ্ত করার নিয়ম (উভয় ক্লজে একই Subject বাধ্যতামূলক!)",
        },
        headers: [
          { en: "Clause Type", bn: "ক্লজের ধরন" },
          { en: "Full Adverb Clause", bn: "পূর্ণ Adverb Clause" },
          { en: "Reduced Phrase (Same Subject Only!)", bn: "সংক্ষিপ্ত রূপ" },
        ],
        rows: [
          [
            { en: "Time (while / when / before / after / since)", bn: "সময় (Time)" },
            "While she was cycling to Debra, she spotted a crane. · Before he left the studio, he locked the door.",
            "While cycling to Debra, she spotted a crane. · Before leaving the studio, he locked the door. (Keep 'before / after / since'!)",
          ],
          [
            { en: "Reason (because / since / as)", bn: "কারণ (Reason)" },
            "Because he felt exhausted, Kabir took a short nap. · Because she had finished early, Riya helped others.",
            "Feeling exhausted, Kabir took a short nap. · Having finished early, Riya helped others. (DROP 'because / since / as'!)",
          ],
          [
            { en: "Contrast / Condition (although / though / if / unless)", bn: "বৈপরীত্য / শর্ত" },
            "Although he was exhausted, he kept revising. · If it is stored in a cool place, honey lasts forever.",
            "Although exhausted, he kept revising. · If stored in a cool place, honey lasts forever.",
          ],
          [
            { en: "IMPOSSIBLE Reduction (Different Subjects!)", bn: "সংক্ষিপ্ত করা নিষিদ্ধ (ভিন্ন Subject!)" },
            "While I was boiling the milk, the doorbell rang.",
            "NEVER reduce to *While boiling the milk, the doorbell rang! (Dangling error — keep the full clause!)",
          ],
        ],
      },
    },
    {
      id: "same-connector-different-clause",
      heading: {
        en: "6. The #1 Exam Showdown: Same Connector ('Where', 'When', 'If', 'That'), Different Clause Type!",
        bn: "৬. পরীক্ষার সবচেয়ে বড় চ্যালেঞ্জ: একই শব্দ ('Where', 'When', 'If', 'That'), কিন্তু ভিন্ন Clause!",
      },
      body: {
        en: "Never guess a clause's type by staring only at its opening word! The exact same word—'where', 'when', 'if', or 'that'—can launch a Noun Clause, an Adverb Clause, OR an Adjective Clause depending purely on WHAT JOB the clause performs in the sentence. Practice this 4-row showdown until you can identify every single one in two seconds.",
        bn: "কেবল শুরুর শব্দ ('where', 'when', 'if', 'that') দেখে কখনো Clause-এর নাম অনুমান করবেন না! বাক্যে ক্লজটি কোন পদের কাজ করছে তা দেখেই তার পরিচয় ঠিক হয়। নিচের ৪টি জোড়া দেখলেই বিষয়টি একদম পরিষ্কার হয়ে যাবে:",
      },
      table: {
        caption: {
          en: "Same Starter Word → Noun Clause vs. Adverb Clause vs. Adjective Clause",
          bn: "একই সংযোজক দিয়ে Noun, Adverb ও Adjective Clause-এর পার্থক্য",
        },
        headers: [
          { en: "Starter", bn: "শুরুর শব্দ" },
          { en: "As a NOUN Clause (= 'IT')", bn: "Noun Clause (= 'IT')" },
          { en: "As an ADVERB Clause (Modifies Verb)", bn: "Adverb Clause (Verb-কে বিশেষিত করে)" },
          { en: "As an ADJECTIVE Clause (Modifies Noun)", bn: "Adjective Clause (Noun-কে বিশেষিত করে)" },
        ],
        rows: [
          [
            "WHERE",
            "I know [where he lives]. (Object of 'know' = 'I know IT')",
            "Stay [where you are]. (Modifies verb 'Stay': Where?)",
            "This is the house [where he lives]. (Identifies noun 'house'!)",
          ],
          [
            "WHEN",
            "Tell me [when the train arrives]. (Object of 'Tell' = 'Tell me IT')",
            "Call me [when the train arrives]. (Modifies verb 'Call': When?)",
            "I remember the day [when we met]. (Identifies noun 'day'!)",
          ],
          [
            "IF",
            "Ask her [if she is ready]. (Object of 'Ask' = 'whether')",
            "We will leave [if she is ready]. (Condition modifying 'will leave')",
            "(Not used as an Adjective Clause)",
          ],
          [
            "THAT",
            "The fact [that he apologized] matters. (Appositive — complete clause!)",
            "He ran so fast [that he won]. (Result modifying 'so fast')",
            "The book [that he lent me] is rare. ('that' = object of 'lent' — identifies 'book'!)",
          ],
        ],
      },
    },
    {
      id: "top-eight-clause-traps",
      heading: {
        en: "7. Top 8 Noun & Adverb Clause Exam Traps Audit",
        bn: "৭. Noun ও Adverb Clause-এর ৮টি সবচেয়ে বড় পরীক্ষার ফাঁদ ও সমাধান",
      },
      body: {
        en: "Run this rapid 8-point audit right before starting the practice drill—every trap here is a recurring favorite across board, SSC/RRB, and IELTS grammar tests.",
        bn: "অনুশীলনী শুরু করার আগে নিচের ৮টি ক্লাসিক ভুল ও তাদের সঠিক রূপ এক নজরে ঝালিয়ে নিন:",
      },
      table: {
        caption: {
          en: "8 High-Frequency Noun & Adverb Clause Traps Repaired",
          bn: "Noun ও Adverb Clause-এর ৮টি প্রধান ভুল ও সঠিক রূপ",
        },
        headers: [
          { en: "Trap", bn: "ফাঁদ" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          ["1. Inverted Embedded Question", "*Do you know where is the station?", "Do you know where the station is?"],
          ["2. Keeping 'do/does/did' in Noun Clause", "*Tell me why did the app crash.", "Tell me why the app crashed."],
          ["3. 'If' After Preposition or as Subject", "*It depends on if he agrees. / *If he comes is uncertain.", "It depends on whether he agrees. / Whether he comes is uncertain."],
          ["4. 'That' Directly After Preposition", "*I am worried about that he might fail.", "I am worried about the fact that he might fail. (or: worried that...)"],
          ["5. Dropping 'That' in Subject Clause", "*He won the medal surprised everyone.", "That he won the medal surprised everyone."],
          ["6. Plural Verb After Subject Noun Clause", "*What we need are patience and focus. (when 1 concept) / *That he missed two classes were odd.", "That he missed two classes was odd. (A 'That'-clause subject is ALWAYS singular!)"],
          ["7. 'Will' in Adverb Time/Condition Clause", "*Call me when the parcel will arrive.", "Call me when the parcel arrives. (Contrast Noun Clause: 'Tell me when it will arrive' = valid!)"],
          ["8. Adverb Clause Fragment", "*Although we revised all night.", "Although we revised all night, the final question still surprised us."],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l37-q1",
      prompt: {
        en: "Fix the Embedded Question Word Order trap: 'Could you please tell me ___ and ___?'",
        bn: "Embedded Question-এর সঠিক শব্দক্রম বেছে নিন: 'Could you please tell me ___ and ___?'",
      },
      options: [
        "what time does the express leave / where is Platform 4",
        "what time the express leaves / where Platform 4 is",
        "what time leaves the express / where Platform 4 is",
        "what time does the express leaves / where is Platform 4",
      ],
      correctIndex: 1,
      explanation: {
        en: "Inside an embedded Noun Clause, drop 'does' and keep normal statement order (Subject BEFORE Verb): 'what time the express leaves' and 'where Platform 4 is'.",
        bn: "Embedded Noun Clause-এ 'does' বাদ যায় এবং Subject সবসময় Verb-এর আগে বসে ('what time the express leaves', 'where Platform 4 is')।",
      },
    },
    {
      id: "l37-q2",
      prompt: {
        en: "Identify the exact grammatical slot of the bracketed Noun Clause: 'Everything depends on [how consistently you practice].'",
        bn: "ব্র্যাকেটের Noun Clause-টি বাক্যে কোন ভূমিকা পালন করছে: 'Everything depends on [how consistently you practice].'",
      },
      options: [
        "Subject of the verb",
        "Direct Object of the verb",
        "Object of the preposition 'on'",
        "Appositive to an abstract noun",
      ],
      correctIndex: 2,
      explanation: {
        en: "The Noun Clause sits directly after the preposition 'on' and completes it → Object of a Preposition.",
        bn: "ক্লজটি 'on' Preposition-এর ঠিক পরে বসে তার Object হিসেবে কাজ করছে → Object of a Preposition।",
      },
    },
    {
      id: "l37-q3",
      prompt: {
        en: "Apply the strict 'Whether' vs. 'If' rules: '___ the ferry runs today depends on ___ the fog clears before 8 a.m., and I haven't decided ___ to wait.'",
        bn: "'Whether' বনাম 'If'-এর কঠোর নিয়ম মেনে সঠিক ক্রম বেছে নিন:",
      },
      options: [
        "If / if / if",
        "Whether / whether / whether",
        "If / whether / if",
        "That / if / whether",
      ],
      correctIndex: 1,
      explanation: {
        en: "ALL THREE positions REQUIRE 'whether' (and forbid 'if'): (1) Subject of a sentence, (2) directly after a preposition ('on'), and (3) directly before an infinitive ('to wait').",
        bn: "তিনটি স্থানেই—Subject হিসেবে, Preposition ('on')-এর পরে এবং Infinitive ('to wait')-এর আগে—কেবল 'whether' বসে ('if' নিষিদ্ধ)।",
      },
    },
    {
      id: "l37-q4",
      prompt: {
        en: "Master the Same-Connector Showdown! Identify the bracketed clause in all three sentences: (A) 'Tell me [where the keys are].' (B) 'Leave the keys [where I can see them].' (C) 'This is the drawer [where I keep the keys].'",
        bn: "(A), (B) এবং (C) বাক্যে ব্র্যাকেটের ক্লজ তিনটির সঠিক ক্রম কোনটি?",
      },
      options: [
        "Adverb / Noun / Adjective",
        "Noun / Adverb / Adjective",
        "Adjective / Adverb / Noun",
        "Noun / Adjective / Adverb",
      ],
      correctIndex: 1,
      explanation: {
        en: "(A) Object of 'Tell' ('Tell me IT') → Noun Clause. (B) Modifies verb 'Leave' ('Where?') → Adverb Clause. (C) Identifies noun 'drawer' ('Which drawer?') → Adjective Clause.",
        bn: "(A) 'Tell'-এর Object = Noun Clause; (B) 'Leave' Verb-কে বিশেষিত করছে = Adverb Clause; (C) 'drawer' Noun-কে চিহ্নিত করছে = Adjective Clause।",
      },
    },
    {
      id: "l37-q5",
      prompt: {
        en: "Spot the ONLY sentence that correctly uses a Noun Clause as an Appositive AND as a Subject:",
        bn: "Appositive এবং Subject হিসেবে Noun Clause-এর সম্পূর্ণ সঠিক ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "The rumor which the exam was canceled was false, and he apologized surprised us.",
        "The rumor that the exam was canceled was false, and that he apologized surprised us.",
        "The rumor that the exam was canceled were false, and that he apologized were surprising.",
        "The rumor what the exam was canceled was false, and what he apologized surprised us.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Appositive Noun Clauses take 'that' (not 'which'), Subject Noun Clauses MUST keep opening 'that', and both take singular verbs ('was', 'surprised').",
        bn: "Appositive-এ 'that' বসে ('which' নয়), Subject Noun Clause-এ 'That' বাধ্যতামূলক এবং Verb একবচন ('was') হয়।",
      },
    },
    {
      id: "l37-q6",
      prompt: {
        en: "Identify the semantic type of BOTH bracketed Adverb Clauses: '[Now that the monsoon has arrived], the paddy fields look lush, [whereas the northern hills remain cool].'",
        bn: "ব্র্যাকেটের দুটি Adverb Clause-এর সঠিক প্রকারভেদ কোনটি?",
      },
      options: [
        "Time / Purpose",
        "Cause (Reason) / Contrast (Concession)",
        "Condition / Result",
        "Manner / Place",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Now that...' introduces a present CAUSE/REASON ('because now...'), and 'whereas...' introduces a direct CONTRAST.",
        bn: "'Now that...' কারণ (Cause) এবং 'whereas...' সরাসরি বৈপরীত্য (Contrast) প্রকাশ করে।",
      },
    },
    {
      id: "l37-q7",
      prompt: {
        en: "Distinguish 'when' in a Noun Clause vs. an Adverb Time Clause: 'Nobody knows when the courier ___, so please sign the receipt when he ___.'",
        bn: "Noun Clause ও Adverb Time Clause-এর পার্থক্য মেনে সঠিক জোড়া বেছে নিন: 'Nobody knows when the courier ___, so please sign the receipt when he ___.'",
      },
      options: [
        "arrives / will arrive",
        "will arrive / arrives",
        "will arrive / will arrive",
        "arrived / will arrive",
      ],
      correctIndex: 1,
      explanation: {
        en: "'when the courier will arrive' is a NOUN Clause (Object of 'knows' → future 'will' is completely valid!); 'when he arrives' is an ADVERB Time Clause (→ Present Simple 'arrives', never 'will').",
        bn: "প্রথমটি 'knows'-এর Object (Noun Clause → 'will arrive' সঠিক); দ্বিতীয়টি Adverb Time Clause (→ Present Simple 'arrives')।",
      },
    },
    {
      id: "l37-q8",
      prompt: {
        en: "Choose the sentence that reduces an Adverb Clause SAFELY without creating a Dangling Modifier:",
        bn: "কোনো Dangling ভুল ছাড়াই সঠিকভাবে সংক্ষিপ্ত (Reduced) করা Adverb Clause কোন বাক্যটিতে আছে?",
      },
      options: [
        "While walking to the station, a stray dog barked at Kabir.",
        "Although exhausted after the night shift, Riya reviewed every pull request carefully.",
        "Because feeling hungry, the snacks were eaten immediately.",
        "Before leaving the lab, the lights were switched off.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Although [she was] exhausted' reduces cleanly to 'Although exhausted' because 'Riya' is the exact subject of both clauses! The other three mismatch subjects (or fail to drop 'because').",
        bn: "উভয় ক্লজের Subject-ই 'Riya' হওয়ায় 'Although exhausted, Riya reviewed...' সম্পূর্ণ সঠিক। বাকি তিনটিতে ভিন্ন Subject থাকায় Dangling ভুল হয়েছে।",
      },
    },
    {
      id: "l37-q9",
      prompt: {
        en: "Choose the sentence with 100% accurate punctuation for BOTH an Embedded Question AND an Adverb Clause:",
        bn: "Embedded Question এবং Adverb Clause—উভয়েরই সম্পূর্ণ সঠিক বিরামচিহ্ন কোন বাক্যটিতে আছে?",
      },
      options: [
        "I wonder why the server restarted? Because the log was full, we cleared it.",
        "I wonder why the server restarted. Because the log was full, we cleared it.",
        "I wonder why did the server restart. Because the log was full we cleared it.",
        "Do you know why the server restarted. Although it was late we fixed it.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'I wonder...' is a statement → ends with a period (.). A fronted Adverb Clause ('Because the log was full,') takes a comma before the main clause.",
        bn: "'I wonder...' একটি বিবৃতি তাই শেষে দাঁড়ি (.), আর বাক্যের শুরুতে বসা Adverb Clause ('Because the log was full,')-এর পরে কমা বসে।",
      },
    },
    {
      id: "l37-q10",
      prompt: {
        en: "Distinguish 'if' in a Noun Clause vs. an Adverb Condition Clause: (A) 'Let me know [if you need a ride].' (B) 'Call me [if you need a ride].' — Which statement is TRUE?",
        bn: "(A) 'Let me know [if you need a ride].' এবং (B) 'Call me [if you need a ride].' — কোন বিশ্লেষণটি সঠিক?",
      },
      options: [
        "Both are Adverb Clauses of Condition",
        "Both are Noun Clauses",
        "(A) is a Noun Clause (Object of 'know' = 'whether'); (B) is an Adverb Clause of Condition",
        "(A) is an Adverb Clause; (B) is a Noun Clause",
      ],
      correctIndex: 2,
      explanation: {
        en: "In (A), you can replace 'if' with 'whether' ('Let me know whether you need a ride' → Noun Clause). In (B), 'whether' fails—it is a real Condition ('Call me ONLY IF you need a ride' → Adverb Clause)!",
        bn: "(A)-তে 'if' = 'whether' (Noun Clause, 'know'-এর Object); আর (B)-তে এটি শর্ত ('দরকার হলেই ফোন কোরো' → Adverb Clause of Condition)।",
      },
    },
    {
      id: "l37-q11",
      prompt: {
        en: "Complete the Noun Clause after a Preposition without breaking the '*Preposition + that' rule: 'She was proud of ___ and impressed by ___.'",
        bn: "Preposition-এর পরে Noun Clause-এর সঠিক নিয়ম মেনে শূন্যস্থান পূরণ করুন:",
      },
      options: [
        "that she finished early / that the code was clean",
        "the fact that she finished early / how clean the code was",
        "what did she finish / how was the code clean",
        "if she finished early / that how clean the code was",
      ],
      correctIndex: 1,
      explanation: {
        en: "Never put bare 'that' directly after a preposition—use 'the fact that...' or a Wh-clause in statement order ('how clean the code was').",
        bn: "Preposition-এর ঠিক পরে 'that' বসে না—তাই 'the fact that she finished early' এবং সাধারণ শব্দক্রমে 'how clean the code was' সম্পূর্ণ সঠিক।",
      },
    },
    {
      id: "l37-q12",
      prompt: {
        en: "Spot the ONLY sentence completely free of Noun Clause, Adverb Clause, and Fragment errors:",
        bn: "নিচের কোন বাক্যটিতে Noun Clause ও Adverb Clause-এর কোনো ভুল নেই?",
      },
      options: [
        "Whatever you decide are fine with me, although the deadline is tight.",
        "I asked Kabir where had he kept the spare key, since it was getting dark.",
        "That the whole team stayed calm during the outage proved how well they had prepared.",
        "Because the morning express was delayed by dense winter fog near Kharagpur.",
      ],
      correctIndex: 2,
      explanation: {
        en: "Subject Noun Clause ('That the whole team stayed calm...') + Singular Verb ('proved') + Object Noun Clause in statement order ('how well they had prepared') is 100% spotless!",
        bn: "Subject Noun Clause ('That ... outage') + মূল Verb ('proved') + সঠিক শব্দক্রমে Object Noun Clause ('how well they had prepared')—সম্পূর্ণ নিখুঁত।",
      },
    },
  ],
};
