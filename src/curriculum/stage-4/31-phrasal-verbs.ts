import { LessonContent } from "../types";

export const lesson31: LessonContent = {
  number: "31",
  slug: "phrasal-verbs",
  stage: "stage-4",
  cefr: "B1–C1",
  readTime: "45 min read",
  title: {
    en: "Phrasal Verbs (Separable, Inseparable & 3-Word Compendium)",
    bn: "Phrasal Verbs বা Group Verbs (সম্পূর্ণ নির্দেশিকা — ১৪০+ প্রয়োগসহ)",
  },
  subtitle: {
    en: "Master the complete mechanics and usage of 140+ essential English Phrasal Verbs—covering all 4 structural types, the Golden Pronoun Separation Rule, hidden particle logic, exact meanings (EN + বাংলা), when/where/how to use each verb, multi-meaning shifts, formal single-word equivalents, and passive voice rules.",
    bn: "১৪০টিরও বেশি অপরিহার্য ইংরেজি Phrasal Verb-এর সম্পূর্ণ অর্থ (EN + বাংলা), কখন, কোথায় এবং কীভাবে ব্যবহার করতে হবে তার নির্ভুল নিয়ম, ৪টি গঠনগত শ্রেণি, Pronoun বসানোর সোনালি সূত্র, Particle-এর যুক্তি, ফর্মাল প্রতিশব্দ এবং Passive Voice-সহ পূর্ণাঙ্গ অধ্যায়।",
  },
  sections: [
    {
      id: "what-is-a-phrasal-verb",
      heading: {
        en: "1. What Is a Phrasal Verb? (Literal vs. Idiomatic)",
        bn: "১. Phrasal Verb (Group Verb) কী? আক্ষরিক বনাম বাগধারাগত অর্থ",
      },
      body: {
        en: "A Phrasal Verb (also called a Group Verb) combines a basic Verb + one or two small Particles (an adverb like 'up / off / out', a preposition like 'into / after', or both: 'put up with') to act as ONE unified verb—often with an IDIOMATIC meaning you cannot guess from the separate words alone ('give' = donate + 'up' = skyward → 'give up' = quit!).",
        bn: "একটি সাধারণ Verb-এর সাথে এক বা দুটি Particle (Adverb বা Preposition) যুক্ত হয়ে যখন সম্পূর্ণ নতুন একটি ক্রিয়ার অর্থ প্রকাশ করে, তখন তাকে Phrasal Verb বা Group Verb বলে। যেমন: 'give' মানে দেওয়া এবং 'up' মানে ওপরে, কিন্তু 'give up' মানে হাল ছেড়ে দেওয়া বা ত্যাগ করা!",
      },
      formula:
        "Phrasal Verb  =  Base Verb  +  Adverb Particle (up/out/off/down)  [+ Preposition (with/to/of)]  →  ONE Unified Meaning",
      table: {
        caption: {
          en: "Literal Verb + Preposition vs. True Idiomatic Phrasal Verb",
          bn: "সাধারণ আক্ষরিক অর্থ বনাম প্রকৃত Phrasal Verb-এর পার্থক্য",
        },
        headers: [
          { en: "Expression", bn: "প্রয়োগ" },
          { en: "Literal Meaning (Predictable)", bn: "আক্ষরিক অর্থ" },
          { en: "Idiomatic Phrasal Verb Meaning (New!)", bn: "বাগধারাগত অর্থ (নতুন!)" },
        ],
        rows: [
          [
            "look up",
            "He looked up at the stars. (directed eyes upward)",
            "Look up the word in a dictionary. (= search for information)",
          ],
          [
            "run into",
            "The child ran into the courtyard. (entered running)",
            "I ran into my schoolteacher at Howrah Station. (= met by chance!)",
          ],
          [
            "turn down",
            "Turn down the next lane. (take a side road)",
            "She turned down the job offer. (= rejected / refused!)",
          ],
          [
            "break down",
            "Firefighters broke down the jammed door. (smashed)",
            "Our bus broke down near Kolaghat. (= stopped functioning!)",
          ],
        ],
      },
      note: {
        en: "How to Read the Tags in Our 140+ Master Banks Below: [Sep] = Transitive Separable (V + Obj + P OR V + P + Obj; Pronoun in MIDDLE ONLY!) · [Insep] = Transitive Inseparable (Object ALWAYS after Particle!) · [Intrans] = No Object · [3-W] = 3-Word Inseparable (Object ALWAYS at the very END!).",
        bn: "নিচের ১৪০+ Phrasal Verb তালিকার সাংকেতিক চিহ্ন: [Sep] = বিভাজ্য (Pronoun সবসময় মাঝখানে!) · [Insep] = অবিভাজ্য (Object সবসময় পরে) · [Intrans] = অকর্মক (Object নেই) · [3-W] = ৩-শব্দের অবিভাজ্য (Object একদম শেষে)।",
      },
    },
    {
      id: "four-types-and-pronoun-rule",
      heading: {
        en: "2. How to Use Phrasal Verbs: The 4 Structural Types & Golden Pronoun Rule",
        bn: "২. Phrasal Verb ব্যবহারের নিয়ম (How to Use): ৪টি শ্রেণি ও Pronoun সূত্র",
      },
      body: {
        en: "Every phrasal verb obeys ONE of four strict syntax templates. The #1 error learners make happens in Type 2 (Separable): with a NOUN object, you may place it in the middle OR at the end ('turn off the light' / 'turn the light off'), yet the moment you replace that noun with a PERSONAL PRONOUN ('it, them, him, her, me, us'), it MUST sit in the MIDDLE ('turn it off', NEVER '*turn off it'!).",
        bn: "প্রতিটি Phrasal Verb নিচের ৪টি গঠনগত নিয়মের যেকোনো একটি মেনে চলে। Separable (ধরন ২)-এ Noun মাঝখানে বা শেষে দুজায়গাতেই বসে, কিন্তু Pronoun ('it, them, him, her') হলে তা বাধ্যতামূলকভাবে মাঝখানেই বসবে ('turn it off', কখনো '*turn off it' নয়!)।",
      },
      formula:
        "Separable + NOUN: V + P + Noun  OR  V + Noun + P   ||   Separable + PRONOUN: V + PRONOUN + P ONLY!   ||   Inseparable / 3-Word: V + P + Noun/Pronoun ONLY!",
      table: {
        caption: {
          en: "All 4 Structural Types of Phrasal Verbs",
          bn: "৪ প্রকার Phrasal Verb-এর গঠনগত নিয়ম",
        },
        headers: [
          { en: "Type", bn: "শ্রেণি" },
          { en: "Exact Usage Rule (How to Use)", bn: "সঠিক ব্যবহারের নিয়ম" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "Type 1: Intransitive [Intrans]", bn: "ধরন ১: অকর্মক [Intrans]" },
            {
              en: "Takes NO direct object — can NEVER be split and NEVER made passive.",
              bn: "কোনো Object নেই — ভাগ করা বা Passive করা যায় না।",
            },
            "wake up · show up · break down · take off (plane) · pass away · give in · carry on · 'The plane took off at 6 a.m.'",
          ],
          [
            { en: "Type 2: Transitive Separable [Sep]", bn: "ধরন ২: সকর্মক ও বিভাজ্য [Sep]" },
            {
              en: "Noun = middle OR end; Pronoun = MIDDLE ONLY! Keep very LONG noun phrases at the END (End-Weight).",
              bn: "Noun = মাঝে বা শেষে; Pronoun = কেবল মাঝখানে! তবে খুব দীর্ঘ Noun Phrase শেষে বসবে।",
            },
            "turn off the fan / turn the fan off / turn IT off (NOT *turn off it!) · put IT off · fill IT in · 'She turned off [the noisy ceiling fan rattling all night].'",
          ],
          [
            { en: "Type 3: Transitive Inseparable [Insep]", bn: "ধরন ৩: সকর্মক ও অবিভাজ্য [Insep]" },
            {
              en: "Noun AND Pronoun MUST stay strictly AFTER the particle — NEVER split!",
              bn: "Noun এবং Pronoun উভয়ই সর্বদা Particle-এর পরে বসবে!",
            },
            "look after the baby / look after HER (NOT *look her after!) · run into HIM · get over IT · come across IT · look into IT",
          ],
          [
            { en: "Type 4: Three-Word [3-W]", bn: "ধরন ৪: তিন-শব্দের গঠন [3-W]" },
            {
              en: "Almost ALWAYS INSEPARABLE — keep Noun & Pronoun strictly at the END! (Rare 2-object splits: 'put sb up to sth', 'take sth out on sb'.)",
              bn: "প্রায় সর্বদা অবিভাজ্য — Object একদম শেষে বসে!",
            },
            "put up with IT · run out of IT · look forward to V-ing/IT · look up to HER · come up with IT · keep up with THEM",
          ],
        ],
      },
      comparisons: [
        {
          incorrect:
            "The fan is still spinning—please turn off it, and don't worry about my notes; I will look them after.",
          correct:
            "The fan is still spinning—please turn it off, and don't worry about my notes; I will look after them.",
          explanation: {
            en: "'Turn off' is Separable → pronoun 'it' MUST sit in the middle ('turn it off'). 'Look after' is Inseparable → pronoun 'them' MUST stay after 'after' ('look after them').",
            bn: "'Turn off' বিভাজ্য বলে 'it' মাঝখানে ('turn it off'), আর 'look after' অবিভাজ্য বলে 'them' শেষে ('look after them') বসবে।",
          },
        },
      ],
    },
    {
      id: "decoding-particle-logic",
      heading: {
        en: "3. Smart Shortcut: Decoding the Hidden Logic of 8 Common Particles",
        bn: "৩. স্মার্ট কৌশল: ৮টি প্রধান Particle-এর অন্তর্নিহিত অর্থের যুক্তি",
      },
      body: {
        en: "Even idiomatic phrasal verbs follow recurring conceptual metaphors. Learning what these eight particles signal lets you decode unfamiliar phrasal verbs rapidly in reading passages and exams.",
        bn: "প্রতিটি Particle-এর পেছনে কিছু নির্দিষ্ট ভাবগত যুক্তি কাজ করে—নিচের ৮টি Particle-এর মূল ভাব বুঝলে অচেনা Phrasal Verb-এর অর্থও সহজেই অনুমান করা যায়।",
      },
      table: {
        caption: {
          en: "Conceptual Map of the 8 Most Productive Phrasal Particles",
          bn: "৮টি প্রধান Particle-এর অন্তর্নিহিত অর্থের ছক",
        },
        headers: [
          { en: "Particle", bn: "Particle" },
          { en: "Hidden Conceptual Meanings", bn: "অন্তর্নিহিত মূল ভাব" },
          { en: "Clear Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            "UP",
            "1) 100% completion  2) Increase / appearance  3) Stopping / approaching",
            "eat up, clean up, use up, wrap up · speed up, show up, turn up · give up, pull up",
          ],
          [
            "OUT",
            "1) Exhaustion / extinguishing  2) Distribution  3) Solving / discovering",
            "run out of, die out, put out, pass out · hand out, give out · figure out, work out, find out, point out",
          ],
          [
            "OFF",
            "1) Departure / separation  2) Disconnection / cancellation  3) Delaying",
            "set off, take off, see off · switch off, cut off, call off (= cancel) · put off (= postpone)",
          ],
          [
            "ON",
            "1) Continuation (keep going!)  2) Wearing / activation  3) Progressing",
            "carry on, go on, keep on, hold on · put on, try on, turn on · get on with",
          ],
          [
            "DOWN",
            "1) Reduction / calming  2) Collapse / failure  3) Rejection / writing",
            "slow down, calm down, cut down on · break down, let down · turn down, write down, jot down",
          ],
          [
            "OVER",
            "1) Recovery / crossing a hurdle  2) Review / inspection  3) Transfer",
            "get over · go over, look over, think over · hand over, take over",
          ],
          [
            "BACK",
            "1) Returning  2) Restraining / holding in  3) Reciprocating",
            "give back, pay back, come back · hold back, cut back · call back, write back",
          ],
          [
            "AWAY",
            "1) Disappearing / discarding  2) Storing neatly  3) Continuous work",
            "throw away, give away, pass away, fade away · put away, tuck away · work away",
          ],
        ],
      },
    },
    {
      id: "pv-bank-a-c",
      heading: {
        en: "4. Master Phrasal Verb Dictionary — Part 1 (A–C: Act, Ask, Back, Bear, Blow, Break, Bring, Call, Carry, Catch, Check, Come, Cut)",
        bn: "৪. সম্পূর্ণ Phrasal Verb অভিধান — খণ্ড ১ (A–C: অর্থ, কখন, কোথায় ও কীভাবে ব্যবহার করবেন)",
      },
      body: {
        en: "Every entry below gives you four essentials at a glance: (1) Exact grammar tag & HOW to place objects, (2) English + Bengali meaning, (3) WHEN & WHERE to use it (situation & register), and (4) a complete real-world example.",
        bn: "নিচের প্রতিটি Phrasal Verb-এর সাথে তার গঠনগত নিয়ম (How to Use), ইংরেজি ও বাংলা অর্থ, কখন ও কোন পরিবেশে ব্যবহার করবেন (When & Where) এবং বাস্তব উদাহরণ দেওয়া হলো:",
      },
      table: {
        caption: {
          en: "Part 1: 35 High-Frequency Phrasal Verbs (A–C)",
          bn: "খণ্ড ১: ৩৫টি গুরুত্বপূর্ণ Phrasal Verbs (A–C)",
        },
        headers: [
          { en: "Phrasal Verb & How to Use", bn: "Phrasal Verb ও গঠন (How to Use)" },
          { en: "Meaning (EN / বাংলা)", bn: "অর্থ" },
          { en: "When & Where to Use", bn: "কখন ও কোথায় ব্যবহার করবেন" },
          { en: "Worked Example", bn: "উদাহরণ" },
        ],
        rows: [
          [
            "account for [Insep] (+ sth)",
            "Explain the cause of / make up a percentage (কারণ ব্যাখ্যা করা / অংশ দখল করা)",
            "Formal / Academic / Reports — explaining data, losses, or proportions",
            "Mobile users account for 72% of our daily traffic.",
          ],
          [
            "act on / upon [Insep] (+ advice/info)",
            "Take action based on advice or orders (পরামর্শ বা নির্দেশ অনুযায়ী কাজ করা)",
            "Formal / Workplace / Exams — following tips, alerts, or rules",
            "The team acted on the security alert immediately.",
          ],
          [
            "act up [Intrans]",
            "Malfunction (device) or misbehave (child) (যন্ত্রের গোলমাল করা / দুষ্টুমি করা)",
            "Everyday Spoken / Tech — when Wi-Fi, knees, or apps behave erratically",
            "My router starts acting up whenever the humidity spikes.",
          ],
          [
            "ask out [Sep] (ask sb out)",
            "Invite someone on a date (ডেটে বা বাইরে ঘুরতে আমন্ত্রণ জানানো)",
            "Casual / Social — romantic invitations (pronoun in middle: 'ask her out')",
            "He finally gathered the courage to ask her out for coffee.",
          ],
          [
            "back down [Intrans]",
            "Withdraw a claim or yield in an argument (দাবি বা জেদ থেকে পিছু হটা)",
            "News / Debates / Workplace — stepping back under pressure",
            "Neither side was willing to back down during the tariff talks.",
          ],
          [
            "back out (of) [Intrans / 3-W]",
            "Withdraw from a promise or agreement (প্রতিশ্রুতি বা চুক্তি থেকে সরে আসা)",
            "Business / Daily Life — breaking an earlier commitment",
            "Two sponsors backed out of the festival at the last minute.",
          ],
          [
            "back up [Sep] (back sth/sb up)",
            "1) Save a data copy  2) Support someone's claim (ব্যাকআপ রাখা / সমর্থন করা)",
            "Tech / Workplace / Spoken — IT storage or defending a colleague",
            "Back up the database before migrating—and Kabir will back me up on this.",
          ],
          [
            "bear with [Insep] (+ sb)",
            "Be patient with someone (কারো প্রতি ধৈর্য ধরা)",
            "Polite Customer Service / Presentations / Emails — asking for brief patience",
            "Please bear with us while the server finishes restarting.",
          ],
          [
            "blow out [Sep] (blow sth out)",
            "Extinguish flame with breath/wind (ফুঁ দিয়ে বা বাতাসে নিভিয়ে দেওয়া)",
            "Everyday Spoken / Stories — candles, lamps, or a bursting tire",
            "A sudden gust blew out the earthen lamps on the verandah.",
          ],
          [
            "blow up [Sep / Intrans]",
            "1) Explode  2) Suddenly get furious  3) Inflate/enlarge (বিস্ফোরিত হওয়া / রেগে যাওয়া / বড় করা)",
            "News / Everyday Spoken — bombs, tempers, balloons, or viral posts",
            "The old transformer blew up during the thunderstorm.",
          ],
          [
            "break down [Intrans / Sep]",
            "1) Machine stops working [Intrans]  2) Lose emotional control [Intrans]  3) Divide into steps [Sep] (বিকল হওয়া / কান্নায় ভেঙে পড়া / ভাগ করা)",
            "Everyday / Tech / Academic — vehicles, feelings, or explaining complex topics",
            "Our bus broke down near Kolaghat, so let's break the problem down calmly.",
          ],
          [
            "break in / break into [Intrans / Insep]",
            "Enter a building/system illegally by force (জোর করে বা হ্যাক করে ঢোকা)",
            "News / Security / Everyday — burglaries or unauthorized access",
            "Thieves broke into the locked warehouse while the street was dark.",
          ],
          [
            "break out [Intrans]",
            "Start suddenly (war, fire, epidemic, panic) (হঠাৎ ছড়িয়ে পড়া — যুদ্ধ/আগুন/মহামারি)",
            "News / History / Exams — strictly intransitive (NEVER passive!)",
            "A fire broke out in the market lane shortly after midnight.",
          ],
          [
            "break through [Intrans / Insep]",
            "Force a way past a barrier / achieve major progress (বাধা ভেদ করে সাফল্য পাওয়া)",
            "Science / Business / Stories — sun through clouds or research breakthroughs",
            "Morning sunlight finally broke through the dense winter mist.",
          ],
          [
            "break up [Intrans / Sep]",
            "1) End a relationship  2) School closes for holidays  3) Phone signal distorts (সম্পর্ক ভাঙা / ছুটি হওয়া / সিগন্যাল কেটে যাওয়া)",
            "Everyday Spoken / Phone Calls — relationships, crowds, or weak calls",
            "Your voice is breaking up—step closer to the balcony.",
          ],
          [
            "bring about [Sep] (bring sth about)",
            "Cause something major to happen (কোনো বড় পরিবর্তন ঘটানো)",
            "Formal / Essays / Exams — describing social, technical, or policy causes",
            "Steady rural electrification brought about huge gains in evening study.",
          ],
          [
            "bring down [Sep] (bring sth/sb down)",
            "Reduce prices/levels OR overthrow a leader (কমানো / পতন ঘটানো)",
            "Economics / News / Tech — lowering costs, latency, or a government",
            "Caching brought down our average page-load time by 60%.",
          ],
          [
            "bring out [Sep] (bring sth out)",
            "Publish a book/product OR highlight a quality (প্রকাশ করা / ফুটিয়ে তোলা)",
            "Publishing / Reviews / Exams — releasing editions or revealing traits",
            "The publisher brought out a bilingual edition of Tagore's essays.",
          ],
          [
            "bring up [Sep] (bring sb/sth up)",
            "1) Raise a child  2) Mention a topic in discussion (লালনপালন করা / প্রসঙ্গ তোলা)",
            "Everyday / Meetings / Exams — parenting or introducing an agenda item",
            "She was brought up in Debra, and she brought up a sharp question in the meeting.",
          ],
          [
            "call at [Insep] (+ place)",
            "Stop briefly at a place/station (কোনো স্থানে বা স্টেশনে অল্প সময়ের জন্য থামা/যাওয়া)",
            "Travel / Formal UK & Exam Grammar — contrast strictly with 'call on' (+ person)!",
            "This fast passenger train calls at Debra and Kharagpur.",
          ],
          [
            "call back [Sep / Intrans]",
            "Return a phone call (ফিরতি ফোন করা)",
            "Phone / Workplace — pronoun goes in the middle ('call you back')",
            "I am in a code review right now—I will call you back in ten minutes.",
          ],
          [
            "call for [Insep] (+ sth)",
            "Demand, require, or deserve (দাবি করা / প্রয়োজন হওয়া)",
            "Formal / Journalism / Exams — situations needing action or celebration",
            "A production P0 outage calls for calm, systematic triage.",
          ],
          [
            "call off [Sep] (call sth off)",
            "Cancel a planned event completely (বাতিল করা — পুরোপুরি)",
            "News / Workplace / Everyday — contrast with 'put off' (= postpone to later!)",
            "Heavy monsoon flooding forced organizers to call off the tournament.",
          ],
          [
            "call on / upon [Insep] (+ person)",
            "1) Visit someone briefly  2) Formally appeal to someone (কারো সাথে দেখা করা / আহ্বান জানানো)",
            "Social / Formal Speeches / Exams — strictly + PERSON (not a place)",
            "We called on Professor Sen on Sunday, and the principal called on students to volunteer.",
          ],
          [
            "carry on [Intrans / + V-ing]",
            "Continue doing something despite interruption (চালিয়ে যাওয়া)",
            "Everyday / UK & Indian English — encouraging persistence (+ V-ing)",
            "Despite the power flicker, Riya carried on revising Stage 4.",
          ],
          [
            "carry out [Sep] (carry sth out)",
            "Execute or conduct a plan, test, survey, or order (সম্পাদন করা / কার্যকর করা)",
            "Academic / Workplace / Exams — research, audits, instructions, experiments",
            "Engineers carried out seven automated recovery tests before deploying.",
          ],
          [
            "catch on [Intrans]",
            "1) Become popular  2) Finally understand a joke/concept (জনপ্রিয় হওয়া / বুঝতে পারা)",
            "Everyday / Business — trends spreading or grasping a tricky idea",
            "Custom animated dropdowns quickly caught on across modern web apps.",
          ],
          [
            "catch up (with) [Intrans / 3-W]",
            "Reach the same standard/place OR swap news with an old friend (নাগাল ধরা / পুরোনো গল্প করা)",
            "Study / Social / Workplace — recovering missed lessons or meeting friends",
            "After missing two lectures, Kabir stayed late to catch up with the batch.",
          ],
          [
            "check in / check out [Intrans / Sep]",
            "1) Register/leave at a hotel or airport  2) Inspect/verify [Sep] (হোটেলে ওঠা-নামা / যাচাই করে দেখা)",
            "Travel / Casual Tech — airports, hotels, or 'check this out!'",
            "We checked in at 2 p.m. and checked out the coastal market before sunset.",
          ],
          [
            "come across [Insep] (+ sth/sb)",
            "Find or meet unexpectedly by chance (হঠাৎ খুঁজে পাওয়া বা দেখা হওয়া)",
            "Reading / Daily Life / Exams — discovering old letters, bugs, or facts",
            "While cleaning the attic, I came across my grandfather's 1974 diary.",
          ],
          [
            "come down with [3-W] (+ illness)",
            "Start suffering from a minor illness (অসুখে পড়া — জ্বর/সর্দি)",
            "Everyday Spoken / Health — flu, cold, fever (not serious chronic diseases)",
            "Half the hostel came down with a seasonal cold last week.",
          ],
          [
            "come off [Intrans]",
            "1) Succeed as planned  2) Detach physically (সফল হওয়া / খুলে পড়া)",
            "Everyday / Reviews — events working out or a loose button/paint",
            "The club's tree-planting campaign came off smoothly despite the drizzle.",
          ],
          [
            "come round / around [Intrans]",
            "1) Regain consciousness  2) Change one's mind  3) Visit casually (জ্ঞান ফেরা / মত বদলানো / বেড়াতে আসা)",
            "Medical / Everyday Spoken — fainting, persuasion, or friendly visits",
            "At first he opposed dark mode, but he came round after testing it at night.",
          ],
          [
            "come up with [3-W] (+ idea/plan)",
            "Invent, devise, or propose a solution (নতুন ধারণা বা সমাধান বের করা)",
            "Workplace / Academic / Exams — brainstorming, coding, problem-solving",
            "Ananya came up with an elegant fix for the reconnection storm.",
          ],
          [
            "cut down (on) [Intrans / 3-W] / cut off [Sep]",
            "cut down on = reduce consumption (কমানো) · cut off = disconnect supply/phone/isolate (বিচ্ছিন্ন করা)",
            "Health / Budgets / News — sugar, expenses vs. electricity, calls, flooded roads",
            "He cut down on late-night coffee, and the cyclone cut off power to four villages.",
          ],
        ],
      },
    },
    {
      id: "pv-bank-d-h",
      heading: {
        en: "5. Master Phrasal Verb Dictionary — Part 2 (D–H: Deal, Do, Drop, Fall, Figure, Fill, Find, Get, Give, Go, Grow, Hand, Hang, Hold)",
        bn: "৫. সম্পূর্ণ Phrasal Verb অভিধান — খণ্ড ২ (D–H: অর্থ, কখন, কোথায় ও কীভাবে ব্যবহার করবেন)",
      },
      body: {
        en: "This second dictionary block unlocks the powerhouse everyday verbs—especially GET, GIVE, and GO, which generate dozens of core spoken and exam idioms.",
        bn: "এই খণ্ডে GET, GIVE এবং GO-সহ দৈনন্দিন ও পরীক্ষায় সর্বাধিক ব্যবহৃত ৩৬টি Phrasal Verb-এর সম্পূর্ণ প্রয়োগবিধি দেওয়া হলো:",
      },
      table: {
        caption: {
          en: "Part 2: 36 High-Frequency Phrasal Verbs (D–H)",
          bn: "খণ্ড ২: ৩৬টি গুরুত্বপূর্ণ Phrasal Verbs (D–H)",
        },
        headers: [
          { en: "Phrasal Verb & How to Use", bn: "Phrasal Verb ও গঠন (How to Use)" },
          { en: "Meaning (EN / বাংলা)", bn: "অর্থ" },
          { en: "When & Where to Use", bn: "কখন ও কোথায় ব্যবহার করবেন" },
          { en: "Worked Example", bn: "উদাহরণ" },
        ],
        rows: [
          [
            "deal with [Insep] (+ sth/sb)",
            "Handle a problem/topic OR trade with a client (সমস্যা সামলানো / কোনো বিষয়ে আলোচনা বা ব্যবসা করা)",
            "Workplace / Essays / Exams — contrast 'deal IN goods' (= trade in rice/books)!",
            "Chapter 53 deals with error spotting, and our team deals with live alerts daily.",
          ],
          [
            "do away with [3-W] (+ sth)",
            "Abolish or eliminate completely (সম্পূর্ণ বিলোপ করা / তুলে দেওয়া)",
            "Formal / Essays / Tech — outdated rules, taxes, or legacy code",
            "We did away with native HTML select boxes in favor of custom dropdowns.",
          ],
          [
            "do without [Insep] (+ sth)",
            "Manage even though something is missing (কোনো কিছু ছাড়াই চালিয়ে নেওয়া)",
            "Everyday / Workplace — coping when a tool or luxury isn't available",
            "We can do without flashy animations if the page loads twice as fast.",
          ],
          [
            "drop by / drop in [Intrans]",
            "Visit briefly without a formal appointment (আগাম না জানিয়ে অল্পক্ষণের জন্য দেখা করতে আসা)",
            "Casual / Friendly Social — neighbors, friends, or open office hours",
            "Drop by the studio anytime after 5 p.m. for a cup of Darjeeling tea.",
          ],
          [
            "drop off [Sep / Intrans]",
            "1) Deliver a person/parcel [Sep]  2) Fall asleep [Intrans]  3) Decline (নামিয়ে দেওয়া / ঘুমিয়ে পড়া / কমে যাওয়া)",
            "Travel / Daily Life / Analytics — rides, parcels, naps, or traffic dips",
            "Kabir dropped me off at Debra crossing before traffic dropped off.",
          ],
          [
            "drop out (of) [Intrans / 3-W]",
            "Quit school, a course, or a race before finishing (মাঝপথে পড়াশোনা বা প্রতিযোগিতা ছেড়ে দেওয়া)",
            "Education / Sports / News — leaving an organized program early",
            "Despite financial hurdles, she refused to drop out of college.",
          ],
          [
            "fall apart [Intrans]",
            "Break into pieces OR collapse emotionally/structurally (ভেঙে টুকরো হওয়া / ভেঙে পড়া)",
            "Everyday / Stories / Business — old books, chairs, or poorly tested plans",
            "The century-old binding fell apart, so we scanned every page carefully.",
          ],
          [
            "fall back on [3-W] (+ sth)",
            "Rely on a backup plan when Plan A fails (বিপদে বিকল্প ব্যবস্থার আশ্রয় নেওয়া)",
            "Workplace / Tech / Advice — emergency savings, skills, or offline backups",
            "Always keep local backups to fall back on if the cloud host goes down.",
          ],
          [
            "fall behind (with) [Intrans / 3-W]",
            "Fail to keep pace with deadlines or payments (পিছিয়ে পড়া)",
            "Study / Work / Finance — missing schedule targets",
            "Skipping three drills caused him to fall behind with Stage 5.",
          ],
          [
            "fall out (with) [Intrans / 3-W]",
            "Quarrel and stop being friendly (ঝগড়া করে সম্পর্ক নষ্ট হওয়া)",
            "Everyday / Social — friends, siblings, or business partners",
            "They fell out over a trivial misunderstanding but made up the next day.",
          ],
          [
            "fall through [Intrans]",
            "Fail to happen (deal, plan, trip) (পরিকল্পনা বা চুক্তি ভেস্তে যাওয়া)",
            "Business / Daily Life — plans collapsing at the last stage",
            "Our weekend trip to Digha fell through because of the cyclone warning.",
          ],
          [
            "figure out [Sep] (figure sth out)",
            "Understand or solve after thinking (ভেবেচিন্তে সমাধান বা রহস্য বের করা)",
            "Everyday / Tech / Study — puzzles, bugs, or someone's motive",
            "It took twenty minutes to figure out why the webhook fired twice.",
          ],
          [
            "fill in / fill out [Sep]",
            "Complete a form ('fill in' UK; 'fill out' US) OR substitute for a colleague ('fill in for sb')",
            "Admin / Workplace / Forms — applications, blanks, or covering a shift",
            "Fill out the registration form clearly; Ananya will fill in for me on Friday.",
          ],
          [
            "find out [Sep / + clause]",
            "Discover a hidden fact or piece of information (খুঁজে বের করা / জানতে পারা)",
            "Everyday / Journalism / Tech — learning facts (formal = 'ascertain')",
            "Check the console logs to find out why the OTP request returned 500.",
          ],
          [
            "get across [Sep] (get sth across)",
            "Communicate an idea clearly so others grasp it (নিজের বক্তব্য স্পষ্টভাবে বোঝানো)",
            "Presentations / Teaching / Essays — clarity of communication",
            "Concrete examples get grammar rules across far better than abstract jargon.",
          ],
          [
            "get along / on (with) [Intrans / 3-W]",
            "Have a friendly, harmonious relationship (সুসম্পর্ক বজায় রেখে চলা)",
            "Workplace / Social — teammates, roommates, neighbors",
            "Suman gets along effortlessly with both frontend and backend developers.",
          ],
          [
            "get away with [3-W] (+ sth)",
            "Escape blame or punishment for a wrong/risky act (দোষ করেও পার পেয়ে যাওয়া)",
            "Everyday / News / Tech — skipping checks or breaking rules unpunished",
            "You cannot get away with pushing untested code to production.",
          ],
          [
            "get by (on) [Intrans / 3-W]",
            "Manage to survive with limited money or skill (অল্প আয়ে বা সামান্য দক্ষতায় চালিয়ে নেওয়া)",
            "Daily Life / Languages / Finance — modest budgets or basic language skills",
            "Her spoken Hindi is modest, yet she gets by easily while traveling.",
          ],
          [
            "get over [Insep] (+ sth)",
            "Recover from an illness, shock, or heartbreak (অসুখ বা মানসিক আঘাত কাটিয়ে ওঠা)",
            "Health / Personal / Exams — never split ('get over it', NOT '*get it over'!)",
            "It took Grandpa two weeks to get over the viral fever.",
          ],
          [
            "get rid of [3-W] (+ sth/sb)",
            "Throw away, remove, or free yourself from something unwanted (মুক্তি পাওয়া / দূর করা)",
            "Everyday / Tech / Organizing — clutter, bad habits, or duplicate code",
            "Removing stale listeners helped us get rid of the memory leak.",
          ],
          [
            "get through [Insep / Intrans]",
            "1) Pass an exam  2) Reach someone by phone  3) Finish a pile of work (পরীক্ষায় পাস করা / ফোনে সংযোগ পাওয়া / কাজ শেষ করা)",
            "Exams / Phone / Work — high-yield Indian & UK exam favorite",
            "Riya got through RRB CBT 1 on her very first attempt.",
          ],
          [
            "give away [Sep] (give sth away)",
            "1) Donate/distribute for free  2) Accidentally reveal a secret (বিনামূল্যে বিতরণ করা / গোপন কথা ফাঁস করা)",
            "Charity / Stories / Exams — prizes, clothes, or spoiling a plot twist",
            "The chief guest gave away the prizes—and please don't give away the ending!",
          ],
          [
            "give in (to) [Intrans / 3-W]",
            "Reluctantly surrender or yield to pressure (নতি স্বীকার করা / হার মানা)",
            "Debates / Negotiations / Exams — contrast with 'give up' (= quit an effort/habit)",
            "After hours of debate, the vendor finally gave in to our security terms.",
          ],
          [
            "give off [Sep] (give sth off)",
            "Emit a smell, heat, smoke, or light (গন্ধ, তাপ, ধোঁয়া বা আলো নির্গত করা)",
            "Science / Descriptions / Exams — flowers, engines, chemicals, lamps",
            "Night-blooming shiuli flowers give off a delicate autumn fragrance.",
          ],
          [
            "give up [Sep / Intrans / + V-ing]",
            "Quit a habit/attempt OR stop trying (ত্যাগ করা / হাল ছেড়ে দেওয়া)",
            "Universal (Spoken / Exams) — ALWAYS takes Gerund ('give up smoking')!",
            "He gave up late-night scrolling and never gave up on his goal.",
          ],
          [
            "go ahead [Intrans]",
            "Proceed / start with permission (এগিয়ে যাওয়া / শুরু করা)",
            "Meetings / Approvals / Spoken — granting green lights",
            "The staging checks look clean—go ahead and merge the pull request.",
          ],
          [
            "go off [Intrans]",
            "1) Explode  2) Alarm rings  3) Milk/food spoils  4) Lights go out (বিস্ফোরিত হওয়া / অ্যালার্ম বাজা / খাবার নষ্ট হওয়া / আলো নিভে যাওয়া)",
            "Everyday / News / Exams — 4 classic distinct meanings, all Intransitive!",
            "My alarm went off at 5:30 a.m., right before the milk went off in the heat.",
          ],
          [
            "go on [Intrans / + V-ing / + to-V1]",
            "1) Continue (+ V-ing)  2) Move to next topic (+ to-V1)  3) Happen ('What's going on?')",
            "Universal — watch Gerund vs. Infinitive shift (Lesson 33)!",
            "He went on practicing all evening, then went on to master Conditionals.",
          ],
          [
            "go over [Insep] (+ sth)",
            "Review or examine carefully step by step (খুঁটিয়ে পুনরায় দেখা / ঝালিয়ে নেওয়া)",
            "Study / Code Reviews / Meetings — checking notes, contracts, or diffs",
            "Let's go over the invoice calculations once more before emailing the client.",
          ],
          [
            "go through [Insep] (+ sth)",
            "1) Examine/read thoroughly  2) Experience hardship  3) Be officially approved (ভালোভাবে পড়া / কষ্ট সহ্য করা / অনুমোদিত হওয়া)",
            "Exams / Daily Life / Business — documents, tough phases, or deals",
            "She went through every textbook chapter before her transfer went through.",
          ],
          [
            "grow out of [3-W] (+ sth)",
            "Become too big or mature for clothes/habits (বড় হয়ে পোশাক ছোট হওয়া বা অভ্যাস ছাড়া)",
            "Everyday / Parenting / Personal Growth — shoes, childhood fears",
            "He quickly grew out of his childhood shyness once he started teaching.",
          ],
          [
            "grow up [Intrans]",
            "Develop from a child into an adult (বড় হয়ে ওঠা — মানুষ, কখনো গাছপালা বা ফসল নয়!)",
            "Biographies / Everyday — NEVER use 'grow up' for plants (use 'grow')!",
            "Suman grew up in Sijgeria, surrounded by lush greenery and local literature.",
          ],
          [
            "hand in / hand out / hand over [Sep]",
            "hand in = submit (জমা দেওয়া) · hand out = distribute (বিতরণ করা) · hand over = transfer control (হস্তান্তর করা)",
            "School / Workplace / Leadership — assignments, flyers, or project ownership",
            "Students handed in their papers before the captain handed over the trophy.",
          ],
          [
            "hang on / hang out / hang up [Intrans]",
            "hang on = wait briefly (অপেক্ষা করা) · hang out = relax socially (আড্ডা দেওয়া) · hang up = end a phone call (ফোন কেটে দেওয়া)",
            "Casual Spoken / Phone Calls — everyday conversational fluency",
            "Hang on a second—don't hang up while I fetch the tracking number!",
          ],
          [
            "hold back [Sep / Intrans]",
            "Restrain emotion/progress OR conceal information (আবেগ বা তথ্য চেপে রাখা / আটকে রাখা)",
            "Stories / Feedback / Workplace — tears, honest opinions, or career growth",
            "Don't hold back honest feedback during our retrospective.",
          ],
          [
            "hold on / hold up [Intrans / Sep]",
            "hold on = wait / grip tightly (ধরে থাকা / অপেক্ষা করা) · hold up = delay OR rob at gunpoint [Sep] (দেরি করানো / ডাকাতি করা)",
            "Travel / News / Phone — traffic delays ('held up in traffic')",
            "Sorry I'm late—a level-crossing jam held us up for twenty minutes.",
          ],
        ],
      },
    },
    {
      id: "pv-bank-k-p",
      heading: {
        en: "6. Master Phrasal Verb Dictionary — Part 3 (K–P: Keep, Knock, Lay, Leave, Let, Live, Look, Make, Pass, Pay, Pick, Point, Pull, Put)",
        bn: "৬. সম্পূর্ণ Phrasal Verb অভিধান — খণ্ড ৩ (K–P: অর্থ, কখন, কোথায় ও কীভাবে ব্যবহার করবেন)",
      },
      body: {
        en: "Part 3 covers the highest-scoring exam families—LOOK, MAKE, and PUT—along with workplace staples like LAY OFF, PAY OFF, POINT OUT, and PULL OFF.",
        bn: "এই খণ্ডে পরীক্ষায় সবচেয়ে বেশি আসা LOOK, MAKE ও PUT পরিবারসহ ৩৬টি গুরুত্বপূর্ণ Phrasal Verb-এর পূর্ণ বিবরণ দেওয়া হলো:",
      },
      table: {
        caption: {
          en: "Part 3: 36 High-Frequency Phrasal Verbs (K–P)",
          bn: "খণ্ড ৩: ৩৬টি গুরুত্বপূর্ণ Phrasal Verbs (K–P)",
        },
        headers: [
          { en: "Phrasal Verb & How to Use", bn: "Phrasal Verb ও গঠন (How to Use)" },
          { en: "Meaning (EN / বাংলা)", bn: "অর্থ" },
          { en: "When & Where to Use", bn: "কখন ও কোথায় ব্যবহার করবেন" },
          { en: "Worked Example", bn: "উদাহরণ" },
        ],
        rows: [
          [
            "keep off [Insep] (+ sth)",
            "Stay away from / avoid walking on or eating (দূরে থাকা / এড়িয়ে চলা)",
            "Signs / Health / Advice — grass, sugary snacks, sensitive topics",
            "Please keep off the freshly painted steps until evening.",
          ],
          [
            "keep on [Intrans + V-ing]",
            "Continue persistently or repeatedly (একটানা চালিয়ে যাওয়া)",
            "Everyday / Study — persistence or annoying repeated events",
            "If you keep on practicing fifteen minutes daily, fluency becomes automatic.",
          ],
          [
            "keep up (with) [Intrans / 3-W]",
            "Maintain the same speed, standard, or latest news (তাল মিলিয়ে চলা)",
            "Tech / Study / News — fast-moving frameworks, walkers, or coursework",
            "Reading release notes helps developers keep up with Next.js updates.",
          ],
          [
            "knock out / knock over [Sep]",
            "knock out = render unconscious/eliminate from tournament (অজ্ঞান করা / ছিটকে দেওয়া) · knock over = accidentally tip over (ধাক্কা দিয়ে ফেলে দেওয়া)",
            "Sports / Daily Life — boxing, cups, or exhausting heat",
            "Careful with your elbow—you almost knocked over my teacup!",
          ],
          [
            "lay off [Sep] (lay sb off)",
            "Dismiss employees due to lack of work/budget (ছাঁটাই করা)",
            "Business / News — economic downturns (not firing for misconduct)",
            "The startup avoided laying off any engineers by cutting cloud waste.",
          ],
          [
            "leave out [Sep] (leave sth/sb out)",
            "Omit or exclude from a list or group (বাদ দেওয়া)",
            "Editing / Exams / Social — forgetting a detail or excluding someone",
            "Do not leave out the Irregular Verbs table when exporting the book.",
          ],
          [
            "let down [Sep] (let sb down)",
            "Disappoint someone who trusted you (হতাশ করা / আস্থা ভঙ্গ করা)",
            "Personal / Teamwork — always put pronouns in the middle ('let me down')",
            "Her teammates counted on her, and Ananya never let them down.",
          ],
          [
            "let off [Sep] (let sb/sth off)",
            "1) Excuse from punishment  2) Fire fireworks (ক্ষমা করে ছেড়ে দেওয়া / বাজি ফাটানো)",
            "Daily Life / Legal / Festivals — warnings instead of fines, Diwali crackers",
            "Because it was his first mistake, the officer let him off with a warning.",
          ],
          [
            "live up to [3-W] (+ expectations)",
            "Be as good as promised or expected (প্রত্যাশা পূরণ করা)",
            "Reviews / Formal & Everyday — books, sequels, reputations, promises",
            "The restored museum truly lived up to its glowing reviews.",
          ],
          [
            "look after [Insep] (+ sb/sth)",
            "Take care of / keep safe (দেখাশোনা করা)",
            "Universal (Spoken / Exams) — children, pets, plants, health (NEVER split!)",
            "Our neighbors kindly looked after the balcony plants while we traveled.",
          ],
          [
            "look down on [3-W] (+ sb/sth)",
            "Despise / regard as inferior (তুচ্ছ বা হেয় চোখে দেখা)",
            "Social / Essays / Exams — arrogance or prejudice",
            "A wise mentor never looks down on a beginner's simplest questions.",
          ],
          [
            "look for [Insep] (+ sth/sb)",
            "Search for something lost or needed (খোঁজা)",
            "Universal — contrast 'look for' (search anywhere) vs. 'look up' (search in a dictionary/database)",
            "I am looking for my spare USB cable—have you seen it?",
          ],
          [
            "look forward to [3-W] (+ Noun / V-ing!)",
            "Await something future with pleasure/excitement (আগ্রহভরে অপেক্ষা করা)",
            "Emails / Letters / Exams — #1 Trap: ALWAYS followed by V-ing ('to meeting', NOT '*to meet')!",
            "We look forward to collaborating with your team next quarter.",
          ],
          [
            "look into [Insep] (+ sth)",
            "Investigate a problem, bug, or complaint (তদন্ত বা খতিয়ে দেখা)",
            "Workplace / Support / Exams — formal equivalent = 'investigate'",
            "I will look into the 500 OTP error right after standup.",
          ],
          [
            "look out (for) [Intrans / 3-W]",
            "1) Be careful! ('Look out!')  2) Watch attentively for something (সাবধান হওয়া / সজাগ দৃষ্টি রাখা)",
            "Warnings / Proofreading — sudden danger or spotting exam traps",
            "Look out for double negatives whenever you see 'unless' or 'lest'!",
          ],
          [
            "look over [Sep] (look sth over)",
            "Inspect or read quickly to check quality (দ্রুত চোখ বুলিয়ে যাচাই করা)",
            "Workplace / Study — drafts, contracts, or resumes",
            "Could you look my ATS resume over before I submit it tonight?",
          ],
          [
            "look up [Sep / Intrans]",
            "1) Search info in a reference [Sep]  2) Situation improves [Intrans] (অভিধানে/অনলাইনে খোঁজা / অবস্থার উন্নতি হওয়া)",
            "Study / Tech / Spoken — words, error codes, or brightening prospects",
            "Look the idiom up in Lesson 60—and thankfully, weather is finally looking up.",
          ],
          [
            "look up to [3-W] (+ sb)",
            "Admire and respect deeply (শ্রদ্ধা করা / আদর্শ মানা)",
            "Personal / Essays / Exams — mentors, parents, leaders",
            "Junior developers look up to leads who write clear, patient code reviews.",
          ],
          [
            "make out [Sep] (make sth/sb out)",
            "1) Manage to see/hear/decipher  2) Understand someone (কষ্টে বুঝতে বা পড়তে পারা)",
            "Everyday / Exams — foggy signs, messy handwriting, faint voices",
            "Through the dense fog, I could barely make out the station signboard.",
          ],
          [
            "make up [Sep / Intrans]",
            "1) Invent a story/excuse [Sep]  2) Reconcile [Intrans]  3) Constitute [Insep] (বানিয়ে বলা / মিটমাট করা / গঠন করা)",
            "Universal — polysemous high-yield verb (see Section 8 too!)",
            "Seven stages make up the full syllabus, and Kabir never makes up excuses.",
          ],
          [
            "make up for [3-W] (+ sth)",
            "Compensate for a loss, absence, or mistake (ক্ষতিপূরণ করা / পুষিয়ে দেওয়া)",
            "Workplace / Daily Life / Exams — making amends for delays or errors",
            "Her crisp documentation more than made up for the brief morning delay.",
          ],
          [
            "pass away [Intrans]",
            "Die (polite, gentle euphemism) (মারা যাওয়া / প্রয়াত হওয়া)",
            "Formal / Compassionate / News — respectful alternative to 'die'",
            "The beloved village schoolmaster passed away peacefully at ninety-two.",
          ],
          [
            "pass out [Intrans / Sep]",
            "1) Faint / lose consciousness [Intrans]  2) Distribute papers [Sep] (অজ্ঞান হওয়া / বিতরণ করা)",
            "Health / Classrooms — heatstroke vs. handing out worksheets",
            "Drink plenty of ORS in May so you don't pass out in the midday heat.",
          ],
          [
            "pay back [Sep] (pay sb/sth back)",
            "Return borrowed money OR retaliate (ধার শোধ করা / প্রতিশোধ নেওয়া)",
            "Finance / Everyday — loans, favors ('pay it back')",
            "I will pay you back the ₹500 as soon as the UPI server clears.",
          ],
          [
            "pay off [Intrans / Sep]",
            "1) Yield good results after hard work [Intrans]  2) Clear a debt fully [Sep] (পরিশ্রম সার্থক হওয়া / ঋণ চুকানো)",
            "Motivation / Finance / Essays — very common in IELTS & career stories",
            "Months of disciplined daily drills finally paid off on exam day.",
          ],
          [
            "pick out [Sep] (pick sth/sb out)",
            "Select carefully OR recognize in a crowd (বেছে নেওয়া / ভিড়ের মধ্যে চিনে নেওয়া)",
            "Shopping / Editing / Stories — picking gifts, colors, or key details",
            "She picked out a calm slate-and-blue palette for the study dashboard.",
          ],
          [
            "pick up [Sep / Intrans]",
            "1) Lift  2) Collect by car  3) Learn informally  4) Improve/accelerate (তোলা / গাড়ি করে আনা / সহজে শেখা / গতি বাড়া)",
            "Universal — 4 super-frequent everyday meanings",
            "I'll pick you up at 7 a.m.—notice how quickly sales picked up before Puja!",
          ],
          [
            "point out [Sep] (point sth out)",
            "Draw attention to a specific fact or error (চিহ্নিত করে দেখিয়ে দেওয়া)",
            "Academic / Code Reviews / Discussions — polite way to flag errors or facts",
            "Riya pointed out a subtle edge case in Lesson 43's narration table.",
          ],
          [
            "pull off [Sep] (pull sth off)",
            "Succeed in achieving something difficult (কঠিন কাজ সফলভাবে সম্পন্ন করা)",
            "Spoken / Tech / Sports — impressive achievements under pressure",
            "Shipping all sixty bilingual chapters in one cohesive platform—we pulled it off!",
          ],
          [
            "pull over / pull through [Intrans]",
            "pull over = steer vehicle to roadside (গাড়ি পাশে থামানো) · pull through = recover from severe illness/crisis (বিপদ বা কঠিন অসুখ কাটিয়ে ওঠা)",
            "Driving / Medical / Business Crises — emergencies & recovery",
            "The driver pulled over during the hailstorm; thankfully, the patient pulled through.",
          ],
          [
            "put aside [Sep] (put sth aside)",
            "Save money/time for later OR temporarily ignore differences (সঞ্চয় করা / মতভেদ সরিয়ে রাখা)",
            "Finance / Teamwork / Study — budgeting or prioritizing",
            "Put aside thirty quiet minutes every evening exclusively for active recall.",
          ],
          [
            "put away [Sep] (put sth away)",
            "Return items neatly to their proper place (গুছিয়ে যথাস্থানে রাখা)",
            "Home / Office — books, tools, clothes",
            "Put your notebooks away before the monsoon breeze blows the pages.",
          ],
          [
            "put down [Sep] (put sth/sb down)",
            "1) Write on paper  2) Criticize/belittle  3) Suppress a revolt  4) Place on a surface (লিখে রাখা / হেয় করা / দমন করা / নামিয়ে রাখা)",
            "Everyday / History / Exams — context clarifies immediately",
            "Put down your ideas before they fade, and never put a junior teammate down.",
          ],
          [
            "put off [Sep] (put sth off + V-ing)",
            "1) Postpone to a later time  2) Discourage / make someone lose interest (স্থগিত করা / নিরুৎসাহিত করা)",
            "Workplace / Study / Exams — ALWAYS takes V-ing ('put off revising')",
            "Stop putting off your mock tests—and don't let one tough drill put you off!",
          ],
          [
            "put on / put out [Sep]",
            "put on = wear clothes / gain weight / stage a play (পরা / ওজন বাড়া) · put out = extinguish fire/light / inconvenience (নেভানো / বিব্রত করা)",
            "Everyday / Exams — #1 Trap: 'put OUT a fire' (NEVER '*put off a fire'!)",
            "Put on your raincoat before stepping out, and firefighters swiftly put out the blaze.",
          ],
          [
            "put up [Sep] / put up with [3-W]",
            "put up = accommodate a guest / erect / raise prices (আশ্রয় দেওয়া / টাঙানো) · put up with = tolerate annoyance (সহ্য করা)",
            "Hospitality / Daily Life / Exams — 'put me up for the night' vs. 'put up with noise'",
            "My cousin put me up in Kolkata, though I couldn't put up with the midnight honking.",
          ],
        ],
      },
    },
    {
      id: "pv-bank-r-w",
      heading: {
        en: "7. Master Phrasal Verb Dictionary — Part 4 (R–W: Run, See, Send, Set, Show, Shut, Sign, Sort, Stand, Stick, Take, Tell, Think, Throw, Try, Turn, Use, Watch, Wear, Work, Wrap)",
        bn: "৭. সম্পূর্ণ Phrasal Verb অভিধান — খণ্ড ৪ (R–W: অর্থ, কখন, কোথায় ও কীভাবে ব্যবহার করবেন)",
      },
      body: {
        en: "This final dictionary bank completes our 140+ core repertoire—featuring RUN, SET, STAND, TAKE, TURN, and WORK, plus high-frequency modern workplace verbs like SIGN IN, SORT OUT, and WRAP UP.",
        bn: "শেষ খণ্ডে RUN, SET, STAND, TAKE, TURN, WORK এবং আধুনিক কর্মক্ষেত্রের ৩৮টি অপরিহার্য Phrasal Verb-এর সম্পূর্ণ তালিকা দেওয়া হলো:",
      },
      table: {
        caption: {
          en: "Part 4: 38 High-Frequency Phrasal Verbs (R–W)",
          bn: "খণ্ড ৪: ৩৮টি গুরুত্বপূর্ণ Phrasal Verbs (R–W)",
        },
        headers: [
          { en: "Phrasal Verb & How to Use", bn: "Phrasal Verb ও গঠন (How to Use)" },
          { en: "Meaning (EN / বাংলা)", bn: "অর্থ" },
          { en: "When & Where to Use", bn: "কখন ও কোথায় ব্যবহার করবেন" },
          { en: "Worked Example", bn: "উদাহরণ" },
        ],
        rows: [
          [
            "run across / run into [Insep] (+ sb/sth)",
            "Meet someone unexpectedly OR encounter a problem (হঠাৎ দেখা হওয়া / সমস্যায় পড়া)",
            "Everyday / Tech — 'ran into a friend' or 'ran into a hydration error'",
            "We ran into a tricky TypeScript export error right before the demo.",
          ],
          [
            "run out (of) [Intrans / 3-W]",
            "Exhaust the entire supply of something (সম্পূর্ণ ফুরিয়ে যাওয়া)",
            "Universal (Spoken / Tech / Exams) — time, ink, battery, patience, memory",
            "Our printer ran out of ink halfway through printing the sample pages.",
          ],
          [
            "run over [Sep / Insep]",
            "1) Hit with a vehicle [Sep]  2) Rehearse/review quickly [Insep]  3) Exceed time [Intrans] (গাড়ি চাপা দেওয়া / দ্রুত ঝালিয়ে নেওয়া / সময় পেরিয়ে যাওয়া)",
            "News / Meetings / Rehearsals — very common in office schedules",
            "Let's run over Slide 3 quickly so our presentation doesn't run over.",
          ],
          [
            "see off [Sep] (see sb off)",
            "Go to a station/airport to say goodbye (স্টেশন বা বিমানবন্দরে বিদায় জানাতে যাওয়া)",
            "Travel / Daily Life / Exams — pronoun in middle ('see him off')",
            "The whole family went to Kharagpur station to see Kabir off.",
          ],
          [
            "see through [Sep / Insep]",
            "1) Detect a lie/trick [Insep]  2) Persist until a project finishes [Sep] (ছলনা ধরে ফেলা / শেষ পর্যন্ত চালিয়ে নেওয়া)",
            "Stories / Leadership — 'see through his excuse' vs. 'see the project through'",
            "The teacher immediately saw through his excuse, yet helped him see the essay through.",
          ],
          [
            "send for [Insep] (+ sb/sth)",
            "Summon a doctor/expert OR order goods by post (ডেকে পাঠানো / অর্ডার করে আনানো)",
            "Formal / Stories / Exams — classic board-exam phrasal verb",
            "When Grandma's fever spiked, they immediately sent for the local physician.",
          ],
          [
            "set aside [Sep] (set sth aside)",
            "Reserve money/time OR cancel a legal ruling (আলাদা সরিয়ে রাখা / রায় বাতিল করা)",
            "Finance / Time Management / Law — planning budgets or schedules",
            "Set aside Sunday morning purely for reviewing your weakest drills.",
          ],
          [
            "set in [Intrans]",
            "Begin and look likely to continue (weather/season/fear) (শুরু হয়ে স্থায়ী হওয়া — শীত/বর্ষা)",
            "Weather / Stories / Exams — strictly Intransitive ('winter sets in')",
            "Once December sets in, thick evening mist blankets the fields of Debra.",
          ],
          [
            "set off / set out [Intrans]",
            "Begin a journey ('set out to + V1' = start with an ambitious aim) (যাত্রা শুরু করা / লক্ষ্য নিয়ে শুরু করা)",
            "Travel / Essays / Biographies — trips or long-term missions",
            "We set off at 5 a.m. for Shantiniketan, and he set out to build a bilingual hub.",
          ],
          [
            "set up [Sep] (set sth up)",
            "Establish an organization/system OR arrange equipment (প্রতিষ্ঠা করা / স্থাপন করা)",
            "Tech / Business / Everyday — 2 words as Verb ('set up'); 1 word as Noun ('a setup')!",
            "Suman set up a clean MongoDB Atlas cluster and automated CI checks.",
          ],
          [
            "show off [Intrans / Sep]",
            "Boast or display wealth/skill to impress others (জাহির করা / লোক দেখানো)",
            "Everyday / Social — usually mildly critical",
            "True masters explain clearly instead of showing off complicated jargon.",
          ],
          [
            "show up [Intrans]",
            "Arrive at an expected place (especially late or unexpectedly) (হাজির হওয়া)",
            "Everyday / Meetings — informal synonym of 'turn up'",
            "Over two hundred villagers showed up for the tree-planting drive.",
          ],
          [
            "shut down [Sep / Intrans]",
            "Close a factory/business permanently OR power off a computer/server (বন্ধ হয়ে যাওয়া / শাট ডাউন করা)",
            "Tech / Business News — servers, apps, mills",
            "Always shut down the test server cleanly to free up port 3000.",
          ],
          [
            "sign in / sign out / sign up (for) [Intrans / 3-W]",
            "Log into/out of an account · register for a course or event (লগ ইন / লগ আউট / নিবন্ধন করা)",
            "Digital / Education / Everyday — apps, portals, workshops",
            "Sign in with your verified email and sign up for Saturday's mock exam.",
          ],
          [
            "sort out [Sep] (sort sth out)",
            "Organize a mess OR resolve a confusing problem (গুছিয়ে নেওয়া / সমস্যার সমাধান করা)",
            "Everyday / Workplace — UK/Indian favorite for fixing issues cleanly",
            "Give me ten minutes to sort out the CSS portal z-index bug.",
          ],
          [
            "stand by [Insep / Intrans]",
            "1) Stay loyal to someone in trouble [Insep]  2) Wait ready to act [Intrans] (বিপদে পাশে দাঁড়ানো / প্রস্তুত থাকা)",
            "Relationships / Aviation / Tech — loyalty or standby mode",
            "True friends stand by you when deadlines collapse and servers crash.",
          ],
          [
            "stand for [Insep] (+ sth)",
            "1) Represent as an abbreviation  2) Support a principle  3) Tolerate (in negatives!) (প্রতীক হওয়া / সমর্থন করা / সহ্য করা)",
            "Acronyms / Ethics / Exams — 'What does CEFR stand for?'",
            "HTML stands for HyperText Markup Language, and we won't stand for sloppy data.",
          ],
          [
            "stand out [Intrans]",
            "Be noticeably better or easily visible (আলাদাভাবে নজর কাড়া / উজ্জ্বল হওয়া)",
            "Resumes / Design / Reviews — positive prominence",
            "Clean typography and bilingual glosses make this grammar hub stand out.",
          ],
          [
            "stick to [Insep] (+ sth)",
            "Follow a plan, rule, diet, or topic consistently without drifting (অটল থাকা / লেগে থাকা)",
            "Habits / Essays / Consistency — e.g., keeping UK or US spelling consistent",
            "Pick either British or American spelling and stick to it throughout the essay.",
          ],
          [
            "take after [Insep] (+ sb)",
            "Resemble an older family member in looks or character (মা-বাবার বা গুরুজনের মতো হওয়া)",
            "Family / Exams — strictly Inseparable and NEVER Continuous (*is taking after)!",
            "Riya takes after her grandmother in her love for Rabindra Sangeet.",
          ],
          [
            "take back [Sep] (take sth back)",
            "1) Return a defective item to a shop  2) Retract an unkind remark (ফেরত দেওয়া / কথা ফিরিয়ে নেওয়া)",
            "Shopping / Apologies — pronoun in middle ('take it back')",
            "I spoke hastily earlier—I take back what I said.",
          ],
          [
            "take down [Sep] (take sth down)",
            "1) Write notes dictated/spoken  2) Dismantle a poster/structure/page (লিখে নেওয়া / খুলে নামানো)",
            "Lectures / Tech / Events — taking notes or unpublishing a broken page",
            "Take down the exact error trace before refreshing the browser.",
          ],
          [
            "take in [Sep] (take sth/sb in)",
            "1) Absorb/understand complex info  2) Deceive ('be taken in')  3) Give shelter (আত্মস্থ করা / প্রতারিত করা / আশ্রয় দেওয়া)",
            "Study / Warnings / Exams — often Passive for deception ('Don't be taken in!')",
            "Pause after each table to take in the rules—and never be taken in by fake links.",
          ],
          [
            "take off [Sep / Intrans]",
            "1) Remove clothes [Sep]  2) Plane leaves ground [Intrans]  3) Become suddenly popular [Intrans] (খোলা / উড্ডয়ন করা / দ্রুত সাফল্য পাওয়া)",
            "Universal — watch Separable vs. Intransitive switch!",
            "Take off your wet jacket; our flight took off at 6 a.m., and the app really took off!",
          ],
          [
            "take on [Sep] (take sth/sb on)",
            "1) Accept a responsibility/challenge  2) Hire staff  3) Compete against (দায়িত্ব নেওয়া / নিয়োগ দেওয়া / মোকাবিলা করা)",
            "Workplace / Career / Sports — projects, hiring, or rivals",
            "Don't take on five new repositories until the current release stabilizes.",
          ],
          [
            "take over [Sep / Intrans]",
            "Assume control or leadership from someone else (দায়িত্ব বা নিয়ন্ত্রণ গ্রহণ করা)",
            "Business / Politics / Teams — leadership handoffs or acquisitions",
            "Ananya took over the frontend review while Suman led the backend patch.",
          ],
          [
            "take up [Sep] (take sth up)",
            "1) Start a new hobby/profession  2) Occupy space or time (নতুন শখ/কাজ শুরু করা / জায়গা বা সময় নেওয়া)",
            "Hobbies / Time Management / Exams — chess, cycling, or large files",
            "He took up Bengali poetry in college, and high-res screenshots take up too much space.",
          ],
          [
            "tell off [Sep] (tell sb off)",
            "Scold someone angrily for doing wrong (বকুনি দেওয়া)",
            "Everyday UK & Indian English — parents, teachers, strict coaches",
            "The librarian told the boys off for chatting loudly in the reading hall.",
          ],
          [
            "tell upon [Insep] (+ health/nerves)",
            "Have a harmful, exhausting effect over time (ক্ষতিকর প্রভাব ফেলা)",
            "Formal / Literary / Board Exams — classic WBBSE/WBCHSE & SSC exam item!",
            "Continuous sleepless nights began to tell upon his concentration.",
          ],
          [
            "think over [Sep] (think sth over)",
            "Consider a decision carefully before answering (ভালোভাবে ভেবে দেখা)",
            "Career / Advice — pronoun in middle ('think it over')",
            "Do not rush—take the weekend to think the remote offer over.",
          ],
          [
            "throw away [Sep] (throw sth away)",
            "Discard trash OR waste a golden opportunity (ফেলে দেওয়া / সুযোগ নষ্ট করা)",
            "Everyday / Advice — physical waste or squandered chances",
            "Never throw away months of steady preparation by panicking on exam day.",
          ],
          [
            "try on / try out [Sep]",
            "try on = wear clothes to test fit (পোশাক পরে দেখা) · try out = test a tool/method/idea (পরীক্ষা করে দেখা)",
            "Shopping / Tech / Everyday — garments vs. software/recipes",
            "Try on the jacket for size, and try out the new PDF Book Exporter in Chrome.",
          ],
          [
            "turn down [Sep] (turn sth down)",
            "1) Reject an offer/request  2) Lower volume or heat (প্রত্যাখ্যান করা / আওয়াজ বা তাপ কমানো)",
            "Career / Everyday / Exams — formal equivalent = 'reject / decline'",
            "She turned down an on-site role to keep leading her remote team—and please turn the TV down.",
          ],
          [
            "turn into [Insep] (+ sth)",
            "Transform completely into something else (সম্পূর্ণ রূপান্তরিত হওয়া)",
            "Stories / Science / Essays — caterpillars, startups, or weather shifts",
            "A small weekend side project turned into a 60-lesson bilingual academy.",
          ],
          [
            "turn out [Intrans / + to-V1]",
            "1) Prove to be in the end  2) Attend an event  3) Produce [Sep] (শেষে প্রমাণিত হওয়া / উপস্থিত হওয়া)",
            "Universal — 'turn out to be...' is one of English's smoothest C1 verbs!",
            "The mysterious 500 error turned out to be a missing environment variable.",
          ],
          [
            "turn up [Intrans / Sep]",
            "1) Arrive unexpectedly / be found [Intrans]  2) Increase volume/heat [Sep] (হাজির হওয়া / খুঁজে পাওয়া / আওয়াজ বাড়ানো)",
            "Everyday / Spoken — lost keys, guests, or speakers",
            "My missing notebook finally turned up under a stack of exam papers.",
          ],
          [
            "use up [Sep] / watch out (for) [Intrans / 3-W] / wear out [Sep / Intrans]",
            "use up = consume 100% (সম্পূর্ণ খরচ করা) · watch out = stay alert (সতর্ক থাকা) · wear out = exhaust / ruin by overuse (জীর্ণ বা ক্লান্ত হয়ে পড়া)",
            "Everyday / Tech / Health — battery/quota, hazards, shoes/energy",
            "Streaming video used up my data, and walking ten kilometers wore my sandals out.",
          ],
          [
            "work out [Intrans / Sep] / wrap up [Sep / Intrans]",
            "work out = exercise / solve / succeed (ব্যায়াম করা / সমাধান করা / সফল হওয়া) · wrap up = conclude neatly (সুন্দরভাবে শেষ করা)",
            "Fitness / Problem-Solving / Meetings — closing sessions or calculating totals",
            "Once we worked out the paging CSS, we wrapped up the meeting right on time.",
          ],
        ],
      },
    },
    {
      id: "multi-meaning-phrasal-verbs",
      heading: {
        en: "8. Same Phrasal Verb, Multiple Meanings (Polysemy Mastery)",
        bn: "৮. একই Phrasal Verb-এর একাধিক ভিন্ন অর্থ (প্রসঙ্গ অনুযায়ী চেনার উপায়)",
      },
      body: {
        en: "One reason phrasal verbs surprise intermediate learners is that ONE phrasal verb often carries 3 or 4 completely unrelated meanings—and can even switch between Intransitive and Transitive Separable! Context always tells you which meaning is active.",
        bn: "একই Phrasal Verb প্রসঙ্গভেদে ৩-৪টি সম্পূর্ণ আলাদা অর্থ দিতে পারে—এমনকি একই শব্দ এক অর্থে অকর্মক এবং অন্য অর্থে সকর্মক হতে পারে! নিচের ৬টি বহুমুখী Phrasal Verb এক নজরে তুলনা করুন:",
      },
      table: {
        caption: {
          en: "6 High-Frequency Polysemous Phrasal Verbs",
          bn: "একাধিক অর্থবহ ৬টি অত্যন্ত গুরুত্বপূর্ণ Phrasal Verb",
        },
        headers: [
          { en: "Phrasal Verb", bn: "Phrasal Verb" },
          { en: "Distinct Meanings in Context", bn: "প্রসঙ্গভেদে আলাদা অর্থ ও উদাহরণ" },
        ],
        rows: [
          [
            "take off",
            "1) Remove clothing [Sep]: 'Take off your wet coat.'  2) Plane departing [Intrans]: 'The flight took off on time.'  3) Sudden rapid success [Intrans]: 'Her indie app really took off!'  4) Take leave from work [Sep]: 'I took Friday off.'",
          ],
          [
            "make up",
            "1) Invent a story/excuse [Sep]: 'Don't make up excuses.'  2) Reconcile after an argument [Intrans]: 'They argued, then quickly made up.'  3) Constitute/form [Insep]: 'Stage 3 makes up ten lessons.'  4) Apply cosmetics [Sep]: 'The actor made up her face.'",
          ],
          [
            "work out",
            "1) Exercise [Intrans]: 'He works out every morning.'  2) Solve/calculate [Sep]: 'Can you work out the total?'  3) Succeed/turn out well [Intrans]: 'Don't worry—everything will work out.'",
          ],
          [
            "pick up",
            "1) Lift from floor [Sep]: 'Pick up the keys.'  2) Collect someone by vehicle [Sep]: 'I'll pick you up at the station.'  3) Learn informally [Sep]: 'She picked up Bengali quickly.'  4) Improve/accelerate [Intrans]: 'Sales picked up before Puja.'",
          ],
          [
            "break down",
            "1) Machine/vehicle stops working [Intrans]: 'The bus broke down.'  2) Lose emotional control [Intrans]: 'He broke down in tears.'  3) Divide into smaller parts [Sep]: 'Let's break the problem down into steps.'  4) Talks fail [Intrans]: 'Negotiations broke down.'",
          ],
          [
            "put out",
            "1) Extinguish fire/light [Sep]: 'Firefighters put out the blaze.'  2) Inconvenience someone [Sep]: 'I hope my late arrival didn't put you out.'  3) Publish/release [Sep]: 'The board put out a revised schedule.'",
          ],
        ],
      },
    },
    {
      id: "formal-single-word-equivalents",
      heading: {
        en: "9. Register Mastery: Everyday Phrasal Verbs vs. Formal Single-Word Verbs",
        bn: "৯. শৈলী ও মান নির্বাচন: দৈনন্দিন Phrasal Verb বনাম আনুষ্ঠানিক এক-শব্দের প্রতিশব্দ",
      },
      body: {
        en: "Phrasal verbs make spoken English, emails, and stories lively and natural—saying 'extinguish the candle' to a friend sounds stiff, whereas 'blow out / put out the candle' sounds effortless. Conversely, in academic essays, formal reports, and IELTS Writing Task 2, replacing casual phrasal verbs with crisp single-word Latinate verbs elevates your register—and board/competitive exams test these exact 1-to-1 replacements constantly!",
        bn: "কথোপকথন ও গল্পে Phrasal Verb ভাষাকে জীবন্ত করে তোলে, আর একাডেমিক প্রবন্ধ বা অফিশিয়াল রিপোর্টে এর এক-শব্দের প্রতিশব্দ (যেমন: put off → postpone) লেখাকে অনেক গম্ভীর ও মানসম্মত করে। পরীক্ষায়ও এই প্রতিশব্দ পরিবর্তন বারবার আসে!",
      },
      table: {
        caption: {
          en: "20 Essential Phrasal Verb ↔ Formal Single-Word Pairs",
          bn: "২০টি গুরুত্বপূর্ণ Phrasal Verb ↔ আনুষ্ঠানিক এক-শব্দের প্রতিশব্দ",
        },
        headers: [
          { en: "Phrasal Verb (Everyday)", bn: "Phrasal Verb (প্রাত্যহিক)" },
          { en: "Formal Single Verb", bn: "আনুষ্ঠানিক প্রতিশব্দ" },
          { en: "Phrasal Verb (Everyday)", bn: "Phrasal Verb (প্রাত্যহিক)" },
          { en: "Formal Single Verb", bn: "আনুষ্ঠানিক প্রতিশব্দ" },
        ],
        rows: [
          ["put off", "postpone / defer", "call off", "cancel"],
          ["put out", "extinguish", "put up with", "tolerate / endure"],
          ["look into", "investigate / examine", "look after", "care for / tend"],
          ["come across", "encounter / discover", "come up with", "devise / propose"],
          ["turn down", "reject / decline", "bring about", "cause / trigger"],
          ["give up", "abandon / quit", "go through", "examine / undergo"],
          ["find out", "discover / ascertain", "carry out", "conduct / execute"],
          ["cut down on", "reduce / curtail", "make up for", "compensate for"],
          ["do away with", "abolish / eliminate", "leave out", "omit / exclude"],
          ["set up", "establish / configure", "turn up / show up", "arrive / appear"],
        ],
      },
    },
    {
      id: "passive-nouns-and-exam-traps",
      heading: {
        en: "10. Passive Voice, Compound Nouns & 6 Classic Phrasal Verb Traps",
        bn: "১০. Passive Voice-এ Particle-এর অবস্থান, যৌগিক Noun ও ৬টি বড় পরীক্ষার ফাঁদ",
      },
      body: {
        en: "Three final advanced rules complete your mastery of phrasal verbs: (1) NEVER drop the particle when turning a transitive phrasal verb into the Passive Voice! (2) Recognize phrasal-verb-derived Compound Nouns and Adjectives ('a breakthrough', 'a backup', 'worn-out'). (3) Eliminate the six classic exam confusions below.",
        bn: "শেষে তিনটি উচ্চতর নিয়ম আয়ত্ত করুন: (১) Passive Voice করার সময় কখনোই Phrasal Verb-এর Particle-টি বাদ দেওয়া যাবে না! (২) Phrasal Verb থেকে তৈরি Compound Noun ও Adjective চিনুন। (৩) নিচের ৬টি ক্লাসিক ফাঁদ চিরতরে দূর করুন।",
      },
      examples: [
        {
          en: "Passive Voice Rule (KEEP the Particle glued to V3!): Active: 'The board called off the match.' → Passive: 'The match was called OFF by the board.' (NEVER *The match was called by the board!)  |  Active: 'Everyone looks up to her.' → Passive: 'She is looked up to by everyone.'",
          bn: "Passive-এ Particle কখনো বাদ পড়ে না: 'The match was called off.' · 'The child was well looked after.' · 'Such rudeness will not be put up with.'",
        },
        {
          en: "Phrasal Verb → Compound Noun / Adjective: back up (V) → a backup (N) · break through (V) → a breakthrough (N) · set up (V) → a setup (N) · turn out (V) → a large turnout (N) · break down (V) → a breakdown (N) · wear out (V) → worn-out shoes (Adj) · build up (V) → built-up pressure (Adj).",
          bn: "অনেক Phrasal Verb জুড়ে গিয়ে Noun বা Adjective হয়: 'back up your data' (Verb, ২ শব্দ) বনাম 'save a backup' (Noun, ১ শব্দ); 'set up the server' (Verb) বনাম 'clean setup' (Noun)!",
        },
      ],
      table: {
        caption: {
          en: "6 Classic Exam Traps With Phrasal Verbs Repaired",
          bn: "Phrasal Verb-এর ৬টি ক্লাসিক পরীক্ষার ভুল ও সঠিক রূপ",
        },
        headers: [
          { en: "Classic Confusion / Trap", bn: "সাধারণ বিভ্রান্তি / ফাঁদ" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          ["1. put off vs. put out", "*Firefighters put off the fire.", "Firefighters put out the fire. ('put off' = postpone a meeting!)"],
          ["2. look up vs. look up to", "*Students look up their mentor.", "Students look up to their mentor. ('look up' = search a word in a dictionary!)"],
          ["3. cope with vs. keep up with", "*He couldn't cope up with the pace.", "He couldn't cope with the stress. / He couldn't keep up with the pace."],
          ["4. Verb (2 words) vs. Noun (1 word)", "*Please setup the repo and backup it.", "Please set up the repo and back it up. ('setup' & 'backup' are NOUNS!)"],
          ["5. Separating Inseparables", "*She ran him into at the market.", "She ran into him at the market. ('run into' is Inseparable!)"],
          ["6. Forgetting 'of / with / to' in 3-Word Verbs", "*We ran out milk. / *I can't put up this noise.", "We ran out of milk. / I can't put up with this noise."],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l31-q1",
      prompt: {
        en: "Apply the Golden Pronoun Separation Rule: 'Those wet shoes are muddy—please take ___ at the door, and if the ceiling fan is still running, switch ___.'",
        bn: "Pronoun বসানোর সোনালি নিয়ম মেনে সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "off them / off it",
        "them off / it off",
        "them off / off it",
        "off them / it off",
      ],
      correctIndex: 1,
      explanation: {
        en: "Both 'take off' (clothing) and 'switch off' are Separable Phrasal Verbs—so personal pronouns ('them', 'it') MUST sit in the middle: 'take them off', 'switch it off'.",
        bn: "'Take off' এবং 'switch off' উভয়ই Separable Phrasal Verb, তাই Pronoun ('them', 'it') বাধ্যতামূলকভাবে মাঝখানে বসবে ('take them off', 'switch it off')।",
      },
    },
    {
      id: "l31-q2",
      prompt: {
        en: "Distinguish Separable vs. Inseparable with pronouns: 'My aunt is ill, so I am looking ___; meanwhile, here is a rare coin I came ___ in the attic.'",
        bn: "Inseparable Phrasal Verb-এ Pronoun-এর সঠিক অবস্থান বেছে নিন:",
      },
      options: [
        "her after / it across",
        "after her / it across",
        "after her / across it",
        "her after / across it",
      ],
      correctIndex: 2,
      explanation: {
        en: "Both 'look after' (= care for) and 'come across' (= find by chance) are INSEPARABLE—pronouns MUST follow the particle ('look after her', 'came across it').",
        bn: "'Look after' এবং 'come across' উভয়ই অবিভাজ্য (Inseparable), তাই Pronoun সবসময় Particle-এর পরে বসে ('after her', 'across it')।",
      },
    },
    {
      id: "l31-q3",
      prompt: {
        en: "Complete ALL three 3-Word Phrasal Verbs accurately: 'We ran ___ printer paper, yet Kabir came ___ a quick workaround—every junior developer looks ___ him.'",
        bn: "তিনটি ৩-শব্দের Phrasal Verb সঠিকভাবে পূরণ করুন:",
      },
      options: [
        "out from / up to / up with",
        "out of / up with / up to",
        "over of / out with / down to",
        "out of / up to / up with",
      ],
      correctIndex: 1,
      explanation: {
        en: "'run out of' = exhaust supply; 'come up with' = invent an idea/solution; 'look up to' = admire and respect.",
        bn: "ফুরিয়ে যাওয়া = 'run out of', নতুন সমাধান বের করা = 'come up with', এবং শ্রদ্ধা করা = 'look up to'।",
      },
    },
    {
      id: "l31-q4",
      prompt: {
        en: "Master the 'PUT' family: 'Heavy rain forced the club to put ___ the tournament, villagers helped put ___ the hay fire, and nobody should have to put ___ rude behavior.'",
        bn: "'PUT' পরিবারের সঠিক ক্রম বেছে নিন:",
      },
      options: [
        "out / off / up with",
        "off / out / up with",
        "off / out / on with",
        "down / out / up to",
      ],
      correctIndex: 1,
      explanation: {
        en: "'put off' = postpone; 'put out' = extinguish fire; 'put up with' = tolerate.",
        bn: "স্থগিত করা = 'put off', আগুন নেভানো = 'put out', এবং সহ্য করা = 'put up with'।",
      },
    },
    {
      id: "l31-q5",
      prompt: {
        en: "Master the 'CALL' family: 'The cyclone forced authorities to call ___ all ferry services, the emergency calls ___ immediate relief, and we called ___ our mentor yesterday.'",
        bn: "'CALL' পরিবারের সঠিক ক্রম বেছে নিন:",
      },
      options: [
        "for / off / at",
        "off / on / for",
        "off / for / on",
        "out / for / at",
      ],
      correctIndex: 2,
      explanation: {
        en: "'call off' = cancel; 'call for' = require/demand; 'call on' = visit a person ('call at' is for a place).",
        bn: "বাতিল করা = 'call off', প্রয়োজন/দাবি করা = 'call for', এবং ব্যক্তির সাথে দেখা করা = 'call on'।",
      },
    },
    {
      id: "l31-q6",
      prompt: {
        en: "Master the 'BRING' family: 'She was brought ___ by her grandparents, the new curriculum brought ___ dramatic improvements, and the publisher just brought ___ a revised edition.'",
        bn: "'BRING' পরিবারের সঠিক ক্রম বেছে নিন:",
      },
      options: [
        "about / up / out",
        "up / about / out",
        "out / about / up",
        "up / out / about",
      ],
      correctIndex: 1,
      explanation: {
        en: "'bring up' = raise a child; 'bring about' = cause to happen; 'bring out' = publish/release.",
        bn: "লালনপালন করা = 'bring up', ঘটানো = 'bring about', এবং প্রকাশ করা = 'bring out'।",
      },
    },
    {
      id: "l31-q7",
      prompt: {
        en: "Contrast 'TAKE' & 'TURN' accurately: 'Riya takes ___ her mother in patience, she turned ___ a higher-paying job to build her own platform, and surprisingly over 300 guests turned ___ at the launch.'",
        bn: "'TAKE' এবং 'TURN'-এর সঠিক ক্রম বেছে নিন:",
      },
      options: [
        "over / off / out",
        "after / down / up",
        "after / off / up",
        "up / down / in",
      ],
      correctIndex: 1,
      explanation: {
        en: "'take after' = resemble an older relative; 'turn down' = reject; 'turn up' = arrive/appear.",
        bn: "বাবা-মায়ের মতো হওয়া = 'take after', প্রত্যাখ্যান করা = 'turn down', এবং হাজির হওয়া = 'turn up'।",
      },
    },
    {
      id: "l31-q8",
      prompt: {
        en: "Master the 'FALL' & 'GET' families: 'Our picnic plans fell ___ due to rain, it took him a week to get ___ the flu, and you should keep local backups to fall ___ if the server crashes.'",
        bn: "'FALL' এবং 'GET' পরিবারের সঠিক ক্রম বেছে নিন:",
      },
      options: [
        "apart / through / out with",
        "through / over / back on",
        "behind / over / back on",
        "through / across / out of",
      ],
      correctIndex: 1,
      explanation: {
        en: "'fall through' = plan fails to happen; 'get over' = recover from illness; 'fall back on' = rely on a backup plan.",
        bn: "পরিকল্পনা ভেস্তে যাওয়া = 'fall through', অসুখ কাটিয়ে ওঠা = 'get over', এবং বিকল্পের আশ্রয় নেওয়া = 'fall back on'।",
      },
    },
    {
      id: "l31-q9",
      prompt: {
        en: "Replace the three bracketed phrasal verbs with their exact FORMAL single-word equivalents: 'The committee will [look into] the complaint, [carry out] an audit, and [do away with] outdated rules.'",
        bn: "ব্র্যাকেটের তিনটি Phrasal Verb-এর সঠিক আনুষ্ঠানিক (Formal) প্রতিশব্দ ক্রম কোনটি?",
      },
      options: [
        "cancel / postpone / tolerate",
        "investigate / conduct / abolish",
        "discover / resemble / extinguish",
        "investigate / reject / abandon",
      ],
      correctIndex: 1,
      explanation: {
        en: "'look into' = investigate; 'carry out' = conduct/execute; 'do away with' = abolish/eliminate.",
        bn: "'look into' = investigate, 'carry out' = conduct, এবং 'do away with' = abolish।",
      },
    },
    {
      id: "l31-q10",
      prompt: {
        en: "Master 'BEAR', 'TELL' & 'SEND' exam classics: 'Please bear ___ us during maintenance, overwork began to tell ___ his health, and they immediately sent ___ a doctor.'",
        bn: "পরীক্ষার ক্লাসিক Phrasal Verb-এর সঠিক ক্রম বেছে নিন:",
      },
      options: [
        "on / off / out",
        "with / upon / for",
        "with / over / to",
        "up / upon / for",
      ],
      correctIndex: 1,
      explanation: {
        en: "'bear with' = be patient with; 'tell upon' = harm/affect negatively; 'send for' = summon someone.",
        bn: "ধৈর্য ধরা = 'bear with', ক্ষতিকর প্রভাব ফেলা = 'tell upon', এবং ডেকে পাঠানো = 'send for'।",
      },
    },
    {
      id: "l31-q11",
      prompt: {
        en: "Transform into the Passive Voice accurately: 'The local club looked after the injured stray dog and put off the annual picnic.'",
        bn: "সঠিক Passive Voice-এ রূপান্তর করুন:",
      },
      options: [
        "The injured stray dog was looked by the local club, and the annual picnic was put.",
        "The injured stray dog was looked after by the local club, and the annual picnic was put off.",
        "The injured stray dog was after looked by the local club, and the annual picnic was off put.",
        "The injured stray dog looked after by the local club, and the annual picnic put off.",
      ],
      correctIndex: 1,
      explanation: {
        en: "In Passive Voice, the particle MUST stay directly attached after V3 ('was looked after', 'was put off')—never drop or invert it!",
        bn: "Passive Voice-এ Phrasal Verb-এর Particle কখনো বাদ পড়ে না—সবসময় V3-এর ঠিক পরে বসে ('was looked after', 'was put off')।",
      },
    },
    {
      id: "l31-q12",
      prompt: {
        en: "Spot the ONLY sentence completely free of Verb-vs-Noun ('set up / setup', 'back up / backup') and Phrasal Verb errors:",
        bn: "নিচের কোন বাক্যটিতে Verb-Noun বানান ও Phrasal Verb-এর কোনো ভুল নেই?",
      },
      options: [
        "Please setup the new staging server and backup it before you sign off.",
        "I look forward to meet you after we sort out it and live up with expectations.",
        "Please set up the staging server, back up the database, and keep a clean backup ready before the demo.",
        "We need to cope up with the latest update because the old tool broke it down yesterday.",
      ],
      correctIndex: 2,
      explanation: {
        en: "Use two words for verbs ('set up', 'back up') and one word for the noun ('a clean backup'). Notice also: 'look forward to meeting', 'sort it out', 'live up to', 'cope with', and intransitive 'broke down'.",
        bn: "Verb হিসেবে দুটি শব্দ ('set up', 'back up') এবং Noun হিসেবে এক শব্দ ('backup')—তিনটিই সম্পূর্ণ নিখুঁত।",
      },
    },
  ],
};
