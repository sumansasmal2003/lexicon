import { LessonContent } from "../types";

export const lesson12: LessonContent = {
  number: "12",
  slug: "verbs-and-transitivity",
  stage: "stage-2",
  cefr: "A1–B1",
  readTime: "22 min read",
  title: {
    en: "Verbs — Action, Linking, Stative & Transitivity",
    bn: "ক্রিয়া (Verb) — ধরন, সকর্মক ও অকর্মক",
  },
  subtitle: {
    en: "Understand the engine of every English clause—finite vs. non-finite verbs, action vs. stative meaning shifts, linking verbs, full transitivity patterns, ergative & cognate verbs, and rise/raise or lie/lay pairs.",
    bn: "প্রতিটি ইংরেজি বাক্যের প্রাণশক্তি Verb সম্পূর্ণ শিখুন—সমাপিকা ও অসমাপিকা ক্রিয়া, Action বনাম Stative Verb, Linking Verb, সকর্মক-অকর্মক-দ্বিকর্মক ক্রিয়া, সমধাতুজ কর্ম এবং rise/raise ও lie/lay-এর সূক্ষ্ম পার্থক্যসহ।",
  },
  sections: [
    {
      id: "verb-master-taxonomy",
      heading: {
        en: "1. What Is a Verb? The Master Taxonomy (Main vs. Auxiliary & Finite vs. Non-Finite)",
        bn: "১. Verb কী? মূল শ্রেণিবিভাগ (Main বনাম Auxiliary এবং Finite বনাম Non-Finite)",
      },
      body: {
        en: "A Verb is the core word of the predicate that expresses an action (run, build), an event/occurrence (happen, rain), or a state of being/possession (be, seem, own). No standard English sentence can exist without a Finite Verb. Before studying tenses, view the entire English verb family along two major axes: Role (Main vs. Auxiliary) and Tense-Control (Finite vs. Non-Finite).",
        bn: "বাক্যের যে শব্দ দ্বারা কোনো কাজ করা, কোনো ঘটনা ঘটা বা কোনো অবস্থা/মালিকানা বোঝায়, তাকে Verb (ক্রিয়া) বলে। একটি সমাপিকা ক্রিয়া (Finite Verb) ছাড়া কোনো পূর্ণাঙ্গ ইংরেজি বাক্য গঠিত হয় না। Tense শেখার আগে Verb-এর দুটি মূল বিভাজন স্পষ্ট করে নিন: (১) Main বনাম Auxiliary এবং (২) Finite বনাম Non-Finite।",
      },
      table: {
        caption: {
          en: "Complete High-Level Map of English Verbs",
          bn: "ইংরেজি Verb-এর সম্পূর্ণ প্রাথমিক শ্রেণিবিভাগ",
        },
        headers: [
          { en: "Axis / Division", bn: "বিভাগ" },
          { en: "Definition", bn: "সংজ্ঞা" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1a. Main (Principal / Lexical) Verb", bn: "১ক. মূল ক্রিয়া (Main Verb)" },
            { en: "Carries the core dictionary meaning of the predicate", bn: "বাক্যের মূল অর্থ ও কাজ বহন করে" },
            "write, study, build, become, sleep, understand",
          ],
          [
            { en: "1b. Auxiliary (Helping) Verb", bn: "১খ. সাহায্যকারী ক্রিয়া (Auxiliary)" },
            {
              en: "Helps the main verb form tenses, questions, negatives, passives, and mood (Primary: be, have, do · Modal: can, could, may, might, must, shall, should, will, would)",
              bn: "Tense, প্রশ্ন, না-বাচক, Voice ও ভাব গঠনে মূল ক্রিয়াকে সাহায্য করে (Primary: be/have/do এবং Modal: can/may/must ইত্যাদি)",
            },
            "She is reading. · Did he call? · You must try.",
          ],
          [
            { en: "2a. Finite Verb (সমাপিকা ক্রিয়া)", bn: "২ক. Finite Verb (সমাপিকা ক্রিয়া)" },
            { en: "CHANGES form according to Subject's Number, Person, and Tense", bn: "Subject-এর বচন, পুরুষ ও Tense অনুযায়ী যার রূপ বদলায়" },
            "I go · He goes · They went (Form shifts with I/He/Past!)",
          ],
          [
            { en: "2b. Non-Finite Verb (অসমাপিকা ক্রিয়া)", bn: "২খ. Non-Finite Verb (অসমাপিকা ক্রিয়া)" },
            {
              en: "NEVER changes with Subject or Tense — comes in 3 forms: Infinitive (to + V1), Gerund (V-ing noun), Participle (V-ing / V3 adj)",
              bn: "Subject বা Tense বদলালেও এর রূপ একচুলও বদলায় না (Infinitive, Gerund ও Participle)",
            },
            "I want to learn · She wants to learn · They wanted to learn ('to learn' stays unchanged!)",
          ],
        ],
      },
      note: {
        en: "Quick Finite Test: Change the subject from 'I' to 'He', or shift the sentence from Present to Past. The verb that changes form is the Finite Verb; any verb form that stays frozen ('to swim', 'swimming', 'broken') is Non-Finite.",
        bn: "Finite চেনার সহজ পরীক্ষা: বাক্যের Subject 'I' থেকে 'He' করুন অথবা Present থেকে Past করুন। যে Verb-টির রূপ বদলে যাবে সেটিই Finite Verb, আর যেটি অপরিবর্তিত থাকবে সেটি Non-Finite।",
      },
    },
    {
      id: "action-vs-stative-verbs",
      heading: {
        en: "2. Action (Dynamic) Verbs vs. Stative Verbs (+ Dual-Meaning Shifts)",
        bn: "২. Action (Dynamic) বনাম Stative Verb এবং দ্বৈত-অর্থের পরিবর্তন",
      },
      body: {
        en: "Action (Dynamic) Verbs describe activities, processes, or events with a clear start and finish (write, cook, jump, rain, grow)—they work freely in BOTH Simple and Continuous (-ing) tenses. Stative Verbs describe fixed states of mind, emotions, senses, possession, or measurement—they normally reject Continuous (-ing) tenses!",
        bn: "Action বা Dynamic Verb কোনো চলমান কাজ বা প্রক্রিয়া বোঝায় (write, run, cook)—তাই এগুলো Simple ও Continuous (-ing) উভয় Tense-এ বসে। আর Stative Verb কোনো স্থির মানসিক অবস্থা, অনুভূতি, ইন্দ্রিয় বা মালিকানা বোঝায়—তাই সাধারণত এদের Continuous (-ing) রূপ হয় না।",
      },
      table: {
        caption: {
          en: "The 4 Families of Stative Verbs (Normally NO -ing Form)",
          bn: "Stative Verb-এর ৪টি প্রধান শ্রেণি (সাধারণত -ing হয় না)",
        },
        headers: [
          { en: "Stative Group", bn: "শ্রেণি" },
          { en: "Key Verbs", bn: "মূল Verb তালিকা" },
          { en: "Correct Simple Usage", bn: "সঠিক উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Mind, Thought & Opinion", bn: "১. চিন্তা, জ্ঞান ও মতামত" },
            "know, believe, understand, remember, forget, realize, recognize, suppose, doubt, agree, disagree, mean, imagine, think (= opinion)",
            "I know the formula. (NOT *I am knowing) · She understands Bengali.",
          ],
          [
            { en: "2. Emotion, Feeling & Desire", bn: "২. আবেগ, পছন্দ ও ইচ্ছা" },
            "love, like, hate, dislike, prefer, want, wish, need, care, fear, appreciate, envy, mind",
            "He wants a quiet desk. · We prefer tea to coffee.",
          ],
          [
            { en: "3. Senses & Appearance", bn: "৩. ইন্দ্রিয় ও বাহ্যিক রূপ" },
            "see, hear, smell, taste, feel, look (= appear), seem, appear, sound",
            "I hear music upstairs. · That plan sounds sensible.",
          ],
          [
            { en: "4. Possession, Being & Measure", bn: "৪. মালিকানা, অস্তিত্ব ও পরিমাপ" },
            "have (= own), own, possess, belong (to), contain, consist (of), include, owe, cost, weigh, measure, fit, deserve, depend (on), be",
            "This bag belongs to Riya. · The box contains twelve books. · It costs ₹500.",
          ],
        ],
      },
      examples: [
        {
          en: "Dual-Meaning Shift — THINK: 'I think this UI is clean' (opinion = Stative) vs. 'I am thinking about redesigning the navbar' (actively considering = Dynamic).",
          bn: "THINK: মতামত বোঝালে Stative ('I think'), আর গভীরভাবে ভাবা/বিবেচনা করা বোঝালে Dynamic ('I am thinking about...')।",
        },
        {
          en: "Dual-Meaning Shift — HAVE: 'She has two laptops' (ownership = Stative) vs. 'She is having lunch / a great time' (eating / experiencing = Dynamic).",
          bn: "HAVE: মালিকানা বোঝালে Stative ('has a car'), আর খাওয়া/উপভোগ করা বোঝালে Dynamic ('is having lunch')।",
        },
        {
          en: "Dual-Meaning Shift — SEE: 'I see a sparrow on the wire' (involuntary sight = Stative) vs. 'I am seeing the dentist at 5 p.m.' (meeting / appointment = Dynamic).",
          bn: "SEE: চোখে দেখা = Stative ('I see'), আর দেখা করা/সাক্ষাৎ করা = Dynamic ('am seeing the doctor')।",
        },
        {
          en: "Dual-Meaning Shift — TASTE / SMELL / FEEL: 'The mango tastes sweet' (quality = Stative) vs. 'The chef is tasting the curry' (deliberately testing = Dynamic).",
          bn: "TASTE / SMELL: স্বাদ বা গন্ধ কেমন তা বোঝালে Stative ('tastes sweet'), আর ইচ্ছাকৃতভাবে চেখে বা শুঁকে দেখা বোঝালে Dynamic ('is tasting the soup')।",
        },
        {
          en: "Dual-Meaning Shift — BE: 'He is polite' (permanent trait = Stative) vs. 'He is being unusually polite today' (temporary deliberate behavior = Dynamic).",
          bn: "BE: স্থায়ী স্বভাব = Stative ('is polite'), আর সাময়িক আচরণ = Dynamic ('is being polite today')।",
        },
      ],
      comparisons: [
        {
          incorrect: "I am having a bicycle, and this notebook is belonging to me.",
          correct: "I have a bicycle, and this notebook belongs to me.",
          explanation: {
            en: "'Have' (when meaning ownership) and 'belong' are stative verbs and take simple forms, not continuous '-ing'.",
            bn: "মালিকানা অর্থে 'have' ও 'belong' Stative Verb, তাই এদের Continuous (-ing) হয় না।",
          },
        },
      ],
    },
    {
      id: "linking-verbs",
      heading: {
        en: "3. Linking (Copular) Verbs — Verbs of Incomplete Predication",
        bn: "৩. Linking Verb (সংযোজক ক্রিয়া / Verbs of Incomplete Predication)",
      },
      body: {
        en: "A Linking Verb does NOT express an action done to an object. Instead, it acts like an equals sign (=) joining the Subject to a Subject Complement (either a Noun that renames the subject or an Adjective that describes the subject). Traditional grammar calls these Verbs of Incomplete Predication because 'She became...' or 'The soup smells...' makes no complete sense until a complement finishes the thought.",
        bn: "Linking Verb কোনো কর্মের ওপর কাজ করে না, বরং সমান চিহ্নের (=) মতো Subject-কে তার পরিচয় বা গুণের (Subject Complement — Noun বা Adjective) সাথে যুক্ত করে। Complement ছাড়া এদের অর্থ অসম্পূর্ণ থাকে বলে প্রথাগত গ্রামারে এদের Verbs of Incomplete Predication বলে।",
      },
      formula: "Subject  +  Linking Verb (=)  +  Subject Complement (Adjective OR Noun — NEVER an Adverb of manner!)",
      table: {
        caption: {
          en: "All 3 Groups of Linking Verbs",
          bn: "Linking Verb-এর ৩টি প্রধান দল",
        },
        headers: [
          { en: "Group", bn: "দল" },
          { en: "Verbs", bn: "Verb তালিকা" },
          { en: "Examples (Subject = Complement)", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Pure Linking ('Be')", bn: "১. মূল Linking Verb ('Be')" },
            "am, is, are, was, were, be, being, been",
            "Suman is a developer. · The hills were misty.",
          ],
          [
            { en: "2. Sense Linking Verbs", bn: "২. ইন্দ্রিয়বাচক Linking Verb" },
            "look, sound, smell, taste, feel",
            "The coffee smells fresh. · Your voice sounds calm. · Silk feels soft.",
          ],
          [
            { en: "3. State & Change Linking Verbs", bn: "৩. অবস্থা ও পরিবর্তনসূচক Verb" },
            "seem, appear, become, grow, turn, get, remain, stay, keep, prove, fall (asleep/silent), go (bad/pale/wrong)",
            "The milk turned sour. · He grew impatient. · The witness remained silent. · The rumor proved false. · The sky went dark.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "The flowers smell sweetly, and she looked angrily after hearing the news.",
          correct: "The flowers smell sweet, and she looked angry after hearing the news. (Contrast Action: She looked angrily at the intruder.)",
          explanation: {
            en: "Use the '=' Substitution Test! 'The flowers = sweet' (Linking → Adjective 'sweet'). 'She = angry' (Linking → Adjective 'angry'). But 'She looked angrily at him' describes HOW she stared (Action → Adverb 'angrily').",
            bn: "'=' পরীক্ষা করুন: 'ফুলগুলো = মিষ্টি' এবং 'সে = রাগান্বিত'—এখানে Linking Verb হওয়ায় Adjective ('sweet', 'angry') বসবে। কিন্তু 'কীভাবে তাকাল' (Action) বোঝালে Adverb ('angrily') বসে।",
          },
        },
      ],
    },
    {
      id: "transitivity-complete",
      heading: {
        en: "4. Transitivity: Intransitive, Monotransitive, Ditransitive & Complex-Transitive",
        bn: "৪. সকর্মক ও অকর্মক ক্রিয়া (Intransitive, Monotransitive, Ditransitive ও Factitive)",
      },
      body: {
        en: "Transitivity describes whether a verb's action passes across to a receiver (Object) or stops with the subject. Test any action verb by asking 'WHAT?' or 'WHOM?' directly after the verb. If a clear noun/pronoun answers that question, the verb is Transitive (and CAN be converted into Passive Voice). If the answer only tells Where, When, or How, there is NO object and the verb is Intransitive.",
        bn: "কোনো Verb-এর কাজ Subject-এর মধ্যেই সীমাবদ্ধ থাকলে তা Intransitive (অকর্মক), আর কাজের ফল কোনো Object-এর ওপর গিয়ে পড়লে তা Transitive (সকর্মক)। Verb-কে 'কী?' (What?) বা 'কাকে?' (Whom?) দিয়ে প্রশ্ন করে সরাসরি উত্তর পেলে সেটি Transitive—এবং কেবল Transitive Verb-এরই Passive Voice হয়।",
      },
      table: {
        caption: {
          en: "The 4 Core Transitivity Classes",
          bn: "কর্মের সংখ্যা অনুযায়ী Verb-এর ৪টি শ্রেণি",
        },
        headers: [
          { en: "Class", bn: "শ্রেণি" },
          { en: "Structure", bn: "গঠন" },
          { en: "Examples & Verbs", bn: "উদাহরণ ও মূল Verb" },
        ],
        rows: [
          [
            { en: "1. Intransitive (অকর্মক)", bn: "১. Intransitive (কোনো Object নেই)" },
            "S + V (+ Adverb / Prep. Phrase)",
            "The baby slept peacefully. · Birds fly in the sky. · The sun rises in the east. · An accident happened yesterday. (Verbs: sleep, arrive, die, go, laugh, weep, fall, occur, exist)",
          ],
          [
            { en: "2. Monotransitive (এককর্মক)", bn: "২. Monotransitive (১টি Object)" },
            "S + V + Direct Object",
            "Riya solved the equation. · The carpenter built a cabinet. (Verb + What? → 'the equation', 'a cabinet')",
          ],
          [
            { en: "3. Ditransitive (দ্বিকর্মক)", bn: "৩. Ditransitive (২টি Object: IO + DO)" },
            "S + V + Indirect Obj (Person) + Direct Obj (Thing)",
            "She gave Aarav (IO) a book (DO). · He taught us (IO) grammar (DO). · Common verbs: give, send, offer, lend, show, tell, teach, bring, buy, make, promise, ask, hand.",
          ],
          [
            { en: "4. Complex-Transitive / Factitive", bn: "৪. Factitive Verb (Object + Object Complement)" },
            "S + V + Object + Object Complement (Noun/Adj)",
            "They elected her (O) captain (OC). · We painted the room (O) white (OC). · The team named the app (O) Lexicon (OC). · Common verbs: elect, appoint, make, call, name, consider, find, keep, leave, paint.",
          ],
        ],
      },
      note: {
        en: "Two classic tests: (1) In 'Birds fly in the sky', 'the sky' is the object of the preposition 'in'—NOT the object of 'fly', so 'fly' is still Intransitive! (2) Watch 'explain', 'suggest', 'describe', 'introduce', and 'say': unlike 'give/tell', they are NOT ditransitive—NEVER write '*Explain me the rule' or '*Suggest me a book'. Always use 'to': 'Explain the rule to me' / 'Suggest a book to me'.",
        bn: "দুটি জরুরি নিয়ম: (১) 'Birds fly in the sky' বাক্যে 'the sky' হলো Preposition 'in'-এর Object, Verb 'fly'-এর নয়—তাই 'fly' এখানে Intransitive! (২) 'explain', 'suggest', 'describe', 'introduce', 'say' সরাসরি ব্যক্তি-Object নেয় না—'*Explain me this' ভুল; সঠিক হলো 'Explain this to me' / 'Suggest a book to me'।",
      },
    },
    {
      id: "ambitransitive-ergative-cognate",
      heading: {
        en: "5. Ambitransitive, Ergative & Cognate-Object Verbs",
        bn: "৫. দ্বৈত (Ambitransitive), Ergative এবং সমধাতুজ কর্ম (Cognate Verb)",
      },
      body: {
        en: "Many English verbs are flexible—they can work BOTH transitively and intransitively. Three special patterns explain how verbs switch behavior smoothly without needing different words.",
        bn: "ইংরেজির বহু Verb বাক্যের প্রয়োজনে কখনো Transitive আবার কখনো Intransitive হিসেবে কাজ করে। নিচের ৩টি বিশেষ নিয়ম জানলে উচ্চতর বাক্যগঠন ও Voice Change অনেক সহজ হয়ে যাবে।",
      },
      table: {
        caption: {
          en: "Flexible & Special Transitivity Patterns",
          bn: "বিশেষ সকর্মক-অকর্মক রূপান্তরসমূহ",
        },
        headers: [
          { en: "Category", bn: "ধরন" },
          { en: "How It Works", bn: "কীভাবে কাজ করে" },
          { en: "Side-by-Side Examples", bn: "পাশাপাশি উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Ambitransitive (Object Optional)", bn: "১. Ambitransitive (Object ঐচ্ছিক)" },
            { en: "Subject stays the SAME doer whether an object is stated or omitted", bn: "Object থাকুক বা না থাকুক, Subject একই কর্তা থাকে" },
            "She reads novels (Vt) / She reads every night (Vi). · He eats rice (Vt) / We eat at 8 (Vi). · Also: write, play, sing, drive, study, win.",
          ],
          [
            { en: "2. Ergative Verbs (Object Becomes Subject!)", bn: "২. Ergative Verb (Object-ই Subject হয়ে যায়)" },
            {
              en: "The Transitive OBJECT moves into the Intransitive SUBJECT slot to show an event happening without naming an agent",
              bn: "সকর্মক বাক্যের Object-টিই অকর্মক বাক্যে Subject হয়ে বসে (কর্তার উল্লেখ ছাড়াই ঘটনা ঘটে)",
            },
            "She opened the door (Vt) ↔ The door opened (Vi). · Heat melts ice (Vt) ↔ Ice melts (Vi). · He boiled water ↔ Water boils. · Also: break, close, stop, start, move, ring, sink, dry, burn, change, increase.",
          ],
          [
            { en: "3. Cognate Verb / Cognate Object (সমধাতুজ কর্ম)", bn: "৩. Cognate Verb (সমধাতুজ কর্ম)" },
            {
              en: "An normally Intransitive verb becomes Transitive by taking a noun derived from the SAME root/meaning as its object",
              bn: "অকর্মক ক্রিয়া নিজের মূল ধাতু বা সমার্থক শব্দ থেকে তৈরি Noun-কে কর্ম (Object) হিসেবে গ্রহণ করে",
            },
            "He dreamed a strange dream. · She lived a peaceful life. · They fought a brave fight. · He died a heroic death. · She sang a sweet song. · He ran a long race. · She smiled a warm smile.",
          ],
        ],
      },
    },
    {
      id: "confusable-vi-vt-pairs",
      heading: {
        en: "6. The 4 Classic Confusable Pairs (Intransitive vs. Transitive)",
        bn: "৬. সবচেয়ে বিভ্রান্তিকর ৪টি Verb জোড়া (অকর্মক বনাম সকর্মক)",
      },
      body: {
        en: "Four famous verb pairs look nearly identical, yet one is strictly INTRANSITIVE (happens by itself — NO object) and its twin is strictly TRANSITIVE (you do it to an object). Mixing up 'lie/lay' or 'rise/raise' is one of the top errors tested in every major English exam.",
        bn: "ইংরেজিতে চার জোড়া অতি পরিচিত Verb দেখতে প্রায় একই রকম হলেও একটি সম্পূর্ণ অকর্মক (নিজে ঘটে — Object নেই) এবং অন্যটি সকর্মক (অন্য কিছুর ওপর করা হয় — Object আবশ্যিক)। নিচের ছকটি মুখস্থ রাখুন:",
      },
      table: {
        caption: {
          en: "Master Contrast: Rise/Raise, Lie/Lay, Sit/Set & Fall/Fell",
          bn: "Rise/Raise, Lie/Lay, Sit/Set এবং Fall/Fell-এর সম্পূর্ণ তুলনা",
        },
        headers: [
          { en: "Intransitive (NO Object)", bn: "অকর্মক (Object নেই)" },
          { en: "Forms (V1 / V2 / V3 / V-ing)", bn: "রূপসমূহ" },
          { en: "Transitive (MUST Have Object)", bn: "সকর্মক (Object আবশ্যিক)" },
          { en: "Forms (V1 / V2 / V3 / V-ing)", bn: "রূপসমূহ" },
        ],
        rows: [
          [
            { en: "rise (go up by itself: ওঠা)", bn: "rise (নিজে ওঠা)" },
            "rise / rose / risen / rising",
            { en: "raise (lift something up: তোলা)", bn: "raise (কোনো কিছু তোলা)" },
            "raise / raised / raised / raising",
          ],
          [
            { en: "lie (recline / rest: শুয়ে থাকা)", bn: "lie (শোয়া / থাকা)" },
            "lie / lay / lain / lying",
            { en: "lay (put/place something down: রাখা)", bn: "lay (কোনো কিছু রাখা / ডিম পাড়া)" },
            "lay / laid / laid / laying",
          ],
          [
            { en: "sit (be seated: বসা)", bn: "sit (নিজে বসা)" },
            "sit / sat / sat / sitting",
            { en: "set (place/arrange something: বসানো/স্থাপন করা)", bn: "set (কোনো কিছু রাখা/সেট করা)" },
            "set / set / set / setting",
          ],
          [
            { en: "fall (drop down: পড়ে যাওয়া)", bn: "fall (পড়ে যাওয়া)" },
            "fall / fell / fallen / falling",
            { en: "fell (cut down a tree / knock down: কেটে ফেলা)", bn: "fell (গাছ কেটে ফেলা)" },
            "fell / felled / felled / felling",
          ],
        ],
      },
      examples: [
        {
          en: "Rise vs. Raise: Prices rose sharply this month (Vi — no object). · The company raised its prices (Vt — object: 'its prices').",
          bn: "দাম নিজে বেড়েছে ('rose'); কোম্পানি দাম বাড়িয়েছে ('raised its prices')।",
        },
        {
          en: "Lie vs. Lay (WATCH V2!): Yesterday I lay on the sofa for an hour (Vi, past of 'lie'). · Yesterday I laid the keys on the table (Vt, past of 'lay').",
          bn: "অতীতকালে: আমি সোফায় শুয়েছিলাম ('lay' — lie-এর V2); আমি টেবিলে চাবি রেখেছিলাম ('laid' — lay-এর V2)।",
        },
        {
          en: "Don't confuse with Lie #2 (= speak untruth): lie / lied / lied / lying → 'He lied to us yesterday.'",
          bn: "'মিথ্যা বলা' অর্থে 'lie' সম্পূর্ণ নিয়মিত Verb: lie → lied → lied।",
        },
        {
          en: "Fall vs. Fell: A heavy branch fell during the storm (Vi). · Workers felled three dead trees (Vt).",
          bn: "ডালটি নিজে ভেঙে পড়ল ('fell' — fall-এর V2); শ্রমিকরা গাছ কেটে ফেলল ('felled' — fell-এর V2)।",
        },
      ],
      comparisons: [
        {
          incorrect: "Please raise up early tomorrow, and go lay down on the bed for a while.",
          correct: "Please rise early tomorrow, and go lie down on the bed for a while.",
          explanation: {
            en: "You 'rise' (get up — no object) and 'lie down' (recline — no object). You 'raise your hand' and 'lay the book down' (both need objects).",
            bn: "নিজে ওঠা = 'rise' এবং নিজে শোয়া = 'lie down' (Object নেই); অন্য কিছু তোলা বা রাখা হলে 'raise' ও 'lay' বসে।",
          },
        },
      ],
    },
    {
      id: "zero-preposition-and-multiword",
      heading: {
        en: "7. Zero-Preposition Transitive Verbs & Multi-Word Verb Preview",
        bn: "৭. Preposition-বিহীন সকর্মক Verb এবং Multi-Word Verb-এর পরিচিতি",
      },
      body: {
        en: "Because Bengali often uses a postposition (যেমন: 'বিষয়ে আলোচনা করা', 'ভেতরে প্রবেশ করা'), Bengali-speaking learners frequently insert unnecessary prepositions after English Transitive verbs. Memorize these high-frequency direct-object verbs—and notice how they differ from genuine Prepositional and Phrasal verbs (covered deeply in Lessons 30–31).",
        bn: "বাংলায় 'বিষয়ে আলোচনা করা', 'জন্য অর্ডার করা' বা 'ভেতরে প্রবেশ করা' বলার অভ্যাসের কারণে ইংরেজিতেও অনেকে Transitive Verb-এর পরে অপ্রয়োজনীয় Preposition বসিয়ে ফেলেন। নিচের তালিকাটি মনে রাখলে একটি বড় ভুল এড়ানো যাবে।",
      },
      table: {
        caption: {
          en: "High-Frequency Transitive Verbs That Take NO Preposition (Active Voice)",
          bn: "যেসব Transitive Verb-এর পরে সরাসরি Object বসে (কোনো Preposition নয়)",
        },
        headers: [
          { en: "Verb", bn: "Verb" },
          { en: "Common Mistake", bn: "সাধারণ ভুল" },
          { en: "Correct Direct-Object Form", bn: "সঠিক রূপ" },
        ],
        rows: [
          ["discuss", "*discuss about the issue", "discuss the issue"],
          ["enter (a room/place)", "*enter into the hall", "enter the hall (Exception: 'enter into an agreement/debate')"],
          ["reach", "*reach at the station", "reach the station (Compare: 'arrive at the station')"],
          ["order", "*order for two coffees", "order two coffees"],
          ["resemble", "*resemble with/to her mother", "resemble her mother"],
          ["marry (Active)", "*marry with / to Ananya", "He married Ananya. (Passive takes 'to': 'He is married to Ananya.')"],
          ["describe / explain", "*describe about the scene", "describe the scene"],
          ["emphasize / stress", "*emphasize on clarity", "emphasize clarity (Noun takes 'on': 'put emphasis on clarity')"],
          ["await / comprise / investigate", "*await for · *comprise of · *investigate into", "await your reply · comprise five chapters · investigate the case"],
          ["attack / sign / obey / violate", "*attack on · *sign on the form", "attack the fort · sign the form · obey the rules"],
        ],
      },
      note: {
        en: "Quick Diagnostic Summary for Any Verb in a Sentence: (1) Does it change with tense/subject? → Finite. (2) Can you replace it with '=' ('is/are')? → Linking (+ Adjective). (3) Does 'Verb + What/Whom?' get a direct noun answer? → Transitive. (4) Does a noun sit right after a preposition? → Intransitive (or Prepositional Verb like 'depend on' / Phrasal Verb like 'give up').",
        bn: "যেকোনো Verb চেনার ৪-ধাপের চাবিকাঠি: (১) Tense/Subject-এ রূপ বদলায়? → Finite। (২) বদলে '=' ('is/are') বসানো যায়? → Linking Verb (+ Adjective)। (৩) 'কী/কাকে?' প্রশ্নে সরাসরি উত্তর মেলে? → Transitive। (৪) কোনো Object নেই? → Intransitive।",
      },
    },
  ],
  drill: [
    {
      id: "l12-q1",
      prompt: {
        en: "In 'She wanted to finish the painting quickly', identify the Finite Verb and the Non-Finite Verb:",
        bn: "'She wanted to finish the painting quickly.' — এখানে Finite Verb এবং Non-Finite Verb যথাক্রমে কোনটি?",
      },
      options: [
        "Finite: to finish | Non-Finite: wanted",
        "Finite: wanted | Non-Finite: to finish",
        "Both 'wanted' and 'to finish' are Finite",
        "Finite: painting | Non-Finite: wanted",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Wanted' shows Past Tense and agrees with the clause (Finite); 'to finish' is an infinitive that never changes with tense or subject (Non-Finite).",
        bn: "'Wanted' Past Tense প্রকাশ করছে (Finite), আর 'to finish' Infinitive যার রূপ বদলায় না (Non-Finite)।",
      },
    },
    {
      id: "l12-q2",
      prompt: {
        en: "Which sentence uses a Stative/Dynamic dual-meaning verb CORRECTLY in the Continuous tense?",
        bn: "নিচের কোন বাক্যটিতে Continuous (-ing) Tense-এর ব্যবহার সম্পূর্ণ সঠিক?",
      },
      options: [
        "I am owning two bicycles right now.",
        "This red backpack is belonging to Aarav.",
        "The chef is tasting the soup to check the salt.",
        "She is knowing the answer to every question.",
      ],
      correctIndex: 2,
      explanation: {
        en: "'Tasting' here describes a deliberate physical action (Dynamic). 'Own', 'belong', and 'know' express fixed states (Stative) and reject '-ing'.",
        bn: "এখানে শেফ ইচ্ছাকৃতভাবে স্বাদ পরীক্ষা করছেন (Action/Dynamic), তাই 'is tasting' সঠিক। বাকিগুলো Stative Verb।",
      },
    },
    {
      id: "l12-q3",
      prompt: {
        en: "Choose the sentence where 'looked' functions as a LINKING Verb (not an Action Verb):",
        bn: "কোন বাক্যটিতে 'looked' একটি Linking Verb হিসেবে কাজ করেছে?",
      },
      options: [
        "She looked carefully through the microscope.",
        "The watchman looked around the courtyard.",
        "After the ten-hour flight, everyone looked exhausted.",
        "He looked angrily at the broken mirror.",
      ],
      correctIndex: 2,
      explanation: {
        en: "Test with '=': 'Everyone = exhausted' makes total sense, proving 'looked' links the subject to the adjective complement 'exhausted'.",
        bn: "'Everyone = exhausted' অর্থপূর্ণ, তাই এখানে 'looked' Subject-কে Adjective-এর সাথে যুক্ত করেছে (Linking Verb)।",
      },
    },
    {
      id: "l12-q4",
      prompt: {
        en: "Identify the verb type in: 'The committee appointed Priya chairperson.'",
        bn: "'The committee appointed Priya chairperson.' — এখানে 'appointed' কোন ধরনের Verb?",
      },
      options: [
        "Intransitive Verb",
        "Linking Verb",
        "Complex-Transitive (Factitive) Verb",
        "Cognate Verb",
      ],
      correctIndex: 2,
      explanation: {
        en: "'Appointed' takes an Object ('Priya') plus an Object Complement ('chairperson') that renames the object—a Complex-Transitive / Factitive verb.",
        bn: "'Appointed' একটি Object ('Priya') এবং তার পরিচয়সূচক Object Complement ('chairperson') গ্রহণ করেছে, তাই এটি Factitive Verb।",
      },
    },
    {
      id: "l12-q5",
      prompt: {
        en: "Which sentence uses 'explain' and 'suggest' with correct transitivity?",
        bn: "'Explain' এবং 'suggest'-এর সঠিক ব্যাকরণগত ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "Please explain me the diagram and suggest me a textbook.",
        "Please explain the diagram to me and suggest a textbook to me.",
        "Please explain about the diagram and suggest for a textbook.",
        "Please explain me about the diagram.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Explain' and 'suggest' cannot take a bare indirect person object before the thing—always use 'to + person' ('explain X to me').",
        bn: "'Explain' ও 'suggest' সরাসরি Ditransitive নয়; ব্যক্তির আগে অবশ্যই 'to' বসাতে হয় ('explain the diagram to me')।",
      },
    },
    {
      id: "l12-q6",
      prompt: {
        en: "In 'The glass broke into pieces' vs. 'Rohan broke the glass', what kind of verb is 'break'?",
        bn: "'The glass broke into pieces' এবং 'Rohan broke the glass' — এই বৈশিষ্ট্যের কারণে 'break' কোন ধরনের Verb?",
      },
      options: [
        "Stative Verb",
        "Ergative Verb",
        "Cognate Verb",
        "Auxiliary Verb",
      ],
      correctIndex: 1,
      explanation: {
        en: "In an Ergative verb, the object of the transitive sentence ('the glass') becomes the subject of the intransitive sentence.",
        bn: "সকর্মক বাক্যের Object ('the glass') অকর্মক বাক্যে Subject হয়ে বসায় 'break' একটি Ergative Verb।",
      },
    },
    {
      id: "l12-q7",
      prompt: {
        en: "Which sentence contains a Cognate Object (সমধাতুজ কর্ম)?",
        bn: "নিচের কোন বাক্যটিতে Cognate Object (সমধাতুজ কর্ম) রয়েছে?",
      },
      options: [
        "The children slept peacefully on the mat.",
        "The soldier fought a brave fight for his homeland.",
        "The train arrived at platform four.",
        "She became an excellent musician.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Fought a brave fight' pairs the verb 'fight' with a noun ('fight') from the same root—a classic Cognate Object.",
        bn: "'Fought a brave fight' — ক্রিয়া ও কর্ম একই ধাতু থেকে আসায় এটি Cognate Object (সমধাতুজ কর্ম)।",
      },
    },
    {
      id: "l12-q8",
      prompt: {
        en: "Fill in the blanks with the exact PAST TENSE forms: 'Yesterday, I ___ my coat on the chair and ___ down to rest for an hour.'",
        bn: "সঠিক Past Tense (V2) রূপ বেছে নিন: 'Yesterday, I ___ my coat on the chair and ___ down to rest for an hour.'",
      },
      options: [
        "lay / laid",
        "laid / lay",
        "laid / lied",
        "lied / lay",
      ],
      correctIndex: 1,
      explanation: {
        en: "Past of transitive 'lay' (to place something) is 'laid' ('laid my coat'). Past of intransitive 'lie' (to recline) is 'lay' ('lay down').",
        bn: "'রাখা' (lay)-এর Past হলো 'laid' ('laid my coat'), আর 'শোয়া' (lie)-এর Past হলো 'lay' ('lay down')।",
      },
    },
    {
      id: "l12-q9",
      prompt: {
        en: "Choose the correct pair: 'As the sun ___ over the hills, the campers ___ their flags and woodcutters ___ the dead pine.'",
        bn: "সঠিক Past Tense রূপগুলো বেছে নিন: 'As the sun ___ over the hills, the campers ___ their flags and woodcutters ___ the dead pine.'",
      },
      options: [
        "raised / rose / fell",
        "rose / raised / felled",
        "risen / raised / fell",
        "rose / rose / felled",
      ],
      correctIndex: 1,
      explanation: {
        en: "Sun goes up by itself → 'rose' (intransitive); lifting flags → 'raised' (transitive); cutting down a tree → 'felled' (past of transitive 'fell').",
        bn: "সূর্য নিজে উঠেছে ('rose'), পতাকা তোলা হয়েছে ('raised') এবং গাছ কেটে ফেলা হয়েছে ('felled')।",
      },
    },
    {
      id: "l12-q10",
      prompt: {
        en: "Spot the ONLY sentence completely free of unnecessary prepositions:",
        bn: "অপ্রয়োজনীয় Preposition মুক্ত সম্পূর্ণ সঠিক বাক্য কোনটি?",
      },
      options: [
        "Let's discuss about the roadmap before we enter into the meeting room.",
        "She resembles with her grandmother and ordered for green tea.",
        "We reached the station early, signed the register, and discussed the plan.",
        "The book comprises of ten chapters and emphasizes on clear writing.",
      ],
      correctIndex: 2,
      explanation: {
        en: "'Reach', 'sign', and 'discuss' are direct transitive verbs requiring NO preposition. Avoid '*discuss about', '*enter into a room', '*resemble with', '*order for', '*comprise of', and '*emphasize on'.",
        bn: "'Reach', 'sign' এবং 'discuss'-এর পরে সরাসরি Object বসে—কোনো Preposition লাগে না।",
      },
    },
  ],
};
