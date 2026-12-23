import { LessonContent } from "../types";

export const lesson05: LessonContent = {
  number: "05",
  slug: "number-and-countability",
  stage: "stage-1",
  cefr: "A1",
  readTime: "16 min read",
  title: {
    en: "Number (Singular & Plural) & Countability",
    bn: "বচন (একবচন-বহুবচন) ও গণনযোগ্যতা",
  },
  subtitle: {
    en: "Master every rule of English Number—from regular spelling patterns and Latin/Greek plurals to always-plural pair nouns, meaning-shifting plurals, and countable vs. uncountable nouns.",
    bn: "ইংরেজি বচন ও গণনযোগ্যতার খুঁটিনাটি সম্পূর্ণ শিখুন—সাধারণ ও ব্যতিক্রমী বহুবচন, গ্রিক-ল্যাটিন বহুবচন, জোড়া বিশেষ্য, অর্থবদলকারী বহুবচন এবং Countable ও Uncountable Noun-এর সম্পূর্ণ নিয়ম।",
  },
  sections: [
    {
      id: "regular-plural-rules",
      heading: {
        en: "1. Singular vs. Plural & All Regular Spelling Rules",
        bn: "১. একবচন-বহুবচন (Number) এবং নিয়মিত বহুবচন গঠনের সব নিয়ম",
      },
      body: {
        en: "Number tells us whether a noun refers to ONE item (Singular: book, child) or MORE THAN ONE (Plural: books, children). Most countable nouns form plurals by adding '-s' or '-es', following strict spelling patterns tied to their ending letters and sounds.",
        bn: "Noun-এর সংখ্যা একটি হলে তাকে Singular Number (একবচন) এবং একের বেশি হলে তাকে Plural Number (বহুবচন) বলে। অধিকাংশ Countable Noun-এর শেষে '-s' বা '-es' যোগ করে বহুবচন করা হয়, তবে শব্দের শেষের বর্ণ ও ধ্বনি অনুযায়ী বানানের নির্দিষ্ট নিয়ম আছে।",
      },
      table: {
        caption: {
          en: "Complete Regular Plural Spelling Rules & Key Exceptions",
          bn: "নিয়মিত বহুবচন গঠনের সম্পূর্ণ নিয়ম ও প্রধান ব্যতিক্রম",
        },
        headers: [
          { en: "Word Ending", bn: "শব্দের শেষ বর্ণ" },
          { en: "Rule", bn: "নিয়ম" },
          { en: "Examples", bn: "উদাহরণ" },
          { en: "Important Exceptions", bn: "গুরুত্বপূর্ণ ব্যতিক্রম" },
        ],
        rows: [
          [
            { en: "Most nouns", bn: "অধিকাংশ Noun" },
            { en: "Add -s", bn: "শুধু -s যোগ হয়" },
            "book → books, pen → pens, dog → dogs",
            "—",
          ],
          [
            "-s, -ss, -sh, -ch, -x, -z",
            { en: "Add -es (sibilant sounds)", bn: "-es যোগ হয়" },
            "bus → buses, class → classes, brush → brushes, watch → watches, box → boxes, quiz → quizzes",
            {
              en: "When 'ch' sounds like /k/: stomach → stomachs, monarch → monarchs",
              bn: "'ch'-এর উচ্চারণ 'ক' হলে শুধু -s: stomachs, monarchs",
            },
          ],
          [
            { en: "Consonant + y", bn: "ব্যঞ্জনবর্ণ + y" },
            { en: "Change y → ies", bn: "y বাদ দিয়ে -ies বসে" },
            "baby → babies, city → cities, story → stories, lady → ladies",
            {
              en: "Proper nouns keep y: the Kennedys, two Marys",
              bn: "Proper Noun-এ y বদলায় না: two Marys",
            },
          ],
          [
            { en: "Vowel + y", bn: "স্বরবর্ণ + y" },
            { en: "Simply add -s", bn: "শুধু -s যোগ হয়" },
            "boy → boys, day → days, key → keys, monkey → monkeys",
            "—",
          ],
          [
            { en: "Consonant + o", bn: "ব্যঞ্জনবর্ণ + o" },
            { en: "Usually add -es", bn: "সাধারণত -es বসে" },
            "potato → potatoes, tomato → tomatoes, hero → heroes, echo → echoes",
            {
              en: "Music / shortened / modern words take -s: photo → photos, piano → pianos, kilo → kilos, memo → memos, zero → zeros/zeroes",
              bn: "সংক্ষিপ্ত বা আধুনিক শব্দে শুধু -s: photos, pianos, kilos, solos",
            },
          ],
          [
            { en: "Vowel + o", bn: "স্বরবর্ণ + o" },
            { en: "Add -s", bn: "শুধু -s যোগ হয়" },
            "radio → radios, studio → studios, bamboo → bamboos, zoo → zoos",
            "—",
          ],
          [
            "-f or -fe",
            { en: "Change f/fe → ves", bn: "f/fe বদলে -ves হয়" },
            "leaf → leaves, knife → knives, wife → wives, wolf → wolves, thief → thieves, loaf → loaves, shelf → shelves",
            {
              en: "Keep f + s: roof → roofs, chief → chiefs, belief → beliefs, proof → proofs, chef → chefs, safe → safes, cliff → cliffs (scarf/dwarf take both)",
              bn: "অনেক শব্দে শুধু -s হয়: roofs, chiefs, beliefs, proofs, chefs, safes, cliffs",
            },
          ],
        ],
      },
      note: {
        en: "Pronunciation of '-s/-es': /s/ after voiceless sounds (cats, books), /z/ after voiced sounds & vowels (dogs, pens, days), and /ɪz/ (adds an extra syllable!) after sibilants (buses, watches, boxes).",
        bn: "বহুবচনের '-s/-es' তিনভাবে উচ্চারিত হয়: অঘোষ ধ্বনির পরে 'স' (cats, books), ঘোষ ধ্বনি ও স্বরধ্বনির পরে 'জ' (dogs, days), আর s/sh/ch/x/z-এর পরে 'ইজ' (buses, watches — এতে একটি বাড়তি সিলেবল যোগ হয়)।",
      },
    },
    {
      id: "irregular-and-zero-plurals",
      heading: {
        en: "2. Irregular Plurals & Zero (Unchanged) Plurals",
        bn: "২. অনিয়মিত বহুবচন (Irregular) ও অপরিবর্তিত বহুবচন (Zero Plural)",
      },
      body: {
        en: "Old English left us a core group of high-frequency nouns that change their internal vowel, add '-en', or stay completely identical in singular and plural. Never attach '-s' to these irregular forms.",
        bn: "কিছু অতি পরিচিত ইংরেজি শব্দ '-s/-es' না নিয়ে ভেতরের স্বরবর্ণ বদলে, শেষে '-en' যোগ করে, অথবা একবচন ও বহুবচনে সম্পূর্ণ একই থেকে বহুবচন গঠন করে।",
      },
      table: {
        caption: { en: "Core Irregular & Zero Plurals", bn: "প্রধান অনিয়মিত ও অপরিবর্তিত বহুবচন" },
        headers: [
          { en: "Pattern", bn: "ধরন" },
          { en: "Singular → Plural", bn: "একবচন → বহুবচন" },
        ],
        rows: [
          [
            { en: "Internal Vowel Change (Mutation)", bn: "ভেতরের স্বরবর্ণ পরিবর্তন" },
            "man → men · woman → women · foot → feet · tooth → teeth · goose → geese · mouse → mice · louse → lice",
          ],
          [
            { en: "-en / -ren Ending", bn: "শেষে -en / -ren যোগ" },
            "child → children · ox → oxen · brother → brethren (members of a community/order)",
          ],
          [
            { en: "Zero Plural (Identical Form)", bn: "একই রূপ (কোনো পরিবর্তন নেই)" },
            "sheep → sheep · deer → deer · aircraft → aircraft · spacecraft → spacecraft · series → series · species → species · crossroads → crossroads · headquarters → headquarters · means → means · salmon → salmon · trout → trout",
          ],
          [
            { en: "Person & Fish Nuance", bn: "Person ও Fish-এর সূক্ষ্ম পার্থক্য" },
            {
              en: "person → people (everyday) / persons (legal/official: 'Max 6 persons'). fish → fish (count/food) / fishes (different species of fish).",
              bn: "person → সাধারণত people (আইনি/দাপ্তরিক অর্থে persons)। fish → একজাতীয় একাধিক মাছ হলে fish, কিন্তু ভিন্ন ভিন্ন প্রজাতির মাছ হলে fishes।",
            },
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "The farmer kept twenty sheeps and five deers.",
          correct: "The farmer kept twenty sheep and five deer.",
          explanation: {
            en: "'Sheep' and 'deer' are zero-plural nouns—never add '-s' to them.",
            bn: "'Sheep' ও 'deer'-এর একবচন ও বহুবচন একই থাকে; কখনো '-s' যোগ হয় না।",
          },
        },
        {
          incorrect: "Three childrens were playing near the gate.",
          correct: "Three children were playing near the gate.",
          explanation: {
            en: "'Children' is already plural; adding '-s' creates a double plural error.",
            bn: "'Children' নিজেই বহুবচন, তাই এর সাথে আবার '-s' বসানো ভুল।",
          },
        },
      ],
    },
    {
      id: "foreign-latin-greek-plurals",
      heading: {
        en: "3. Foreign Plurals (Latin & Greek Academic Words)",
        bn: "৩. ল্যাটিন ও গ্রিক শব্দ থেকে আসা বহুবচন (Academic Plurals)",
      },
      body: {
        en: "Scientific, academic, and formal English borrows heavily from Latin and Greek and often preserves their original plural endings. Knowing these is essential for higher reading, university writing, and competitive exams.",
        bn: "বিজ্ঞান, শিক্ষা ও আনুষ্ঠানিক ইংরেজিতে বহু ল্যাটিন ও গ্রিক শব্দ তাদের মূল বহুবচন রূপ ধরে রেখেছে। উচ্চতর পড়াশোনা ও পরীক্ষার জন্য নিচের তালিকাটি অত্যন্ত জরুরি।",
      },
      table: {
        caption: { en: "Essential Latin & Greek Singular–Plural Pairs", bn: "গুরুত্বপূর্ণ ল্যাটিন ও গ্রিক একবচন-বহুবচন" },
        headers: [
          { en: "Ending Shift", bn: "রূপান্তর" },
          { en: "Singular → Plural", bn: "একবচন → বহুবচন" },
        ],
        rows: [
          ["-is → -es", "crisis → crises · analysis → analyses · basis → bases · thesis → theses · axis → axes · oasis → oases · diagnosis → diagnoses · hypothesis → hypotheses"],
          ["-um → -a", "datum → data · medium → media (or mediums) · curriculum → curricula (or curriculums) · memorandum → memoranda · bacterium → bacteria · erratum → errata · stratum → strata"],
          ["-on → -a", "phenomenon → phenomena · criterion → criteria"],
          ["-us → -i", "alumnus → alumni · cactus → cacti (or cactuses) · focus → foci (or focuses) · fungus → fungi · nucleus → nuclei · radius → radii · syllabus → syllabi (or syllabuses) · stimulus → stimuli"],
          ["-a → -ae", "alumna → alumnae · antenna → antennae (insects) / antennas (radio) · formula → formulae (science) / formulas (general) · larva → larvae · vertebra → vertebrae"],
          ["-ex / -ix → -ices", "index → indices (math/economics) / indexes (books) · appendix → appendices (books) / appendixes (medical) · matrix → matrices · vertex → vertices"],
        ],
      },
      note: {
        en: "Watch 'agenda' and 'data': Historically plural (agendum → agenda; datum → data), in modern English 'agenda' is strictly singular (plural: agendas), while 'data' is used as a plural in formal science ('These data show...') and as an uncountable singular in everyday tech/business ('The data is ready').",
        bn: "সতর্কতা: 'criteria' এবং 'phenomena' বহুবচন—এদের একবচন হলো 'criterion' ও 'phenomenon' (ভুলেও 'a criteria' লিখবেন না)। 'Data' বিজ্ঞানে বহুবচন এবং সাধারণ প্রযুক্তিতে একবচন হিসেবে ব্যবহৃত হয়।",
      },
    },
    {
      id: "compounds-letters-abbreviations",
      heading: {
        en: "4. Plurals of Compound Nouns, Letters, Numbers & Abbreviations",
        bn: "৪. Compound Noun, বর্ণ, সংখ্যা ও সংক্ষিপ্ত শব্দের বহুবচন",
      },
      body: {
        en: "For compound nouns, add the plural '-s' to the PRINCIPAL (head) noun—not blindly to the last word. When there is no clear head noun (like 'grown-up' or 'forget-me-not'), add '-s' at the very end.",
        bn: "যৌগিক বিশেষ্য (Compound Noun)-এর বহুবচন করার সময় সবসময় মূল শব্দটির (Head Noun) সাথে '-s' যোগ করতে হয়, শেষের শব্দের সাথে নয়। তবে মূল Noun স্পষ্ট না থাকলে একেবারে শেষে '-s' বসে।",
      },
      table: {
        caption: { en: "Compound, Letter & Abbreviation Plural Rules", bn: "যৌগিক শব্দ, বর্ণ ও সংক্ষিপ্ত রূপের বহুবচন" },
        headers: [
          { en: "Category", bn: "ধরন" },
          { en: "Rule & Examples", bn: "নিয়ম ও উদাহরণ" },
        ],
        rows: [
          [
            { en: "Noun + Preposition + Noun", bn: "মূল শব্দ শুরুতে থাকলে" },
            "mother-in-law → mothers-in-law · commander-in-chief → commanders-in-chief · passer-by → passers-by · looker-on → lookers-on · editor-in-chief → editors-in-chief",
          ],
          [
            { en: "Modifier + Main Noun", bn: "মূল শব্দ শেষে থাকলে" },
            "step-son → step-sons · fountain pen → fountain pens · maid-servant → maid-servants · cupful → cupfuls · spoonful → spoonfuls",
          ],
          [
            { en: "Man / Woman + Profession", bn: "Man / Woman যুক্ত পেশা" },
            {
              en: "BOTH words become plural: man-servant → men-servants · woman-doctor → women-doctors. (Exception: 'man-eater → man-eaters', 'woman-hater → woman-haters' because 'man/woman' is the object.)",
              bn: "উভয় অংশই বহুবচন হয়: men-servants, women-doctors। (ব্যতিক্রম: man-eaters — এখানে 'man' কাজের লক্ষ্য/Object।)",
            },
          ],
          [
            { en: "No Head Noun", bn: "মূল Noun না থাকলে" },
            "grown-up → grown-ups · forget-me-not → forget-me-nots · merry-go-round → merry-go-rounds",
          ],
          [
            { en: "Letters, Figures & Abbreviations", bn: "বর্ণ, সংখ্যা ও সংক্ষিপ্ত রূপ" },
            {
              en: "Use 's for lowercase letters to avoid confusion: Dot your i's and cross your t's. Use plain -s (no apostrophe) for decades & acronyms: the 1990s, MPs, PhDs, VIPs, ATM PINs.",
              bn: "ছোট অক্ষরের বহুবচনে 's বসে (i's, t's); কিন্তু দশক বা সংক্ষিপ্ত শব্দের বহুবচনে অ্যাপস্ট্রফি ছাড়া শুধু -s বসে: 1990s, MPs, PhDs, VIPs।",
            },
          ],
        ],
      },
    },
    {
      id: "special-number-traps",
      heading: {
        en: "5. Special Number Traps & Nouns Whose Meaning Changes in Plural",
        bn: "৫. বচনের বিশেষ ফাঁদ ও বহুবচনে অর্থ বদলে যাওয়া Noun",
      },
      body: {
        en: "Form and grammar do not always match. Some nouns look plural (ending in '-s') yet take a SINGULAR verb; others look singular yet take a PLURAL verb; pair tools/garments are ALWAYS plural; and certain nouns shift meaning completely when you add '-s'.",
        bn: "ইংরেজিতে দেখতে বহুবচন মনে হলেও অনেক শব্দ আসলে একবচন, আবার দেখতে একবচন হলেও অনেক শব্দ বহুবচন ক্রিয়া নেয়। আবার কিছু শব্দের সাথে '-s' যোগ করলে পুরো অর্থটাই বদলে যায়।",
      },
      table: {
        caption: { en: "Four High-Frequency Number Traps", bn: "বচনের ৪টি গুরুত্বপূর্ণ ব্যতিক্রমী শ্রেণি" },
        headers: [
          { en: "Group", bn: "শ্রেণি" },
          { en: "Verb Agreement", bn: "Verb-এর নিয়ম" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "Plural in Form, Singular in Use", bn: "দেখতে বহুবচন, আসলে একবচন" },
            { en: "SINGULAR verb (is / was / has)", bn: "একবচন Verb বসে" },
            "news, physics, mathematics, economics, politics, ethics, linguistics, innings, billiards, darts, measles, mumps, rickets, summons (pl: summonses)",
          ],
          [
            { en: "Singular in Form, Plural in Use", bn: "দেখতে একবচন, আসলে বহুবচন" },
            { en: "PLURAL verb (are / were / have)", bn: "বহুবচন Verb বসে" },
            "police, cattle, people, folk, poultry, clergy, gentry, peasantry, vermin, infantry, cavalry (Never write 'cattles' or 'polices'!)",
          ],
          [
            { en: "Always-Plural Pair & Collective Objects", bn: "সর্বদা বহুবচন (জোড়া ও বিশেষ বস্তু)" },
            { en: "PLURAL verb — count with 'a pair of'", bn: "বহুবচন Verb — গুনতে 'a pair of' বসে" },
            "scissors, trousers, pants, jeans, shorts, spectacles, glasses, binoculars, pliers, tongs, tweezers, scales, alms, riches, savings, belongings, surroundings, congratulations, thanks, wages",
          ],
          [
            { en: "Unit Nouns after Definite Numbers", bn: "নির্দিষ্ট সংখ্যার পরে একক" },
            { en: "Stay SINGULAR after a number; take -s with 'of'", bn: "সংখ্যার পরে একবচন, 'of'-এর আগে বহুবচন" },
            "two dozen eggs · five hundred rupees · three thousand people  VS.  dozens of eggs · hundreds of rupees · thousands of people",
          ],
        ],
      },
      examples: [
        { en: "wood (material: কাঠ) vs. woods (forest: বন/জঙ্গল)  |  water (জল) vs. waters (sea/ocean area: জলরাশি)", bn: "wood (কাঠ) বনাম woods (বন)  |  water (জল) বনাম waters (সমুদ্র বা বিশাল জলরাশি)" },
        { en: "good (benefit/virtue: মঙ্গল) vs. goods (merchandise: পণ্যসামগ্রী)  |  custom (tradition: প্রথা) vs. customs (border duty: শুল্ক বিভাগ)", bn: "good (ভালো/মঙ্গল) বনাম goods (পণ্য)  |  custom (প্রথা) বনাম customs (শুল্ক)" },
        { en: "advice (counsel: উপদেশ) vs. advices (commercial/official notices: ব্যবসায়িক সংবাদ)  |  air (বাতাস) vs. airs (pretentious manners: অহংকারী ভাব)", bn: "advice (উপদেশ) বনাম advices (সংবাদ/বিজ্ঞপ্তি)  |  air (বাতাস) বনাম airs (দেমাগ/ভাব)" },
        { en: "force (strength: শক্তি) vs. forces (troops: সেনাবাহিনী)  |  return (coming back: ফেরা) vs. returns (profit/tax stats: আয়-ব্যয়ের হিসাব)", bn: "force (শক্তি) বনাম forces (সশস্ত্র বাহিনী)  |  return (প্রত্যাবর্তন) বনাম returns (আয়ের হিসাব)" },
        { en: "cloth → cloths (pieces of fabric: কাপড়ের টুকরো) vs. clothes (garments worn: পোশাক-পরিচ্ছদ)", bn: "cloths (সেলাইহীন কাপড়ের টুকরো) বনাম clothes (পরিধেয় পোশাক)" },
      ],
      comparisons: [
        {
          incorrect: "The cattles are grazing, and my scissor is blunt.",
          correct: "The cattle are grazing, and my scissors are blunt (or: my pair of scissors is blunt).",
          explanation: {
            en: "'Cattle' is already plural (never 'cattles'). 'Scissors' is always plural unless preceded by 'a pair of'.",
            bn: "'Cattle' নিজেই বহুবচন ('cattles' ভুল)। আর 'scissors' সর্বদা বহুবচন Verb নেয়; তবে 'a pair of scissors' হলে 'is' বসে।",
          },
        },
        {
          incorrect: "He bought three dozens bananas for two hundreds rupees.",
          correct: "He bought three dozen bananas for two hundred rupees.",
          explanation: {
            en: "Do not add '-s' to 'dozen', 'score', 'hundred', 'thousand', or 'million' right after a definite number.",
            bn: "নির্দিষ্ট সংখ্যার (two, three, five) ঠিক পরে dozen, hundred, thousand-এর সাথে '-s' বসে না।",
          },
        },
      ],
    },
    {
      id: "countable-vs-uncountable",
      heading: {
        en: "6. Countable vs. Uncountable Nouns & Partitives (Unit Counters)",
        bn: "৬. Countable বনাম Uncountable Noun এবং পরিমাপক শব্দ (Partitives)",
      },
      body: {
        en: "Countable Nouns can be counted individually (1 chair, 3 chairs), take 'a/an' in singular, and have plural forms. Uncountable (Mass) Nouns represent substances, liquids, gases, abstract ideas, or whole categories treated as one mass—they NEVER take 'a/an', numbers, or plural '-s', and they ALWAYS take a singular verb. To count them, place a Partitive (unit phrase) in front.",
        bn: "যেসব Noun সংখ্যা দিয়ে আলাদাভাবে গোনা যায় (one pen, two pens), সেগুলো Countable Noun। আর যেসব পদার্থ, তরল, গুণ বা সমষ্টিগত জিনিস সরাসরি গোনা যায় না, সেগুলো Uncountable Noun—এদের আগে কখনো a/an বা সংখ্যা বসে না, শেষে '-s' হয় না এবং এরা সবসময় একবচন Verb নেয়। এদের গুনতে হলে আগে একটি পরিমাপক অংশ (Partitive) বসাতে হয়।",
      },
      formula: "Countable: a/an, one, two, many, few, a number of   |   Uncountable: some, much, little, a great deal of + Singular Verb",
      table: {
        caption: {
          en: "Most Frequently Mistaken Uncountable Nouns & Their Partitives",
          bn: "সবচেয়ে বেশি ভুল হওয়া Uncountable Noun ও তাদের সঠিক পরিমাপক",
        },
        headers: [
          { en: "Category", bn: "শ্রেণি" },
          { en: "Uncountable Nouns (NO a/an, NO -s)", bn: "Uncountable Noun (a/an ও -s নিষিদ্ধ)" },
          { en: "How to Count (Partitives)", bn: "গণনার সঠিক উপায় (Partitive)" },
        ],
        rows: [
          [
            { en: "Information & Advice", bn: "তথ্য ও উপদেশ" },
            "advice, information, news, knowledge, research, evidence, homework, work, progress",
            "a piece of advice/information/news · an item of news · a piece/bit of homework",
          ],
          [
            { en: "Everyday Objects & Groups", bn: "আসবাব ও সামগ্রী" },
            "furniture, luggage, baggage, equipment, machinery, jewellery, stationery, clothing, cutlery, crockery, traffic, accommodation",
            "a piece/article of furniture · a piece/item of luggage · a piece of equipment · an article of clothing",
          ],
          [
            { en: "Nature, Food & Materials", bn: "খাদ্য, প্রকৃতি ও উপাদান" },
            "bread, toast, butter, rice, sugar, water, milk, soap, paper, chalk, grass, scenery, weather, poetry, hair",
            "a loaf/slice of bread · a bar of soap · a sheet/piece of paper · a grain of rice · a blade of grass · a poem (instead of 'a poetry') · a strand of hair",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "The sceneries of Darjeeling are breathtaking, and she packed three luggages.",
          correct: "The scenery of Darjeeling is breathtaking, and she packed three pieces of luggage.",
          explanation: {
            en: "'Scenery' and 'luggage' are uncountable—never pluralize them; use a singular verb for 'scenery' and 'pieces of' to count 'luggage'.",
            bn: "'Scenery' এবং 'luggage' উভয়ই Uncountable—কখনো 'sceneries' বা 'luggages' হয় না।",
          },
        },
        {
          incorrect: "I have many works to finish and need an advice from you.",
          correct: "I have a lot of work (or: many tasks) to finish and need a piece of advice from you.",
          explanation: {
            en: "'Work' (effort/tasks) and 'advice' are uncountable. Use 'a lot of work' or 'many tasks', and 'some advice' / 'a piece of advice'.",
            bn: "সাধারণ অর্থে 'work' ও 'advice' Uncountable; তাই 'many works' বা 'an advice' ভুল।",
          },
        },
      ],
    },
    {
      id: "dual-use-nouns",
      heading: {
        en: "7. Dual-Use Nouns (Both Countable & Uncountable with Different Meanings)",
        bn: "৭. দ্বৈত-ব্যবহারের Noun (অর্থভেদে Countable ও Uncountable উভয়ই)",
      },
      body: {
        en: "Many English nouns can switch between Uncountable (general substance/concept) and Countable (a specific unit, item, or event). Recognizing the meaning shift prevents confusion in advanced reading and writing.",
        bn: "ইংরেজির বেশ কিছু শব্দ সাধারণ উপাদান বা ধারণা বোঝালে Uncountable হয়, কিন্তু কোনো নির্দিষ্ট বস্তু, একক বা ঘটনা বোঝালে Countable হয়ে যায়। নিচের পার্থক্যগুলো স্পষ্টভাবে মনে রাখুন।",
      },
      table: {
        caption: { en: "Uncountable vs. Countable Meaning Shifts", bn: "Uncountable বনাম Countable অর্থের পরিবর্তন" },
        headers: [
          { en: "Noun", bn: "শব্দ" },
          { en: "Uncountable Meaning", bn: "Uncountable (সাধারণ উপাদান/ধারণা)" },
          { en: "Countable Meaning", bn: "Countable (নির্দিষ্ট বস্তু/ঘটনা)" },
        ],
        rows: [
          ["paper", { en: "material: I need some paper to write on.", bn: "কাগজ (উপাদান)" }, { en: "newspaper / essay: He bought a paper (newspaper) and wrote two papers.", bn: "খবরের কাগজ বা গবেষণাপত্র" }],
          ["glass", { en: "material: The window is made of glass.", bn: "কাঁচ (উপাদান)" }, { en: "drinking vessel: Please bring me two glasses of water.", bn: "পান করার গ্লাস" }],
          ["hair", { en: "all hair on the head: Her hair is long.", bn: "মাথার সমস্ত চুল" }, { en: "individual strand: I found a hair in the soup.", bn: "একটি আলাদা চুল" }],
          ["work", { en: "labor / job: Hard work pays off.", bn: "পরিশ্রম বা কাজ" }, { en: "creative masterpiece: The complete works of Tagore.", bn: "সাহিত্যকর্ম বা শিল্পকর্ম" }],
          ["time", { en: "general clock/duration: We don't have much time.", bn: "সময়" }, { en: "occasions: I have read this poem three times.", bn: "বার বা উপলক্ষ" }],
          ["experience", { en: "accumulated skill: She has five years of experience.", bn: "কর্মদক্ষতা/অভিজ্ঞতা" }, { en: "specific event: The trek was an unforgettable experience.", bn: "নির্দিষ্ট একটি ঘটনা" }],
          ["iron", { en: "metal: Bridges are built of iron.", bn: "লোহা (ধাতু)" }, { en: "pressing appliance: Switch off the iron.", bn: "কাপড় ইস্ত্রি করার যন্ত্র" }],
          ["coffee / tea", { en: "substance: Coffee grows in tropical climates.", bn: "কফি/চা (পানীয় উপাদান)" }, { en: "cups ordered: Two coffees and a tea, please.", bn: "নির্দিষ্ট কাপ কফি/চা" }],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l05-q1",
      prompt: {
        en: "Which group contains ONLY correct plural forms?",
        bn: "নিচের কোন গ্রুপটিতে সবকটি বহুবচন সম্পূর্ণ সঠিক?",
      },
      options: [
        "roofs, photos, chiefs, stomachs",
        "rooves, photoes, chieves, stomaches",
        "roofs, photoes, chiefs, stomachs",
        "rooves, photos, chiefs, stomaches",
      ],
      correctIndex: 0,
      explanation: {
        en: "'Roof', 'chief', 'photo', and 'stomach' (hard /k/ sound) all form plurals simply by adding '-s'.",
        bn: "'Roof', 'photo', 'chief' এবং 'stomach' ('ক' উচ্চারণ) — সবকটির শেষে শুধু '-s' যোগ হয়।",
      },
    },
    {
      id: "l05-q2",
      prompt: {
        en: "Choose the correct plural of the Latin/Greek nouns 'criterion' and 'crisis':",
        bn: "'Criterion' এবং 'crisis'-এর সঠিক বহুবচন কোন জোড়াটি?",
      },
      options: [
        "criterions / crisises",
        "criteria / crises",
        "criterias / crises",
        "criteria / crisises",
      ],
      correctIndex: 1,
      explanation: {
        en: "Greek '-on' shifts to '-a' (criterion → criteria) and '-is' shifts to '-es' (crisis → crises).",
        bn: "গ্রিক নিয়মে '-on' বদলে '-a' (criteria) এবং '-is' বদলে '-es' (crises) হয়।",
      },
    },
    {
      id: "l05-q3",
      prompt: {
        en: "Which sentence uses 'scissors' and 'cattle' correctly?",
        bn: "'Scissors' এবং 'cattle'-এর সঠিক ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "The cattles are in the field, and this scissor is sharp.",
        "The cattle is in the field, and these scissors is sharp.",
        "The cattle are in the field, and these scissors are sharp.",
        "The cattle are in the field, and these scissors is sharp.",
      ],
      correctIndex: 2,
      explanation: {
        en: "Both 'cattle' (never 'cattles') and 'scissors' (always plural without 'a pair of') take plural verbs.",
        bn: "'Cattle' ও 'scissors' উভয়ই বহুবচন, তাই দুটোর সাথেই 'are' বসবে।",
      },
    },
    {
      id: "l05-q4",
      prompt: {
        en: "Select the correct plural form of 'commander-in-chief' and 'woman-doctor':",
        bn: "'Commander-in-chief' ও 'woman-doctor'-এর সঠিক বহুবচন কোনটি?",
      },
      options: [
        "commander-in-chiefs / woman-doctors",
        "commanders-in-chief / women-doctors",
        "commanders-in-chiefs / women-doctors",
        "commanders-in-chief / woman-doctors",
      ],
      correctIndex: 1,
      explanation: {
        en: "Pluralize the head noun ('commanders-in-chief'), and pluralize BOTH parts in 'woman-doctor' ('women-doctors').",
        bn: "প্রথমটিতে মূল শব্দ 'commander' বহুবচন হয় ('commanders-in-chief') এবং দ্বিতীয়টিতে উভয় অংশ বহুবচন হয় ('women-doctors')।",
      },
    },
    {
      id: "l05-q5",
      prompt: {
        en: "Choose the completely error-free sentence:",
        bn: "নিচের কোন বাক্যটিতে কোনো ব্যাকরণগত ভুল নেই?",
      },
      options: [
        "She gave me two useful advices and some new furnitures.",
        "She gave me two pieces of useful advice and some new furniture.",
        "She gave me a useful advice and a new furniture.",
        "She gave me many advices and new furniture.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Advice' and 'furniture' are uncountable nouns; count advice with 'pieces of' and keep 'furniture' singular.",
        bn: "'Advice' ও 'furniture' Uncountable Noun; তাই 'two pieces of useful advice' এবং 'some new furniture' সঠিক।",
      },
    },
    {
      id: "l05-q6",
      prompt: {
        en: "Fill in the blanks: 'We ordered five ___ pencils, while ___ of notebooks arrived later.'",
        bn: "শূন্যস্থান পূরণ করুন: 'We ordered five ___ pencils, while ___ of notebooks arrived later.'",
      },
      options: [
        "dozens / hundreds",
        "dozen / hundred",
        "dozen / hundreds",
        "dozens / hundred",
      ],
      correctIndex: 2,
      explanation: {
        en: "Use singular 'dozen' right after a definite number ('five dozen'), and plural 'hundreds' before 'of' ('hundreds of').",
        bn: "নির্দিষ্ট সংখ্যার পরে একবচন ('five dozen') এবং 'of'-এর আগে বহুবচন ('hundreds of') বসে।",
      },
    },
    {
      id: "l05-q7",
      prompt: {
        en: "What does 'goods' mean in 'The train carries heavy goods across the state'?",
        bn: "'The train carries heavy goods across the state.' — এখানে 'goods' শব্দের অর্থ কী?",
      },
      options: [
        "Good habits",
        "Merchandise / cargo items",
        "Kind people",
        "Several benefits",
      ],
      correctIndex: 1,
      explanation: {
        en: "Adding '-s' shifts 'good' (virtue/benefit) into 'goods' (merchandise/freight).",
        bn: "'Good'-এর সাথে '-s' যুক্ত হলে 'goods'-এর অর্থ হয় পণ্যসামগ্রী বা মালপত্র।",
      },
    },
    {
      id: "l05-q8",
      prompt: {
        en: "Identify the sentence where 'hair' is used as a COUNTABLE noun:",
        bn: "কোন বাক্যটিতে 'hair' একটি Countable Noun হিসেবে ব্যবহৃত হয়েছে?",
      },
      options: [
        "His hair is turning silver.",
        "She brushed her hair before leaving.",
        "Wait—there is a grey hair on your jacket.",
        "Hair grows faster in warm weather.",
      ],
      correctIndex: 2,
      explanation: {
        en: "Referring to a single individual strand ('a grey hair') makes 'hair' countable.",
        bn: "একটি আলাদা চুল বোঝাতে ('a grey hair') এখানে 'hair' Countable হিসেবে ব্যবহৃত হয়েছে।",
      },
    },
    {
      id: "l05-q9",
      prompt: {
        en: "Which verb fits correctly: 'The first innings ___ already over, and the news ___ encouraging.'",
        bn: "সঠিক Verb বেছে নিন: 'The first innings ___ already over, and the news ___ encouraging.'",
      },
      options: ["are / are", "is / are", "are / is", "is / is"],
      correctIndex: 3,
      explanation: {
        en: "Both 'innings' (one turn in cricket) and 'news' end in '-s' but are grammatically singular here.",
        bn: "'Innings' এবং 'news' দেখতে বহুবচন মনে হলেও এখানে একবচন, তাই উভয় ক্ষেত্রে 'is' বসবে।",
      },
    },
    {
      id: "l05-q10",
      prompt: {
        en: "Which option correctly pluralizes an acronym and a decade?",
        bn: "সংক্ষিপ্ত শব্দ ও দশকের সঠিক বহুবচন কোন জোড়াটি?",
      },
      options: [
        "MP's and the 1990's",
        "MPs and the 1990s",
        "MPes and the 1990es",
        "M'Ps and the 1990s'",
      ],
      correctIndex: 1,
      explanation: {
        en: "Modern standard English adds a clean '-s' without an apostrophe to uppercase acronyms ('MPs', 'PhDs') and decades ('1990s').",
        bn: "আধুনিক ইংরেজিতে বড় হাতের সংক্ষিপ্ত রূপ ('MPs') এবং দশকের ('1990s') বহুবচনে অ্যাপস্ট্রফি ছাড়াই শুধু '-s' বসে।",
      },
    },
  ],
};
