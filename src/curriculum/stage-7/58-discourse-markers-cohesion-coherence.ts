import { LessonContent } from "../types";

export const lesson58: LessonContent = {
  number: "58",
  slug: "discourse-markers-and-cohesion",
  stage: "stage-7",
  cefr: "C1–C2",
  readTime: "28 min read",
  title: {
    en: "Discourse Markers, Cohesion & Coherence",
    bn: "Discourse Markers, সংযোগ (Cohesion) ও অর্থগত সামঞ্জস্য (Coherence)",
  },
  subtitle: {
    en: "Master how C1–C2 writers and speakers weave isolated sentences into effortless paragraphs—covering Cohesion vs. Coherence, all 8 functional classes of Discourse Markers, spoken pragmatic markers, anaphoric/cataphoric reference, Shell Nouns, Given-to-New flow, and anti-mechanical linker rules.",
    bn: "বিচ্ছিন্ন বাক্যগুলোকে কীভাবে প্রাঞ্জল, সুসংহত অনুচ্ছেদে রূপান্তর করতে হয় তা শিখুন—Cohesion বনাম Coherence, ৮ শ্রেণির Discourse Marker, কথ্য সংকেত-শব্দ, Anaphoric/Cataphoric রেফারেন্স, Shell Noun, Given-to-New তথ্যপ্রবাহ এবং যান্ত্রিক Linker বর্জনের নিয়মসহ।",
  },
  sections: [
    {
      id: "cohesion-vs-coherence",
      heading: {
        en: "1. Cohesion vs. Coherence: Surface Glue vs. Logical Architecture",
        bn: "১. Cohesion বনাম Coherence: শাব্দিক বন্ধন বনাম যুক্তিগত ধারাবাহিকতা",
      },
      body: {
        en: "Many advanced learners mistake Cohesion for Coherence—stuffing 'Moreover', 'Furthermore', and 'Therefore' at the start of every sentence while the ideas themselves jump randomly! COHESION is the visible linguistic glue connecting sentences (pronouns, linkers, synonyms, ellipsis). COHERENCE is the invisible logical flow—whether every sentence advances one clear central argument in a sensible sequence. Great C1–C2 writing requires BOTH.",
        bn: "অনেক শিক্ষার্থী প্রতিটি বাক্যের শুরুতে 'Moreover', 'Furthermore' বসালেই লেখা সুসংহত হবে ভাবেন—আসলে তা নয়! Cohesion হলো ভাষার দৃশ্যমান আঠা (Pronoun, Linker, সমার্থক শব্দ, Ellipsis), আর Coherence হলো অদৃশ্য যুক্তিগত প্রবাহ (একটি ধারণা থেকে পরের ধারণায় স্বাভাবিক অগ্রগতি)। উচ্চমানের লেখায় দুটিই সমানভাবে থাকা চাই।",
      },
      formula: "COHESION (Surface Links: Markers, Reference, Substitution, Lexical Ties)  +  COHERENCE (Logical Progression: Topic → Evidence → Conclusion)  =  C2 Flow",
      table: {
        caption: {
          en: "Comparing Cohesion & Coherence Side by Side",
          bn: "Cohesion ও Coherence-এর মূল পার্থক্য",
        },
        headers: [
          { en: "Dimension", bn: "দিক" },
          { en: "Cohesion (Micro-Level Glue)", bn: "Cohesion (শাব্দিক সংযোগ)" },
          { en: "Coherence (Macro-Level Logic)", bn: "Coherence (যুক্তিগত সামঞ্জস্য)" },
        ],
        rows: [
          [
            { en: "Core Question", bn: "মূল প্রশ্ন" },
            "How do adjacent sentences connect grammatically and lexically?",
            "Do all ideas belong together and build logically toward one clear point?",
          ],
          [
            { en: "Tools Used", bn: "ব্যবহৃত উপকরণ" },
            "Discourse markers, pronouns ('this, they'), shell nouns ('this trend'), synonyms, ellipsis",
            "Clear topic sentences, logical order (cause→effect, problem→solution), Given-to-New progression",
          ],
          [
            { en: "When It Fails", bn: "ব্যর্থ হলে যা হয়" },
            "Choppy, repetitive sentences ('Riya wrote code. Riya tested code. Riya deployed code.')",
            "Grammatically linked nonsense ('I love winter. Therefore, routers need backups. Moreover, tea is warm.')",
          ],
        ],
      },
    },
    {
      id: "eight-classes-of-written-discourse-markers",
      heading: {
        en: "2. All 8 Functional Classes of Written Discourse Markers (With Exact Punctuation)",
        bn: "২. লিখিত Discourse Marker-এর ৮টি শ্রেণি ও বিরামচিহ্নের নির্ভুল নিয়ম",
      },
      body: {
        en: "Discourse Markers act like road signs telling the reader whether the next sentence is adding evidence, reversing direction, giving an example, or drawing a conclusion. Always respect each marker's word class: Adverbial linkers ('however, therefore, moreover') need a period or semicolon BEFORE them and a comma AFTER them (NEVER a bare comma splice!).",
        bn: "Discourse Marker হলো রাস্তার দিকনির্দেশক চিহ্নের মতো, যা পাঠককে আগেই জানিয়ে দেয় পরের বাক্যটি নতুন তথ্য যোগ করছে, বৈপরীত্য দেখাচ্ছে নাকি উপসংহার টানছে। Adverbial Linker-এর আগে সবসময় দাঁড়ি (.) বা সেমিকোলন (;) এবং পরে কমা (,) বসে!",
      },
      table: {
        caption: {
          en: "Complete Reference: 8 Functional Families of Discourse Markers",
          bn: "কাজের ধরন অনুযায়ী ৮ শ্রেণির Discourse Marker",
        },
        headers: [
          { en: "Function", bn: "কাজ / যুক্তি" },
          { en: "High-Precision Markers (Neutral → Formal)", bn: "গুরুত্বপূর্ণ সংযোজকসমূহ" },
          { en: "Model Sentence", bn: "উদাহরণ" },
        ],
        rows: [
          [
            "1. Addition & Reinforcement",
            "in addition, furthermore, moreover, besides, what is more, not only...but also, likewise, similarly",
            "The new index speeds up queries; moreover, it cuts server memory usage by 30%.",
          ],
          [
            "2. Contrast & Concession",
            "however, nevertheless, nonetheless, even so, by contrast, on the other hand, conversely, whereas, albeit (+ phrase)",
            "The route was scenic, albeit exhausting. · Rural connectivity grew; nevertheless, latency spikes persist.",
          ],
          [
            "3. Cause, Effect & Result",
            "therefore, consequently, thus, hence, accordingly, as a result, for this reason, owing to this",
            "The levee weakened after three days of rain; consequently, local ferries were suspended.",
          ],
          [
            "4. Sequencing & Structuring",
            "firstly / to begin with, subsequently, meanwhile, simultaneously, in turn, eventually, finally",
            "First, isolate the failing test; subsequently, trace the shared state.",
          ],
          [
            "5. Exemplification & Illustration",
            "for example, for instance, namely (= specifically!), such as, to illustrate, in particular, notably",
            "Three factors drove the outage—namely, stale tokens, tight timeouts, and unclosed listeners.",
          ],
          [
            "6. Reformulation & Clarification",
            "in other words, that is (to say), put simply, to be more precise, specifically, more accurately",
            "The cache became stale; in other words, users were viewing yesterday's prices.",
          ],
          [
            "7. Attitude, Emphasis & Balancing",
            "admittedly, undoubtedly, crucially, remarkably, on the whole, by and large, broadly speaking, ironically",
            "Admittedly, the initial setup takes time; crucially, it prevents regressions later.",
          ],
          [
            "8. Summarizing & Concluding",
            "in summary, in conclusion, to sum up, all in all, ultimately, in short, on balance",
            "On balance, steady fifteen-minute daily drills outperform last-minute marathon cramming.",
          ],
        ],
      },
      note: {
        en: "Sharp Distinction — 'On the contrary' vs. 'On the other hand': Use 'On the other hand' to present a SECOND, balancing side of an issue (both sides remain true: 'Solar panels cost more upfront; on the other hand, they slash monthly bills.'). Use 'On the contrary' ONLY to DENY/CONTRADICT a negative claim right before it ('The upgrade did not slow the app; on the contrary, load times dropped in half!')!",
        bn: "সূক্ষ্ম পার্থক্য: 'On the other hand' দুটি ভারসাম্যপূর্ণ দিক দেখায় (দুটোই সত্য), আর 'On the contrary' আগের কোনো নেতিবাচক ধারণাকে সম্পূর্ণ খণ্ডন করে উল্টোটা প্রমাণ করে!",
      },
    },
    {
      id: "spoken-and-pragmatic-discourse-markers",
      heading: {
        en: "3. Spoken & Pragmatic Discourse Markers (Managing Real Conversations Smoothly)",
        bn: "৩. কথ্য ও সংলাপ-পরিচালনাকারী Discourse Markers (স্বাভাবিক কথোপকথনের চাবিকাঠি)",
      },
      body: {
        en: "In spoken English, interviews, and presentations, a specialized family of Discourse Markers manages turn-taking, topic shifts, soft disagreement, and thinking time without sounding abrupt. Avoid using these casual markers in formal academic essays!",
        bn: "কথোপকথন, সাক্ষাৎকার ও প্রেজেন্টেশনে বিষয় পরিবর্তন, ভদ্র দ্বিমত, বা কথা গুছিয়ে নেওয়ার জন্য নিচের কথ্য Discourse Marker-গুলো ব্যবহৃত হয় (আনুষ্ঠানিক প্রবন্ধে এগুলো বর্জনীয়):",
      },
      table: {
        caption: {
          en: "6 Spoken Discourse Functions & Natural Markers",
          bn: "কথোপকথনের ৬টি ধাপ ও স্বাভাবিক Discourse Marker",
        },
        headers: [
          { en: "Conversational Job", bn: "সংলাপে ভূমিকা" },
          { en: "Natural Spoken Markers", bn: "স্বাভাবিক কথ্য সংকেত" },
          { en: "Dialogue Example", bn: "উদাহরণ" },
        ],
        rows: [
          ["1. Changing Topic / Digressing", "by the way, incidentally, speaking of which, shifting gears", "Speaking of trains, did the morning express arrive on time today?"],
          ["2. Returning to Main Topic", "anyway, anyhow, as I was saying, getting back to the point", "Anyway, getting back to our database schema, let's review line 12."],
          ["3. Softening Disagreement", "actually, well, to be honest, mind you, having said that, I see your point, though...", "That UI looks clean—mind you, the contrast might feel faint outdoors."],
          ["4. Buying Thinking Time", "well, let me think, let's see, how shall I put it", "Well, how shall I put it—the logic works, yet the naming is unclear."],
          ["5. Checking Shared Knowledge", "you know, you see, as you know, right?", "We ran out of memory—you see, the old listeners were never removed."],
          ["6. Closing a Conversation", "right, well then, anyway, I'd better get going, so let's wrap up", "Right, so let's wrap up here and test the staging link tonight."],
        ],
      },
    },
    {
      id: "grammatical-and-lexical-cohesion",
      heading: {
        en: "4. Reference, Lexical Cohesion & The C2 Power of 'Shell Nouns'",
        bn: "৪. Reference (Anaphoric/Cataphoric), শাব্দিক সংযোগ ও C2 'Shell Nouns'-এর জাদু",
      },
      body: {
        en: "Top-scoring essays rely LESS on heavy linkers ('Furthermore...') and MORE on invisible cohesion: pointing backward or forward cleanly with reference words, varying vocabulary through synonyms/hypernyms, and summarizing an entire previous idea inside a two-word SHELL NOUN ('this shift', 'such a bottleneck', 'that oversight')!",
        bn: "সর্বোচ্চ মানের প্রবন্ধে ভারী Linker-এর চেয়ে অদৃশ্য Cohesion বেশি কাজ করে: Anaphoric/Cataphoric রেফারেন্স, সমার্থক শব্দের বৈচিত্র্য এবং দুই শব্দের 'Shell Noun' ('this trend', 'such a delay') দিয়ে আগের পুরো বক্তব্যকে পরের বাক্যে টেনে আনা!",
      },
      table: {
        caption: {
          en: "The 4 Invisible Cohesion Tools of C1–C2 Writers",
          bn: "C1–C2 লেখকদের ৪টি অদৃশ্য সংযোগ-কৌশল",
        },
        headers: [
          { en: "Cohesion Tool", bn: "কৌশল" },
          { en: "How It Works", bn: "কীভাবে কাজ করে" },
          { en: "Worked Example", bn: "উদাহরণ" },
        ],
        rows: [
          [
            "1. Anaphoric Reference (Pointing BACK)",
            "Pronoun/determiner refers back to an already-mentioned noun or clause",
            "Riya rebuilt the search filter. IT now returns results in 40 ms.",
          ],
          [
            "2. Cataphoric Reference (Pointing FORWARD)",
            "Points ahead to create suspense or focus before revealing the referent",
            "HERE is the core issue: three modules share one mutable object. · Although HE rarely spoke in class, Kabir wrote the sharpest essays.",
          ],
          [
            "3. Shell Nouns ('This / Such + Abstract Noun')",
            "Replaces vague standalone 'This' ('*This caused...') with 'This + exact label' (trend, issue, shift, approach, flaw, milestone, measure, dilemma)!",
            "Weak: 'Attendance fell by 20%. This worried teachers.'  →  C2: 'Attendance fell by 20%. THIS SHARP DECLINE prompted teachers to revise the timetable.'",
          ],
          [
            "4. Lexical Chains (Synonyms & Hypernyms)",
            "Avoids repeating one noun by rotating exact category words (e.g., 'bus → vehicle → public transit')",
            "The village planted 200 mango SAPLINGS. Within five years, those YOUNG TREES shaded the lane and cooled the entire MICROCLIMATE.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Broad ambiguous 'This': 'The API timed out, the cache expired, and two users logged out. This made debugging hard.' (Which of the 3?!)",
          correct: "The API timed out, the cache expired, and two users logged out. This cascading sequence of failures made debugging hard.",
          explanation: {
            en: "Pairing 'This' with a precise Shell Noun ('This cascading sequence of failures') eliminates pronoun ambiguity immediately and lifts academic authority.",
            bn: "একা 'This' লিখলে কোন ঘটনাকে বোঝাচ্ছে তা অস্পষ্ট থাকে; সাথে নির্দিষ্ট Shell Noun ('This cascading sequence of failures') বসালে অর্থ একদম স্পষ্ট হয়।",
          },
        },
      ],
    },
    {
      id: "information-flow-and-paragraph-coherence",
      heading: {
        en: "5. Paragraph Coherence: Given-to-New Information Flow & Topic Sentences",
        bn: "৫. অনুচ্ছেদের Coherence: Given-to-New তথ্যপ্রবাহ ও শক্তিশালী Topic Sentence",
      },
      body: {
        en: "The secret behind effortlessly readable paragraphs is the GIVEN-TO-NEW PRINCIPLE: start each sentence with familiar ('given') information already introduced in the previous sentence, and place brand-new information at the END of the sentence—which then becomes the 'given' launching pad for the sentence after it (A → B. B → C. C → D.)!",
        bn: "সহজে পাঠযোগ্য অনুচ্ছেদের মূল রহস্য হলো Given-to-New সূত্র: প্রতিটি বাক্য শুরু করুন আগের বাক্যে উল্লিখিত পরিচিত তথ্য দিয়ে, আর নতুন তথ্যটি রাখুন বাক্যের শেষে—যা পরের বাক্যের সূচনাবিন্দু হয়ে উঠবে (ক → খ। খ → গ। গ → ঘ)!",
      },
      examples: [
        {
          en: "Choppy Flow (Breaks Given-to-New): 'Rural libraries empower young readers [A→B]. Local festivals often raise funds for book purchases [X→Y]. Reliable digital catalogs help students locate rare titles [Z→W].'",
          bn: "বিচ্ছিন্ন প্রবাহ: প্রতিটি বাক্য হঠাৎ নতুন বিষয় নিয়ে শুরু হওয়ায় পাঠকের মনোযোগে ছন্দপতন ঘটে।",
        },
        {
          en: "Seamless Given-to-New Flow (A→B. B→C. C→D.): 'Rural libraries empower young readers [A→B]. Many of these readers [B] rely on quiet study halls and updated bookshelves [C]. Maintaining those shelves [C], however, requires steady community funding [D], which local cultural clubs can sustain through annual book drives [D→E].'",
          bn: "সাবলীল Given-to-New প্রবাহ: আগের বাক্যের শেষের ধারণাটিই পরের বাক্যের শুরুতে এসে শৃঙ্খলের মতো পুরো অনুচ্ছেদকে বেঁধে ফেলেছে!",
        },
      ],
    },
    {
      id: "top-eight-cohesion-coherence-traps",
      heading: {
        en: "6. Top 8 Discourse Marker & Cohesion Exam Traps Audit",
        bn: "৬. Discourse Marker ও Cohesion-এর ৮টি প্রধান পরীক্ষার ফাঁদ",
      },
      body: {
        en: "Audit these eight high-frequency writing and exam errors before taking the drill—fixing them instantly raises IELTS Coherence & Cohesion scores from Band 6.5 to Band 8+.",
        bn: "অনুশীলনীর আগে নিচের ৮টি ক্লাসিক ভুল ও তাদের সমাধান এক নজরে দেখে নিন:",
      },
      table: {
        caption: {
          en: "8 High-Risk Discourse & Cohesion Mistakes Repaired",
          bn: "Discourse ও Cohesion-এর ৮টি বড় ভুল ও সঠিক রূপ",
        },
        headers: [
          { en: "Trap", bn: "ফাঁদ" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          ["1. Mechanical Over-Signposting", "Starting EVERY sentence with 'Firstly... Secondly... Moreover... Furthermore...'", "Use overt linkers only when logic shifts; connect parallel sentences via Shell Nouns and Given-to-New flow!"],
          ["2. Comma Splice With 'However / Therefore'", "*The build passed, however the alert failed.", "The build passed; however, the alert failed. (Or: ...passed. However, ...)"],
          ["3. Misusing 'On the contrary'", "*Tea is soothing; on the contrary, coffee energizes.", "Tea is soothing; on the other hand / by contrast, coffee energizes. ('On the contrary' contradicts a negative claim!)"],
          ["4. Using 'Albeit' Before a Full Finite Clause", "*The lane is short, albeit it is very muddy.", "The lane is short, albeit very muddy. ('albeit' = 'although it be' → takes Phrase/Adj, NEVER a finite verb!)"],
          ["5. Confusing 'Besides' vs. 'Beside'", "*Beside Bengali, she writes in English.", "Besides Bengali (= In addition to), she writes in English."],
          ["6. Starting With 'On the other hand' Without a First Side", "Opening a paragraph with 'On the other hand, technology helps.'", "Present Side 1 first (optionally with 'On the one hand, ...'), THEN contrast with 'On the other hand, ...'!"],
          ["7. Vague Standalone 'This' / 'It'", "*The router blinked and two cables loosened. This slowed us down.", "Add a Shell Noun: 'This hardware disruption slowed us down.'"],
          ["8. Using 'Moreover' to Contradict", "*He revised daily; moreover, he still felt nervous.", "He revised daily; nevertheless / however, he still felt nervous. ('Moreover' is for ADDITION only!)"],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l58-q1",
      prompt: {
        en: "Distinguish 'On the contrary' vs. 'On the other hand' accurately: (A) 'The refactor did not delay the release; ___, it saved two full days.' (B) 'Working remotely cuts commuting time; ___, it demands stronger self-discipline.'",
        bn: "'On the contrary' এবং 'On the other hand'-এর সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "on the other hand / on the contrary",
        "on the contrary / on the other hand",
        "moreover / on the contrary",
        "on the contrary / furthermore",
      ],
      correctIndex: 1,
      explanation: {
        en: "(A) Contradicts the preceding negative statement ('did not delay') → 'on the contrary'. (B) Balances two true pros/cons → 'on the other hand'.",
        bn: "(A) আগের নেতিবাচক বক্তব্যকে সম্পূর্ণ খণ্ডন করায় 'on the contrary', আর (B) দুটি বিপরীত সত্যের ভারসাম্যে 'on the other hand' বসবে।",
      },
    },
    {
      id: "l58-q2",
      prompt: {
        en: "Apply the strict grammar rule for 'albeit' (C1–C2 Concession Marker): Choose the ONLY grammatically accurate sentence:",
        bn: "'Albeit'-এর ব্যাকরণগত নিয়ম মেনে নিচের কোন বাক্যটি একমাত্র শুদ্ধ?",
      },
      options: [
        "The rural clinic serves three villages, albeit it has limited staff.",
        "The rural clinic serves three villages, albeit with limited staff.",
        "Albeit the clinic has limited staff, it serves three villages.",
        "The rural clinic serves three villages; albeit, staff is limited.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Albeit' (= 'although it be') CANNOT introduce a full Subject + Finite Verb clause—it pairs ONLY with an adjective, adverb, or prepositional/participial phrase ('albeit with limited staff', 'albeit slowly').",
        bn: "'Albeit'-এর পরে কখনো পূর্ণ Subject + Finite Verb বসে না—কেবল Phrase বা Adjective বসে ('albeit with limited staff')।",
      },
    },
    {
      id: "l58-q3",
      prompt: {
        en: "Choose the right discourse markers for Reformulation & Specific Enumeration: 'The token expired prematurely—___, users had to log in again; two fixes resolved it, ___ shorter cache windows and automatic refresh.'",
        bn: "ব্যাখ্যা (Reformulation) ও সুনির্দিষ্ট তালিকার (Enumeration) সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "nevertheless / whereas",
        "in other words / namely",
        "on the contrary / consequently",
        "meanwhile / albeit",
      ],
      correctIndex: 1,
      explanation: {
        en: "'in other words' rephrases a technical statement plainly, and 'namely' introduces the exact complete list of items just mentioned ('two fixes').",
        bn: "সহজ ভাষায় পুনর্ব্যাখ্যা = 'in other words', এবং উল্লিখিত সংখ্যাটির সুনির্দিষ্ট নাম তালিকা = 'namely'।",
      },
    },
    {
      id: "l58-q4",
      prompt: {
        en: "Identify the CATAPHORIC Reference (pointing FORWARD to what comes next) among the four sentences:",
        bn: "নিচের চারটির মধ্যে কোন বাক্যে Cataphoric Reference (সামনের দিকে নির্দেশ) ব্যবহৃত হয়েছে?",
      },
      options: [
        "Riya finished Stage 6 and immediately archived her notes.",
        "Although she rarely boasted about her speed, Ananya solved every bug before noon.",
        "The bridge opened in May, and it cut travel time in half.",
        "Kabir missed the local train; consequently, he caught the 8 a.m. bus.",
      ],
      correctIndex: 1,
      explanation: {
        en: "In Option B, pronoun 'she' appears FIRST and points FORWARD to its referent 'Ananya' in the main clause → Cataphoric Reference!",
        bn: "বিকল্প B-তে Pronoun 'she' আগে বসে পরের মূল ক্লজের 'Ananya'-কে নির্দেশ করছে → Cataphoric Reference।",
      },
    },
    {
      id: "l58-q5",
      prompt: {
        en: "Upgrade a vague standalone 'This' using a precise C2 SHELL NOUN after: 'Over the past decade, evening electricity outages in the district dropped from four hours to near zero.'",
        bn: "অস্পষ্ট 'This'-এর বদলে সবচেয়ে নিখুঁত Shell Noun যুক্ত পরবর্তী বাক্য কোনটি?",
      },
      options: [
        "This allowed students to study comfortably after sunset.",
        "This remarkable improvement in grid reliability allowed students to study comfortably after sunset.",
        "Moreover, this happened for students after sunset.",
        "On the contrary, students studied after sunset.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'This remarkable improvement in grid reliability' names the exact phenomenon from Sentence 1, ensuring razor-sharp cohesion and zero ambiguity.",
        bn: "'This remarkable improvement in grid reliability' আগের পুরো বাক্যটিকে স্পষ্টভাবে নামাঙ্কিত করে পরবর্তী বাক্যে যুক্ত করেছে।",
      },
    },
    {
      id: "l58-q6",
      prompt: {
        en: "Select the marker that matches the exact logical relationship: 'Automated testing requires extra upfront setup; ___, it eliminates hours of frantic production debugging later.'",
        bn: "সঠিক যুক্তিগত Discourse Marker কোনটি?",
      },
      options: [
        "consequently",
        "nevertheless",
        "for instance",
        "similarly",
      ],
      correctIndex: 1,
      explanation: {
        en: "The first clause states a drawback ('extra upfront setup') while the second states a strong offsetting benefit → concessive 'nevertheless' (or 'however / yet').",
        bn: "প্রথম অংশের সীমাবদ্ধতা সত্ত্বেও দ্বিতীয় অংশের বড় সুফল বোঝাতে 'nevertheless' বসবে।",
      },
    },
    {
      id: "l58-q7",
      prompt: {
        en: "Which revision best follows the GIVEN-TO-NEW Information Flow principle after: 'Monsoon clouds gather quickly over the western plateau, triggering brief afternoon showers'?",
        bn: "Given-to-New নীতি মেনে পরবর্তী বাক্য হিসেবে কোনটি সবচেয়ে সাবলীল?",
      },
      options: [
        "Farmers welcome these brief showers because they cool the parched topsoil before sowing.",
        "Because parched topsoil cools before sowing, brief afternoon showers are welcomed by farmers.",
        "These brief showers cool the parched topsoil, providing farmers with ideal conditions for sowing.",
        "Sowing crops in cool topsoil is what farmers do when clouds gather.",
      ],
      correctIndex: 2,
      explanation: {
        en: "Sentence 1 ends with 'brief afternoon showers' (NEW); Option C immediately opens with 'These brief showers' (GIVEN) and smoothly introduces cooling topsoil and sowing (NEW)!",
        bn: "প্রথম বাক্য শেষ হয়েছে 'brief afternoon showers' দিয়ে; বিকল্প C ঠিক সেই পরিচিত অংশ ('These brief showers') দিয়েই শুরু হয়ে নতুন তথ্যে এগিয়েছে!",
      },
    },
    {
      id: "l58-q8",
      prompt: {
        en: "Distinguish Spoken vs. Formal Academic Discourse Markers! Which option uses ONLY markers appropriate for a formal IELTS / university essay?",
        bn: "আনুষ্ঠানিক একাডেমিক প্রবন্ধের জন্য উপযুক্ত Discourse Marker-এর সারি কোনটি?",
      },
      options: [
        "anyway · mind you · you know · by the way",
        "consequently · admittedly · by contrast · on balance",
        "speaking of which · well then · actually · anyway",
        "likewise · you see · how shall I put it · right",
      ],
      correctIndex: 1,
      explanation: {
        en: "'consequently, admittedly, by contrast, on balance' are all polished academic markers; the other options mix conversational fillers.",
        bn: "'consequently, admittedly, by contrast, on balance'—চারটিই আনুষ্ঠানিক একাডেমিক প্রবন্ধের উপযোগী।",
      },
    },
    {
      id: "l58-q9",
      prompt: {
        en: "Spot the ONLY sentence with 100% accurate Discourse Marker punctuation:",
        bn: "Discourse Marker-এর বিরামচিহ্ন নিচের কোন বাক্যটিতে সম্পূর্ণ নিখুঁত?",
      },
      options: [
        "The bridge reopened at noon, consequently, traffic cleared within an hour.",
        "The bridge reopened at noon; consequently, traffic cleared within an hour.",
        "The bridge reopened at noon; consequently traffic cleared within an hour.",
        "The bridge reopened at noon, therefore traffic cleared within an hour.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Adverbial linkers ('consequently, however, therefore, moreover') joining two independent clauses MUST take a semicolon BEFORE and a comma AFTER ('; consequently,').",
        bn: "দুটি স্বাধীন ক্লজের মাঝে Adverbial Linker-এর আগে সেমিকোলন (;) এবং পরে কমা (,) বসানো বাধ্যতামূলক।",
      },
    },
    {
      id: "l58-q10",
      prompt: {
        en: "Diagnose the exact weakness in this passage: 'Kolkata has a rich theatre heritage. Therefore, TypeScript catches type errors early. Moreover, winter mornings feel crisp.'",
        bn: "উপরের অনুচ্ছেদটির মূল দুর্বলতা কী?",
      },
      options: [
        "It has strong Coherence but zero Cohesion",
        "It has superficial Cohesion markers ('Therefore', 'Moreover') yet ZERO Coherence (unrelated ideas)",
        "It is grammatically ungrammatical in every clause",
        "It lacks punctuation before 'Therefore'",
      ],
      correctIndex: 1,
      explanation: {
        en: "Adding surface markers ('Therefore', 'Moreover') cannot create Coherence when the underlying topics have zero logical connection!",
        bn: "বাইরে থেকে 'Therefore / Moreover' বসালেও তিনটি বাক্যের বিষয়ের কোনো যুক্তিগত সম্পর্ক না থাকায় এখানে Coherence শূন্য!",
      },
    },
    {
      id: "l58-q11",
      prompt: {
        en: "Choose the most natural spoken marker to softly acknowledge a caveat in conversation: 'That budget keyboard feels great to type on—___, the keys are a little noisy for a quiet library.'",
        bn: "কথোপকথনে মৃদু সীমাবদ্ধতা বা সতর্কতা যোগ করতে কোন কথ্য Marker-টি সবচেয়ে স্বাভাবিক?",
      },
      options: [
        "therefore",
        "mind you (or: having said that)",
        "namely",
        "subsequently",
      ],
      correctIndex: 1,
      explanation: {
        en: "'mind you' and 'having said that' gently introduce a practical caveat in natural spoken English without sounding stiff.",
        bn: "স্বাভাবিক কথ্য ইংরেজিতে মৃদু ব্যতিক্রম বা সীমাবদ্ধতা বোঝাতে 'mind you' বা 'having said that' দারুণ মানায়।",
      },
    },
    {
      id: "l58-q12",
      prompt: {
        en: "Complete this balanced C2 concession sentence cleanly: '___, rewriting the legacy controller required two extra days; ___, it eliminated the reconnection storm permanently.'",
        bn: "ভারসাম্যপূর্ণ C2 Concession বাক্যটির সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "Admittedly / crucially",
        "Therefore / moreover",
        "Namely / similarly",
        "In short / on the contrary",
      ],
      correctIndex: 0,
      explanation: {
        en: "'Admittedly' concedes a real cost upfront, and 'crucially' highlights the decisive payoff—a signature C2 argumentative pivot!",
        bn: "'Admittedly' সীমাবদ্ধতা স্বীকার করে এবং 'crucially' মূল সাফল্যকে তুলে ধরে—এটি অসাধারণ C2 যুক্তিবিন্যাস।",
      },
    },
  ],
};
