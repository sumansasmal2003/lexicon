import { LessonContent } from "../types";

export const lesson35: LessonContent = {
  number: "35",
  slug: "causative-verbs",
  stage: "stage-4",
  cefr: "B1–C1",
  readTime: "24 min read",
  title: {
    en: "Causative Verbs (Make, Let, Have, Get & Help)",
    bn: "প্রযোজক ক্রিয়া (Causative Verbs — Make, Let, Have, Get ও Help)",
  },
  subtitle: {
    en: "Master how English expresses causing, arranging, persuading, forcing, or permitting someone else to act—covering Active vs. Passive causatives (have/get something done), the bare V1 vs. to-V1 split, passive 'be made to' restoration, adversative 'have', and classic exam traps.",
    bn: "নিজে না করে অন্যকে দিয়ে কাজ করানো, অনুরোধ করা, বাধ্য করা বা অনুমতি দেওয়ার সব ইংরেজি গঠন সম্পূর্ণ শিখুন—Active বনাম Passive Causative (have/get something done), bare V1 বনাম to-V1 পার্থক্য, Passive-এ 'be made to', অনভিপ্রেত অভিজ্ঞতায় 'have' এবং বাংলা-টু-ইংরেজি ফাঁদসহ।",
  },
  sections: [
    {
      id: "what-are-causative-verbs",
      heading: {
        en: "1. What Is a Causative Verb? (Bengali '-আনো' Verbs vs. English Causatives)",
        bn: "১. Causative Verb (প্রযোজক ক্রিয়া) কী? বাংলা '-আনো' ক্রিয়া বনাম ইংরেজি গঠন",
      },
      body: {
        en: "A Causative Verb shows that the Subject does NOT perform the action directly, but instead CAUSES, ARRANGES, FORCES, PERSUADES, or ALLOWS someone else to do it. In Bengali, almost any verb turns causative simply by adding '-আনো' (করা → করানো, লেখা → লেখানো, হাসা → হাসানো). English cannot add a universal suffix like that—so it relies on FIVE core helper verbs: make, let, have, get, and help!",
        bn: "যে ক্রিয়ার মাধ্যমে বোঝা যায় যে Subject নিজে কাজটি করছে না, বরং অন্য কাউকে দিয়ে কাজটি 'করাচ্ছে', বাধ্য করছে, অনুরোধ করছে বা অনুমতি দিচ্ছে—তাকে Causative Verb (প্রযোজক ক্রিয়া) বলে। বাংলায় মূল ক্রিয়ার সাথে '-আনো' যোগ করলেই প্রযোজক ক্রিয়া হয় (কাটা → কাটানো, লেখা → লেখানো, হাসা → হাসানো), কিন্তু ইংরেজিতে এর জন্য ৫টি মূল Causative Verb ব্যবহৃত হয়: make, let, have, get এবং help।",
      },
      formula: "Normal: I cut my hair. (I held the scissors myself!)   ≠   Causative: I had / got my hair cut. (The barber cut it for me!)",
      table: {
        caption: {
          en: "Master Map: All 5 Core Causative Verbs at a Glance",
          bn: "এক নজরে ৫টি প্রধান Causative Verb-এর তুলনামূলক ছক",
        },
        headers: [
          { en: "Verb", bn: "Verb" },
          { en: "Core Attitude / Nuance", bn: "মূল ভাব / অর্থ" },
          { en: "Active (+ Person)", bn: "Active (+ ব্যক্তি)" },
          { en: "Passive (+ Thing)", bn: "Passive (+ বস্তু)" },
        ],
        rows: [
          [
            "MAKE",
            { en: "Force, compel, or trigger an involuntary reaction", bn: "বাধ্য করা বা অনিচ্ছাকৃত প্রতিক্রিয়া ঘটানো" },
            "make + Person + BARE V1",
            "(Passive of clause: be made TO + V1)",
          ],
          [
            "LET",
            { en: "Allow, permit, or give freedom", bn: "অনুমতি দেওয়া বা সুযোগ দেওয়া" },
            "let + Person + BARE V1",
            "let + Obj + be + V3 (e.g. 'let it be done')",
          ],
          [
            "HAVE",
            { en: "Instruct, hire, authorize, or assign a duty", bn: "দায়িত্ব দেওয়া, ভাড়া করে বা নির্দেশ দিয়ে করানো" },
            "have + Person + BARE V1",
            "have + Thing + V3",
          ],
          [
            "GET",
            { en: "Persuade, convince, or manage to arrange (informal)", bn: "রাজি করানো, বুঝিয়ে করানো বা ব্যবস্থা করা" },
            "get + Person + TO + V1",
            "get + Thing + V3",
          ],
          [
            "HELP",
            { en: "Assist someone in doing something", bn: "কাজটিতে সাহায্য করা" },
            "help + Person + (to) V1",
            "(Passive of clause: be helped TO + V1)",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "I repaired my laptop at the service center yesterday, and Riya cut her hair at the salon.",
          correct: "I had (or: got) my laptop repaired at the service center yesterday, and Riya had (or: got) her hair cut at the salon.",
          explanation: {
            en: "Saying 'I repaired my laptop' means YOU personally opened it with a screwdriver! Whenever a technician, tailor, barber, or mechanic does the work for you, use 'have / get + Thing + V3'.",
            bn: "'I repaired my laptop' বললে বোঝায় আপনি নিজেই ল্যাপটপটি খুলে মেরামত করেছেন! অন্য কাউকে দিয়ে কাজটি করানো হলে সর্বদা 'have / get + বস্তু + V3' বসাতে হয়।",
          },
        },
      ],
    },
    {
      id: "active-causatives-person-as-agent",
      heading: {
        en: "2. Active Causatives: When You Name the Person Doing the Action",
        bn: "২. Active Causative: যখন কাজটি যে করছে সেই ব্যক্তির নাম উল্লেখ থাকে",
      },
      body: {
        en: "When the Agent (the person performing the action) sits right after the causative verb, you are using an ACTIVE Causative. Here is the #1 rule tested in every exam: 'make', 'let', and 'have' take a BARE INFINITIVE (V1 without 'to'), 'get' ALWAYS requires a FULL INFINITIVE ('to + V1'), and 'help' accepts BOTH!",
        bn: "Causative Verb-এর ঠিক পরেই যখন কাজটি সম্পাদনকারী ব্যক্তি (Agent) বসে, তখন তাকে Active Causative বলে। পরীক্ষার সবচেয়ে গুরুত্বপূর্ণ নিয়ম: 'make', 'let' এবং 'have'-এর পরে 'to' ছাড়া Bare V1 বসে; 'get'-এর পরে সবসময় 'to + V1' বসে; আর 'help'-এর পরে দুটোই চলে!",
      },
      formula: "make / let / have + Person + BARE V1   ||   get + Person + TO + V1   ||   help + Person + (to) + V1",
      table: {
        caption: {
          en: "All 5 Active Causative Structures With Nuances & Examples",
          bn: "৫টি Active Causative গঠনের সূক্ষ্ম অর্থ ও উদাহরণ",
        },
        headers: [
          { en: "Causative", bn: "Causative" },
          { en: "Exact Structure & Nuance", bn: "নির্ভুল গঠন ও সূক্ষ্ম অর্থ" },
          { en: "Model Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            "MAKE (Force / Trigger)",
            "S + make + Person + BARE V1  (Also: make + Obj + Adj / Noun!)",
            "The mentor made every intern write unit tests. · That nostalgic song always makes me cry. · Good coffee makes me alert (Adj).",
          ],
          [
            "LET (Permission)",
            "S + let + Person + BARE V1  (NEVER add 'to'!)",
            "My parents let me stay up late during holidays. · Let Kabir explain his design first. · Don't let small setbacks discourage you.",
          ],
          [
            "HAVE (Authorize / Assign)",
            "S + have + Person + BARE V1  (Routine duty, paying a professional, or boss instructing staff)",
            "I'll have the electrician check the switchboard. · The team lead had Ananya review the pull request. · Dr. Sen had the nurse prepare the chart.",
          ],
          [
            "GET (Persuade / Convince)",
            "S + get + Person + TO + V1  (MUST include 'to'! Suggests convincing or effort)",
            "We finally got Kabir to join the weekend trek! · How did you get your brother to clean his desk? · I'll get a mechanic to inspect the brakes.",
          ],
          [
            "HELP (Assist)",
            "S + help + Person + V1  OR  to + V1  (Bare V1 is crisper and more common in modern English)",
            "Riya helped me debug the notification stream. = Riya helped me to debug the notification stream. · Fresh air helps you focus.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "She had the tailor to shorten the sleeves, and I finally got him fix the leaky tap.",
          correct: "She had the tailor shorten the sleeves, and I finally got him to fix the leaky tap.",
          explanation: {
            en: "Do NOT swap their rules: Active 'have + person' takes BARE V1 ('shorten'), while Active 'get + person' MUST take 'to + V1' ('to fix').",
            bn: "নিয়ম দুটি উল্টে ফেলবেন না: 'have + ব্যক্তি'-তে 'to' বসে না ('shorten'), আর 'get + ব্যক্তি'-তে 'to' বাধ্যতামূলক ('to fix')।",
          },
        },
      ],
    },
    {
      id: "passive-causatives-have-get-something-done",
      heading: {
        en: "3. Passive Causatives: 'Have / Get + Something + V3' Across All Tenses",
        bn: "৩. Passive Causative: 'Have / Get + বস্তু + V3' এবং সকল Tense-এ এর রূপ",
      },
      body: {
        en: "In real life, we usually care about WHAT was done rather than WHO did it ('I had my watch repaired'—obviously by a watchmaker!). That is why the Passive Causative ('have / get + Object + V3') is the single most useful causative pattern in English. Notice ONE crucial word-order law: the Object MUST sit in the MIDDLE between 'have/get' and 'V3'—putting V3 right after 'have' accidentally turns the sentence into Past/Present Perfect!",
        bn: "বাস্তব জীবনে কাজটি কে করল (দর্জি, নাপিত বা মিস্ত্রি) তার চেয়ে কাজটি 'করানো হলো' তা বলাই মুখ্য। তাই 'have / get + বস্তু + V3' হলো সবচেয়ে ব্যবহৃত Causative গঠন। একটি কঠোর শব্দক্রম মনে রাখুন: বস্তুটিকে সবসময় 'have / get' এবং V3-এর মাঝখানে রাখতে হবে!",
      },
      formula: "S + have / get (ANY tense or modal) + Object (Thing) + Past Participle (V3) + [by Agent (optional)]",
      table: {
        caption: {
          en: "Conjugating 'Have / Get Something Done' Across Tenses & Modals",
          bn: "বিভিন্ন Tense ও Modal-এ 'Have / Get + Thing + V3'-এর সম্পূর্ণ রূপ",
        },
        headers: [
          { en: "Tense / Form", bn: "Tense / গঠন" },
          { en: "With 'HAVE' (Neutral / Formal)", bn: "'HAVE' দিয়ে (স্বাভাবিক / আনুষ্ঠানিক)" },
          { en: "With 'GET' (Informal / Action-Focused)", bn: "'GET' দিয়ে (কথ্য / প্রচেষ্টামূলক)" },
        ],
        rows: [
          ["Present Simple", "I have my bicycle serviced every quarter.", "I get my bicycle serviced every quarter."],
          ["Present Continuous", "We are having the courtyard painted this week.", "We are getting the courtyard painted this week."],
          ["Past Simple", "She had her passport renewed in May.", "She got her passport renewed in May."],
          ["Present Perfect", "Have you ever had a poem published?", "He has finally got his roof waterproofed."],
          ["Future ('will' / 'going to')", "I will have the package delivered tomorrow.", "I am going to get my eyes tested on Friday."],
          ["Modals & 'Need to'", "You should have that brake cable checked.", "We must get this bug fixed before noon."],
          ["Imperative (Order/Advice)", "Have these forms signed before 4 p.m.", "Get your admit card printed tonight! (Very natural!)"],
        ],
      },
      examples: [
        {
          en: "Subtle Difference Between 'Have' and 'Get' + Thing + V3: (1) 'Have' is slightly more formal and standard in business/exams ('We had the server audited'). (2) 'Get' is more conversational, is preferred in imperatives ('Get it done!'), and can also mean YOU YOURSELF finally finished a difficult task ('I worked late and finally got all twelve lessons written!').",
          bn: "'have' তুলনামূলকভাবে বেশি আনুষ্ঠানিক, আর 'get' দৈনন্দিন কথোপকথনে, আদেশে ('Get it done!') এবং কোনো কঠিন কাজ অনেক চেষ্টায় সম্পন্ন করা বোঝাতে বেশি স্বাভাবিক।",
        },
        {
          en: "Negative & Question Support: In Present/Past Simple causatives, 'have' is a MAIN VERB—so ALWAYS use 'do / does / did'! Say 'Did you have your phone repaired?' and 'I didn't have it painted' (NEVER *Had you your phone repaired?).",
          bn: "সতর্কতা: এখানে 'have' মূল Verb হিসেবে কাজ করে, তাই Simple Present/Past-এর প্রশ্ন ও না-বাচকে অবশ্যই 'do / does / did' আনতে হবে ('Did you have your phone repaired?')।",
        },
      ],
      comparisons: [
        {
          incorrect: "Compare the word order: 'She had washed her scooter.' (vs. 'She had her scooter washed.')",
          correct: "'She had washed her scooter' = Past Perfect (she washed it HERSELF earlier).  |  'She had her scooter washed' = Passive Causative (she paid/arranged for SOMEONE ELSE to wash it!).",
          explanation: {
            en: "Flipping just two words ('washed her scooter' vs. 'her scooter washed') completely changes BOTH the tense AND who performed the action!",
            bn: "'had washed her scooter' = Past Perfect (সে নিজেই ধুয়েছিল); আর 'had her scooter washed' = Causative (সে অন্য কাউকে দিয়ে ধুইয়ে নিয়েছিল)!",
          },
        },
      ],
    },
    {
      id: "adversative-and-continuous-causatives",
      heading: {
        en: "4. Two Advanced Meanings: Unwanted Accidents ('Adversative Have') & Continuous Causatives ('V-ing')",
        bn: "৪. দুটি উচ্চতর প্রয়োগ: অনভিপ্রেত দুর্ঘটনা ('Adversative Have') এবং চলমান Causative ('V-ing')",
      },
      body: {
        en: "Once you master service causatives, unlock two high-level C1 patterns using 'have' and 'get' that appear constantly in news reports, stories, and natural speech.",
        bn: "দৈনন্দিন সেবা করানো ছাড়াও সংবাদপত্র, গল্প ও C1 স্তরের ইংরেজিতে 'have' এবং 'get'-এর আরও দুটি অসাধারণ প্রয়োগ রয়েছে:",
      },
      table: {
        caption: {
          en: "Adversative 'Have / Get' (Bad Experiences) & Continuous Causatives (+ V-ing)",
          bn: "অনভিপ্রেত অভিজ্ঞতা (Adversative) এবং চলমান Causative (+ V-ing)",
        },
        headers: [
          { en: "Pattern", bn: "গঠন" },
          { en: "Exact Meaning", bn: "সঠিক অর্থ" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Adversative 'Have / Get + Obj + V3'", bn: "১. অনভিপ্রেত দুর্ঘটনা / ক্ষতি (Adversative)" },
            {
              en: "The subject EXPERIENCED an unpleasant event caused by someone/something else (obviously NOT arranged on purpose!)",
              bn: "ইচ্ছাকৃতভাবে করানো নয়—বরং কর্তার সাথে কোনো অনভিপ্রেত ক্ষতি বা দুর্ঘটনা ঘটেছে!",
            },
            "Kabir had his wallet stolen on the Howrah local. · Several villagers had their roofs blown off by the cyclone. · She got her ankle sprained during practice.",
          ],
          [
            { en: "2. 'Have + Obj + V-ing' (Cause Ongoing Action)", bn: "২. 'Have + Obj + V-ing' (চলমান প্রতিক্রিয়া ঘটানো)" },
            {
              en: "Make someone/something start or continue doing an action—OR tolerate/refuse behavior with 'won't have'!",
              bn: "কাউকে/কোনো যন্ত্রকে কোনো চলমান কাজে যুক্ত করা, অথবা 'won't have' দিয়ে অনাকাঙ্ক্ষিত আচরণ বরদাশত না করা",
            },
            "His witty opening had the entire hall laughing. · Within minutes, the mechanic had the generator humming smoothly. · I won't have you interrupting your sister!",
          ],
          [
            { en: "3. 'Get + Obj + V-ing' (Start Motion/Progress)", bn: "৩. 'Get + Obj + V-ing' (চালু বা গতিশীল করা)" },
            {
              en: "Successfully start a machine, process, or group moving after effort",
              bn: "চেষ্টা করে কোনো যন্ত্র, প্রকল্প বা দলকে সচল করা",
            },
            "After checking the logs, we finally got the notification stream running again. · That lively rhythm got everyone clapping.",
          ],
        ],
      },
      note: {
        en: "Also notice 'get + V3' as an informal Dynamic Passive (no separate object): 'He got promoted', 'The parcel got lost', 'My phone got soaked'. Here 'get' simply replaces 'be' for sudden or accidental passive events!",
        bn: "অনেক সময় আলাদা Object ছাড়াই হঠাৎ ঘটা Passive বোঝাতে 'get + V3' বসে: 'He got promoted', 'My umbrella got lost', 'They got stuck in traffic'।",
      },
    },
    {
      id: "passive-voice-of-causatives",
      heading: {
        en: "5. Turning Causative Sentences Into Passive Voice (The 'Be Made To' & 'Let' Laws)",
        bn: "৫. Causative বাক্যের Passive Voice ('Be Made To' এবং 'Let'-এর বিশেষ নিয়ম)",
      },
      body: {
        en: "Voice-change exams love testing Active-to-Passive transformations of causative verbs because THREE verbs behave unexpectedly when converted to Passive Voice! Memorize all five transformations in the table below.",
        bn: "Voice Change-এর পরীক্ষায় Causative Verb-এর প্রশ্ন প্রায়ই আসে, কারণ Passive করার সময় 'make', 'let' এবং 'help'-এর গঠনে বিশেষ পরিবর্তন ঘটে। নিচের ছকটি সম্পূর্ণ মনে রাখুন।",
      },
      table: {
        caption: {
          en: "Active → Passive Transformations of All 5 Causative Verbs",
          bn: "৫টি Causative Verb-এর Active থেকে Passive রূপান্তর",
        },
        headers: [
          { en: "Verb", bn: "Verb" },
          { en: "Active Causative", bn: "Active Causative" },
          { en: "Correct Passive Form & Rule", bn: "সঠিক Passive রূপ ও নিয়ম" },
        ],
        rows: [
          [
            "MAKE",
            "The invigilator made us switch off our phones.",
            "We were made TO switch off our phones. (MUST restore 'TO' in Passive! NEVER *were made switch off!)",
          ],
          [
            "LET (Sentence Passive)",
            "The librarian let the students borrow five books.",
            "The students were ALLOWED TO borrow five books. (Replace 'let' with 'be allowed to' — avoid '*were let borrow'!)",
          ],
          [
            "LET (Inner Passive)",
            "Don't let anyone mislead you.",
            "Don't let yourself BE misled. · Let the rules BE followed. (Formula: let + Object + BE + V3 — NO 'to'!)",
          ],
          [
            "HELP",
            "Ananya helped me configure Docker.",
            "I was helped TO configure Docker by Ananya. (Restore 'TO' in Passive!)",
          ],
          [
            "GET (Persuade)",
            "She got her team to adopt TypeScript.",
            "Her team was persuaded/got to adopt TypeScript. (In formal prose, 'was persuaded to' sounds much smoother than 'was got to'.)",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "The passengers were made wait outside in the rain, and he was let to enter the lab early.",
          correct: "The passengers were made to wait outside in the rain, and he was allowed to enter the lab early.",
          explanation: {
            en: "1) Passive 'be made' ALWAYS restores 'to' ('were made to wait'). 2) Never write '*was let to enter'—use 'was allowed / permitted to enter'.",
            bn: "১) Passive-এ 'were made to wait' ('to' বাধ্যতামূলক)। ২) 'let'-এর Passive-এ '*was let to' ভুল—বসবে 'was allowed to enter'।",
          },
        },
      ],
    },
    {
      id: "extended-and-lexical-causatives",
      heading: {
        en: "6. Extended Causative Verbs & Single-Word Lexical Causatives (Stop Overusing 'Make'!)",
        bn: "৬. অন্যান্য প্রযোজক ক্রিয়া ও এক-শব্দের ইংরেজি Causative Verb (বাংলা '-আনো'-র নিখুঁত অনুবাদ)",
      },
      body: {
        en: "A classic Bengali-to-English habit is translating every '-আনো' verb with 'make' ('*make the child eat', '*make me remember', '*make him see'). Native English already has crisp SINGLE-WORD Lexical Causatives for those ideas! Plus, know how formal causative verbs like 'cause', 'force', 'enable', and 'prevent' shape their verb complements.",
        bn: "বাংলাভাষী শিক্ষার্থীরা অনেক সময় 'খাওয়ানো', 'শেখানো', 'দেখানো', 'মনে করানো' অনুবাদ করতে গিয়ে '*make eat', '*make remember' লিখে ফেলেন—অথচ ইংরেজিতে এগুলোর প্রত্যেকের জন্য চমৎকার এক-শব্দের নিজস্ব Causative Verb আছে!",
      },
      table: {
        caption: {
          en: "Built-In English Single-Word Causatives (Instead of Clumsy '*Make + V1')",
          bn: "এক-শব্দের ইংরেজি Causative Verb (বাংলা '-আনো' ক্রিয়ার নির্ভুল প্রতিশব্দ)",
        },
        headers: [
          { en: "Base Verb (নিজে করা)", bn: "মূল ক্রিয়া" },
          { en: "Exact Lexical Causative (অন্যকে দিয়ে করানো)", bn: "এক-শব্দের Causative Verb" },
          { en: "Natural Example", bn: "স্বাভাবিক উদাহরণ" },
        ],
        rows: [
          ["eat (খাওয়া)", "feed (খাওয়ানো — NOT *make eat!)", "She fed the stray puppies near the gate."],
          ["see (দেখা)", "show (দেখানো — NOT *make see!)", "Please show me your notebook."],
          ["learn (শেখা)", "teach (শেখানো — NOT *make learn!)", "He teaches mathematics to Class 10 students."],
          ["know (জানা)", "inform / tell (জানানো)", "Inform the team as soon as the build passes."],
          ["remember (মনে পড়া)", "remind (মনে করানো — NOT *make remember!)", "Remind Kabir to carry his umbrella."],
          ["rise (ওঠা)", "raise (তোলা — transitive!)", "Raise your hand if you have a question."],
          ["lie (শোয়া)", "lay (শোয়ানো / রাখা — laid, laid)", "She gently laid the sleeping baby in the crib."],
          ["sit (বসা)", "seat / set (বসানো)", "The usher seated the guests in the front row."],
          ["fall (পড়া)", "fell (গাছ কাটা) / drop (ফেলা)", "Storms felled three old trees along the highway."],
          ["Ergative Verbs (Same Word = Both!)", "boil, melt, break, open, close, sink, grow, dry, wake", "'The milk boiled' (Intrans.) ↔ 'She boiled the milk' (Causative — NO 'make' needed!)."],
        ],
      },
      examples: [
        {
          en: "Formal Extended Causatives (+ Object + TO + V1): cause, force, compel, persuade, convince, allow, permit, enable, motivate, require, lead → 'Heavy fog caused the flight to divert.' · 'Next.js enables teams to ship faster.'",
          bn: "আনুষ্ঠানিক Causative Verb (cause, force, enable, allow, persuade)-এর পরে সর্বদা 'Object + to + V1' বসে।",
        },
        {
          en: "Negative Causatives (Preventing an Action — + Object + FROM + V-ing): prevent, stop, keep, prohibit → 'Good error handling keeps the app from crashing.'",
          bn: "কাজ থামানো বা বিরত রাখার Causative (prevent, stop, keep)-এর পরে 'Object + from + V-ing' বসে।",
        },
      ],
    },
    {
      id: "top-eight-causative-exam-traps",
      heading: {
        en: "7. Top 8 Causative Verb Exam Traps Audit (+ Stage 4 Complete!)",
        bn: "৭. Causative Verb-এর ৮টি সবচেয়ে বড় পরীক্ষার ফাঁদ ও সমাধান (+ Stage 4 সমাপ্তি!)",
      },
      body: {
        en: "Run through this 8-point audit right before the practice drill—mastering these eight contrasts guarantees 100% accuracy on causative grammar questions in school boards, SSC/RRB, and IELTS.",
        bn: "অনুশীলনী শুরুর আগে নিচের ৮টি ক্লাসিক ভুল ও তাদের সঠিক রূপ এক নজরে ঝালিয়ে নিন:",
      },
      table: {
        caption: {
          en: "8 High-Risk Causative Traps Repaired",
          bn: "Causative Verb-এর ৮টি প্রধান ভুল ও সঠিক রূপ",
        },
        headers: [
          { en: "Trap", bn: "ফাঁদ" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          ["1. Self-Action vs. Service", "*I cut my hair at the salon.", "I had / got my hair cut at the salon."],
          ["2. Passive Causative Word Order", "*I had repaired my watch.", "I had my watch repaired. (Object in the MIDDLE!)"],
          ["3. Active 'Get' Missing 'to'", "*I got my brother fix the fan.", "I got my brother to fix the fan."],
          ["4. Active 'Have / Make / Let' Adding 'to'", "*He had me to sign. / *Let her to go.", "He had me sign. / Let her go. / He made me wait."],
          ["5. Passive 'Be Made' Missing 'to'", "*We were made wait an hour.", "We were made to wait an hour."],
          ["6. Passive '*Be Let'", "*She was let to leave early.", "She was allowed to leave early."],
          ["7. V1 Instead of V3 After Thing", "*He had his phone steal / *got it repair.", "He had his phone stolen. / He got it repaired."],
          ["8. Passive Inside 'Let'", "*Don't let yourself to be cheated.", "Don't let yourself be cheated. (let + Obj + be + V3)"],
        ],
      },
      note: {
        en: "Stage 4 (Prepositions, Phrasal Verbs, Conjunctions, Non-Finite Verbs & Causatives — Lessons 29–35) is now 100% complete! Next up: Stage 5 — Phrases, Clauses, Conditionals, Voice & Narration.",
        bn: "অভিনন্দন—Stage 4 (পাঠ ২৯ থেকে ৩৫) সম্পূর্ণ হলো! এবার Stage 5-এ Phrases, Clauses, Conditionals, Voice ও Narration আয়ত্ত করার পালা।",
      },
    },
  ],
  drill: [
    {
      id: "l35-q1",
      prompt: {
        en: "Contrast Active 'have' vs. Active 'get' (with Person as Agent): 'I had the electrician ___ the loose fuse, and after a long chat we finally got the landlord ___ for the new wiring.'",
        bn: "Active 'have' এবং Active 'get'-এর নিয়ম মেনে সঠিক জোড়া বেছে নিন: 'I had the electrician ___ the loose fuse, and after a long chat we finally got the landlord ___ for the new wiring.'",
      },
      options: [
        "to replace / pay",
        "replace / to pay",
        "replace / pay",
        "replaced / to pay",
      ],
      correctIndex: 1,
      explanation: {
        en: "Active 'have + Person' takes BARE V1 ('replace'), whereas Active 'get + Person' MUST take 'to + V1' ('to pay').",
        bn: "Active 'have + ব্যক্তি'-তে 'to' ছাড়া V1 ('replace'), আর Active 'get + ব্যক্তি'-তে সবসময় 'to + V1' ('to pay') বসে।",
      },
    },
    {
      id: "l35-q2",
      prompt: {
        en: "Spot the ONLY sentence with correct Passive Causative word order (arranging a service):",
        bn: "অন্যকে দিয়ে কাজ করানো (Passive Causative)-এর সঠিক শব্দক্রম কোন বাক্যটিতে আছে?",
      },
      options: [
        "Riya had serviced her scooter before the monsoon began.",
        "Riya had her scooter service before the monsoon began.",
        "Riya had her scooter serviced before the monsoon began.",
        "Riya got serviced her scooter before the monsoon began.",
      ],
      correctIndex: 2,
      explanation: {
        en: "Follow 'S + have/get + Thing + V3' ('had her scooter serviced'). Writing 'had serviced her scooter' accidentally turns it into Past Perfect (she did it herself!).",
        bn: "সঠিক ক্রম হলো 'have/get + বস্তু + V3' ('had her scooter serviced')—বস্তুটি সবসময় মাঝখানে বসে।",
      },
    },
    {
      id: "l35-q3",
      prompt: {
        en: "Master Active vs. Passive 'make': 'The strict editor made every columnist ___ their sources, and last week Kabir was made ___ two entire paragraphs.'",
        bn: "Active ও Passive 'make'-এর সঠিক জোড়া বেছে নিন: 'The strict editor made every columnist ___ their sources, and last week Kabir was made ___ two entire paragraphs.'",
      },
      options: [
        "to verify / rewrite",
        "verify / to rewrite",
        "verify / rewrite",
        "verifying / to rewrite",
      ],
      correctIndex: 1,
      explanation: {
        en: "Active 'make' takes BARE V1 ('made every columnist verify'); Passive 'be made' MUST restore 'to' ('was made to rewrite').",
        bn: "Active-এ 'made ... verify' ('to' ছাড়া) এবং Passive-এ 'was made to rewrite' ('to'-সহ) বসে।",
      },
    },
    {
      id: "l35-q4",
      prompt: {
        en: "Master Active 'let' vs. its natural Passive replacement: 'My mentor let me ___ the production build, and because the rain grew heavy, the students ___ leave ten minutes early.'",
        bn: "Active 'let' এবং তার স্বাভাবিক Passive রূপের সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "to deploy / were let to",
        "deploy / were allowed to",
        "deploy / were let",
        "to deploy / were allowed to",
      ],
      correctIndex: 1,
      explanation: {
        en: "Active 'let + Person' takes BARE V1 ('let me deploy'); in Passive sentences, replace 'let' with 'be allowed to' ('were allowed to leave').",
        bn: "Active 'let'-এর পরে bare V1 ('deploy') বসে, আর Passive বাক্যে 'let'-এর বদলে 'were allowed to' বসে।",
      },
    },
    {
      id: "l35-q5",
      prompt: {
        en: "Apply Adversative 'have' (Unwanted Experience / Accident): 'While boarding the crowded metro at Esplanade, Aarav ___.'",
        bn: "অনভিপ্রেত দুর্ঘটনা বা ক্ষতির (Adversative 'have') সঠিক গঠন কোনটি: 'While boarding the crowded metro at Esplanade, Aarav ___.'",
      },
      options: [
        "had stolen his phone",
        "had his phone steal",
        "had his phone stolen",
        "got his phone to steal",
      ],
      correctIndex: 2,
      explanation: {
        en: "Unwanted incidents use the exact Passive Causative frame 'have / get + Object + V3': 'had his phone stolen'.",
        bn: "অনভিপ্রেত ক্ষতির ক্ষেত্রেও 'have/get + বস্তু + V3' ('had his phone stolen') বসে।",
      },
    },
    {
      id: "l35-q6",
      prompt: {
        en: "Conjugate Passive Causatives across Continuous & Perfect tenses: 'We ___ the study room repainted this week, and I ___ never ___ a coat tailored before.'",
        bn: "Continuous ও Present Perfect Tense-এ Passive Causative-এর সঠিক রূপ বেছে নিন:",
      },
      options: [
        "are having / have / had",
        "having / had / have",
        "have / am / having",
        "are having / did / have",
      ],
      correctIndex: 0,
      explanation: {
        en: "Present Continuous → 'are having [the study room] repainted'; Present Perfect → 'have never had [a coat] tailored'.",
        bn: "Present Continuous-এ 'are having ... repainted' এবং Present Perfect-এ 'have never had ... tailored' সম্পূর্ণ সঠিক।",
      },
    },
    {
      id: "l35-q7",
      prompt: {
        en: "Apply the Inner Passive rule with 'let': 'Careful—don't let yourself ___ by flashy fake discounts, and let every backup ___ before midnight.'",
        bn: "'Let'-এর ভেতরে Passive ('let + Obj + be + V3') নিয়ম মেনে সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "to be fooled / to be verified",
        "be fooled / be verified",
        "fooled / verified",
        "being fooled / be verifying",
      ],
      correctIndex: 1,
      explanation: {
        en: "Passive inside 'let' follows 'let + Object + BE + V3' (NO 'to'!): 'don't let yourself be fooled', 'let every backup be verified'.",
        bn: "'Let'-এর ভেতরের Passive গঠন হলো 'let + Object + be + V3' ('to' ছাড়া): 'be fooled', 'be verified'।",
      },
    },
    {
      id: "l35-q8",
      prompt: {
        en: "Use Continuous Causatives ('have / get + Object + V-ing') accurately: 'Her witty story had the whole class ___, and after swapping the cable Suman finally got the monitor ___ smoothly.'",
        bn: "চলমান Causative ('have/get + Obj + V-ing')-এর সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "to laugh / to run",
        "laughed / ran",
        "laughing / working",
        "laugh / to working",
      ],
      correctIndex: 2,
      explanation: {
        en: "'have + Person + V-ing' ('had the whole class laughing') and 'get + Thing + V-ing' ('got the monitor working') express causing an ongoing action/operation.",
        bn: "চলমান প্রতিক্রিয়া বা যন্ত্র সচল করা বোঝাতে 'had ... laughing' এবং 'got ... working' (V-ing) বসে।",
      },
    },
    {
      id: "l35-q9",
      prompt: {
        en: "Choose the sentence that uses BOTH 'make + Obj + Adj' AND 'help' (Active/Passive) accurately:",
        bn: "'Make + Obj + Adj' এবং 'help'-এর সঠিক ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "Your calm teamwork made the client confident, and Ananya helped me organize the folders.",
        "Your calm teamwork made the client confidently, and I was helped organize the folders.",
        "Your calm teamwork made confident the client, and Ananya helped me organizing the folders.",
        "Your calm teamwork got the client to confident, and Ananya helped to me organize the folders.",
      ],
      correctIndex: 0,
      explanation: {
        en: "'make + Obj + Adjective' ('made the client confident' — NOT adverb 'confidently') and active 'help + Obj + (to) V1' ('helped me organize') are both spotless.",
        bn: "'made the client confident' (Adjective) এবং 'helped me organize' (Active bare V1)—দুটোই সম্পূর্ণ নির্ভুল।",
      },
    },
    {
      id: "l35-q10",
      prompt: {
        en: "Compare the two sentences: (A) 'Meera painted her gate yesterday.' vs. (B) 'Meera had her gate painted yesterday.' What is the exact difference?",
        bn: "(A) 'Meera painted her gate yesterday.' এবং (B) 'Meera had her gate painted yesterday.' — দুটির মধ্যে মূল পার্থক্য কী?",
      },
      options: [
        "(A) is Past Perfect; (B) is Past Simple",
        "In (A), Meera painted the gate herself; in (B), she arranged for someone else to paint it",
        "In (A), someone else painted it; in (B), Meera painted it herself",
        "Both sentences have identical meaning",
      ],
      correctIndex: 1,
      explanation: {
        en: "(A) Active Past Simple = Meera did the painting personally. (B) Passive Causative ('had + Thing + V3') = Meera hired/arranged for a painter to do it.",
        bn: "(A) মীরা নিজেই গেটটি রং করেছে; আর (B) মীরা অন্য কাউকে দিয়ে গেটটি রং করিয়েছে।",
      },
    },
    {
      id: "l35-q11",
      prompt: {
        en: "Choose natural single-word English Lexical Causatives instead of clumsy '*make + V1': 'Grandma went out to ___ the birds, please ___ me to lock the balcony, and ___ your voice slightly so the back row can hear.'",
        bn: "স্বাভাবিক এক-শব্দের ইংরেজি Causative Verb-এর সঠিক ক্রম বেছে নিন:",
      },
      options: [
        "eat / remember / rise",
        "feed / remind / raise",
        "make eat / inform / arise",
        "feed / remember / raise",
      ],
      correctIndex: 1,
      explanation: {
        en: "'feed' = cause to eat (খাওয়ানো), 'remind' = cause to remember (মনে করানো), 'raise' = cause to rise (তোলা/বাড়ানো).",
        bn: "খাওয়ানো = 'feed', মনে করানো = 'remind', এবং আওয়াজ বাড়ানো/তোলা = 'raise'।",
      },
    },
    {
      id: "l35-q12",
      prompt: {
        en: "Spot the ONLY sentence completely free of Causative Verb errors (including questions, negatives, and formal causatives):",
        bn: "নিচের কোন বাক্যটিতে Causative Verb-এর কোনো ভুল নেই?",
      },
      options: [
        "Did you have your spectacles adjusted yesterday, and did heavy fog cause the express train to delay?",
        "Had you your spectacles adjusted yesterday, and did heavy fog make the express train to delay?",
        "Did you got your spectacles adjust yesterday, and heavy fog prevented the train to arrive?",
        "Did you have adjusted your spectacles yesterday, and we must get someone fix the lock?",
      ],
      correctIndex: 0,
      explanation: {
        en: "'Did you have [your spectacles] adjusted?' uses proper 'Did'-support + 'Thing + V3', and formal causative 'cause' takes 'Object + to + V1' ('cause the express train to delay'). Notice also: 'prevent' takes 'from + V-ing'.",
        bn: "'Did you have your spectacles adjusted?' (সঠিক প্রশ্ন ও মধ্যবর্তী Object) এবং 'cause ... to delay'—উভয়ই সম্পূর্ণ নিখুঁত।",
      },
    },
  ],
};
