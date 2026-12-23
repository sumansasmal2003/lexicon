import { LessonContent } from "../types";

export const lesson11: LessonContent = {
  number: "11",
  slug: "degrees-of-comparison",
  stage: "stage-2",
  cefr: "A2–B2",
  readTime: "25 min read",
  title: {
    en: "Degrees of Comparison & Degree Change",
    bn: "তুলনার মাত্রা ও Degree পরিবর্তন (সম্পূর্ণ নিয়ম)",
  },
  subtitle: {
    en: "Master the entire system of Degrees of Comparison—for both Adjectives and Adverbs—including all formation rules, irregular pairs, Latin 'to'-comparatives, every bidirectional Degree Change type (Types 1–4 + action verbs & negatives), special structures, and exam traps.",
    bn: "Adjective ও Adverb উভয়ের Degree এবং Degree পরিবর্তনের প্রতিটি নিয়ম সম্পূর্ণ শিখুন—গঠন ও বানান, অনিয়মিত জোড়া, ল্যাটিন 'to'-তুলনা, Type 1 থেকে Type 4 পর্যন্ত সব রূপান্তর সূত্র, নেতিবাচক Superlative, বিশেষ গঠন এবং পরীক্ষার সকল ফাঁদসহ।",
  },
  sections: [
    {
      id: "three-degrees-overview",
      heading: {
        en: "1. The 3 Degrees of Comparison (Both Adjectives & Adverbs)",
        bn: "১. তুলনার ৩টি মাত্রা (Adjective এবং Adverb উভয়ের ক্ষেত্রে)",
      },
      body: {
        en: "Degree of Comparison shows the intensity of a quality or manner. BOTH gradable Adjectives (describing nouns) and gradable Adverbs (describing actions) have three degrees: Positive (base level or equality), Comparative (comparing TWO items/actions/groups), and Superlative (highest or lowest among THREE OR MORE).",
        bn: "কোনো গুণ বা কাজের মাত্রা তুলনা করতে Adjective এবং Adverb—উভয়েরই তিনটি Degree হয়: Positive (সাধারণ গুণ বা সমতা), Comparative (দুটির মধ্যে তুলনা) এবং Superlative (তিন বা ততোধিকের মধ্যে সর্বশ্রেষ্ঠ বা সর্বনিম্ন)।",
      },
      table: {
        caption: {
          en: "Positive, Comparative & Superlative — Adjectives vs. Adverbs",
          bn: "Adjective ও Adverb-এ ৩টি Degree-এর তুলনা",
        },
        headers: [
          { en: "Degree", bn: "মাত্রা" },
          { en: "Scope", bn: "পরিসর" },
          { en: "Adjective Example", bn: "Adjective উদাহরণ" },
          { en: "Adverb Example", bn: "Adverb উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Positive", bn: "১. Positive" },
            { en: "1 item, or equal comparison", bn: "একক বা সমতার তুলনা" },
            "Riya is fast. · Riya is as fast as Meera.",
            "Riya runs fast. · Riya runs as quickly as Meera.",
          ],
          [
            { en: "2. Comparative", bn: "২. Comparative" },
            { en: "Strictly 2 items or 2 groups", bn: "দুটি ব্যক্তি, বস্তু বা দল" },
            "Riya is faster than Meera.",
            "Riya runs more quickly than Meera (does).",
          ],
          [
            { en: "3. Superlative", bn: "৩. Superlative" },
            { en: "3 or more items", bn: "তিন বা ততোধিক" },
            "Riya is the fastest runner in the team.",
            "Of all the runners, Riya runs (the) fastest / (the) most quickly.",
          ],
        ],
      },
      note: {
        en: "Two key rules for Superlatives: (1) With Adjectives, 'the' is mandatory ('the tallest') unless replaced by a possessive ('my best friend'). With Adverbs, 'the' is optional ('She sang fastest / the fastest'). (2) Use 'in' before singular places/groups ('in India', 'in the class') and 'of' before plurals or time spans ('of all the boys', 'of the year').",
        bn: "দুটি গুরুত্বপূর্ণ নিয়ম: (১) Adjective-এর Superlative-এ 'the' বাধ্যতামূলক (তবে my/his থাকলে 'the' বসে না: 'my best friend'), আর Adverb-এর Superlative-এ 'the' ঐচ্ছিক। (২) স্থান বা একবচন দলের আগে 'in' ('in India', 'in the class') এবং বহুবচন বা সময়ের আগে 'of' ('of all players', 'of the year') বসে।",
      },
    },
    {
      id: "formation-and-spelling",
      heading: {
        en: "2. Complete Formation & Spelling Rules (Adjectives + Adverbs + Downward)",
        bn: "২. Comparative ও Superlative গঠনের সম্পূর্ণ বানান নিয়ম (Adjective ও Adverb)",
      },
      body: {
        en: "Formation depends on syllable count and spelling. Remember downward comparisons too: EVERY gradable adjective or adverb—even short 1-syllable words—uses 'less' and 'the least' to decrease intensity ('less crowded', 'the least expensive', 'less quickly').",
        bn: "সিলেবল সংখ্যা ও শেষ বর্ণের ওপর নির্ভর করে '-er/-est' নাকি 'more/most' বসবে তা ঠিক হয়। তবে কম মাত্রা বোঝাতে ছোট-বড় সব শব্দের আগেই 'less' ও 'the least' বসে।",
      },
      table: {
        caption: {
          en: "Every Regular Formation Rule (Adjectives & Adverbs)",
          bn: "নিয়মিত Degree গঠনের সম্পূর্ণ ছক",
        },
        headers: [
          { en: "Word Pattern", bn: "শব্দের ধরন" },
          { en: "Rule", bn: "নিয়ম" },
          { en: "Examples (Pos → Comp → Sup)", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1-Syllable Adj & Flat Adverbs", bn: "১ সিলেবল Adjective ও Adverb" },
            { en: "Add -er / -est", bn: "শেষে -er / -est বসে" },
            "tall → taller → tallest · fast → faster → fastest · hard → harder → hardest · soon → sooner → soonest",
          ],
          [
            { en: "1-Syllable ending in -e", bn: "শেষে -e থাকলে" },
            { en: "Add only -r / -st", bn: "শুধু -r / -st বসে" },
            "brave → braver → bravest · wise → wiser → wisest · fine → finer → finest · late → later → latest",
          ],
          [
            { en: "1-Syllable CVC (1 short vowel + 1 consonant)", bn: "১টি হ্রস্ব স্বর + ১টি ব্যঞ্জন (CVC)" },
            { en: "DOUBLE final consonant + -er/-est (Never double w, x, y)", bn: "শেষ ব্যঞ্জন দ্বিত্ব + -er/-est (w, x, y দ্বিত্ব হয় না)" },
            "big → bigger → biggest · hot → hotter → hottest · thin → thinner → thinnest · sad → sadder → saddest · red → redder → reddest (slow → slower, new → newer)",
          ],
          [
            { en: "2-Syllable ending in Consonant + -y", bn: "২ সিলেবল, শেষে ব্যঞ্জন + -y" },
            { en: "Change y → ier / iest", bn: "y বদলে -ier / -iest হয়" },
            "happy → happier → happiest · easy → easier → easiest · heavy → heavier → heaviest · early (adj/adv) → earlier → earliest",
          ],
          [
            { en: "2-Syllable ending in Vowel + -y", bn: "শেষে স্বরবর্ণ + -y থাকলে" },
            { en: "Keep y, add -er / -est", bn: "y অপরিবর্তিত থাকে" },
            "grey → greyer → greyest · gay → gayer → gayest",
          ],
          [
            { en: "2-Syllable Flexible (-er, -le, -ow, -some)", bn: "২ সিলেবল (উভয় রূপ প্রযোজ্য)" },
            { en: "Takes -er/-est OR more/most", bn: "-er/-est বা more/most দুটোই সঠিক" },
            "clever → cleverer / more clever · simple → simpler / more simple · narrow → narrower / more narrow · quiet → quieter / more quiet · polite → politer / more polite · gentle → gentler",
          ],
          [
            { en: "2-Syllable (-ful, -less, -ing, -ed, -ous, -ive, -al)", bn: "২ সিলেবল (-ful, -ing, -ed, -ous ইত্যাদি)" },
            { en: "ALWAYS use more / most", bn: "সর্বদা more / most বসে" },
            "careful → more careful → most careful · tired → more tired · boring → more boring · famous → more famous · active → more active · useful → more useful",
          ],
          [
            { en: "3+ Syllables (Polysyllabic)", bn: "৩ বা ততোধিক সিলেবল" },
            { en: "ALWAYS use more / most", bn: "সর্বদা more / most বসে" },
            "beautiful → more beautiful → most beautiful · intelligent → more intelligent · comfortable → more comfortable · important → more important",
          ],
          [
            { en: "'-ly' Adverbs (Manner)", bn: "'-ly' যুক্ত Adverb" },
            { en: "ALWAYS use more / most (Exception: early → earlier)", bn: "সবসময় more / most বসে (ব্যতিক্রম: early)" },
            "quickly → more quickly → most quickly · carefully → more carefully · clearly → more clearly · fluently → more fluently",
          ],
          [
            { en: "Compound Adjectives", bn: "যৌগিক বিশেষণ" },
            { en: "Inflect 1st word (short) OR use more/most", bn: "প্রথম শব্দ বদলায় অথবা more/most বসে" },
            "well-known → better-known → best-known · good-looking → better-looking · hard-working → more hard-working → most hard-working",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "She solved the problem more quicker, and this is the most easiest chapter.",
          correct: "She solved the problem more quickly (or: quicker), and this is the easiest chapter.",
          explanation: {
            en: "NEVER form Double Comparatives (*more quicker, *more better) or Double Superlatives (*most easiest, *most tallest).",
            bn: "একই শব্দে কখনো দুটি Comparative ('more quicker') বা দুটি Superlative ('most easiest') একসাথে বসে না।",
          },
        },
      ],
    },
    {
      id: "irregular-and-double-forms",
      heading: {
        en: "3. Irregular Comparisons & Tricky Split-Meaning Pairs",
        bn: "৩. অনিয়মিত তুলনা ও দ্বৈত-অর্থের সূক্ষ্ম পার্থক্য",
      },
      body: {
        en: "These high-frequency adjectives and adverbs do not follow '-er/-est' or 'more/most'—and several split into TWO comparative/superlative forms with completely distinct meanings.",
        bn: "নিচের অতি পরিচিত Adjective ও Adverb-গুলো কোনো সাধারণ নিয়ম মানে না—এবং এদের অনেকের দুটি করে আলাদা রূপ ও ভিন্ন অর্থ রয়েছে।",
      },
      table: {
        caption: {
          en: "Master Irregular & Double-Form Reference Chart",
          bn: "অনিয়মিত ও দ্বৈত রূপের সম্পূর্ণ ছক",
        },
        headers: [
          { en: "Positive", bn: "Positive" },
          { en: "Comparative", bn: "Comparative" },
          { en: "Superlative", bn: "Superlative" },
          { en: "Exact Distinction & Usage", bn: "সঠিক পার্থক্য ও ব্যবহার" },
        ],
        rows: [
          ["good (adj) / well (adj & adv)", "better", "best", { en: "She is a better singer; she sings better than anyone else.", bn: "Adjective ও Adverb উভয়ের রূপ better / best" }],
          ["bad / ill / evil / badly (adv)", "worse", "worst", { en: "Never write '*badder', '*worser', or '*baddest'.", bn: "কখনো '*badder' বা '*worser' হয় না" }],
          ["much (uncount/adv) / many (count)", "more", "most", { en: "He reads more than before. · More students joined.", bn: "পরিমাণ, সংখ্যা ও মাত্রা—তিনটিতেই more / most" }],
          [
            "little (uncount/adv)",
            "less / lesser",
            "least",
            {
              en: "'less' = smaller quantity + 'than'; 'lesser' = lower importance/rank (before a noun, NO 'than': 'the lesser evil'). Countable plural uses 'fewer' ('fewer errors').",
              bn: "'less' পরিমাণে কম ও 'than' নেয়; 'lesser' কম গুরুত্বপূর্ণ বোঝায় ('than' নেয় না)। গণনযোগ্য বহুবচনে 'fewer' বসে।",
            },
          ],
          [
            "old",
            "older / elder",
            "oldest / eldest",
            {
              en: "'elder/eldest' = ONLY blood family, ONLY before a noun, NEVER followed by 'than' ('my elder sister'). 'older/oldest' = people & things, works with 'than' ('She is older than I am'; 'the oldest mosque').",
              bn: "'elder/eldest' কেবল পরিবারের সদস্যদের জন্য ও Noun-এর আগে বসে ('elder'-এর পরে 'than' নিষিদ্ধ)। 'older/oldest' মানুষ ও বস্তু সবার ক্ষেত্রে এবং 'than'-এর সাথে বসে।",
            },
          ],
          [
            "far",
            "farther / further",
            "farthest / furthest",
            {
              en: "'farther' = measurable physical distance ('Kharagpur is farther than Debra'). 'further' = additional/figurative ('further information', 'without further delay', also distance in UK).",
              bn: "'farther' = ভৌগোলিক দূরত্ব; 'further' = অতিরিক্ত বা পরবর্তী ('further notice', 'further questions')।",
            },
          ],
          [
            "late",
            "later / latter",
            "latest / last",
            {
              en: "TIME: 'later' (afterward) / 'latest' (most recent: 'the latest update'). ORDER: 'latter' (2nd of two named, opposite 'former') / 'last' (final: 'the last page').",
              bn: "সময়: later (পরে), latest (সর্বশেষ/সাম্প্রতিক)। ক্রম/অবস্থান: latter (দুটির দ্বিতীয়টি), last (সবার শেষেরটি)।",
            },
          ],
          [
            "near",
            "nearer",
            "nearest / next",
            {
              en: "'nearest' = closest distance ('the nearest pharmacy'). 'next' = immediately following in sequence ('the next train', 'the next seat').",
              bn: "'nearest' = সবচেয়ে কাছের দূরত্ব; 'next' = ক্রমানুসারে ঠিক পরেরটি।",
            },
          ],
          ["fore", "former", "foremost / first", { en: "'former' = 1st of two; 'foremost' = most eminent; 'first' = #1 in order", bn: "'former' (দুটির প্রথমটি), 'foremost' (সর্বপ্রধান), 'first' (প্রথম)" }],
          ["in / out / up", "inner / outer / upper", "innermost / outermost / uppermost (utmost)", { en: "'the innermost room', 'utmost sincerity'", bn: "অবস্থানগত ও চরম মাত্রা ('utmost care')" }],
        ],
      },
      comparisons: [
        {
          incorrect: "Rohan is elder than Kabir, and we received the last news without farther delay.",
          correct: "Rohan is older than Kabir, and we received the latest news without further delay.",
          explanation: {
            en: "Use 'older than' (never '*elder than'), 'latest' for most recent news, and 'further' for 'additional'.",
            bn: "'Than'-এর আগে 'older', সাম্প্রতিক খবরে 'latest' এবং 'অতিরিক্ত' অর্থে 'further' বসবে।",
          },
        },
      ],
    },
    {
      id: "latin-and-absolute-adjectives",
      heading: {
        en: "4. Latin Comparatives ('to' Instead of 'than') & Absolute Adjectives",
        bn: "৪. ল্যাটিন Comparative ('than'-এর বদলে 'to') এবং Absolute Adjective",
      },
      body: {
        en: "Latin '-ior' comparatives (plus 'prefer' / 'preferable') already carry comparative meaning inside them—so they NEVER take 'more/most' and ALWAYS take 'TO' instead of 'than'. Meanwhile, Absolute Adjectives denote complete, all-or-nothing states that do not formally take comparative or superlative forms.",
        bn: "ল্যাটিন '-ior' যুক্ত শব্দ এবং 'prefer / preferable' নিজেই তুলনামূলক, তাই এদের আগে 'more/most' বসে না এবং পরে 'than'-এর বদলে 'to' বসে। অন্যদিকে Absolute Adjective চরম বা পূর্ণ অবস্থা বোঝায় বলে এদের সাধারণত Comparative/Superlative হয় না।",
      },
      formula: "senior / junior / superior / inferior / prior / anterior / posterior / preferable  +  TO",
      table: {
        caption: {
          en: "Latin Comparatives, Plain Latin Positives & Absolute Adjectives",
          bn: "ল্যাটিন শব্দ ও Absolute Adjective-এর শ্রেণিবিভাগ",
        },
        headers: [
          { en: "Group", bn: "শ্রেণি" },
          { en: "Words", bn: "শব্দসমূহ" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Latin Comparatives + TO", bn: "১. 'TO' গ্রহণকারী ল্যাটিন শব্দ" },
            "senior, junior, superior, inferior, prior, anterior, posterior (+ preferable / prefer)",
            "She is senior to me by three years. · This tea is superior to that brand. · Health is preferable to wealth. · Prior to 2020, this bridge did not exist.",
          ],
          [
            { en: "2. Latin Words Used as Positives (NO 'to' / NO 'than')", bn: "২. সাধারণ Positive রূপে ব্যবহৃত" },
            "major, minor, interior, exterior, ulterior",
            "a major milestone · a minor scratch · the exterior wall · an ulterior motive (Never '*more major' or '*minor to')",
          ],
          [
            { en: "3. Absolute / Uncomparable Adjectives", bn: "৩. অতুলনীয় (Absolute) Adjective" },
            "unique, perfect, ideal, complete, universal, eternal, infinite, supreme, chief, extreme, dead, empty, full, round, square, unanimous, impossible",
            "His sculpture is unique. · The vote was unanimous. · The glass is full. (Never '*most unique' or '*more perfect' in strict formal exams.)",
          ],
        ],
      },
      note: {
        en: "Special 'Prefer' Rule: (1) With Nouns or Gerunds (-ing): 'prefer A TO B' → 'I prefer tea to coffee.' / 'She prefers walking to driving.' (2) With Infinitives (to + V1): use 'RATHER THAN' to avoid double 'to' → 'I prefer to walk rather than (to) drive.'",
        bn: "'Prefer'-এর বিশেষ নিয়ম: (১) Noun বা Gerund (-ing)-এর সাথে 'to' বসে: 'I prefer reading to watching TV.' (২) কিন্তু Infinitive ('to + V1') থাকলে পরপর দুটি 'to' এড়াতে 'rather than' বসে: 'I prefer to stay home rather than go out.'",
      },
    },
    {
      id: "interchange-type-1",
      heading: {
        en: "5. Degree Change — Type 1: Direct Comparison Between TWO (Positive ↔ Comparative)",
        bn: "৫. Degree পরিবর্তন — Type 1: দুটির মধ্যে সরাসরি তুলনা (Positive ↔ Comparative)",
      },
      body: {
        en: "When comparing strictly TWO persons, things, or actions, a Superlative is IMPOSSIBLE—you can only interchange between Positive and Comparative. The golden law of Type 1 is simple: SWAP the two subjects/objects AND FLIP affirmative ↔ negative (so the meaning stays 100% identical).",
        bn: "কেবল দুটি ব্যক্তি, বস্তু বা কাজের মধ্যে তুলনা থাকলে Superlative হয় না—শুধু Positive ↔ Comparative পরিবর্তন হয়। মূল নিয়ম: দুটি পক্ষের স্থান অদলবদল (Swap) করুন এবং বাক্যটি হ্যাঁ-বাচক থাকলে না-বাচক (আর না-বাচক থাকলে হ্যাঁ-বাচক) করে দিন, যাতে অর্থ একচুলও না বদলায়।",
      },
      formula: "Swap A ↔ B   +   Flip Affirmative ↔ Negative   |   Positive: (not) as/so + Pos + as   ↔   Comparative: (not) Comp + than",
      table: {
        caption: {
          en: "All 6 Sub-Types of Type 1 Degree Change (Two Items / Actions)",
          bn: "Type 1 (দুটির মধ্যে তুলনা)-এর ৬টি উপ-নিয়ম ও উদাহরণ",
        },
        headers: [
          { en: "Sub-Type", bn: "উপ-ধরন" },
          { en: "Positive Degree", bn: "Positive Degree" },
          { en: "Comparative Degree", bn: "Comparative Degree" },
        ],
        rows: [
          [
            { en: "1A. Affirmative Positive ↔ Negative Comparative", bn: "১ক. হ্যাঁ-বাচক Positive ↔ না-বাচক Comparative" },
            "Riya is as tall as Meera. · A lion is as strong as a tiger.",
            "Meera is not taller than Riya. · A tiger is not stronger than a lion.",
          ],
          [
            { en: "1B. Negative Positive ↔ Affirmative Comparative", bn: "১খ. না-বাচক Positive ↔ হ্যাঁ-বাচক Comparative" },
            "Silver is not so/as precious as gold. · Delhi is not as humid as Kolkata.",
            "Gold is more precious than silver. · Kolkata is more humid than Delhi.",
          ],
          [
            { en: "1C. 'less + Pos + than' (WITHOUT swapping subjects!)", bn: "১গ. 'less...than' (Subject না বদলে)" },
            "He is not so/as industrious as his brother. · This book is not as useful as that one.",
            "He is less industrious than his brother. · This book is less useful than that one.",
          ],
          [
            { en: "1D. 'no less + Pos + than' (= equal)", bn: "১ঘ. 'no less...than' (সমতা বোঝাতে)" },
            "Suman is as sincere as Aarav. · She is as brave as her sister.",
            "Suman is no less sincere than Aarav. · She is no less brave than her sister.",
          ],
          [
            { en: "1E. Action Verbs & Adverbs (Keep exact Tense via do/does/did/can!)", bn: "১ঙ. Action Verb ও Adverb (Tense বজায় রেখে do/does/did)" },
            "A deer does not run so fast as a cheetah. · I cannot swim as well as she (can). · He did not work as hard as his father (did).",
            "A cheetah runs faster than a deer (does). · She can swim better than I (can). · His father worked harder than he (did).",
          ],
          [
            { en: "1F. Comparing Two Actions (Infinitives / 'would as soon')", bn: "১চ. দুটি কাজের তুলনা (Infinitive ও 'would sooner')" },
            "To practice is not so easy as to preach. · I would as soon die as beg.",
            "It is easier to preach than to practice. · I would sooner die than beg.",
          ],
        ],
      },
      examples: [
        {
          en: "Worked Example 1 (1A): Pos: 'Your laptop is as fast as mine.' → Comp: 'My laptop is not faster than yours.'",
          bn: "অর্থ একই: তোমার ল্যাপটপ আমারটির মতোই দ্রুত = আমার ল্যাপটপ তোমারটির চেয়ে বেশি দ্রুত নয়।",
        },
        {
          en: "Worked Example 2 (1B): Comp: 'The pen is mightier than the sword.' → Pos: 'The sword is not so mighty as the pen.'",
          bn: "কলম তরবারির চেয়ে শক্তিশালী = তরবারি কলমের মতো এত শক্তিশালী নয়।",
        },
        {
          en: "Worked Example 3 (1E — Past Tense): Comp: 'Riya solved the puzzle more quickly than Kabir did.' → Pos: 'Kabir did not solve the puzzle so quickly as Riya (did).'",
          bn: "Past Tense হওয়ায় Negative-এ 'did not + V1 (solve)' ব্যবহার করতে হয়েছে।",
        },
        {
          en: "Worked Example 4 (1C — Keeping same subject): Comp: 'He is less experienced than his mentor.' → Pos: 'He is not as experienced as his mentor.'",
          bn: "'less...than' থাকলে Subject অদলবদল না করেই সরাসরি 'not as...as' করা যায়।",
        },
      ],
      note: {
        en: "Warning on Antonym Shortcut: Never flip meaning by swapping to an opposite word carelessly ('A is taller than B' ≠ 'B is not shorter than A' — that means the reverse!). Always stick to the clean Swap + Negation rule above.",
        bn: "সতর্কতা: বিপরীত শব্দ বসিয়ে অর্থ পাল্টে ফেলবেন না। সর্বদা ওপরের Swap + হ্যাঁ/না পরিবর্তনের সূত্র মানলে অর্থ ১০০% অক্ষুণ্ণ থাকবে।",
      },
    },
    {
      id: "interchange-type-2",
      heading: {
        en: "6. Degree Change — Type 2: #1 Single Best (The + Superlative ↔ Any Other / All Other ↔ No Other)",
        bn: "৬. Degree পরিবর্তন — Type 2: সবার সেরা (The + Superlative ↔ Any Other / All Other ↔ No Other)",
      },
      body: {
        en: "When ONE single subject stands above every other member of its group, all three degrees are possible. Watch the exact singular/plural noun agreement across all four valid forms—and learn the special 'ever' (Present Perfect) pattern!",
        bn: "একটি মাত্র ব্যক্তি বা বস্তু যখন পুরো দলের মধ্যে সর্বশ্রেষ্ঠ হয়, তখন তিনটি Degree-তেই রূপান্তর করা যায়। প্রতিটি গঠনে Noun-এর একবচন ও বহুবচন সতর্কভাবে খেয়াল রাখুন।",
      },
      formula: "Sup: S + V + the + Sup + Sing.N + Ext  ↔  Comp: S + V + Comp + than any other + Sing.N + Ext  (OR: than all other + Plur.N)  ↔  Pos: No other + Sing.N + Ext + Sing.V + so/as + Pos + as + S",
      table: {
        caption: {
          en: "Type 2 Complete Transformation Matrix (Including 'of all' & 'ever')",
          bn: "Type 2-এর সম্পূর্ণ রূপান্তর ছক ('of all' ও 'ever' সহ)",
        },
        headers: [
          { en: "Sub-Case", bn: "উপ-ধরন" },
          { en: "Superlative", bn: "Superlative" },
          { en: "Comparative", bn: "Comparative" },
          { en: "Positive", bn: "Positive" },
        ],
        rows: [
          [
            { en: "2A. Standard Single Best (+ Singular Noun)", bn: "২ক. সাধারণ সর্বশ্রেষ্ঠ" },
            "Mount Everest is the highest peak in the world.",
            "Mount Everest is higher than any other peak in the world. (OR: higher than all other peaks in the world.)",
            "No other peak in the world is as/so high as Mount Everest.",
          ],
          [
            { en: "2B. With 'of all' + Plural Noun", bn: "২খ. 'of all + বহুবচন' থাকলে" },
            "Iron is the most useful of all metals.",
            "Iron is more useful than any other metal. (OR: more useful than all other metals.)",
            "No other metal is as useful as iron.",
          ],
          [
            { en: "2C. Without a Noun after Superlative", bn: "২গ. Superlative-এর পরে Noun না থাকলে" },
            "Riya is the smartest in our batch.",
            "Riya is smarter than anyone else (or: any other student) in our batch.",
            "No one else (or: Nobody else) in our batch is as smart as Riya.",
          ],
          [
            { en: "2D. With Action Verb (Adverb Superlative)", bn: "২ঘ. Action Verb-সহ" },
            "The cheetah runs (the) fastest of all land animals.",
            "The cheetah runs faster than any other land animal.",
            "No other land animal runs as fast as the cheetah.",
          ],
          [
            { en: "2E. Present Perfect + 'ever' Pattern", bn: "২ঙ. 'ever' যুক্ত অভিজ্ঞতামূলক বাক্য" },
            "This is the finest poem I have ever read.",
            "This poem is finer than any other poem I have ever read. (OR: I have never read a finer poem than this.)",
            "No other poem I have ever read is as fine as this. (OR: I have never read so fine a poem as this.)",
          ],
        ],
      },
      examples: [
        {
          en: "Worked Example 1: Sup: 'The Ganges is the longest river in India.' → Comp: 'The Ganges is longer than any other river in India.' / 'longer than all other rivers in India.' → Pos: 'No other river in India is as long as the Ganges.'",
          bn: "লক্ষ্য করুন: 'any other' ও 'No other'-এর পরে একবচন ('river'), আর 'all other'-এর পরে বহুবচন ('rivers') বসে।",
        },
        {
          en: "Worked Example 2 (Past Tense): Sup: 'Akbar was the greatest Mughal emperor.' → Comp: 'Akbar was greater than any other Mughal emperor.' → Pos: 'No other Mughal emperor was as great as Akbar.'",
          bn: "মূল বাক্যে Past Tense ('was') থাকলে সব রূপান্তরেই 'was' বজায় থাকবে।",
        },
        {
          en: "Worked Example 3 ('ever'): Sup: 'Darjeeling is the most scenic hill station we have ever visited.' → Comp: 'We have never visited a more scenic hill station than Darjeeling.' → Pos: 'We have never visited so scenic a hill station as Darjeeling.'",
          bn: "'ever' থাকলে 'never' ব্যবহার করে অত্যন্ত প্রাঞ্জল Comparative ও Positive তৈরি করা যায়।",
        },
      ],
    },
    {
      id: "interchange-type-3",
      heading: {
        en: "7. Degree Change — Type 3: One of the Top Group ('One of the' ↔ 'Most Other' ↔ 'Very Few')",
        bn: "৭. Degree পরিবর্তন — Type 3: সেরাদের অন্যতম ('One of the' ↔ 'Most Other' ↔ 'Very Few')",
      },
      body: {
        en: "When the subject is NOT the single #1, but belongs to a small elite top group ('one of the best'), ALL THREE structures take a PLURAL NOUN—and the biggest exam trap is forgetting to switch the verb to PLURAL in the Positive Degree ('Very few cities ARE...', even though 'Kolkata IS...').",
        bn: "যখন Subject এককভাবে সেরা নয়, বরং সেরাদের অন্যতম ('one of the + Superlative') হয়, তখন তিনটি Degree-তেই Noun-টি বহুবচন হয়। সবচেয়ে বড় সতর্কতা: Positive-এ 'Very few'-এর পরে Verb-টি অবশ্যই বহুবচন (are/were/have) করতে হবে!",
      },
      formula: "Sup: S + Sing.V + one of the + Sup + Plur.N + Ext  ↔  Comp: S + Sing.V + Comp + than most other (or: many other) + Plur.N + Ext  ↔  Pos: Very few + Plur.N + Ext + PLURAL V + as + Pos + as + S",
      table: {
        caption: {
          en: "Type 3 Complete Transformation Examples",
          bn: "Type 3-এর সম্পূর্ণ রূপান্তর উদাহরণসমূহ",
        },
        headers: [
          { en: "Superlative ('one of the')", bn: "Superlative ('one of the')" },
          { en: "Comparative ('most other')", bn: "Comparative ('most other')" },
          { en: "Positive ('Very few' + Plural Verb)", bn: "Positive ('Very few' + বহুবচন Verb)" },
        ],
        rows: [
          [
            "Kolkata is one of the oldest cities in India.",
            "Kolkata is older than most other cities in India.",
            "Very few cities in India are as old as Kolkata.",
          ],
          [
            "Rabindranath Tagore was one of the greatest poets in the world.",
            "Rabindranath Tagore was greater than most other poets in the world.",
            "Very few poets in the world were as great as Rabindranath Tagore.",
          ],
          [
            "Gold is one of the most precious metals.",
            "Gold is more precious than most other (or: many other) metals.",
            "Very few metals are as precious as gold.",
          ],
          [
            "She is one of the fastest swimmers in the club.",
            "She is faster than most other swimmers in the club.",
            "Very few swimmers in the club are as fast as she (is).",
          ],
          [
            "Cricket is one of the most popular games in Asia.",
            "Cricket is more popular than most other games in Asia.",
            "Very few games in Asia are as popular as cricket.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Very few poet in Bengal was as famous as Nazrul. (Also: Nazrul was one of the greatest poet.)",
          correct: "Very few poets in Bengal were as famous as Nazrul. (And: Nazrul was one of the greatest poets.)",
          explanation: {
            en: "Both 'one of the' and 'very few' MUST take a PLURAL noun ('poets'), and 'Very few poets' requires a PLURAL verb ('were').",
            bn: "'One of the' ও 'Very few' উভয়ের পরেই বহুবচন Noun ('poets') বসে এবং 'Very few poets'-এর পরে বহুবচন Verb ('were') বসে।",
          },
        },
      ],
    },
    {
      id: "interchange-type-4",
      heading: {
        en: "8. Degree Change — Type 4: Negative Superlative ('Not the Best' ↔ 'Some Other' ↔ 'At Least As...As')",
        bn: "৮. Degree পরিবর্তন — Type 4: না-বাচক Superlative ('Not the + Sup' ↔ 'Some Other' ↔ 'At Least As...As')",
      },
      body: {
        en: "This is the single trickiest Degree Change pattern in higher secondary (HS / Class 11–12) and competitive exams! When a Superlative is NEGATIVE ('He is NOT the tallest boy in the class'), it means at least a few other members are equal to or taller than him—so NEVER use 'No other' or 'any other'. Instead, use 'SOME OTHER + Plural Noun' and 'at least as ... as'!",
        bn: "উচ্চমাধ্যমিক ও প্রতিযোগিতামূলক পরীক্ষার সবচেয়ে সূক্ষ্ম নিয়ম এটি! Superlative বাক্যটি যখন না-বাচক হয় ('He is NOT the tallest boy'), তার মানে অন্য আরও কয়েকজন অন্তত তার সমান বা তার চেয়ে বড়। তাই এখানে ভুলেও 'No other' বা 'any other' বসবে না—বসবে 'some other + বহুবচন Noun' এবং 'at least as...as'!",
      },
      formula: "Sup: S + V + NOT the + Sup + Sing.N + Ext  ↔  Comp (A): S + V + NOT + Comp + than some other + Plur.N  |  Comp (B): Some other + Plur.N + Plur.V + Comp + than + S  ↔  Pos (A): Some other + Plur.N + Plur.V + at least as + Pos + as + S  |  Pos (B): S + V + NOT so/as + Pos + as some other + Plur.N",
      table: {
        caption: {
          en: "Type 4 Negative Superlative Transformations (All Equivalent Forms)",
          bn: "Type 4 না-বাচক Superlative-এর সকল সঠিক রূপান্তর",
        },
        headers: [
          { en: "Superlative (Negative)", bn: "না-বাচক Superlative" },
          { en: "Comparative ('some other')", bn: "Comparative ('some other')" },
          { en: "Positive ('at least as...as' / 'not so...as some other')", bn: "Positive ('at least as...as')" },
        ],
        rows: [
          [
            "Lead is not the heaviest of all metals.",
            "Lead is not heavier than some other metals.  (OR: Some other metals are heavier than lead.)",
            "Some other metals are at least as heavy as lead.  (OR: Lead is not so heavy as some other metals.)",
          ],
          [
            "Rohan is not the cleverest boy in the class.",
            "Rohan is not cleverer than some other boys in the class.  (OR: Some other boys in the class are cleverer than Rohan.)",
            "Some other boys in the class are at least as clever as Rohan.  (OR: Rohan is not so clever as some other boys in the class.)",
          ],
          [
            "Mumbai is not the cleanest city in India.",
            "Mumbai is not cleaner than some other cities in India.  (OR: Some other cities in India are cleaner than Mumbai.)",
            "Some other cities in India are at least as clean as Mumbai.",
          ],
          [
            "This is not the hardest puzzle in the book.",
            "This puzzle is not harder than some other puzzles in the book.",
            "Some other puzzles in the book are at least as hard as this one.",
          ],
        ],
      },
      note: {
        en: "Also check Negative 'one of the' ('He is NOT one of the richest men'): Comp → 'He is not richer than most other men' (or 'Most other men are richer than he') | Pos → 'Most other men are at least as rich as he' (or 'Not very few / Many other men are richer than he').",
        bn: "সতর্কতা: 'Some other'-এর পরে সবসময় বহুবচন Noun এবং বহুবচন Verb বসে ('Some other metals are...', 'Some other boys are...')। আর 'not the + Sup' দেখে কখনোই 'No other' লিখবেন না!",
      },
    },
    {
      id: "special-comparison-structures",
      heading: {
        en: "9. 8 Special Comparison Structures (Two Qualities, Parallel, Multipliers, Ordinals & Double-Degree)",
        bn: "৯. তুলনার ৮টি বিশেষ গঠন (দুই গুণ, সমান্তরাল তুলনা, গুণিতক, ক্রমবাচক Superlative ইত্যাদি)",
      },
      body: {
        en: "Beyond Types 1–4, fluent academic and exam English relies on eight distinctive structures—from comparing two qualities of the same person to ordinal superlatives ('the second largest') and combined positive-comparative sentences.",
        bn: "Type 1–4 ছাড়াও নিচের ৮টি বিশেষ তুলনামূলক গঠন উচ্চমানের লেখা ও পরীক্ষায় অপরিহার্য।",
      },
      table: {
        caption: {
          en: "8 High-Value Special Comparison Structures",
          bn: "তুলনার ৮টি বিশেষ কাঠামো ও উদাহরণ",
        },
        headers: [
          { en: "Structure", bn: "গঠন" },
          { en: "Formula", bn: "সূত্র" },
          { en: "Examples & Rules", bn: "উদাহরণ ও নিয়ম" },
        ],
        rows: [
          [
            { en: "1. Two Qualities of ONE Subject", bn: "১. একই ব্যক্তি/বস্তুর দুটি গুণের তুলনা" },
            "more + Positive Adj 1 + than + Positive Adj 2",
            "He is more brave than wise. (NOT '*braver than wise'!) · The hall is more long than wide. · She is more shy than proud.",
          ],
          [
            { en: "2. Selection Out of TWO", bn: "২. দুটির মধ্যে বাছাই" },
            "the + Comparative + of the two (+ plural noun)",
            "Priya is the taller of the two sisters. · Of the two plans, this one is the more practical.",
          ],
          [
            { en: "3. Gradual / Continuous Change", bn: "৩. ক্রমবর্ধমান বা ক্রমহ্রাসমান পরিবর্তন" },
            "Comp + and + Comp  |  more and more + Pos",
            "The sky grew darker and darker. · Living costs are becoming higher and higher / more and more expensive.",
          ],
          [
            { en: "4. Parallel (Proportionate) Comparative", bn: "৪. সমান্তরাল বৃদ্ধি/হ্রাস (যত... তত...)" },
            "The + Comp ..., the + Comp ...",
            "The higher you go, the cooler it feels. · The more you read, the richer your vocabulary becomes. · The sooner, the better.",
          ],
          [
            { en: "5. Multipliers & Fractions", bn: "৫. গুণিতক ও ভগ্নাংশ" },
            "half / twice / three times + as + Pos + as",
            "This studio is twice as wide as the old one. · He earned three times as much as last year. (Formal exams prefer 'twice as big as' over 'twice bigger than'.)",
          ],
          [
            { en: "6. Ordinal Superlatives (#2, #3...)", bn: "৬. ক্রমবাচক Superlative (দ্বিতীয়/তৃতীয় বৃহত্তম)" },
            "the + second/third + Superlative + Singular Noun",
            "K2 is the second highest mountain in the world. · India is the seventh largest country by area.",
          ],
          [
            { en: "7. Combined Positive + Comparative", bn: "৭. এক বাক্যে Positive ও Comparative (দুটিই পূর্ণ রাখতে হবে!)" },
            "as + Pos + as, if not + Comp + than",
            "She is as diligent as, if not more diligent than, her mentor. (NEVER drop the second 'as' or 'than'!)",
          ],
          [
            { en: "8. 'No + Comparative' Idioms", bn: "৮. 'No + Comparative' বিশেষ বাগধারা" },
            "no better / no worse / no more than / no less than",
            "He is no better than a beginner (= just as poor as). · There were no fewer than fifty guests (= at least fifty — emphasizes large number!).",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "She is as talented, if not more talented than her sister, and he is wiser than strong.",
          correct: "She is as talented as, if not more talented than, her sister, and he is more wise than strong.",
          explanation: {
            en: "Keep BOTH halves complete: 'as talented AS' + 'more talented THAN'. And for two qualities of one person, use 'more + Positive than + Positive'.",
            bn: "যৌগিক তুলনায় প্রথম 'as...as' ও পরের 'than' দুটোই পূর্ণ রাখতে হয়; আর একই ব্যক্তির দুই গুণে 'more wise than strong' বসে।",
          },
        },
      ],
    },
    {
      id: "modifiers-and-exam-traps",
      heading: {
        en: "10. Modifying Degrees ('Very' vs. 'Much') & All 6 Classic Exam Traps",
        bn: "১০. Degree-তে মাত্রা যোগ ('Very' বনাম 'Much') এবং পরীক্ষার ৬টি বড় ফাঁদ",
      },
      body: {
        en: "Even students who know every conversion formula lose marks on six subtle rules: pairing intensifiers properly, pronoun case after 'than/as', using 'other' only inside the SAME group, matching parallel objects ('that of / those of'), and possessive superlatives.",
        bn: "সব সূত্র জানা সত্ত্বেও শিক্ষার্থীরা নিচের ৬টি সূক্ষ্ম ফাঁদে প্রায়ই নম্বর হারান—প্রতিটি উদাহরণ মনোযোগ দিয়ে দেখে নিন।",
      },
      formula: "very + POSITIVE (very tall)  |  much / far / a lot / slightly / even + COMPARATIVE (much taller)  |  by far / much + the + SUP  OR  the + very + SUP",
      table: {
        caption: {
          en: "6 Classic Exam Traps in Degrees of Comparison",
          bn: "Degree-এর ৬টি সর্বাধিক পরীক্ষিত ফাঁদ",
        },
        headers: [
          { en: "Trap", bn: "ফাঁদ / নিয়ম" },
          { en: "Incorrect", bn: "ভুল" },
          { en: "Correct", bn: "সঠিক" },
        ],
        rows: [
          [
            { en: "1. 'very' vs. 'much / far' + Superlative position", bn: "১. 'very' বনাম 'much' ও 'the'-এর অবস্থান" },
            "*very better · *very the best · *the much best",
            "much better / far better · the very best · much the best / by far the best",
          ],
          [
            { en: "2. 'other' — SAME group vs. DIFFERENT group", bn: "২. একই শ্রেণিতে 'other', ভিন্ন শ্রেণিতে 'other' নেই" },
            "*Gold is heavier than any metal. · *Iron is heavier than any other wood.",
            "Gold is heavier than any other metal. (same class) · Iron is heavier than any wood. (different class — iron is not wood!)",
          ],
          [
            { en: "3. NEVER use 'other' with a Superlative!", bn: "৩. Superlative-এ কখনো 'other' বসে না" },
            "*Everest is the highest of all other peaks.",
            "Everest is the highest of all peaks.",
          ],
          [
            { en: "4. Parallel Comparison ('that of / those of')", bn: "৪. সমজাতীয় তুলনা ('that of / those of')" },
            "*The population of Kolkata is larger than Shillong. · *My shoes are newer than Ravi.",
            "The population of Kolkata is larger than that of Shillong. · My shoes are newer than Ravi's (or: those of Ravi).",
          ],
          [
            { en: "5. Pronoun Case after 'than / as'", bn: "৫. 'than / as'-এর পরে Pronoun-এর Case" },
            "*She is wiser than him (formal). · *He respects you more than I (meaning 'more than he respects me').",
            "She is wiser than he (is). (Subject ↔ Subject) · He respects you more than me (= more than he respects me). (Object ↔ Object)",
          ],
          [
            { en: "6. Two Adjectives Joined by 'and' Must Match in Degree", bn: "৬. 'and'-যুক্ত দুটি Adjective একই Degree হবে" },
            "*She is the wisest and more kind teacher. · *He is wiser and most honest than his peer.",
            "She is the wisest and kindest teacher. · He is wiser and more honest than his peer.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Diamond is the hardest of all other stones, and my brother is very taller than me.",
          correct: "Diamond is the hardest of all stones, and my brother is much taller than I (am).",
          explanation: {
            en: "Drop 'other' in superlatives ('of all stones'), use 'much' before comparatives ('much taller'), and match subject-to-subject case ('than I am').",
            bn: "Superlative-এ 'other' বাদ দিন ('of all stones'), Comparative-এর আগে 'much' বসান এবং ফর্মাল তুলনায় 'than I (am)' লিখুন।",
          },
        },
      ],
    },
  ],
  drill: [
    {
      id: "l11-q1",
      prompt: {
        en: "Type 1 (Action Verb): Convert to Positive Degree without changing meaning: 'Riya sings better than Meera does.'",
        bn: "Type 1 (Action Verb): অর্থ না বদলে Positive Degree-তে রূপান্তর করুন: 'Riya sings better than Meera does.'",
      },
      options: [
        "Meera sings as well as Riya.",
        "Meera does not sing so well as Riya (does).",
        "Riya does not sing so well as Meera.",
        "Meera did not sing as better as Riya.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Swap subjects ('Meera' first), negate in Present Simple ('does not sing'), and change 'better' back to Positive adverb 'well'.",
        bn: "Subject অদলবদল করে Present Simple-এ না-বাচক ('does not sing') এবং 'better'-এর Positive Adverb 'well' বসাতে হবে।",
      },
    },
    {
      id: "l11-q2",
      prompt: {
        en: "Type 1 ('no less...than'): Which Comparative sentence has the EXACT same meaning as 'Aarav is as sincere as Kabir'?",
        bn: "'Aarav is as sincere as Kabir.' — এর সাথে সমার্থক 'no less...than' যুক্ত Comparative বাক্য কোনটি?",
      },
      options: [
        "Aarav is less sincere than Kabir.",
        "Aarav is no less sincere than Kabir.",
        "Kabir is more sincere than Aarav.",
        "Aarav is not less sincere than any other boy.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'A is no less + Positive + than B' expresses exact equality (= A is as + Positive + as B).",
        bn: "'No less sincere than' মানে 'কম আন্তরিক নয়' অর্থাৎ সমানভাবে আন্তরিক ('as sincere as')।",
      },
    },
    {
      id: "l11-q3",
      prompt: {
        en: "Type 2 (#1 Single Best): Convert to Positive Degree: 'Iron is the most useful of all metals.'",
        bn: "Type 2: Positive Degree-তে রূপান্তর করুন: 'Iron is the most useful of all metals.'",
      },
      options: [
        "Very few metals are as useful as iron.",
        "No other metals are as useful as iron.",
        "No other metal is as useful as iron.",
        "Some other metals are at least as useful as iron.",
      ],
      correctIndex: 2,
      explanation: {
        en: "'the + Superlative (+ of all)' converts to 'No other + SINGULAR noun + SINGULAR verb + as + Positive + as + Subject'.",
        bn: "'The + Superlative' থাকলে Positive-এ 'No other + একবচন Noun ('metal') + একবচন Verb ('is') + as...as' হয়।",
      },
    },
    {
      id: "l11-q4",
      prompt: {
        en: "Type 2 ('ever' Pattern): Convert to Comparative Degree: 'This is the finest novel I have ever read.'",
        bn: "Type 2 ('ever'): Comparative Degree-তে রূপান্তর করুন: 'This is the finest novel I have ever read.'",
      },
      options: [
        "I have never read a finer novel than this.",
        "This is finer than all novel I have ever read.",
        "No other novel I have ever read is finer than this.",
        "I have never read a finest novel than this.",
      ],
      correctIndex: 0,
      explanation: {
        en: "'the + Sup + I have ever + V3' converts cleanly to 'I have never + V3 + a + Comp + noun + than this' (or 'This novel is finer than any other novel I have ever read').",
        bn: "'ever' যুক্ত Superlative-কে 'never + a + Comparative + than' ('I have never read a finer novel than this') রূপে পরিবর্তন করা হয়।",
      },
    },
    {
      id: "l11-q5",
      prompt: {
        en: "Type 3 ('one of the'): Convert to Positive Degree: 'Kolkata is one of the oldest cities in India.'",
        bn: "Type 3: Positive Degree-তে রূপান্তর করুন: 'Kolkata is one of the oldest cities in India.'",
      },
      options: [
        "No other city in India is as old as Kolkata.",
        "Very few city in India is as old as Kolkata.",
        "Very few cities in India are as old as Kolkata.",
        "Most other cities in India are not as old as Kolkata.",
      ],
      correctIndex: 2,
      explanation: {
        en: "'One of the + Superlative' converts to 'Very few + PLURAL noun ('cities') + PLURAL verb ('are') + as + Positive + as'.",
        bn: "'One of the' থাকলে Positive-এ 'Very few + বহুবচন Noun ('cities') + বহুবচন Verb ('are')' বসবে।",
      },
    },
    {
      id: "l11-q6",
      prompt: {
        en: "Type 4 (Negative Superlative): Convert to Positive Degree: 'Lead is not the heaviest metal.'",
        bn: "Type 4 (না-বাচক Superlative): Positive Degree-তে রূপান্তর করুন: 'Lead is not the heaviest metal.'",
      },
      options: [
        "No other metal is as heavy as lead.",
        "Very few metals are as heavy as lead.",
        "Some other metals are at least as heavy as lead.",
        "All other metals are as heavy as lead.",
      ],
      correctIndex: 2,
      explanation: {
        en: "A negative superlative ('not the + Sup') means at least some other members equal or surpass it → 'Some other + Plural Noun + Plural Verb + at least as + Positive + as + Subject'.",
        bn: "না-বাচক Superlative ('not the heaviest')-এর Positive রূপ হলো 'Some other + বহুবচন Noun + বহুবচন Verb + at least as + Positive + as'।",
      },
    },
    {
      id: "l11-q7",
      prompt: {
        en: "Type 4 (Reverse Conversion): Convert to Superlative Degree: 'Rohan is not taller than some other boys in the class.'",
        bn: "Type 4: Superlative Degree-তে রূপান্তর করুন: 'Rohan is not taller than some other boys in the class.'",
      },
      options: [
        "Rohan is the tallest boy in the class.",
        "Rohan is one of the tallest boys in the class.",
        "Rohan is not the tallest boy in the class.",
        "Rohan is the least tall boy in the class.",
      ],
      correctIndex: 2,
      explanation: {
        en: "'not + Comp + than some other + Plural Noun' maps directly back to the Negative Superlative: 'not the + Sup + Singular Noun'.",
        bn: "'not + Comparative + than some other' সরাসরি না-বাচক Superlative ('not the tallest boy')-এ রূপান্তরিত হয়।",
      },
    },
    {
      id: "l11-q8",
      prompt: {
        en: "Which sentence uses 'prefer' and Latin comparatives with zero mistakes?",
        bn: "'Prefer' এবং ল্যাটিন Comparative-এর সম্পূর্ণ সঠিক ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "She prefers cycling than driving, and she is more senior than me.",
        "She prefers cycling to driving, and she is senior to me.",
        "She prefers to cycle to drive, and she is senior than me.",
        "She prefers cycling over than driving, and she is senior to me.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Use 'prefer + gerund + TO + gerund' ('prefer cycling to driving') and 'senior + TO' without 'more'.",
        bn: "Gerund-এর সাথে 'prefer...to' ('prefers cycling to driving') এবং 'senior'-এর পরে 'to' (এবং আগে 'more' ছাড়া) বসে।",
      },
    },
    {
      id: "l11-q9",
      prompt: {
        en: "Which sentence correctly compares TWO qualities of ONE person AND pairs a Combined Positive–Comparative cleanly?",
        bn: "একই ব্যক্তির দুটি গুণের তুলনা এবং যৌগিক তুলনা—উভয়ই সঠিক কোন বাক্যটিতে?",
      },
      options: [
        "He is wiser than brave, and she is as fast, if not faster than him.",
        "He is more wise than brave, and she is as fast as, if not faster than, he is.",
        "He is more wiser than brave, and she is as fast as, if not faster, him.",
        "He is wise than more brave, and she is fast as, if not faster than, he.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Two traits of one subject take 'more + Positive than + Positive' ('more wise than brave'), and combined comparisons keep BOTH 'as...as' and 'than' intact.",
        bn: "এক ব্যক্তির দুটি গুণে 'more wise than brave' এবং যৌগিক তুলনায় 'as fast as' ও 'faster than' দুটোই পূর্ণ রাখতে হয়।",
      },
    },
    {
      id: "l11-q10",
      prompt: {
        en: "Spot the ONLY sentence with correct 'other' logic:",
        bn: "'Other' ব্যবহারের যুক্তিগত নিয়ম অনুযায়ী কোন বাক্যটি একমাত্র সঠিক?",
      },
      options: [
        "Everest is the highest of all other mountains.",
        "Copper is more conductive than any metal.",
        "Iron is heavier than any other wood.",
        "Iron is heavier than any wood, and gold is more precious than any other metal.",
      ],
      correctIndex: 3,
      explanation: {
        en: "Use 'other' ONLY in comparatives within the SAME class ('gold' vs. 'any other metal'). Drop 'other' across DIFFERENT classes ('iron' vs. 'any wood') and in all superlatives ('of all mountains').",
        bn: "একই শ্রেণির Comparative-এ 'other' বসে ('any other metal'), ভিন্ন শ্রেণিতে বসে না ('any wood') এবং Superlative-এও কখনো বসে না।",
      },
    },
    {
      id: "l11-q11",
      prompt: {
        en: "Choose the sentence with accurate intensifiers and parallel degrees:",
        bn: "সঠিক Intensifier এবং সমান্তরাল Degree কোন বাক্যটিতে রয়েছে?",
      },
      options: [
        "This route is very shorter and more safer than the highway.",
        "This route is much shorter and safer, and it is by far the best option.",
        "This route is much shortest and very the best option.",
        "This route is far shorter and safest than the highway.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Pair 'much' with comparatives ('much shorter'), match both adjectives joined by 'and' in the same degree ('shorter and safer'), and pair 'by far' with 'the + Superlative'.",
        bn: "Comparative-এর আগে 'much', 'and'-যুক্ত দুটি Adjective একই Degree ('shorter and safer') এবং Superlative-এর আগে 'by far the best' সম্পূর্ণ সঠিক।",
      },
    },
    {
      id: "l11-q12",
      prompt: {
        en: "Fill in the blanks: 'My ___ sister is four years ___ than I am; between tea and coffee she prefers the ___, and she speaks English ___ than anyone else here.'",
        bn: "সঠিক ক্রম বেছে নিন: 'My ___ sister is four years ___ than I am; between tea and coffee she prefers the ___, and she speaks English ___ than anyone else here.'",
      },
      options: [
        "older / elder / later / more fluent",
        "elder / older / latter / more fluently",
        "elder / elder / latter / most fluently",
        "older / older / last / more fluently",
      ],
      correctIndex: 1,
      explanation: {
        en: "'elder' before a family noun, 'older' before 'than', 'latter' for the 2nd of two items, and the comparative adverb 'more fluently' to modify the action verb 'speaks'.",
        bn: "পরিবারের ক্ষেত্রে Noun-এর আগে 'elder', 'than'-এর আগে 'older', দুটির দ্বিতীয়টিতে 'latter' এবং 'speaks' Verb-কে বিশেষিত করতে Adverb 'more fluently' বসবে।",
      },
    },
  ],
};
