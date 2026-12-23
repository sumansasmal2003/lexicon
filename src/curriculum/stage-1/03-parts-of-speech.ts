import { LessonContent } from "../types";

export const lesson03: LessonContent = {
  number: "03",
  slug: "parts-of-speech",
  stage: "stage-1",
  cefr: "A1",
  readTime: "15 min read",
  title: {
    en: "Parts of Speech — The 8 Building Blocks",
    bn: "পদ প্রকরণ — ৮টি মৌলিক পদের পরিচিতি",
  },
  subtitle: {
    en: "Learn every word class in English—including Open vs. Closed classes, Determiners, tricky Preposition vs. Adverb/Conjunction tests, and words that shift across 4+ parts of speech.",
    bn: "ইংরেজির প্রতিটি পদ (Parts of Speech) গভীরভাবে জানুন—Content বনাম Function শব্দ, Determiner, Preposition-Adverb-Conjunction পার্থক্য এবং একই শব্দের বহুবিধ ভূমিকা।",
  },
  sections: [
    {
      id: "master-overview",
      heading: {
        en: "1. Master Map: The 8 Traditional Parts of Speech (+ Determiners)",
        bn: "১. সম্পূর্ণ তালিকা: ৮টি প্রথাগত পদ (+ আধুনিক Determiner)",
      },
      body: {
        en: "Every word in an English sentence belongs to a grammatical category based on the job it performs. Traditional grammar lists 8 Parts of Speech. Modern linguistics separates Determiners (a, an, the, this, my, some) from Adjectives as a 9th class because they introduce nouns rather than describe qualities.",
        bn: "বাক্যে কাজের ধরন অনুযায়ী ইংরেজি শব্দগুলোকে প্রথাগতভাবে ৮টি ভাগে (Parts of Speech) ভাগ করা হয়। আধুনিক গ্রামারে Determiner (a, an, the, this, my, some)-কে Adjective থেকে আলাদা করে ৯ম শ্রেণি হিসেবে ধরা হয়, কারণ এরা দোষ-গুণ নয় বরং Noun-কে নির্দিষ্ট বা পরিমাপ করে।",
      },
      table: {
        caption: { en: "All Parts of Speech at a Glance", bn: "এক নজরে সকল Parts of Speech" },
        headers: [
          { en: "Part of Speech", bn: "পদ" },
          { en: "Core Job", bn: "মূল কাজ" },
          { en: "Questions Answered", bn: "কোন প্রশ্নের উত্তর দেয়" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [{ en: "1. Noun", bn: "বিশেষ্য" }, { en: "Names a person, place, thing, or idea", bn: "কোনো কিছুর নাম বোঝায়" }, "Who? What?", "teacher, Kolkata, book, honesty"],
          [{ en: "2. Pronoun", bn: "সর্বনাম" }, { en: "Replaces a noun to avoid repetition", bn: "Noun-এর পরিবর্তে বসে" }, "Who? Whom? Whose?", "I, she, they, it, who, myself"],
          [{ en: "3. Adjective", bn: "বিশেষণ" }, { en: "Describes/modifies a noun or pronoun", bn: "Noun/Pronoun-এর দোষ-গুণ বোঝায়" }, "What kind? Which? How many?", "tall, honest, Indian, bright"],
          [{ en: "4. Verb", bn: "ক্রিয়া" }, { en: "Shows action, occurrence, or state of being", bn: "কাজ করা বা অবস্থা বোঝায়" }, "What happens? What is it?", "write, run, is, seem, have"],
          [{ en: "5. Adverb", bn: "ক্রিয়াবিশেষণ" }, { en: "Modifies a verb, adjective, adverb, or sentence", bn: "Verb/Adj/Adv-কে বিশেষিত করে" }, "How? When? Where? How often? How much?", "quickly, yesterday, here, very"],
          [{ en: "6. Preposition", bn: "পদান্বয়ী অব্যয়" }, { en: "Links a noun/pronoun to another word", bn: "Noun-এর সাথে সময়/স্থানের সম্পর্ক দেখায়" }, "Where? When? Direction?", "in, on, at, under, before, with"],
          [{ en: "7. Conjunction", bn: "সংযোজক অব্যয়" }, { en: "Joins words, phrases, or clauses", bn: "শব্দ বা বাক্যাংশ যুক্ত করে" }, "How are ideas linked?", "and, but, or, because, although"],
          [{ en: "8. Interjection", bn: "আবেগসূচক অব্যয়" }, { en: "Expresses sudden emotion or reaction", bn: "হঠাৎ আবেগ বা অনুভূতি প্রকাশ করে" }, "What emotion?", "Oh!, Alas!, Hurrah!, Bravo!, Ouch!"],
          [{ en: "(9. Determiner)", bn: "নির্দেশক" }, { en: "Introduces & specifies a noun", bn: "Noun-এর আগে বসে নির্দিষ্ট করে" }, "Which one? Whose? How much?", "a, an, the, this, my, every, two"],
        ],
      },
    },
    {
      id: "open-vs-closed-classes",
      heading: {
        en: "2. Open (Content) vs. Closed (Function) Word Classes",
        bn: "২. Open (অর্থবহ) বনাম Closed (ব্যাকরণগত) শব্দশ্রেণি",
      },
      body: {
        en: "Word classes split into two families. Open (Content) classes—Nouns, Verbs, Adjectives, Adverbs—carry dictionary meaning and constantly welcome new words (like 'podcast', 'to google', 'viral'). Closed (Function) classes—Pronouns, Determiners, Prepositions, Conjunctions, Interjections—are a fixed small set of grammatical connectors.",
        bn: "শব্দশ্রেণিকে দুই ভাগে দেখা যায়: Open বা Content Class (Noun, Verb, Adjective, Adverb)—এরা মূল অর্থ বহন করে এবং এদের তালিকায় প্রতিনিয়ত নতুন শব্দ যুক্ত হয় (যেমন: smartphone, vlog)। আর Closed বা Function Class (Pronoun, Preposition, Conjunction, Determiner)—এদের সংখ্যা সীমিত ও স্থির, এরা বাক্যের ব্যাকরণগত কাঠামো ধরে রাখে।",
      },
      formula: "Open Classes = Noun, Verb, Adjective, Adverb  |  Closed Classes = Pronoun, Determiner, Preposition, Conjunction, Interjection",
    },
    {
      id: "naming-and-modifying",
      heading: {
        en: "3. Naming & Describing: Noun, Pronoun, Determiner & Adjective",
        bn: "৩. নাম ও বর্ণনা: Noun, Pronoun, Determiner ও Adjective",
      },
      body: {
        en: "Inside a Noun Phrase, these classes work as a team. A Determiner opens the phrase, Adjectives describe the qualities, and the Noun is the head word. A Pronoun can step in to replace the entire Noun Phrase.",
        bn: "একটি Noun Phrase-এ এই পদগুলো একসাথে কাজ করে। শুরুতে Determiner, মাঝে Adjective এবং শেষে মূল Noun বসে। আর পুরো Noun Phrase-টির বদলে একটি মাত্র Pronoun বসানো যায়।",
      },
      examples: [
        { en: "[That] (Det) [ancient] (Adj) [wooden] (Adj) [temple] (Noun) → replaced by [It] (Pronoun).", bn: "সেই (Det) প্রাচীন (Adj) কাঠের (Adj) মন্দিরটি (Noun) → এর পরিবর্তে বসে 'It' (Pronoun)।" },
        { en: "Notice Adjective placement: before a noun ('a calm lake') OR after a linking verb ('the lake looks calm').", bn: "Adjective-এর দুটি অবস্থান: Noun-এর আগে ('a calm lake') অথবা Linking Verb-এর পরে ('the lake looks calm')।" },
      ],
    },
    {
      id: "action-and-adverbs",
      heading: {
        en: "4. Action & Precision: Verbs and the 4 Targets of Adverbs",
        bn: "৪. ক্রিয়া (Verb) এবং Adverb-এর ৪টি কাজ",
      },
      body: {
        en: "Verbs come in three main families: Action verbs (run, think, build), Linking verbs (be, seem, become, feel, taste), and Helping/Auxiliary verbs (is, have, do, can, must). Beginners often think adverbs only modify verbs, but an Adverb can modify FOUR things: a verb, an adjective, another adverb, or an entire sentence.",
        bn: "Verb মূলত তিন ধরনের: Action (কাজ করা), Linking (অবস্থা যুক্ত করা: is, seem, smell) এবং Auxiliary (সাহায্যকারী: have, do, will, can)। আর অনেকেই ভাবেন Adverb কেবল Verb-কে বিশেষিত করে, কিন্তু আসলে Adverb ৪টি জিনিসকে বিশেষিত করতে পারে: Verb, Adjective, অন্য Adverb এবং পুরো একটি বাক্য।",
      },
      examples: [
        { en: "Adverb modifying a Verb: She answered politely. (How did she answer?)", bn: "Verb-কে বিশেষিত করছে: সে ভদ্রভাবে উত্তর দিল।" },
        { en: "Adverb modifying an Adjective: The water is remarkably cold. (How cold?)", bn: "Adjective-কে বিশেষিত করছে: জলটা অসাধারণভাবে ঠান্ডা।" },
        { en: "Adverb modifying another Adverb: He finished very quickly. (How quickly?)", bn: "অন্য Adverb-কে বিশেষিত করছে: সে খুব দ্রুত শেষ করল।" },
        { en: "Adverb modifying a Whole Sentence: Fortunately, nobody was hurt.", bn: "পুরো বাক্যকে বিশেষিত করছে: সৌভাগ্যবশত, কেউ আহত হয়নি।" },
      ],
      comparisons: [
        {
          incorrect: "The soup smells wonderfully, and she cooked it quick.",
          correct: "The soup smells wonderful, and she cooked it quickly.",
          explanation: {
            en: "Linking verb 'smells' takes an adjective ('wonderful'), while action verb 'cooked' takes an adverb ('quickly').",
            bn: "'Smells' একটি Linking Verb তাই Adjective ('wonderful') বসবে; আর 'cooked' একটি Action Verb তাই Adverb ('quickly') বসবে।",
          },
        },
      ],
    },
    {
      id: "preposition-adverb-conjunction-tests",
      heading: {
        en: "5. Tricky Overlap: Preposition vs. Adverb vs. Conjunction",
        bn: "৫. সূক্ষ্ম পার্থক্য: Preposition বনাম Adverb বনাম Conjunction",
      },
      body: {
        en: "Words like 'in', 'up', 'before', 'after', 'since', and 'until' confuse learners because they change category depending on what follows them. Apply two crisp structural tests:",
        bn: "'in', 'out', 'before', 'after', 'since', 'until'—এই শব্দগুলো পরে কী বসছে তার ওপর ভিত্তি করে নিজের পদ বদলায়। নিচের দুটি সহজ পরীক্ষা মনে রাখুন:",
      },
      formula: "Word + Nothing (modifies verb) = ADVERB  |  Word + Noun/Pronoun = PREPOSITION  |  Word + Subject + Verb = CONJUNCTION",
      table: {
        caption: { en: "Same Word Tested as Adverb, Preposition & Conjunction", bn: "একই শব্দের Adverb, Preposition ও Conjunction রূপ" },
        headers: [
          { en: "Word", bn: "শব্দ" },
          { en: "As Adverb (no object)", bn: "Adverb (পরে Object নেই)" },
          { en: "As Preposition (+ Noun)", bn: "Preposition (+ Noun)" },
          { en: "As Conjunction (+ Clause)", bn: "Conjunction (+ Subject + Verb)" },
        ],
        rows: [
          ["before", "I have seen him before.", "Submit it before Friday.", "Call me before you leave."],
          ["after", "They arrived soon after.", "We met after dinner.", "We left after the rain stopped."],
          ["since", "She has lived here ever since.", "He has worked here since 2022.", "We stayed in since it was raining."],
          ["in / down", "Please come in. / Sit down.", "He is in the room. / Walk down the road.", "—"],
        ],
      },
    },
    {
      id: "functional-shift",
      heading: {
        en: "6. Same Word, Multiple Parts of Speech (Functional Shift)",
        bn: "৬. একই শব্দের বহুবিধ পদ (Functional Shift)",
      },
      body: {
        en: "In English, a single word's Part of Speech is NEVER fixed in stone—it is decided strictly by its function inside that exact sentence. Exams love testing multi-role words like 'round', 'fast', 'still', 'well', 'that', and 'but'.",
        bn: "ইংরেজিতে কোনো শব্দের Part of Speech স্থায়ী নয়—বাক্যে তার ভূমিকা দেখেই পদ নির্ণয় করতে হয়। স্কুল ও প্রতিযোগিতামূলক পরীক্ষায় 'fast', 'round', 'still', 'well', 'but', 'that' এই ধরনের শব্দ খুব আসে।",
      },
      table: {
        caption: { en: "High-Frequency Multi-Role Words", bn: "বহু-ভূমিকা পালনকারী গুরুত্বপূর্ণ শব্দ" },
        headers: [
          { en: "Word", bn: "শব্দ" },
          { en: "Roles & Sentence Examples", bn: "ভিন্ন ভিন্ন পদ ও উদাহরণ" },
        ],
        rows: [
          [
            "FAST",
            {
              en: "Noun: He broke his fast. | Verb: Some people fast on Mondays. | Adj: It is a fast train. | Adv: She runs fast.",
              bn: "Noun (উপবাস), Verb (উপবাস করা), Adj (দ্রুতগামী ট্রেন), Adv (দ্রুত দৌড়ানো)।",
            },
          ],
          [
            "ROUND",
            {
              en: "Noun: The final round began. | Verb: The ship rounded the cape. | Adj: A round table. | Adv: The wheel turned round. | Prep: The earth moves round the sun.",
              bn: "Noun (পর্ব), Verb (ঘোরা), Adj (গোল টেবিল), Adv (ঘুরে যাওয়া), Prep (চারদিকে)।",
            },
          ],
          [
            "STILL",
            {
              en: "Noun: In the still of night. | Verb: The mother stilled the baby. | Adj: Still water runs deep. | Adv: He is still waiting.",
              bn: "Noun (নিস্তব্ধতা), Verb (শান্ত করা), Adj (স্থির জল), Adv (এখনও)।",
            },
          ],
          [
            "WELL",
            {
              en: "Noun: Water from the well. | Verb: Tears welled up. | Adj: I feel well today (healthy). | Adv: She sang well. | Interjection: Well, let's begin!",
              bn: "Noun (কুয়ো), Verb (উপচে পড়া), Adj (সুস্থ), Adv (ভালোভাবে), Interjection (আচ্ছা/বেশ!)।",
            },
          ],
          [
            "BUT",
            {
              en: "Conjunction: He tried hard, but he failed. | Preposition (= except): Everyone left but Riya. | Adverb (= only): Life is but a dream.",
              bn: "Conjunction (কিন্তু), Preposition (ছাড়া/ব্যতীত), Adverb (কেবল/মাত্র)।",
            },
          ],
        ],
      },
    },
    {
      id: "three-step-diagnostic",
      heading: {
        en: "7. The 3-Step Test to Identify Any Word's Part of Speech",
        bn: "৭. যেকোনো শব্দের পদ চেনার ৩-ধাপের পদ্ধতি",
      },
      body: {
        en: "Whenever you feel unsure about a word in a sentence, run these three checks in order: (1) Function: What is it doing? Naming, showing action, describing a noun, modifying a verb, or linking? (2) Position (Slot Test): After 'a/an/the' or a possessive ('my') usually sits a Noun (or Adj + Noun). After a modal ('can/will/must') sits a Verb. (3) Suffix Clue: Endings like -tion/-ment/-ness point to Nouns; -ous/-ful/-able to Adjectives; -ize/-ify/-ate to Verbs; -ly mostly to Adverbs.",
        bn: "কোনো শব্দের পদ নিয়ে সন্দেহ হলে এই ৩টি ধাপ যাচাই করুন: (১) কাজ (Function): শব্দটি কি নাম, কাজ, গুণ, নাকি সংযোগ বোঝাচ্ছে? (২) অবস্থান (Position): a/an/the বা my/his-এর পরে সাধারণত Noun (বা Adj + Noun) বসে; can/will/must-এর পরে Verb বসে। (৩) প্রত্যয় (Suffix): -tion/-ment/-ness সাধারণত Noun, -ful/-ous/-able হলো Adjective, -ize/-ify হলো Verb, আর -ly বেশিরভাগ ক্ষেত্রে Adverb (ব্যতিক্রম: friendly, lovely — এগুলো Adjective)।",
      },
      note: {
        en: "Watch the '-ly' trap: Not every word ending in '-ly' is an adverb! Words like 'friendly', 'lovely', 'silly', 'lonely', and 'elderly' are ADJECTIVES (Noun + ly = Adjective; Adjective + ly = Adverb).",
        bn: "'-ly' ফাঁদ থেকে সাবধান: '-ly' থাকলেই Adverb হয় না! Noun + ly = Adjective হয় (যেমন: friend → friendly, love → lovely, elder → elderly)। আর Adjective + ly = Adverb হয় (quick → quickly)।",
      },
    },
  ],
  drill: [
    {
      id: "l03-q1",
      prompt: {
        en: "In 'Wait until the light turns green', what part of speech is 'until'?",
        bn: "'Wait until the light turns green.' — এখানে 'until' কোন Part of Speech?",
      },
      options: ["Preposition", "Adverb", "Conjunction", "Interjection"],
      correctIndex: 2,
      explanation: {
        en: "'Until' is followed by a full Subject + Verb clause ('the light turns green'), making it a Subordinating Conjunction.",
        bn: "'Until'-এর পরে একটি পূর্ণ Subject + Verb ('the light turns green') থাকায় এটি Conjunction।",
      },
    },
    {
      id: "l03-q2",
      prompt: {
        en: "In 'Wait until Friday', what part of speech is 'until'?",
        bn: "'Wait until Friday.' — এখানে 'until' কোন Part of Speech?",
      },
      options: ["Preposition", "Conjunction", "Adverb", "Verb"],
      correctIndex: 0,
      explanation: {
        en: "Here 'until' is followed only by a noun ('Friday'), so it acts as a Preposition.",
        bn: "এখানে 'until'-এর পরে শুধু একটি Noun ('Friday') আছে, তাই এটি Preposition।",
      },
    },
    {
      id: "l03-q3",
      prompt: {
        en: "Identify the part of speech of 'friendly' in: 'Our new neighbor is very friendly.'",
        bn: "'Our new neighbor is very friendly.' — এখানে 'friendly' কোন পদ?",
      },
      options: ["Adverb", "Adjective", "Noun", "Pronoun"],
      correctIndex: 1,
      explanation: {
        en: "Despite ending in '-ly', 'friendly' (Noun 'friend' + ly) describes the noun 'neighbor', so it is an Adjective.",
        bn: "শেষে '-ly' থাকলেও 'friendly' শব্দটি 'neighbor' (Noun)-এর গুণ বোঝাচ্ছে, তাই এটি Adjective।",
      },
    },
    {
      id: "l03-q4",
      prompt: {
        en: "In 'Everyone attended the seminar but Samir', what part of speech is 'but'?",
        bn: "'Everyone attended the seminar but Samir.' — এখানে 'but' (= ছাড়া/ব্যতীত) কোন পদ?",
      },
      options: ["Conjunction", "Preposition", "Adverb", "Pronoun"],
      correctIndex: 1,
      explanation: {
        en: "When 'but' means 'except' and precedes a noun/pronoun ('Samir'), it functions as a Preposition.",
        bn: "'But' যখন 'ব্যতীত/ছাড়া' অর্থে কোনো Noun-এর আগে বসে, তখন তা Preposition হয়।",
      },
    },
    {
      id: "l03-q5",
      prompt: {
        en: "In 'Please step inside', what part of speech is 'inside'?",
        bn: "'Please step inside.' — এখানে 'inside' কোন Part of Speech?",
      },
      options: ["Preposition", "Noun", "Adverb", "Adjective"],
      correctIndex: 2,
      explanation: {
        en: "'Inside' has no noun object following it and tells WHERE to step, so it is an Adverb of place.",
        bn: "'Inside'-এর পরে কোনো Noun নেই এবং এটি 'কোথায়' পা রাখবে তা বোঝাচ্ছে, তাই এটি Adverb।",
      },
    },
    {
      id: "l03-q6",
      prompt: {
        en: "Which group contains ONLY Open (Content) Word Classes?",
        bn: "নিচের কোন গ্রুপটিতে শুধুমাত্র Open (Content) Word Class-এর পদ রয়েছে?",
      },
      options: [
        "Noun, Pronoun, Verb, Preposition",
        "Noun, Verb, Adjective, Adverb",
        "Preposition, Conjunction, Interjection, Determiner",
        "Verb, Adverb, Conjunction, Pronoun",
      ],
      correctIndex: 1,
      explanation: {
        en: "Nouns, Verbs, Adjectives, and Adverbs form the four Open (Content) classes.",
        bn: "Noun, Verb, Adjective এবং Adverb—এই চারটি হলো Open বা Content Word Class।",
      },
    },
    {
      id: "l03-q7",
      prompt: {
        en: "In 'She looks well after resting for a week', what part of speech is 'well'?",
        bn: "'She looks well after resting for a week.' — এখানে 'well' (সুস্থ) কোন পদ?",
      },
      options: ["Adverb", "Adjective", "Noun", "Interjection"],
      correctIndex: 1,
      explanation: {
        en: "When 'well' means 'in good health' and follows a linking verb ('looks/feels/is'), it is an Adjective.",
        bn: "'Well' যখন 'সুস্থ' অর্থে Linking Verb ('looks')-এর পরে বসে, তখন সেটি Adjective হয়।",
      },
    },
    {
      id: "l03-q8",
      prompt: {
        en: "In 'Surprisingly, the train arrived early', what does the adverb 'Surprisingly' modify?",
        bn: "'Surprisingly, the train arrived early.' — এখানে 'Surprisingly' Adverb-টি কাকে বিশেষিত করছে?",
      },
      options: [
        "Only the noun 'train'",
        "Only the verb 'arrived'",
        "The entire sentence",
        "Only the word 'early'",
      ],
      correctIndex: 2,
      explanation: {
        en: "Sentence adverbs (like 'Surprisingly', 'Fortunately', 'Honestly') express the speaker's attitude toward the entire clause.",
        bn: "'Surprisingly' একটি Sentence Adverb—এটি পুরো বাক্যটির প্রতি বক্তার মনোভাব প্রকাশ করছে।",
      },
    },
  ],
};
