import { LessonContent } from "../types";

export const lesson07: LessonContent = {
  number: "07",
  slug: "pronouns-and-person",
  stage: "stage-1",
  cefr: "A1",
  readTime: "17 min read",
  title: {
    en: "Pronouns & Person (All 9 Types)",
    bn: "সর্বনাম (Pronoun) ও পুরুষ",
  },
  subtitle: {
    en: "Master all nine classes of English pronouns, the 1st/2nd/3rd Person system, the 231 & 123 ordering rules, exact subject/object case, and error-free pronoun–antecedent agreement.",
    bn: "ইংরেজির ৯ প্রকার সর্বনাম, পুরুষ (Person)-এর পূর্ণ ছক, ২৩১ ও ১২৩ ক্রমের নিয়ম, Subject-Object Case-এর সঠিক ব্যবহার এবং Antecedent-এর সামঞ্জস্য সম্পূর্ণভাবে শিখুন।",
  },
  sections: [
    {
      id: "antecedent-and-person-chart",
      heading: {
        en: "1. Antecedent, Grammatical Person & The Master Personal Pronoun Chart",
        bn: "১. পূর্বপদ (Antecedent), পুরুষ (Person) ও Personal Pronoun-এর সম্পূর্ণ ছক",
      },
      body: {
        en: "A Pronoun replaces a noun (called its Antecedent) so we do not repeat the same name awkwardly. Personal Pronouns are organized by Person (who is speaking, spoken to, or spoken about), Number (singular/plural), Gender (he/she/it), and Case (subject, object, possessive, reflexive).",
        bn: "বাক্যে একই Noun-এর পুনরাবৃত্তি এড়াতে তার পরিবর্তে যে শব্দ বসে তাকে Pronoun (সর্বনাম) বলে—আর যে Noun-টির বদলে এটি বসে তাকে Antecedent বলে। Personal Pronoun-কে পুরুষ (Person), বচন, লিঙ্গ ও কারক (Case) অনুযায়ী সাজানো হয়।",
      },
      table: {
        caption: {
          en: "Master Personal Pronoun Matrix (All 5 Forms)",
          bn: "Personal Pronoun-এর ৫টি রূপের সম্পূর্ণ ছক",
        },
        headers: [
          { en: "Person & Number", bn: "পুরুষ ও বচন" },
          { en: "Subject", bn: "কর্তা (Subject)" },
          { en: "Object", bn: "কর্ম (Object)" },
          { en: "Possessive Determiner (+ Noun)", bn: "Possessive Adjective (+ Noun)" },
          { en: "Possessive Pronoun (Alone)", bn: "Possessive Pronoun (স্বাধীন)" },
          { en: "Reflexive / Emphatic", bn: "আত্মবাচক" },
        ],
        rows: [
          [{ en: "1st Singular (Speaker)", bn: "উত্তম পুরুষ (একবচন)" }, "I", "me", "my", "mine", "myself"],
          [{ en: "1st Plural", bn: "উত্তম পুরুষ (বহুবচন)" }, "we", "us", "our", "ours", "ourselves"],
          [{ en: "2nd Singular / Plural (Listener)", bn: "মধ্যম পুরুষ (এক/বহু)" }, "you", "you", "your", "yours", "yourself / yourselves"],
          [{ en: "3rd Singular (Male)", bn: "নাম/প্রথম পুরুষ (পুং)" }, "he", "him", "his", "his", "himself"],
          [{ en: "3rd Singular (Female)", bn: "নাম/প্রথম পুরুষ (স্ত্রী)" }, "she", "her", "her", "hers", "herself"],
          [{ en: "3rd Singular (Thing/Animal)", bn: "নাম/প্রথম পুরুষ (জড়/প্রাণী)" }, "it", "it", "its", "—", "itself"],
          [{ en: "3rd Plural (All / Neutral)", bn: "নাম/প্রথম পুরুষ (বহুবচন)" }, "they", "them", "their", "theirs", "themselves"],
        ],
      },
      comparisons: [
        {
          incorrect: "This seat is your's, and the company updated it's rules.",
          correct: "This seat is yours, and the company updated its rules.",
          explanation: {
            en: "Possessive pronouns and determiners (yours, hers, ours, theirs, its) NEVER take an apostrophe. 'It's' always means 'it is' or 'it has'.",
            bn: "Possessive Pronoun বা Determiner (yours, hers, ours, theirs, its)-এ কখনো অ্যাপস্ট্রফি বসে না। 'It's' মানে সবসময় 'it is' বা 'it has'।",
          },
        },
        {
          incorrect: "This is mine notebook, and that pen is your.",
          correct: "This is my notebook, and that pen is yours.",
          explanation: {
            en: "Before a noun, use a Possessive Determiner ('my notebook'). Standing alone without a noun, use a Possessive Pronoun ('yours' = your pen).",
            bn: "Noun-এর আগে বসে Possessive Determiner ('my notebook'), আর Noun ছাড়া একা বসে Possessive Pronoun ('yours')।",
          },
        },
      ],
      note: {
        en: "Important Bengali–English Note: In English, 1st Person = Speaker (I, We), 2nd Person = Listener (You), 3rd Person = Everyone/Everything else (He, She, It, They, any Noun). Do not confuse English '1st Person' with Bengali 'প্রথম পুরুষ' (which actually corresponds to English 3rd Person!).",
        bn: "গুরুত্বপূর্ণ সতর্কতা: বাংলা ব্যাকরণে উত্তম পুরুষ = English 1st Person (I, We), মধ্যম পুরুষ = 2nd Person (You), আর বাংলায় যাকে 'প্রথম পুরুষ' বা 'নাম পুরুষ' বলা হয়, ইংরেজিতে সেটিই হলো 3rd Person (He, She, It, They এবং যেকোনো Noun)।",
      },
    },
    {
      id: "pronoun-order-and-case",
      heading: {
        en: "2. Pronoun Order (231 & 123 Rules) & Exact Case Rules",
        bn: "২. একাধিক Pronoun-এর ক্রম (২৩১ ও ১২৩ নিয়ম) এবং সঠিক Case",
      },
      body: {
        en: "When two or three personal pronouns appear together, English follows politeness-based ordering (the 231 and 123 rules). Equally important is choosing Subject vs. Object case accurately after prepositions, 'let', 'than/as', and compound subjects/objects.",
        bn: "একই বাক্যে একাধিক Personal Pronoun একসাথে বসলে ভদ্রতা ও অর্থ অনুযায়ী নির্দিষ্ট ক্রম (২৩১ ও ১২৩ নিয়ম) মানতে হয়। পাশাপাশি Preposition, 'let' এবং 'than/as'-এর পরে Subject নাকি Object রূপ বসবে তা নিখুঁতভাবে জানা জরুরি।",
      },
      formula: "Normal / Positive (Singular): 2 → 3 → 1 (You, he, and I)   |   Guilt / Mistake OR All Plural: 1 → 2 → 3 (I, you, and he / We, you, and they)",
      table: {
        caption: {
          en: "Pronoun Ordering & Case Precision Rules",
          bn: "Pronoun সাজানোর ক্রম ও Case-এর সূক্ষ্ম নিয়ম",
        },
        headers: [
          { en: "Rule", bn: "নিয়ম" },
          { en: "Pattern & Examples", bn: "গঠন ও উদাহরণ" },
        ],
        rows: [
          [
            { en: "231 Rule (Normal / Good Sense)", bn: "২৩১ নিয়ম (সাধারণ বা ভালো কাজে)" },
            "You, he, and I will launch the site. · You and I are partners. · She and I studied together.",
          ],
          [
            { en: "123 Rule (Confessing a Fault / Plural)", bn: "১২৩ নিয়ম (দোষ স্বীকারে বা বহুবচনে)" },
            "I, you, and he broke the window. (admitting blame) · We, you, and they must cooperate. (all plural)",
          ],
          [
            { en: "After Prepositions & 'Let'", bn: "Preposition ও 'Let'-এর পরে" },
            {
              en: "ALWAYS Object Case: between you and me · except him · besides her · Let him and me try.",
              bn: "সবসময় Object রূপ বসে: between you and me, except him, Let her and me go।",
            },
          ],
          [
            { en: "After 'than' and 'as' (Comparisons)", bn: "'than' ও 'as'-এর পরে তুলনায়" },
            {
              en: "Match the hidden verb! Subject comparison: 'She is faster than I (am).' Object comparison: 'He trusts Riya more than (he trusts) me.' (In casual speech, 'faster than me' is common, but formal exams expect 'than I'.)",
              bn: "উহ্য Verb ধরে মিলান: Subject-এর তুলনায় 'than I (am)', আর Object-এর তুলনায় 'than me'। ফর্মাল পরীক্ষায় 'She is taller than I' সঠিক ধরা হয়।",
            },
          ],
          [
            { en: "After 'It is / It was'", bn: "'It is / It was'-এর পরে" },
            {
              en: "Formal / Exam English: 'It was he who called.' / 'It is I.' Everyday spoken English: 'It's me.'",
              bn: "ফর্মাল ও পরীক্ষার ইংরেজিতে Subject রূপ ('It was he who called'), আর সাধারণ কথ্য ইংরেজিতে 'It's me' ব্যবহৃত হয়।",
            },
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Me and Riya submitted the form, and the teacher praised Riya and I.",
          correct: "Riya and I submitted the form, and the teacher praised Riya and me.",
          explanation: {
            en: "Quick Drop Test: Remove 'Riya and'. You say 'I submitted the form' (subject) and 'the teacher praised me' (object).",
            bn: "সহজ পরীক্ষা: 'Riya and' বাদ দিয়ে পড়ুন—'I submitted' (Subject) এবং 'praised me' (Object) সঠিক শোনায়।",
          },
        },
        {
          incorrect: "Keep this secret strictly between you and I.",
          correct: "Keep this secret strictly between you and me.",
          explanation: {
            en: "'Between' is a preposition, so both pronouns following it must be in the Object Case ('you' and 'me').",
            bn: "'Between' একটি Preposition, তাই এর পরে সবসময় Object Pronoun ('me', 'him', 'us') বসে।",
          },
        },
      ],
    },
    {
      id: "reflexive-vs-emphatic",
      heading: {
        en: "3. Reflexive vs. Emphatic (Intensive) Pronouns",
        bn: "৩. Reflexive (আত্মবাচক) বনাম Emphatic (জোরপ্রদানকারী) Pronoun",
      },
      body: {
        en: "Both types share the exact same '-self / -selves' forms (myself, yourself, himself, herself, itself, ourselves, yourselves, themselves), but they behave very differently. A Reflexive Pronoun acts as the object when the doer and receiver are the SAME person—removing it breaks the sentence. An Emphatic Pronoun simply adds stress ('personally / alone')—removing it leaves the sentence completely grammatical.",
        bn: "Reflexive ও Emphatic Pronoun-এর রূপ একই (-self / -selves), কিন্তু কাজ ভিন্ন। Reflexive Pronoun তখনই বসে যখন কর্তা (Subject) ও কর্ম (Object) একই ব্যক্তি হয়—এটি বাদ দিলে বাক্য অসম্পূর্ণ হয়ে যায়। আর Emphatic Pronoun শুধু জোর দেওয়ার জন্য বসে—এটি বাদ দিলেও বাক্য সম্পূর্ণ ঠিক থাকে।",
      },
      examples: [
        { en: "Reflexive (essential object): She taught herself TypeScript. / He blamed himself.", bn: "Reflexive (বাদ দেওয়া যাবে না): সে নিজেকে TypeScript শিখিয়েছে।" },
        { en: "Emphatic (optional stress): The principal himself handed out the awards. / I baked this cake myself.", bn: "Emphatic (বাদ দিলেও বাক্য ঠিক থাকে): অধ্যক্ষ নিজেই পুরস্কারগুলো দিলেন।" },
        { en: "Idiom 'by + reflexive' (= alone / without help): He repaired the bicycle by himself.", bn: "'by myself/himself' = একা একা বা কারো সাহায্য ছাড়াই।" },
      ],
      table: {
        caption: {
          en: "High-Frequency Verb Rules with Reflexive Pronouns",
          bn: "Reflexive Pronoun নিয়ে পরীক্ষার সবচেয়ে গুরুত্বপূর্ণ Verb নিয়ম",
        },
        headers: [
          { en: "Group", bn: "শ্রেণি" },
          { en: "Verbs", bn: "Verb তালিকা" },
          { en: "Rule & Example", bn: "নিয়ম ও উদাহরণ" },
        ],
        rows: [
          [
            { en: "Verbs REQUIRING a Reflexive (when no other object exists)", bn: "যেসব Verb-এ Object না থাকলে Reflexive আবশ্যিক" },
            "avail (of), pride (on), absent (from), enjoy, exert, resign, acquit, adapt, avenge, reconcile",
            "We enjoyed ourselves at the fair. (vs. We enjoyed the music.) · She availed herself of the scholarship. · He absented himself from class.",
          ],
          [
            { en: "Verbs that do NOT normally take a Reflexive", bn: "যেসব Verb-এর সাথে সাধারণত Reflexive বসে না" },
            "keep, stop, turn, qualify, bathe, move, rest, hide, relax, concentrate, feel, shave, wash (everyday routine)",
            "Keep away from fire. (NOT 'Keep yourself away') · She qualified for the finals. (NOT 'qualified herself')",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Myself is Suman, and please email the invoice to myself.",
          correct: "I am Suman (or: My name is Suman), and please email the invoice to me.",
          explanation: {
            en: "A reflexive pronoun can NEVER be the sole subject of a sentence, and cannot replace 'me' when the subject ('you') is a different person.",
            bn: "Reflexive Pronoun কখনো একা Subject হতে পারে না ('Myself is...' ভুল), এবং Subject ভিন্ন ব্যক্তি হলে 'me'-এর বদলে 'myself' বসে না।",
          },
        },
      ],
    },
    {
      id: "demonstrative-distributive-reciprocal",
      heading: {
        en: "4. Demonstrative, Distributive & Reciprocal Pronouns",
        bn: "৪. Demonstrative (নির্দেশক), Distributive (বণ্টনমূলক) ও Reciprocal (পারস্পরিক) Pronoun",
      },
      body: {
        en: "These three compact pronoun groups point to items in space/time, refer to members one by one, and express mutual two-way actions.",
        bn: "এই তিনটি শ্রেণির সর্বনাম কাছে বা দূরের জিনিস নির্দেশ করে, দলের প্রত্যেককে আলাদাভাবে বোঝায় এবং পারস্পরিক ক্রিয়া প্রকাশ করে।",
      },
      table: {
        caption: {
          en: "Demonstrative, Distributive & Reciprocal Rules",
          bn: "Demonstrative, Distributive ও Reciprocal-এর সম্পূর্ণ নিয়ম",
        },
        headers: [
          { en: "Type", bn: "ধরন" },
          { en: "Words", bn: "শব্দসমূহ" },
          { en: "Core Rules & Examples", bn: "মূল নিয়ম ও উদাহরণ" },
        ],
        rows: [
          [
            { en: "4. Demonstrative Pronoun", bn: "নির্দেশক সর্বনাম" },
            "this, that (singular) · these, those (plural) · such",
            {
              en: "Near: this/these. Far: that/those. Replaces repeated nouns in comparisons: 'The climate of Darjeeling is cooler than that of Kolkata.' / 'The streets of Delhi are wider than those of old towns.'",
              bn: "কাছের জিনিসে this/these, দূরের জিনিসে that/those। তুলনায় পুনরাবৃত্তি এড়াতে একবচনে 'that of' এবং বহুবচনে 'those of' বসে।",
            },
          ],
          [
            { en: "5. Distributive Pronoun", bn: "বণ্টনমূলক সর্বনাম" },
            "each, either, neither",
            {
              en: "ALWAYS singular verb + singular pronoun! 'Each of the players has a jersey.' Use 'either/neither' strictly for TWO; use 'any/none' for THREE or more.",
              bn: "সর্বদা একবচন Verb নেয়। দুটি হলে 'either/neither', আর তিন বা ততোধিক হলে 'any/none' বসে।",
            },
          ],
          [
            { en: "6. Reciprocal Pronoun", bn: "পারস্পরিক সর্বনাম" },
            "each other, one another",
            {
              en: "Express mutual action. Traditional & exam rule: 'each other' for TWO ('The two sisters help each other'), 'one another' for MORE THAN TWO ('The teammates congratulated one another'). Possessive: each other's / one another's.",
              bn: "দুজনের মধ্যে পারস্পরিক কাজে 'each other' এবং দুজনের বেশি হলে 'one another' ব্যবহৃত হয়। মালিকানায়: each other's, one another's।",
            },
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "The roads of Chandigarh are cleaner than Kolkata.",
          correct: "The roads of Chandigarh are cleaner than those of Kolkata.",
          explanation: {
            en: "You cannot compare 'roads' directly to a 'city'. Insert 'those of' (plural) to mean 'the roads of Kolkata'.",
            bn: "রাস্তার সাথে শহরের তুলনা অযৌক্তিক; বহুবচন 'roads'-এর বদলে 'those of Kolkata' বসাতে হবে।",
          },
        },
        {
          incorrect: "Neither of the three applicants have arrived.",
          correct: "None of the three applicants has arrived. (or for two: Neither of the two applicants has arrived.)",
          explanation: {
            en: "Use 'neither' strictly for two items (with a singular verb), and 'none' for three or more.",
            bn: "দুটির বেশি হলে 'neither' নয়, 'none' বসে; আর 'neither of' সবসময় একবচন Verb নেয়।",
          },
        },
      ],
      note: {
        en: "Pronoun vs. Determiner Test: Standing alone = Pronoun ('This is bright' / 'Each received a badge'). Directly before a noun = Determiner/Adjective ('This lamp is bright' / 'Each student received a badge').",
        bn: "Pronoun বনাম Determiner চেনার উপায়: একা বসলে Pronoun ('This is my book'), আর Noun-এর ঠিক আগে বসলে Determiner/Adjective ('This book is mine')।",
      },
    },
    {
      id: "indefinite-pronouns",
      heading: {
        en: "5. Indefinite Pronouns & The 'One → One's' Consistency Rule",
        bn: "৫. Indefinite Pronoun (অনির্দিষ্ট সর্বনাম) ও 'One'-এর নিয়ম",
      },
      body: {
        en: "Indefinite Pronouns refer to people or things in a general, unspecified way. Their biggest grammar trap is Verb Agreement—knowing which ones are strictly singular, strictly plural, or flexible based on the noun that follows.",
        bn: "যেসব সর্বনাম নির্দিষ্ট কোনো ব্যক্তি বা বস্তুকে না বুঝিয়ে সাধারণভাবে বোঝায়, তাদের Indefinite Pronoun বলে। এদের ক্ষেত্রে কোনটি একবচন আর কোনটি বহুবচন Verb নেয় তা জানা অত্যন্ত জরুরি।",
      },
      table: {
        caption: {
          en: "Verb Agreement with Indefinite Pronouns",
          bn: "Indefinite Pronoun-এর বচন ও Verb-এর নিয়ম",
        },
        headers: [
          { en: "Category", bn: "শ্রেণি" },
          { en: "Pronouns", bn: "সর্বনামসমূহ" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "Always SINGULAR", bn: "সর্বদা একবচন" },
            "everyone, everybody, everything · someone, somebody, something · anyone, anybody, anything · no one, nobody, nothing · one, another, much, little",
            "Everybody knows the answer. · Something is missing. · Nobody was late.",
          ],
          [
            { en: "Always PLURAL", bn: "সর্বদা বহুবচন" },
            "both, few, many, several, others",
            "Both were invited. · Several have already registered. · Few know the real story.",
          ],
          [
            { en: "Flexible (SANAM Rule)", bn: "প্রসঙ্গভেদে একবচন বা বহুবচন" },
            "Some, Any, None, All, Most (+ of + noun)",
            "All of the water is clean (uncountable → singular). · All of the bottles are clean (plural countable → plural).",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "One should always keep his promises.",
          correct: "One should always keep one's promises.",
          explanation: {
            en: "When generic 'one' (= any person) is the subject, keep using 'one / one's / oneself' consistently—do not switch to 'he/his'.",
            bn: "Subject হিসেবে সাধারণ অর্থে 'One' বসলে এর Possessive হিসেবে 'his/her' নয়, সবসময় 'one's' এবং Reflexive হিসেবে 'oneself' বসে।",
          },
        },
        {
          incorrect: "I didn't see nobody in the corridor.",
          correct: "I didn't see anybody in the corridor. (or: I saw nobody in the corridor.)",
          explanation: {
            en: "Avoid double negatives: use 'any-' pronouns in negative sentences and questions, and 'no-' pronouns with a positive verb.",
            bn: "ইংরেজিতে একই বাক্যে দুটি নেতিবাচক শব্দ (didn't + nobody) বসে না; না-বাচক Verb-এর সাথে 'anybody' ব্যবহার করুন।",
          },
        },
      ],
    },
    {
      id: "interrogative-and-relative",
      heading: {
        en: "6. Interrogative Pronouns & Relative Pronouns (Preview)",
        bn: "৬. Interrogative (প্রশ্নবোধক) ও Relative (সম্বন্ধবাচক) Pronoun",
      },
      body: {
        en: "The same 'Wh-' words do two completely different jobs. Interrogative Pronouns ask questions ('Who called?'). Relative Pronouns sit inside a statement to join a describing clause back to a noun ('The friend who called lives nearby'—covered in full depth in Lesson 38).",
        bn: "একই 'Wh-' শব্দগুলো দুটি আলাদা কাজ করে। প্রশ্ন করতে বসলে এরা Interrogative Pronoun ('Who called?')। আর বাক্যের মাঝে বসে পূর্ববর্তী Noun-এর সাথে আরেকটি ক্লজকে যুক্ত করলে এরা Relative Pronoun ('The man who called is my uncle')।",
      },
      table: {
        caption: {
          en: "Choosing Between Who, Whom, Whose, Which & What",
          bn: "Who, Whom, Whose, Which ও What-এর সঠিক পার্থক্য",
        },
        headers: [
          { en: "Pronoun", bn: "সর্বনাম" },
          { en: "Exact Use", bn: "সঠিক ব্যবহার" },
          { en: "Examples (Interrogative / Relative)", bn: "উদাহরণ" },
        ],
        rows: [
          [
            "who",
            { en: "People — SUBJECT (test: replace with he/she/they)", bn: "ব্যক্তির ক্ষেত্রে Subject (বদলে he/they বসে)" },
            "Who wrote this poem? / The girl who won is my cousin.",
          ],
          [
            "whom",
            { en: "People — OBJECT (test: replace with him/her/them)", bn: "ব্যক্তির ক্ষেত্রে Object (বদলে him/them বসে)" },
            "Whom did you invite? (or informal: Who did you invite?) / The mentor to whom I spoke helped me.",
          ],
          [
            "whose",
            { en: "Possession (never confuse with 'who's' = who is/has)", bn: "মালিকানা বোঝাতে ('who's' মানে who is)" },
            "Whose umbrella is this? / The author whose book won spoke today.",
          ],
          [
            "which",
            { en: "Selection from a LIMITED set (people or things in questions); things/animals in relative clauses", bn: "সীমিত সংখ্যার মধ্যে বাছাই করতে (প্রশ্নে); Relative-এ বস্তু/প্রাণীতে" },
            "Which of these two trains stops at Debra? / The laptop which I bought is fast.",
          ],
          [
            "what",
            { en: "Open/unlimited inquiry; as a relative pronoun means 'the thing(s) that' (no antecedent)", bn: "অনির্দিষ্ট সাধারণ প্রশ্ন; Relative হিসেবে অর্থ 'যা'" },
            "What happened? / Listen carefully to what (= the thing that) she says.",
          ],
          [
            "that",
            { en: "Relative pronoun for people, animals, or things in essential (defining) clauses", bn: "Relative Pronoun — ব্যক্তি, বস্তু ও প্রাণী সবার ক্ষেত্রেই বসে" },
            "This is the best book that I have ever read.",
          ],
        ],
      },
      note: {
        en: "The He/Him Test for Who vs. Whom: Answer the question mentally using 'he' or 'him'. If 'he' fits, use WHO ('He broke the cup' → Who broke the cup?). If 'him' fits, use WHOM ('You met him' → Whom did you meet?).",
        bn: "Who বনাম Whom চেনার সহজ পরীক্ষা: মনে মনে উত্তরটি 'he' বা 'him' দিয়ে ভাবুন। 'he' বসলে WHO, আর 'him' বসলে WHOM (যেমন: You called him → Whom did you call?)।",
      },
    },
    {
      id: "agreement-and-ambiguity",
      heading: {
        en: "7. Pronoun–Antecedent Agreement & Eliminating Ambiguity",
        bn: "৭. Antecedent-এর সাথে সামঞ্জস্য ও অস্পষ্টতা দূরীকরণ",
      },
      body: {
        en: "Every pronoun must agree with its antecedent in Number, Person, and Gender—and it must point clearly to ONE unmistakable noun. Ambiguous pronouns are one of the most common clarity problems in essays and emails.",
        bn: "প্রতিটি Pronoun-কে অবশ্যই তার পূর্ববর্তী Noun (Antecedent)-এর বচন, পুরুষ ও লিঙ্গের সাথে মিল রাখতে হবে এবং স্পষ্টভাবে একটি মাত্র Noun-কে নির্দেশ করতে হবে।",
      },
      examples: [
        { en: "With 'either...or / neither...nor', match the NEARER antecedent: Neither the teacher nor the students forgot their notebooks. / Neither the students nor the teacher forgot her notebook.", bn: "'Neither...nor' থাকলে কাছের Subject অনুযায়ী Pronoun বসে।" },
        { en: "Collective Noun (one unit → its) vs. Divided group (Noun of Multitude → their): The jury announced its verdict. / The jury were divided in their opinions.", bn: "একত্রে কাজ করলে 'its', আর সদস্যরা বিভক্ত হলে 'their' বসে।" },
        { en: "Modern Singular 'they' for unknown gender: Someone left their phone on the counter.", bn: "লিঙ্গ অজানা হলে আধুনিক ইংরেজিতে 'someone/everyone'-এর জন্য 'their' ব্যবহৃত হয়।" },
      ],
      comparisons: [
        {
          incorrect: "When Rohan met Kabir at the station, he smiled and handed him his bag.",
          correct: "When Rohan met Kabir at the station, Rohan smiled and handed Kabir his own bag.",
          explanation: {
            en: "Ambiguous Antecedent: With two male nouns, 'he', 'him', and 'his' could refer to either Rohan or Kabir. Repeat the name or restructure the sentence for crystal clarity.",
            bn: "অস্পষ্ট সর্বনাম: দুজন পুরুষের নাম থাকায় 'he' এবং 'his' কাকে বোঝাচ্ছে তা স্পষ্ট নয়। স্পষ্টতার জন্য নামটি পুনরায় উল্লেখ করুন।",
          },
        },
        {
          incorrect: "Each of the boys did their best in the chess match, and every girl brought their own notebook.",
          correct: "Each of the boys did his best in the chess match, and every girl brought her own notebook. (Note: For gender-neutral 'Everyone / Every citizen', singular 'their' is widely accepted in modern English.)",
          explanation: {
            en: "Know your context: when the group is explicitly all-male ('each of the boys') or all-female ('each of the girls'), always match with 'his' or 'her'.",
            bn: "দলের লিঙ্গ স্পষ্ট হলে ('each of the boys' বা 'each of the girls') অবশ্যই যথাক্রমে 'his' বা 'her' বসবে।",
          },
        },
      ],
    },
  ],
  drill: [
    {
      id: "l07-q1",
      prompt: {
        en: "Choose the sentence that follows the 231 Pronoun Order Rule correctly:",
        bn: "২৩১ (231) নিয়ম অনুযায়ী নিচের কোন বাক্যটি সঠিক?",
      },
      options: [
        "I, you, and he will organize the science fair.",
        "You, he, and I will organize the science fair.",
        "He, you, and I will organize the science fair.",
        "You, I, and he will organize the science fair.",
      ],
      correctIndex: 1,
      explanation: {
        en: "For normal/positive actions with singular pronouns, follow 2nd → 3rd → 1st Person: 'You, he, and I'.",
        bn: "সাধারণ বা ভালো কাজের ক্ষেত্রে একবচনে 2nd → 3rd → 1st (You, he, and I) ক্রম অনুসরণ করতে হয়।",
      },
    },
    {
      id: "l07-q2",
      prompt: {
        en: "Which order is correct when admitting a mistake: '___ must apologize for the delay.'?",
        bn: "ভুল বা দোষ স্বীকারের ক্ষেত্রে সঠিক ক্রম কোনটি?",
      },
      options: [
        "You, he, and I",
        "He, you, and I",
        "I, you, and he",
        "You, I, and he",
      ],
      correctIndex: 2,
      explanation: {
        en: "When confessing guilt or taking blame, put yourself first using the 123 rule: 'I, you, and he'.",
        bn: "দোষ স্বীকার করার সময় ভদ্রতা অনুযায়ী নিজেকে আগে রাখা হয় (১২৩ নিয়ম): 'I, you, and he'।",
      },
    },
    {
      id: "l07-q3",
      prompt: {
        en: "Fill in the blanks: 'Let ___ and ___ handle this task; keep it between ___ and ___.'",
        bn: "সঠিক Pronoun বেছে নিন: 'Let ___ and ___ handle this task; keep it between ___ and ___.'",
      },
      options: [
        "he / I / you / I",
        "him / me / you / me",
        "him / I / you / me",
        "he / me / you / I",
      ],
      correctIndex: 1,
      explanation: {
        en: "Both 'let' and the preposition 'between' require Object Pronouns ('him', 'me', 'you').",
        bn: "'Let' এবং Preposition 'between' উভয়ের পরেই Object Case ('him', 'me', 'you') বসে।",
      },
    },
    {
      id: "l07-q4",
      prompt: {
        en: "In 'The captain himself repaired the boat', what type of pronoun is 'himself'?",
        bn: "'The captain himself repaired the boat.' — এখানে 'himself' কোন ধরনের Pronoun?",
      },
      options: [
        "Reflexive Pronoun",
        "Emphatic (Intensive) Pronoun",
        "Reciprocal Pronoun",
        "Indefinite Pronoun",
      ],
      correctIndex: 1,
      explanation: {
        en: "Removing 'himself' leaves a complete sentence ('The captain repaired the boat'), proving it is Emphatic, not Reflexive.",
        bn: "'Himself' বাদ দিলেও বাক্য সম্পূর্ণ থাকে, তাই এটি কেবল জোর দেওয়ার জন্য বসা Emphatic Pronoun।",
      },
    },
    {
      id: "l07-q5",
      prompt: {
        en: "Which sentence uses the verb 'avail' correctly?",
        bn: "'Avail' Verb-টির সঠিক ব্যাকরণগত ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "You must avail this rare opportunity.",
        "You must avail of this rare opportunity.",
        "You must avail yourself of this rare opportunity.",
        "You must avail yourselves for this rare opportunity.",
      ],
      correctIndex: 2,
      explanation: {
        en: "'Avail' requires a reflexive pronoun followed by 'of': 'avail yourself of [something]'.",
        bn: "'Avail'-এর সাথে অবশ্যই একটি Reflexive Pronoun এবং পরে 'of' বসে: 'avail yourself of'।",
      },
    },
    {
      id: "l07-q6",
      prompt: {
        en: "Complete the comparison accurately: 'The mangoes of Malda are sweeter than ___ of other regions.'",
        bn: "সঠিক Demonstrative Pronoun বসিয়ে তুলনাটি সম্পূর্ণ করুন: 'The mangoes of Malda are sweeter than ___ of other regions.'",
      },
      options: ["that", "those", "this", "it"],
      correctIndex: 1,
      explanation: {
        en: "'Mangoes' is plural, so use the plural demonstrative pronoun 'those' (= the mangoes of other regions).",
        bn: "'Mangoes' বহুবচন হওয়ায় পুনরাবৃত্তি এড়াতে বহুবচন Demonstrative 'those' বসবে।",
      },
    },
    {
      id: "l07-q7",
      prompt: {
        en: "Choose the sentence that follows the 'One' consistency rule properly:",
        bn: "'One'-এর ধারাবাহিকতার নিয়ম অনুযায়ী কোন বাক্যটি সঠিক?",
      },
      options: [
        "One must respect his elders.",
        "One must respect their elders.",
        "One must respect one's elders.",
        "One must respect ones' elders.",
      ],
      correctIndex: 2,
      explanation: {
        en: "Generic 'One' pairs with the possessive 'one's' (with the apostrophe before the 's').",
        bn: "সাধারণ অর্থে Subject 'One' থাকলে তার Possessive সবসময় 'one's' হয়।",
      },
    },
    {
      id: "l07-q8",
      prompt: {
        en: "Fill in the blanks: 'The two neighbors respect ___, while the five teammates support ___.'",
        bn: "শূন্যস্থান পূরণ করুন: 'The two neighbors respect ___, while the five teammates support ___.'",
      },
      options: [
        "one another / each other",
        "each other / one another",
        "themselves / each other",
        "each others / one anothers",
      ],
      correctIndex: 1,
      explanation: {
        en: "Traditional standard grammar pairs 'each other' with two people and 'one another' with more than two.",
        bn: "দুজনের ক্ষেত্রে 'each other' এবং দুজনের বেশি হলে 'one another' ব্যবহৃত হয়।",
      },
    },
    {
      id: "l07-q9",
      prompt: {
        en: "Choose the right Interrogative Pronoun: '___ did the committee select for the award, and ___ is the taller of the two finalists?'",
        bn: "সঠিক Interrogative Pronoun বেছে নিন: '___ did the committee select for the award, and ___ is the taller of the two finalists?'",
      },
      options: [
        "Who / What",
        "Whom / Which",
        "Whose / Who",
        "Whom / What",
      ],
      correctIndex: 1,
      explanation: {
        en: "The committee selected HIM → 'Whom' (object). Choosing from a limited pair ('the two finalists') requires 'Which'.",
        bn: "প্রথমটি Object ('selected him') তাই 'Whom', আর দুজনের মধ্যে নির্দিষ্ট বাছাই বোঝাতে 'Which' বসে।",
      },
    },
    {
      id: "l07-q10",
      prompt: {
        en: "Which sentence is completely free of pronoun errors?",
        bn: "নিচের কোন বাক্যটিতে Pronoun-এর কোনো ভুল নেই?",
      },
      options: [
        "Each of the girls have submitted their essay.",
        "Neither of the two routes lead to the station.",
        "Neither the coach nor the players forgot their water bottles.",
        "That notebook on the shelf is her's.",
      ],
      correctIndex: 2,
      explanation: {
        en: "With 'neither...nor', the pronoun agrees with the nearer subject ('players' → 'their'). The others should be 'has/her', 'leads', and 'hers' (no apostrophe).",
        bn: "'Neither...nor' থাকলে কাছের Subject ('players') অনুযায়ী 'their' বসেছে। বাকিগুলোতে 'has/her', 'leads' এবং অ্যাপস্ট্রফি ছাড়া 'hers' হতো।",
      },
    },
  ],
};
