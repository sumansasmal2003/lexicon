import { LessonContent } from "../types";

export const lesson14: LessonContent = {
  number: "14",
  slug: "verb-forms-and-conjugation",
  stage: "stage-2",
  cefr: "A1–B1",
  readTime: "22 min read",
  title: {
    en: "Verb Forms & Conjugation (V1–V5)",
    bn: "ক্রিয়ার রূপভেদ (V1–V5: Regular ও Irregular Verbs)",
  },
  subtitle: {
    en: "Master all five forms of every English verb—exact -s/-es, -ing, and -ed spelling rules, the 3 pronunciations of -ed, an interactive 110+ Irregular Verbs Lab, confusable pairs (hanged/hung, found/founded, flowed/flown), and archaic participial adjectives.",
    bn: "প্রতিটি ইংরেজি Verb-এর ৫টি রূপ (V1–V5) সম্পূর্ণ শিখুন—'-s/-es', '-ing' ও '-ed'-এর সকল বানান নিয়ম, '-ed'-এর ৩টি উচ্চারণ, ইন্টারঅ্যাক্টিভ Irregular Verbs ছক এবং বিভ্রান্তিকর জোড়া (hanged/hung, found/founded, flowed/flown) সহ।",
  },
  sections: [
    {
      id: "five-verb-forms",
      heading: {
        en: "1. The 5 Forms of Every English Verb (V1 through V5)",
        bn: "১. ইংরেজি ক্রিয়ার ৫টি রূপ (V1 থেকে V5)",
      },
      body: {
        en: "Every lexical verb in English (except 'be', which has 8 forms) works using five core forms. Knowing the exact name and grammatical job of V1, V2, V3, V4, and V5 is the direct prerequisite for mastering all 12 Tenses and Passive Voice.",
        bn: "'Be' (যার ৮টি রূপ) ছাড়া ইংরেজির প্রায় প্রতিটি মূল Verb-এর ৫টি রূপ রয়েছে। V1 থেকে V5 পর্যন্ত প্রতিটি রূপের নাম ও কাজ স্পষ্ট জানলে পরের অধ্যায়গুলোতে ১২টি Tense ও Passive Voice বোঝা অত্যন্ত সহজ হয়ে যাবে।",
      },
      table: {
        caption: {
          en: "Master Overview of V1–V5 (Regular vs. Irregular)",
          bn: "V1 থেকে V5 পর্যন্ত ক্রিয়ার ৫টি রূপের পূর্ণ পরিচিতি",
        },
        headers: [
          { en: "Form", bn: "রূপ" },
          { en: "Grammatical Name", bn: "ব্যাকরণগত নাম" },
          { en: "Regular (play / stop)", bn: "নিয়মিত (Regular)" },
          { en: "Irregular (write / go)", bn: "অনিয়মিত (Irregular)" },
          { en: "Where It Is Used", bn: "কোথায় ব্যবহৃত হয়" },
        ],
        rows: [
          [
            "V1",
            { en: "Base / Root Form", bn: "মূল রূপ (Present / Base)" },
            "play / stop",
            "write / go",
            { en: "Present Simple (I/you/we/they), Imperatives, after Modals (can/will/must), after do/does/did, to-Infinitive", bn: "Present Simple (বহুবচন/I/You), আদেশ, Modal ও do/does/did-এর পরে, to + V1" },
          ],
          [
            "V2",
            { en: "Past Simple Form", bn: "অতীত রূপ (Past Simple)" },
            "played / stopped",
            "wrote / went",
            { en: "ONLY in Affirmative Past Simple statements ('She wrote a letter.')", bn: "কেবল হ্যাঁ-বাচক Past Simple বাক্যে বসে" },
          ],
          [
            "V3",
            { en: "Past Participle", bn: "Past Participle" },
            "played / stopped",
            "written / gone",
            { en: "All Perfect Tenses (have/has/had + V3), ALL Passive Voice (be + V3), and as -ed Adjectives ('a written note')", bn: "সব Perfect Tense, সব Passive Voice এবং Adjective হিসেবে" },
          ],
          [
            "V4",
            { en: "Present Participle / Gerund (-ing)", bn: "V-ing (Participle / Gerund)" },
            "playing / stopping",
            "writing / going",
            { en: "All Continuous Tenses (be + V-ing), Gerund Nouns ('Writing helps'), and -ing Adjectives", bn: "সব Continuous Tense, Gerund (Noun) ও Adjective হিসেবে" },
          ],
          [
            "V5",
            { en: "3rd-Person Singular (-s / -es)", bn: "3rd Person Singular রূপ" },
            "plays / stops",
            "writes / goes",
            { en: "ONLY in Affirmative Present Simple with He / She / It / Singular Noun", bn: "কেবল হ্যাঁ-বাচক Present Simple-এ He/She/It/একবচন কর্তার সাথে" },
          ],
        ],
      },
      note: {
        en: "Crucial Contrast: A Regular (Weak) Verb forms BOTH V2 and V3 by adding '-d' or '-ed' (walk → walked → walked). An Irregular (Strong) Verb forms V2 and/or V3 without standard '-ed' (write → wrote → written; cut → cut → cut).",
        bn: "মূল পার্থক্য: Regular (Weak) Verb-এর শেষে '-d' বা '-ed' যোগ করে V2 ও V3 গঠিত হয়। আর Irregular (Strong) Verb '-ed' না নিয়ে ভিন্নভাবে V2 ও V3 গঠন করে।",
      },
    },
    {
      id: "v5-spelling-rules",
      heading: {
        en: "2. Forming V5 (3rd-Person Singular: -s / -es / -ies)",
        bn: "২. V5 (3rd-Person Singular: -s / -es / -ies) গঠনের সম্পূর্ণ নিয়ম",
      },
      body: {
        en: "V5 follows almost the exact same spelling and pronunciation logic you learned for plural nouns in Lesson 05—with 'have → has' as the only truly irregular V5 form (plus 'be → is').",
        bn: "পাঠ ০৫-এ শেখা বহুবচনের বানান ও উচ্চারণ নিয়মের সাথে V5-এর নিয়ম প্রায় হুবহু মিলে যায়—একমাত্র বড় ব্যতিক্রম হলো 'have → has' (এবং 'be → is')।",
      },
      table: {
        caption: {
          en: "Spelling & Pronunciation Rules for V5 (-s / -es)",
          bn: "V5 গঠনের বানান ও উচ্চারণ নিয়ম",
        },
        headers: [
          { en: "Verb Ending", bn: "Verb-এর শেষ বর্ণ" },
          { en: "Rule", bn: "নিয়ম" },
          { en: "Examples (V1 → V5)", bn: "উদাহরণ" },
        ],
        rows: [
          [{ en: "Most verbs", bn: "অধিকাংশ Verb" }, { en: "Add -s", bn: "শুধু -s বসে" }, "read → reads · work → works · write → writes"],
          ["-s, -ss, -sh, -ch, -x, -z", { en: "Add -es (pronounced /ɪz/ — adds a syllable!)", bn: "-es বসে ('ইজ' উচ্চারণ)" }, "pass → passes · wash → washes · watch → watches · fix → fixes · buzz → buzzes"],
          ["Consonant + -o", { en: "Add -es", bn: "-es বসে" }, "go → goes · do → does · echo → echoes"],
          ["Consonant + -y", { en: "Change y → ies", bn: "y বাদ দিয়ে -ies বসে" }, "study → studies · carry → carries · fly → flies · try → tries"],
          ["Vowel + -y", { en: "Keep y, simply add -s", bn: "y অপরিবর্তিত থেকে -s বসে" }, "play → plays · stay → stays · enjoy → enjoys · buy → buys"],
          [{ en: "Irregular", bn: "অনিয়মিত" }, { en: "Unique forms", bn: "ব্যতিক্রমী রূপ" }, "have → has · be → is  (Pronunciation watch: say → says /sez/, do → does /dʌz/)"],
        ],
      },
    },
    {
      id: "v4-ing-spelling-rules",
      heading: {
        en: "3. Forming V4 (-ing): Every Spelling & Consonant-Doubling Rule",
        bn: "৩. V4 (-ing) গঠনের সকল বানান ও ব্যঞ্জনবর্ণ দ্বিত্ব (Doubling) নিয়ম",
      },
      body: {
        en: "Adding '-ing' looks easy until words like 'dying', 'panicking', 'beginning', and 'opening' appear. Notice the famous Stressed-Syllable Doubling Rule: in multi-syllable words ending in CVC (Consonant–Vowel–Consonant), double the final consonant ONLY when the FINAL syllable is stressed!",
        bn: "'-ing' যোগ করার সময় সবচেয়ে বেশি ভুল হয় 'dying', 'panicking', 'beginning' বনাম 'opening'-এর মতো শব্দে। বহু-সিলেবল শব্দের শেষে ১টি স্বরবর্ণ + ১টি ব্যঞ্জনবর্ণ (CVC) থাকলে কেবল শেষ সিলেবলে জোর (Stress) পড়লেই ব্যঞ্জনবর্ণটি দ্বিত্ব হয়!",
      },
      table: {
        caption: {
          en: "Complete V4 (-ing) Spelling Rules",
          bn: "V4 (-ing) বানানের সম্পূর্ণ ছক",
        },
        headers: [
          { en: "Verb Ending", bn: "Verb-এর ধরন" },
          { en: "Rule", bn: "নিয়ম" },
          { en: "Examples (V1 → V4)", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Silent single '-e'", bn: "১. শেষে অনুচ্চারিত একক '-e'" },
            { en: "Drop '-e', add '-ing'", bn: "'-e' বাদ দিয়ে '-ing' বসে" },
            "write → writing · make → making · come → coming · take → taking · hope → hoping",
          ],
          [
            { en: "2. '-ee', '-ye', '-oe' (or 'be')", bn: "২. '-ee', '-ye', '-oe' (বা 'be')" },
            { en: "KEEP the '-e', add '-ing'", bn: "'-e' বজায় রেখে '-ing' বসে" },
            "see → seeing · agree → agreeing · free → freeing · dye → dyeing · toe → toeing · be → being",
          ],
          [
            { en: "3. Ending in '-ie'", bn: "৩. শেষে '-ie' থাকলে" },
            { en: "Change '-ie' → '-y', then add '-ing'", bn: "'-ie' বদলে '-y' হয়ে '-ing' বসে" },
            "die → dying · lie → lying · tie → tying · vie → vying",
          ],
          [
            { en: "4. 1-Syllable CVC (1 short vowel + 1 consonant)", bn: "৪. ১-সিলেবল CVC শব্দ" },
            { en: "DOUBLE final consonant + '-ing' (NEVER double w, x, y!)", bn: "শেষ ব্যঞ্জন দ্বিত্ব হয় (w, x, y কখনো দ্বিত্ব হয় না)" },
            "run → running · sit → sitting · stop → stopping · plan → planning · swim → swimming (Contrast: snow → snowing, fix → fixing, play → playing, rain → raining — 2 vowels!)",
          ],
          [
            { en: "5. 2+ Syllables ending in CVC", bn: "৫. ২+ সিলেবল CVC শব্দ" },
            {
              en: "STRESSED final syllable → DOUBLE; UNSTRESSED final syllable → DO NOT double",
              bn: "শেষ সিলেবলে Stress থাকলে দ্বিত্ব হয়; প্রথম সিলেবলে Stress থাকলে দ্বিত্ব হয় না",
            },
            "be-GIN → beginning · pre-FER → preferring · oc-CUR → occurring · re-GRET → regretting · ad-MIT → admitting  VS.  O-pen → opening · VIS-it → visiting · HAP-pen → happening · LIS-ten → listening · OF-fer → offering",
          ],
          [
            { en: "6. Ending in '-c'", bn: "৬. শেষে '-c' থাকলে" },
            { en: "Insert 'k' before '-ing' (to keep hard /k/ sound!)", bn: "শক্ত 'ক' উচ্চারণ রাখতে 'k' যোগ হয়" },
            "panic → panicking · picnic → picnicking · mimic → mimicking · traffic → trafficking",
          ],
          [
            { en: "7. Ending in vowel + '-l' (UK vs. US)", bn: "৭. শেষে স্বরবর্ণ + '-l' (ব্রিটিশ বনাম আমেরিকান)" },
            { en: "UK doubles '-l' even when unstressed; US follows stress rule (single '-l')", bn: "ব্রিটিশ ইংরেজিতে '-ll-', আমেরিকান ইংরেজিতে একক '-l-'" },
            "travel → travelling (UK) / traveling (US) · cancel → cancelling (UK) / canceling (US) · control → controlling (BOTH double because final syllable is stressed!)",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "He is writting a letter, openning the file, and panicing about the test.",
          correct: "He is writing a letter, opening the file, and panicking about the test.",
          explanation: {
            en: "'Write' drops silent 'e' (single 't' → 'writing'); 'O-pen' has stress on the FIRST syllable (single 'n' → 'opening'); 'panic' inserts 'k' ('panicking').",
            bn: "'Write' থেকে 'writing' (একটি 't'), 'O-pen'-এ প্রথম অংশে জোর তাই 'opening' (একটি 'n'), আর 'panic'-এ শক্ত 'ক' ধ্বনি রাখতে 'panicking' হয়।",
          },
        },
      ],
    },
    {
      id: "regular-ed-spelling-and-pronunciation",
      heading: {
        en: "4. Regular Verbs (-ed): Spelling & The 3 Pronunciations of '-ed'",
        bn: "৪. Regular Verb (-ed): বানান নিয়ম এবং '-ed'-এর ৩টি সঠিক উচ্চারণ",
      },
      body: {
        en: "Regular verbs add '-d' or '-ed' for BOTH V2 and V3 using the exact same doubling and '-c → -ck' rules as '-ing' (plus consonant + y → -ied: study → studied; play → played). Even more important for natural spoken English is mastering the THREE distinct pronunciations of '-ed'—only verbs ending in /t/ or /d/ sounds add an extra '-id' syllable!",
        bn: "Regular Verb-এর V2 ও V3 গঠনে '-ing'-এর মতোই দ্বিত্বকরণ ও '-c → -ck' নিয়ম চলে (আর ব্যঞ্জন + y → -ied, যেমন: study → studied)। তবে সুন্দর ও নির্ভুল ইংরেজি বলার জন্য '-ed'-এর ৩টি আলাদা উচ্চারণ জানা অত্যন্ত জরুরি—কেবল 't' বা 'd' ধ্বনিতে শেষ হওয়া শব্দেই বাড়তি 'ইড' সিলেবল উচ্চারিত হয়!",
      },
      table: {
        caption: {
          en: "The 3 Exact Pronunciations of Regular '-ed' Endings",
          bn: "Regular Verb-এর '-ed'-এর ৩টি সঠিক উচ্চারণ",
        },
        headers: [
          { en: "Sound of '-ed'", bn: "'-ed'-এর উচ্চারণ" },
          { en: "When It Happens (Final Sound of V1)", bn: "কখন হয় (V1-এর শেষ ধ্বনি)" },
          { en: "Examples (Say Aloud!)", bn: "উদাহরণ (জোরে উচ্চারণ করুন)" },
        ],
        rows: [
          [
            "/ɪd/ ('ইড' — adds 1 extra syllable)",
            { en: "After /t/ or /d/ sounds ONLY", bn: "কেবল /t/ বা /d/ ধ্বনির পরে" },
            "wanted, needed, decided, started, waited, ended, invited, visited",
          ],
          [
            "/t/ ('ট' — NO extra syllable)",
            { en: "After voiceless consonants: /p, k, f, s, ʃ (sh), tʃ (ch), θ/", bn: "অঘোষ ব্যঞ্জনধ্বনির পরে (p, k, f, s, sh, ch)" },
            "worked (/wɜːrkt/), stopped, helped, laughed, watched, washed, passed, fixed, kissed",
          ],
          [
            "/d/ ('ড' — NO extra syllable)",
            { en: "After all voiced consonants (/b, g, v, z, l, m, n, r, dʒ/) & all vowel sounds", bn: "ঘোষ ব্যঞ্জনধ্বনি ও সমস্ত স্বরধ্বনির পরে" },
            "played, loved, called, cleaned, opened, lived, arrived, studied, agreed, stayed",
          ],
        ],
      },
      note: {
        en: "Common Bengali-speaker speaking tip: 'worked', 'stopped', 'watched', and 'played' are ALL 1-syllable words! Never pronounce 'worked' as 'work-ed' or 'played' as 'play-ed'. Only words ending in /t/ or /d/ ('want-ed', 'need-ed') add an extra beat.",
        bn: "উচ্চারণ টিপস: 'worked' ('ওয়ার্ক্ট'), 'watched' ('ওয়াচ্‌ট'), 'played' ('প্লেড')—এগুলো সব এক-সিলেবল শব্দ; ভুলেও 'ওয়ার্কেড' বা 'প্লেয়েড' উচ্চারণ করবেন না। কেবল 't/d' ধ্বনির পরে 'wanted', 'needed'-এ 'ইড' শোনা যায়।",
      },
    },
    {
      id: "irregular-verbs-lab",
      heading: {
        en: "5. Interactive Irregular Verbs Lab (Grouped by AAA, ABA, ABB & ABC Patterns)",
        bn: "৫. ইন্টারঅ্যাক্টিভ Irregular Verbs অনুশীলন ছক (AAA, ABA, ABB ও ABC)",
      },
      body: {
        en: "Irregular verbs are much easier to master when grouped into four structural families rather than memorized blindly in A–Z order. Filter by pattern, search by English form or Bengali meaning, and switch on 'Self-Test Mode' to hide V2 and V3 and quiz yourself.",
        bn: "অনিয়মিত Verb-গুলো বর্ণানুক্রমে মুখস্থ না করে ৪টি প্যাটার্নে (AAA, ABA, ABB, ABC) ভাগ করে শিখলে খুব দ্রুত মনে থাকে। নিচের ছকটি খুঁজুন এবং 'নিজেকে যাচাই করুন' বোতামে ক্লিক করে অনুশীলন করুন।",
      },
      widget: "irregular-verbs",
    },
    {
      id: "confusable-conjugations",
      heading: {
        en: "6. High-Risk Confusable Verb Conjugations & UK/US Dual Forms",
        bn: "৬. পরীক্ষার সবচেয়ে বিভ্রান্তিকর Verb জোড়া এবং ব্রিটিশ বনাম আমেরিকান রূপ",
      },
      body: {
        en: "Competitive exams and academic editing tests repeatedly target eight pairs of look-alike verbs whose V2/V3 forms diverge completely in meaning—along with irregular verbs that stay unchanged ('broadcast') or allow both regular and irregular forms across British and American English.",
        bn: "প্রতিযোগিতামূলক ও বোর্ড পরীক্ষায় দেখতে প্রায় একই রকম এমন ৮ জোড়া Verb বারবার আসে যাদের V2 ও V3 বদলে গেলে অর্থ সম্পূর্ণ পাল্টে যায়। নিচের ছকটি নিখুঁতভাবে আয়ত্ত করুন।",
      },
      table: {
        caption: {
          en: "8 Most Tested Confusable Conjugation Pairs",
          bn: "সবচেয়ে বেশি পরীক্ষিত ৮ জোড়া বিভ্রান্তিকর Verb",
        },
        headers: [
          { en: "Verb 1 (V1 / V2 / V3) & Meaning", bn: "প্রথম Verb ও অর্থ" },
          { en: "Verb 2 (V1 / V2 / V3) & Meaning", bn: "দ্বিতীয় Verb ও অর্থ" },
        ],
        rows: [
          [
            "hang / hung / hung — suspend an object ('She hung the painting on the wall.')",
            "hang / hanged / hanged — execute by rope ('The criminal was hanged at dawn.')",
          ],
          [
            "find / found / found — discover ('I found my keys.')",
            "found / founded / founded — establish ('Tagore founded Visva-Bharati in 1921.')",
          ],
          [
            "fly / flew / flown — move through air ('Birds have flown south.')",
            "flow / flowed / flowed — liquid moving ('The river has overflowed its banks.' — NEVER '*overflown'!)",
          ],
          [
            "flee / fled / fled — run away from danger ('They fled the storm.')",
            "(Do not mix up 'fled' with 'flew' or 'flowed'!)",
          ],
          [
            "bear / bore / borne — carry, endure, give birth (active: 'She has borne three children' / 'patience borne of hardship')",
            "be born — ONLY passive for birth ('She was born in 2003.')",
          ],
          [
            "lie / lay / lain — recline (intransitive) · lie / lied / lied — speak untruth",
            "lay / laid / laid — put/place something down or lay eggs (transitive)",
          ],
          [
            "fall / fell / fallen — drop down ('Leaves have fallen.')",
            "fell / felled / felled — cut down a tree ('They felled the oak.')",
          ],
          [
            "wind / wound / wound (/waʊnd/) — twist, turn, coil ('He wound the watch.')",
            "wound / wounded / wounded (/wuːndɪd/) — injure ('Two soldiers were wounded.')",
          ],
        ],
      },
      examples: [
        {
          en: "Zero-change compound verbs (NEVER add '-ed' in formal/exam English): broadcast → broadcast → broadcast · telecast → telecast → telecast · forecast → forecast → forecast (though 'forecasted' is slowly entering informal usage).",
          bn: "পরীক্ষার জন্য জরুরি: broadcast, telecast, forecast-এর V2 ও V3 একই থাকে (কখনো '*broadcasted' বা '*telecasted' লিখবেন না)।",
        },
        {
          en: "UK vs. US Dual Forms (both valid — stay consistent!): burn (burnt/burned) · learn (learnt/learned) · dream (dreamt/dreamed) · smell (smelt/smelled) · spell (spelt/spelled) · spoil (spoilt/spoiled) · spill (spilt/spilled) · leap (leapt/leaped). Also: UK 'get–got–got' vs. US 'get–got–gotten' (for acquiring/becoming, NOT 'have got').",
          bn: "ব্রিটিশ ও আমেরিকান দ্বৈত রূপ: ব্রিটিশ ইংরেজিতে burnt, learnt, dreamt, spelt বেশি প্রচলিত, আর আমেরিকান ইংরেজিতে burned, learned, dreamed, spelled এবং V3 হিসেবে 'gotten' প্রচলিত।",
        },
      ],
      comparisons: [
        {
          incorrect: "The river has overflown its banks, the portrait was hanged on the wall, and the match was broadcasted live.",
          correct: "The river has overflowed its banks, the portrait was hung on the wall, and the match was broadcast live.",
          explanation: {
            en: "Water 'flows → overflowed' (birds 'fly → flown'); pictures are 'hung' (only execution uses 'hanged'); 'broadcast' stays 'broadcast' in V2/V3.",
            bn: "নদীর জল প্রবাহিত হয় ('overflowed', '*overflown' নয়), ছবি ঝোলানো হয় ('hung'), আর 'broadcast'-এর V3 হলো 'broadcast'।",
          },
        },
      ],
    },
    {
      id: "archaic-adjectival-participles",
      heading: {
        en: "7. Special Adjectival Past Participles (Drunk vs. Drunken, Melted vs. Molten)",
        bn: "৭. Adjective হিসেবে ব্যবহৃত বিশেষ Past Participle রূপ (Drunk বনাম Drunken ইত্যাদি)",
      },
      body: {
        en: "Several verbs preserve an older '-en' participle that is NO LONGER used as a verb in Perfect tenses—instead, it survives strictly as an ADJECTIVE right before a noun!",
        bn: "কয়েকটি Verb-এর পুরনো '-en' যুক্ত Past Participle রূপ আর Verb হিসেবে (have/has-এর পরে) বসে না, বরং কেবল Noun-এর আগে Adjective হিসেবে ব্যবহৃত হয়।",
      },
      table: {
        caption: {
          en: "Verb Participle (V3) vs. Before-Noun Adjective Form",
          bn: "Verb (V3) বনাম Noun-এর আগের Adjective রূপ",
        },
        headers: [
          { en: "Verb (V1)", bn: "মূল Verb" },
          { en: "Use as Verb / After Linking Verb", bn: "Verb বা Linking Verb-এর পরে" },
          { en: "Use ONLY Before a Noun (Adjective)", bn: "কেবল Noun-এর আগে (Adjective)" },
        ],
        rows: [
          ["drink", "He has drunk water. / He is drunk.", "a drunken brawl · a drunken driver"],
          ["sink", "The boat has sunk.", "a sunken ship · sunken cheeks"],
          ["shrink", "The sweater has shrunk.", "a shrunken shirt · shrunken eyes"],
          ["melt", "The wax has melted.", "molten lava · molten metal (ordinary food uses 'melted butter')"],
          ["rot", "The apples have rotted.", "a rotten apple · rotten wood"],
          ["shave", "He has shaved this morning.", "a clean-shaven face"],
          ["strike", "Lightning has struck the tower.", "a grief-stricken family · poverty-stricken areas"],
          ["prove", "She has proved (or proven) her point.", "a proven method (preferred before nouns in both UK & US)"],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l14-q1",
      prompt: {
        en: "Which set spells ALL four V4 (-ing) forms with zero errors?",
        bn: "কোন বিকল্পটিতে চারটি V4 (-ing) বানানই সম্পূর্ণ সঠিক?",
      },
      options: [
        "writing, lying, beginning, opening",
        "writting, lieing, begining, openning",
        "writing, lying, begining, opening",
        "writing, lieing, beginning, openning",
      ],
      correctIndex: 0,
      explanation: {
        en: "write → writing (drop e), lie → lying (ie → y), be-GIN → beginning (final stress doubles 'n'), O-pen → opening (first stress, single 'n').",
        bn: "সঠিক বানান: writing (e বাদ), lying (ie→y), beginning (শেষ সিলেবলে stress তাই nn), opening (প্রথম সিলেবলে stress তাই একক n)।",
      },
    },
    {
      id: "l14-q2",
      prompt: {
        en: "How is '-ed' pronounced in 'worked', 'played', and 'decided' respectively?",
        bn: "'Worked', 'played' এবং 'decided' শব্দগুলোতে '-ed'-এর সঠিক উচ্চারণ যথাক্রমে কী?",
      },
      options: [
        "/ɪd/ · /ɪd/ · /ɪd/",
        "/t/ · /d/ · /ɪd/",
        "/d/ · /t/ · /ɪd/",
        "/t/ · /ɪd/ · /d/",
      ],
      correctIndex: 1,
      explanation: {
        en: "Voiceless /k/ → /t/ ('worked'), vowel sound → /d/ ('played'), and /d/ sound → /ɪd/ ('decided' adds a syllable).",
        bn: "অঘোষ /k/-এর পরে /t/ (worked), স্বরধ্বনির পরে /d/ (played) এবং /d/-এর পরে বাড়তি সিলেবল /ɪd/ (decided) উচ্চারিত হয়।",
      },
    },
    {
      id: "l14-q3",
      prompt: {
        en: "Which option correctly forms the '-ing' and '-ed' forms of 'panic' and 'dye'?",
        bn: "'Panic' এবং 'dye'-এর সঠিক '-ing' ও '-ed' রূপ কোনটি?",
      },
      options: [
        "panicing / panicked  &  dying / dyed",
        "panicking / panicked  &  dyeing / dyed",
        "panicking / paniced  &  dying / dyed",
        "panicing / paniced  &  dyeing / dyied",
      ],
      correctIndex: 1,
      explanation: {
        en: "Verbs ending in '-c' insert 'k' ('panicking', 'panicked'), and 'dye' keeps its 'e' ('dyeing') to distinguish it from 'die → dying'.",
        bn: "'-c'-এর পরে 'k' যুক্ত হয় ('panicking', 'panicked') এবং 'die → dying'-এর সাথে পার্থক্য রাখতে 'dye → dyeing' হয়।",
      },
    },
    {
      id: "l14-q4",
      prompt: {
        en: "Fill in the blanks: 'Rabindranath Tagore ___ Visva-Bharati, and yesterday I finally ___ my lost fountain pen.'",
        bn: "সঠিক V2 রূপ বেছে নিন: 'Rabindranath Tagore ___ Visva-Bharati, and yesterday I finally ___ my lost fountain pen.'",
      },
      options: [
        "found / founded",
        "founded / found",
        "found / found",
        "founded / founded",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Found' (= establish) is regular: found → founded → founded. 'Find' (= discover) is irregular: find → found → found.",
        bn: "প্রতিষ্ঠা করা (found → founded) নিয়মিত, আর খুঁজে পাওয়া (find → found) অনিয়মিত।",
      },
    },
    {
      id: "l14-q5",
      prompt: {
        en: "Choose the sentence that uses 'hang' correctly in BOTH contexts:",
        bn: "উভয় অর্থেই 'hang'-এর সঠিক ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "She hanged the calendar on the hook, while the pirate was hung in 1720.",
        "She hung the calendar on the hook, while the pirate was hanged in 1720.",
        "She hung the calendar on the hook, while the pirate was hung in 1720.",
        "She hanged the calendar on the hook, while the pirate was hanged in 1720.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Use 'hung / hung' for suspending objects and 'hanged / hanged' strictly for execution by hanging.",
        bn: "বস্তু ঝোলানো অর্থে 'hung', আর ফাঁসি দেওয়া অর্থে সর্বদা 'hanged' বসে।",
      },
    },
    {
      id: "l14-q6",
      prompt: {
        en: "Spot the ONLY sentence with zero conjugation errors:",
        bn: "নিচের কোন বাক্যটিতে Verb-এর রূপে কোনো ভুল নেই?",
      },
      options: [
        "Heavy rains caused the Damodar River to have overflown its banks.",
        "The final match was telecasted live across twelve channels.",
        "The villagers fled to higher ground after the river overflowed its banks.",
        "The birds have flowed south before winter arrived.",
      ],
      correctIndex: 2,
      explanation: {
        en: "flee → fled (run away), flow → overflowed (water), fly → flown (birds), and telecast → telecast (AAA).",
        bn: "'Fled' (পালানো) ও 'overflowed' (প্লাবিত হওয়া) সম্পূর্ণ সঠিক; '*overflown' (নদীর ক্ষেত্রে) ও '*telecasted' ভুল।",
      },
    },
    {
      id: "l14-q7",
      prompt: {
        en: "Fill in the blanks accurately: 'She was ___ in Paschim Medinipur, and she has ___ every hardship with quiet dignity.'",
        bn: "শূন্যস্থান পূরণ করুন: 'She was ___ in Paschim Medinipur, and she has ___ every hardship with quiet dignity.'",
      },
      options: [
        "borne / born",
        "born / borne",
        "born / born",
        "borne / borne",
      ],
      correctIndex: 1,
      explanation: {
        en: "Use 'born' ONLY in the passive birth construction ('was born'); use 'borne' for carrying or enduring ('has borne hardship').",
        bn: "জন্মগ্রহণ বোঝাতে 'was born' এবং কষ্ট সহ্য করা বা বহন করা বোঝাতে 'borne' বসে।",
      },
    },
    {
      id: "l14-q8",
      prompt: {
        en: "Which group belongs entirely to the ABA pattern (V1 and V3 are identical)?",
        bn: "নিচের কোন গ্রুপের সবকটি Verb-ই ABA প্যাটার্নের (V1 এবং V3 এক)?",
      },
      options: [
        "cut, put, shut",
        "come, become, run",
        "sing, ring, swim",
        "buy, bring, catch",
      ],
      correctIndex: 1,
      explanation: {
        en: "come–came–come, become–became–become, and run–ran–run all return to their V1 form in V3 (ABA).",
        bn: "come–came–come, become–became–become এবং run–ran–run — তিনটিরই V1 ও V3 একই (ABA)।",
      },
    },
    {
      id: "l14-q9",
      prompt: {
        en: "Choose the correct V2 & V3 forms of 'seek', 'forbid', and 'shrink':",
        bn: "'Seek', 'forbid' এবং 'shrink'-এর সঠিক V2 ও V3 রূপ কোনটি?",
      },
      options: [
        "seeked/seeked · forbidded/forbidded · shrinked/shrinked",
        "sought/sought · forbade/forbidden · shrank/shrunk",
        "sought/soughten · forbade/forbade · shrunk/shrank",
        "sank/sunk · forbad/forbidded · shrank/shrunken",
      ],
      correctIndex: 1,
      explanation: {
        en: "seek → sought → sought (ABB); forbid → forbade → forbidden (ABC); shrink → shrank → shrunk (ABC, i–a–u pattern).",
        bn: "সঠিক রূপগুলো হলো: seek–sought–sought, forbid–forbade–forbidden এবং shrink–shrank–shrunk।",
      },
    },
    {
      id: "l14-q10",
      prompt: {
        en: "Select the sentence that uses verb participles and adjectival '-en' participles accurately:",
        bn: "Verb Participle এবং Noun-এর আগের '-en' Adjective-এর সঠিক ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "The ship has sunken near the reef, and he was drunken last night.",
        "Divers explored the sunken ship, and the boat had sunk decades ago.",
        "The volcano has molten the rocks, and we saw a melt river of lava.",
        "She has bitten into a rotted apple that had rotten overnight.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Use 'sunken' as an adjective before a noun ('the sunken ship') and 'sunk' as the V3 verb ('had sunk'). Similarly: 'has melted / molten lava', 'has rotted / rotten apple'.",
        bn: "Noun-এর আগে Adjective হিসেবে 'sunken ship' এবং Verb (V3) হিসেবে 'had sunk' সম্পূর্ণ সঠিক।",
      },
    },
  ],
};
