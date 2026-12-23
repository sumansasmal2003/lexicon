import { LessonContent } from "../types";

export const lesson09: LessonContent = {
  number: "09",
  slug: "determiners-and-quantifiers",
  stage: "stage-1",
  cefr: "A1–A2",
  readTime: "18 min read",
  title: {
    en: "Determiners & Quantifiers",
    bn: "নির্দেশক ও পরিমাণবাচক শব্দ (Determiners & Quantifiers)",
  },
  subtitle: {
    en: "Complete the Noun Phrase with total mastery of determiner ordering, distributives (each/every/either/neither), some/any/no, few/little nuances, all/whole/both, other/another, and the 'of'-rule.",
    bn: "Noun Phrase-এর সম্পূর্ণ দখল নিন—Determiner-এর ৩টি ধাপ, each/every/either/neither, some/any/no, few ও little-এর সূক্ষ্ম ৬টি পার্থক্য, all/whole/both, another/other এবং 'of' ব্যবহারের সম্পূর্ণ নিয়মসহ।",
  },
  sections: [
    {
      id: "what-is-a-determiner-and-order",
      heading: {
        en: "1. What Is a Determiner? (Determiner vs. Adjective & The 3-Slot Order)",
        bn: "১. Determiner কী? (Adjective-এর সাথে পার্থক্য ও ৩-ধাপের ক্রম)",
      },
      body: {
        en: "A Determiner sits at the very start of a Noun Phrase to identify WHICH one, WHOSE, or HOW MUCH/MANY—before any descriptive adjectives. Unlike adjectives, determiners do not have comparative forms (*more this, *myest) and cannot be placed after a linking verb (*The book is my). When multiple determiners appear together, they follow a strict 3-slot sequence: Pre-determiner → Central Determiner → Post-determiner.",
        bn: "Determiner সবসময় Noun Phrase-এর একদম শুরুতে (Adjective-এরও আগে) বসে Noun-টিকে নির্দিষ্ট করে বা তার পরিমাণ বোঝায়। Adjective-এর মতো এর Comparative/Superlative রূপ হয় না এবং Linking Verb-এর পরে একা বসে না। একাধিক Determiner একসাথে বসলে ৩টি নির্দিষ্ট ক্রম মানতে হয়: Pre-determiner → Central Determiner → Post-determiner।",
      },
      formula: "[Pre-determiner] + [Central Determiner (MAX 1)] + [Post-determiner] + [Adjectives] + [NOUN]",
      table: {
        caption: {
          en: "The 3-Slot Determiner Ordering System",
          bn: "Determiner সাজানোর ৩-ধাপের কাঠামো",
        },
        headers: [
          { en: "Slot", bn: "ধাপ" },
          { en: "Words Included", bn: "অন্তর্ভুক্ত শব্দ" },
          { en: "Key Rule", bn: "মূল নিয়ম" },
        ],
        rows: [
          [
            { en: "1. Pre-determiner", bn: "১. Pre-determiner" },
            "all, both, half, double, twice, three times, one-third, such, what, quite, rather",
            {
              en: "Always precedes articles, demonstratives, and possessives ('all the students', 'half my time').",
              bn: "সবসময় a/an/the, this/that ও my/your-এর আগে বসে।",
            },
          ],
          [
            { en: "2. Central Determiner", bn: "২. Central Determiner" },
            "Articles (a, an, the) · Demonstratives (this, that, these, those) · Possessives (my, your, his, her, its, our, their, Riya's) · each, every, either, neither, some, any, no, whose, which, what",
            {
              en: "MUTUALLY EXCLUSIVE — you can use ONLY ONE Central Determiner per noun!",
              bn: "একটি Noun-এর আগে সর্বোচ্চ একটিই Central Determiner বসতে পারে!",
            },
          ],
          [
            { en: "3. Post-determiner", bn: "৩. Post-determiner" },
            "Ordinals (first, second, next, last) · Cardinals (one, two, five) · Quantifiers (many, few, little, several, much, more, other)",
            {
              en: "Follows Central Determiners. Ordinals come BEFORE Cardinals: 'the first three chapters' (NOT 'the three first chapters').",
              bn: "Central Determiner-এর পরে বসে। ক্রমবাচক (first) সবসময় সংখ্যাবাচক (three)-এর আগে বসে।",
            },
          ],
        ],
      },
      examples: [
        {
          en: "[All] (Pre) + [my] (Central) + [first three] (Post) + [handwritten] (Adj) + [notebooks] (Noun)",
          bn: "আমার প্রথম তিনটি হাতে-লেখা খাতার সবগুলো।",
        },
        {
          en: "[Both] (Pre) + [those] (Central) + [other] (Post) + [wooden] (Adj) + [chairs] (Noun)",
          bn: "ওই অন্য দুটি কাঠের চেয়ারই।",
        },
      ],
      comparisons: [
        {
          incorrect: "I lost my this notebook, and she read the three first pages.",
          correct: "I lost this notebook of mine, and she read the first three pages.",
          explanation: {
            en: "You cannot stack two Central Determiners ('my' + 'this')—rewrite with 'this + noun + of mine'. Also place Ordinals ('first') before Cardinals ('three').",
            bn: "দুটি Central Determiner ('my' ও 'this') পাশাপাশি বসে না—লিখতে হবে 'this notebook of mine'। এবং 'first' (Ordinal) সবসময় 'three' (Cardinal)-এর আগে বসে।",
          },
        },
      ],
    },
    {
      id: "seven-determiner-classes",
      heading: {
        en: "2. Master Map of All 7 Determiner Categories",
        bn: "২. এক নজরে ৭ প্রকার Determiner-এর সম্পূর্ণ তালিকা",
      },
      body: {
        en: "Every determiner in English belongs to one of seven clear families. Notice how many of these words also work as Pronouns—the rule is identical every time: followed by a noun = Determiner; standing alone = Pronoun.",
        bn: "ইংরেজির সমস্ত Determiner-কে ৭টি স্পষ্ট শ্রেণিতে ভাগ করা হয়। মনে রাখবেন: শব্দটির পরে Noun বসলে সেটি Determiner, আর Noun ছাড়া একা বসলে সেটি Pronoun।",
      },
      table: {
        caption: {
          en: "The 7 Categories of Determiners",
          bn: "৭ শ্রেণির Determiner",
        },
        headers: [
          { en: "Category", bn: "শ্রেণি" },
          { en: "Determiners", bn: "শব্দসমূহ" },
          { en: "Example", bn: "উদাহরণ" },
        ],
        rows: [
          [{ en: "1. Articles", bn: "১. আর্টিকেল" }, "a, an, the", "an umbrella, the sky"],
          [{ en: "2. Demonstratives", bn: "২. নির্দেশক" }, "this, that, these, those", "this room, those hills"],
          [{ en: "3. Possessives", bn: "৩. মালিকানাবাচক" }, "my, your, his, her, its, our, their, whose, Riya's", "our plan, Riya's camera"],
          [{ en: "4. Distributives", bn: "৪. বণ্টনমূলক" }, "each, every, either, neither", "every citizen, neither option"],
          [{ en: "5. Quantifiers", bn: "৫. পরিমাণবাচক" }, "some, any, no, much, many, few, little, several, all, both, half, most, enough", "many questions, little patience"],
          [{ en: "6. Numbers", bn: "৬. সংখ্যা ও ক্রম" }, "one, two, ten (Cardinals) · first, second, last (Ordinals)", "the last two seats"],
          [{ en: "7. Interrogative / Relative", bn: "৭. প্রশ্ন ও সম্বন্ধসূচক" }, "which, what, whose, whichever, whatever", "Which train arrives first? / Whose bag is this?"],
        ],
      },
    },
    {
      id: "distributives",
      heading: {
        en: "3. Distributives: Each, Every, Either & Neither",
        bn: "৩. Distributive Determiners: Each, Every, Either ও Neither",
      },
      body: {
        en: "Distributives look at members of a group one by one rather than as a lump. Directly before a noun, ALL FOUR take a SINGULAR countable noun and a SINGULAR verb. Choosing accurately between 'each' vs. 'every' and 'either' vs. 'neither' is essential for error-free English.",
        bn: "Distributive শব্দগুলো দলের প্রত্যেককে আলাদা আলাদা করে বোঝায়। সরাসরি Noun-এর আগে বসলে চারটিই একবচন Countable Noun ও একবচন Verb নেয়।",
      },
      formula: "each / every / either / neither + Singular Countable Noun + Singular Verb   ||   each / either / neither + of + the/my + Plural Noun + Singular Verb",
      table: {
        caption: {
          en: "Exact Contrast: Each vs. Every vs. Either vs. Neither",
          bn: "Each, Every, Either ও Neither-এর সূক্ষ্ম পার্থক্য",
        },
        headers: [
          { en: "Word", bn: "শব্দ" },
          { en: "Group Size & Focus", bn: "সংখ্যা ও দৃষ্টিভঙ্গি" },
          { en: "Special Grammar Behavior", bn: "বিশেষ ব্যাকরণগত নিয়ম" },
        ],
        rows: [
          [
            "each",
            { en: "2 or more — focuses on individuals separately", bn: "২ বা ততোধিক — প্রত্যেককে আলাদাভাবে দেখে" },
            {
              en: "Can stand alone as a pronoun ('Each received a medal'), take 'of' ('each of the students'), or float after a subject ('They each paid ₹500').",
              bn: "'each of' হয় এবং একা Pronoun হিসেবেও বসে ('Each of the two boys has a bat')।",
            },
          ],
          [
            "every",
            { en: "3 or more — views the whole group without exception ('all')", bn: "৩ বা ততোধিক — দলের সকলকে একসাথে বোঝায়" },
            {
              en: "NEVER used for only two (*every hand → each/both hands). NEVER takes 'of' directly (*every of → every one of). Pairs with adverbs: 'almost every', 'nearly every', 'not every'. Used for intervals: 'every two hours', 'every four years'.",
              bn: "দুজনের জন্য বসে না; সরাসরি 'every of' ভুল (সঠিক: 'every one of')। পুনরাবৃত্ত সময়ে বসে: 'every ten minutes', 'almost every day'।",
            },
          ],
          [
            "either",
            { en: "Strictly TWO — 'one OR the other' (also 'both' in 'on either side')", bn: "কেবল দুটি — যেকোনো একটি (বা 'উভয় পাশে')" },
            {
              en: "Either road leads to Debra. · Trees stood on either side (= both sides) of the lane.",
              bn: "দুটির যেকোনো একটি: 'Either road leads to Debra.' (একবচন Verb)।",
            },
          ],
          [
            "neither",
            { en: "Strictly TWO — 'not one AND not the other' (already negative)", bn: "কেবল দুটি — একটিও নয় (নিজেই না-বাচক)" },
            {
              en: "Takes a POSITIVE verb (never double negative!). 'Neither answer is right.' (For 3+, use 'none of'.)",
              bn: "এর সাথে কখনো 'not' বসে না: 'Neither answer is right.' (তিন বা বেশি হলে 'none of')।",
            },
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Every of the two candidates have signed, and neither statement is not true.",
          correct: "Each of the two candidates has signed, and neither statement is true.",
          explanation: {
            en: "Use 'each of' (never 'every of') for two people with a singular verb ('has'), and never combine 'neither' with 'not'.",
            bn: "দুজন ব্যক্তির ক্ষেত্রে 'each of' + একবচন Verb ('has') বসে, এবং 'neither' নিজেই না-বাচক হওয়ায় সাথে 'not' বসে না।",
          },
        },
      ],
    },
    {
      id: "some-any-no-none",
      heading: {
        en: "4. Some vs. Any vs. No vs. None (Including All Key Exceptions)",
        bn: "৪. Some, Any, No ও None-এর সম্পূর্ণ নিয়ম ও ব্যতিক্রম",
      },
      body: {
        en: "All four work with BOTH plural countable nouns and uncountable nouns. Beginners learn the basic rule (some = positive, any = negative/question), but fluent English depends equally on knowing the three high-frequency exceptions where 'some' enters questions and 'any' enters positive statements.",
        bn: "এই চারটিই বহুবচন Countable এবং Uncountable উভয় Noun-এর সাথে বসে। সাধারণ নিয়মের পাশাপাশি কোন বিশেষ ক্ষেত্রে প্রশ্নে 'some' এবং হ্যাঁ-বাচক বাক্যে 'any' বসে তা জানা অত্যন্ত জরুরি।",
      },
      table: {
        caption: {
          en: "Complete Usage Matrix: Some, Any, No & None",
          bn: "Some, Any, No ও None-এর সম্পূর্ণ ব্যবহার",
        },
        headers: [
          { en: "Word", bn: "শব্দ" },
          { en: "Core Rule", bn: "মূল নিয়ম" },
          { en: "Crucial Exceptions & Examples", bn: "গুরুত্বপূর্ণ ব্যতিক্রম ও উদাহরণ" },
        ],
        rows: [
          [
            "some",
            { en: "Affirmative sentences (unspecified amount/number)", bn: "হ্যাঁ-বাচক বাক্যে (কিছু)" },
            {
              en: "1) Polite OFFERS & REQUESTS (expecting 'yes'): 'Would you like some tea?' / 'Could you lend me some paper?'  2) Singular countable (= unknown/certain): 'Some man called for you.'  3) Before numbers (= approximately): 'Some fifty guests attended.'",
              bn: "ভদ্র প্রস্তাব বা অনুরোধে প্রশ্নেও 'some' বসে ('Would you like some water?')। সংখ্যার আগে বসলে 'প্রায়' বোঝায় ('some twenty people')।",
            },
          ],
          [
            "any",
            { en: "Negative sentences & neutral Questions", bn: "না-বাচক বাক্য ও সাধারণ প্রশ্নে" },
            {
              en: "1) Positive statements meaning 'it does not matter which': 'Call me any time.' / 'Any student can join.'  2) In 'if'-clauses: 'Let me know if you need any help.'  3) After negative-sense words (hardly, barely, scarcely, seldom, without, never, prevent, refuse): 'She finished without any trouble.' / 'There is hardly any milk left.'",
              bn: "হ্যাঁ-বাচক বাক্যে 'যেকোনো' অর্থে ('Any book will do'), 'if'-যুক্ত বাক্যে এবং hardly/without/never/seldom-এর পরে সবসময় 'any' বসে।",
            },
          ],
          [
            "no",
            { en: "Determiner (= not any / not a) — MUST precede a noun + positive verb", bn: "Determiner — সবসময় Noun-এর আগে ও হ্যাঁ-বাচক Verb-এর সাথে বসে" },
            {
              en: "Stronger & crisper than 'not any': 'We have no time.' (= We don't have any time.) Never write 'no' before an article or possessive (*no my pen → none of my pens).",
              bn: "'We have no time.' (সঠিক) — কখনো 'don't have no' লেখা যাবে না, এবং 'no'-এর পরে সরাসরি a/the/my বসে না।",
            },
          ],
          [
            "none",
            { en: "Pronoun (stands ALONE or before 'of + determiner/pronoun')", bn: "Pronoun — একা বসে অথবা 'none of'-রূপে বসে" },
            {
              en: "'How much sugar is left?' — 'None.' (NOT 'No.') · 'None of the files was/were lost.'",
              bn: "Noun না থাকলে 'no' নয়, 'none' বসে। 'None of the buses arrived.'",
            },
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "There is hardly some water in the tank, and I didn't bring no umbrella.",
          correct: "There is hardly any water in the tank, and I didn't bring any umbrella (or: I brought no umbrella).",
          explanation: {
            en: "'Hardly' carries negative meaning and takes 'any'. Never stack 'didn't' with 'no'—use either 'didn't ... any' or 'brought no'.",
            bn: "'Hardly' নেতিবাচক অর্থ বহন করে, তাই এর পরে 'any' বসে। আর 'didn't' ও 'no' একসাথে বসালে Double Negative ভুল হয়।",
          },
        },
      ],
    },
        {
      id: "large-quantifiers",
      heading: {
        en: "5. Large Quantities: Much, Many, A Lot Of & Plenty Of",
        bn: "৫. বড় পরিমাণ প্রকাশক শব্দ: Much, Many, A Lot Of ও Plenty Of",
      },
      body: {
        en: "Large-quantity determiners divide strictly along the Countable vs. Uncountable line. Using 'much' with plural nouns or 'many' with uncountable nouns is a classic mistake—while flexible phrases like 'a lot of' and 'plenty of' work cleanly with both.",
        bn: "বড় পরিমাণ বোঝানোর শব্দগুলো Countable (গণনযোগ্য) ও Uncountable (অগণনযোগ্য) অনুযায়ী আলাদা। তবে 'a lot of', 'lots of' ও 'plenty of' উভয় ক্ষেত্রেই ব্যবহৃত হয়।",
      },
      table: {
        caption: {
          en: "Large Quantities: Countable vs. Uncountable vs. Both",
          bn: "বড় পরিমাণ প্রকাশক শব্দসমূহ",
        },
        headers: [
          { en: "Plural Countable ONLY", bn: "কেবল বহুবচন Countable" },
          { en: "Uncountable ONLY", bn: "কেবল Uncountable" },
          { en: "BOTH Countable & Uncountable", bn: "উভয়ের ক্ষেত্রেই প্রযোজ্য" },
        ],
        rows: [
          [
            "many · several · a number of · a large number of · a great many · scores of",
            "much · a great deal of · a large amount of · a bit of",
            "a lot of · lots of · plenty of · loads of · enough · most · all · some · any · more",
          ],
        ],
      },
      note: {
        en: "Natural Style Tip for 'much': In negative sentences and questions, 'much' is standard ('I don't have much time'; 'How much sugar?'). In everyday POSITIVE statements, native speakers prefer 'a lot of' / 'plenty of' over bare 'much' ('We had a lot of rain' rather than 'We had much rain')—though 'so much', 'too much', and 'very much' are completely natural in positive sentences.",
        bn: "স্বাভাবিক ইংরেজির কৌশল: না-বাচক ও প্রশ্নবোধক বাক্যে 'much' স্বাভাবিক ('How much time?'), কিন্তু সাধারণ হ্যাঁ-বাচক বাক্যে একা 'much'-এর বদলে 'a lot of' বা 'plenty of' বলা অনেক বেশি স্বাভাবিক ('She has a lot of patience')। তবে 'so much / too much' হ্যাঁ-বাচক বাক্যে পুরোপুরি স্বাভাবিক।",
      },
    },
    {
      id: "few-vs-little",
      heading: {
        en: "6. Small Quantities: The 6-Way Few / A Few / The Few vs. Little / A Little / The Little System",
        bn: "৬. অল্প পরিমাণ: Few ও Little-এর ৬টি সূক্ষ্ম পার্থক্য",
      },
      body: {
        en: "Adding 'a' or 'the' before 'few' (countable) or 'little' (uncountable) completely flips the speaker's attitude from negative ('almost none') to positive ('some') to specific ('all of that small amount').",
        bn: "'Few' (গণনযোগ্য) ও 'Little' (অগণনযোগ্য)-এর আগে 'a' বা 'the' বসালে বাক্যের ভাব নেতিবাচক থেকে ইতিবাচক বা নির্দিষ্ট অর্থে পুরোপুরি বদলে যায়।",
      },
      table: {
        caption: {
          en: "The 6-Way Contrast: Few vs. Little",
          bn: "Few ও Little-এর ৬টি সূক্ষ্ম অর্থের তুলনামূলক ছক",
        },
        headers: [
          { en: "Countable (Plural)", bn: "Countable (সংখ্যা)" },
          { en: "Uncountable (Quantity)", bn: "Uncountable (পরিমাণ)" },
          { en: "Exact Meaning & Tone", bn: "সঠিক অর্থ ও ভাব" },
          { en: "Example", bn: "উদাহরণ" },
        ],
        rows: [
          [
            "few",
            "little",
            { en: "NEGATIVE tone: hardly any / almost none / not enough", bn: "নেতিবাচক: প্রায় নেই বললেই চলে / অপর্যাপ্ত" },
            "Few people survived the frost. · There is little hope of rain today.",
          ],
          [
            "a few",
            "a little",
            { en: "POSITIVE tone: some / at least a small helpful number or amount", bn: "ইতিবাচক: কিছু / অন্তত অল্প কিছু আছে" },
            "A few friends helped me move. · Add a little salt to the soup.",
          ],
          [
            "the few",
            "the little",
            { en: "SPECIFIC tone: not many/much, BUT ALL of that small remainder", bn: "নির্দিষ্ট: সংখ্যায়/পরিমাণে কম হলেও পুরোটা" },
            "The few books he owns are rare. · He spent the little money he had saved.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Few milk is left, and I have little friends here.",
          correct: "Little milk is left, and I have few friends here.",
          explanation: {
            en: "'Milk' is uncountable (takes 'little', never 'few'); 'friends' is plural countable (takes 'few', never 'little').",
            bn: "'Milk' Uncountable তাই 'little', আর 'friends' Countable তাই 'few' বসে।",
          },
        },
        {
          incorrect: "A few notebooks that I kept in the drawer are missing.",
          correct: "The few notebooks that I kept in the drawer are missing.",
          explanation: {
            en: "When followed by a defining clause ('that I kept in the drawer') referring to ALL of a small specific group, use 'the few' / 'the little'.",
            bn: "অল্প সংখ্যক নির্দিষ্ট সবগুলোকে বোঝালে ('that I kept in the drawer') 'a few' নয়, 'the few' বসে।",
          },
        },
      ],
    },
    {
      id: "all-whole-both-half",
      heading: {
        en: "7. All vs. Whole, Both & Half",
        bn: "৭. All বনাম Whole, Both ও Half-এর সঠিক ব্যবহার",
      },
      body: {
        en: "Pay close attention to where 'the' or 'my' sits relative to 'all' and 'whole', and remember to switch 'both' to 'neither' in negative sentences.",
        bn: "'All' এবং 'whole'-এর সাথে 'the/my' ঠিক কোথায় বসবে তা খেয়াল রাখুন, এবং না-বাচক বাক্যে 'both'-এর বদলে 'neither' ব্যবহার করুন।",
      },
      table: {
        caption: {
          en: "All, Whole, Both & Half Rules",
          bn: "All, Whole, Both ও Half-এর নিয়ম",
        },
        headers: [
          { en: "Word / Pair", bn: "শব্দ" },
          { en: "Exact Structure & Meaning", bn: "সঠিক গঠন ও অর্থ" },
        ],
        rows: [
          [
            "all vs. whole",
            {
              en: "'All' goes BEFORE the/my: all the day, all my life, all the students. 'Whole' goes AFTER the/my/a (mainly singular countable): the whole day, my whole life, a whole cake. (Never *whole the day or *a whole water.)",
              bn: "'All' বসে the/my-এর আগে ('all the day'), আর 'whole' বসে the/my/a-এর পরে ('the whole day', 'my whole life')। Uncountable-এ 'whole' বসে না।",
            },
          ],
          [
            "both",
            {
              en: "Strictly TWO items (plural verb): 'Both sisters are doctors.' / 'Both of my parents work.' NEVER use 'both...not' in negative statements — switch to 'neither': 'Neither sister came' (NOT 'Both sisters did not come').",
              bn: "দুজনের ক্ষেত্রে 'both' + বহুবচন Verb। না-বাচক বাক্যে 'Both...not' ব্যবহার না করে 'Neither' লিখুন ('Neither sister came')।",
            },
          ],
          [
            "half",
            {
              en: "'Half' sits before articles/possessives: half an hour, half a kilo, half the class (or half of the class). With measurements, do NOT insert 'of': 'half a kilometer' (NOT 'half of a kilometer').",
              bn: "পরিমাপে 'of' ছাড়া বসে: half an hour, half a kilo। অন্য ক্ষেত্রে 'half the class' বা 'half of the class' দুটোই চলে।",
            },
          ],
        ],
      },
    },
    {
      id: "another-other-others",
      heading: {
        en: "8. Another vs. Other vs. The Other vs. Others vs. The Others",
        bn: "৮. Another, Other, The Other, Others ও The Others-এর পার্থক্য",
      },
      body: {
        en: "These five related words trip up learners at every level. Check two things: (1) Is a noun following immediately (Determiner) or standing alone (Pronoun)? (2) Is the remainder singular, plural, general, or specific?",
        bn: "এই ৫টি কাছাকাছি শব্দ প্রায়ই বিভ্রান্তি তৈরি করে। দুটি বিষয় যাচাই করুন: (১) পরে Noun আছে কি না, এবং (২) তা একবচন, বহুবচন, সাধারণ নাকি নির্দিষ্ট অবশিষ্ট অংশ।",
      },
      table: {
        caption: {
          en: "Master Guide: Another / Other / The Other / Others / The Others",
          bn: "Another, Other, The Other, Others ও The Others-এর সম্পূর্ণ ছক",
        },
        headers: [
          { en: "Word", bn: "শব্দ" },
          { en: "Role & Noun Type", bn: "ভূমিকা ও Noun-এর ধরন" },
          { en: "Exact Meaning & Example", bn: "অর্থ ও উদাহরণ" },
        ],
        rows: [
          [
            "another",
            { en: "Determiner or Pronoun + SINGULAR countable (or fixed distance/time unit)", bn: "একবচন Countable (বা নির্দিষ্ট সময়/দূরত্ব)" },
            "One more / a different one: 'Have another cup of tea.' · 'Wait another ten minutes.' (NEVER *another books!)",
          ],
          [
            "other",
            { en: "Determiner + PLURAL countable OR Uncountable (general/non-specific)", bn: "বহুবচন বা Uncountable Noun-এর আগে" },
            "Additional/different items in general: 'Do you have other ideas?' · 'Ask other students.' (Also after determiners: 'my other shoe', 'some other day')",
          ],
          [
            "the other",
            { en: "Determiner or Pronoun + Singular OR Plural (SPECIFIC remainder)", bn: "নির্দিষ্ট অবশিষ্ট একটি বা একাধিক" },
            "The second of TWO ('Close the other eye') OR the remaining specific group ('the other students left early').",
          ],
          [
            "others",
            { en: "Pronoun ONLY (NEVER before a noun!)", bn: "কেবল Pronoun (কখনো Noun-এর আগে বসে না)" },
            "= other people/things in general: 'Some students prefer dark mode; others prefer light mode.' (NEVER *others students!)",
          ],
          [
            "the others",
            { en: "Pronoun ONLY (SPECIFIC remainder)", bn: "কেবল Pronoun (নির্দিষ্ট বাকি সবাই)" },
            "= all the remaining people/things of a known group: 'Three guests arrived on time; the others (= the rest of our guests) arrived late.'",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "The whole students waited for another two hours, while others boys left.",
          correct: "All the students waited for another two hours, while other boys (or: the other boys) left.",
          explanation: {
            en: "Use 'All the' with plural nouns ('All the students'). 'Another' works with a single block of time ('another two hours'), while 'others' is a pronoun and can NEVER precede a noun ('other boys').",
            bn: "বহুবচনের আগে 'All the students' বসে। আর 'others' একটি Pronoun, তাই এর পরে সরাসরি Noun ('boys') বসতে পারে না—লিখতে হবে 'other boys'।",
          },
        },
      ],
    },
    {
      id: "the-of-rule",
      heading: {
        en: "9. The Golden 'Of'-Rule (Most Students vs. Most of the Students)",
        bn: "৯. 'Of' ব্যবহারের সোনালি নিয়ম ('Most Students' বনাম 'Most of the Students')",
      },
      body: {
        en: "One of the most frequent ESL errors is inserting 'of' directly before a bare noun (*most of people, *some of books). Follow one ironclad structural rule to get this right 100% of the time:",
        bn: "সবচেয়ে পরিচিত একটি ভুল হলো সাধারণ Noun-এর আগে সরাসরি 'of' বসিয়ে দেওয়া (*most of people, *some of students)। নিচের একটি মাত্র নিয়ম মনে রাখলে এই ভুল আর কখনো হবে না:",
      },
      formula: "Quantifier + Bare Noun (General: most students)   ||   Quantifier + OF + Determiner (the/my/these) + Noun OR Object Pronoun (most of the students / most of them)",
      table: {
        caption: {
          en: "General vs. Specific ('Of') Patterns & Special Exceptions",
          bn: "সাধারণ বনাম নির্দিষ্ট ('Of') গঠন ও ব্যতিক্রম",
        },
        headers: [
          { en: "Rule", bn: "নিয়ম" },
          { en: "Correct", bn: "সঠিক" },
          { en: "Incorrect", bn: "ভুল" },
        ],
        rows: [
          [
            { en: "1. General group → NO 'of'", bn: "১. সাধারণভাবে বোঝালে 'of' বসে না" },
            "Most students enjoy quizzes. · Some water spilled. · Many rivers flood.",
            "*Most of students enjoy quizzes. · *Many of rivers flood.",
          ],
          [
            { en: "2. Specific group (the / my / those) → MUST use 'of'", bn: "২. আগে the/my/those থাকলে 'of' আবশ্যিক" },
            "Most of the students in my class passed. · Some of these files are huge. · None of my friends came.",
            "*Most the students passed. · *Some these files are huge.",
          ],
          [
            { en: "3. Before Object Pronouns (us / you / them / it) → MUST use 'of'", bn: "৩. Object Pronoun-এর আগে 'of' আবশ্যিক" },
            "all of us · both of them · none of you · each of them · half of it",
            "*some them · *most us · *neither them",
          ],
          [
            { en: "4. Exception: 'all', 'both', 'half' (+ the/my + noun)", bn: "৪. ব্যতিক্রম: all, both, half (+ the/my + Noun)" },
            "All (of) the seats are taken. · Both (of) my sisters sing. · Half (of) the cake is gone. ('of' is optional before nouns, but REQUIRED before pronouns: 'all of us'.)",
            "*All us · *Both them (before pronouns, 'of' is mandatory!)",
          ],
          [
            { en: "5. Fixed 'of'-phrases ('a lot of', 'plenty of', 'a number of')", bn: "৫. নির্দিষ্ট 'of'-যুক্ত বাক্যাংশ" },
            "Always keep 'of' before any noun: a lot of books, plenty of time, a number of guests. (Drop 'of' ONLY when no noun follows: 'Thanks a lot.')",
            "*a lot books · *plenty time",
          ],
        ],
      },
    },

  ],
  drill: [
    {
      id: "l09-q1",
      prompt: {
        en: "Which Noun Phrase follows the 3-slot Determiner ordering rule correctly?",
        bn: "কোন Noun Phrase-টি Determiner-এর ৩-ধাপের সঠিক ক্রম মেনে চলেছে?",
      },
      options: [
        "the all three first chapters",
        "all the first three chapters",
        "my all three first chapters",
        "first three all the chapters",
      ],
      correctIndex: 1,
      explanation: {
        en: "Order: Pre-determiner ('all') → Central Determiner ('the') → Ordinal ('first') → Cardinal ('three') → Noun ('chapters').",
        bn: "সঠিক ক্রম: Pre-determiner ('all') → Central ('the') → Ordinal ('first') → Cardinal ('three') → Noun।",
      },
    },
    {
      id: "l09-q2",
      prompt: {
        en: "Choose the grammatically correct sentence:",
        bn: "নিচের কোন বাক্যটি ব্যাকরণগতভাবে সম্পূর্ণ সঠিক?",
      },
      options: [
        "Most of people like rainy evenings.",
        "Most the people in our town know him.",
        "Most of the people in our town know him.",
        "Almost of the people in our town know him.",
      ],
      correctIndex: 2,
      explanation: {
        en: "Before 'the + noun', insert 'of' ('Most of the people'). For general people without 'the', drop 'of' ('Most people').",
        bn: "'The + Noun'-এর আগে অবশ্যই 'of' বসে ('Most of the people'), আর শুধু সাধারণ অর্থে 'Most people' বসে।",
      },
    },
    {
      id: "l09-q3",
      prompt: {
        en: "Select the right quantifier to show a POSITIVE (helpful) small amount: 'Don't worry—we still have ___ time and ___ volunteers to finish.'",
        bn: "ইতিবাচক অল্প পরিমাণ/সংখ্যা বোঝাতে সঠিক জোড়াটি বেছে নিন: 'Don't worry—we still have ___ time and ___ volunteers to finish.'",
      },
      options: [
        "little / few",
        "a little / a few",
        "few / little",
        "the little / few",
      ],
      correctIndex: 1,
      explanation: {
        en: "'A little' (uncountable 'time') and 'a few' (plural countable 'volunteers') both express a positive, sufficient small quantity.",
        bn: "ইতিবাচক অর্থে Uncountable ('time')-এ 'a little' এবং Countable ('volunteers')-এ 'a few' বসে।",
      },
    },
    {
      id: "l09-q4",
      prompt: {
        en: "Fill in the blank: '___ money he had saved was spent on his mother's treatment.'",
        bn: "শূন্যস্থান পূরণ করুন: '___ money he had saved was spent on his mother's treatment.'",
      },
      options: ["Few", "A few", "The little", "Little"],
      correctIndex: 2,
      explanation: {
        en: "'Money' is uncountable, and 'he had saved' specifies ALL of that small remaining amount → 'The little'.",
        bn: "'Money' Uncountable এবং 'he had saved' দিয়ে সেই অল্প সঞ্চয়ের পুরোটাকে নির্দিষ্ট করা হয়েছে, তাই 'The little' বসবে।",
      },
    },
    {
      id: "l09-q5",
      prompt: {
        en: "Choose the correct pair: 'There is hardly ___ sugar left, so could you buy ___ on your way home?'",
        bn: "সঠিক জোড়াটি বেছে নিন: 'There is hardly ___ sugar left, so could you buy ___ on your way home?'",
      },
      options: [
        "some / any",
        "any / some",
        "no / some",
        "any / no",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Hardly' is negative in sense and requires 'any'; a polite request expecting 'yes' ('Could you buy...?') takes 'some'.",
        bn: "'Hardly'-এর পরে 'any' বসে এবং ভদ্র অনুরোধমূলক প্রশ্নে ('Could you buy...?') 'some' বসে।",
      },
    },
    {
      id: "l09-q6",
      prompt: {
        en: "Which sentence uses 'each' and 'every' accurately?",
        bn: "'Each' এবং 'every'-এর সম্পূর্ণ সঠিক ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "Every of the two cyclists wore a helmet.",
        "She held a lantern in every hand.",
        "Almost each citizen voted in the election.",
        "Each of the two cyclists wore a helmet, and buses arrive every ten minutes.",
      ],
      correctIndex: 3,
      explanation: {
        en: "Use 'each of' for two items, and 'every' for recurring intervals ('every ten minutes'). Avoid '*every of', '*every hand' (only 2 hands), and '*almost each' (use 'almost every').",
        bn: "দুটির ক্ষেত্রে 'each of' এবং নিয়মিত বিরতিতে 'every ten minutes' বসে। '*every of', '*every hand' এবং '*almost each' ভুল।",
      },
    },
    {
      id: "l09-q7",
      prompt: {
        en: "Fix the faulty negative sentence: 'Both of the trains did not stop at Debra.'",
        bn: "'Both of the trains did not stop at Debra.' — এই বাক্যটির সবচেয়ে সঠিক রূপ কোনটি?",
      },
      options: [
        "Both of the trains didn't stop at Debra.",
        "Neither of the trains stopped at Debra.",
        "None of the two trains did not stop at Debra.",
        "Either of the trains stopped at Debra.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Standard English avoids 'both ... not'; replace it cleanly with 'Neither of the trains stopped...'.",
        bn: "মান্য ইংরেজিতে না-বাচক অর্থে 'Both...not' ব্যবহার না করে 'Neither' বসানো হয়।",
      },
    },
    {
      id: "l09-q8",
      prompt: {
        en: "Fill in the blanks: 'Would you like ___ cup of tea, or do you prefer ___ drinks? Some guests chose coffee, while ___ chose juice.'",
        bn: "শূন্যস্থান পূরণ করুন: 'Would you like ___ cup of tea, or do you prefer ___ drinks? Some guests chose coffee, while ___ chose juice.'",
      },
      options: [
        "other / another / others",
        "another / other / others",
        "another / others / other",
        "the other / other / another",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Another' + singular countable ('cup'), 'other' + plural noun ('drinks'), and pronoun 'others' standing alone without a noun.",
        bn: "একবচনের আগে 'another', বহুবচন Noun-এর আগে 'other', আর Noun ছাড়া একা Pronoun হিসেবে 'others' বসবে।",
      },
    },
    {
      id: "l09-q9",
      prompt: {
        en: "Which option places 'all' and 'whole' correctly?",
        bn: "'All' এবং 'whole'-এর সঠিক অবস্থান কোন বাক্যটিতে আছে?",
      },
      options: [
        "He read whole the book in a single afternoon.",
        "The all students cheered when the bell rang.",
        "He read the whole book, and all the students applauded.",
        "She drank a whole water after the run.",
      ],
      correctIndex: 2,
      explanation: {
        en: "'Whole' comes AFTER 'the' ('the whole book') with singular countable nouns, while 'all' comes BEFORE 'the' ('all the students').",
        bn: "'Whole' বসে 'the'-এর পরে ('the whole book') এবং 'all' বসে 'the'-এর আগে ('all the students')।",
      },
    },
    {
      id: "l09-q10",
      prompt: {
        en: "Choose the sentence with zero determiner errors:",
        bn: "কোন বাক্যটিতে Determiner-এর কোনো ভুল নেই?",
      },
      options: [
        "I have a lot works to do before half of an hour.",
        "We need a large amount of chairs and a large number of water.",
        "We waited another fifteen minutes, and none of them complained.",
        "My this phone has no any signal here.",
      ],
      correctIndex: 2,
      explanation: {
        en: "'Another + time unit' ('another fifteen minutes') and 'none of + object pronoun' ('none of them') are both spotless. The others confuse 'amount/number', stack 'my this' / 'no any', or write 'a lot works'.",
        bn: "'Another fifteen minutes' ও 'none of them' সম্পূর্ণ সঠিক। বাকিগুলোতে 'my this', 'no any', 'a lot works' ও 'amount/number'-এর ভুল আছে।",
      },
    },
  ],
};
