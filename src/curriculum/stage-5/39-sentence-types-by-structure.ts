import { LessonContent } from "../types";

export const lesson39: LessonContent = {
  number: "39",
  slug: "sentence-types-and-clause-analysis",
  stage: "stage-5",
  cefr: "B1–C1",
  readTime: "28 min read",
  title: {
    en: "Sentence Types by Structure & Clause Analysis",
    bn: "গঠন অনুসারে ৪ প্রকার বাক্য এবং Clause বিশ্লেষণ ও রূপান্তর",
  },
  subtitle: {
    en: "Master Simple, Compound, Complex, and Compound-Complex sentences—learning why clause count (not length!) defines structure, how to fix Run-Ons and Comma Splices, how to dissect any multi-clause sentence step by step, and all 9 Simple ↔ Compound ↔ Complex exam transformations.",
    bn: "গঠন অনুসারে ৪ প্রকার বাক্য সম্পূর্ণ শিখুন—Simple, Compound, Complex ও Compound-Complex। বাক্যের দৈর্ঘ্য নয় বরং Finite Verb ও Clause সংখ্যার ভিত্তিতে বাক্য চেনা, Run-On ও Comma Splice সংশোধন, ধাপে ধাপে Clause Analysis এবং Simple ↔ Compound ↔ Complex রূপান্তরের ৯টি মূল সূত্র আয়ত্ত করুন।",
  },
  sections: [
    {
      id: "four-structural-sentence-types",
      heading: {
        en: "1. The 4 Sentence Types by Structure (Count Clauses, Never Words!)",
        bn: "১. গঠন অনুসারে ৪ প্রকার বাক্য (শব্দ নয়, Clause ও Finite Verb গুনুন!)",
      },
      body: {
        en: "In Lesson 17, you classified sentences by FUNCTION (Assertive, Interrogative, Imperative, Optative, Exclamatory). Here, we classify sentences by STRUCTURE—determined strictly by how many INDEPENDENT (Main) clauses and DEPENDENT (Subordinate) clauses a sentence contains. Never judge a sentence by its length: a 30-word sentence with only ONE finite verb is Simple, while a 7-word sentence with two finite verbs can be Complex or Compound!",
        bn: "পাঠ ১৭-এ আমরা অর্থ অনুসারে ৫ প্রকার বাক্য শিখেছি। এখন শিখব গঠন (Structure) অনুসারে ৪ প্রকার বাক্য—যা কেবল বাক্যের ভেতরে থাকা Independent (প্রধান) ও Dependent (অধীন) Clause-এর সংখ্যা দিয়ে নির্ধারিত হয়। কখনো বাক্যের দৈর্ঘ্য দেখে অনুমান করবেন না: ৩০ শব্দের একটি বাক্যে মাত্র ১টি Finite Verb থাকলে সেটি Simple, আর মাত্র ৭ শব্দের বাক্যে ২টি Clause থাকলে সেটি Compound বা Complex হতে পারে!",
      },
      formula: "Total Clauses in a Sentence  =  Total Number of FINITE VERBS (Ignore Non-Finite to-V1, Gerunds & Participles!)",
      table: {
        caption: {
          en: "Master Map: All 4 Structural Types of English Sentences",
          bn: "এক নজরে গঠন অনুসারে ৪ প্রকার ইংরেজি বাক্য",
        },
        headers: [
          { en: "Sentence Type", bn: "বাক্যের ধরন" },
          { en: "Exact Clause Formula", bn: "সঠিক Clause সূত্র" },
          { en: "Primary Linkers / Marks", bn: "প্রধান সংযোজক / চিহ্ন" },
          { en: "Worked Example", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Simple Sentence", bn: "১. সরল বাক্য (Simple)" },
            "1 Independent + 0 Dependent",
            "None between clauses (phrases only!)",
            "Despite the heavy rain, Riya cycled steadily to the station.",
          ],
          [
            { en: "2. Compound Sentence", bn: "২. যৌগিক বাক্য (Compound)" },
            "2+ Independent + 0 Dependent",
            ", FANBOYS  |  ;  |  ; however,",
            "The rain grew heavy, yet Riya cycled steadily to the station.",
          ],
          [
            { en: "3. Complex Sentence", bn: "৩. জটিল বাক্য (Complex)" },
            "1 Independent + 1+ Dependent",
            "because, although, if, when, who, which, that, where",
            "Although the rain grew heavy, Riya cycled steadily to the station.",
          ],
          [
            { en: "4. Compound-Complex Sentence", bn: "৪. যৌগিক-জটিল বাক্য (Compound-Complex)" },
            "2+ Independent + 1+ Dependent",
            "Both Coordinating AND Subordinating linkers",
            "Although the rain grew heavy, Riya cycled to the station, and she caught the 6 a.m. train.",
          ],
        ],
      },
      note: {
        en: "Quick Check on Length Myth: 'I came, I saw, I conquered' (6 words, 3 finite verbs) is a Compound-style multi-clause sentence; 'Standing near the newly painted terracotta arch at dawn in Debra, the exhausted traveler calmly sipped hot ginger tea' (20 words, ONLY 1 finite verb 'sipped') is a 100% SIMPLE sentence!",
        bn: "দৈর্ঘ্যের ভ্রান্ত ধারণা: 'He laughed because she smiled' মাত্র ৫ শব্দের হয়েও Complex Sentence (২টি Finite Verb), অথচ ২০ শব্দের একটি বাক্যেও যদি মাত্র ১টি Finite Verb থাকে, তবে সেটি Simple Sentence!",
      },
    },
    {
      id: "simple-sentences-in-depth",
      heading: {
        en: "2. Simple Sentences in Depth: Compound Subjects & Compound Predicates Are STILL Simple!",
        bn: "২. Simple Sentence-এর গভীর বিশ্লেষণ (Compound Subject ও Compound Verb-ও Simple!)",
      },
      body: {
        en: "The #1 misclassification error in exams happens when learners see the word 'and' or 'but' inside a sentence and automatically call it Compound! Remember: a Compound Sentence requires TWO SEPARATE SUBJECT–VERB CLAUSES. If one subject performs two actions (Compound Predicate), or two subjects share one verb (Compound Subject), the sentence has ONLY ONE single clause—so it is STILL a Simple Sentence!",
        bn: "পরীক্ষায় সবচেয়ে বেশি ভুল হয় যখন শিক্ষার্থীরা বাক্যে 'and' দেখলেই সেটিকে Compound ভেবে বসেন! মনে রাখবেন: দুটি আলাদা Subject + Finite Verb ক্লজ থাকলেই কেবল Compound হয়। একই Subject-এর দুটি Verb (Compound Predicate) অথবা দুটি Subject-এর একটি Verb (Compound Subject) থাকলে সেটি একটিই ক্লজ—তাই সেটি Simple Sentence!",
      },
      table: {
        caption: {
          en: "5 Shapes of a Simple Sentence (All Have Strictly 1 Independent Clause)",
          bn: "Simple Sentence-এর ৫টি ভিন্ন রূপ (সবকটিই একক Clause)",
        },
        headers: [
          { en: "Simple Sentence Shape", bn: "Simple বাক্যের ধরন" },
          { en: "Pattern", bn: "গঠন" },
          { en: "Worked Example (STILL Simple!)", bn: "উদাহরণ (সবই Simple!)" },
        ],
        rows: [
          [
            { en: "1. Basic Single S + V", bn: "১. মৌলিক S + V" },
            "S + V (+ O/C)",
            "Kabir reviewed the pull request.",
          ],
          [
            { en: "2. Compound Subject", bn: "২. যৌগিক Subject (S1 and S2 + V)" },
            "S + S + V",
            "Ananya and Kabir reviewed the pull request together.",
          ],
          [
            { en: "3. Compound Predicate (Trap!)", bn: "৩. যৌগিক Verb (S + V1 and V2 — বড় ফাঁদ!)" },
            "S + V + and/but/or + V (NO 2nd Subject!)",
            "Suman cloned the repo, fixed the race condition, and ran all seven tests. (1 Subject sharing 3 verbs → SIMPLE!)",
          ],
          [
            { en: "4. Compound Subject + Compound Predicate", bn: "৪. যৌগিক Subject ও যৌগিক Verb" },
            "(S + S) + (V + V)",
            "Both Riya and Meera drafted the notes and checked the Bengali glosses.",
          ],
          [
            { en: "5. Expanded With Phrases (Non-Finites!)", bn: "৫. একাধিক Phrase-যুক্ত দীর্ঘ Simple বাক্য" },
            "Prep / Participial / Infinitive / Appositive Phrases + 1 Main Clause",
            "Having backed up the database, Suman, the lead developer, deployed the patch at midnight to prevent downtime.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Calling 'She opened the laptop and started coding' a Compound Sentence.",
          correct: "SIMPLE: 'She opened the laptop and started coding.' (1 subject, NO comma before 'and')  VS.  COMPOUND: 'She opened the laptop, and she started coding.' (2 subjects + 2 verbs, comma before 'and'!).",
          explanation: {
            en: "Repeating the subject ('she') after 'and' creates a second full Independent Clause—turning a Simple sentence with a compound predicate into a true Compound sentence.",
            bn: "'and'-এর পরে দ্বিতীয়বার Subject ('she') না থাকলে সেটি Simple Sentence (এবং 'and'-এর আগে কমা বসে না); আর Subject বসালে সেটি দুটি স্বাধীন ক্লজ হয়ে Compound Sentence হয়!",
          },
        },
      ],
    },
    {
      id: "compound-sentences-and-splices",
      heading: {
        en: "3. Compound Sentences: The 3 Legal Joining Methods vs. Run-Ons & Comma Splices",
        bn: "৩. Compound Sentence গঠনের ৩টি বৈধ উপায় এবং Run-On ও Comma Splice ভুল",
      },
      body: {
        en: "A Compound Sentence joins two or more equally important Independent Clauses. English allows EXACTLY THREE legal punctuation bridges between two independent clauses—breaking them produces the two most penalized structural errors in academic writing: Fused (Run-On) Sentences and Comma Splices!",
        bn: "Compound Sentence দুটি বা ততোধিক সমান গুরুত্বপূর্ণ স্বাধীন ক্লজকে (Independent Clauses) যুক্ত করে। দুটি স্বাধীন ক্লজ যুক্ত করার ঠিক ৩টি বৈধ ব্যাকরণগত পদ্ধতি আছে—এর বাইরে গেলে Run-On বা Comma Splice ভুল ঘটে।",
      },
      formula: "Legal 1: IC , + FANBOYS + IC   |   Legal 2: IC ; IC   |   Legal 3: IC ; conjunctive adverb , IC",
      table: {
        caption: {
          en: "3 Valid Ways to Build a Compound Sentence + 2 Illegal Errors to Eliminate",
          bn: "Compound Sentence তৈরির ৩টি সঠিক নিয়ম এবং ২টি মারাত্মক ভুল",
        },
        headers: [
          { en: "Method / Error", bn: "পদ্ধতি / ভুল" },
          { en: "Exact Structure", bn: "নির্ভুল গঠন" },
          { en: "Example", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "Valid 1: Comma + FANBOYS", bn: "সঠিক ১: কমা + FANBOYS" },
            "IC, + for/and/nor/but/or/yet/so + IC",
            "The fog thickened near Kharagpur, so the express slowed down.",
          ],
          [
            { en: "Valid 2: Standalone Semicolon", bn: "সঠিক ২: একক সেমিকোলন (;)" },
            "IC ; IC (Closely related balanced ideas — no conjunction needed!)",
            "The fog thickened near Kharagpur; the express slowed down.",
          ],
          [
            { en: "Valid 3: Semicolon + Conjunctive Adverb + Comma", bn: "সঠিক ৩: ; Conjunctive Adverb ," },
            "IC ; however / therefore / moreover / nevertheless / meanwhile / otherwise , IC",
            "The fog thickened near Kharagpur; consequently, the express slowed down.",
          ],
          [
            { en: "Bonus Valid 4: Colon (Explanation/Proof)", bn: "অতিরিক্ত ৪: কোলন (:) (ব্যাখ্যা/প্রমাণ)" },
            "IC : IC (2nd clause explains or proves the 1st!)",
            "One habit beats cramming: daily fifteen-minute drills lock rules into memory.",
          ],
          [
            { en: "ILLEGAL 1: Fused / Run-On Sentence", bn: "ভুল ১: Run-On Sentence (কোনো চিহ্ন নেই)" },
            "*IC IC (Two independent clauses smashed together with zero punctuation!)",
            "*The fog thickened the express slowed down. (Fix with ';', '. ', or ', so'!)",
          ],
          [
            { en: "ILLEGAL 2: Comma Splice", bn: "ভুল ২: Comma Splice (শুধু কমা!)" },
            "*IC , IC  OR  *IC , however, IC (A comma alone is too weak to hold two full clauses!)",
            "*The fog thickened, the express slowed down. · *The fog thickened, however, the express slowed down.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "The code compiled cleanly, however the live stream dropped, we added exponential backoff.",
          correct: "The code compiled cleanly; however, the live stream dropped, so we added exponential backoff.",
          explanation: {
            en: "Repaired TWO comma splices at once: replaced ', however' with '; however,' and joined the third clause with ', so'.",
            bn: "দুটি Comma Splice একসাথে সংশোধন করা হলো: 'however'-এর আগে সেমিকোলন (;) এবং তৃতীয় ক্লজের আগে ', so' বসিয়ে।",
          },
        },
      ],
    },
    {
      id: "complex-and-compound-complex",
      heading: {
        en: "4. Complex & Compound-Complex Sentences (Hierarchy & Architecture)",
        bn: "৪. Complex (জটিল) এবং Compound-Complex (যৌগিক-জটিল) বাক্যের কাঠামো",
      },
      body: {
        en: "Whereas Compound sentences give EQUAL weight to two ideas ('A, and B'), a COMPLEX sentence creates a clear HIERARCHY: it puts your primary message in ONE Independent (Main) Clause and tucks supporting details—reasons, conditions, time frames, or descriptions—into one or more Dependent Clauses (Noun, Adjective, or Adverb). Combine TWO+ Independent Clauses with ONE+ Dependent Clause and you get the richest structure in English: a COMPOUND-COMPLEX sentence!",
        bn: "Compound বাক্যে দুটি ধারণা সমান গুরুত্ব পায়, কিন্তু Complex বাক্যে মূল বক্তব্যটি থাকে একটি প্রধান ক্লজে (Principal Clause) এবং কারণ, সময়, শর্ত বা বর্ণনামূলক অংশটি থাকে এক বা একাধিক অধীন ক্লজে (Dependent Clause)। আর যখন ২ বা ততোধিক স্বাধীন ক্লজের সাথে ১ বা ততোধিক অধীন ক্লজ যুক্ত হয়, তখন তাকে Compound-Complex Sentence বলে!",
      },
      table: {
        caption: {
          en: "Architectures of Complex & Compound-Complex Sentences",
          bn: "Complex এবং Compound-Complex বাক্যের গঠন-বৈচিত্র্য",
        },
        headers: [
          { en: "Structure", bn: "গঠন" },
          { en: "Clause Formula", bn: "ক্লজের সূত্র" },
          { en: "Annotated Example (IC = Main, DC = Dependent)", bn: "বিশ্লেষিত উদাহরণ" },
        ],
        rows: [
          [
            { en: "Complex (Adverb DC First)", bn: "Complex (শুরুতে Adverb Clause)" },
            "DC , IC",
            "[Although the syllabus looked vast] (DC-Adv), [she mastered one lesson every day] (IC).",
          ],
          [
            { en: "Complex (Noun DC Embedded Inside IC!)", bn: "Complex (Noun Clause ভেতরে প্রোথিত!)" },
            "Main Clause containing Noun DC as S or O",
            "[What she practiced daily] (DC-Noun: Subject) [transformed her confidence] (Rest of IC). (Whole sentence = 1 IC hosting 1 DC → COMPLEX!)",
          ],
          [
            { en: "Complex (Multiple Dependent Clauses)", bn: "Complex (একাধিক অধীন ক্লজ + ১টি প্রধান ক্লজ)" },
            "IC + DC1 + DC2 (STILL Complex — NOT Compound-Complex!)",
            "[I remember the evening] (IC) [when we finished Stage 4] (DC-Adj) [because heavy rain drummed on the tin roof] (DC-Adv).",
          ],
          [
            { en: "Compound-Complex (Standard)", bn: "Compound-Complex (আদর্শ গঠন)" },
            "DC , IC1 , + FANBOYS + IC2",
            "[When the power returned] (DC-Adv), [Kabir restarted the server] (IC1), and [Riya verified the dashboard] (IC2).",
          ],
          [
            { en: "Compound-Complex (With Relative Clause)", bn: "Compound-Complex (Relative Clause-সহ)" },
            "IC1 (with DC-Adj inside) ; IC2",
            "[The novel [that you lent me] (DC-Adj) ended brilliantly] (IC1); [I have already recommended it to my cousin] (IC2).",
          ],
        ],
      },
      note: {
        en: "Common Exam Trap on Multiple Dependent Clauses: A sentence with ONE Independent Clause and THREE Dependent Clauses is STILL a COMPLEX sentence—NOT Compound-Complex! You MUST have at least TWO Independent Clauses (plus at least ONE Dependent Clause) to earn the label Compound-Complex.",
        bn: "পরীক্ষার বড় ফাঁদ: ১টি প্রধান ক্লজ ও ৩টি অধীন ক্লজ থাকলে সেটি Compound-Complex নয়—বরং Complex Sentence! Compound-Complex হতে হলে অবশ্যই কমপক্ষে ২টি স্বাধীন (Independent) এবং কমপক্ষে ১টি অধীন (Dependent) ক্লজ থাকতেই হবে।",
      },
    },
    {
      id: "step-by-step-clause-analysis",
      heading: {
        en: "5. Step-by-Step Clause Analysis: How to Dissect Any Complex Sentence",
        bn: "৫. ধাপে ধাপে Clause Analysis (যেকোনো দীর্ঘ বাক্য ব্যবচ্ছেদ করার ৪-ধাপ কৌশল)",
      },
      body: {
        en: "Clause Analysis is the grammatical X-ray that reveals the hidden skeleton of any dense academic, legal, or literary sentence. Never guess—apply this foolproof 4-step algorithm every time:",
        bn: "যেকোনো দীর্ঘ একাডেমিক, সাহিত্যিক বা পরীক্ষার বাক্য নির্ভুলভাবে বিশ্লেষণ করতে নিচের ৪-ধাপের যান্ত্রিক কৌশলটি অনুসরণ করুন:",
      },
      formula: "Step 1: Count FINITE VERBS (= exact clause count)  →  Step 2: Circle Connectors  →  Step 3: Label Principal / Coordinate / Subordinate (Noun, Adj, Adv)  →  Step 4: Name Sentence Type",
      table: {
        caption: {
          en: "Worked Clause Analysis Walkthrough (2 Multi-Clause Sentences)",
          bn: "বাস্তব উদাহরণের মাধ্যমে পূর্ণাঙ্গ Clause Analysis",
        },
        headers: [
          { en: "Clause Piece", bn: "ক্লজের অংশ" },
          { en: "Finite Verb & Connector", bn: "Finite Verb ও সংযোজক" },
          { en: "Exact Label & Grammatical Role", bn: "সঠিক নাম ও ব্যাকরণগত ভূমিকা" },
        ],
        rows: [
          [
            "Sentence A: 'Everyone who visited the exhibition agreed that the pottery looked authentic, although prices had risen.'",
            "4 Finite Verbs: 1) visited, 2) agreed, 3) looked, 4) had risen = 4 Clauses!",
            "Final Classification: 1 Principal + 3 Subordinate Clauses → COMPLEX SENTENCE!",
          ],
          [
            "Clause A1: 'Everyone ... agreed'",
            "Verb: agreed | Connector: none",
            "Principal (Main) Clause (Split around the Adjective Clause!)",
          ],
          [
            "Clause A2: 'who visited the exhibition'",
            "Verb: visited | Connector: who",
            "Subordinate ADJECTIVE Clause — qualifies 'Everyone' in A1",
          ],
          [
            "Clause A3: 'that the pottery looked authentic'",
            "Verb: looked | Connector: that",
            "Subordinate NOUN Clause — Direct Object of 'agreed' in A1",
          ],
          [
            "Clause A4: 'although prices had risen'",
            "Verb: had risen | Connector: although",
            "Subordinate ADVERB Clause of Concession — modifies 'agreed' in A1",
          ],
          [
            "Sentence B: 'Because the morning express was delayed, we drank tea at the stall, and Kabir sketched the banyan tree that shaded the platform.'",
            "4 Finite Verbs ('was delayed', 'drank', 'sketched', 'shaded') = 4 Clauses!",
            "Final Classification: 2 Independent (IC1: 'we drank...', IC2: 'Kabir sketched...') + 2 Dependent (DC1-Adv: 'Because...', DC2-Adj: 'that shaded...') → COMPOUND-COMPLEX SENTENCE!",
          ],
        ],
      },
      examples: [
        {
          en: "Watch for SPLIT Principal Clauses! In 'The notebook [that I bought in Kolkata] disappeared', the Principal Clause is split into two halves ('The notebook ... disappeared') because the Adjective Clause sits right inside the Subject. Always mentally bridge the two halves to see the true Principal Clause!",
          bn: "বিচ্ছিন্ন Principal Clause চিনুন: 'The book [that she gave me] is rare.'—এখানে প্রধান ক্লজটি ('The book ... is rare') দুটি অংশে বিভক্ত হয়ে মাঝে Adjective Clause-টিকে ধারণ করেছে।",
        },
      ],
    },
    {
      id: "simple-compound-complex-transformation",
      heading: {
        en: "6. Master Exam Blueprint: Transforming Simple ↔ Compound ↔ Complex (All 9 Core Patterns)",
        bn: "৬. পরীক্ষার মাস্টার রূপান্তর ছক: Simple ↔ Compound ↔ Complex (৯টি প্রধান সূত্র)",
      },
      body: {
        en: "Converting a sentence smoothly between Simple, Compound, and Complex WITHOUT changing its core meaning is one of the highest-weight topics in secondary, higher-secondary, and competitive grammar exams. Remember the core golden rule: To go Complex/Compound → Simple, shrink one Finite Clause into a Non-Finite Phrase (Participle, Infinitive, or Prepositional Phrase); to go Simple → Complex/Compound, expand that Phrase back into a full Subject + Finite Verb Clause!",
        bn: "অর্থ অপরিবর্তিত রেখে Simple, Compound এবং Complex-এর পারস্পরিক রূপান্তর স্কুল, উচ্চমাধ্যমিক ও চাকরির পরীক্ষার অন্যতম প্রধান অধ্যায়। মূল সূত্রটি মনে রাখুন: Simple করতে একটি ক্লজের Finite Verb-কে Phrase (Participle/Infinitive/Preposition + Noun)-এ নামিয়ে আনুন; আর Complex/Compound করতে সেই Phrase-টিকে আবার Subject + Finite Verb যুক্ত পূর্ণ ক্লজ বানিয়ে দিন!",
      },
      table: {
        caption: {
          en: "All 9 Essential Simple ↔ Compound ↔ Complex Conversion Patterns",
          bn: "Simple ↔ Compound ↔ Complex রূপান্তরের ৯টি মূল সূত্র ও উদাহরণ",
        },
        headers: [
          { en: "Logic", bn: "ভাব / যুক্তি" },
          { en: "Simple (1 Finite Verb — Phrase)", bn: "Simple (১টি Finite Verb)" },
          { en: "Compound (2 ICs — FANBOYS)", bn: "Compound (২টি স্বাধীন ক্লজ)" },
          { en: "Complex (1 IC + 1 DC)", bn: "Complex (প্রধান + অধীন ক্লজ)" },
        ],
        rows: [
          [
            { en: "1. Cause / Reason", bn: "১. কারণ (Cause)" },
            "Because of / Owing to his illness, he stayed home. · Being ill, he stayed home.",
            "He was ill, and so / therefore he stayed home.",
            "Since / As / Because he was ill, he stayed home.",
          ],
          [
            { en: "2. Concession / Contrast", bn: "২. বৈপরীত্য (Contrast)" },
            "In spite of / Despite being tired, she finished the chapter.",
            "She was tired, yet / but she finished the chapter.",
            "Though / Although she was tired, she finished the chapter.",
          ],
          [
            { en: "3. Positive Condition", bn: "৩. হ্যাঁ-বাচক শর্ত" },
            "By practicing daily, you will speak fluently.",
            "Practice daily, and you will speak fluently.",
            "If you practice daily, you will speak fluently.",
          ],
          [
            { en: "4. Negative Condition", bn: "৪. না-বাচক শর্ত" },
            "Without backing up your files, you risk losing data.",
            "Back up your files, or / otherwise you will risk losing data.",
            "Unless you back up your files (If you do not...), you will risk losing data.",
          ],
          [
            { en: "5. Immediate Time Sequence", bn: "৫. তাৎক্ষণিক ধারাবাহিকতা" },
            "Hearing the whistle, passengers hurried to Platform 2.",
            "Passengers heard the whistle, and they hurried to Platform 2.",
            "When / As soon as passengers heard the whistle, they hurried to Platform 2.",
          ],
          [
            { en: "6. Prior Completed Time", bn: "৬. পূর্ব-সম্পন্ন ধারাবাহিকতা" },
            "Having finished the tests, Suman merged the PR.",
            "Suman finished the tests, and then he merged the PR.",
            "After Suman had finished the tests, he merged the PR.",
          ],
          [
            { en: "7. Purpose", bn: "৭. উদ্দেশ্য (Purpose)" },
            "She woke up early (in order) to catch the 5 a.m. train.",
            "She wanted to catch the 5 a.m. train, so she woke up early.",
            "She woke up early so that she could catch the 5 a.m. train.",
          ],
          [
            { en: "8. Excess & Result", bn: "৮. অতিরিক্ত মাত্রা ও ফল" },
            "The trunk was too heavy for him to lift.",
            "The trunk was very heavy, so he could not lift it.",
            "The trunk was so heavy that he could not lift it.",
          ],
          [
            { en: "9. Adjective Description", bn: "৯. বিশেষণ বর্ণনা" },
            "I met an honest shopkeeper. · The poem written by Tagore is famous.",
            "I met a shopkeeper, and he was honest.",
            "I met a shopkeeper who was honest. · The poem that was written by Tagore is famous.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Transform 'Although he ran fast, he missed the bus' into Simple → '*Despite he ran fast, he missed the bus.'",
          correct: "Despite running fast (or: In spite of his fast running), he missed the bus.",
          explanation: {
            en: "In a Simple sentence, you MUST eliminate the second finite verb ('ran') by converting it into a Gerund or Noun Phrase after 'Despite / In spite of'!",
            bn: "Simple করতে হলে দ্বিতীয় Finite Verb ('ran')-কে তুলে দিয়ে 'Despite / In spite of'-এর পরে Gerund ('running') বা Noun Phrase বসাতে হবে!",
          },
        },
      ],
    },
    {
      id: "style-rhythm-and-exam-audit",
      heading: {
        en: "7. Writing With Sentence Variety & Top 8 Structural Traps Audit",
        bn: "৭. প্রাঞ্জল লেখায় বাক্য-বৈচিত্র্য এবং কাঠামোগত ৮টি প্রধান পরীক্ষার ফাঁদ",
      },
      body: {
        en: "High-scoring essays (IELTS Band 8+, C1–C2 prose) deliberately mix all four sentence structures: short Simple sentences deliver punchy takeaways, Compound sentences balance contrasts, Complex sentences show logical hierarchy, and occasional Compound-Complex sentences synthesize layered ideas. Audit these eight recurring structural traps before taking the drill:",
        bn: "উচ্চমানের ইংরেজি লেখায় চার ধরনের বাক্যের সুন্দর ভারসাম্য থাকে—ছোট Simple বাক্য জোর দেয়, Compound বাক্য ভারসাম্য আনে এবং Complex বাক্য গভীর যুক্তি প্রকাশ করে। অনুশীলনীর আগে নিচের ৮টি কাঠামোগত ফাঁদ ঝালিয়ে নিন:",
      },
      table: {
        caption: {
          en: "8 High-Frequency Structural & Clause-Analysis Traps Repaired",
          bn: "বাক্যগঠন ও Clause Analysis-এর ৮টি বড় ভুল ও সমাধান",
        },
        headers: [
          { en: "Trap", bn: "ফাঁদ" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          ["1. Comma Splice (IC , IC)", "*The wind rose, the shutters rattled.", "The wind rose, and the shutters rattled. / The wind rose; the shutters rattled."],
          ["2. Run-On / Fused Sentence (IC IC)", "*She checked the logs she found the bug.", "She checked the logs, and she found the bug. / She checked the logs; she found the bug."],
          ["3. Subordinate Clause Fragment", "*Because the river overflowed its banks.", "Because the river overflowed its banks, ferry services halted."],
          ["4. Semicolon Before a Dependent Clause", "*We stayed indoors; although the rain stopped.", "We stayed indoors, although the rain stopped. (A semicolon joins TWO INDEPENDENT clauses only!)"],
          ["5. Calling a Compound Predicate 'Compound'", "Labeling 'He studied hard and topped the exam' Compound", "SIMPLE! Only ONE subject ('He') sharing two verbs → 1 clause."],
          ["6. Counting Non-Finites as Clauses", "Calling 'Working hard to pass, she succeeded' Complex", "SIMPLE! 'Working' and 'to pass' are Non-Finite phrases — only 1 finite verb ('succeeded')!"],
          ["7. Calling 1 IC + 2 DCs 'Compound-Complex'", "Labeling 'When I left, I locked the door that squeaks' Compound-Complex", "COMPLEX! Only 1 Independent Clause ('I locked the door') + 2 Dependent Clauses."],
          ["8. Double Conjunction in Transformation", "*Though he is wealthy, yet/but he is humble.", "Though he is wealthy, he is humble. (Complex)  |  He is wealthy, yet he is humble. (Compound)"],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l39-q1",
      prompt: {
        en: "Beat the Length & Non-Finite Trap! Classify the exact structure of: 'Having checked every edge case twice, Suman, our team lead, deployed the clean patch before midnight to prevent further timeouts.'",
        bn: "বাক্যটির সঠিক গঠনগত ধরন (Structure) নির্ণয় করুন: 'Having checked every edge case twice, Suman, our team lead, deployed the clean patch before midnight to prevent further timeouts.'",
      },
      options: [
        "Simple Sentence",
        "Compound Sentence",
        "Complex Sentence",
        "Compound-Complex Sentence",
      ],
      correctIndex: 0,
      explanation: {
        en: "Count the FINITE verbs: ONLY ONE ('deployed')! 'Having checked' (participial phrase), 'our team lead' (appositive phrase), and 'to prevent...' (infinitive phrase) are all non-finite phrases → Simple Sentence.",
        bn: "পুরো বাক্যে মাত্র একটিই Finite Verb ('deployed') আছে; বাকিগুলো Non-Finite Phrase—তাই এটি একটি Simple Sentence!",
      },
    },
    {
      id: "l39-q2",
      prompt: {
        en: "Beat the Compound Predicate Trap! Compare (A) 'Riya closed the notebook and switched off the desk lamp' vs. (B) 'Riya closed the notebook, and she switched off the desk lamp.'",
        bn: "(A) এবং (B) বাক্য দুটির সঠিক শ্রেণিবিভাগ কোনটি?",
      },
      options: [
        "Both are Compound Sentences",
        "(A) is Compound; (B) is Simple",
        "(A) is Simple (1 subject with compound predicate); (B) is Compound (2 independent clauses)",
        "(A) is Complex; (B) is Compound",
      ],
      correctIndex: 2,
      explanation: {
        en: "In (A), one subject ('Riya') shares two verbs → Simple Sentence. In (B), two independent clauses ('Riya closed...' and 'she switched...') are joined by ', and' → Compound Sentence.",
        bn: "(A)-তে একজন Subject-এর দুটি Verb (Compound Predicate → Simple), আর (B)-তে দুটি আলাদা স্বাধীন ক্লজ (Compound)।",
      },
    },
    {
      id: "l39-q3",
      prompt: {
        en: "Classify accurately (Watch out for Multiple Dependent Clauses!): 'Whenever the evening breeze cools the terrace, Grandma tells us stories that she heard in her childhood.'",
        bn: "সঠিক বাক্য-প্রকার বেছে নিন: 'Whenever the evening breeze cools the terrace, Grandma tells us stories that she heard in her childhood.'",
      },
      options: [
        "Simple Sentence",
        "Compound Sentence",
        "Complex Sentence",
        "Compound-Complex Sentence",
      ],
      correctIndex: 2,
      explanation: {
        en: "It has ONLY ONE Independent Clause ('Grandma tells us stories') + TWO Dependent Clauses ('Whenever...terrace' [Adverb] and 'that she heard...' [Adjective]) → Complex Sentence!",
        bn: "এখানে ১টি প্রধান ক্লজ ('Grandma tells us stories') এবং ২টি অধীন ক্লজ আছে—২টি স্বাধীন ক্লজ নেই, তাই এটি Complex Sentence।",
      },
    },
    {
      id: "l39-q4",
      prompt: {
        en: "Classify the exact structure of: 'Although dense winter fog delayed the Howrah local, Kabir reached the venue on time, and his presentation won first place.'",
        bn: "বাক্যটির সঠিক গঠনগত শ্রেণি কোনটি: 'Although dense winter fog delayed the Howrah local, Kabir reached the venue on time, and his presentation won first place.'",
      },
      options: [
        "Simple Sentence",
        "Compound Sentence",
        "Complex Sentence",
        "Compound-Complex Sentence",
      ],
      correctIndex: 3,
      explanation: {
        en: "1 Dependent Clause ('Although ... local') + 2 Independent Clauses ('Kabir reached...' and 'his presentation won...') → Compound-Complex Sentence.",
        bn: "১টি অধীন ক্লজ ('Although ... local') এবং ২টি স্বাধীন ক্লজ থাকায় এটি Compound-Complex Sentence।",
      },
    },
    {
      id: "l39-q5",
      prompt: {
        en: "Spot the ONLY sentence completely FREE of Comma Splices, Run-Ons, and Semicolon errors:",
        bn: "Comma Splice, Run-On ও Semicolon-এর ভুল থেকে সম্পূর্ণ মুক্ত একমাত্র সঠিক বাক্য কোনটি?",
      },
      options: [
        "The sky cleared after noon, however the village lanes stayed muddy.",
        "The sky cleared after noon the village lanes stayed muddy.",
        "The sky cleared after noon; although the village lanes stayed muddy.",
        "The sky cleared after noon; however, the village lanes stayed muddy.",
      ],
      correctIndex: 3,
      explanation: {
        en: "Joining two independent clauses with a conjunctive adverb requires a semicolon BEFORE and a comma AFTER (' ; however, '). Never put a semicolon before a dependent clause ('although...').",
        bn: "দুটি স্বাধীন ক্লজের মাঝে Conjunctive Adverb ('however') বসলে আগে সেমিকোলন (;) এবং পরে কমা (,) বসে।",
      },
    },
    {
      id: "l39-q6",
      prompt: {
        en: "Perform a precise Clause Analysis on: 'The ancient library that stood near the canal was restored because citizens demanded it.' How many clauses does it have, and what are the two subordinate clauses?",
        bn: "'The ancient library that stood near the canal was restored because citizens demanded it.' — এখানে মোট কয়টি Clause এবং দুটি অধীন ক্লজের সঠিক পরিচয় কী?",
      },
      options: [
        "2 clauses: 1 Principal + 1 Noun Clause",
        "3 clauses: 1 Split Principal ('The ancient library ... was restored') + 1 Adjective Clause ('that stood...') + 1 Adverb Clause ('because...')",
        "3 clauses: 2 Independent + 1 Adjective Clause",
        "3 clauses: 1 Principal + 2 Adverb Clauses",
      ],
      correctIndex: 1,
      explanation: {
        en: "3 finite verbs ('stood', 'was restored', 'demanded') = 3 clauses: Split Principal ('The ancient library ... was restored'), Adjective Clause ('that stood near the canal'), and Adverb Clause of Reason ('because citizens demanded it').",
        bn: "৩টি Finite Verb = ৩টি Clause: Split Principal ('The ancient library ... was restored'), Adjective Clause ('that stood...') এবং Adverb Clause ('because...')।",
      },
    },
    {
      id: "l39-q7",
      prompt: {
        en: "Transform this Complex sentence into a true SIMPLE sentence without changing meaning: 'Although the router overheated twice, the team completed the live stream.'",
        bn: "অর্থ অপরিবর্তিত রেখে সঠিক Simple Sentence-এ রূপান্তর করুন: 'Although the router overheated twice, the team completed the live stream.'",
      },
      options: [
        "The router overheated twice, yet the team completed the live stream.",
        "Despite the router overheated twice, the team completed the live stream.",
        "Despite the router overheating twice, the team completed the live stream.",
        "Although overheating twice, the team completed the live stream.",
      ],
      correctIndex: 2,
      explanation: {
        en: "'Despite' is a preposition taking a noun/gerund phrase ('the router overheating twice'), leaving ONLY ONE finite verb ('completed') → true Simple sentence! (Option A is Compound; B keeps a finite verb; D dangles 'overheating' onto 'the team'.)",
        bn: "'Despite'-এর পরে Gerund Phrase ('the router overheating twice') বসায় বাক্যে মাত্র ১টি Finite Verb ('completed') রয়েছে—এটিই সঠিক Simple Sentence।",
      },
    },
    {
      id: "l39-q8",
      prompt: {
        en: "Transform this Simple sentence into BOTH a Complex sentence AND a Compound sentence accurately: 'Without checking the timetable, you may miss the early express.'",
        bn: "'Without checking the timetable, you may miss the early express.' — এর সঠিক Complex এবং Compound রূপ কোন জোড়াটিতে আছে?",
      },
      options: [
        "Complex: If you check the timetable, you may miss it.  |  Compound: Check the timetable, and you may miss it.",
        "Complex: Unless you check the timetable, you may miss the early express.  |  Compound: Check the timetable, or you may miss the early express.",
        "Complex: Unless you don't check the timetable, you may miss it.  |  Compound: Check the timetable, so you may miss it.",
        "Complex: Because you check the timetable, you may miss it.  |  Compound: Check the timetable, yet you may miss it.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Negative condition maps cleanly across all three: 'Without + V-ing' (Simple) ↔ 'Unless + Positive Clause' (Complex) ↔ 'Imperative + , or + Clause' (Compound).",
        bn: "না-বাচক শর্তের নির্ভুল রূপান্তর: 'Without + V-ing' (Simple) ↔ 'Unless + হ্যাঁ-বাচক ক্লজ' (Complex) ↔ 'Imperative + , or' (Compound)।",
      },
    },
    {
      id: "l39-q9",
      prompt: {
        en: "Transform this Simple sentence into a Complex sentence accurately: 'She stayed back at the studio to finish the bilingual notes.'",
        bn: "সঠিক Complex Sentence-এ রূপান্তর করুন: 'She stayed back at the studio to finish the bilingual notes.'",
      },
      options: [
        "She stayed back at the studio, and she finished the bilingual notes.",
        "She stayed back at the studio so that she could finish the bilingual notes.",
        "She stayed back at the studio so that she can finish the bilingual notes.",
        "Staying back at the studio, she finished the bilingual notes.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Purpose Infinitive ('to finish') expands to 'so that + S + could/might + V1' (matching Past Tense 'stayed' → 'could finish'!).",
        bn: "উদ্দেশ্যমূলক Infinitive ('to finish') Complex হয়ে 'so that + S + could + V1' হয় ('stayed' অতীতকাল বলে 'could finish')।",
      },
    },
    {
      id: "l39-q10",
      prompt: {
        en: "Classify a sentence containing an Embedded Subject Noun Clause: 'That Ananya fixed the bug in ten minutes amazed the entire engineering team.'",
        bn: "'That Ananya fixed the bug in ten minutes amazed the entire engineering team.' — এটি গঠন অনুসারে কোন ধরনের বাক্য?",
      },
      options: [
        "Simple Sentence",
        "Compound Sentence",
        "Complex Sentence",
        "Compound-Complex Sentence",
      ],
      correctIndex: 2,
      explanation: {
        en: "It contains TWO finite verbs ('fixed' inside the Dependent Subject Noun Clause 'That Ananya fixed...' + 'amazed' as the Main Clause verb) → Complex Sentence!",
        bn: "এখানে ২টি Finite Verb আছে: Subject Noun Clause-এর ভেতরে 'fixed' এবং মূল ক্লজের Verb 'amazed'—তাই এটি Complex Sentence।",
      },
    },
    {
      id: "l39-q11",
      prompt: {
        en: "Transform this Compound sentence into a crisp SIMPLE sentence: 'He saved enough money, and then he bought a refurbished workstation.'",
        bn: "'He saved enough money, and then he bought a refurbished workstation.' — এর সবচেয়ে নিখুঁত Simple রূপ কোনটি?",
      },
      options: [
        "After he had saved enough money, he bought a refurbished workstation.",
        "Having saved enough money, he bought a refurbished workstation.",
        "He saved enough money; then he bought a refurbished workstation.",
        "Since he saved enough money, he bought a refurbished workstation.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Using a Perfect Participle Phrase ('Having saved enough money,') shrinks the first finite clause into a non-finite phrase, leaving ONE finite verb ('bought') → Simple Sentence! (Options A & D are Complex; C is Compound.)",
        bn: "Perfect Participle ('Having saved enough money,') ব্যবহার করায় বাক্যে মাত্র ১টি Finite Verb ('bought') থাকল—তাই এটিই সঠিক Simple Sentence।",
      },
    },
    {
      id: "l39-q12",
      prompt: {
        en: "Identify the EXACT clause count and sentence type of: 'I know what you mean, yet I still believe that we should test the backup before we launch.'",
        bn: "'I know what you mean, yet I still believe that we should test the backup before we launch.' — মোট Clause সংখ্যা ও বাক্যের সঠিক ধরন কোনটি?",
      },
      options: [
        "4 clauses — Complex Sentence",
        "5 clauses — Complex Sentence",
        "5 clauses (2 Independent + 3 Dependent) — Compound-Complex Sentence",
        "5 clauses (3 Independent + 2 Dependent) — Compound-Complex Sentence",
      ],
      correctIndex: 2,
      explanation: {
        en: "5 finite verbs = 5 clauses: IC1 ('I know...'), DC1-Noun ('what you mean'), joined by ', yet' to IC2 ('I still believe...'), DC2-Noun ('that we should test the backup'), DC3-Adverb ('before we launch') → 2 IC + 3 DC = Compound-Complex!",
        bn: "৫টি Finite Verb = ৫টি Clause: ২টি স্বাধীন ক্লজ ('I know...', 'I still believe...') এবং ৩টি অধীন ক্লজ ('what you mean', 'that we should test...', 'before we launch') → Compound-Complex!",
      },
    },
  ],
};
