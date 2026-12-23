import { LessonContent } from "../types";

export const lesson04: LessonContent = {
  number: "04",
  slug: "nouns-and-types",
  stage: "stage-1",
  cefr: "A1",
  readTime: "15 min read",
  title: {
    en: "Nouns & Their Types",
    bn: "বিশেষ্য (Noun) ও তার প্রকারভেদ",
  },
  subtitle: {
    en: "Master everything about Nouns—all 5 types, Concrete vs. Abstract, Proper/Material/Abstract nouns turning into Common Nouns, Noun of Multitude, Compound Nouns, and Abstract Noun formation.",
    bn: "বিশেষ্যের খুঁটিনাটি সম্পূর্ণ শিখুন—৫টি মূল প্রকারভেদ, Concrete বনাম Abstract, Proper/Material/Abstract থেকে Common Noun-এ রূপান্তর, Noun of Multitude, Compound Noun এবং Abstract Noun গঠনের নিয়ম।",
  },
  sections: [
    {
      id: "what-nouns-do",
      heading: {
        en: "1. What Is a Noun & Its 6 Grammatical Jobs",
        bn: "১. Noun কী এবং বাক্যে এর ৬টি ভূমিকা",
      },
      body: {
        en: "A Noun is a naming word for any person, animal, place, physical object, substance, group, quality, state, or action. Inside a sentence, a noun can perform six distinct grammatical roles—knowing these makes every later chapter (Voice, Clauses, Cases) effortless.",
        bn: "ব্যক্তি, প্রাণী, স্থান, বস্তু, উপাদান, সমষ্টি, গুণ, অবস্থা বা কাজের নামকে Noun বলে। বাক্যের ভেতরে একটি Noun মোট ৬টি ভিন্ন ভূমিকায় বসতে পারে—এগুলো জানলে পরে Voice, Case ও Clause বোঝা অনেক সহজ হয়।",
      },
      table: {
        caption: { en: "The 6 Roles a Noun Plays in a Sentence", bn: "বাক্যে Noun-এর ৬টি ভূমিকা" },
        headers: [
          { en: "Role", bn: "ভূমিকা" },
          { en: "Example (Noun in quotes)", bn: "উদাহরণ" },
        ],
        rows: [
          [{ en: "1. Subject of a Verb", bn: "ক্রিয়ার কর্তা (Subject)" }, "'Ananya' writes clean code."],
          [{ en: "2. Direct Object of a Verb", bn: "মুখ্য কর্ম (Direct Object)" }, "She read a 'novel'."],
          [{ en: "3. Indirect Object (Recipient)", bn: "গৌণ কর্ম (Indirect Object)" }, "He handed 'Rohan' the keys."],
          [{ en: "4. Object of a Preposition", bn: "Preposition-এর কর্ম" }, "The keys are on the 'table'."],
          [{ en: "5. Subject Complement", bn: "Subject-এর পরিপূরক" }, "Priya became an 'architect'."],
          [{ en: "6. Noun in Apposition", bn: "পরিচয়সূচক সমান্তরাল Noun" }, "Tagore, the great 'poet', won the Nobel Prize."],
        ],
      },
    },
    {
      id: "five-traditional-types",
      heading: {
        en: "2. The 5 Traditional Types of Nouns",
        bn: "২. বিশেষ্যের ৫টি প্রথাগত প্রকারভেদ",
      },
      body: {
        en: "Every noun fits into one of five core classes: Proper, Common, Collective, Material, and Abstract. Notice also the broader split: the first four are Concrete Nouns (perceived through the five physical senses), while the fifth is Abstract (perceived only through thought or feeling).",
        bn: "অর্থ ও প্রকৃতি অনুযায়ী Noun ৫ প্রকার: Proper, Common, Collective, Material এবং Abstract। বৃহত্তর দৃষ্টিতে প্রথম চারটি হলো Concrete Noun (যা ইন্দ্রিয় দিয়ে দেখা, শোনা বা ছোঁয়া যায়) এবং পঞ্চমটি Abstract Noun (যা কেবল অনুভব বা চিন্তা করা যায়)।",
      },
      table: {
        caption: { en: "Complete 5-Type Noun Classification", bn: "৫ প্রকার Noun-এর তুলনামূলক ছক" },
        headers: [
          { en: "Type", bn: "ধরন" },
          { en: "Definition", bn: "সংজ্ঞা" },
          { en: "Key Rule", bn: "মূল নিয়ম" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "Proper Noun", bn: "নামবাচক বিশেষ্য" },
            { en: "Specific unique name of a person, place, brand, day, or month", bn: "নির্দিষ্ট ব্যক্তি, স্থান, দিন বা মাসের নিজস্ব নাম" },
            { en: "Always Capitalized; normally no a/an/plural", bn: "সবসময় Capital Letter দিয়ে শুরু হয়" },
            "Kolkata, India, Rabindranath, Monday, October, Mars",
          ],
          [
            { en: "Common Noun", bn: "জাতিবাচক বিশেষ্য" },
            { en: "General name shared by every member of a class", bn: "একই শ্রেণির সকলের সাধারণ নাম" },
            { en: "Countable; singular form needs a determiner (a/the/my)", bn: "গণনা করা যায়; একবচনে আগে a/the/my বসে" },
            "city, country, poet, river, student, laptop, chair",
          ],
          [
            { en: "Collective Noun", bn: "সমষ্টিবাচক বিশেষ্য" },
            { en: "Name of a group treated as one single unit", bn: "একজাতীয় ব্যক্তি বা বস্তুর সমষ্টি" },
            { en: "Usually singular when acting as one unit", bn: "একত্রে কাজ করলে একবচন ক্রিয়া নেয়" },
            "team, jury, army, committee, flock, crowd, class",
          ],
          [
            { en: "Material Noun", bn: "বস্তুবাচক বিশেষ্য" },
            { en: "Raw substance or matter from which things are made", bn: "যে উপাদান দিয়ে জিনিস তৈরি হয় (ওজন/পরিমাপযোগ্য)" },
            { en: "Uncountable; no a/an or plural in general sense", bn: "অগণনযোগ্য; সাধারণ অর্থে a/an বা বহুবচন হয় না" },
            "gold, iron, wood, water, cotton, milk, glass, paper",
          ],
          [
            { en: "Abstract Noun", bn: "ভাববাচক / গুণবাচক বিশেষ্য" },
            { en: "Quality, state, emotion, action, or field of study", bn: "গুণ, অবস্থা, অনুভূতি, কাজ বা বিদ্যাশাস্ত্রের নাম" },
            { en: "Intangible; usually uncountable & takes no 'the' in general", bn: "ছোঁয়া যায় না; সাধারণ অর্থে আগে 'the' বসে না" },
            "honesty, bravery, childhood, freedom, music, physics",
          ],
        ],
      },
      note: {
        en: "Names of arts, sciences, and academic subjects (grammar, music, mathematics, chemistry, painting) are classified as Abstract Nouns.",
        bn: "বিজ্ঞান, শিল্পকলা ও বিষয়ের নাম (যেমন: grammar, music, physics, chemistry) Abstract Noun-এর অন্তর্ভুক্ত।",
      },
    },
    {
      id: "noun-transformations",
      heading: {
        en: "3. Proper, Material & Abstract Nouns Used as Common Nouns",
        bn: "৩. Proper, Material ও Abstract Noun যখন Common Noun হয়ে যায়",
      },
      body: {
        en: "This is one of the most important rules in English grammar: whenever a Proper, Material, or Abstract noun is preceded by an article (a/an/the) to denote a specific instance, comparison, or countable object—or made plural—it transforms into a Common Noun!",
        bn: "ইংরেজি গ্রামারের একটি অত্যন্ত গুরুত্বপূর্ণ নিয়ম: যখন কোনো Proper, Material বা Abstract Noun-এর আগে Article (a/an/the) বসে কোনো নির্দিষ্ট উদাহরণ বা তুলনা বোঝায়, অথবা সেটিকে বহুবচন করা হয়, তখন সেটি Common Noun হয়ে যায়।",
      },
      table: {
        caption: { en: "How Other Nouns Turn Into Common Nouns", bn: "অন্যান্য Noun থেকে Common Noun-এ রূপান্তর" },
        headers: [
          { en: "Shift", bn: "রূপান্তর" },
          { en: "Original Role", bn: "মূল রূপ" },
          { en: "Used as Common Noun", bn: "Common Noun হিসেবে ব্যবহার" },
        ],
        rows: [
          [
            { en: "Proper → Common", bn: "Proper → Common" },
            "Kalidasa was a great Sanskrit poet.",
            "Kalidasa is called the Shakespeare of India. / There are two Sumans in our class.",
          ],
          [
            { en: "Material → Common", bn: "Material → Common" },
            "Gold is precious. / Glass breaks easily.",
            "The gold of this ring is pure. / Please pass me a glass of water. / He walked in the woods (= forest).",
          ],
          [
            { en: "Abstract → Common", bn: "Abstract → Common" },
            "Honesty is the best policy. / Beauty fades.",
            "The honesty of this boy moved us. / She is a beauty. / Justice (= a judge) Verma spoke.",
          ],
          [
            { en: "Common → Abstract", bn: "Common → Abstract" },
            "A mother loves her child.",
            "The mother (= motherly affection) rose in her.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "The honesty is the best policy, and the gold is a yellow metal.",
          correct: "Honesty is the best policy, and gold is a yellow metal.",
          explanation: {
            en: "Abstract and Material nouns take NO article ('the') when speaking in general. Add 'the' only when specifying ('the honesty of that child', 'the gold in this coin').",
            bn: "সাধারণ অর্থে Abstract ও Material Noun-এর আগে 'the' বসে না। কেবল নির্দিষ্ট করে বোঝালে ('the honesty of this boy') 'the' বসে।",
          },
        },
      ],
    },
    {
      id: "collective-and-multitude",
      heading: {
        en: "4. Collective Nouns vs. Noun of Multitude (+ Group List)",
        bn: "৪. Collective Noun বনাম Noun of Multitude ও বিশেষ সমষ্টির নাম",
      },
      body: {
        en: "When a group acts together with one mind, it is a Collective Noun and takes a singular verb & pronoun ('it/its'). When the individual members are divided or acting separately, it becomes a Noun of Multitude and takes a plural verb & pronoun ('they/their').",
        bn: "দলের সবাই মিলে একমতে একটি একক হিসেবে কাজ করলে তা Collective Noun (একবচন Verb ও 'its' বসে)। কিন্তু দলের সদস্যরা বিভক্ত হয়ে আলাদা মত বা কাজ করলে তাকে Noun of Multitude বলে (বহুবচন Verb ও 'their' বসে)।",
      },
      examples: [
        { en: "Collective Noun (one unit → singular): The jury has delivered its unanimous verdict.", bn: "জুরি একমতে রায় দিয়েছে (একবচন: has, its)।" },
        { en: "Noun of Multitude (divided → plural): The jury were divided in their opinions.", bn: "জুরির সদস্যদের মধ্যে মতভেদ ছিল (বহুবচন: were, their)।" },
        { en: "High-frequency groups: a pride of lions · a herd of cattle · a flock of birds/sheep · a swarm of bees · a shoal/school of fish · a pack of wolves/cards", bn: "প্রাণীর সমষ্টি: সিংহের দল (pride), গবাদিপশুর পাল (herd), পাখি/ভেড়ার ঝাঁক (flock), মৌমাছির ঝাঁক (swarm), মাছের ঝাঁক (shoal), নেকড়ের দল (pack)।" },
        { en: "People & things: a bench of judges · a choir of singers · a fleet of ships · a bouquet of flowers · a bunch of keys/grapes · a galaxy of stars", bn: "মানুষ ও বস্তু: বিচারক মণ্ডলী (bench), গায়কদল (choir), জাহাজের বহর (fleet), ফুলের তোড়া (bouquet), চাবির গোছা (bunch), নক্ষত্রপুঞ্জ (galaxy)।" },
      ],
    },
    {
      id: "compound-and-verbal-nouns",
      heading: {
        en: "5. Compound Nouns & Verbal Nouns (Gerunds)",
        bn: "৫. Compound Noun (যৌগিক বিশেষ্য) ও Verbal Noun (Gerund)",
      },
      body: {
        en: "Two or more words joined to name one single thing form a Compound Noun (written closed, hyphenated, or open). Meanwhile, adding '-ing' to a verb lets it act as a Noun naming an activity—called a Gerund or Verbal Noun.",
        bn: "দুই বা ততোধিক শব্দ যুক্ত হয়ে একটি একক নাম তৈরি করলে তাকে Compound Noun বলে। আবার কোনো Verb-এর সাথে '-ing' যোগ করে যখন সেটি কাজের নাম (Noun) হিসেবে ব্যবহৃত হয়, তখন তাকে Gerund বা Verbal Noun বলে।",
      },
      examples: [
        { en: "Compound Nouns: toothpaste, classroom (closed) | mother-in-law, passer-by, check-in (hyphenated) | bus stop, swimming pool (open)", bn: "যৌগিক বিশেষ্য: একসাথে (classroom), হাইফেনযুক্ত (mother-in-law), বা আলাদা শব্দে (bus stop) লেখা হয়।" },
        { en: "Pluralizing hyphenated compounds: Add '-s' to the MAIN noun → mothers-in-law, passers-by, commanders-in-chief (NOT mother-in-laws).", bn: "হাইফেনযুক্ত Compound Noun-এর বহুবচনে মূল শব্দটির সাথে '-s' যোগ হয়: mothers-in-law, passers-by।" },
        { en: "Verbal Noun / Gerund: 'Swimming' strengthens the lungs. / She enjoys 'reading'.", bn: "Gerund: 'Swimming' (সাঁতার কাটা — Subject), 'reading' (পড়া — Object)।" },
      ],
    },
    {
      id: "forming-abstract-nouns",
      heading: {
        en: "6. How Abstract Nouns Are Formed (Word-Formation Reference)",
        bn: "৬. Abstract Noun গঠনের সম্পূর্ণ তালিকা",
      },
      body: {
        en: "Abstract Nouns are frequently derived from Adjectives, Verbs, and Common Nouns by adding specific suffixes. Mastering these patterns rapidly expands your vocabulary and writing precision.",
        bn: "Adjective, Verb এবং Common Noun-এর শেষে নির্দিষ্ট Suffix যোগ করে অসংখ্য Abstract Noun তৈরি করা যায়। নিচের ছকটি আয়ত্ত করলে ইংরেজি শব্দভাণ্ডার ও লেখার মান দ্রুত উন্নত হয়।",
      },
      table: {
        caption: { en: "Forming Abstract Nouns from Adjectives, Verbs & Common Nouns", bn: "Adjective, Verb ও Common Noun থেকে Abstract Noun গঠন" },
        headers: [
          { en: "Source Class", bn: "উৎস পদ" },
          { en: "Common Suffixes", bn: "প্রধান প্রত্যয়" },
          { en: "Examples (Source → Abstract Noun)", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "From Adjectives", bn: "Adjective থেকে" },
            "-ness, -ty, -ity, -ce, -th, -dom",
            "kind → kindness · honest → honesty · able → ability · patient → patience · true → truth · wise → wisdom · brave → bravery · strong → strength",
          ],
          [
            { en: "From Verbs", bn: "Verb থেকে" },
            "-tion, -sion, -ment, -ance, -al, -th, -edge",
            "educate → education · decide → decision · move → movement · appear → appearance · arrive → arrival · grow → growth · know → knowledge · laugh → laughter · obey → obedience",
          ],
          [
            { en: "From Common Nouns", bn: "Common Noun থেকে" },
            "-hood, -ship, -ry, -ism, -cy",
            "child → childhood · mother → motherhood · friend → friendship · leader → leadership · slave → slavery · hero → heroism · infant → infancy · patriot → patriotism",
          ],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l04-q1",
      prompt: {
        en: "In 'Kalidasa is called the Shakespeare of India', what type of noun is 'Shakespeare' here?",
        bn: "'Kalidasa is called the Shakespeare of India.' — এখানে 'Shakespeare' কোন ধরনের Noun হিসেবে ব্যবহৃত হয়েছে?",
      },
      options: ["Proper Noun", "Common Noun", "Abstract Noun", "Collective Noun"],
      correctIndex: 1,
      explanation: {
        en: "When a Proper Noun is preceded by 'the' to represent a class of qualities (a great dramatist/poet), it functions as a Common Noun.",
        bn: "কোনো Proper Noun-এর আগে 'the' বসে যখন সেই ব্যক্তির গুণসম্পন্ন শ্রেণিকে বোঝায়, তখন তা Common Noun হয়ে যায়।",
      },
    },
    {
      id: "l04-q2",
      prompt: {
        en: "Choose the correct sentence using a Noun of Multitude:",
        bn: "Noun of Multitude-এর সঠিক ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "The committee were divided in their opinions.",
        "The committee were divided in its opinions.",
        "The committee was divided in their opinions.",
        "The committee has divided in their opinions.",
      ],
      correctIndex: 0,
      explanation: {
        en: "Because the members are divided individually, the collective noun acts as a Noun of Multitude and takes both a plural verb ('were') and plural pronoun ('their').",
        bn: "সদস্যরা বিভক্ত থাকায় এটি Noun of Multitude—তাই বহুবচন Verb ('were') এবং বহুবচন Pronoun ('their') উভয়ই বসবে।",
      },
    },
    {
      id: "l04-q3",
      prompt: {
        en: "Which option is the correct Abstract Noun formed from the verb 'obey'?",
        bn: "'Obey' (মান্য করা) Verb-টি থেকে গঠিত সঠিক Abstract Noun কোনটি?",
      },
      options: ["obeyness", "obedience", "obedient", "obeyment"],
      correctIndex: 1,
      explanation: {
        en: "'Obedient' is an adjective; the Abstract Noun is 'obedience'.",
        bn: "'Obedient' হলো Adjective, আর সঠিক Abstract Noun হলো 'obedience' (আনুগত্য)।",
      },
    },
    {
      id: "l04-q4",
      prompt: {
        en: "In 'The cotton of Egypt is famous worldwide', 'cotton' functions as a:",
        bn: "'The cotton of Egypt is famous worldwide.' — এখানে 'cotton' কোন ধরনের Noun?",
      },
      options: ["Material Noun", "Common Noun", "Proper Noun", "Collective Noun"],
      correctIndex: 1,
      explanation: {
        en: "Because 'cotton' is specified with 'the ... of Egypt' (a particular variety/origin), the Material Noun functions as a Common Noun.",
        bn: "'The cotton of Egypt' দ্বারা নির্দিষ্ট অঞ্চলের বিশেষ তুলাকে চিহ্নিত করায় Material Noun-টি এখানে Common Noun হয়েছে।",
      },
    },
    {
      id: "l04-q5",
      prompt: {
        en: "What is the standard collective noun for a group of judges?",
        bn: "বিচারকদের সমষ্টিকে ইংরেজিতে কোন Collective Noun দ্বারা প্রকাশ করা হয়?",
      },
      options: ["a fleet of judges", "a bench of judges", "a pride of judges", "a flock of judges"],
      correctIndex: 1,
      explanation: {
        en: "Judges form a 'bench' ('a bench of judges'); ships form a 'fleet', lions a 'pride', and birds a 'flock'.",
        bn: "বিচারকদের সমষ্টিকে 'a bench of judges' বলা হয়।",
      },
    },
    {
      id: "l04-q6",
      prompt: {
        en: "In 'He gave Meera a notebook', what grammatical role does the noun 'Meera' play?",
        bn: "'He gave Meera a notebook.' — এখানে 'Meera' বাক্যে কোন ভূমিকা পালন করছে?",
      },
      options: ["Subject", "Direct Object", "Indirect Object", "Subject Complement"],
      correctIndex: 2,
      explanation: {
        en: "'A notebook' is the Direct Object (what was given), and 'Meera' is the Indirect Object (the recipient).",
        bn: "'A notebook' হলো Direct Object (কী দিল) এবং 'Meera' হলো Indirect Object (কাকে দিল)।",
      },
    },
    {
      id: "l04-q7",
      prompt: {
        en: "Which plural form of the compound noun 'passer-by' is correct?",
        bn: "'Passer-by' Compound Noun-টির সঠিক বহুবচন কোনটি?",
      },
      options: ["passer-bys", "passers-by", "passers-bys", "passer-byes"],
      correctIndex: 1,
      explanation: {
        en: "Attach '-s' to the principal head noun ('passer' → 'passers-by').",
        bn: "হাইফেনযুক্ত Compound Noun-এর মূল শব্দটির সাথে '-s' বসে, তাই সঠিক বহুবচন 'passers-by'।",
      },
    },
    {
      id: "l04-q8",
      prompt: {
        en: "Which sentence uses an Abstract Noun correctly?",
        bn: "নিচের কোন বাক্যে Abstract Noun-এর ব্যবহার সম্পূর্ণ সঠিক?",
      },
      options: [
        "The bravery is admired everywhere.",
        "She showed a great wisdoms.",
        "Wisdom is better than strength.",
        "The music is a universal language.",
      ],
      correctIndex: 2,
      explanation: {
        en: "Abstract nouns used in a general sense ('Wisdom', 'strength') do not take 'the' or plural '-s'.",
        bn: "সাধারণ অর্থে Abstract Noun ('Wisdom', 'strength')-এর আগে 'the' বা বহুবচন '-s' বসে না।",
      },
    },
  ],
};
