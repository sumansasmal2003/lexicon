import { LessonContent } from "../types";

export const lesson24: LessonContent = {
  number: "24",
  slug: "subject-verb-agreement",
  stage: "stage-3",
  cefr: "A2–C1",
  readTime: "26 min read",
  title: {
    en: "Subject–Verb Agreement (All 24 Rules)",
    bn: "কর্তা ও ক্রিয়ার সামঞ্জস্য (Subject–Verb Agreement — ২৪টি সম্পূর্ণ নিয়ম)",
  },
  subtitle: {
    en: "Master every rule of grammatical concord—from prepositional traps and compound subjects to as well as vs. neither...nor, SANAM fractions, a/the number of, collective nouns, one of the...who vs. the only one...who, and inverted clauses.",
    bn: "ইংরেজি গ্রামারের সবচেয়ে গুরুত্বপূর্ণ অধ্যায় Subject–Verb Agreement-এর ২৪টি নিয়মই সম্পূর্ণ শিখুন—Prepositional ফাঁদ, and-যুক্ত কর্তা, as well as বনাম neither...nor, ভগ্নাংশ, a/the number of, Collective Noun, Relative Clause ও উল্টো বাক্যক্রমসহ।",
  },
  sections: [
    {
      id: "golden-law-and-proximity-trap",
      heading: {
        en: "1. The Golden Law & Rules 1–2: Prepositional Phrases & Parentheticals",
        bn: "১. মূল সূত্র ও নিয়ম ১–২: Prepositional Phrase ও মধ্যবর্তী অংশের ফাঁদ",
      },
      body: {
        en: "Every finite verb MUST match its true Subject in Number (Singular or Plural) and Person. Remember the famous 'Opposite -s Rule': NOUNS add '-s' to become PLURAL (book → books), whereas VERBS add '-s' to become SINGULAR in the Present Simple (play → plays)! The #1 trap in all exams is the Error of Proximity—getting tricked by a plural noun sitting inside an 'of / in / with' phrase right before the verb.",
        bn: "বাক্যের মূল Finite Verb সবসময় তার প্রকৃত Subject-এর বচন (একবচন/বহুবচন) ও পুরুষ অনুযায়ী বসে। মজার বিপরীত নিয়মটি মনে রাখুন: Noun-এর শেষে '-s' বসলে তা বহুবচন হয় (pen → pens), কিন্তু Present Simple-এ Verb-এর শেষে '-s' বসলে তা একবচন হয় (write → writes)! পরীক্ষায় সবচেয়ে বড় ফাঁদ হলো 'of / in / on'-এর পরের Noun দেখে Verb বসিয়ে দেওয়া—সবসময় Preposition-এর আগের আসল Head Noun খুঁজে বের করুন।",
      },
      formula: "Singular Subject → Singular Verb (V5 -s/-es, is, was, has, does)   ||   Plural Subject → Plural Verb (V1, are, were, have, do)",
      table: {
        caption: {
          en: "Rules 1–2: Stripping Away Intervening Modifiers to Find the True Subject",
          bn: "নিয়ম ১–২: মাঝখানের বাড়তি অংশ বাদ দিয়ে আসল Subject চেনার উপায়",
        },
        headers: [
          { en: "Rule", bn: "নিয়ম" },
          { en: "How It Works", bn: "কীভাবে কাজ করে" },
          { en: "Worked Examples (True Subject in Brackets)", bn: "উদাহরণ (আসল Subject ব্র্যাকেটে)" },
        ],
        rows: [
          [
            { en: "Rule 1: Ignore Prepositional Phrases", bn: "নিয়ম ১: Prepositional Phrase বাদ দিন" },
            {
              en: "Nouns inside 'of / in / on / at / with / from / among' phrases are objects of prepositions—NEVER the subject!",
              bn: "'of / in / with / on'-এর পরের Noun কখনো Verb নিয়ন্ত্রণ করে না।",
            },
            "[The quality] of these Malda mangoes IS unmatched. · [The cost] of all these spare parts HAS risen. · [One] of my cousins LIVES in Debra.",
          ],
          [
            { en: "Rule 2: Ignore Appositives & Parentheticals", bn: "নিয়ম ২: কমা বা ব্র্যাকেটের ভেতরের অংশ বাদ দিন" },
            {
              en: "Extra explanatory nouns set off by commas or dashes do not alter the number of the main subject.",
              bn: "কমা বা ড্যাশের মাঝে বসা বাড়তি ব্যাখ্যা Subject-এর বচন বদলায় না।",
            },
            "[Rabindranath Tagore], the author of dozens of novels and plays, REMAINS timeless. · [The new servers]—including the backup node—ARE online.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "The list of shortlisted candidates are ready, and the price of fresh vegetables have doubled.",
          correct: "The list of shortlisted candidates is ready, and the price of fresh vegetables has doubled.",
          explanation: {
            en: "Strip out 'of shortlisted candidates' and 'of fresh vegetables': '[The list] is ready' and '[The price] has doubled'.",
            bn: "'of'-যুক্ত অংশ বাদ দিয়ে পড়ুন: 'The list is ready' এবং 'The price has doubled'—উভয় প্রকৃত Subject-ই একবচন।",
          },
        },
      ],
    },
    {
      id: "compound-subjects-with-and",
      heading: {
        en: "2. Compound Subjects Joined by 'And' (Rules 3–6)",
        bn: "২. 'And' দিয়ে যুক্ত যৌগিক কর্তার ৪টি নিয়ম (নিয়ম ৩–৬)",
      },
      body: {
        en: "Most learners assume 'A and B' is ALWAYS plural—and immediately lose marks on the three classic exceptions where 'and' actually takes a SINGULAR verb!",
        bn: "অনেকেই ভাবেন 'and' থাকলেই Verb বহুবচন হয়, কিন্তু নির্দিষ্ট ৩টি ক্ষেত্রে 'and' থাকা সত্ত্বেও Verb একবচন বসে। নিচের ৪টি নিয়ম পাশাপাশি দেখে নিন:",
      },
      table: {
        caption: {
          en: "Rules 3–6: Every 'And' Pattern (Plural vs. Singular)",
          bn: "'And' যুক্ত Subject-এর সকল নিয়ম (বহুবচন বনাম একবচন)",
        },
        headers: [
          { en: "Rule", bn: "নিয়ম" },
          { en: "Verb Form", bn: "Verb-এর রূপ" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "Rule 3: Two Distinct Entities", bn: "নিয়ম ৩: দুটি আলাদা ব্যক্তি বা বস্তু" },
            "PLURAL",
            "Riya and Kabir ARE leading the workshop. · Gold and silver ARE precious metals.",
          ],
          [
            { en: "Rule 4: One Single Idea / Dish / Unit", bn: "নিয়ম ৪: একটি একক ভাব, খাবার বা যুগল" },
            "SINGULAR",
            "Bread and butter IS my quick breakfast. · Rice and fish curry IS a Bengali staple. · Slow and steady WINS the race. · Horse and carriage IS waiting outside. · The rise and fall of the tide IS caused by the moon.",
          ],
          [
            { en: "Rule 5: Determiner Repetition Rule (1 Person vs. 2 People)", bn: "নিয়ম ৫: আর্টিকেল/Possessive একবার বনাম দুবার" },
            "1 Determiner → SINGULAR  |  2 Determiners → PLURAL",
            "The poet and novelist HAS arrived. (1 person)  VS.  The poet and the novelist HAVE arrived. (2 people) · My uncle and guardian IS strict. (1 person)  VS.  My uncle and my guardian ARE strict. (2 people)",
          ],
          [
            { en: "Rule 6: 'Each' or 'Every' Before 'And'", bn: "নিয়ম ৬: 'And'-এর আগে 'Each' বা 'Every'" },
            "ALWAYS SINGULAR!",
            "Each boy and each girl WAS given a certificate. · Every man, woman, and child KNOWS the song. · No nook and no corner WAS left unsearched.",
          ],
        ],
      },
      note: {
        en: "Classic Nuance — 'Time and tide': Traditionally treated as TWO separate forces in formal British/exam grammar ('Time and tide wait for none'), though 'waits' also appears in older quotes. Likewise, when two items are clearly viewed separately ('Bread and butter ARE sold in separate aisles at this store'), switch back to PLURAL!",
        bn: "সূক্ষ্ম ব্যতিক্রম: 'Bread and butter' যখন একটি খাবার বোঝায় তখন একবচন ('is'), কিন্তু দোকানে আলাদা দুটি পণ্য হিসেবে বিক্রি বোঝালে বহুবচন ('Bread and butter are sold here')। আর প্রবাদে 'Time and tide wait for none' (বহুবচন) পরীক্ষায় প্রচলিত।",
      },
    },
    {
      id: "additive-vs-correlative-subjects",
      heading: {
        en: "3. First-Subject Rule vs. Nearest-Subject Rule (Rules 7–8)",
        bn: "৩. প্রথম Subject-এর নিয়ম বনাম কাছের Subject-এর নিয়ম (নিয়ম ৭–৮)",
      },
      body: {
        en: "These two rules are the heart of competitive-exam concord questions. Keep them razor-sharp and NEVER mix them up: additive phrases ('as well as', 'along with') follow the FIRST subject, whereas choice/correlative pairs ('either...or', 'neither...nor') follow the NEARER (second) subject!",
        bn: "প্রতিযোগিতামূলক ও বোর্ড পরীক্ষায় সবচেয়ে বেশি প্রশ্ন আসে এই দুটি নিয়ম থেকে। পার্থক্যটি একদম স্পষ্ট রাখুন: 'as well as / along with' থাকলে Verb মেনে চলে প্রথম Subject-কে, আর 'either...or / neither...nor / not only...but also' থাকলে Verb মেনে চলে সবচেয়ে কাছের (দ্বিতীয়) Subject-কে!",
      },
      formula: "Rule 7 (First Subject): S1 + as well as / along with / together with / besides + S2 → Match S1   ||   Rule 8 (Nearest Subject): Either S1 or S2 / Neither S1 nor S2 → Match S2",
      table: {
        caption: {
          en: "Rules 7–8: First-Subject Connectors vs. Nearest-Subject Correlatives",
          bn: "নিয়ম ৭–৮: প্রথম Subject বনাম কাছের Subject-এর সম্পূর্ণ তালিকা",
        },
        headers: [
          { en: "Rule & Connectors", bn: "নিয়ম ও সংযোজকসমূহ" },
          { en: "Which Subject Controls the Verb?", bn: "কোন Subject Verb নিয়ন্ত্রণ করে?" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            {
              en: "Rule 7: as well as · with · along with · together with · accompanied by · in addition to · besides · including · excluding · like · unlike · except · rather than · no less than · and not",
              bn: "নিয়ম ৭: as well as, along with, together with, besides, including, unlike, rather than, and not",
            },
            { en: "ALWAYS the FIRST Subject (S1)", bn: "সর্বদা প্রথম Subject (S1)" },
            "[The captain], as well as the players, WAS praised. · [The players], along with the captain, WERE praised. · [Silver], as well as cotton, HAS fallen in price. · [He], and not his brothers, IS to blame.",
          ],
          [
            {
              en: "Rule 8: or · nor · either ... or · neither ... nor · not only ... but also",
              bn: "নিয়ম ৮: or, nor, either...or, neither...nor, not only...but also",
            },
            { en: "ALWAYS the NEARER Subject (S2 — or closer subject in questions!)", bn: "সর্বদা Verb-এর সবচেয়ে কাছের Subject (S2)" },
            "Neither the mentor nor [the students] WERE late. · Neither the students nor [the mentor] WAS late. · Either you or [I] AM responsible. · Not only the layout but also [the fonts] LOOK crisp.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "The manager, together with three engineers, have arrived, and neither the laptop nor the chargers works.",
          correct: "The manager, together with three engineers, has arrived, and neither the laptop nor the chargers work.",
          explanation: {
            en: "1) 'together with' matches the FIRST subject ('The manager' → 'has'). 2) 'neither...nor' matches the NEARER subject ('the chargers' → 'work').",
            bn: "১) 'together with' থাকায় প্রথম Subject ('The manager') অনুযায়ী 'has' বসবে। ২) 'neither...nor' থাকায় কাছের Subject ('the chargers') অনুযায়ী 'work' বসবে।",
          },
        },
      ],
      note: {
        en: "Polished Style Tip for Rule 8: Whenever one subject is singular and one is plural in an 'either...or / neither...nor' sentence, place the PLURAL subject second right before the verb ('Neither the mentor nor the students were late')—it sounds much more natural than 'Neither the students nor the mentor was late'.",
        bn: "সুন্দর লেখার কৌশল: 'either...or / neither...nor'-এ একটি একবচন ও একটি বহুবচন Subject থাকলে বহুবচনটিকে দ্বিতীয় স্থানে রাখা বেশি স্বাভাবিক ও শ্রুতিমধুর শোনায়।",
      },
    },
    {
      id: "indefinites-sanam-many-a",
      heading: {
        en: "4. Indefinite Pronouns, SANAM Fractions & 'Many a / More than one' (Rules 9–12)",
        bn: "৪. Indefinite Pronoun, ভগ্নাংশ (SANAM) ও 'Many a / More than one' (নিয়ম ৯–১২)",
      },
      body: {
        en: "Indefinite pronouns and quantity expressions split cleanly into four predictable groups. Pay extra attention to the SANAM rule (where you MUST look inside the 'of'-phrase!) and the counter-intuitive singular grammar of 'Many a' and 'More than one'.",
        bn: "অনির্দিষ্ট সর্বনাম ও পরিমাণবাচক শব্দগুলো ৪টি স্পষ্ট নিয়মে চলে। বিশেষ করে SANAM ভগ্নাংশের ক্ষেত্রে 'of'-এর পরের Noun দেখতে হয়, আর 'Many a' এবং 'More than one' অর্থগতভাবে বহুবচন হলেও ব্যাকরণগতভাবে একবচন Verb নেয়!",
      },
      table: {
        caption: {
          en: "Rules 9–12: Complete Indefinite & Quantifier Concord Matrix",
          bn: "নিয়ম ৯–১২: Indefinite Pronoun ও পরিমাণবাচক শব্দের সামঞ্জস্য ছক",
        },
        headers: [
          { en: "Rule & Words", bn: "নিয়ম ও শব্দসমূহ" },
          { en: "Verb Agreement", bn: "Verb-এর নিয়ম" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            {
              en: "Rule 9: Always-Singular Indefinites (each, either, neither, one, another, everyone, everybody, everything, someone, somebody, something, anyone, anybody, anything, no one, nobody, nothing, much, little)",
              bn: "নিয়ম ৯: সর্বদা একবচন Indefinite Pronoun",
            },
            "ALWAYS SINGULAR",
            "Everybody KNOWS this rule. · Each of the ten chapters HAS a drill. · Neither of the two answers IS correct. · Nothing WAS damaged.",
          ],
          [
            {
              en: "Rule 10: Always-Plural Indefinites (both, few, many, several, others)",
              bn: "নিয়ম ১০: সর্বদা বহুবচন Indefinite Pronoun",
            },
            "ALWAYS PLURAL",
            "Both of the trains STOP at Kharagpur. · Several HAVE already signed up. · Few KNOW the full story.",
          ],
          [
            {
              en: "Rule 11: SANAM + Fractions / Percentages (Some, Any, None, All, Most, half of, two-thirds of, 60% of, a lot of, plenty of, the rest of)",
              bn: "নিয়ম ১১: SANAM, ভগ্নাংশ ও শতকরা অংশ",
            },
            {
              en: "Look AFTER 'of'! Uncountable/Singular → SINGULAR; Plural Countable → PLURAL",
              bn: "'of'-এর পরের Noun দেখুন! Uncountable/একবচন → একবচন; বহুবচন → বহুবচন",
            },
            "Two-thirds of the city WAS flooded (sing.)  VS.  Two-thirds of the books WERE rescued (plur.). · 40% of the milk HAS spilled  VS.  40% of the students HAVE voted. · All of the water IS clean  VS.  All of the bottles ARE clean.",
          ],
          [
            {
              en: "Rule 12: 'Many a / Many an' & 'More than one'",
              bn: "নিয়ম ১২: 'Many a' এবং 'More than one'",
            },
            {
              en: "'Many a + Sing. N' → SINGULAR · 'More than one + Sing. N' → SINGULAR · BUT 'More + Plur. N + than one' → PLURAL!",
              bn: "'Many a' ও 'More than one' → একবচন; কিন্তু 'More + বহুবচন Noun + than one' → বহুবচন!",
            },
            "Many a student HAS failed this trick. · More than one file WAS corrupted. · Contrast: More files than one WERE corrupted. · More than two files WERE corrupted.",
          ],
        ],
      },
      note: {
        en: "Nuance on 'None of + Plural Noun': In strict traditional exams, 'None (= not one) of the boys WAS present' is favored as singular; in modern standard British and American English, BOTH singular and plural are accepted ('None of the trains have/has arrived'), with plural sounding more natural before plural nouns. Before uncountable nouns, 'none of' is ALWAYS singular ('None of the sugar was wasted').",
        bn: "'None of'-এর সূক্ষ্ম নিয়ম: Uncountable Noun-এর আগে 'None of' সবসময় একবচন ('None of the water was lost')। আর বহুবচন Noun-এর আগে প্রথাগত পরীক্ষায় একবচন ('None of the boys was present') এবং আধুনিক ইংরেজিতে একবচন ও বহুবচন দুটোই গ্রহণযোগ্য।",
      },
    },
    {
      id: "number-collectives-quantities-s-nouns",
      heading: {
        en: "5. 'A/The Number of', Collectives, Quantities & Tricky '-s' Nouns (Rules 13–17)",
        bn: "৫. A/The Number of, Collective Noun, পরিমাপ ও '-s' যুক্ত বিভ্রান্তিকর Noun (নিয়ম ১৩–১৭)",
      },
      body: {
        en: "Five classic noun categories break the naive 'ends in -s = plural' assumption. Master these five rules together so titles, subjects, measurements, pair tools, and collective groups never trip you up again.",
        bn: "কেবল শেষে '-s' আছে কি না দেখে Verb ঠিক করলে নিচের ৫টি ক্ষেত্রে নিশ্চিত ভুল হবে। এক নজরে নিয়ম ১৩ থেকে ১৭ আয়ত্ত করুন:",
      },
      table: {
        caption: {
          en: "Rules 13–17: High-Yield Noun & Quantity Agreement Rules",
          bn: "নিয়ম ১৩–১৭: Noun ও পরিমাপ-ভিত্তিক সামঞ্জস্যের ৫টি বড় নিয়ম",
        },
        headers: [
          { en: "Rule", bn: "নিয়ম" },
          { en: "Agreement Logic", bn: "সামঞ্জস্যের সূত্র" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "Rule 13: 'A number of' vs. 'The number of'", bn: "নিয়ম ১৩: 'A number of' বনাম 'The number of'" },
            "A number of (= many) + Plur. N → PLURAL   |   The number of (= exact figure) + Plur. N → SINGULAR",
            "A number of students ARE absent today. · The number of applicants HAS doubled this year. (Same pattern: 'A variety of dishes ARE served' vs. 'The variety of dishes IS impressive'.)",
          ],
          [
            { en: "Rule 14: Collective Nouns (jury, team, committee, family, audience, crew, staff)", bn: "নিয়ম ১৪: Collective Noun (একক দল বনাম বিভক্ত সদস্য)" },
            "Acting as ONE united body → SINGULAR (+ its)   |   Divided / acting as individuals → PLURAL (+ their)",
            "The jury HAS announced its unanimous verdict. · The jury WERE divided in their opinions. · The team IS playing well today / The team ARE putting on their jerseys.",
          ],
          [
            { en: "Rule 15: Sums of Money, Time, Distance & Weight", bn: "নিয়ম ১৫: নির্দিষ্ট অর্থ, সময়, দূরত্ব ও ওজন" },
            "Treated as ONE single block/sum → SINGULAR   |   Individual items/elapsed units → PLURAL",
            "Ten kilometers IS a long walk in summer. · Five thousand rupees IS a fair price. · Three hours IS enough to revise. (Contrast: 'Ten years HAVE passed since we graduated.')",
          ],
          [
            { en: "Rule 16: '-s' Titles, Countries, Subjects, Games & Diseases", bn: "নিয়ম ১৬: '-s' যুক্ত বই/দেশ/বিষয়/খেলা/রোগের নাম" },
            "SINGULAR — EXCEPT when 'mathematics / politics / statistics / economics' has a possessive ('my / his / the') meaning calculations, views, or figures → PLURAL!",
            "The Arabian Nights IS still popular. · The United States HAS 50 states. · Mathematics IS fascinating. · Measles IS preventable. · The news IS good. (Exception: 'His statistics [= figures] ARE inaccurate.' / 'The economics of this project ARE shaky.')",
          ],
          [
            { en: "Rule 17: Pair Nouns & Always-Plural Nouns", bn: "নিয়ম ১৭: জোড়া বস্তু ও সর্বদা-বহুবচন Noun" },
            "scissors, trousers, spectacles, jeans, pliers, belongings, savings, police, cattle, people → PLURAL   |   With 'a pair of' → SINGULAR!",
            "My spectacles ARE on the desk. · A pair of spectacles IS on the desk. · The police ARE investigating. · The cattle ARE grazing.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "The number of errors are decreasing, and twenty kilometers are too far to walk.",
          correct: "The number of errors is decreasing, and twenty kilometers is too far to walk.",
          explanation: {
            en: "'The number of' takes a SINGULAR verb ('is'), and a single lump distance ('twenty kilometers') takes a SINGULAR verb ('is').",
            bn: "'The number of' এবং একক দূরত্ব ('twenty kilometers')—উভয় ক্ষেত্রেই একবচন Verb ('is') বসবে।",
          },
        },
      ],
    },
    {
      id: "relative-clauses-and-the-adjective",
      heading: {
        en: "6. Relative Clauses ('One of the...who' vs. 'The ONLY one...who') & 'The + Adjective' (Rules 18–20)",
        bn: "৬. Relative Clause ('One of the...who' বনাম 'The ONLY one...who') এবং 'The + Adjective' (নিয়ম ১৮–২০)",
      },
      body: {
        en: "Relative pronouns ('who', 'which', 'that') carry no number of their own—they act like a transparent mirror reflecting the exact Antecedent directly before them! That single logic unlocks the single most famous trap in advanced grammar exams: Rule 19.",
        bn: "Relative Pronoun ('who', 'which', 'that')-এর নিজস্ব কোনো বচন নেই—এর ঠিক আগে যে Antecedent (পূর্বপদ) বসে, তার বচন ও পুরুষ অনুযায়ীই পরের Verb বসে। এই মূলনীতির ওপরই দাঁড়িয়ে আছে পরীক্ষার সবচেয়ে জনপ্রিয় ফাঁদ (নিয়ম ১৯)।",
      },
      formula: "One of the + PLURAL N + who/that + PLURAL VERB   ||   The ONLY one of the + PLURAL N + who/that + SINGULAR VERB",
      table: {
        caption: {
          en: "Rules 18–20: Relative Antecedents & Nominal Adjectives",
          bn: "নিয়ম ১৮–২০: Relative Clause ও 'The + Adjective'-এর সামঞ্জস্য",
        },
        headers: [
          { en: "Rule", bn: "নিয়ম" },
          { en: "Exact Mechanism", bn: "সঠিক যুক্তি" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "Rule 18: Match the Exact Antecedent (Number AND Person!)", bn: "নিয়ম ১৮: ঠিক আগের Antecedent-এর বচন ও পুরুষ মিলান" },
            { en: "Even 1st/2nd person pronouns pass their person right through 'who'!", bn: "'I' বা 'You' থাকলে Verb-টিও 1st/2nd Person অনুযায়ী হয়!" },
            "It is [I] who AM to blame. (NOT *who is!) · It is [you] who ARE responsible. · She likes [books] that EXPLORE history.",
          ],
          [
            { en: "Rule 19: 'One of the...who' vs. 'The ONLY one of the...who'", bn: "নিয়ম ১৯: 'One of the...who' বনাম 'The ONLY one...who'" },
            {
              en: "Without 'only': antecedent = the PLURAL group ('students') → PLURAL verb. With 'the only': antecedent = 'the only one' → SINGULAR verb!",
              bn: "'only' না থাকলে antecedent হলো বহুবচন দলটি → বহুবচন Verb। আর 'the only' থাকলে antecedent হলো 'একমাত্র একজন' → একবচন Verb!",
            },
            "Riya is one of [the developers] who ALWAYS WRITE clean code. (Many developers write clean code; Riya is one of them.)  VS.  Riya is [the ONLY one] of the developers who WRITES Rust. (Nobody else writes Rust!)",
          ],
          [
            { en: "Rule 20: 'The' + Adjective (People vs. Abstract)", bn: "নিয়ম ২০: 'The' + Adjective (মানবগোষ্ঠী বনাম বিমূর্ত ধারণা)" },
            "Class of people ('the rich', 'the elderly', 'the injured', 'the French') → PLURAL  |  Abstract ('the unknown', 'the impossible') → SINGULAR",
            "The elderly DESERVE accessible public transport. · The wounded WERE treated immediately. · The impossible often TAKES patience.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "It is I who is organizing the camp, and Aarav is one of the players who never misses practice.",
          correct: "It is I who am organizing the camp, and Aarav is one of the players who never miss practice.",
          explanation: {
            en: "1) Antecedent 'I' → 'am'. 2) Antecedent of 'who' is plural 'the players' (no 'only') → plural verb 'miss'.",
            bn: "১) 'I'-এর সাথে 'who am' বসবে। ২) এখানে 'only' না থাকায় 'who'-এর Antecedent হলো বহুবচন 'the players', তাই বহুবচন Verb 'miss' বসবে।",
          },
        },
      ],
    },
    {
      id: "inversion-clauses-and-complements",
      heading: {
        en: "7. Inverted Order, Dummy 'It', Gerund/Clause Subjects & The Complement Trap (Rules 21–24)",
        bn: "৭. উল্টো বাক্যক্রম, Dummy 'It', Clause Subject ও Complement-এর ফাঁদ (নিয়ম ২১–২৪)",
      },
      body: {
        en: "In the final four rules, the subject either hides AFTER the verb, takes the form of an entire phrase/clause, or stands opposite a different-number complement after 'be'. Stay anchored to the true grammatical subject every time.",
        bn: "শেষ ৪টি নিয়মে Subject কখনো Verb-এর পরে লুকিয়ে থাকে, কখনো পুরো একটি Phrase বা Clause হয়, আবার কখনো Verb-এর পরে ভিন্ন বচনের Complement বসে বিভ্রান্তি তৈরি করে।",
      },
      table: {
        caption: {
          en: "Rules 21–24: Inversion, Non-Finite Subjects, 'What'-Clauses & Complement Trap",
          bn: "নিয়ম ২১–২৪: Inversion, Clause Subject ও Complement সতর্কতা",
        },
        headers: [
          { en: "Rule", bn: "নিয়ম" },
          { en: "Agreement Logic", bn: "সামঞ্জস্যের নিয়ম" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "Rule 21: Inverted Subjects (There / Here / Fronted Place / Negative Inversion)", bn: "নিয়ম ২১: Verb-এর পরে লুকানো Subject (Inversion)" },
            { en: "Look AFTER the verb to locate the true subject!", bn: "Verb-এর পরে থাকা আসল Subject দেখে বচন ঠিক করুন" },
            "There ARE two solutions to this bug. · Here COME the finalists! · Inside the drawer LIE three vintage stamps. · Never HAVE I seen such clarity.",
          ],
          [
            { en: "Rule 22: Dummy 'It' Is ALWAYS Singular", bn: "নিয়ম ২২: Dummy 'It' সর্বদা একবচন" },
            { en: "Even when followed by a plural noun or pronoun in a cleft sentence, 'It' ALWAYS takes a singular verb!", bn: "পরে বহুবচন Noun থাকলেও Dummy 'It'-এর পরে কখনো 'are/were' বসে না!" },
            "It IS these small habits that build fluency. (NEVER *It are these small habits!) · It WAS the volunteers who saved the books.",
          ],
          [
            { en: "Rule 23: Gerunds, Infinitives & 'That'-Clauses as Subject", bn: "নিয়ম ২৩: Gerund, Infinitive বা Clause যখন Subject" },
            "1 Gerund / Infinitive / Clause → SINGULAR  |  2 distinct Gerunds joined by 'and' → PLURAL",
            "Writing clean tests SAVES hours later. · To forgive IS divine. · That they finished early SURPRISES everyone. · Contrast: Swimming and cycling BUILD stamina.",
          ],
          [
            { en: "Rule 24: Subject–Complement Trap & 'What'-Clauses", bn: "নিয়ম ২৪: Complement-এর ফাঁদ ও 'What'-Clause" },
            {
              en: "Always match the SUBJECT before 'be'—NEVER the complement after 'be'! Exception: 'What'-clauses (= the thing/things that) match singular or plural depending on the complement.",
              bn: "Verb সবসময় সামনের Subject-কে মেনে চলে, পরের Complement-কে নয়! তবে 'What'-Clause-এ পরের বহুবচন Noun অনুযায়ী বহুবচন Verb বসানো যায়।",
            },
            "[Our biggest worry] IS the sudden network outages. (NOT *are!) · [The sudden network outages] ARE our biggest worry. · What we need IS patience (sing.) / What we need ARE two extra chairs (plur.).",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Behind the old library stands three banyan trees, and our main concern are the rising fuel costs.",
          correct: "Behind the old library stand three banyan trees, and our main concern is the rising fuel costs.",
          explanation: {
            en: "1) Un-invert the sentence: 'Three banyan trees stand behind the old library' → plural verb 'stand'. 2) Subject is singular 'our main concern' → 'is' (ignore plural complement 'the rising fuel costs').",
            bn: "১) আসল Subject হলো বহুবচন 'three banyan trees', তাই 'stand' বসবে। ২) আসল Subject হলো একবচন 'our main concern', তাই 'is' বসবে (পরের 'costs' দেখে 'are' বসানো ভুল)।",
          },
        },
      ],
      note: {
        en: "Also note Arithmetic Operations: In everyday English, both singular and plural appear for addition/multiplication ('Two and two is/are four'; 'Five times five is twenty-five'), while singular ('is') is universally safe and preferred in formal exams ('Four plus four equals eight').",
        bn: "গাণিতিক হিসাব: ফর্মাল ও পরীক্ষামূলক ইংরেজিতে যোগ-গুণ-ভাগের ক্ষেত্রে একবচন Verb ('Two and two makes four', 'Ten divided by two is five') সবচেয়ে নিরাপদ ও সর্বজনস্বীকৃত।",
      },
    },
  ],
  drill: [
    {
      id: "l24-q1",
      prompt: {
        en: "Beat the Prepositional Phrase trap: 'The quality of these Bishnupur silk saris ___ remarkable, and the box of antique coins ___ on the top shelf.'",
        bn: "Prepositional Phrase-এর ফাঁদ এড়িয়ে সঠিক জোড়া বেছে নিন: 'The quality of these Bishnupur silk saris ___ remarkable, and the box of antique coins ___ on the top shelf.'",
      },
      options: [
        "are / sit",
        "is / sits",
        "are / sits",
        "is / sit",
      ],
      correctIndex: 1,
      explanation: {
        en: "The true head subjects are singular 'The quality' and singular 'the box'—ignore the plural nouns inside 'of...'.",
        bn: "আসল Subject হলো একবচন 'The quality' এবং 'the box', তাই উভয় স্থানেই একবচন Verb ('is', 'sits') বসবে।",
      },
    },
    {
      id: "l24-q2",
      prompt: {
        en: "Apply the Determiner Repetition Rule: 'The editor and publisher ___ signed the foreword (one person), while the editor and the publisher ___ scheduled a joint press call (two people).'",
        bn: "আর্টিকেল পুনরাবৃত্তির নিয়ম মেনে সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "has / have",
        "have / has",
        "have / have",
        "has / has",
      ],
      correctIndex: 0,
      explanation: {
        en: "One 'the' ('The editor and publisher') = 1 individual → 'has'; repeated 'the' ('the editor and the publisher') = 2 individuals → 'have'.",
        bn: "একবার 'The' থাকলে একজন ব্যক্তি ('has'), আর দুবার 'the' থাকলে দুজন আলাদা ব্যক্তি ('have')।",
      },
    },
    {
      id: "l24-q3",
      prompt: {
        en: "Contrast Rule 7 (First Subject) and Rule 8 (Nearest Subject): 'The captain, as well as the bowlers, ___ confident, whereas neither the coach nor the bowlers ___ nervous.'",
        bn: "'as well as' এবং 'neither...nor'-এর সঠিক জোড়া বেছে নিন: 'The captain, as well as the bowlers, ___ confident, whereas neither the coach nor the bowlers ___ nervous.'",
      },
      options: [
        "are / is",
        "is / is",
        "is / are",
        "are / are",
      ],
      correctIndex: 2,
      explanation: {
        en: "'as well as' follows the FIRST subject ('The captain' → 'is'); 'neither...nor' follows the NEARER subject ('the bowlers' → 'are').",
        bn: "'as well as' প্রথম Subject ('The captain' → 'is') এবং 'neither...nor' কাছের Subject ('the bowlers' → 'are') মেনে চলে।",
      },
    },
    {
      id: "l24-q4",
      prompt: {
        en: "Contrast 'A number of' vs. 'The number of': 'A number of developers ___ joined the sprint, and the number of unresolved issues ___ dropped to zero.'",
        bn: "'A number of' বনাম 'The number of'-এর সঠিক জোড়া বেছে নিন: 'A number of developers ___ joined the sprint, and the number of unresolved issues ___ dropped to zero.'",
      },
      options: [
        "has / have",
        "have / has",
        "has / has",
        "have / have",
      ],
      correctIndex: 1,
      explanation: {
        en: "'A number of' (= many) takes a PLURAL verb ('have'); 'The number of' (= the total count) takes a SINGULAR verb ('has').",
        bn: "'A number of' = অনেক (বহুবচন 'have'), আর 'The number of' = নির্দিষ্ট সংখ্যা (একবচন 'has')।",
      },
    },
    {
      id: "l24-q5",
      prompt: {
        en: "Apply Rule 12 ('Many a' & 'More than one'): 'Many a traveler ___ admired the Darjeeling sunrise, and more than one bridge ___ repaired after the flood.'",
        bn: "'Many a' ও 'More than one'-এর নিয়ম মেনে শূন্যস্থান পূরণ করুন: 'Many a traveler ___ admired the Darjeeling sunrise, and more than one bridge ___ repaired after the flood.'",
      },
      options: [
        "has / was",
        "have / were",
        "has / were",
        "have / was",
      ],
      correctIndex: 0,
      explanation: {
        en: "Both 'Many a + Singular Noun' and 'More than one + Singular Noun' strictly require SINGULAR verbs ('has', 'was').",
        bn: "'Many a + একবচন Noun' এবং 'More than one + একবচন Noun'—উভয়ই সর্বদা একবচন Verb ('has', 'was') গ্রহণ করে।",
      },
    },
    {
      id: "l24-q6",
      prompt: {
        en: "Apply Rule 11 (SANAM & Fractions): 'Two-thirds of the syllabus ___ complete, and two-thirds of the practice problems ___ been solved.'",
        bn: "ভগ্নাংশের নিয়ম মেনে সঠিক জোড়া বেছে নিন: 'Two-thirds of the syllabus ___ complete, and two-thirds of the practice problems ___ been solved.'",
      },
      options: [
        "are / has",
        "is / has",
        "is / have",
        "are / have",
      ],
      correctIndex: 2,
      explanation: {
        en: "Check the noun after 'of': singular 'the syllabus' → 'is'; plural 'the practice problems' → 'have'.",
        bn: "'of'-এর পরের Noun একবচন ('the syllabus') হলে 'is', আর বহুবচন ('the practice problems') হলে 'have' বসবে।",
      },
    },
    {
      id: "l24-q7",
      prompt: {
        en: "Master Rule 19 ('One of the...who' vs. 'The ONLY one...who'): 'Ananya is one of the engineers who ___ automated tests, and Kabir is the only one of the interns who ___ Rust.'",
        bn: "Rule 19-এর সূক্ষ্ম পার্থক্য বুঝে সঠিক জোড়া বেছে নিন: 'Ananya is one of the engineers who ___ automated tests, and Kabir is the only one of the interns who ___ Rust.'",
      },
      options: [
        "writes / know",
        "write / knows",
        "writes / knows",
        "write / know",
      ],
      correctIndex: 1,
      explanation: {
        en: "Without 'only', antecedent is plural 'engineers' → 'write'. With 'the only', antecedent is singular 'the only one' → 'knows'.",
        bn: "'Only' ছাড়া Antecedent হলো বহুবচন 'engineers' ('write'); আর 'the only one' থাকায় Antecedent একবচন ('knows')।",
      },
    },
    {
      id: "l24-q8",
      prompt: {
        en: "Distinguish united vs. divided Collective Nouns: 'The jury ___ unanimous in ___ verdict, while the committee ___ divided in ___ opinions.'",
        bn: "একতাবদ্ধ বনাম বিভক্ত Collective Noun-এর সঠিক জোড়া বেছে নিন: 'The jury ___ unanimous in ___ verdict, while the committee ___ divided in ___ opinions.'",
      },
      options: [
        "is / its / are / their",
        "are / their / is / its",
        "is / their / are / its",
        "is / its / is / its",
      ],
      correctIndex: 0,
      explanation: {
        en: "Unanimous unit → singular verb + 'its' ('is / its'); divided individuals → plural verb + 'their' ('are / their').",
        bn: "একত্রে সিদ্ধান্ত নিলে একবচন ('is / its') এবং সদস্যরা বিভক্ত হলে বহুবচন ('are / their') বসে।",
      },
    },
    {
      id: "l24-q9",
      prompt: {
        en: "Apply Rules 15 & 17 (Lump Sum & 'A pair of'): 'Five thousand rupees ___ a fair fee for the design, and a pair of scissors ___ lying on the craft table.'",
        bn: "নির্দিষ্ট অঙ্ক ও 'a pair of'-এর নিয়ম মেনে শূন্যস্থান পূরণ করুন: 'Five thousand rupees ___ a fair fee for the design, and a pair of scissors ___ lying on the craft table.'",
      },
      options: [
        "are / are",
        "is / are",
        "are / is",
        "is / is",
      ],
      correctIndex: 3,
      explanation: {
        en: "A single sum of money ('Five thousand rupees') and 'a pair of' ('a pair of scissors') both take SINGULAR verbs ('is / is').",
        bn: "একক অর্থের অঙ্ক ('Five thousand rupees') এবং 'a pair of' যুক্ত জোড়া বস্তু—উভয়ই একবচন Verb ('is') নেয়।",
      },
    },
    {
      id: "l24-q10",
      prompt: {
        en: "Watch '-s' Nouns (Rule 16): 'The Arabian Nights ___ an enchanting classic, his statistics [= figures] ___ misleading, and the latest news ___ encouraging.'",
        bn: "'-s' যুক্ত Noun-এর সূক্ষ্ম নিয়ম মেনে সঠিক ক্রম বেছে নিন: 'The Arabian Nights ___ an enchanting classic, his statistics [= figures] ___ misleading, and the latest news ___ encouraging.'",
      },
      options: [
        "are / is / are",
        "is / are / is",
        "is / is / is",
        "are / are / is",
      ],
      correctIndex: 1,
      explanation: {
        en: "Book title ('The Arabian Nights') and 'news' are SINGULAR ('is'), whereas 'his statistics' (= numerical data/figures) is PLURAL ('are').",
        bn: "বইয়ের নাম ('The Arabian Nights') ও 'news' একবচন ('is'), কিন্তু পরিসংখ্যানগত তথ্য অর্থে 'his statistics' বহুবচন ('are')।",
      },
    },
    {
      id: "l24-q11",
      prompt: {
        en: "Beat Inversion & the Complement Trap (Rules 21 & 24): 'Along the quiet riverbank ___ three ancient temples, and our primary focus ___ the slow database queries.'",
        bn: "Inversion ও Complement ফাঁদ এড়িয়ে সঠিক জোড়া বেছে নিন: 'Along the quiet riverbank ___ three ancient temples, and our primary focus ___ the slow database queries.'",
      },
      options: [
        "stands / are",
        "stands / is",
        "stand / is",
        "stand / are",
      ],
      correctIndex: 2,
      explanation: {
        en: "1) True subject after the verb is plural 'three ancient temples' → 'stand'. 2) True subject before 'be' is singular 'our primary focus' → 'is' (do not match plural complement 'queries').",
        bn: "১) Verb-এর পরের আসল Subject 'three ancient temples' বহুবচন তাই 'stand'। ২) আসল Subject 'our primary focus' একবচন তাই 'is'।",
      },
    },
    {
      id: "l24-q12",
      prompt: {
        en: "Combine Rules 6, 22 & 23: 'Each mentor and each learner ___ given a handbook, reading and writing ___ precision, and it ___ the volunteers who cleaned the hall.'",
        bn: "নিয়ম ৬, ২২ ও ২৩ মিলিয়ে সঠিক উত্তর বেছে নিন: 'Each mentor and each learner ___ given a handbook, reading and writing ___ precision, and it ___ the volunteers who cleaned the hall.'",
      },
      options: [
        "were / builds / were",
        "was / build / was",
        "was / builds / were",
        "were / build / was",
      ],
      correctIndex: 1,
      explanation: {
        en: "1) 'Each ... and each ...' → singular ('was'). 2) Two distinct gerunds joined by 'and' ('reading and writing') → plural ('build'). 3) Dummy 'It' is ALWAYS singular ('was').",
        bn: "১) 'Each...and each...' সর্বদা একবচন ('was'); ২) দুটি আলাদা Gerund ('reading and writing') বহুবচন ('build'); ৩) Dummy 'It' সর্বদা একবচন ('was')।",
      },
    },
  ],
};
