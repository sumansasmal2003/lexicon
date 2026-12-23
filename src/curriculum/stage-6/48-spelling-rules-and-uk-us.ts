import { LessonContent } from "../types";

export const lesson48: LessonContent = {
  number: "48",
  slug: "spelling-and-uk-us-english",
  stage: "stage-6",
  cefr: "B1–C1",
  readTime: "26 min read",
  title: {
    en: "Spelling Rules & British vs. American English",
    bn: "ইংরেজি বানানের মূল নিয়ম এবং ব্রিটিশ (UK) বনাম আমেরিকান (US) ইংরেজি",
  },
  subtitle: {
    en: "Demystify English spelling with the 6 core suffixing laws (CVC stress-doubling, silent -e, -y rules, i-before-e, -c to -ck-), tricky suffixes (-able/-ible, -cede/-ceed), the top exam misspelled words, and all systematic UK vs. US spelling, grammar, and vocabulary differences.",
    bn: "ইংরেজি বানানের রহস্য ভেদ করুন ৬টি মূল সূত্রের মাধ্যমে (ব্যঞ্জনবর্ণ দ্বিত্বকরণ ও Stress নিয়ম, নীরব -e, -y নিয়ম, i-before-e, -c থেকে -ck-), বিভ্রান্তিকর প্রত্যয় (-able/-ible), পরীক্ষায় সবচেয়ে বেশি ভুল হওয়া শব্দ এবং ব্রিটিশ (UK) বনাম আমেরিকান (US) বানান, ব্যাকরণ ও শব্দভাণ্ডারের সম্পূর্ণ পার্থক্যসহ।",
  },
  sections: [
    {
      id: "six-core-english-spelling-laws",
      heading: {
        en: "1. The 6 Core English Spelling Laws (Solving 85% of Suffix Errors Automatically)",
        bn: "১. ইংরেজি বানানের ৬টি মূল সূত্র (৮৫% বানান-ভুল চিরতরে দূর করার উপায়)",
      },
      body: {
        en: "English spelling looks chaotic until you learn the six mechanical suffixing laws that govern almost every verb, adjective, and noun ending. Pay special attention to Law 1 (the Stress Rule for doubling consonants: 'occur → occurred' vs. 'offer → offered') and Law 2 (the '-ce / -ge' exception for keeping silent '-e'!).",
        bn: "ইংরেজি বানানকে এলোমেলো মনে হলেও অধিকাংশ Suffix যুক্ত হওয়ার নিয়ম মাত্র ৬টি সুনির্দিষ্ট সূত্র মেনে চলে। বিশেষ করে ১ নম্বর (Stress অনুযায়ী বর্ণ দ্বিত্বকরণ) এবং ২ নম্বর ('-ce / -ge'-তে 'e' বজায় থাকা) নিয়ম দুটি অত্যন্ত গুরুত্বপূর্ণ।",
      },
      table: {
        caption: {
          en: "The 6 Universal English Spelling Laws",
          bn: "ইংরেজি বানানের ৬টি সর্বজনীন নিয়ম",
        },
        headers: [
          { en: "Spelling Law", bn: "বানানের সূত্র" },
          { en: "Exact Mechanism", bn: "সঠিক নিয়ম" },
          { en: "Examples & Crucial Exceptions", bn: "উদাহরণ ও ব্যতিক্রম" },
        ],
        rows: [
          [
            { en: "Law 1: Doubling Final Consonant (1-1-1 & Stress Rule)", bn: "সূত্র ১: শেষ ব্যঞ্জনবর্ণ দ্বিত্বকরণ (CVC ও Stress)" },
            "Double final consonant before a vowel suffix (-ed/-ing/-er) ONLY if: 1) 1-syllable CVC ('stop → stopped'), OR 2) 2+ syllables with STRESS on the LAST syllable ('beGIN → beginning', 'ocCUR → occurred', 'preFER → preferred')! Do NOT double if unstressed ('OFfer → offered', 'VISit → visited', 'BENefit → benefited') or ending in w/x/y!",
            "plan → planned · admit → admitted · regret → regretted  VS.  happen → happened · open → opened · listen → listened · fix → fixed · Note: 'preFER → preferred' BUT 'PREference' (stress shifts back to 1st syllable → single 'r'!)",
          ],
          [
            { en: "Law 2: Silent Final '-e' (Drop vs. Keep)", bn: "সূত্র ২: শেষের নীরব '-e' (বাদ বনাম রাখা)" },
            "DROP '-e' before vowel suffixes ('make → making', 'hope → hoping')  |  KEEP '-e' before consonant suffixes ('hope → hopeful', 'safe → safety')!  |  CRITICAL EXCEPTION: Keep '-e' after '-ce / -ge' before '-able / -ous' to preserve the soft /s/ or /dʒ/ sound!",
            "write → writing · argue → argument (drop 'e'!) · true → truly · nine → ninth  ||  Soft-sound KEEP: noticeable, serviceable, changeable, courageous, manageable, advantageous!",
          ],
          [
            { en: "Law 3: Final '-y' (Consonant + y vs. Vowel + y)", bn: "সূত্র ৩: শেষের '-y'-এর নিয়ম" },
            "Consonant + y → change 'y' to 'i' (EXCEPT before '-ing': 'study → studying'!)  |  Vowel + y → KEEP 'y'!",
            "try → tried, tries · happy → happily · carry → carried, carrying  ||  play → played · enjoy → enjoyable  ||  Exceptions: pay → paid, say → said, lay → laid, daily",
          ],
          [
            { en: "Law 4: 'i' Before 'e' Except After 'c'", bn: "সূত্র ৪: 'i' আগে 'e' পরে (কিন্তু 'c'-এর পরে 'ei')" },
            "Applies ONLY when the vowel sounds like long /iː/ ('ee'): 'believe, achieve, piece, thief, field' vs. after 'c': 'receive, ceiling, deceive, perceive'! (When sounding like /eɪ/ as in 'neighbor, weigh, eight', use 'ei'!)",
            "Regular: believe, chief, relief · After 'c': receive, receipt, conceive, deceit  ||  Famous Exceptions to memorize: seize, weird, leisure, either, neither, protein, caffeine, species, ancient, science",
          ],
          [
            { en: "Law 5: Final '-c' Adds 'k'", bn: "সূত্র ৫: শেষের '-c'-এর পরে 'k' যোগ" },
            "Words ending in '-ic' add 'k' before '-ed, -ing, -er, -y' to keep the hard /k/ sound!",
            "panic → panicked, panicking · picnic → picnicked, picnicking · mimic → mimicked · traffic → trafficked",
          ],
          [
            { en: "Law 6: '-ie' → '-y' Before '-ing' & Single 'l' in '-ful'", bn: "সূত্র ৬: '-ie' → '-y' এবং '-ful'-এ একটি 'l'" },
            "1) 'die/lie/tie' change '-ie' to '-y' before '-ing' ('dying, lying, tying').  2) Suffix '-ful' ALWAYS has ONE 'l' (NEVER '*beautifull' or '*carefull'!), and 'all / till' drop one 'l' in compounds ('almost, already, always, until').",
            "die → dying (vs. dye → dyeing!) · tie → tying · useful, skillful, grateful · almost, although, until (Watch: 'well' + 'come' = 'welcome', 'full' + 'fill' = 'fulfil/fulfill'!)",
          ],
        ],
      },
    },
    {
      id: "tricky-suffix-patterns",
      heading: {
        en: "2. Mastering Tricky Suffixes: '-able' vs. '-ible', '-ance' vs. '-ence' & '-cede / -ceed / -sede'",
        bn: "২. বিভ্রান্তিকর প্রত্যয় (-able বনাম -ible, -ance বনাম -ence এবং -cede/-ceed/-sede)",
      },
      body: {
        en: "Four suffix clusters account for the majority of spelling slips in IELTS and competitive exams. Learn the exact root cues that separate them instantly.",
        bn: "পরীক্ষা ও আনুষ্ঠানিক লেখায় সবচেয়ে বেশি বানান ভুল হয় নিচের ৪টি প্রত্যয়-জোড়ায়। প্রতিটি আলাদা করার নির্ভরযোগ্য সূত্রগুলো দেখুন:",
      },
      table: {
        caption: {
          en: "Reliable Patterns for High-Risk English Suffixes",
          bn: "বিভ্রান্তিকর প্রত্যয় চেনার নির্ভুল সূত্র",
        },
        headers: [
          { en: "Suffix Pair / Trio", bn: "প্রত্যয়ের দল" },
          { en: "Practical Memory Rule", bn: "মনে রাখার সহজ নিয়ম" },
          { en: "High-Frequency Exam Examples", bn: "গুরুত্বপূর্ণ উদাহরণ" },
        ],
        rows: [
          [
            "-able vs. -ible",
            "If removing the suffix leaves a COMPLETE standalone English root word → usually '-able' ('enjoy-able, comfort-able, depend-able, accept-able'). If the stem is NOT a standalone word (Latin root) → usually '-ible' ('vis-ible, aud-ible, terr-ible, poss-ible, cred-ible, elig-ible')!",
            "-able: reliable, remarkable, indispensable, noticeable, manageable  ||  -ible: responsible, accessible, legible, irresistible, flexible, feasible",
          ],
          [
            "-ance / -ant vs. -ence / -ent",
            "Link to related '-ation' words → '-ance/-ant' ('tolerate/toleration → tolerance', 'hesitate → hesitant'). After soft 'c/g' or Latin '-er/-id/-ist' → usually '-ence/-ent' ('innocent, diligent, persistent, occurrence, existence')!",
            "-ance: attendance, maintenance, perseverance, guidance, appearance  ||  -ence: independence, occurrence, reference, preference, intelligence, convenience",
          ],
          [
            "-sede vs. -ceed vs. -cede (100% Closed List!)",
            "ONLY 1 word ends in '-sede': SUPERSEDE!  |  ONLY 3 words end in '-ceed': EXCEED, PROCEED, SUCCEED!  |  ALL others end in '-cede'!",
            "-sede: supersede  |  -ceed: exceed, proceed, succeed  |  -cede: precede, recede, concede, intercede, accede (Note: 'proceed → procedure'!)",
          ],
          [
            "-ary vs. -ery vs. -ory",
            "'-ery' often names places/collections ('bakery, stationery, cemetery, monastery'); '-ary' & '-ory' form nouns/adjectives ('calendar' ends in '-ar'!).",
            "-ary: library, dictionary, necessary, temporary, February  |  -ery: stationery (paper!), mystery, delivery  |  -ory: category, laboratory, memory",
          ],
        ],
      },
    },
    {
      id: "top-exam-misspelled-words",
      heading: {
        en: "3. Master Bank: 24 Most Frequently Misspelled Words in Competitive Exams (With Memory Hooks)",
        bn: "৩. পরীক্ষায় সবচেয়ে বেশি ভুল হওয়া ২৪টি ইংরেজি বানান (মনে রাখার কৌশলসহ)",
      },
      body: {
        en: "SSC, RRB, UPSC, bank exams, and IELTS papers test the exact same core pool of double-letter and silent-letter words year after year. Lock these 24 words into permanent memory using their visual hooks.",
        bn: "প্রতিযোগিতামূলক পরীক্ষা ও IELTS-এ ঘুরেফিরে নিচের ২৪টি কঠিন বানানই সবচেয়ে বেশি আসে। প্রতিটি বানানের ডাবল-লেটার ও মনে রাখার কৌশল লক্ষ করুন:",
      },
      table: {
        caption: {
          en: "24 High-Yield Spelling-Test Classics",
          bn: "পরীক্ষার ২৪টি অতি গুরুত্বপূর্ণ বানান ও স্মৃতি-সংকেত",
        },
        headers: [
          { en: "Correct Spelling", bn: "সঠিক বানান" },
          { en: "Visual Memory Hook", bn: "মনে রাখার সংকেত" },
          { en: "Correct Spelling", bn: "সঠিক বানান" },
          { en: "Visual Memory Hook", bn: "মনে রাখার সংকেত" },
        ],
        rows: [
          ["accommodate", "2 c's, 2 m's (room for 2 couples!)", "committee", "2 m's, 2 t's, 2 e's (triple double!)"],
          ["embarrass", "2 r's, 2 s's ('really shy')", "millennium", "2 l's, 2 n's"],
          ["occurrence", "2 c's, 2 r's (oc-cur-rence)", "recommend", "1 c, 2 m's (re + commend)"],
          ["necessary", "1 c, 2 s's ('1 collar, 2 sleeves')", "separate", "'a rat' sits inside sep-A-RAT-e!"],
          ["definitely", "Root is 'finite' (de-FINITE-ly, NO 'a'!)", "privilege", "privi-LEGE (NO 'd', two 'i's, two 'e's)"],
          ["calendar", "Ends in '-ar' (cal-en-DAR)", "grammar", "Ends in '-ar' (gram-MAR, NOT *-er!)"],
          ["maintenance", "main-TEN-ance (NOT *maintainance!)", "perseverance", "per-se-VER-ance (ends in '-ance')"],
          ["independent", "All 'e's at the end (in-de-PEND-ENT)", "receive / receipt", "'e' before 'i' after 'c' (silent 'p' in receipt)"],
          ["rhythm", "No standard vowels (R-H-Y-T-H-M)", "bureaucracy", "bu-REAU-cra-cy ('eau' like 'beauty')"],
          ["conscience", "con + SCIENCE", "questionnaire", "question + NAIRE (2 n's!)"],
          ["vacuum", "1 c, 2 u's (vac-UU-m)", "lieutenant", "LIE-U-TEN-ANT"],
          ["mischievous", "3 syllables ONLY (mis-chiev-OUS, NO extra 'i'!)", "pronunciation", "pro-NUN-ciation (drops 'o' from 'pronounce'!)"],
        ],
      },
    },
    {
      id: "uk-vs-us-spelling-system",
      heading: {
        en: "4. British (UK) vs. American (US) English: All 7 Systematic Spelling Patterns",
        bn: "৪. ব্রিটিশ (UK) বনাম আমেরিকান (US) বানান: ৭টি নিয়মতান্ত্রিক পার্থক্য",
      },
      body: {
        en: "Indian academic boards traditionally follow British English (UK), while global tech documentation and software codebases predominantly use American English (US). Both are 100% standard international English—the only rule is NEVER mix them inconsistently inside the same document! Learn all 7 systematic rules below—especially Rule 7 ('practice/practise' & 'licence/license'), which works differently in UK vs. US!",
        bn: "ভারতীয় শিক্ষাবোর্ডগুলোতে ঐতিহ্যগতভাবে ব্রিটিশ (UK) ইংরেজি এবং প্রযুক্তি ও আন্তর্জাতিক সফটওয়্যার জগতে আমেরিকান (US) ইংরেজি প্রচলিত। দুটোই সম্পূর্ণ মান্য ইংরেজি—শুধু একই লেখার মধ্যে দুটি মিশিয়ে ফেলবেন না! নিচের ৭টি নিয়মতান্ত্রিক পার্থক্য দেখুন:",
      },
      table: {
        caption: {
          en: "All 7 Systematic UK vs. US Spelling Conversions",
          bn: "ব্রিটিশ (UK) বনাম আমেরিকান (US) বানানের ৭টি মূল নিয়ম",
        },
        headers: [
          { en: "Pattern", bn: "ধরন" },
          { en: "British (UK / Indian Standard)", bn: "ব্রিটিশ (UK)" },
          { en: "American (US / Tech Standard)", bn: "আমেরিকান (US)" },
        ],
        rows: [
          ["1. -our vs. -or", "colour, flavour, humour, labour, neighbour, honour, behaviour", "color, flavor, humor, labor, neighbor, honor, behavior"],
          ["2. -re vs. -er", "centre, theatre, metre, litre, fibre, calibre", "center, theater, meter, liter, fiber, caliber"],
          ["3. -ise/-yse vs. -ize/-yze", "organise, realise, recognise, analyse, paralyse (Oxford UK also allows '-ize', never '-yze'!)", "organize, realize, recognize, analyze, paralyze"],
          ["4. Unstressed '-l' Doubling", "travelled, travelling, cancelled, cancelling, labelled, marvellous", "traveled, traveling, canceled, canceling, labeled, marvelous (Note: stressed 'compel → compelled' doubles in BOTH!)"],
          ["5. -ogue vs. -og & -ae/-oe vs. -e", "catalogue, dialogue, analogue · encyclopaedia, paediatric, manoeuvre", "catalog, dialog (dialogue also common), analog · encyclopedia, pediatric, maneuver"],
          ["6. -ence vs. -ense & Individual Pairs", "defence, licence (N), offence, pretence · cheque, grey, programme (TV/plan; 'program' for code!), tyre, jewellery, pyjamas, aeroplane, plough", "defense, license (N & V), offense, pretense · check, gray, program (all uses!), tire, jewelry, pajamas, airplane, plow"],
          ["7. CRITICAL UK NOUN/VERB SPLIT (-ce vs. -se)", "Noun = -ce ('a daily practice', 'a driving licence')  |  Verb = -se ('practise daily', 'licensed to drive')!  (Same for 'advice [N] / advise [V]' & 'device [N] / devise [V]' in BOTH UK & US!)", "Uses 'practice' (Noun & Verb) and 'license' (Noun & Verb) for BOTH! (Still keeps 'advice/advise' & 'device/devise' split!)"],
        ],
      },
      comparisons: [
        {
          incorrect: "Mixing UK & US in one essay: 'The organisation analysed the color of the theatre center.'",
          correct: "Consistent UK: 'The organisation analysed the colour of the theatre centre.'  |  Consistent US: 'The organization analyzed the color of the theater center.'",
          explanation: {
            en: "IELTS, TOEFL, and editors accept EITHER UK or US spelling, provided you stay 100% consistent throughout your essay or codebase.",
            bn: "IELTS বা যেকোনো পরীক্ষায় UK অথবা US যেকোনো একটি বেছে নিয়ে পুরো লেখায় একই রীতি বজায় রাখুন।",
          },
        },
      ],
    },
    {
      id: "uk-vs-us-grammar-and-vocabulary",
      heading: {
        en: "5. British vs. American Grammar & Everyday Vocabulary Differences",
        bn: "৫. ব্রিটিশ বনাম আমেরিকান ব্যাকরণ ও দৈনন্দিন শব্দভাণ্ডারের পার্থক্য",
      },
      body: {
        en: "Beyond spelling, UK and US English diverge subtly in six key grammar areas and dozens of everyday words. Knowing both prevents misunderstandings when reading international docs, novels, or exam passages.",
        bn: "বানান ছাড়াও ব্যাকরণের ৬টি সূক্ষ্ম জায়গা এবং দৈনন্দিন বহু শব্দে ব্রিটিশ ও আমেরিকান ইংরেজির পার্থক্য রয়েছে।",
      },
      table: {
        caption: {
          en: "Key UK vs. US Grammar & Vocabulary Pairs",
          bn: "UK বনাম US ব্যাকরণ ও প্রাত্যহিক শব্দের তুলনামূলক ছক",
        },
        headers: [
          { en: "Feature / Concept", bn: "বিষয় / ধারণা" },
          { en: "British (UK)", bn: "ব্রিটিশ (UK)" },
          { en: "American (US)", bn: "আমেরিকান (US)" },
        ],
        rows: [
          ["1. Recent Past ('just / already / yet')", "Strongly prefers Present Perfect: 'I've already eaten.' / 'Have you finished yet?'", "Uses BOTH Present Perfect and Past Simple: 'I already ate.' / 'Did you finish yet?'"],
          ["2. Past Participle of 'Get'", "got ('He has got much faster.' — 'gotten' is rare)", "gotten for change/acquisition ('He has gotten much faster.') vs. 'have got' for possession"],
          ["3. Past Verbs (-t vs. -ed)", "learnt, burnt, dreamt, spelt, spoilt (or '-ed')", "learned, burned, dreamed, spelled, spoiled"],
          ["4. Collective Nouns & Prepositions", "Team/government = Sing. OR Plural ('The team are playing well') · 'at the weekend' · 'in hospital' · 'different from / to'", "Team/government = almost always SINGULAR ('The team is playing well') · 'on the weekend' · 'in the hospital' · 'different from / than'"],
          ["5. Dates & 'Write'", "18 December 2026 (DD/MM/YYYY) · 'Write to me soon.'", "December 18, 2026 (MM/DD/YYYY) · 'Write me soon.'"],
          ["6. Everyday Vocabulary Pairs", "flat · lift · lorry · petrol · pavement · queue · biscuit · sweets · autumn · holiday · rubber · trousers · torch · boot (car) · ground floor", "apartment · elevator · truck · gas · sidewalk · line · cookie · candy · fall · vacation · eraser · pants · flashlight · trunk (car) · first floor"],
        ],
      },
    },
    {
      id: "top-eight-spelling-and-uk-us-traps",
      heading: {
        en: "6. Top 8 Spelling & UK/US Consistency Exam Traps Audit",
        bn: "৬. বানান এবং UK/US সামঞ্জস্যের ৮টি প্রধান পরীক্ষার ফাঁদ ও সমাধান",
      },
      body: {
        en: "Scan these eight high-frequency traps right before tackling the practice drill—mastering them eliminates the most common spelling deductions across every exam.",
        bn: "অনুশীলনীর আগে নিচের ৮টি ক্লাসিক বানান ভুল ও তাদের নির্ভুল সমাধান এক নজরে দেখে নিন:",
      },
      table: {
        caption: {
          en: "8 High-Risk Spelling Traps Repaired",
          bn: "বানানের ৮টি প্রধান ভুল ও সঠিক রূপ",
        },
        headers: [
          { en: "Trap", bn: "ফাঁদ" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          ["1. Double Letter Mix-ups", "*accomodate · *occurence · *neccessary", "accommodate · occurrence · necessary"],
          ["2. Missing 'e' After Soft '-ce/-ge'", "*noticable · *changable · *couragous", "noticeable · changeable · courageous"],
          ["3. Doubling Unstressed Syllables (US/Standard)", "*offerring · *visitted · *benefitted (prefer single 't')", "offering · visited · benefited"],
          ["4. Missing 'k' After '-ic'", "*paniced · *picnicing", "panicked · picnicking"],
          ["5. Double 'l' in '-ful' or 'until'", "*carefull · *beautifull · *untill", "careful · beautiful · until"],
          ["6. Wrong Vowel in 'Grammar / Calendar / Separate / Definitely'", "*grammer · *calender · *seperate · *definately", "grammar · calendar · separate · definitely"],
          ["7. Confusing 'Advice / Advise' & 'Practice / Practise'", "*He gave me a good advise. (Both UK & US!)", "He gave me good advice (N) / He advised me (V). (UK: 'daily practice' [N] vs. 'practise daily' [V])"],
          ["8. Mixing 'Supersede' & '-ceed' Verbs", "*supercede · *preceed · *procede", "supersede · precede · proceed"],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l48-q1",
      prompt: {
        en: "Apply Law 1 (The Stress Rule for Doubling Consonants): Choose the ONLY row where ALL FOUR past-tense verbs are spelled correctly in standard English:",
        bn: "Stress অনুযায়ী ব্যঞ্জনবর্ণ দ্বিত্বকরণের নিয়ম মেনে নিচের কোন সারিটির চারটি বানানই সম্পূর্ণ সঠিক?",
      },
      options: [
        "occured · offerred · admitted · visitted",
        "occurred · offered · admitted · visited",
        "occurred · offerred · admited · visited",
        "occured · offered · admitted · visitted",
      ],
      correctIndex: 1,
      explanation: {
        en: "Final-syllable stress doubles the consonant ('ocCUR → occurred', 'adMIT → admitted'); initial-syllable stress does NOT double ('OFfer → offered', 'VISit → visited').",
        bn: "শেষ সিলেবলে জোর (Stress) থাকলে দ্বিত্ব হয় ('occurred', 'admitted'), আর প্রথম সিলেবলে জোর থাকলে দ্বিত্ব হয় না ('offered', 'visited')।",
      },
    },
    {
      id: "l48-q2",
      prompt: {
        en: "Apply Law 2 (The Soft '-ce / -ge' Exception) & Law 5 ('-ic' → '-ick'): Choose the ONLY completely accurate row:",
        bn: "'-ce/-ge' এবং '-ic' বানানের নিয়ম অনুযায়ী নিচের কোন বিকল্পটির সবকটি বানানই শুদ্ধ?",
      },
      options: [
        "noticable · changeable · paniced · picnicking",
        "noticeable · manageable · panicked · picnicking",
        "noticeable · managable · panicked · picnicing",
        "noticable · manageable · panicking · picnicing",
      ],
      correctIndex: 1,
      explanation: {
        en: "Keep silent '-e' after '-ce/-ge' before '-able' ('noticeable', 'manageable'), and insert 'k' after '-ic' before '-ed/-ing' ('panicked', 'picnicking').",
        bn: "'-ce/-ge'-এর পরে 'e' বজায় থাকে ('noticeable', 'manageable') এবং '-ic'-এর পরে 'k' যোগ হয় ('panicked', 'picnicking')।",
      },
    },
    {
      id: "l48-q3",
      prompt: {
        en: "Master the closed '-sede / -ceed / -cede' law! Choose the ONLY row with zero spelling errors:",
        bn: "'-sede / -ceed / -cede'-এর নির্দিষ্ট নিয়ম মেনে একমাত্র নির্ভুল সারিটি বেছে নিন:",
      },
      options: [
        "supercede · proceed · preceed · succeed",
        "supersede · proceed · precede · succeed",
        "supersede · procede · precede · suceed",
        "supercede · proceed · precede · succeed",
      ],
      correctIndex: 1,
      explanation: {
        en: "ONLY 'supersede' ends in '-sede'; ONLY 'exceed, proceed, succeed' end in '-ceed'; all others ('precede, recede, concede') end in '-cede'.",
        bn: "একমাত্র 'supersede'-এ '-sede', কেবল 'exceed/proceed/succeed'-এ '-ceed', আর বাকি সব ('precede')-এ '-cede' বসে।",
      },
    },
    {
      id: "l48-q4",
      prompt: {
        en: "Spot the ONLY row where ALL FOUR high-frequency competitive-exam words are spelled accurately:",
        bn: "প্রতিযোগিতামূলক পরীক্ষার নিচের কোন সারিটির চারটি বানানই ১০০% সঠিক?",
      },
      options: [
        "accommodate · separate · definitely · grammar",
        "accomodate · seperate · definately · grammer",
        "accommodate · seperate · definitely · grammar",
        "accomodate · separate · definitely · grammer",
      ],
      correctIndex: 0,
      explanation: {
        en: "'accommodate' (2 c's, 2 m's), 'separate' (sep-a-rat-e), 'definitely' (de-finite-ly), and 'grammar' (ends in '-ar') are all spotless.",
        bn: "'accommodate' (২টি c, ২টি m), 'separate', 'definitely' এবং 'grammar'—চারটিই সম্পূর্ণ নির্ভুল।",
      },
    },
    {
      id: "l48-q5",
      prompt: {
        en: "Spot the ONLY row where ALL FOUR double-letter and suffix classics are spelled accurately:",
        bn: "নিচের কোন বিকল্পটির চারটি বানানই সম্পূর্ণ সঠিক?",
      },
      options: [
        "occurence · neccessary · maintainance · priviledge",
        "occurrence · necessary · maintenance · privilege",
        "occurrence · neccessary · maintenance · privilege",
        "occurence · necessary · maintainance · privelege",
      ],
      correctIndex: 1,
      explanation: {
        en: "'occurrence' (2 c's, 2 r's), 'necessary' (1 c, 2 s's), 'maintenance' (main-ten-ance), and 'privilege' (no 'd'!) are all exact.",
        bn: "'occurrence', 'necessary', 'maintenance' এবং 'privilege'—চারটি বানানই ১০০% সঠিক।",
      },
    },
    {
      id: "l48-q6",
      prompt: {
        en: "Apply Law 4 ('i before e except after c' + classic exceptions): Which row is 100% correct?",
        bn: "'i before e except after c' ও তার ব্যতিক্রমগুলো মেনে নিচের কোন সারিটি সম্পূর্ণ সঠিক?",
      },
      options: [
        "recieve · beleive · cieling · weird",
        "receive · believe · ceiling · weird",
        "receive · believe · ceiling · wierd",
        "recieve · believe · ceiling · weird",
      ],
      correctIndex: 1,
      explanation: {
        en: "'believe' (i before e), 'receive / ceiling' (e before i after 'c'), and 'weird' (famous exception!).",
        bn: "'believe', 'receive', 'ceiling' এবং ব্যতিক্রমী বানান 'weird'—সবকটিই শুদ্ধ।",
      },
    },
    {
      id: "l48-q7",
      prompt: {
        en: "Apply the British (UK) Noun vs. Verb '-ce / -se' rule AND the universal 'advice / advise' rule: 'In UK English, daily ___ builds fluency, so you should ___ aloud; follow her sound ___ and let her ___ you.'",
        bn: "ব্রিটিশ ইংরেজির '-ce/-se' নিয়ম ও 'advice/advise'-এর সঠিক ক্রম বেছে নিন:",
      },
      options: [
        "practise / practice / advise / advice",
        "practice / practise / advice / advise",
        "practice / practice / advise / advice",
        "practise / practise / advice / advise",
      ],
      correctIndex: 1,
      explanation: {
        en: "In UK English, Nouns end in '-ce' ('practice', 'advice') and Verbs end in '-se' ('practise', 'advise')!",
        bn: "ব্রিটিশ ইংরেজিতে Noun-এর শেষে '-ce' ('practice', 'advice') এবং Verb-এর শেষে '-se' ('practise', 'advise') বসে।",
      },
    },
    {
      id: "l48-q8",
      prompt: {
        en: "Check UK vs. US Consistency! Which sentence stays 100% consistent in BRITISH (UK) spelling?",
        bn: "নিচের কোন বাক্যটিতে পুরোপুরি সামঞ্জস্যপূর্ণ ব্রিটিশ (UK) বানান ব্যবহৃত হয়েছে?",
      },
      options: [
        "The organisation analysed the color of the medieval theatre centre and cancelled the tour.",
        "The organisation analysed the colour of the medieval theatre centre and cancelled the tour.",
        "The organization analyzed the colour of the medieval theater center and canceled the tour.",
        "The organisation analyzed the colour of the medieval theatre center and cancelled the tour.",
      ],
      correctIndex: 1,
      explanation: {
        en: "UK consistent: 'organisation, analysed, colour, theatre, centre, cancelled'. (Option A mixes US 'color'; C & D mix UK and US forms!)",
        bn: "'organisation, analysed, colour, theatre, centre, cancelled'—সবকটিই সম্পূর্ণ সামঞ্জস্যপূর্ণ ব্রিটিশ বানান।",
      },
    },
    {
      id: "l48-q9",
      prompt: {
        en: "Now pick the sentence that stays 100% consistent in AMERICAN (US) spelling:",
        bn: "নিচের কোন বাক্যটিতে পুরোপুরি সামঞ্জস্যপূর্ণ আমেরিকান (US) বানান ব্যবহৃত হয়েছে?",
      },
      options: [
        "My neighbor traveled to the new cultural center to check the theater program.",
        "My neighbour traveled to the new cultural center to check the theatre program.",
        "My neighbor travelled to the new cultural centre to cheque the theater programme.",
        "My neighbor traveled to the new cultural center to check the theater programme.",
      ],
      correctIndex: 0,
      explanation: {
        en: "US consistent: 'neighbor, traveled, center, check, theater, program'.",
        bn: "'neighbor, traveled, center, check, theater, program'—সবকটিই নিখুঁত আমেরিকান বানান।",
      },
    },
    {
      id: "l48-q10",
      prompt: {
        en: "Distinguish '-ie → -y' ('dying / dyeing') and '-ful' / 'until': Choose the ONLY completely error-free sentence:",
        bn: "'dying / dyeing', '-ful' এবং 'until'-এর সঠিক বানান কোন বাক্যটিতে আছে?",
      },
      options: [
        "The artisan was dieing silk until dusk, and she remained very carefull with the dye.",
        "The artisan was dyeing silk until dusk, and she remained very careful with the dye.",
        "The artisan was dying silk untill dusk, and she remained very careful with the dye.",
        "The artisan was dyeing silk untill dusk, and she remained very carefull with the dye.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'dye' (coloring fabric) keeps its 'e' → 'dyeing' (distinguishing it from 'die → dying'!), 'until' has ONE 'l', and '-ful' ('careful') ALWAYS has ONE 'l'.",
        bn: "রং করা অর্থে 'dyeing' ('dying' নয়!), 'until'-এ একটি 'l' এবং 'careful'-এ একটি 'l'—সবকটিই নির্ভুল।",
      },
    },
    {
      id: "l48-q11",
      prompt: {
        en: "Match the BRITISH everyday vocabulary pair to its exact AMERICAN equivalent: 'flat / lift / petrol / pavement / queue' ↔ ___",
        bn: "ব্রিটিশ শব্দগুচ্ছ 'flat / lift / petrol / pavement / queue'-এর সঠিক আমেরিকান প্রতিশব্দ ক্রম কোনটি?",
      },
      options: [
        "apartment / elevator / gas / sidewalk / line",
        "condo / escalator / diesel / crosswalk / row",
        "apartment / elevator / oil / highway / lane",
        "room / lift / gas / footpath / queue",
      ],
      correctIndex: 0,
      explanation: {
        en: "UK → US: flat = apartment, lift = elevator, petrol = gas, pavement = sidewalk, queue = line.",
        bn: "সঠিক আমেরিকান প্রতিশব্দ ক্রম: apartment / elevator / gas / sidewalk / line।",
      },
    },
    {
      id: "l48-q12",
      prompt: {
        en: "Distinguish '-able' vs. '-ible' and 'pronunciation / calendar': Choose the ONLY completely spotless sentence:",
        bn: "'-able/-ible' এবং 'pronunciation/calendar'-এর সঠিক বানান কোন বাক্যটিতে আছে?",
      },
      options: [
        "Mark the exam date on your calender, check your pronounciation, and make your notes accessable.",
        "Mark the exam date on your calendar, check your pronunciation, and make your notes accessible.",
        "Mark the exam date on your calendar, check your pronounciation, and make your notes accessible.",
        "Mark the exam date on your calender, check your pronunciation, and make your notes accessible.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'calendar' (-ar), 'pronunciation' (drops the 'o' from 'pronounce'!), and 'accessible' (-ible) are all 100% accurate.",
        bn: "'calendar', 'pronunciation' (এখানে 'o' নেই!) এবং 'accessible' (-ible)—তিনটি বানানই সম্পূর্ণ সঠিক।",
      },
    },
  ],
};
