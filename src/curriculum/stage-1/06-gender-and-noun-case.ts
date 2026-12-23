import { LessonContent } from "../types";

export const lesson06: LessonContent = {
  number: "06",
  slug: "gender-and-noun-case",
  stage: "stage-1",
  cefr: "A1",
  readTime: "15 min read",
  title: {
    en: "Gender & Noun Case ('s / of)",
    bn: "লিঙ্গ ও বিশেষ্যের কারক ও মালিকানা",
  },
  subtitle: {
    en: "Master all four English genders, feminine formation, modern gender-neutral usage, every grammatical case of nouns, and complete possessive ('s / s' / of) precision.",
    bn: "ইংরেজির ৪টি লিঙ্গ, স্ত্রীলিঙ্গ গঠনের সব নিয়ম, আধুনিক লিঙ্গ-নিরপেক্ষ ব্যবহার, বিশেষ্যের সব কারক (Case) এবং মালিকানা ('s / s' / of) প্রকাশের খুঁটিনাটি সম্পূর্ণ শিখুন।",
  },
  sections: [
    {
      id: "four-genders",
      heading: {
        en: "1. The 4 Genders of Nouns in English",
        bn: "১. ইংরেজিতে লিঙ্গ (Gender)-এর ৪টি প্রকারভেদ",
      },
      body: {
        en: "Unlike languages such as Hindi, French, or German (where even tables and books are masculine or feminine), English uses NATURAL gender based on biological sex or lifelessness. Gender in English mainly determines which pronoun (he, she, it, they) replaces the noun.",
        bn: "হিন্দি, ফরাসি বা জার্মান ভাষার মতো ইংরেজিতে জড়বস্তুর পুংলিঙ্গ বা স্ত্রীলিঙ্গ হয় না—ইংরেজি প্রাকৃতিক লিঙ্গ (Natural Gender) অনুসরণ করে। ইংরেজিতে লিঙ্গ মূলত নির্ধারণ করে Noun-টির বদলে কোন Pronoun (he, she, it, they) বসবে।",
      },
      table: {
        caption: {
          en: "The 4 Grammatical Genders at a Glance",
          bn: "এক নজরে ইংরেজির ৪টি লিঙ্গ",
        },
        headers: [
          { en: "Gender", bn: "লিঙ্গ" },
          { en: "Refers To", bn: "কাকে বোঝায়" },
          { en: "Pronoun", bn: "সর্বনাম" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Masculine", bn: "পুংলিঙ্গ" },
            { en: "Male persons & male animals", bn: "পুরুষ জাতি বা পুরুষ প্রাণী" },
            "he / him / his",
            "father, king, actor, lion, bull, uncle, nephew",
          ],
          [
            { en: "2. Feminine", bn: "স্ত্রীলিঙ্গ" },
            { en: "Female persons & female animals", bn: "স্ত্রী জাতি বা স্ত্রী প্রাণী" },
            "she / her / hers",
            "mother, queen, actress, lioness, cow, aunt, niece",
          ],
          [
            { en: "3. Common", bn: "উভয়লিঙ্গ" },
            { en: "Either male or female", bn: "পুরুষ ও স্ত্রী উভয়কেই বোঝায়" },
            "he / she / singular they",
            "student, teacher, doctor, friend, parent, cousin, child, baby, neighbor, artist",
          ],
          [
            { en: "4. Neuter", bn: "ক্লীবলিঙ্গ" },
            { en: "Lifeless objects, ideas, plants & unspecified small animals/infants", bn: "জড়বস্তু, ধারণা, গাছপালা ও অনির্দিষ্ট ক্ষুদ্র প্রাণী" },
            "it / its",
            "book, table, river, honesty, tree, laptop, city, gold",
          ],
        ],
      },
      note: {
        en: "Infants and pets: When the sex of a baby or an animal is unknown or unimportant, English commonly uses 'it' ('The baby dropped its toy'). When known or affectionate, use 'he/she'.",
        bn: "শিশু ও পোষা প্রাণী: ছোট শিশু বা প্রাণীর লিঙ্গ অজানা বা অগুরুত্বপূর্ণ হলে ইংরেজিতে 'it' ব্যবহার করা হয় ('The baby dropped its toy')। তবে জানা থাকলে বা স্নেহবশত 'he/she' বসে।",
      },
    },
    {
      id: "forming-feminine",
      heading: {
        en: "2. The 3 Ways of Forming Feminine from Masculine Nouns",
        bn: "২. পুংলিঙ্গ থেকে স্ত্রীলিঙ্গ গঠনের ৩টি উপায়",
      },
      body: {
        en: "Traditional English distinguishes masculine and feminine pairs through three clear mechanisms: using a completely different word, adding a feminine suffix (most commonly '-ess'), or replacing the gender word inside a compound noun.",
        bn: "ইংরেজিতে পুংলিঙ্গ থেকে স্ত্রীলিঙ্গ গঠনের ৩টি পদ্ধতি আছে: (১) সম্পূর্ণ ভিন্ন শব্দ ব্যবহার করে, (২) শেষে প্রত্যয় (-ess, -ine, -trix ইত্যাদি) যোগ করে, এবং (৩) যৌগিক শব্দের (Compound) পুংলিঙ্গ অংশটি বদলে।",
      },
      table: {
        caption: {
          en: "Complete Masculine → Feminine Reference Chart",
          bn: "পুংলিঙ্গ থেকে স্ত্রীলিঙ্গ পরিবর্তনের সম্পূর্ণ তালিকা",
        },
        headers: [
          { en: "Method", bn: "পদ্ধতি" },
          { en: "Masculine → Feminine Pairs", bn: "পুংলিঙ্গ → স্ত্রীলিঙ্গ উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Entirely Different Words (People)", bn: "১. সম্পূর্ণ ভিন্ন শব্দ (মানুষ)" },
            "bachelor → spinster/maid · boy → girl · brother → sister · father → mother · gentleman → lady · husband → wife · king → queen · lord → lady · man → woman · monk/friar → nun · nephew → niece · sir → madam · son → daughter · uncle → aunt · wizard → witch · bridegroom → bride · widower → widow",
          ],
          [
            { en: "1b. Entirely Different Words (Animals)", bn: "১খ. সম্পূর্ণ ভিন্ন শব্দ (প্রাণী)" },
            "boar → sow · buck → doe · bull/ox → cow · cock/rooster → hen · colt → filly · dog → bitch · drake → duck · drone → bee · fox → vixen · gander → goose · hart/stag → hind/roe · horse/stallion → mare · ram → ewe",
          ],
          [
            { en: "2a. Adding '-ess' Directly", bn: "২ক. সরাসরি '-ess' যোগ করে" },
            "author → authoress · baron → baroness · count → countess · giant → giantess · heir → heiress · host → hostess · lion → lioness · patron → patroness · poet → poetess · priest → priestess · prince → princess · shepherd → shepherdess · steward → stewardess",
          ],
          [
            { en: "2b. Dropping Vowel / Adjusting + '-ess'", bn: "২খ. ভেতরের স্বরবর্ণ বাদ বা বদলে '-ess'" },
            "actor → actress · benefactor → benefactress · conductor → conductress · duke → duchess · emperor → empress · governor → governess · hunter → huntress · master → mistress · murderer → murderess · tiger → tigress · traitor → traitress · waiter → waitress",
          ],
          [
            { en: "2c. Foreign Suffixes (-ine, -trix, -a)", bn: "২গ. বিদেশি প্রত্যয় (-ine, -trix, -a)" },
            "hero → heroine · executor → executrix · administrator → administratrix · sultan → sultana · signor → signora · czar → czarina · fiancé → fiancée",
          ],
          [
            { en: "3. Changing a Word in Compounds", bn: "৩. যৌগিক শব্দের অংশ বদলে" },
            "grandfather → grandmother · landlord → landlady · manservant → maidservant · milkman → milkmaid · peacock → peahen · he-goat → she-goat · bull-calf → cow-calf · cock-sparrow → hen-sparrow · stepfather → stepmother · father-in-law → mother-in-law · washer-man → washer-woman",
          ],
        ],
      },
    },
    {
      id: "personification-and-neutral",
      heading: {
        en: "3. Literary Personification & Modern Gender-Neutral English",
        bn: "৩. সাহিত্যে ব্যক্তিত্বারোপ (Personification) ও আধুনিক লিঙ্গ-নিরপেক্ষ ইংরেজি",
      },
      body: {
        en: "In poetry and classical literature, lifeless things are sometimes treated as living beings (Personification): objects suggesting strength, power, or violence are treated as Masculine, while objects suggesting beauty, grace, fertility, or shelter are treated as Feminine. In modern professional and academic English, however, gender-neutral job titles and singular 'they' are strongly preferred.",
        bn: "কবিতা ও সাহিত্যে অনেক সময় জড়বস্তু বা প্রকৃতিকে প্রাণবন্ত কল্পনা করা হয় (Personification): শক্তি, কঠোরতা বা ভয়াবহতার প্রতীককে পুংলিঙ্গ এবং সৌন্দর্য, কোমলতা বা আশ্রয়ের প্রতীককে স্ত্রীলিঙ্গ ধরা হয়। অন্যদিকে আধুনিক পেশাগত ও একাডেমিক ইংরেজিতে লিঙ্গ-নিরপেক্ষ পদবি এবং একবচনে 'they/their' ব্যবহার করা হয়।",
      },
      examples: [
        {
          en: "Literary Masculine (power/harshness): The Sun sheds his beams. · Death lays his icy hand on kings. (Also: Summer, Winter, Time, War, Ocean)",
          bn: "সাহিত্যে পুংলিঙ্গ (শক্তি/কঠোরতা): সূর্য (the Sun), মৃত্যু (Death), সময় (Time), শীত (Winter), যুদ্ধ (War)।",
        },
        {
          en: "Literary Feminine (beauty/grace/vessels): The Moon hid her face behind a cloud. · Spring has spread her green mantle. · The ship lost her anchor. (Also: Earth, Nature, Peace, Mercy, Liberty, countries viewed as motherlands)",
          bn: "সাহিত্যে স্ত্রীলিঙ্গ (সৌন্দর্য/কোমলতা/জাহাজ ও দেশ): চাঁদ (the Moon), পৃথিবী (Earth), প্রকৃতি (Nature), বসন্ত (Spring), জাহাজ (ship) ও মাতৃভূমি।",
        },
        {
          en: "Modern Gender-Neutral Titles: chairman → chairperson / chair · policeman → police officer · fireman → firefighter · postman → mail carrier · steward/stewardess → flight attendant · actor / author / poet (used for all genders today)",
          bn: "আধুনিক লিঙ্গ-নিরপেক্ষ শব্দ: chairperson, police officer, firefighter, flight attendant এবং নারী-পুরুষ সবার ক্ষেত্রেই actor, author, poet ব্যবহৃত হয়।",
        },
      ],
      comparisons: [
        {
          incorrect: "Every student must bring his own calculator. (dated / biased when mixed group)",
          correct: "Every student must bring their own calculator. (or: Students must bring their own calculators.)",
          explanation: {
            en: "In modern standard English, singular 'they/their' is the clean, accepted pronoun for common-gender singular nouns like 'student', 'teacher', or 'everyone'.",
            bn: "আধুনিক মান্য ইংরেজিতে 'student', 'teacher' বা 'everyone'-এর মতো উভয়লিঙ্গ একবচন শব্দের জন্য 'his'-এর বদলে 'their' ব্যবহার করা হয়।",
          },
        },
      ],
    },
    {
      id: "four-noun-cases",
      heading: {
        en: "4. The 4 Grammatical Cases of Nouns (+ Apposition)",
        bn: "৪. বিশেষ্যের ৪টি কারক (Case) ও Apposition",
      },
      body: {
        en: "Case shows the grammatical relationship between a noun and the other words in a sentence. English nouns do not change spelling between subject and object—only the Possessive case changes form—but identifying all four cases is essential for understanding objects, commas, and pronouns.",
        bn: "বাক্যের অন্য শব্দের (বিশেষ করে Verb-এর) সাথে Noun-এর সম্পর্ককে Case বা কারক বলে। ইংরেজিতে কেবল Possessive Case-এ Noun-এর বানান বদলায় ('s), বাকিগুলোতে অবস্থান দেখে কারক চিনতে হয়।",
      },
      table: {
        caption: {
          en: "All 4 Cases of English Nouns",
          bn: "ইংরেজি বিশেষ্যের ৪টি কারক",
        },
        headers: [
          { en: "Case", bn: "কারক" },
          { en: "Function in Sentence", bn: "বাক্যে ভূমিকা" },
          { en: "Example (Target Noun in Quotes)", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Nominative (Subjective)", bn: "কর্তৃকারক" },
            { en: "Subject of a verb OR Subject Complement after a linking verb", bn: "ক্রিয়ার কর্তা বা Linking Verb-এর পরিপূরক" },
            "'Riya' solved the puzzle. / Her brother is a 'doctor'.",
          ],
          [
            { en: "2. Objective (Accusative & Dative)", bn: "কর্মকারক ও সম্প্রদান" },
            {
              en: "Direct Object (Accusative: what?), Indirect Object (Dative: to/for whom?), or Object of a Preposition",
              bn: "মুখ্য কর্ম (Direct Object), গৌণ কর্ম (Indirect Object) বা Preposition-এর Object",
            },
            "She gave 'Aarav' (Dative) a 'book' (Accusative) in the 'library' (Obj. of Prep).",
          ],
          [
            { en: "3. Vocative (Nominative of Address)", bn: "সম্বোধন পদ" },
            { en: "Calling or addressing someone directly (always separated by comma)", bn: "কাউকে সরাসরি নাম ধরে ডাকা (কমা দিয়ে আলাদা থাকে)" },
            "'Suman', please check the server. / Come in, 'friends'!",
          ],
          [
            { en: "4. Possessive (Genitive)", bn: "সম্বন্ধ পদ" },
            { en: "Shows ownership, authorship, origin, or relationship", bn: "মালিকানা, উৎস বা সম্পর্ক বোঝায়" },
            "'Tagore's' poems · the 'children's' park · the cover 'of the book'",
          ],
        ],
      },
      note: {
        en: "Noun in Apposition: When one noun directly follows another to explain or rename it, both share the exact same case: 'Kolkata, the capital of West Bengal, sits on the Hooghly.' ('capital' is in apposition to 'Kolkata', both Nominative.)",
        bn: "Noun in Apposition: যখন কোনো Noun-এর ঠিক পরে আরেকটি Noun বসে প্রথমটির পরিচয় দেয়, তখন দুটোরই একই Case হয়। যেমন: 'Tagore, the great poet, wrote Gitanjali.' — এখানে 'Tagore' ও 'poet' উভয়ই Nominative।",
      },
    },
    {
      id: "forming-possessive-case",
      heading: {
        en: "5. Forming the Possessive Case: Every Rule for 's, s' & of",
        bn: "৫. মালিকানা (Possessive Case) গঠনের সম্পূর্ণ নিয়ম ('s, s' ও of)",
      },
      body: {
        en: "Possessive apostrophe placement is one of the most tested mechanics in English. Follow two clear steps: first decide whether to use apostrophe ('s / s') or 'of'; then place the apostrophe strictly according to whether the noun is singular, regular plural, irregular plural, or compound.",
        bn: "অ্যাপস্ট্রফি (') ঠিক কোথায় বসবে তা ইংরেজি লেখায় সবচেয়ে বেশি ভুল হওয়া জায়গাগুলোর একটি। নিয়মগুলো ধাপে ধাপে মনে রাখলে আর কখনো বিভ্রান্তি হবে না।",
      },
      table: {
        caption: {
          en: "Complete Apostrophe Placement Matrix",
          bn: "অ্যাপস্ট্রফি ('s বনাম s') বসানোর সম্পূর্ণ ছক",
        },
        headers: [
          { en: "Noun Type", bn: "Noun-এর ধরন" },
          { en: "Rule", bn: "নিয়ম" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "Singular noun (not ending in -s)", bn: "সাধারণ একবচন Noun" },
            { en: "Add 's", bn: "শেষে 's যোগ হয়" },
            "the boy's bicycle · Riya's laptop · the dog's collar · the boss's office",
          ],
          [
            { en: "Singular noun ending in -s", bn: "-s দিয়ে শেষ হওয়া একবচন নাম" },
            {
              en: "Modern standard: add 's (James's). For classical/hissing names & 'sake' idioms: apostrophe only (')",
              bn: "আধুনিক নিয়মে 's বসে (James's)। তবে প্রাচীন/হিসহিসে নাম ও 'sake' বাগধারায় শুধু (') বসে",
            },
            "James's phone · Keats's (or Keats') odes · Socrates' wisdom · Jesus' teachings · for goodness' sake · for conscience' sake",
          ],
          [
            { en: "Plural noun ending in -s", bn: "-s দিয়ে শেষ হওয়া বহুবচন" },
            { en: "Add ONLY apostrophe (') after -s", bn: "-s এর পরে শুধু অ্যাপস্ট্রফি (') বসে" },
            "the boys' hostel · the girls' school · the teachers' lounge · my parents' house",
          ],
          [
            { en: "Irregular plural (NOT ending in -s)", bn: "-s ছাড়া অনিয়মিত বহুবচন" },
            { en: "Add 's (just like singular!)", bn: "একবচনের মতোই 's যোগ হয়" },
            "children's books · men's wear · women's college · people's choice · mice's tails",
          ],
          [
            { en: "Compound nouns & titles", bn: "যৌগিক শব্দ বা উপাধি" },
            { en: "Add 's to the VERY LAST word", bn: "একেবারে শেষের শব্দটির সাথে 's বসে" },
            "my sister-in-law's studio · the Prime Minister of India's speech · somebody else's bag",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "She studies at a girl's college and bought childrens' shoes.",
          correct: "She studies at a girls' college and bought children's shoes.",
          explanation: {
            en: "A college is for many girls (plural ending in -s → girls'), while 'children' is an irregular plural without -s (→ children's).",
            bn: "কলেজটি অনেক ছাত্রীর জন্য (বহুবচন girls + ' → girls'), আর 'children' অনিয়মিত বহুবচন বলে এর সাথে 's বসে (children's)।",
          },
        },
        {
          incorrect: "That is my brother's-in-law car.",
          correct: "That is my brother-in-law's car.",
          explanation: {
            en: "Contrast plural vs. possessive in compounds: plural adds -s to the head noun ('brothers-in-law'), while possessive ALWAYS attaches 's to the final word ('brother-in-law's').",
            bn: "পার্থক্য মনে রাখুন: বহুবচনে 'brothers-in-law', কিন্তু মালিকানায় 's সবসময় একেবারে শেষে বসে ('brother-in-law's')।",
          },
        },
      ],
    },
    {
      id: "living-vs-nonliving-of",
      heading: {
        en: "6. Living ('s) vs. Non-Living ('of') — Plus All 4 Exceptions",
        bn: "৬. প্রাণীর ক্ষেত্রে ('s) বনাম জড়বস্তুর ক্ষেত্রে ('of') ও ৪টি ব্যতিক্রম",
      },
      body: {
        en: "As a core rule, use 's for living beings (people and animals) and use 'of' for lifeless objects. However, standard English allows 's with non-living nouns in four specific situations: Time/Distance/Weight/Value, Personified ideas, Places/Organizations, and Fixed idioms.",
        bn: "মূল নিয়ম অনুযায়ী, মানুষ ও প্রাণীর মালিকানায় 's বসে, আর জড়বস্তুর ক্ষেত্রে 'of' বসে। তবে চারটি নির্দিষ্ট ব্যতিক্রমী ক্ষেত্রে জড়বস্তুর সাথেও 's ব্যবহার করা সম্পূর্ণ সঠিক:",
      },
      formula: "Living: Riya's pen  |  Non-living: the leg of the table (NOT 'the table's leg')",
      table: {
        caption: {
          en: "When Non-Living Nouns CAN Take 's",
          bn: "কোন ৪টি ক্ষেত্রে জড়বস্তুর সাথেও 's বসে",
        },
        headers: [
          { en: "Exception Category", bn: "ব্যতিক্রমী শ্রেণি" },
          { en: "Correct Examples", bn: "সঠিক উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Time, Distance, Weight & Value", bn: "১. সময়, দূরত্ব, ওজন ও মূল্য" },
            "a day's work · two weeks' holiday · today's newspaper · ten minutes' walk · at a stone's throw · a kilogram's weight · a rupee's worth",
          ],
          [
            { en: "2. Personified Objects & Ideas", bn: "২. ব্যক্তিত্বারোপিত ভাব বা প্রকৃতি" },
            "Nature's laws · Fortune's favorite · at duty's call · at death's door · Sorrow's tears",
          ],
          [
            { en: "3. Countries, Cities, Institutions & Celestial Bodies", bn: "৩. দেশ, শহর, প্রতিষ্ঠান ও মহাজাগতিক বস্তু" },
            "India's economy · Kolkata's heritage · the company's policy · the court's verdict · the sun's rays · the earth's surface",
          ],
          [
            { en: "4. Fixed Traditional Idioms", bn: "৪. প্রচলিত বাগধারা" },
            "at arm's length · at one's wit's end · to one's heart's content · for heaven's sake · at a razor's edge · out of harm's way",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "The chair's leg is broken, and the house's roof is leaking.",
          correct: "The leg of the chair is broken, and the roof of the house is leaking.",
          explanation: {
            en: "Chairs and houses are ordinary non-living objects—express possession with 'of'.",
            bn: "চেয়ার ও বাড়ি সাধারণ জড়বস্তু, তাই এদের ক্ষেত্রে 's নয় বরং 'of' ব্যবহার করতে হয়।",
          },
        },
      ],
    },
    {
      id: "advanced-possessive-rules",
      heading: {
        en: "7. Advanced Possessive Mastery: Joint vs. Separate, Double & Elliptical Possessives",
        bn: "৭. উচ্চতর নিয়ম: যৌথ বনাম পৃথক মালিকানা, Double ও Elliptical Possessive",
      },
      body: {
        en: "Four high-level possessive structures frequently appear in real writing and competitive exams: distinguishing shared vs. individual ownership, using the Double Possessive ('of + 's'), omitting well-known places after 's, and avoiding clumsy stacked apostrophes.",
        bn: "উচ্চতর লেখালেখি ও পরীক্ষায় মালিকানার এই ৪টি সূক্ষ্ম নিয়ম বারবার আসে—যৌথ বনাম আলাদা মালিকানা, Double Possessive, স্থান উহ্য রাখা (Elliptical) এবং পরপর দুটি 's বর্জন করা।",
      },
      table: {
        caption: {
          en: "Advanced Possessive Structures Explained",
          bn: "মালিকানার উচ্চতর নিয়মসমূহ",
        },
        headers: [
          { en: "Structure", bn: "গঠন" },
          { en: "Example & Exact Meaning", bn: "উদাহরণ ও সঠিক অর্থ" },
        ],
        rows: [
          [
            { en: "Joint (Shared) Possession", bn: "যৌথ মালিকানা" },
            {
              en: "Rohan and Kabir's café is busy. ('s ONLY on the last name → they co-own ONE café together.)",
              bn: "শুধু শেষ নামের সাথে 's → রোহন ও কবিরের যৌথভাবে একটিই ক্যাফে।",
            },
          ],
          [
            { en: "Separate Possession", bn: "পৃথক মালিকানা" },
            {
              en: "Rohan's and Kabir's cafés are busy. ('s on EACH name → Rohan has his own café, and Kabir has his own.)",
              bn: "প্রতিটি নামের সাথে 's → রোহনের আলাদা ক্যাফে এবং কবিরের আলাদা ক্যাফে।",
            },
          ],
          [
            { en: "Double Possessive (of + 's / possessive pronoun)", bn: "Double Possessive (অনেকের মধ্যে একজন)" },
            {
              en: "'a friend of my father's' (= one of my father's friends). Contrast: 'a portrait of Riya' (shows Riya's face) vs. 'a portrait of Riya's' (a portrait owned or painted by Riya).",
              bn: "'a friend of my father's' = আমার বাবার অনেক বন্ধুর মধ্যে একজন। পার্থক্য: 'a photo of Riya' (রিয়ার নিজের ছবি) বনাম 'a photo of Riya's' (রিয়ার সংগ্রহে থাকা বা তোলা কোনো ছবি)।",
            },
          ],
          [
            { en: "Elliptical (Local) Possessive", bn: "স্থান উহ্য রাখা (বাড়ি/দোকান/ক্লিনিক)" },
            {
              en: "We had dinner at my uncle's (= uncle's house). · She is at the dentist's (= clinic). · Pick up bread from the baker's (= shop). · St. Paul's (= Cathedral).",
              bn: "বাড়ি, দোকান, ক্লিনিক বা গির্জা স্পষ্ট বোঝা গেলে শেষের Noun-টি বাদ দেওয়া যায়: at my uncle's, at the doctor's, at the chemist's।",
            },
          ],
          [
            { en: "Possessive Before a Gerund (-ing)", bn: "Gerund-এর আগে Possessive" },
            {
              en: "Formal: I appreciated Riya's helping us. / Do you mind my opening the window?",
              bn: "ফর্মাল ইংরেজিতে Gerund (-ing Noun)-এর আগে Possessive বসে: Riya's helping, my opening।",
            },
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "My sister's husband's car's battery died.",
          correct: "The battery of my sister's husband's car died. (Better: The battery in my brother-in-law's car died.)",
          explanation: {
            en: "Avoid chaining consecutive 's possessives (sequential possessives)—rewrite with 'of' or simplify the noun phrase.",
            bn: "পরপর একাধিক 's (sequential possessive) ব্যবহার করা অশুদ্ধ ও শ্রুতিকটু; 'of' দিয়ে সাজিয়ে লিখুন।",
          },
        },
        {
          incorrect: "Each other's notebooks' covers were torn.",
          correct: "The covers of each other's notebooks were torn.",
          explanation: {
            en: "Reciprocal pronouns ('each other's', 'one another's') can take 's, while the non-living 'covers of ...' uses 'of'.",
            bn: "'Each other's' সঠিক, তবে জড়বস্তু 'covers' বোঝাতে 'of' ব্যবহার করতে হবে।",
          },
        },
      ],
    },
  ],
  drill: [
    {
      id: "l06-q1",
      prompt: {
        en: "Which option lists the correct feminine forms of 'drake', 'ram', and 'fox'?",
        bn: "'Drake', 'ram' এবং 'fox'-এর সঠিক স্ত্রীলিঙ্গ কোন সারিটি?",
      },
      options: [
        "duck, ewe, vixen",
        "goose, doe, vixen",
        "duck, hind, mare",
        "hen, ewe, sow",
      ],
      correctIndex: 0,
      explanation: {
        en: "drake → duck, ram → ewe, and fox → vixen.",
        bn: "সঠিক জোড়াগুলো হলো: drake → duck, ram → ewe, এবং fox → vixen।",
      },
    },
    {
      id: "l06-q2",
      prompt: {
        en: "What gender are the nouns 'cousin', 'doctor', and 'neighbor'?",
        bn: "'Cousin', 'doctor' এবং 'neighbor' — এই শব্দগুলো কোন Gender?",
      },
      options: [
        "Masculine Gender",
        "Feminine Gender",
        "Common Gender",
        "Neuter Gender",
      ],
      correctIndex: 2,
      explanation: {
        en: "All three can refer to either a male or a female person, making them Common Gender nouns.",
        bn: "এই তিনটি শব্দই পুরুষ ও স্ত্রী উভয়ের ক্ষেত্রে প্রযোজ্য, তাই এগুলো Common Gender (উভয়লিঙ্গ)।",
      },
    },
    {
      id: "l06-q3",
      prompt: {
        en: "In 'Priya, please hand me that folder', what case is the noun 'Priya'?",
        bn: "'Priya, please hand me that folder.' — এখানে 'Priya' কোন Case?",
      },
      options: [
        "Nominative Case",
        "Objective (Accusative) Case",
        "Vocative Case (Nominative of Address)",
        "Possessive Case",
      ],
      correctIndex: 2,
      explanation: {
        en: "Because Priya is being directly addressed and set off by a comma, it is in the Vocative Case.",
        bn: "এখানে প্রিয়াকে সরাসরি সম্বোধন করে ডাকা হয়েছে এবং কমা দিয়ে আলাদা করা হয়েছে, তাই এটি Vocative Case।",
      },
    },
    {
      id: "l06-q4",
      prompt: {
        en: "In 'The teacher gave Rohan a medal', what case is 'Rohan'?",
        bn: "'The teacher gave Rohan a medal.' — এখানে 'Rohan' কোন Case?",
      },
      options: [
        "Nominative Case",
        "Objective — Dative (Indirect Object)",
        "Vocative Case",
        "Possessive Case",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Rohan' is the recipient (Indirect Object), which falls under the Objective (Dative) Case.",
        bn: "'Rohan' এখানে গৌণ কর্ম বা প্রাপক (Indirect Object), যা Objective (Dative) Case-এর অন্তর্গত।",
      },
    },
    {
      id: "l06-q5",
      prompt: {
        en: "Choose the sentence with completely correct apostrophe placement:",
        bn: "কোন বাক্যটিতে অ্যাপস্ট্রফির ব্যবহার সম্পূর্ণ সঠিক?",
      },
      options: [
        "The boy's hostel and the womens' wing were renovated.",
        "The boys' hostel and the women's wing were renovated.",
        "The boys's hostel and the womens' wing were renovated.",
        "The boy's hostel and the women's' wing were renovated.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Regular plural ending in -s takes apostrophe only ('boys''), while irregular plural without -s takes 's ('women's').",
        bn: "নিয়মিত বহুবচন ('boys')-এর পরে শুধু (') বসে ('boys''), আর অনিয়মিত বহুবচন ('women')-এর সাথে 's বসে ('women's')।",
      },
    },
    {
      id: "l06-q6",
      prompt: {
        en: "Which phrase correctly expresses possession for a compound noun?",
        bn: "যৌগিক বিশেষ্যের (Compound Noun) সঠিক মালিকানা রূপ কোনটি?",
      },
      options: [
        "my father's-in-law advice",
        "my father-in-law's advice",
        "my fathers-in-law' advice",
        "my father-in'-laws advice",
      ],
      correctIndex: 1,
      explanation: {
        en: "In possessive compounds, attach 's to the final word: 'my father-in-law's advice'.",
        bn: "Compound Noun-এর Possessive-এ সবসময় একেবারে শেষের শব্দের সাথে 's বসে: 'my father-in-law's advice'।",
      },
    },
    {
      id: "l06-q7",
      prompt: {
        en: "Which sentence uses 's correctly with a non-living noun?",
        bn: "কোন বাক্যটিতে জড়বস্তু বা সময়ের সাথে 's-এর ব্যবহার সম্পূর্ণ সঠিক?",
      },
      options: [
        "The table's surface needs polish.",
        "The book's cover is torn.",
        "She took two weeks' leave after a hard day's work.",
        "The car's wheel's bolt is loose.",
      ],
      correctIndex: 2,
      explanation: {
        en: "Expressions of time ('two weeks' leave', 'a day's work') are standard exceptions that take 's / s'. Ordinary objects ('table', 'book') take 'of'.",
        bn: "সময় ও দূরত্বের ক্ষেত্রে ('two weeks' leave', 'a day's work') অ্যাপস্ট্রফি বসে; সাধারণ জড়বস্তুতে 'of' ব্যবহার হয়।",
      },
    },
    {
      id: "l06-q8",
      prompt: {
        en: "What is the difference between 'Ananya and Meera's studio' and 'Ananya's and Meera's studios'?",
        bn: "'Ananya and Meera's studio' এবং 'Ananya's and Meera's studios'-এর মধ্যে পার্থক্য কী?",
      },
      options: [
        "Both mean exactly the same thing",
        "The first means one shared studio; the second means two separate studios",
        "The first is grammatically incorrect",
        "The second means one shared studio",
      ],
      correctIndex: 1,
      explanation: {
        en: "One 's on the second name signals joint ownership; 's on each name signals separate ownership.",
        bn: "শুধু শেষ নামে 's থাকলে যৌথ মালিকানা (একটি স্টুডিও), আর দুটো নামেই 's থাকলে পৃথক মালিকানা (দুটি আলাদা স্টুডিও) বোঝায়।",
      },
    },
    {
      id: "l06-q9",
      prompt: {
        en: "What does 'a painting of Tagore's' mean (Double Possessive)?",
        bn: "'A painting of Tagore's' (Double Possessive)-এর সঠিক অর্থ কী?",
      },
      options: [
        "A painting showing Tagore's face",
        "One of the paintings painted or owned by Tagore",
        "A painting sold to Tagore's school",
        "A grammatical error",
      ],
      correctIndex: 1,
      explanation: {
        en: "'A painting of Tagore' depicts Tagore himself, whereas 'a painting of Tagore's' means one of the paintings created or owned by him.",
        bn: "'A painting of Tagore' মানে ঠাকুরের প্রতিকৃতি; আর 'a painting of Tagore's' মানে তাঁর আঁকা বা সংগ্রহে থাকা ছবিগুলোর একটি।",
      },
    },
    {
      id: "l06-q10",
      prompt: {
        en: "In 'We picked up fresh bread at the baker's', why is there no noun after 'baker's'?",
        bn: "'We picked up fresh bread at the baker's.' — এখানে 'baker's'-এর পরে কোনো Noun নেই কেন?",
      },
      options: [
        "Because 'baker's' is plural",
        "Because 'shop' is understood and omitted (Elliptical Possessive)",
        "Because 'baker' is an adverb",
        "It is a typo",
      ],
      correctIndex: 1,
      explanation: {
        en: "Words like 'shop', 'house', 'clinic', or 'church' are routinely omitted after a possessive when clear from context ('at the baker's [shop]').",
        bn: "প্রসঙ্গ থেকে স্পষ্ট হলে দোকান, বাড়ি বা ক্লিনিক ('shop/house/clinic') উহ্য রাখা হয়—একে Elliptical Possessive বলে।",
      },
    },
  ],
};
