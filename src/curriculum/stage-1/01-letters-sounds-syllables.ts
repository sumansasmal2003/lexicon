import { LessonContent } from "../types";

export const lesson01: LessonContent = {
  number: "01",
  slug: "letters-sounds-syllables",
  stage: "stage-1",
  cefr: "Pre-A1",
  readTime: "14 min read",
  title: {
    en: "Letters, Vowel & Consonant Sounds, Syllables",
    bn: "বর্ণমালা, স্বরধ্বনি-ব্যঞ্জনধ্বনি ও সিলেবল",
  },
  subtitle: {
    en: "Master the complete sound and spelling foundation of English—from the 26 letters and 44 sounds to silent letters, soft/hard consonants, syllables, and word stress.",
    bn: "ইংরেজির ধ্বনি ও বানানের সম্পূর্ণ ভিত্তি শিখুন—২৬টি বর্ণ, ৪৪টি ধ্বনি, অনুচ্চারিত বর্ণ, C ও G-এর উচ্চারণ, সিলেবল এবং শব্দের ঝোঁক (Stress) সহ।",
  },
  sections: [
    {
      id: "alphabet-and-case",
      heading: {
        en: "1. The English Alphabet: 26 Letters & Two Cases",
        bn: "১. ইংরেজি বর্ণমালা: ২৬টি বর্ণ ও দুই ধরনের রূপ",
      },
      body: {
        en: "The English alphabet consists of 26 letters arranged in a fixed alphabetical order (A to Z). Every letter can be written in two forms: Capital (Uppercase: A–Z) used at the start of sentences, for the pronoun 'I', and for Proper Nouns; and Small (Lowercase: a–z) used everywhere else.",
        bn: "ইংরেজি বর্ণমালায় মোট ২৬টি বর্ণ (Letter) নির্দিষ্ট ক্রমে সাজানো আছে (A থেকে Z)। প্রতিটি বর্ণ দুইভাবে লেখা হয়: Capital Letter বা বড় হাতের অক্ষর (বাক্যের শুরুতে, 'I' লিখতে ও নির্দিষ্ট নামের শুরুতে বসে) এবং Small Letter বা ছোট হাতের অক্ষর (বাকি সর্বত্র বসে)।",
      },
      formula: "26 Letters = 5 Vowels (A, E, I, O, U) + 21 Consonants (including 2 Semi-Vowels: W, Y)",
      examples: [
        {
          en: "Capital Letters (Uppercase): A B C D E F G H I J K L M N O P Q R S T U V W X Y Z",
          bn: "বড় হাতের অক্ষর (বাক্যের প্রথম বর্ণ, মানুষের নাম, শহর, দিন, মাস ইত্যাদিতে বসে)।",
        },
        {
          en: "Small Letters (Lowercase): a b c d e f g h i j k l m n o p q r s t u v w x y z",
          bn: "ছোট হাতের অক্ষর (সাধারণ শব্দের ভেতরে ব্যবহৃত হয়)।",
        },
      ],
    },
    {
      id: "vowels-consonants-semivowels",
      heading: {
        en: "2. Vowels, Consonants & Semi-Vowels (W, Y)",
        bn: "২. Vowel (স্বরবর্ণ), Consonant (ব্যঞ্জনবর্ণ) ও Semi-Vowel (অর্ধস্বর)",
      },
      body: {
        en: "A Vowel is pronounced with an open vocal tract without blocking airflow (A, E, I, O, U). A Consonant is produced by partially or completely blocking airflow using the lips, teeth, or tongue. W and Y are Semi-Vowels: they act as consonants at the start of a word or syllable, and as vowels in the middle or end.",
        bn: "যে বর্ণগুলো অন্য বর্ণের সাহায্য ছাড়াই মুক্ত কণ্ঠে উচ্চারিত হয়, সেগুলো Vowel (A, E, I, O, U)। আর যেগুলো উচ্চারণে ঠোঁট, দাঁত বা জিভের বাধা লাগে, সেগুলো Consonant। W এবং Y হলো Semi-Vowel: শব্দের বা সিলেবলের শুরুতে বসলে এরা Consonant, আর মাঝে বা শেষে বসলে Vowel-এর মতো কাজ করে।",
      },
      table: {
        caption: { en: "How Semi-Vowels (W & Y) Change Roles", bn: "Semi-Vowel (W ও Y)-এর দুই ধরনের ভূমিকা" },
        headers: [
          { en: "Letter", bn: "বর্ণ" },
          { en: "As a Consonant (Start)", bn: "Consonant হিসেবে (শুরুতে)" },
          { en: "As a Vowel (Middle / End)", bn: "Vowel হিসেবে (মাঝে / শেষে)" },
        ],
        rows: [
          ["Y", "yes, yellow, young, year", "sky, fly, gym, myth, happy, baby"],
          ["W", "water, window, write, week", "cow, now, slow, snow, draw, few"],
        ],
      },
      note: {
        en: "Almost every English word contains at least one vowel sound. Words like 'sky', 'cry', 'rhythm', and 'myth' have no A/E/I/O/U because 'y' supplies the vowel sound.",
        bn: "ইংরেজির প্রায় প্রতিটি শব্দে অন্তত একটি স্বরধ্বনি থাকে। 'sky', 'cry', 'myth', 'rhythm' শব্দগুলোতে A/E/I/O/U না থাকলেও 'y' সেখানে স্বরধ্বনির কাজ করে।",
      },
    },
    {
      id: "letters-vs-sounds",
      heading: {
        en: "3. 26 Letters vs. 44 Sounds: Short, Long & Magic 'E'",
        bn: "৩. ২৬টি বর্ণ বনাম ৪৪টি ধ্বনি: হ্রস্ব, দীর্ঘ স্বর ও Magic 'E'",
      },
      body: {
        en: "English is NOT purely phonetic: 26 letters represent roughly 44 distinct sounds (20 vowel sounds + 24 consonant sounds). Every vowel letter has at least a Short sound and a Long sound (where the vowel 'says its own alphabet name'). Adding a silent 'e' at the end of a short word (Magic 'E') usually turns a short vowel into a long vowel.",
        bn: "ইংরেজিতে বর্ণ ২৬টি হলেও উচ্চারণের ধ্বনি প্রায় ৪৪টি (২০টি স্বরধ্বনি ও ২৪টি ব্যঞ্জনধ্বনি)। প্রতিটি Vowel-এর কমপক্ষে একটি Short (হ্রস্ব) এবং একটি Long (দীর্ঘ) উচ্চারণ আছে। ছোট শব্দের শেষে অনুচ্চারিত 'e' (Magic 'E') যোগ হলে আগের Vowel-টি সাধারণত দীর্ঘ হয়ে যায়।",
      },
      table: {
        caption: { en: "Short Vowel vs. Long Vowel (Magic 'E' Pattern)", bn: "Short বনাম Long Vowel (Magic 'E'-এর প্রভাব)" },
        headers: [
          { en: "Vowel", bn: "স্বরবর্ণ" },
          { en: "Short Sound", bn: "হ্রস্ব উচ্চারণ (Short)" },
          { en: "Long Sound (+ Magic 'e')", bn: "দীর্ঘ উচ্চারণ (Long)" },
        ],
        rows: [
          ["A", "hat (/æ/), cap, mad, tap", "hate (/eɪ/), cape, made, tape"],
          ["E", "pet (/e/), met, them", "Pete (/iː/), mete, theme"],
          ["I", "bit (/ɪ/), pin, kit, fin", "bite (/aɪ/), pine, kite, fine"],
          ["O", "hop (/ɒ/), not, rob, cod", "hope (/oʊ/), note, robe, code"],
          ["U", "cut (/ʌ/), tub, cub, us", "cute (/juː/), tube, cube, use"],
        ],
      },
      comparisons: [
        {
          incorrect: "Wait for a hour near an university and an one-way street.",
          correct: "Wait for an hour near a university and a one-way street.",
          explanation: {
            en: "Grammar follows SOUND, not spelling: 'hour' starts with vowel sound /aʊ/; 'university' starts with /j/ ('yoo'); 'one' starts with /w/.",
            bn: "গ্রামারে বানান নয়, প্রথম উচ্চারণ দেখা হয়: 'hour' ('আওয়ার') স্বরধ্বনি, কিন্তু 'university' ('ইউ') এবং 'one' ('ওয়া') ব্যঞ্জনধ্বনি দিয়ে শুরু।",
          },
        },
      ],
    },
    {
      id: "digraphs-blends-diphthongs",
      heading: {
        en: "4. Digraphs, Consonant Blends & Diphthongs",
        bn: "৪. যুক্তধ্বনি: Digraph, Blend ও Diphthong",
      },
      body: {
        en: "When letters stand side by side, they behave in three predictable ways: (1) A Digraph is two letters making ONE brand-new sound (sh, ch, th, ph). (2) A Consonant Blend keeps EACH consonant sound audible (bl, st, tr, str). (3) A Diphthong is a gliding vowel sound where the mouth moves smoothly from one vowel position to another inside one syllable.",
        bn: "পাশাপাশি দুটি বা তিনটি বর্ণ বসলে তিন ধরনের ধ্বনি তৈরি হয়: (১) Digraph — দুটি বর্ণ মিলে সম্পূর্ণ একটি নতুন ধ্বনি দেয় (যেমন: sh = শ, ph = ফ)। (২) Consonant Blend — পাশাপাশি থাকা প্রতিটি বর্ণের আলাদা উচ্চারণ শোনা যায় (যেমন: bl, st, tr)। (৩) Diphthong — এক সিলেবলের মধ্যে দুটি স্বরধ্বনি একসাথে গড়িয়ে উচ্চারিত হয় (যেমন: oi, ou)।",
      },
      table: {
        caption: { en: "Key Letter Combinations in English", bn: "ইংরেজির প্রধান যুক্তবর্ণ ও যুক্তস্বর" },
        headers: [
          { en: "Category", bn: "ধরন" },
          { en: "Patterns", bn: "গঠন" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "Consonant Digraph (2 letters → 1 sound)", bn: "ব্যঞ্জন Digraph" },
            "ch, sh, th, ph, wh, ng, ck",
            "chair, ship, think/this, phone, wheel, ring, clock",
          ],
          [
            { en: "Consonant Blend (all sounds heard)", bn: "Consonant Blend" },
            "bl, br, cl, dr, fl, gr, pl, st, str, spr",
            "blue, brick, clock, tree, star, street, spring",
          ],
          [
            { en: "Vowel Digraph (1 vowel sound)", bn: "স্বর Digraph" },
            "ai, ay, ea, ee, oa, oo",
            "rain, day, read, tree, boat, moon / book",
          ],
          [
            { en: "Diphthong (gliding vowel)", bn: "Diphthong (যৌগিক স্বর)" },
            "oi, oy, ou, ow",
            "coin, boy, house, cloud, cow",
          ],
        ],
      },
      note: {
        en: "Notice that 'th' has two distinct sounds: voiceless /θ/ (think, thank, path — like soft থ) and voiced /ð/ (this, that, mother — vibrating like দ).",
        bn: "লক্ষ্য করুন, 'th'-এর দুটি উচ্চারণ আছে: অঘোষ (think, thin — 'থ'-এর মতো) এবং ঘোষ (this, that, father — 'দ'-এর মতো)।",
      },
    },
    {
      id: "silent-letters",
      heading: {
        en: "5. Silent Letters (Letters Written but Not Spoken)",
        bn: "৫. অনুচ্চারিত বর্ণ (Silent Letters)",
      },
      body: {
        en: "English kept historical spellings even after pronunciation evolved, leaving silent letters in hundreds of common words. Learning the core patterns prevents both spelling and pronunciation mistakes.",
        bn: "ইংরেজি ভাষার ঐতিহাসিক বানান বজায় থাকায় বহু পরিচিত শব্দে এমন কিছু বর্ণ লেখা হয় যা উচ্চারণ করা হয় না। এদের Silent Letter বলে। নিচের প্রধান নিয়মগুলো মনে রাখলে বানান ও উচ্চারণ দুটোই নিখুঁত হবে।",
      },
      table: {
        caption: { en: "Most Common Silent Letter Patterns", bn: "সর্বাধিক ব্যবহৃত অনুচ্চারিত বর্ণের তালিকা" },
        headers: [
          { en: "Silent Letter", bn: "অনুচ্চারিত বর্ণ" },
          { en: "Common Position", bn: "সাধারণ নিয়ম" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          ["K", { en: "Before 'n' at start", bn: "শুরুতে 'n'-এর আগে" }, "know, knife, knee, knock, knit"],
          ["W", { en: "Before 'r' (and in who/two)", bn: "'r'-এর আগে" }, "write, wrong, wrist, wrap, answer, sword"],
          ["B", { en: "After 'm' or before 't'", bn: "'m'-এর পরে বা 't'-এর আগে" }, "lamb, comb, thumb, climb, debt, doubt, subtle"],
          ["H", { en: "Start of French-origin words / after w, g, r", bn: "কিছু শব্দের শুরুতে বা w/g/r-এর পরে" }, "hour, honest, honour, heir, ghost, rhythm, echo"],
          ["L", { en: "Before k, f, m, d", bn: "k, f, m, d-এর আগে" }, "walk, talk, half, calm, palm, could, should"],
          ["T", { en: "In -sten / -stle / French endings", bn: "-sten, -stle ইত্যাদি অংশে" }, "listen, fasten, castle, whistle, often, ballet"],
          ["G", { en: "Before 'n'", bn: "'n'-এর আগে" }, "sign, design, foreign, campaign, gnome"],
          ["P", { en: "Before s, n, t", bn: "s, n, t-এর আগে" }, "psychology, pneumonia, receipt, cupboard"],
          ["GH", { en: "After i or ou", bn: "i বা ou-এর পরে" }, "night, light, high, though, through, weight"],
        ],
      },
    },
    {
      id: "hard-soft-c-g",
      heading: {
        en: "6. Hard vs. Soft 'C' and 'G'",
        bn: "৬. 'C' এবং 'G'-এর শক্ত (Hard) ও নরম (Soft) উচ্চারণ",
      },
      body: {
        en: "Both C and G change sound depending on the letter right after them. Before E, I, or Y, they usually turn 'soft' (C = /s/, G = /dʒ/). Before A, O, U, or a consonant, they stay 'hard' (C = /k/, G = /g/).",
        bn: "C এবং G-এর ঠিক পরে কোন বর্ণ আছে তার ওপর এদের উচ্চারণ নির্ভর করে। পরে E, I বা Y থাকলে এরা নরম (Soft) হয়: C উচ্চারিত হয় 'স' এবং G উচ্চারিত হয় 'জ'। আর A, O, U বা ব্যঞ্জনবর্ণ থাকলে এরা শক্ত (Hard) হয়: C = 'ক', G = 'গ'।",
      },
      formula: "C + (e, i, y) → /s/ (city) | C + other → /k/ (cat)  ||  G + (e, i, y) → /dʒ/ (gem) | G + other → /g/ (go)",
      examples: [
        { en: "Soft C (/s/): cent, city, cycle, face, cinema  |  Hard C (/k/): cat, cold, cup, clock", bn: "Soft C ('স'): city, cycle, cent  |  Hard C ('ক'): cat, cold, cup" },
        { en: "Soft G (/dʒ/): gem, giant, gym, page, gentle  |  Hard G (/g/): gate, gold, gun, glass", bn: "Soft G ('জ'): gem, giant, gym  |  Hard G ('গ'): gate, gold, gun" },
        { en: "Common Hard-G exceptions before e/i: get, give, girl, gift, begin, tiger", bn: "গুরুত্বপূর্ণ ব্যতিক্রম (e/i থাকা সত্ত্বেও 'গ' হয়): get, give, girl, gift, begin, tiger।" },
      ],
    },
    {
      id: "syllables-and-stress",
      heading: {
        en: "7. Syllables, Open/Closed Rules & Word Stress",
        bn: "৭. সিলেবল (Syllable), ধরন ও শব্দের ঝোঁক (Word Stress)",
      },
      body: {
        en: "A Syllable is a single beat of pronunciation containing exactly one vowel sound. Syllables are Open (ending in a vowel, usually making it long: 'me', 'go', 'ti-ger') or Closed (ending in a consonant, making the vowel short: 'met', 'got', 'nap-kin'). In multi-syllable words, one syllable receives stronger Word Stress—and shifting stress can even change a word from a Noun to a Verb!",
        bn: "একটি শব্দের যতটুকু অংশ এক শ্বাসে উচ্চারিত হয়, তাকে Syllable বলে—প্রতিটি সিলেবলে একটি স্বরধ্বনি থাকে। Open Syllable স্বরবর্ণে শেষ হয় (উচ্চারণ দীর্ঘ: go, me) এবং Closed Syllable ব্যঞ্জনবর্ণে শেষ হয় (উচ্চারণ হ্রস্ব: got, met)। একাধিক সিলেবলযুক্ত শব্দে একটি অংশে বেশি জোর (Stress) পড়ে—এই জোর বদলালে অনেক সময় Noun থেকে Verb হয়ে যায়!",
      },
      table: {
        caption: { en: "Syllable Count & Why It Matters in Grammar", bn: "সিলেবল সংখ্যা ও গ্রামারে এর ব্যবহার" },
        headers: [
          { en: "Type", bn: "ধরন" },
          { en: "Examples", bn: "উদাহরণ" },
          { en: "Grammar Impact Later", bn: "পরবর্তী গ্রামারে ভূমিকা" },
        ],
        rows: [
          [{ en: "1 Syllable (Monosyllabic)", bn: "এক-সিলেবল" }, "big, tall, run, stop, fast", { en: "Takes -er/-est (taller) & CVC doubling (run → running)", bn: "-er/-est বসে (taller) এবং শেষ বর্ণ দ্বিত্ব হয় (running)" }],
          [{ en: "2 Syllables (Disyllabic)", bn: "দুই-সিলেবল" }, "hap-py, ta-ble, be-gin, doc-tor", { en: "-y turns to -ier (happier); stressed end doubles (beginning)", bn: "-y বদলে -ier হয়; শেষে stress থাকলে দ্বিত্ব হয় (beginning)" }],
          [{ en: "3 Syllables (Trisyllabic)", bn: "তিন-সিলেবল" }, "beau-ti-ful, im-por-tant, yes-ter-day", { en: "Takes more/most (more beautiful, most important)", bn: "তুলনায় more/most বসে (more beautiful)" }],
          [{ en: "4+ Syllables (Polysyllabic)", bn: "বহু-সিলেবল" }, "u-ni-ver-si-ty, in-for-ma-tion", { en: "Always takes more/most; clear primary stress needed", bn: "সর্বদা more/most এবং সঠিক stress অনুসরণ করে" }],
        ],
      },
      examples: [
        { en: "Word Stress changes meaning — PRE-sent (noun: a gift) vs. pre-SENT (verb: to give/show)", bn: "জোরের পার্থক্যে অর্থবদল — PRE-sent (উপহার — Noun) বনাম pre-SENT (উপস্থাপন করা — Verb)" },
        { en: "RE-cord (noun: an achievement/disc) vs. re-CORD (verb: to capture audio/video)", bn: "RE-cord (নথি/রেকর্ড — Noun) বনাম re-CORD (ধারণ করা — Verb)" },
        { en: "OB-ject (noun: a thing) vs. ob-JECT (verb: to oppose)", bn: "OB-ject (বস্তু — Noun) বনাম ob-JECT (আপত্তি করা — Verb)" },
      ],
      note: {
        en: "Chin Test for Syllables: Place your fingers lightly under your chin and say the word aloud. Count how many times your chin drops—that equals the syllable count.",
        bn: "সিলেবল গোনার সহজ উপায়: থুতনির নিচে হাত রেখে শব্দটি জোরে বলুন। যতবার থুতনি নিচে নামবে, শব্দটিতে ঠিক ততগুলো সিলেবল আছে।",
      },
    },
  ],
  drill: [
    {
      id: "l01-q1",
      prompt: {
        en: "In which word does 'Y' function as a VOWEL rather than a consonant?",
        bn: "নিচের কোন শব্দে 'Y' ব্যঞ্জনবর্ণ নয়, বরং স্বরবর্ণ (Vowel) হিসেবে কাজ করছে?",
      },
      options: ["yellow", "young", "rhythm", "yesterday"],
      correctIndex: 2,
      explanation: {
        en: "In 'rhythm', 'y' sits in the middle and supplies the /ɪ/ vowel sound. At the start of 'yellow', 'young', and 'yesterday', it is a consonant.",
        bn: "'Rhythm' শব্দের মাঝে 'y' স্বরধ্বনির কাজ করছে; বাকি শব্দগুলোর শুরুতে এটি Consonant।",
      },
    },
    {
      id: "l01-q2",
      prompt: {
        en: "Which word begins with a VOWEL SOUND despite starting with a consonant letter?",
        bn: "কোন শব্দটি ব্যঞ্জনবর্ণ দিয়ে শুরু হলেও তার উচ্চারণ স্বরধ্বনি (Vowel Sound) দিয়ে শুরু হয়?",
      },
      options: ["hotel", "heir", "house", "habit"],
      correctIndex: 1,
      explanation: {
        en: "The 'h' in 'heir' (/eər/) is silent, so it starts with a vowel sound ('an heir').",
        bn: "'Heir' ('এয়ার' — উত্তরাধিকারী) শব্দে 'h' অনুচ্চারিত, তাই এটি স্বরধ্বনি দিয়ে শুরু হয়।",
      },
    },
    {
      id: "l01-q3",
      prompt: {
        en: "Which pair contains a Consonant Digraph (two letters making ONE single sound)?",
        bn: "কোন শব্দটির শুরুতে একটি Consonant Digraph (দুটি বর্ণ মিলে একটি মাত্র নতুন ধ্বনি) আছে?",
      },
      options: ["stop", "blue", "phone", "tree"],
      correctIndex: 2,
      explanation: {
        en: "In 'phone', 'ph' combines to make one single /f/ sound. 'st', 'bl', and 'tr' are blends where both sounds are heard.",
        bn: "'Phone' শব্দে 'ph' মিলে একটিই 'ফ' ধ্বনি তৈরি করে; বাকিগুলো Consonant Blend।",
      },
    },
    {
      id: "l01-q4",
      prompt: {
        en: "Identify the silent letter in the word 'receipt':",
        bn: "'Receipt' শব্দটিতে কোন বর্ণটি অনুচ্চারিত (Silent)?",
      },
      options: ["c", "i", "p", "t"],
      correctIndex: 2,
      explanation: {
        en: "'Receipt' is pronounced /rɪˈsiːt/—the 'p' is completely silent.",
        bn: "'Receipt' ('রিসিট') শব্দে 'p' বর্ণটি অনুচ্চারিত থাকে।",
      },
    },
    {
      id: "l01-q5",
      prompt: {
        en: "Why is 'c' pronounced /s/ (soft) in 'cycle' and 'cinema'?",
        bn: "'Cycle' এবং 'cinema' শব্দে 'c'-এর উচ্চারণ 'স' (Soft) হয় কেন?",
      },
      options: [
        "Because 'c' is always pronounced /s/",
        "Because it is followed by 'y' or 'i'",
        "Because the words have two syllables",
        "Because the ending is silent",
      ],
      correctIndex: 1,
      explanation: {
        en: "When 'c' comes directly before e, i, or y, it softens to /s/.",
        bn: "'C'-এর ঠিক পরে e, i বা y থাকলে তার উচ্চারণ নরম হয়ে 'স' হয়।",
      },
    },
    {
      id: "l01-q6",
      prompt: {
        en: "How many syllables are in the word 'university'?",
        bn: "'University' শব্দটিতে মোট কয়টি সিলেবল আছে?",
      },
      options: ["3", "4", "5", "6"],
      correctIndex: 2,
      explanation: {
        en: "U-ni-ver-si-ty contains 5 distinct vowel beats (5 syllables).",
        bn: "U-ni-ver-si-ty — এখানে মোট ৫টি সিলেবল রয়েছে।",
      },
    },
    {
      id: "l01-q7",
      prompt: {
        en: "What happens when a silent Magic 'e' is added to 'hop' to form 'hope'?",
        bn: "'Hop'-এর শেষে অনুচ্চারিত 'e' যোগ হয়ে 'hope' হলে কী পরিবর্তন ঘটে?",
      },
      options: [
        "It adds a second syllable",
        "The short 'o' changes into a long 'o' sound",
        "The 'p' becomes silent",
        "The 'h' becomes silent",
      ],
      correctIndex: 1,
      explanation: {
        en: "Magic 'e' remains silent while stretching the preceding vowel from short /ɒ/ to long /oʊ/.",
        bn: "শেষের 'e' অনুচ্চারিত থেকে আগের স্বরবর্ণ 'o'-কে হ্রস্ব থেকে দীর্ঘ উচ্চারণে পরিণত করে।",
      },
    },
    {
      id: "l01-q8",
      prompt: {
        en: "In 'We need to re-CORD this lecture', the stress on the second syllable marks 'record' as a:",
        bn: "'We need to re-CORD this lecture' — দ্বিতীয় সিলেবলে জোর (Stress) পড়ায় 'record' এখানে কোন পদ?",
      },
      options: ["Noun", "Verb", "Adjective", "Preposition"],
      correctIndex: 1,
      explanation: {
        en: "For many 2-syllable noun/verb pairs, first-syllable stress marks the Noun (RE-cord) and second-syllable stress marks the Verb (re-CORD).",
        bn: "এই ধরনের দুই-সিলেবল শব্দের প্রথম অংশে জোর দিলে Noun (RE-cord) এবং দ্বিতীয় অংশে জোর দিলে Verb (re-CORD) হয়।",
      },
    },
  ],
};
