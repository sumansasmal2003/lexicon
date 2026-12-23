import { LessonContent } from "../types";

export const lesson32: LessonContent = {
  number: "32",
  slug: "conjunctions-and-interjections",
  stage: "stage-4",
  cefr: "A2–C1",
  readTime: "26 min read",
  title: {
    en: "Conjunctions & Interjections",
    bn: "সংযোজক অব্যয় (Conjunction) ও আবেগসূচক অব্যয় (Interjection)",
  },
  subtitle: {
    en: "Master all three conjunction families (FANBOYS, Subordinating & Correlative), strict parallelism and pairing rules, Conjunction vs. Preposition vs. Conjunctive Adverb punctuation, double-conjunction traps, and every class of Interjection.",
    bn: "ইংরেজি Conjunction-এর তিনটি মূল শ্রেণি (FANBOYS, Subordinating ও Correlative), Parallelism ও জোড়ার কঠোর নিয়ম, Conjunction বনাম Preposition বনাম Conjunctive Adverb-এর বিরামচিহ্ন, দ্বৈত-Conjunction ফাঁদ এবং Interjection-এর সম্পূর্ণ ব্যবহার শিখুন।",
  },
  sections: [
    {
      id: "what-is-a-conjunction",
      heading: {
        en: "1. What Is a Conjunction? The 3 Core Families at a Glance",
        bn: "১. Conjunction কী? এক নজরে ৩টি মূল শ্রেণি",
      },
      body: {
        en: "A Conjunction is a grammatical bridge that joins words, phrases, or full clauses—showing the exact logical relationship between them (addition, contrast, cause, condition, time, or choice). Unlike Prepositions (which introduce a noun phrase) or Conjunctive Adverbs (which link across sentences with semicolons), true Conjunctions directly bind grammatical units inside one sentence.",
        bn: "Conjunction (সংযোজক অব্যয়) হলো ব্যাকরণগত সেতু, যা দুটি শব্দ, Phrase বা পূর্ণ Clause-কে যুক্ত করে এবং তাদের মধ্যে যুক্তিগত সম্পর্ক (যোগ, বৈপরীত্য, কারণ, শর্ত, সময় বা বিকল্প) প্রকাশ করে। ইংরেজিতে Conjunction মূলত ৩ প্রকার।",
      },
      table: {
        caption: {
          en: "The 3 Families of English Conjunctions",
          bn: "৩ প্রকার Conjunction-এর পরিচিতি ও উদাহরণ",
        },
        headers: [
          { en: "Family", bn: "শ্রেণি" },
          { en: "What It Joins", bn: "কাকে যুক্ত করে" },
          { en: "Key Words & Example", bn: "মূল শব্দ ও উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Coordinating Conjunctions", bn: "১. সমশ্রেণির সংযোজক (Coordinating)" },
            { en: "Two EQUAL elements (word + word, phrase + phrase, or independent clause + independent clause)", bn: "দুটি সমান গুরুত্বের শব্দ, Phrase বা স্বাধীন ক্লজ" },
            "for, and, nor, but, or, yet, so (FANBOYS) · 'The rain stopped, so we walked to the station.'",
          ],
          [
            { en: "2. Subordinating Conjunctions", bn: "২. অধীনস্থ সংযোজক (Subordinating)" },
            { en: "A Dependent (Subordinate) Clause to an Independent (Main) Clause", bn: "একটি অধীন ক্লজকে প্রধান ক্লজের সাথে যুক্ত করে" },
            "because, although, if, unless, when, while, until, since, before, after, whereas · 'We walked because the rain stopped.'",
          ],
          [
            { en: "3. Correlative Conjunctions", bn: "৩. যুগ্ম সংযোজক (Correlative)" },
            { en: "Two EQUAL parallel elements using a FIXED PAIR of words", bn: "জোড়ায় বসে দুটি সমান্তরাল অংশকে যুক্ত করে" },
            "both...and, either...or, neither...nor, not only...but also, whether...or · 'She writes both poetry and technical docs.'",
          ],
        ],
      },
    },
    {
      id: "coordinating-conjunctions-fanboys",
      heading: {
        en: "2. Coordinating Conjunctions (FANBOYS): Logic, Comma Rules & 'Nor' Inversion",
        bn: "২. Coordinating Conjunction (FANBOYS): যুক্তি, কমার নিয়ম ও 'Nor'-এ Inversion",
      },
      body: {
        en: "There are ONLY seven Coordinating Conjunctions in English, remembered effortlessly with the acronym FANBOYS. Master two mechanics alongside their meanings: (1) Put a comma BEFORE a FANBOYS word ONLY when joining two complete Independent Clauses (both having their own subject and verb), NOT when joining two verbs sharing one subject. (2) When 'nor' joins a second full clause, invert Auxiliary + Subject!",
        bn: "ইংরেজিতে Coordinating Conjunction মাত্র ৭টি—সংক্ষেপে FANBOYS। দুটি জরুরি নিয়ম মনে রাখুন: (১) FANBOYS দুটি পূর্ণ স্বাধীন ক্লজ (দুটি আলাদা Subject + Verb) যুক্ত করলে তার আগে কমা বসে, কিন্তু একই Subject-এর দুটি Verb যুক্ত করলে কমা বসে না। (২) 'nor' দিয়ে নতুন পূর্ণ ক্লজ শুরু হলে প্রশ্নবোধকের মতো Auxiliary আগে বসে!",
      },
      formula: "Clause 1 (S + V) , + FANBOYS + Clause 2 (S + V)   ||   Same Subject (NO comma): S + V1 + and/but/or + V2",
      table: {
        caption: {
          en: "All 7 FANBOYS Conjunctions Explained",
          bn: "৭টি FANBOYS সংযোজকের পূর্ণ তালিকা ও ব্যবহার",
        },
        headers: [
          { en: "Word", bn: "শব্দ" },
          { en: "Logical Function", bn: "যুক্তিগত কাজ" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            "F — For",
            { en: "Formal Reason (= because — ALWAYS sits in the middle, NEVER at the start of a sentence!)", bn: "কারণ (সাহিত্যিক/আনুষ্ঠানিক — কখনো বাক্যের শুরুতে বসে না)" },
            "We carried umbrellas, for dark clouds were gathering rapidly.",
          ],
          [
            "A — And",
            { en: "Addition, sequence, or logical continuation", bn: "যোগ, ধারাবাহিকতা বা সংযোজন" },
            "Riya designed the layout, and Kabir built the API. · She opened the notebook and began sketching. (No comma — 1 subject!)",
          ],
          [
            "N — Nor",
            { en: "Adds a second NEGATIVE clause (REQUIRES Auxiliary + Subject inversion!)", bn: "দ্বিতীয় না-বাচক ক্লজ যুক্ত করে (Auxiliary আগে বসে!)" },
            "He did not call, nor did he reply to my email. (NOT *nor he replied!)",
          ],
          [
            "B — But",
            { en: "Direct contrast or unexpected difference", bn: "সরাসরি বৈপরীত্য" },
            "The route was long, but the morning breeze made it pleasant. · The phone is affordable yet durable.",
          ],
          [
            "O — Or",
            { en: "Alternative choice or warning ('otherwise')", bn: "বিকল্প পছন্দ অথবা সতর্কতা ('নতুবা')" },
            "We can take the local train, or we can cycle via Debra. · Save your draft now, or you will lose your edits.",
          ],
          [
            "Y — Yet",
            { en: "Strong, surprising contrast (= 'nevertheless / even so' — sharper than 'but'!)", bn: "বিস্ময়কর বৈপরীত্য ('তবুও / তা সত্ত্বেও')" },
            "He revised only twice, yet he scored 98% on the mock test.",
          ],
          [
            "S — So",
            { en: "Logical Result / Consequence (= 'therefore')", bn: "ফলাফল বা পরিণতি ('তাই')" },
            "The server logs showed a leak, so we patched the stream immediately.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Although the weather was stormy, but the ferry sailed. · Because he was tired, so he went to bed early.",
          correct: "Although the weather was stormy, the ferry sailed. (OR: The weather was stormy, but the ferry sailed.) · Because he was tired, he went to bed early.",
          explanation: {
            en: "THE #1 BENGALI-TO-ENGLISH CONJUNCTION TRAP! Bengali pairs 'যদিও... তবুও' and 'যেহেতু... তাই', so learners write '*Although...but' and '*Because...so'. In English, ONE conjunction per two clauses is the iron law—use EITHER 'Although' OR 'but' (never both), and EITHER 'Because' OR 'so' (never both)!",
            bn: "সবচেয়ে বড় বাংলা-টু-ইংরেজি ফাঁদ! বাংলায় 'যদিও...তবুও' এবং 'যেহেতু...তাই' একসাথে বসলেও ইংরেজিতে দুটি ক্লজের জন্য কেবল একটিই Conjunction বসে—'Although' থাকলে 'but' বাদ যাবে (কমা বসবে), আর 'Because' থাকলে 'so' বাদ যাবে!",
          },
        },
      ],
    },
    {
      id: "subordinating-conjunctions-complete",
      heading: {
        en: "3. Subordinating Conjunctions: All 8 Meaning Families & High-Risk Nuances",
        bn: "৩. Subordinating Conjunction: ৮টি অর্থগত পরিবার ও সূক্ষ্ম পার্থক্য",
      },
      body: {
        en: "Subordinating Conjunctions turn an independent clause into a Dependent Clause that cannot stand alone (*Because it rained. = Fragment!). When the Dependent Clause comes FIRST, put a comma after it; when the Main Clause comes FIRST, omit the comma (except before strong contrast words like 'whereas' or 'although').",
        bn: "Subordinating Conjunction কোনো ক্লজকে অধীন (Dependent) করে তোলে, যা একা সম্পূর্ণ বাক্য হতে পারে না। অধীন ক্লজটি বাক্যের শুরুতে বসলে তার শেষে কমা বসে; আর প্রধান ক্লজ আগে বসলে সাধারণত কমা লাগে না (তবে 'whereas' বা জোরালো 'although'-এর আগে কমা বসে)।",
      },
      formula: "Subordinate Clause FIRST: [Sub. Conj + S + V] , [Main Clause]   ||   Main Clause FIRST: [Main Clause] + [Sub. Conj + S + V]",
      table: {
        caption: {
          en: "All 8 Semantic Families of Subordinating Conjunctions",
          bn: "অর্থ অনুসারে ৮টি Subordinating Conjunction পরিবার",
        },
        headers: [
          { en: "Semantic Family", bn: "অর্থগত পরিবার" },
          { en: "Key Conjunctions", bn: "প্রধান সংযোজকসমূহ" },
          { en: "Model Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Time", bn: "১. সময় (Time)" },
            "when, whenever, while, as, before, after, until / till, since, as soon as, once, by the time, the moment",
            "Call me as soon as the train reaches Kharagpur. · Wait here until the rain stops.",
          ],
          [
            { en: "2. Cause / Reason", bn: "২. কারণ (Cause)" },
            "because, since, as, now that, seeing that, inasmuch as",
            "Since everyone has arrived, let's begin. · Now that winter is here, mornings feel crisp.",
          ],
          [
            { en: "3. Condition", bn: "৩. শর্ত (Condition)" },
            "if, unless (= if...not), provided (that), providing (that), as long as, so long as, in case, on condition that, supposing",
            "You won't improve unless you practice daily. · Carry an umbrella in case it rains.",
          ],
          [
            { en: "4. Concession & Contrast", bn: "৪. ছাড় ও বৈপরীত্য (Contrast)" },
            "although, though, even though, even if, while, whereas",
            "Even though the task was tough, she stayed calm. · Riya prefers dark mode, whereas Kabir prefers light mode.",
          ],
          [
            { en: "5. Purpose", bn: "৫. উদ্দেশ্য (Purpose)" },
            "so that, in order that, lest (+ should + V1)",
            "He wrote clearly so that beginners could follow. · Check every link lest an error should remain.",
          ],
          [
            { en: "6. Result / Degree", bn: "৬. ফলাফল (Result)" },
            "so ... that, such ... that",
            "The lecture was so engaging that the hour flew by.",
          ],
          [
            { en: "7. Comparison & Manner", bn: "৭. তুলনা ও ধরন (Manner)" },
            "than, as ... as, as, as if, as though, the way",
            "Do as I advised. · He behaves as if he owned the entire street.",
          ],
          [
            { en: "8. Place", bn: "৮. স্থান (Place)" },
            "where, wherever",
            "Place the notes where you can find them quickly. · Wherever she travels, she carries a journal.",
          ],
        ],
      },
      examples: [
        {
          en: "1) UNLESS vs. UNTIL: 'Unless' = CONDITION ('যদি না'): 'You can't enter unless you show an ID.' (NEVER add 'not' inside an 'unless' clause: *unless you don't show!)  VS.  'Until' = TIME ('যতক্ষণ না'): 'Stay inside until the storm passes.'",
          bn: "'unless' = শর্ত ('যদি না' — এর ভেতরে কখনো 'not' বসে না!), আর 'until' = সময় ('যতক্ষণ না')।",
        },
        {
          en: "2) IF vs. IN CASE: 'Take an umbrella IN CASE it rains' (= take it NOW as a precaution BEFORE rain starts).  VS.  'Open your umbrella IF it rains' (= wait first; open it ONLY when rain actually begins!).",
          bn: "'in case' = আগাম সতর্কতা ('যদি বৃষ্টি নামে সেই আশঙ্কায় আগেই নিয়ে নাও'), আর 'if' = শর্তসাপেক্ষ ('বৃষ্টি নামলে তখন খুলো')।",
        },
        {
          en: "3) EVEN THOUGH vs. EVEN IF: 'Even though it is raining, we are going out' (= It IS genuinely raining right now — real fact!).  VS.  'Even if it rains tomorrow, we will go out' (= Hypothetical — maybe it will rain, maybe it won't!).",
          bn: "'even though' = বাস্তব সত্য ঘটনা ('বৃষ্টি হচ্ছে তবুও'), আর 'even if' = কল্পিত শর্ত ('যদিও বা বৃষ্টি হয় তবুও')।",
        },
      ],
    },
    {
      id: "correlative-conjunctions-and-parallelism",
      heading: {
        en: "4. Correlative Conjunctions: Fixed Pairs & The Strict Parallelism Law",
        bn: "৪. Correlative Conjunction: অটুট জোড়া এবং Parallelism-এর কঠোর নিয়ম",
      },
      body: {
        en: "Correlative Conjunctions work strictly in LOCKED PAIRS—changing either half breaks the grammar! Equally important is the Law of Parallelism: the grammatical unit right after Part 1 MUST match the exact grammatical unit right after Part 2 (Noun + Noun, Verb + Verb, Prepositional Phrase + Prepositional Phrase, or Clause + Clause).",
        bn: "Correlative Conjunction সবসময় নির্দিষ্ট অটুট জোড়ায় বসে—জোড়ার একটি শব্দ বদলে দিলে বাক্য ভুল হয়ে যায়! এর পাশাপাশি Parallelism নিয়মটি অত্যন্ত জরুরি: জোড়ার প্রথম অংশের ঠিক পরে যে ব্যাকরণগত রূপ (Noun, Verb বা Phrase) বসবে, দ্বিতীয় অংশের ঠিক পরেও ঠিক একই রূপ বসতে হবে।",
      },
      formula: "[Part 1 + Grammatical Unit X]  +  [Part 2 + Matching Grammatical Unit X]",
      table: {
        caption: {
          en: "10 Essential Correlative Pairs & Exact Pairing Traps",
          bn: "১০টি গুরুত্বপূর্ণ Correlative জোড়া ও ভুল জোড়ার সতর্কতা",
        },
        headers: [
          { en: "Correct Fixed Pair", bn: "সঠিক অটুট জোড়া" },
          { en: "Forbidden Wrong Pair", bn: "যে ভুল জোড়া বর্জনীয়" },
          { en: "Parallel Example", bn: "সঠিক Parallel উদাহরণ" },
        ],
        rows: [
          ["both ... and", "*both ... as well as / *both ... along with", "She speaks both [Bengali] and [English]. (Never use 'both...and' in negatives—use 'neither...nor'!)"],
          ["either ... or", "*either ... nor", "We can meet either [at the library] or [at the studio]."],
          ["neither ... nor", "*neither ... or", "The file was neither [saved locally] nor [backed up online]."],
          ["not only ... but also", "*not only ... and also / *not only ... but", "He not only [designed the UI] but also [wrote the tests]. (Fronted Inversion: 'Not only did he design the UI, but he also wrote the tests.')"],
          ["whether ... or", "*whether ... if / *if ... or not (formal)", "I must decide whether [to commute] or [to work remotely]."],
          ["no sooner ... than", "*no sooner ... when / *no sooner ... then", "No sooner had we stepped inside than the downpour began."],
          ["hardly / scarcely ... when", "*hardly ... than / *scarcely ... than", "Hardly had the train halted when passengers rushed to the door."],
          ["between ... and", "*between ... to", "The office stays open between 10 a.m. and 6 p.m. (Contrast: 'from 10 a.m. to 6 p.m.'!)"],
          ["such ... that  /  such ... as", "*such ... which / *such ... who", "It was such a clear chart that everyone grasped it. · Read such authors as Tagore and Saradindu."],
          ["the same ... that / as  /  so ... as", "*the same ... which", "This is the same notebook that I lost yesterday. · He is not so tall as his brother."],
        ],
      },
      comparisons: [
        {
          incorrect: "She is not only a talented poet, but also writes clean TypeScript. · Both Riya as well as Meera attended.",
          correct: "She not only writes poetry but also writes clean TypeScript. (OR: She is not only a talented poet but also a sharp TypeScript developer.) · Both Riya and Meera attended.",
          explanation: {
            en: "1) Parallelism: In the wrong version, 'not only' is followed by a Noun ('a talented poet') while 'but also' is followed by a Verb ('writes')! Balance both sides as Noun + Noun or Verb + Verb. 2) 'Both' ALWAYS pairs with 'and' (never 'as well as').",
            bn: "১) Parallelism: 'not only'-এর পরে Noun বসলে 'but also'-এর পরেও Noun বসবে (অথবা দুপাশেই Verb)। ২) 'Both'-এর সাথে সবসময় 'and' বসে ('*both...as well as' ভুল)।",
          },
        },
        {
          incorrect: "Please meet me between 4 p.m. to 6 p.m., and both of them did not come.",
          correct: "Please meet me between 4 p.m. and 6 p.m. (or: from 4 p.m. to 6 p.m.), and neither of them came.",
          explanation: {
            en: "Pair 'between ... AND' (or 'from ... TO'). Never negate 'both' (*Both did not come)—use 'Neither of them came'.",
            bn: "'between'-এর সাথে 'and' (এবং 'from'-এর সাথে 'to') বসে। আর না-বাচকে '*Both did not' নয়, 'Neither of them came' বসবে।",
          },
        },
      ],
    },
    {
      id: "conjunction-vs-preposition-vs-conjunctive-adverb",
      heading: {
        en: "5. The B2–C1 Distinction: Conjunction vs. Preposition vs. Conjunctive Adverb",
        bn: "৫. উচ্চতর পার্থক্য: Conjunction বনাম Preposition বনাম Conjunctive Adverb (বিরামচিহ্নসহ)",
      },
      body: {
        en: "Many linking words express the EXACT same meaning ('contrast', 'cause', 'addition', 'time') yet belong to THREE DIFFERENT word classes with strict punctuation and clause rules! Confusing 'although', 'despite', and 'however' is one of the top reasons writers create Comma Splices and sentence fragments.",
        bn: "একই অর্থ (বৈপরীত্য, কারণ, ফলাফল বা সময়) প্রকাশ করা সত্ত্বেও Conjunction, Preposition এবং Conjunctive Adverb-এর ব্যাকরণ ও বিরামচিহ্নের নিয়ম সম্পূর্ণ আলাদা। নিচের ছকটি আয়ত্ত করলে আপনার বাক্যগঠন ও বিরামচিহ্ন ১০০% নিখুঁত হবে।",
      },
      formula: "Sub. Conjunction + Clause (S + V)   ||   Preposition + Noun / V-ing   ||   Clause 1 ; Conjunctive Adverb , Clause 2 (NEVER bare comma!)",
      table: {
        caption: {
          en: "3-Way Structural Conversion Across Logic Types",
          bn: "একই ভাবের ৩টি ভিন্ন ব্যাকরণগত রূপ (Conjunction, Preposition ও Conjunctive Adverb)",
        },
        headers: [
          { en: "Logic", bn: "যুক্তি" },
          { en: "Conjunction (+ Full Clause)", bn: "Conjunction (+ পূর্ণ ক্লজ)" },
          { en: "Preposition (+ Noun / V-ing)", bn: "Preposition (+ Noun / V-ing)" },
          { en: "Conjunctive Adverb (; Word, Clause)", bn: "Conjunctive Adverb (; শব্দ, ক্লজ)" },
        ],
        rows: [
          [
            { en: "Contrast / Concession", bn: "বৈপরীত্য" },
            "although, though, even though, but, yet — 'Although it rained, we played.'",
            "despite, in spite of — 'Despite the rain, we played.'",
            "however, nevertheless, nonetheless, still — 'It rained; however, we played.'",
          ],
          [
            { en: "Cause / Reason", bn: "কারণ" },
            "because, since, as, for — 'We stayed in because it rained.'",
            "because of, due to, owing to, on account of — 'We stayed in because of the rain.'",
            "(See Result below — link backward with 'therefore / consequently')",
          ],
          [
            { en: "Result / Effect", bn: "ফলাফল" },
            "so — 'It rained, so the lane flooded.'",
            "as a result of — 'As a result of the rain, the lane flooded.'",
            "therefore, consequently, thus, hence, accordingly — 'It rained; therefore, the lane flooded.'",
          ],
          [
            { en: "Addition", bn: "সংযোজন" },
            "and, not only...but also — 'She codes, and she teaches.'",
            "besides, in addition to, apart from — 'Besides coding, she teaches.'",
            "moreover, furthermore, besides, in addition — 'She codes; moreover, she teaches.'",
          ],
          [
            { en: "Time Overlap", bn: "সমকালীন সময়" },
            "while, as, when — 'He took notes while the lecture ran.'",
            "during — 'He took notes during the lecture.'",
            "meanwhile — 'The lecture ran; meanwhile, he took notes.'",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "The deadline was tight, however we delivered on time. · We delayed the trip because of it was raining.",
          correct: "The deadline was tight; however, we delivered on time. (OR: ...tight. However, we delivered...) · We delayed the trip because it was raining (OR: because of the rain).",
          explanation: {
            en: "1) 'However' is a Conjunctive ADVERB, NOT a conjunction—joining two clauses with only a comma creates a Comma Splice! Use a semicolon ('; however,') or a period ('. However,'). 2) 'Because of' is a preposition (takes a noun), while 'because' is a conjunction (takes a clause).",
            bn: "১) 'However' Conjunction নয়, Conjunctive Adverb—তাই এর আগে কমা নয়, সেমিকোলন (;) বা দাঁড়ি (.) বসবে। ২) পূর্ণ ক্লজের আগে 'because', আর Noun-এর আগে 'because of' বসে।",
          },
        },
      ],
    },
    {
      id: "interjections-complete",
      heading: {
        en: "6. Interjections: Types, All 8 Emotional Functions & Punctuation Rules",
        bn: "৬. আবেগসূচক অব্যয় (Interjection): প্রকারভেদ, ৮টি অনুভূতি ও বিরামচিহ্নের নিয়ম",
      },
      body: {
        en: "An Interjection is a sudden, standalone exclamation tossed into speech or dialogue to express raw emotion—joy, grief, surprise, pain, approval, hesitation, or attention. Grammatically, an Interjection has ZERO syntactic link to the rest of the sentence (it does not modify any verb or noun); removing it leaves the main sentence 100% intact.",
        bn: "হঠাৎ মনের তীব্র আবেগ—আনন্দ, দুঃখ, বিস্ময়, ব্যথা, প্রশংসা বা মনোযোগ আকর্ষণ—প্রকাশ করতে যে স্বাধীন শব্দ বা ধ্বনি ব্যবহৃত হয়, তাকে Interjection বলে। বাক্যের বাকি অংশের সাথে এর কোনো ব্যাকরণগত সম্পর্ক থাকে না; এটি বাদ দিলেও মূল বাক্যটি সম্পূর্ণ অটুট থাকে।",
      },
      table: {
        caption: {
          en: "The 8 Emotional Categories of Interjections (Primary & Secondary)",
          bn: "অনুভূতি অনুযায়ী ৮ শ্রেণির Interjection ও উদাহরণ",
        },
        headers: [
          { en: "Emotion / Function", bn: "অনুভূতি / উদ্দেশ্য" },
          { en: "Common Interjections", bn: "প্রচলিত শব্দসমূহ" },
          { en: "Examples in Context", bn: "বাক্যে ব্যবহার" },
        ],
        rows: [
          [
            { en: "1. Joy & Triumph", bn: "১. আনন্দ ও বিজয়" },
            "Hurrah! Hooray! Yay! Yippee! Ha!",
            "Hurrah! All seven unit tests passed on the first run.",
          ],
          [
            { en: "2. Grief, Pity & Regret", bn: "২. দুঃখ, শোক ও আফসোস" },
            "Alas! Oh no! Ah! Ouch! Dear me!",
            "Alas! The century-old banyan tree fell in the cyclone. · Oh no, I forgot to save the draft!",
          ],
          [
            { en: "3. Surprise & Amazement", bn: "৩. বিস্ময় ও চমক" },
            "Oh! Wow! What! Whoa! Good heavens! Really!",
            "Wow! That violet dark theme looks razor-sharp.",
          ],
          [
            { en: "4. Praise & Approval", bn: "৪. প্রশংসা ও সমর্থন" },
            "Bravo! Well done! Splendid! Hear, hear! Encore!",
            "Bravo! You delivered that speech without a single hesitation.",
          ],
          [
            { en: "5. Physical Pain & Disgust", bn: "৫. ব্যথা ও ঘৃণা/অরুচি" },
            "Ouch! Ow! Ugh! Yuck! Fie! Phew! (relief)",
            "Ouch! That teacup is scorching hot. · Phew! We caught the train with ten seconds to spare.",
          ],
          [
            { en: "6. Attention & Silence", bn: "৬. মনোযোগ আকর্ষণ ও নীরবতা" },
            "Hush! Shh! Hark! Look! Listen! Hey! Behold!",
            "Hush! The baby has just fallen asleep. · Hark! Do you hear the distant flute?",
          ],
          [
            { en: "7. Hesitation & Thinking (Fillers)", bn: "৭. দ্বিধা ও চিন্তা (কথোপকথনে)" },
            "Um, Uh, Er, Hmm, Well...",
            "Hmm, let me check the database index before we deploy.",
          ],
          [
            { en: "8. Greeting & Parting", bn: "৮. অভিবাদন ও বিদায়" },
            "Hello! Hi! Hey! Goodbye! Farewell! Cheers!",
            "Hello! Is anyone at the reception desk? · Farewell, old friend!",
          ],
        ],
      },
      examples: [
        {
          en: "Primary vs. Secondary Interjections: PRIMARY interjections exist ONLY as emotional sounds ('Alas!', 'Ouch!', 'Hurrah!', 'Phew!', 'Oops!'). SECONDARY interjections are ordinary nouns, verbs, or adjectives borrowed for emotion ('Nonsense!', 'Brilliant!', 'Look!', 'Silence!', 'Good grief!').",
          bn: "Primary Interjection (Alas, Ouch, Hurrah) কেবল আবেগ প্রকাশেই ব্যবহৃত হয়; আর Secondary Interjection (Brilliant!, Nonsense!, Silence!) হলো সাধারণ শব্দ যা আবেগ প্রকাশে ব্যবহৃত হয়েছে।",
        },
        {
          en: "Punctuation Rule (! vs. ,): Strong sudden emotion → Exclamation Mark + Capitalized next word ('Hurrah! We won!'). Mild emotion or filler → Comma + lowercase next word ('Well, let's check again.' / 'Oh, I see what you mean.').",
          bn: "বিরামচিহ্নের নিয়ম: তীব্র আবেগে বিস্ময়চিহ্ন (!) এবং পরের শব্দ বড় হাতের অক্ষরে ('Alas! He is gone.'); আর মৃদু আবেগ বা থামায় কমা (,) এবং পরের শব্দ ছোট হাতের অক্ষরে ('Well, let us try again.') বসে।",
        },
        {
          en: "Academic Register Note: Interjections bring dialogue, fiction, and friendly messages to life—but AVOID them in formal academic essays, business proposals, and official reports (except inside direct quotations).",
          bn: "ব্যবহারক্ষেত্রের সতর্কতা: গল্প, সংলাপ ও কথোপকথনে Interjection অসাধারণ প্রাণ আনে, কিন্তু আনুষ্ঠানিক প্রবন্ধ বা অফিশিয়াল রিপোর্টে (সরাসরি উদ্ধৃতি ছাড়া) এগুলো ব্যবহার করবেন না।",
        },
      ],
    },
    {
      id: "top-eight-exam-traps",
      heading: {
        en: "7. Top 8 Conjunction & Interjection Exam Traps Repaired",
        bn: "৭. পরীক্ষার সবচেয়ে বড় ৮টি Conjunction ফাঁদ ও তাদের নির্ভুল সমাধান",
      },
      body: {
        en: "Before completing Stage 4's practice drill, audit these eight recurring exam traps—every single one shows up regularly in board, SSC/RRB, and IELTS editing tasks.",
        bn: "অনুশীলনী শুরুর আগে নিচের ৮টি ক্লাসিক পরীক্ষার ফাঁদ এক নজরে দেখে নিন:",
      },
      table: {
        caption: {
          en: "8 High-Risk Conjunction Traps Audit",
          bn: "Conjunction-এর ৮টি প্রধান ভুল ও সঠিক রূপ",
        },
        headers: [
          { en: "Trap", bn: "ফাঁদ" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          ["1. Double Conjunction (Although + but)", "*Although he tried hard, but he lost.", "Although he tried hard, he lost. (OR: Although he tried hard, yet... — avoid 'but'!)"],
          ["2. Double Conjunction (Because + so)", "*Because it was late, so we left.", "Because it was late, we left. (OR: It was late, so we left.)"],
          ["3. Negative inside 'Unless / Until'", "*Unless you do not work hard, you will fail.", "Unless you work hard, you will fail."],
          ["4. 'The reason is because' (Redundant!)", "*The reason he left is because he was ill.", "The reason he left is THAT he was ill. (OR: He left because he was ill.)"],
          ["5. Wrong Correlative Half", "*Scarcely had we started than it rained.", "Scarcely had we started WHEN it rained. ('No sooner...THAN'; 'Hardly/Scarcely...WHEN')"],
          ["6. Comma Splice with 'However / Therefore'", "*She studied hard, therefore she topped.", "She studied hard; therefore, she topped. (OR: She studied hard, so she topped.)"],
          ["7. 'Like' Used as a Formal Conjunction", "*Do like I told you. (Informal US only)", "Do AS I told you. (Formal exams: 'like' + Noun, 'as' + Clause!)"],
          ["8. 'Doubt' + 'If / Whether' vs. 'That'", "*I doubt that he will come. (Affirmative) / *I don't doubt whether he is honest.", "Affirmative: 'I doubt WHETHER/IF he will come.'  |  Negative/Question: 'I don't doubt THAT he is honest.'"],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l32-q1",
      prompt: {
        en: "Spot the ONLY sentence completely free of the Double-Conjunction trap:",
        bn: "দ্বৈত-Conjunction (Double Conjunction) ফাঁদ থেকে মুক্ত একমাত্র সঠিক বাক্য কোনটি?",
      },
      options: [
        "Although the monsoon arrived early, but the farmers were prepared.",
        "Because the bridge was under repair, so we took the bypass.",
        "Although the monsoon arrived early, the farmers were prepared.",
        "Since she missed the morning express, therefore she caught the noon bus.",
      ],
      correctIndex: 2,
      explanation: {
        en: "Two clauses need ONLY ONE conjunction: 'Although ... , [main clause]' (never '*Although ... but' or '*Because ... so' or '*Since ... therefore').",
        bn: "দুটি ক্লজের জন্য কেবল একটিই Conjunction বসে—'Although' থাকলে 'but' এবং 'Because/Since' থাকলে 'so/therefore' বসবে না।",
      },
    },
    {
      id: "l32-q2",
      prompt: {
        en: "Apply the 'Nor' Inversion Rule accurately: 'Riya did not complain about the delay, ___.'",
        bn: "'Nor'-এর Inversion নিয়ম অনুযায়ী শূন্যস্থান পূরণ করুন: 'Riya did not complain about the delay, ___.'",
      },
      options: [
        "nor she asked for extra time",
        "nor did she ask for extra time",
        "nor did she asked for extra time",
        "or she did not ask for extra time",
      ],
      correctIndex: 1,
      explanation: {
        en: "When coordinating conjunction 'nor' opens a second independent clause, invert Auxiliary + Subject + V1 ('nor did she ask').",
        bn: "'Nor' দিয়ে দ্বিতীয় পূর্ণ ক্লজ শুরু হলে Auxiliary আগে বসে এবং Verb V1 হয় ('nor did she ask')।",
      },
    },
    {
      id: "l32-q3",
      prompt: {
        en: "Choose the sentence that obeys BOTH the Correlative Pairing Law AND Strict Parallelism:",
        bn: "Correlative জোড়া এবং Parallelism—উভয় নিয়মই সম্পূর্ণভাবে মেনে চলেছে কোন বাক্যটি?",
      },
      options: [
        "He is both a sharp developer as well as a patient mentor.",
        "She not only designed the clean violet UI but also optimized the MongoDB queries.",
        "She not only is a great writer but also speaks four languages.",
        "We can either travel by the morning train or taking the afternoon bus.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'not only [designed...] but also [optimized...]' matches Past Simple Verb Phrase with Past Simple Verb Phrase cleanly. The others break 'both...and' or mismatch grammatical forms.",
        bn: "'not only designed... but also optimized...'—দুপাশেই সমান্তরাল Verb Phrase থাকায় এটি সম্পূর্ণ সঠিক।",
      },
    },
    {
      id: "l32-q4",
      prompt: {
        en: "Contrast 'unless' vs. 'until' and avoid Double Negatives: 'You cannot unlock Stage 5 ___ you finish this drill, so keep practicing ___ every concept feels clear.'",
        bn: "'unless' এবং 'until'-এর সঠিক জোড়া বেছে নিন: 'You cannot unlock Stage 5 ___ you finish this drill, so keep practicing ___ every concept feels clear.'",
      },
      options: [
        "until / unless",
        "unless / until",
        "unless not / until",
        "until / unless not",
      ],
      correctIndex: 1,
      explanation: {
        en: "Condition ('if you do not finish') → 'unless' (never add 'not'); time endpoint ('up to the moment when') → 'until'.",
        bn: "শর্ত ('যদি না') = 'unless' (ভেতরে 'not' বসে না), আর সময়সীমা ('যতক্ষণ না') = 'until'।",
      },
    },
    {
      id: "l32-q5",
      prompt: {
        en: "Distinguish 'in case' vs. 'if' and 'even though' vs. 'even if': 'Carry a power bank ___ the electricity fails during the trip; ___ it fails right now, my laptop still has 90% battery.'",
        bn: "'in case' এবং 'even if'-এর সূক্ষ্ম অর্থ বুঝে সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "in case / even if",
        "if / even though",
        "unless / even though",
        "in case / despite",
      ],
      correctIndex: 0,
      explanation: {
        en: "Taking a precaution beforehand → 'in case'. A hypothetical condition ('whether or not it fails right now') → 'even if'.",
        bn: "আগাম সতর্কতা = 'in case', এবং কল্পিত শর্ত ('যদিও বা বিদ্যুৎ চলে যায়') = 'even if'।",
      },
    },
    {
      id: "l32-q6",
      prompt: {
        en: "Master Conjunction vs. Preposition vs. Conjunctive Adverb punctuation: Which option punctuates ALL THREE sentences with zero errors?",
        bn: "Conjunction, Preposition এবং Conjunctive Adverb-এর বিরামচিহ্নে নিচের কোন বিকল্পটি সম্পূর্ণ নির্ভুল?",
      },
      options: [
        "Although it was humid, we walked. · Despite the humidity, we walked. · It was humid; however, we walked.",
        "Although it was humid, we walked. · Despite of the humidity, we walked. · It was humid, however, we walked.",
        "Although the humidity, we walked. · Despite it was humid, we walked. · It was humid; however we walked.",
        "Because it was humid, so we stayed in. · Due to it was humid, we stayed in. · It was humid, therefore we stayed in.",
      ],
      correctIndex: 0,
      explanation: {
        en: "'Although' + Clause, 'Despite' + Noun (no 'of'), and '; however,' with a semicolon before the conjunctive adverb are all 100% spotless.",
        bn: "'Although' + ক্লজ, 'Despite' + Noun ('of' ছাড়া) এবং '; however,' (আগে সেমিকোলন)—তিনটিই নিখুঁত।",
      },
    },
    {
      id: "l32-q7",
      prompt: {
        en: "Fix the classic 'The reason is...' and 'between...and' traps: 'The reason the clinic stays open ___ 8 a.m. ___ 8 p.m. is ___ evening commuters need care too.'",
        bn: "সঠিক শব্দক্রম বেছে নিন: 'The reason the clinic stays open ___ 8 a.m. ___ 8 p.m. is ___ evening commuters need care too.'",
      },
      options: [
        "between / to / because",
        "between / and / that",
        "from / and / because",
        "between / and / because",
      ],
      correctIndex: 1,
      explanation: {
        en: "Always pair 'between ... AND' (never 'to'), and complete 'The reason ... is THAT' (never '*is because', which is redundant).",
        bn: "'between'-এর সাথে 'and' এবং 'The reason ... is'-এর পরে সবসময় 'that' বসে ('*is because' পুনরাবৃত্তি দোষ)।",
      },
    },
    {
      id: "l32-q8",
      prompt: {
        en: "Complete BOTH 'doubt' sentences according to standard formal grammar: 'I doubt ___ the parcel will arrive before dusk, yet I have no doubt ___ it was dispatched safely.'",
        bn: "মান্য গ্রামার অনুযায়ী 'doubt'-এর সাথে সঠিক জোড়া বেছে নিন: 'I doubt ___ the parcel will arrive before dusk, yet I have no doubt ___ it was dispatched safely.'",
      },
      options: [
        "that / whether",
        "whether / that",
        "whether / whether",
        "if / whether",
      ],
      correctIndex: 1,
      explanation: {
        en: "Affirmative 'doubt' (= feel uncertain) pairs with 'whether / if'; negative/interrogative 'no doubt / don't doubt' (= feel certain) pairs with 'that'.",
        bn: "হ্যাঁ-বাচক 'I doubt'-এর সাথে 'whether / if' এবং না-বাচক 'no doubt'-এর সাথে 'that' বসে।",
      },
    },
    {
      id: "l32-q9",
      prompt: {
        en: "Choose the sentence that correctly follows the Formal 'As' vs. 'Like' rule AND the FANBOYS Comma Rule:",
        bn: "আনুষ্ঠানিক 'As' বনাম 'Like' এবং FANBOYS কমার নিয়ম অনুযায়ী কোন বাক্যটি সবচেয়ে নিখুঁত?",
      },
      options: [
        "She sketched the diagram just like her mentor demonstrated, and submitted it early.",
        "She sketched the diagram just as her mentor demonstrated, and her mentor praised it immediately.",
        "She sketched the diagram just as her mentor demonstrated and her mentor praised it immediately.",
        "For the rain stopped, we stepped out onto the terrace.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'As' introduces a full clause ('as her mentor demonstrated'), and joining two independent clauses with 'and' takes a comma right before 'and'. Also note: FANBOYS 'for' can NEVER start a sentence!",
        bn: "পূর্ণ ক্লজের আগে 'as' ('as her mentor demonstrated') এবং দুটি স্বাধীন ক্লজের মাঝে ', and'—উভয়ই সম্পূর্ণ সঠিক।",
      },
    },
    {
      id: "l32-q10",
      prompt: {
        en: "Which option correctly distinguishes a PRIMARY Interjection from a SECONDARY Interjection?",
        bn: "Primary Interjection এবং Secondary Interjection-এর সঠিক পার্থক্য কোন বিকল্পটিতে আছে?",
      },
      options: [
        "Primary: 'Brilliant!' · Secondary: 'Ouch!'",
        "Primary: 'Alas!' · Secondary: 'Nonsense!'",
        "Primary: 'Silence!' · Secondary: 'Hurrah!'",
        "Primary: 'Look!' · Secondary: 'Phew!'",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Alas!' exists solely as an emotional interjection (Primary), while 'Nonsense!' is an ordinary noun borrowed to express emotion (Secondary).",
        bn: "'Alas!' কেবল আবেগ প্রকাশেই বসে (Primary), আর 'Nonsense!' একটি সাধারণ Noun যা আবেগ প্রকাশে ব্যবহৃত হয়েছে (Secondary)।",
      },
    },
    {
      id: "l32-q11",
      prompt: {
        en: "Choose the pair that punctuates BOTH a strong sudden interjection AND a mild conversational interjection accurately:",
        bn: "তীব্র আবেগ এবং মৃদু আবেগ—উভয় Interjection-এর সঠিক বিরামচিহ্ন কোন জোড়াটিতে আছে?",
      },
      options: [
        "Bravo! you solved the toughest riddle.  /  Well! let's double-check the math.",
        "Bravo! You solved the toughest riddle.  /  Well, let's double-check the math.",
        "Bravo, You solved the toughest riddle!  /  Well, Let's double-check the math.",
        "Bravo! You solved the toughest riddle.  /  Well; let's double-check the math.",
      ],
      correctIndex: 1,
      explanation: {
        en: "After an exclamation mark (!), capitalize the next sentence ('Bravo! You solved...'); after a mild interjection with a comma (,), keep the next word lowercase ('Well, let's...').",
        bn: "বিস্ময়চিহ্ন (!)-এর পরের বাক্য Capital Letter ('Bravo! You...') এবং কমার (,) পরের অংশ ছোট হাতের অক্ষরে ('Well, let's...') শুরু হয়।",
      },
    },
    {
      id: "l32-q12",
      prompt: {
        en: "Apply Fronted Inversion with 'Not only...but also' and fix '*Scarcely...than': Choose the ONLY completely spotless sentence:",
        bn: "নিচের কোন বাক্যটিতে Correlative Conjunction ও Inversion-এর কোনো ভুল নেই?",
      },
      options: [
        "Not only she mastered all tenses, but also she built a bilingual platform.",
        "Scarcely had the lecture ended than the students crowded around the podium.",
        "Not only did she master all tenses, but she also built a bilingual platform.",
        "Both Kabir and Aarav did not miss a single workshop this month.",
      ],
      correctIndex: 2,
      explanation: {
        en: "Fronting 'Not only' triggers Auxiliary + Subject inversion ('Not only did she master...'), paired cleanly with 'but she also built...'. Remember: 'Scarcely...when' (not 'than') and 'Neither Kabir nor Aarav missed' (not '*Both...did not').",
        bn: "শুরুতে 'Not only' বসলে Auxiliary আগে আসে ('Not only did she master...'), আর পরে 'but she also built...' সম্পূর্ণ নিখুঁত।",
      },
    },
  ],
};
