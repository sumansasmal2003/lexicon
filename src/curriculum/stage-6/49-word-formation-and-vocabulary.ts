import { LessonContent } from "../types";

export const lesson49: LessonContent = {
  number: "49",
  slug: "word-formation-and-families",
  stage: "stage-6",
  cefr: "B1–C1",
  readTime: "28 min read",
  title: {
    en: "Word Formation & Vocabulary Grammar",
    bn: "শব্দ গঠন (Word Formation — Prefix, Suffix, Compounding) ও Vocabulary Grammar",
  },
  subtitle: {
    en: "Unlock thousands of English words from single roots—mastering negative prefix assimilation (im-/il-/ir-), meaning prefixes, Noun/Verb/Adjective/Adverb suffixes, complete word families, conversion with stress shifts, compounding, blending, and 12 high-yield confusable word pairs.",
    bn: "একটি মূল শব্দ থেকে অসংখ্য নতুন শব্দ তৈরি ও চেনার বৈজ্ঞানিক পদ্ধতি শিখুন—Prefix-এর ধ্বনিগত নিয়ম (im-/il-/ir-), অর্থবাচক Prefix, Noun/Verb/Adjective/Adverb Suffix, সম্পূর্ণ Word Family, Conversion ও Stress পরিবর্তন, Compounding, Blending এবং পরীক্ষার ১২টি বিভ্রান্তিকর শব্দজোড়া।",
  },
  sections: [
    {
      id: "anatomy-of-word-formation",
      heading: {
        en: "1. Word Anatomy: Roots, Prefixes (Meaning-Changers) & Suffixes (Grammar-Changers)",
        bn: "১. শব্দের গঠনতত্ত্ব: Root, Prefix (অর্থ-পরিবর্তক) এবং Suffix (পদ-পরিবর্তক)",
      },
      body: {
        en: "Every complex English word is built like modular Lego blocks around a ROOT (base meaning). A PREFIX snaps onto the FRONT to flip or refine MEANING (rarely changing part of speech: 'happy → unhappy' stays an Adjective!). A SUFFIX snaps onto the END to change PART OF SPEECH ('happy [Adj] → happiness [N] → happily [Adv]')!",
        bn: "জটিল ইংরেজি শব্দগুলো লেগো ব্লকের মতো একটি মূল Root-কে কেন্দ্র করে গঠিত হয়। Prefix (উপসর্গ) শব্দের শুরুতে বসে সাধারণত 'অর্থ' বদলায় (পদ নয়), আর Suffix (প্রত্যয়) শব্দের শেষে বসে শব্দের 'Part of Speech' (পদ) বদলে দেয়!",
      },
      formula: "[PREFIX (Meaning)]  +  [ROOT (Core Idea)]  +  [SUFFIX (Part of Speech)]   →   un + believ(e) + able  =  unbelievable (Adj)",
      examples: [
        {
          en: "Watch ONE root ('act') expand into an entire family: act (V/N) → active (Adj) → actively (Adv) → activity (N) → activate (V) → activation (N) → react (V) → reaction (N) → inactive (Adj) → interact (V) → interactive (Adj)!",
          bn: "একটি মাত্র Root 'act' থেকে তৈরি শব্দ পরিবার: act → active → actively → activity → activate → react → inactive → interactive!",
        },
        {
          en: "Exception — Verb-Making Prefixes ('en- / em-' & 'be-'): Unlike most prefixes, 'en-/em-' DOES change nouns/adjectives directly into VERBS: 'large → enlarge', 'courage → encourage', 'power → empower', 'able → enable', 'rich → enrich', 'friend → befriend'!",
          bn: "ব্যতিক্রম: 'en- / em-' এবং 'be-' Prefix-গুলো Noun বা Adjective-কে সরাসরি Verb-এ রূপান্তর করে (large → enlarge, power → empower, able → enable, friend → befriend)!",
        },
      ],
    },
    {
      id: "negative-and-meaning-prefixes",
      heading: {
        en: "2. Mastering Prefixes: Phonetic Assimilation ('im-/il-/ir-') & High-Yield Meaning Prefixes",
        bn: "২. Prefix-এর সম্পূর্ণ নিয়ম: না-বাচক Assimilation ('im-/il-/ir-') ও অর্থবাচক Prefix",
      },
      body: {
        en: "Ever wondered why English says 'impossible', 'illegal', and 'irregular' instead of '*inpossible' or '*inlegal'? The Latin negative prefix 'in-' AUTOMATICALLY morphs to match the first consonant sound of the root! Master both the negative prefix laws and the 10 essential meaning prefixes below.",
        bn: "কেন '*inpossible' না হয়ে 'impossible' এবং '*inlegal' না হয়ে 'illegal' হয়? কারণ না-বাচক Prefix 'in-' পরের ব্যঞ্জনবর্ণের সাথে ধ্বনিগত সামঞ্জস্য (Assimilation) রেখে নিজের রূপ বদলায়!",
      },
      table: {
        caption: {
          en: "Negative Prefix Assimilation Laws + 10 High-Value Meaning Prefixes",
          bn: "না-বাচক Prefix-এর ধ্বনিগত নিয়ম এবং ১০টি প্রধান অর্থবাচক Prefix",
        },
        headers: [
          { en: "Prefix", bn: "Prefix" },
          { en: "Exact Rule / Meaning", bn: "সঠিক নিয়ম / অর্থ" },
          { en: "Examples & Exceptions", bn: "উদাহরণ ও ব্যতিক্রম" },
        ],
        rows: [
          ["im-", "Used before roots starting with b, m, or p!", "impossible, impatient, immature, immoral, imbalance, immovable (Exception: 'unpopular, unbelievable'!)",],
          ["il-", "Used ONLY before roots starting with 'l'!", "illegal, illegible, illiterate, illogical (Exception: 'unlucky, unlimited'!)"],
          ["ir-", "Used ONLY before roots starting with 'r'!", "irregular, irresponsible, irresistible, irrelevant, irrational (Exception: 'unreliable, unreal'!)"],
          ["in- / un- / dis- / non-", "'un-' is the widest native negative; 'dis-' reverses actions/qualities; 'non-' = neutral absence (not an opposite!)", "inaccurate, invisible · unhappy, undo · disagree, dishonest, disconnect · non-stop, non-fiction, non-violent"],
          ["mis- vs. dis-", "'mis-' = WRONGLY / badly (NOT simple opposite!); 'dis-' = opposite / undo", "misunderstand (= understand wrongly), mislead, misspell  VS.  dislike, disappear, disobey"],
          ["over- / under-", "Too much / excessive  vs.  too little / insufficient", "overwork, overconfident, overestimate · underestimate, underpaid, underdeveloped"],
          ["re- / pre- / post-", "Again / back  |  before  |  after", "rewrite, rebuild, reconsider · preview, precaution, prehistoric · postpone, postgraduate"],
          ["inter- vs. intra-", "'inter-' = BETWEEN two or more; 'intra-' = WITHIN one single unit", "international, interactive, intercity · intranet, intramural, intravenous"],
          ["anti- / counter- / de-", "Against / opposing / reversing a process", "antibiotic, antisocial · counterattack, counterproductive · debug, defrost, decentralize"],
          ["sub- / super- / co- / auto-", "Under/below | above/beyond | together | self", "subway, subtitle · supernatural, supersonic · cooperate, coexist · autobiography, automatic"],
        ],
      },
      note: {
        en: "Famous Exam Trap — 'Inflammable' vs. 'Flammable' & 'Invaluable': Here 'in-' does NOT mean 'not'! 'Inflammable' means 'easily catches fire' (same as 'flammable'; opposite = 'non-flammable'), and 'invaluable' means 'priceless / beyond value' (NOT 'worthless'!).",
        bn: "পরীক্ষার দারুণ ফাঁদ: 'invaluable' মানে মূল্যহীন নয়, বরং 'অমূল্য / অত্যন্ত মূল্যবান'! আর 'inflammable' মানে দাহ্য (অদাহ্য = 'non-flammable')!",
      },
    },
    {
      id: "master-suffix-matrix",
      heading: {
        en: "3. Master Suffix Matrix: Building Nouns, Verbs, Adjectives & Adverbs",
        bn: "৩. মাস্টার Suffix তালিকা: Noun, Verb, Adjective ও Adverb গঠনের সম্পূর্ণ ছক",
      },
      body: {
        en: "Recognizing suffixes lets you diagnose the exact Part of Speech of even an unfamiliar C2 word in half a second—a superpower for cloze tests, sentence transformations, and reading comprehension.",
        bn: "কোনো অচেনা ইংরেজি শব্দের শেষের Suffix দেখেই মুহূর্তেই তার Part of Speech চিনে নেওয়া যায়—যা শূন্যস্থান পূরণ, Transformation এবং অনুচ্ছেদ বোঝার ক্ষেত্রে অসাধারণ কাজ করে।",
      },
      table: {
        caption: {
          en: "Part-of-Speech Suffix Builders",
          bn: "পদ অনুযায়ী প্রধান Suffix তালিকা",
        },
        headers: [
          { en: "Target Part of Speech", bn: "লক্ষ্য পদ" },
          { en: "Key Suffixes", bn: "প্রধান Suffix-সমূহ" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. NOUN Suffixes (Things / Ideas)", bn: "১. Noun (ভাব / বস্তু)" },
            "-tion / -sion · -ment · -ness · -ity / -ty · -ance / -ence · -ship · -hood · -dom · -ism · -age · -al · -ure",
            "creation, decision · development · clarity, honesty · friendship, childhood · freedom · optimism · arrival, refusal · failure",
          ],
          [
            { en: "2. NOUN Suffixes (People / Doers)", bn: "২. Noun (ব্যক্তি / কর্তা)" },
            "-er / -or / -ar · -ist · -ian · -ant / -ent · -ee (Receiver!)",
            "developer, creator, scholar · scientist, artist · historian, musician · assistant · employee / trainee / interviewee ('-er' = doer, '-ee' = receiver!)",
          ],
          [
            { en: "3. VERB Suffixes", bn: "৩. Verb গঠনকারী Suffix" },
            "-ize / -ise · -ify / -fy · -ate · -en",
            "modernize, stabilize · simplify, clarify, purify · activate, motivate · widen, strengthen, sharpen, deepen",
          ],
          [
            { en: "4. ADJECTIVE Suffixes", bn: "৪. Adjective গঠনকারী Suffix" },
            "-al · -ic / -ical · -ous · -ive · -ful / -less · -able / -ible · -y · -ary / -ory · -ish · -ent / -ant",
            "cultural, logical · poetic, historical · courageous · creative · helpful, careless · reliable, visible · misty · temporary · childish · confident",
          ],
          [
            { en: "5. ADVERB Suffixes", bn: "৫. Adverb গঠনকারী Suffix" },
            "-ly · -ward(s) · -wise",
            "fluently, carefully · forward, homeward, upward · clockwise, otherwise, likewise",
          ],
        ],
      },
      note: {
        en: "Classic '-ic' vs. '-ical' Meaning Pairs: 'historic' (= famously important in history: 'a historic victory') vs. 'historical' (= relating to history/past: 'a historical novel'). 'economic' (= relating to the economy: 'economic growth') vs. 'economical' (= thrifty/saving money: 'an economical scooter'). 'classic' (= timeless benchmark) vs. 'classical' (= ancient Greek/Roman or traditional Indian classical music).",
        bn: "সূক্ষ্ম পার্থক্য: 'historic' (ঐতিহাসিকভাবে স্মরণীয়) বনাম 'historical' (ইতিহাস-সম্পর্কিত); 'economic' (অর্থনৈতিক) বনাম 'economical' (মিতব্যয়ী/সাশ্রয়ী)।",
      },
    },
    {
      id: "word-families-in-action",
      heading: {
        en: "4. Word Families in Action (One Root Across All 4 Word Classes)",
        bn: "৪. সম্পূর্ণ Word Family: একটি Root থেকে চারটি পদের রূপান্তর",
      },
      body: {
        en: "Exams frequently hand you a root word in parentheses ('Her ___ (decide) surprised us') and require the exact grammatical form for that slot. Study these ten high-frequency word families carefully.",
        bn: "পরীক্ষায় প্রায়ই ব্র্যাকেটে মূল শব্দ দিয়ে সঠিক পদ বসিয়ে শূন্যস্থান পূরণ করতে বলা হয়। নিচের ১০টি গুরুত্বপূর্ণ Word Family দেখুন:",
      },
      table: {
        caption: {
          en: "10 Essential Academic Word Families",
          bn: "১০টি অত্যন্ত গুরুত্বপূর্ণ Word Family ছক",
        },
        headers: [
          { en: "Verb", bn: "Verb" },
          { en: "Noun", bn: "Noun" },
          { en: "Adjective", bn: "Adjective" },
          { en: "Adverb", bn: "Adverb" },
        ],
        rows: [
          ["decide", "decision", "decisive / indecisive", "decisively"],
          ["succeed", "success", "successful", "successfully"],
          ["create", "creation / creativity", "creative", "creatively"],
          ["differ", "difference", "different", "differently"],
          ["explain", "explanation", "explanatory", "—"],
          ["analyze", "analysis (pl: analyses)", "analytical", "analytically"],
          ["rely", "reliance / reliability", "reliable / reliant", "reliably"],
          ["strengthen", "strength", "strong", "strongly"],
          ["simplify", "simplicity / simplification", "simple", "simply"],
          ["persuade", "persuasion", "persuasive", "persuasively"],
        ],
      },
    },
    {
      id: "six-other-word-formation-processes",
      heading: {
        en: "5. Beyond Affixes: 6 More Ways English Creates New Words (Conversion, Compounding & More)",
        bn: "৫. Prefix-Suffix-এর বাইরে ইংরেজিতে নতুন শব্দ তৈরির আরও ৬টি পদ্ধতি",
      },
      body: {
        en: "English is extraordinarily flexible—it invents new words every day without adding any suffix at all! Notice especially CONVERSION (Zero-Derivation), where two-syllable words switch between NOUN and VERB simply by shifting spoken syllable stress!",
        bn: "Prefix-Suffix ছাড়াও ইংরেজি আরও ৬টি চমৎকার উপায়ে নতুন শব্দ তৈরি করে—বিশেষ করে Conversion, যেখানে কেবল উচ্চারণের জোর (Stress) বদলেই একই শব্দ Noun থেকে Verb হয়ে যায়!",
      },
      table: {
        caption: {
          en: "6 Major Non-Affix Word-Formation Processes",
          bn: "শব্দ গঠনের আরও ৬টি আধুনিক পদ্ধতি",
        },
        headers: [
          { en: "Process", bn: "পদ্ধতি" },
          { en: "How It Works", bn: "কীভাবে গঠিত হয়" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Compounding", bn: "১. সমাস / Compounding" },
            "Joining 2+ full words into closed, hyphenated, or open compounds",
            "keyboard, sunflower, breakthrough · well-known, check-in · high school, post office",
          ],
          [
            { en: "2. Conversion (Zero-Derivation) + Stress Shift!", bn: "২. Conversion (বিনা প্রত্যয়ে পদ-বদল ও Stress)" },
            "Same spelling changes Part of Speech! For 2-syllable Noun/Verb pairs: NOUN = stress 1st syllable; VERB = stress 2nd syllable!",
            "'email' (N) → 'email me' (V) · 'clean' (Adj) → 'clean the room' (V) · Stress Shift: REcord (N) / reCORD (V) · PREsent (N) / preSENT (V) · PROgress (N) / proGRESS (V) · IMport (N) / imPORT (V)",
          ],
          [
            { en: "3. Blending (Portmanteau)", bn: "৩. Blending (দুই শব্দের অংশ জোড়া)" },
            "Fusing the start of Word 1 with the end of Word 2",
            "smoke + fog = smog · breakfast + lunch = brunch · web + seminar = webinar · motor + hotel = motel · binary + digit = bit",
          ],
          [
            { en: "4. Clipping", bn: "৪. Clipping (শব্দ ছাঁটাই)" },
            "Shortening a longer word without changing meaning",
            "examination → exam · laboratory → lab · mathematics → math(s) · advertisement → ad · influenza → flu · gymnasium → gym",
          ],
          [
            { en: "5. Acronyms vs. Initialisms", bn: "৫. Acronym বনাম Initialism" },
            "Acronym = pronounced as ONE word ('NASA, NATO, LASER, RADAR, UNESCO'); Initialism = spelled letter by letter ('API, HTML, OTP, BBC, RBI')",
            "NASA, PIN, UNICEF (Acronyms)  ||  OTP, PDF, URL, FAQ, CPU (Initialisms)",
          ],
          [
            { en: "6. Back-Formation", bn: "৬. Back-Formation (বিপরীত গঠন)" },
            "Removing a perceived suffix from an older noun to coin a new verb",
            "editor → edit · television → televise · donation → donate · babysitter → babysit · burglar → burgle",
          ],
        ],
      },
    },
    {
      id: "twelve-high-yield-confusable-pairs",
      heading: {
        en: "6. Vocabulary Grammar: 12 High-Yield Confusable Word Pairs & Homophones",
        bn: "৬. Vocabulary Grammar: পরীক্ষার ১২টি সবচেয়ে বিভ্রান্তিকর শব্দজোড়া",
      },
      body: {
        en: "Many grammar errors happen not from bad tense rules, but from dropping the wrong look-alike or sound-alike word into a sentence ('effect' instead of 'affect', 'loose' instead of 'lose'). Master all 12 exam classics below.",
        bn: "দেখতে বা শুনতে প্রায় এক রকম শব্দের ভুল প্রয়োগ পরীক্ষায় ও প্রবন্ধে প্রচুর নম্বর কাটে। নিচের ১২ জোড়া শব্দ সম্পূর্ণ আয়ত্ত করুন:",
      },
      table: {
        caption: {
          en: "12 Most Tested Confusable Word Pairs in English",
          bn: "পরীক্ষায় সবচেয়ে বেশি আসা ১২টি বিভ্রান্তিকর শব্দজোড়া",
        },
        headers: [
          { en: "Word A + Part of Speech & Meaning", bn: "প্রথম শব্দ ও অর্থ" },
          { en: "Word B + Part of Speech & Meaning", bn: "দ্বিতীয় শব্দ ও অর্থ" },
        ],
        rows: [
          ["affect (V) = influence ('Fog affects train schedules.')", "effect (N) = result ('a positive effect' — Rare V = 'bring about change')"],
          ["principal (N/Adj) = head of school / main ('the principal reason')", "principle (N) = moral rule / scientific law ('a man of principle')"],
          ["compliment (N/V) = praise ('a warm compliment')", "complement (N/V) = complete / enhance ('Soft blue complements slate.')"],
          ["stationary (Adj) = NOT moving ('a stationary train')", "stationery (N) = paper, pens, notebooks ('e' for 'envelope'!)"],
          ["lose (V) = misplace / fail to win ('Don't lose your keys.')", "loose (Adj) = not tight ('a loose screw')"],
          ["accept (V) = receive willingly ('accept an offer')", "except (Prep) = excluding ('everyone except Kabir')"],
          ["adapt (V) = adjust to new conditions ('adapt to winter')", "adopt (V) = take as one's own ('adopt a strategy / a puppy')"],
          ["desert (N/V) = arid land / abandon ('the Thar Desert')", "dessert (N) = sweet dish after a meal (2 s's = 'sweet stuff'!)"],
          ["allusion (N) = indirect literary reference ('an allusion to Tagore')", "illusion (N) = false visual trick / mirage ('an optical illusion')"],
          ["eminent (Adj) = famous & respected ('an eminent scientist')", "imminent (Adj) = about to happen very soon ('an imminent storm')"],
          ["elicit (V) = draw out a response ('elicit honest feedback')", "illicit (Adj) = illegal / forbidden ('illicit trade')"],
          ["disinterested (Adj) = impartial / unbiased ('a disinterested judge')", "uninterested (Adj) = bored / not curious ('uninterested in sports')"],
        ],
      },
      comparisons: [
        {
          incorrect: "The heavy rain effected our travel plans, and we bought notebooks from a stationary shop before eating desert.",
          correct: "The heavy rain affected our travel plans, and we bought notebooks from a stationery shop before eating dessert.",
          explanation: {
            en: "1) Verb 'influence' = 'affected'. 2) Paper/notebooks = 'stationery' ('e' for envelope). 3) Sweet dish = 'dessert' (double 's').",
            bn: "১) প্রভাব ফেলা (Verb) = 'affected'; ২) কাগজ-কলমের দোকান = 'stationery'; ৩) মিষ্টান্ন = 'dessert' (দুটি 's')।",
          },
        },
      ],
    },
    {
      id: "top-eight-word-formation-traps",
      heading: {
        en: "7. Top 8 Word-Formation & Confusable Traps Audit",
        bn: "৭. Word Formation ও বিভ্রান্তিকর শব্দের ৮টি প্রধান পরীক্ষার ফাঁদ",
      },
      body: {
        en: "Run this quick 8-point audit right before starting the practice drill!",
        bn: "অনুশীলনীর আগে নিচের ৮টি ক্লাসিক ভুল ও তাদের সমাধান ঝালিয়ে নিন:",
      },
      table: {
        caption: {
          en: "8 High-Risk Word-Formation Mistakes Repaired",
          bn: "Word Formation-এর ৮টি বড় ভুল ও সঠিক রূপ",
        },
        headers: [
          { en: "Trap", bn: "ফাঁদ" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          ["1. Wrong Negative Prefix Assimilation", "*inpossible · *inlegal · *inregular", "impossible · illegal · irregular"],
          ["2. Misreading 'Invaluable' / 'Inflammable'", "Thinking 'invaluable' = worthless", "'invaluable' = priceless (worthless = 'valueless'); 'inflammable' = catches fire easily!"],
          ["3. Confusing 'Economic' vs. 'Economical'", "*This scooter is very economic on fuel.", "This scooter is very economical (= fuel-saving/thrifty)!"],
          ["4. Confusing 'Historic' vs. 'Historical'", "*She reads historic novels about Bengal.", "She reads historical novels (set in history); 'historic' = famously momentous!"],
          ["5. Confusing 'Disinterested' vs. 'Uninterested'", "*The bored audience looked disinterested.", "The bored audience looked uninterested ('disinterested' = fair/impartial!)."],
          ["6. Using '*Explaination' or '*Pronounciation'", "*Thank you for the clear explaination.", "Thank you for the clear explanation (drops the 'i' from 'explain'!)."],
          ["7. Confusing '-er' (Doer) vs. '-ee' (Receiver)", "*The employer interviewed three interviewers.", "The interviewer interviewed three interviewees (candidates!)."],
          ["8. Using 'Loose' as a Verb for 'Lose'", "*Be careful not to loose your admit card.", "Be careful not to lose your admit card."],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l49-q1",
      prompt: {
        en: "Apply Negative Prefix Phonetic Assimilation cleanly: Add the exact negative prefix to 'mature', 'legible', 'relevant', and 'accurate':",
        bn: "'mature', 'legible', 'relevant' এবং 'accurate'-এর সঠিক না-বাচক Prefix ক্রম কোনটি?",
      },
      options: [
        "inmature / unlegible / inrelevant / unaccurate",
        "immature / illegible / irrelevant / inaccurate",
        "immature / inlegible / unrelevant / inaccurate",
        "unmature / illegible / irrelevant / disaccurate",
      ],
      correctIndex: 1,
      explanation: {
        en: "'m' takes 'im-' ('immature'), 'l' takes 'il-' ('illegible'), 'r' takes 'ir-' ('irrelevant'), and vowel 'a' takes 'in-' ('inaccurate').",
        bn: "'m'-এর আগে 'im-' (immature), 'l'-এর আগে 'il-' (illegible), 'r'-এর আগে 'ir-' (irrelevant) এবং স্বরবর্ণের আগে 'in-' (inaccurate) বসে।",
      },
    },
    {
      id: "l49-q2",
      prompt: {
        en: "Beat the 'Invaluable' & 'Inflammable' Trap! What does the sentence mean: 'Your mentor's feedback was invaluable, and keep that inflammable solvent away from the stove'?",
        bn: "'invaluable' এবং 'inflammable' শব্দ দুটির সঠিক অর্থ কোন বিকল্পটিতে আছে?",
      },
      options: [
        "Feedback was worthless / solvent cannot burn",
        "Feedback was priceless (extremely valuable) / solvent catches fire easily",
        "Feedback was priceless / solvent cannot burn",
        "Feedback was average / solvent is fireproof",
      ],
      correctIndex: 1,
      explanation: {
        en: "Neither word uses 'in-' as 'not': 'invaluable' = priceless beyond measure; 'inflammable' = easily ignited (same as 'flammable').",
        bn: "'invaluable' মানে অমূল্য/অত্যন্ত মূল্যবান, আর 'inflammable' মানে সহজেই আগুন ধরে এমন (দাহ্য)।",
      },
    },
    {
      id: "l49-q3",
      prompt: {
        en: "Complete the Word Family slots accurately: 'Her clear ___ (explain) helped the team reach a ___ (decide) conclusion, and they deployed the patch ___ (rely).'",
        bn: "সঠিক Word Family রূপগুলো ক্রমানুসারে বেছে নিন:",
      },
      options: [
        "explaination / decision / reliable",
        "explanation / decisive / reliably",
        "explanatory / decisively / reliance",
        "explanation / decide / reliable",
      ],
      correctIndex: 1,
      explanation: {
        en: "Noun slot → 'explanation' (no 'i'!), Adjective slot → 'decisive', Adverb slot → 'reliably'.",
        bn: "Noun = 'explanation', Adjective = 'decisive' এবং Adverb = 'reliably'—তিনটিই নিখুঁত।",
      },
    },
    {
      id: "l49-q4",
      prompt: {
        en: "Contrast '-ic' vs. '-ical' accurately: 'Riya loves reading ___ novels about nineteenth-century Bengal, and her new electric scooter is remarkably ___ for daily commuting.'",
        bn: "'-ic' বনাম '-ical'-এর সূক্ষ্ম অর্থ বুঝে সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "historic / economic",
        "historical / economical",
        "historical / economic",
        "historic / economical",
      ],
      correctIndex: 1,
      explanation: {
        en: "'historical' = relating to history/the past; 'economical' = thrifty/cost-saving.",
        bn: "ইতিহাস-সম্পর্কিত উপন্যাস = 'historical novels', আর সাশ্রয়ী/মিতব্যয়ী = 'economical'।",
      },
    },
    {
      id: "l49-q5",
      prompt: {
        en: "Distinguish 'inter-' vs. 'intra-' and 'en-' (verb-forming prefix): 'The ___ train connects Kolkata and Siliguri, our office ___ works offline, and daily reading will ___ your vocabulary.'",
        bn: "'inter-', 'intra-' এবং 'en-'-এর সঠিক ক্রম বেছে নিন:",
      },
      options: [
        "intracity / internet / rich",
        "intercity / intranet / enrich",
        "intercity / internet / richen",
        "intracity / intranet / enrich",
      ],
      correctIndex: 1,
      explanation: {
        en: "'intercity' = between cities; 'intranet' = internal network within one organization; 'enrich' = make richer (verb-forming 'en-').",
        bn: "দুটি শহরের মধ্যে = 'intercity', প্রতিষ্ঠানের অভ্যন্তরীণ নেটওয়ার্ক = 'intranet', এবং সমৃদ্ধ করা = 'enrich'।",
      },
    },
    {
      id: "l49-q6",
      prompt: {
        en: "Identify the exact Word-Formation Process for ALL THREE words in order: (A) 'webinar' (web + seminar)  (B) 'edit' (from 'editor')  (C) 'UNESCO' (pronounced as one word)",
        bn: "(A) webinar, (B) edit এবং (C) UNESCO — এদের শব্দ-গঠন পদ্ধতির সঠিক ক্রম কোনটি?",
      },
      options: [
        "Clipping / Compounding / Initialism",
        "Blending / Back-Formation / Acronym",
        "Compounding / Conversion / Acronym",
        "Blending / Clipping / Initialism",
      ],
      correctIndex: 1,
      explanation: {
        en: "'webinar' = Blending (portmanteau); 'edit' from 'editor' = Back-Formation; 'UNESCO' (pronounced as a word) = Acronym.",
        bn: "'webinar' = Blending, 'edit' = Back-Formation, এবং 'UNESCO' = Acronym।",
      },
    },
    {
      id: "l49-q7",
      prompt: {
        en: "Apply the 2-Syllable Conversion Stress Rule! Where does the main spoken stress fall in: 'We must record [V] a clean record [N] of every progress [N] report'?",
        bn: "Conversion-এর Stress নিয়ম অনুযায়ী Verb 'record' এবং Noun 'record'-এ জোর (Stress) কোথায় পড়বে?",
      },
      options: [
        "Verb: RE-cord  |  Noun: re-CORD",
        "Verb: re-CORD  |  Noun: RE-cord",
        "Both stress the 1st syllable",
        "Both stress the 2nd syllable",
      ],
      correctIndex: 1,
      explanation: {
        en: "For classic 2-syllable Noun/Verb pairs ('record, present, progress, export, contract'), NOUNS stress the 1st syllable ('RE-cord') and VERBS stress the 2nd syllable ('re-CORD')!",
        bn: "দ্বি-সিলেবল Noun/Verb জোড়ায় Noun-এ প্রথম সিলেবলে ('RE-cord') এবং Verb-এ দ্বিতীয় সিলেবলে ('re-CORD') জোর পড়ে।",
      },
    },
    {
      id: "l49-q8",
      prompt: {
        en: "Master Confusable Pairs #1–#3: 'Dense fog can ___ flights, the school ___ is a woman of strong ___, and your warm ___ really brightened her day.'",
        bn: "বিভ্রান্তিকর শব্দজোড়ার সঠিক ক্রম বেছে নিন:",
      },
      options: [
        "effect / principle / principal / complement",
        "affect / principal / principle / compliment",
        "affect / principle / principal / compliment",
        "effect / principal / principle / complement",
      ],
      correctIndex: 1,
      explanation: {
        en: "Verb 'influence' = 'affect'; school head = 'principal'; moral rule = 'principle'; praise = 'compliment'.",
        bn: "প্রভাব ফেলা = 'affect', প্রধান শিক্ষক = 'principal', নীতি = 'principle', এবং প্রশংসা = 'compliment'।",
      },
    },
    {
      id: "l49-q9",
      prompt: {
        en: "Master Confusable Pairs #4–#6: 'Buy graph paper from the ___ store, don't ___ your admit card, and check that ___ hinge on the balcony gate.'",
        bn: "'stationery / stationary' এবং 'lose / loose'-এর সঠিক ক্রম বেছে নিন:",
      },
      options: [
        "stationary / loose / lose",
        "stationery / lose / loose",
        "stationery / loose / lose",
        "stationary / lose / loose",
      ],
      correctIndex: 1,
      explanation: {
        en: "Paper goods = 'stationery'; verb 'misplace' = 'lose'; adjective 'not tight' = 'loose'.",
        bn: "কাগজ-কলমের দোকান = 'stationery', হারানো = 'lose', এবং ঢিলে = 'loose'।",
      },
    },
    {
      id: "l49-q10",
      prompt: {
        en: "Master Confusable Pairs #7–#9: 'An ___ historian warned that monsoon floods were ___, and her speech included a subtle ___ to Tagore's Gora.'",
        bn: "'eminent / imminent' এবং 'allusion / illusion'-এর সঠিক ক্রম বেছে নিন:",
      },
      options: [
        "imminent / eminent / illusion",
        "eminent / imminent / allusion",
        "eminent / imminent / illusion",
        "imminent / eminent / allusion",
      ],
      correctIndex: 1,
      explanation: {
        en: "'eminent' = distinguished/famous; 'imminent' = about to happen very soon; 'allusion' = indirect literary reference.",
        bn: "খ্যাতনামা = 'eminent', আসন্ন = 'imminent', এবং সাহিত্যিক ইঙ্গিত/উল্লেখ = 'allusion'।",
      },
    },
    {
      id: "l49-q11",
      prompt: {
        en: "Distinguish 'disinterested' vs. 'uninterested' and 'elicit' vs. 'illicit': 'A judge must remain completely ___, whereas an ___ student yawns; good questions ___ deeper thinking.'",
        bn: "'disinterested / uninterested' এবং 'elicit / illicit'-এর সঠিক ক্রম বেছে নিন:",
      },
      options: [
        "uninterested / disinterested / illicit",
        "disinterested / uninterested / elicit",
        "disinterested / disinterested / illicit",
        "uninterested / uninterested / elicit",
      ],
      correctIndex: 1,
      explanation: {
        en: "'disinterested' = impartial/unbiased; 'uninterested' = bored/lacking curiosity; 'elicit' = draw out a response.",
        bn: "নিরপেক্ষ = 'disinterested', অনাগ্রহী/বিরক্ত = 'uninterested', এবং বের করে আনা = 'elicit'।",
      },
    },
    {
      id: "l49-q12",
      prompt: {
        en: "Distinguish 'adapt / adopt' and '-er / -ee' suffixes: 'Our team decided to ___ TypeScript and quickly ___ to strict types; every new ___ received guidance from a senior ___.'",
        bn: "'adapt / adopt' এবং '-er / -ee'-এর সঠিক ক্রম বেছে নিন:",
      },
      options: [
        "adapt / adopt / trainer / trainee",
        "adopt / adapted / trainee / trainer",
        "adopt / adapt / trainer / trainee",
        "adapt / adapted / trainee / trainer",
      ],
      correctIndex: 1,
      explanation: {
        en: "'adopt' = take up/choose a method ('adopt TypeScript'); 'adapted' = adjusted ('adapted to'); '-ee' = receiver ('trainee'); '-er' = doer ('trainer').",
        bn: "গ্রহণ করা = 'adopt', মানিয়ে নেওয়া = 'adapted', প্রশিক্ষণার্থী = 'trainee' এবং প্রশিক্ষক = 'trainer'।",
      },
    },
  ],
};
