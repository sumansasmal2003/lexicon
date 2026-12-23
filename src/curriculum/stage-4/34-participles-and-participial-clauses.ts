import { LessonContent } from "../types";

export const lesson34: LessonContent = {
  number: "34",
  slug: "participles-and-participle-clauses",
  stage: "stage-4",
  cefr: "B1–C1",
  readTime: "28 min read",
  title: {
    en: "Participles & Participial Clauses",
    bn: "Participle ও Participial Clause (কৃদন্ত বিশেষণ ও সংক্ষিপ্ত বাক্যাংশ)",
  },
  subtitle: {
    en: "Master all three English Participles—Present, Past, and Perfect—along with -ing vs. -ed adjective contrasts, Gerund vs. Present Participle tests, Reduced Relative & Adverbial clauses, Dangling Participle repairs, and Nominative Absolutes.",
    bn: "ইংরেজি ৩ প্রকার Participle সম্পূর্ণ আয়ত্ত করুন—Present, Past ও Perfect Participle, -ing বনাম -ed Adjective পার্থক্য, Gerund বনাম Present Participle পরীক্ষা, সংক্ষিপ্ত ক্লজ, Dangling Participle সংশোধন এবং Nominative Absolute-সহ।",
  },
  sections: [
    {
      id: "what-is-a-participle-and-three-types",
      heading: {
        en: "1. What Is a Participle? The Verbal Adjective & All 3 Types",
        bn: "১. Participle কী? Verb ও Adjective-এর দ্বৈত রূপ (৩ প্রকার Participle)",
      },
      body: {
        en: "A Participle is a Non-Finite verb form with a DUAL nature: it is born from a VERB (so it can still take an object or an adverb) yet behaves like an ADJECTIVE (describing a noun) or builds continuous/perfect tenses and passive voice. Remember the clean family map of Non-Finite Verbs: Infinitive = to + V1, Gerund = Verbal NOUN, Participle = Verbal ADJECTIVE!",
        bn: "Participle হলো এমন একটি Non-Finite Verb যার দ্বৈত চরিত্র আছে: এটি Verb থেকে জন্মেছে (তাই Object বা Adverb নিতে পারে), অথচ বাক্যে এটি Adjective-এর মতো কোনো Noun-কে বর্ণনা করে (অথবা Tense ও Passive Voice গঠন করে)। সংক্ষেপে: Gerund = Verbal Noun, আর Participle = Verbal Adjective!",
      },
      formula: "Present Participle: V-ing (Active / Ongoing)   |   Past Participle: V3 (Passive / Completed)   |   Perfect Participle: Having + V3 (Active Earlier) / Having been + V3 (Passive Earlier)",
      table: {
        caption: {
          en: "All 3 Types of Participles (Active, Passive & Negative Forms)",
          bn: "৩ প্রকার Participle-এর সম্পূর্ণ গঠন (Active, Passive ও না-বাচক)",
        },
        headers: [
          { en: "Type", bn: "প্রকারভেদ" },
          { en: "Active & Passive Formulas", bn: "Active ও Passive গঠন" },
          { en: "Core Meaning & Examples", bn: "মূল অর্থ ও উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Present Participle", bn: "১. Present Participle" },
            "Active: V-ing  |  Passive: being + V3  |  Neg: not + V-ing",
            "Active doer or simultaneous/immediate action: 'a barking dog' · 'Hearing the whistle, passengers hurried.' · 'Being repaired right now, the bridge is closed.'",
          ],
          [
            { en: "2. Past Participle", bn: "২. Past Participle" },
            "V3 (always PASSIVE for transitive verbs; completed state for a few intransitives like 'fallen / faded / retired')",
            "Passive receiver or finished state: 'a broken teacup' · 'Written in 1910, Gitanjali won the Nobel Prize.' · 'fallen leaves' · 'a retired professor'",
          ],
          [
            { en: "3. Perfect Participle", bn: "৩. Perfect Participle" },
            "Active: having + V3  |  Passive: having been + V3  |  Neg: not having + V3",
            "Emphasizes that Event 1 FINISHED COMPLETELY BEFORE Event 2 began: 'Having saved a backup, Suman ran the migration.' · 'Having been warned twice, he slowed down.'",
          ],
        ],
      },
      note: {
        en: "Negation Rule: Just like Gerunds and Infinitives, ALWAYS place 'not' directly BEFORE the participle ('Not knowing the route, we asked a shopkeeper.' · 'Not having received the OTP, she retried.')—NEVER '*Knowing not' or '*Having not received'!",
        bn: "না-বাচক নিয়ম: Participle-কে না-বাচক করতে সবসময় Participle-এর ঠিক আগে 'not' বসাতে হয় ('Not knowing...', 'Not having finished...')।",
      },
    },
    {
      id: "participial-adjectives-ing-vs-ed",
      heading: {
        en: "2. Participial Adjectives: '-ing' (Cause) vs. '-ed' (Feeling) & Classic Attributive Forms",
        bn: "২. Participial Adjective: '-ing' (কারণ) বনাম '-ed' (অনুভূতি) এবং বিশেষ রূপভেদ",
      },
      body: {
        en: "Emotion and state verbs produce pairs of adjectives that learners constantly swap by mistake ('bored' vs. 'boring'). One razor-sharp rule solves every single pair: '-ing' describes the SOURCE that CAUSES the feeling (active), while '-ed' describes the PERSON/ANIMAL who EXPERIENCES the feeling (passive)! Notice also five classic verbs whose older '-en' participle form is used BEFORE a noun ('a sunken ship', 'molten lava').",
        bn: "অনুভূতিবাচক Verb থেকে তৈরি '-ing' এবং '-ed' Adjective নিয়ে শিক্ষার্থীরা প্রায়ই ভুল করেন। সহজ সূত্রটি মনে রাখুন: যে ব্যক্তি বা বস্তু অনুভূতিটি 'তৈরি করে' (কারণ) তাতে '-ing' বসে, আর যে ব্যক্তি সেই অনুভূতিটি 'অনুভব করে' তাতে '-ed' বসে!",
      },
      formula: "V-ing Adjective = CAUSES the feeling ('The lecture was fascinating.')   ||   V3 (-ed) Adjective = FEELS the emotion ('The students were fascinated.')",
      table: {
        caption: {
          en: "High-Frequency '-ing' vs. '-ed' Adjectives & Special Attributive '-en' Forms",
          bn: "প্রধান '-ing' বনাম '-ed' জোড়া এবং বিশেষ Attributive '-en' রূপ",
        },
        headers: [
          { en: "Category", bn: "শ্রেণি" },
          { en: "Active Cause (-ing) vs. Experienced Feeling (-ed)", bn: "কারণ (-ing) বনাম অনুভূতি (-ed)" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Core Emotion Pairs", bn: "১. মূল অনুভূতি জোড়া" },
            "boring / bored · tiring / tired · exhausting / exhausted · confusing / confused · frustrating / frustrated · surprising / surprised · exciting / excited · frightening / frightened",
            "The ten-hour shift was exhausting, so Kabir felt completely exhausted. · The riddle looked confusing, leaving everyone confused.",
          ],
          [
            { en: "2. People Can Be '-ing' Too!", bn: "২. মানুষও '-ing' হতে পারে!" },
            "NEVER think '-ing = things, -ed = people'! A person who CAUSES boredom or fascination takes '-ing'!",
            "'He is bored' (= he feels dull)  VS.  'He is boring' (= he makes OTHER people feel dull!). · 'Professor Sen is an inspiring speaker.'",
          ],
          [
            { en: "3. Before Noun (Attributive) vs. After Verb (Predicative) Special '-en' Pairs", bn: "৩. Noun-এর আগে বনাম Verb-এর পরে বিশেষ '-en' রূপ" },
            "drunken (before N) / drunk (after V) · sunken (before N) / sunk (after V) · molten (before N) / melted (after V) · shrunken (before N) / shrunk (after V)",
            "a sunken ship (vs. 'The ship has sunk') · molten iron / lava (vs. 'The butter has melted') · a drunken brawl (vs. 'He was drunk') · shrunken wool",
          ],
          [
            { en: "4. Position Shift: Before Noun vs. After Noun", bn: "৪. Noun-এর আগে বনাম পরে বসলে অর্থের সূক্ষ্ম পার্থক্য" },
            "Single participle sits BEFORE noun ('a smiling child'); participle WITH an object/modifier sits AFTER noun ('a child smiling at the camera')!",
            "The stolen bicycle was recovered.  |  The bicycle stolen from Debra market was recovered. (Also: 'the people concerned' = involved vs. 'the concerned parents' = worried!)",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "I am very boring in this rainy afternoon, and the documentary about Sundarbans was so interested!",
          correct: "I am very bored on this rainy afternoon, and the documentary about the Sundarbans was so interesting!",
          explanation: {
            en: "Saying 'I am boring' insults yourself (claiming you make others fall asleep)! Use 'bored' for your feeling and 'interesting' for the documentary causing interest.",
            bn: "'I am boring' মানে 'আমি অন্যদের বিরক্ত করি'! নিজের একঘেয়েমি বোঝাতে 'bored' এবং প্রামাণ্যচিত্রটির গুণ বোঝাতে 'interesting' বসবে।",
          },
        },
      ],
    },
    {
      id: "gerund-vs-present-participle",
      heading: {
        en: "3. The #1 Exam Distinction: Gerund ('V-ing') vs. Present Participle ('V-ing')",
        bn: "৩. পরীক্ষার সবচেয়ে বড় পার্থক্য: Gerund ('V-ing') বনাম Present Participle ('V-ing')",
      },
      body: {
        en: "Both a Gerund and a Present Participle end in '-ing', which makes them look like identical twins on paper. Yet their grammatical DNA is completely different: a Gerund is a NOUN (naming an activity or purpose), while a Present Participle is an ADJECTIVE or VERB helper (describing who is performing an action). Use the three instant diagnostic tests below to tell them apart 100% of the time!",
        bn: "Gerund এবং Present Participle—উভয়ের শেষে '-ing' থাকায় দেখতে হুবহু এক, কিন্তু এদের ব্যাকরণগত কাজ সম্পূর্ণ আলাদা! Gerund কাজ করে Noun হিসেবে, আর Present Participle কাজ করে Adjective বা চলমান ক্রিয়া হিসেবে। নিচের ৩টি সহজ পরীক্ষায় এদের মুহূর্তেই আলাদা করা যায়।",
      },
      table: {
        caption: {
          en: "3 Diagnostic Tests: Gerund vs. Present Participle",
          bn: "Gerund বনাম Present Participle চেনার ৩টি নির্ভুল পরীক্ষা",
        },
        headers: [
          { en: "Test", bn: "পরীক্ষা" },
          { en: "Gerund (Verbal NOUN)", bn: "Gerund (Verbal Noun)" },
          { en: "Present Participle (Verbal ADJECTIVE)", bn: "Present Participle (Verbal Adjective)" },
        ],
        rows: [
          [
            { en: "Test 1: Replace with 'IT / THIS' (Noun Test)", bn: "পরীক্ষা ১: 'IT / THIS' বসিয়ে দেখুন" },
            "Works cleanly! 'Swimming builds stamina.' → 'IT builds stamina.' · 'She enjoys painting.' → 'She enjoys IT.'",
            "Fails completely! 'Swimming across the canal, he spotted a heron.' (*IT across the canal, he spotted... — nonsensical!)",
          ],
          [
            { en: "Test 2: Compound Noun Test ('FOR + V-ing' vs. 'WHO/WHICH IS + V-ing')", bn: "পরীক্ষা ২: Noun-এর আগে 'FOR' বনাম 'WHO/WHICH IS'" },
            "'a walking stick' = a stick FOR walking (Purpose → GERUND!) · 'a sleeping bag' = bag FOR sleeping · 'a waiting room' = room FOR waiting · 'a dining table'",
            "'a walking child' = a child WHO IS walking (Action → PARTICIPLE!) · 'a sleeping baby' = baby WHO IS sleeping · 'a rolling stone' · 'running water'",
          ],
          [
            { en: "Test 3: After 'Be' (Identity '=' vs. Ongoing Action)", bn: "পরীক্ষা ৩: 'Be'-এর পরে পরিচয় (=) বনাম চলমান কাজ" },
            "'Her favorite hobby is gardening.' (Hobby = gardening → GERUND!)",
            "'She is gardening in the backyard.' (Ongoing continuous action → PARTICIPLE!)",
          ],
        ],
      },
      examples: [
        {
          en: "Classic Pair — Stress & Meaning Shift: 'a FLYING machine' (= a machine FOR flying → Gerund, stress on FLYING)  VS.  'a flying BIRD' (= a bird that IS flying → Present Participle, equal/noun stress!).",
          bn: "'a waiting room' (অপেক্ষা করার ঘর — Gerund) বনাম 'a waiting passenger' (অপেক্ষমাণ যাত্রী — Present Participle)।",
        },
      ],
    },
    {
      id: "participial-clauses-all-functions",
      heading: {
        en: "4. Participial Clauses: Turning Wordy Clauses Into Crisp, C1 Sentences",
        bn: "৪. Participial Clause: দীর্ঘ জটিল বাক্যকে সংক্ষিপ্ত ও প্রাঞ্জল করার ৬টি উপায়",
      },
      body: {
        en: "A Participial Clause (Participle Phrase) compresses a full Relative Clause or Adverbial Clause by dropping the relative pronoun/conjunction and auxiliary verb—leaving only a razor-sharp participle! Notice how native writers use Participial Clauses across six clear logical roles.",
        bn: "একটি দীর্ঘ Relative Clause বা Adverbial Clause-কে সংক্ষিপ্ত, গতিশীল ও C1 মানের ইংরেজিতে রূপান্তর করতে Participial Clause ব্যবহৃত হয়। নিচের ৬টি যুক্তিগত ক্ষেত্রে এটি দারুণ কাজ করে:",
      },
      table: {
        caption: {
          en: "All 6 Functions of Participial Clauses (Full Clause → Compact Participial Clause)",
          bn: "Participial Clause-এর ৬টি সম্পূর্ণ ব্যবহার (পূর্ণ ক্লজ থেকে সংক্ষিপ্ত রূপ)",
        },
        headers: [
          { en: "Logical Function", bn: "যুক্তিগত ভূমিকা" },
          { en: "Wordy Full Clause", bn: "দীর্ঘ পূর্ণ ক্লজ" },
          { en: "Crisp Participial Clause", bn: "সংক্ষিপ্ত ও প্রাঞ্জল Participial Clause" },
        ],
        rows: [
          [
            { en: "1. Reduced Relative Clause (Active & Passive)", bn: "১. সংক্ষিপ্ত Relative Clause (Active ও Passive)" },
            "The train which departs at 6 a.m. is fast. · The essay that was written by Riya won first prize.",
            "The train departing at 6 a.m. is fast. · The essay written by Riya won first prize. (Note: Keep 'who/which' for single completed active past actions if ambiguous!)",
          ],
          [
            { en: "2. Simultaneous Actions (Same Time)", bn: "২. একসাথে দুটি চলমান কাজ" },
            "While she listened to Arijit Singh, she sketched the homepage.",
            "Listening to Arijit Singh, she sketched the homepage. (Or: She sketched the homepage, listening to Arijit Singh.)",
          ],
          [
            { en: "3. Immediate vs. Prior Sequence (V-ing vs. Having + V3)", bn: "৩. তাৎক্ষণিক বনাম পূর্ব-সম্পন্ন ধারাবাহিকতা" },
            "Immediate: As soon as he opened the inbox, he saw the alert.  |  Prior Gap: After she had revised all 12 tenses, she took the mock exam.",
            "Immediate (V-ing): Opening the inbox, he saw the alert.  |  Completed First (Having + V3): Having revised all 12 tenses, she took the mock exam.",
          ],
          [
            { en: "4. Cause / Reason ('Because / Since')", bn: "৪. কারণ ('Because / Since')" },
            "Because he felt exhausted, he skipped the late movie. · Because it is located near the coast, Digha stays breezy.",
            "Feeling exhausted, he skipped the late movie. · Located near the coast, Digha stays breezy. (Stative verbs like 'know / feel / be' CAN take V-ing inside reason clauses: 'Knowing the road well, he drove calmly' / 'Being tired, she rested'!)",
          ],
          [
            { en: "5. Condition & Concession (Often Keeping 'If / Unless / Although / When')", bn: "৫. শর্ত ও বৈপরীত্য ('If / Although / When'-সহ)" },
            "If this plant is watered daily, it blooms in winter. · Although he was injured, he completed the marathon.",
            "If watered daily (or: Watered daily), this plant blooms in winter. · Although injured, he completed the marathon. · When editing code, save often.",
          ],
          [
            { en: "6. Trailing Result / Accompanying Detail", bn: "৬. পরবর্তী ফলাফল বা অতিরিক্ত বিবরণ (কমার পরে)" },
            "A sudden gust blew open the window, and as a result it scattered all the papers.",
            "A sudden gust blew open the window, scattering all the papers across the floor.",
          ],
        ],
      },
      note: {
        en: "Awesome Stative Verb Rule: While stative verbs like 'know', 'believe', 'want', and 'be' reject Continuous Tenses (*I am knowing), they FREELY form Reason Participial Clauses! 'Not knowing her address, I emailed her.' · 'Being a careful lead, Suman checked every PR.'",
        bn: "দারুণ ব্যতিক্রম: Stative Verb ('know', 'be', 'understand') Continuous Tense-এ না বসলেও কারণসূচক Participial Clause-এ অনায়াসে বসে ('Knowing the risks, we added a backup.' / 'Being unwell, he stayed home.')।",
      },
    },
    {
      id: "dangling-and-misplaced-participles",
      heading: {
        en: "5. The #1 Writing & Exam Trap: Dangling & Misplaced Participles (The Same-Subject Law)",
        bn: "৫. লেখা ও পরীক্ষার সবচেয়ে বড় ফাঁদ: Dangling ও Misplaced Participle (একই কর্তার সূত্র)",
      },
      body: {
        en: "Here is the MOST IMPORTANT rule in this entire lesson—and a favorite of every competitive exam and essay rubric: Whenever a sentence opens with a Participial Clause, the implied doer/receiver of that opening participle MUST be the EXACT grammatical Subject immediately after the comma! If a different noun lands after the comma, the participle 'dangles' onto the wrong subject—creating hilariously absurd sentences.",
        bn: "এই পাঠের সবচেয়ে গুরুত্বপূর্ণ নিয়ম: কোনো বাক্য যদি Participial Clause দিয়ে শুরু হয়, তবে কমার ঠিক পরে যে Subject-টি বসবে, সেটিই অবশ্যই সেই Participle কাজের প্রকৃত কর্তা (বা কর্ম) হতে হবে! কমার পরে ভুল Subject বসলে তাকে Dangling Participle বলে—যার ফলে বাক্যের অর্থ হাস্যকর ও অশুদ্ধ হয়ে যায়।",
      },
      formula: "GOLDEN LAW:  [Participle Phrase (implied Subject = X)] ,  [X (MUST be the exact Subject here!) + Main Verb ...]",
      table: {
        caption: {
          en: "Classic Dangling Participles & Two Clean Ways to Repair Them",
          bn: "সাধারণ Dangling Participle ভুল এবং সেগুলো সংশোধনের ২টি নির্ভুল উপায়",
        },
        headers: [
          { en: "Dangling Error (Absurd Meaning!)", bn: "Dangling ভুল (হাস্যকর অর্থ!)" },
          { en: "Fix 1: Put the Real Doer Right After the Comma", bn: "সমাধান ১: কমার পরে আসল কর্তা বসান" },
          { en: "Fix 2: Expand Into a Full Clause", bn: "সমাধান ২: পূর্ণ ক্লজে রূপান্তর করুন" },
        ],
        rows: [
          [
            "*Walking along the riverbank, a colorful kingfisher caught my eye. (The kingfisher was NOT walking!)",
            "Walking along the riverbank, I spotted a colorful kingfisher.",
            "While I was walking along the riverbank, a colorful kingfisher caught my eye.",
          ],
          [
            "*Having finished dinner, the dishes were washed promptly. (The dishes did NOT eat dinner!)",
            "Having finished dinner, we washed the dishes promptly.",
            "After we had finished dinner, the dishes were washed promptly.",
          ],
          [
            "*Being a stormy night, we stayed indoors. ('We' are NOT a stormy night! — #1 Exam Trap!)",
            "It being a stormy night, we stayed indoors. (Insert Dummy 'It' — Nominative Absolute!)",
            "Because it was a stormy night, we stayed indoors.",
          ],
          [
            "*Covered in sweet syrup, Kabir happily ate the rosogolla. (Kabir was NOT covered in syrup!)",
            "Kabir happily ate the rosogolla covered in sweet syrup. (Move modifier next to 'rosogolla'!)",
            "Because the rosogolla was covered in sweet syrup, it tasted heavenly.",
          ],
        ],
      },
      examples: [
        {
          en: "Legitimate Exceptions (Fixed Impersonal / Unrelated Participles — 100% CORRECT!): A small set of frozen commentary phrases refer to the SPEAKER rather than the grammatical subject and are NEVER dangling errors: 'Generally speaking', 'Strictly speaking', 'Roughly speaking', 'Judging by / from', 'Considering', 'Taking everything into account', 'Assuming (that)', 'Provided (that)', 'Speaking of'.",
          bn: "বৈধ ব্যতিক্রম (এগুলো Dangling ভুল নয়!): 'Generally speaking', 'Strictly speaking', 'Judging by the clouds', 'Considering his age', 'Taking everything into account'—এই স্থির মন্তব্যগুলো বক্তাকে নির্দেশ করে, তাই এগুলো সম্পূর্ণ শুদ্ধ।",
        },
        {
          en: "Example of a Valid Impersonal Participle: 'Judging by those dark clouds, the match will be delayed.' · 'Strictly speaking, a whale is a mammal, not a fish.'",
          bn: "সঠিক উদাহরণ: 'Judging by those dark clouds, the match will be delayed.' (এখানে মেঘ দেখে অনুমান করছে বক্তা নিজে, ম্যাচ নয়—এটি সম্পূর্ণ বৈধ!)।",
        },
      ],
    },
    {
      id: "nominative-absolute-and-with-clauses",
      heading: {
        en: "6. Different Subjects Allowed! Nominative Absolute & 'With + Noun + Participle'",
        bn: "৬. দুই অংশে ভিন্ন Subject থাকলে: Nominative Absolute ও 'With + Noun + Participle'",
      },
      body: {
        en: "What if the Participial Clause genuinely HAS a different subject from the Main Clause (like 'the sun' setting while 'we' walked home, or 'weather' permitting while 'the match' begins)? Do NOT dangle the participle—simply state the participle's OWN Subject right in front of it! That elegant C1 structure is called a Nominative Absolute (or Absolute Phrase), and its everyday spoken partner is 'With + Noun + Participle'.",
        bn: "যদি Participial Clause এবং Main Clause-এর Subject সত্যিই আলাদা হয় (যেমন সূর্য অস্ত গেল, আর আমরা বাড়ি ফিরলাম), তবে Participle-এর ঠিক আগেই তার নিজের Subject-টি স্পষ্টভাবে বসিয়ে দিন! এই চমৎকার C1 কাঠামোকে Nominative Absolute বলে; আর কথ্য ও সহজ রূপটি হলো 'With + Noun + Participle'।",
      },
      formula: "Formal Absolute: [Subject 1 + Participle (V-ing / V3 / Having + V3)] , [Subject 2 + Main Verb]   ||   Natural Everyday: With + [Subject 1] + [Participle], [Main Clause]",
      table: {
        caption: {
          en: "All 5 Shapes of Nominative Absolute & 'With' Participial Phrases",
          bn: "Nominative Absolute এবং 'With' যুক্ত Participial Phrase-এর ৫টি গঠন",
        },
        headers: [
          { en: "Structure", bn: "গঠন" },
          { en: "Examples", bn: "উদাহরণ" },
          { en: "Equivalent Full Clause", bn: "সমার্থক পূর্ণ ক্লজ" },
        ],
        rows: [
          [
            { en: "1. Subject + Present Participle (Active)", bn: "১. Subject + Present Participle" },
            "Weather permitting, we will hold the tournament on Sunday. · God willing, we shall meet again.",
            "If the weather permits, we will hold the tournament on Sunday.",
          ],
          [
            { en: "2. Subject + Perfect Participle (Completed Earlier)", bn: "২. Subject + Perfect Participle" },
            "The sun having set, the village lanes grew quiet. · The meeting having ended, everyone logged off.",
            "After the sun had set, the village lanes grew quiet.",
          ],
          [
            { en: "3. Subject + Past Participle (Passive)", bn: "৩. Subject + Past Participle (Passive)" },
            "All bugs fixed, the release went live at midnight. · His homework finished, Aarav picked up a comic.",
            "Once all bugs had been fixed, the release went live at midnight.",
          ],
          [
            { en: "4. Dummy 'It' + Being (Weather / Day / Time)", bn: "৪. Dummy 'It' + being (দিন/আবহাওয়া)" },
            "It being a national holiday, all banks remained closed. (Fixes '*Being a holiday, banks remained closed'!)",
            "Because it was a national holiday, all banks remained closed.",
          ],
          [
            { en: "5. Everyday 'With / Without + Object + Participle'", bn: "৫. দৈনন্দিন 'With / Without + Object + Participle'" },
            "With winter approaching, mornings in Debra feel misty. · She listened calmly with her arms folded. · With the server running smoothly, the team celebrated.",
            "Because winter is approaching... · She folded her arms and listened calmly.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Being a hot afternoon, we ordered chilled coconut water, and she sat with her legs crossing.",
          correct: "It being a hot afternoon, we ordered chilled coconut water, and she sat with her legs crossed.",
          explanation: {
            en: "1) Add Dummy 'It' before 'being a hot afternoon' so 'we' are not called a hot afternoon! 2) Legs are crossed by the person (passive state) → Past Participle 'crossed' ('arms folded', 'eyes closed', 'legs crossed').",
            bn: "১) 'Being a hot afternoon'-এর আগে অবশ্যই 'It' বসাতে হবে ('It being a hot afternoon')। ২) 'arms folded / eyes closed / legs crossed'—এগুলো Passive অবস্থা, তাই V3 ('crossed') বসবে।",
          },
        },
      ],
    },
    {
      id: "top-eight-participle-audit",
      heading: {
        en: "7. Top 8 Participle Exam Traps Audit (+ Stage 4 Wrap-Up)",
        bn: "৭. Participle-এর ৮টি সবচেয়ে বড় পরীক্ষার ফাঁদ ও সমাধান",
      },
      body: {
        en: "Use this 8-point checklist to spot every high-frequency participle error in exams and professional writing—wrapping up our complete Stage 4 mastery of Prepositions, Phrasal Verbs, Conjunctions, Interjections, and all Non-Finite Verbs.",
        bn: "অনুশীলনী শুরুর আগে Participle-এর নিচের ৮টি ক্লাসিক ভুল ও তাদের সঠিক রূপ এক নজরে দেখে নিন:",
      },
      table: {
        caption: {
          en: "8 High-Risk Participle Traps Repaired",
          bn: "Participle-এর ৮টি প্রধান ভুল ও সঠিক রূপ",
        },
        headers: [
          { en: "Trap", bn: "ফাঁদ" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          ["1. Dangling '*Being a rainy day'", "*Being a rainy day, I took a rickshaw.", "It being a rainy day, I took a rickshaw."],
          ["2. Dangling Subject Mismatch", "*Driving down NH-16, a peacock crossed the road.", "Driving down NH-16, we saw a peacock cross the road."],
          ["3. Active vs. Passive Reduced Relative", "*The poem writing by Tagore is timeless.", "The poem written by Tagore is timeless."],
          ["4. '-ing' vs. '-ed' Emotion Swap", "*I felt very frustrating after the crash.", "I felt very frustrated after the crash. (The crash was frustrating!)"],
          ["5. Wrong Negative Position", "*Knowing not the answer, he stayed quiet.", "Not knowing the answer, he stayed quiet."],
          ["6. Active Instead of Passive Perfect Participle", "*Having bitten by a mosquito, he got fever.", "Having been bitten by a mosquito, he got fever."],
          ["7. Confusing 'used' / 'folded' / 'closed' After 'With'", "*He meditated with his eyes closing.", "He meditated with his eyes closed."],
          ["8. Treating Impersonal Participles as Errors", "Thinking 'Strictly speaking, this is true' is dangling", "100% VALID! Impersonal phrases ('Strictly speaking', 'Judging by', 'Considering') are legal exceptions."],
        ],
      },
      note: {
        en: "Stage 4 Mastery Achieved! Across Lessons 29–34 you have mastered Time/Place/Movement Prepositions, Appropriate Prepositions, Phrasal Verbs, Conjunctions & Interjections, Infinitives & Gerunds, and Participles & Participial Clauses—the complete connecting and non-finite engine of English.",
        bn: "Stage 4-এর সম্পূর্ণ দক্ষতা অর্জিত হলো! পাঠ ২৯ থেকে ৩৪-এর মধ্যে আপনি Preposition, Phrasal Verb, Conjunction, Interjection এবং সকল Non-Finite Verb নিখুঁতভাবে আয়ত্ত করেছেন।",
      },
    },
  ],
  drill: [
    {
      id: "l34-q1",
      prompt: {
        en: "Master '-ing' vs. '-ed' Participial Adjectives: 'The trek up Sandakphu was ___, leaving all of us completely ___, yet the sunrise over Kanchenjunga looked utterly ___.'",
        bn: "'-ing' বনাম '-ed' Adjective-এর সঠিক ক্রম বেছে নিন: 'The trek up Sandakphu was ___, leaving all of us completely ___, yet the sunrise over Kanchenjunga looked utterly ___.'",
      },
      options: [
        "exhausted / exhausting / fascinated",
        "exhausting / exhausted / fascinating",
        "exhausting / exhausting / fascinated",
        "exhausted / exhausted / fascinating",
      ],
      correctIndex: 1,
      explanation: {
        en: "The trek and sunrise CAUSE the feelings ('exhausting', 'fascinating'), while 'all of us' EXPERIENCE the tiredness ('exhausted').",
        bn: "ট্রেকিং ও সূর্যোদয় অনুভূতি তৈরি করছে ('exhausting', 'fascinating'), আর আমরা ক্লান্তি অনুভব করছি ('exhausted')।",
      },
    },
    {
      id: "l34-q2",
      prompt: {
        en: "Apply the Gerund vs. Present Participle Compound Noun Test: Compare (A) 'a sleeping compartment' and (B) 'a sleeping child'.",
        bn: "(A) 'a sleeping compartment' এবং (B) 'a sleeping child' — এখানে দুটি 'sleeping'-এর ব্যাকরণগত পরিচয় কী?",
      },
      options: [
        "Both are Gerunds",
        "(A) is a Present Participle; (B) is a Gerund",
        "(A) is a Gerund (compartment FOR sleeping); (B) is a Present Participle (child WHO IS sleeping)",
        "Both are Present Participles",
      ],
      correctIndex: 2,
      explanation: {
        en: "A compartment does not sleep—it is FOR sleeping (Purpose = Gerund). A child IS actively sleeping (Action = Present Participle).",
        bn: "কামরাটি ঘুমানোর 'উদ্দেশ্যে' তৈরি (Gerund), কিন্তু শিশুটি নিজেই ঘুমাচ্ছে (Present Participle)।",
      },
    },
    {
      id: "l34-q3",
      prompt: {
        en: "Choose accurately between Perfect Participle (completed earlier) and Past Participle (passive): '___ every edge case beforehand, Riya pushed the update; ___ in clean TypeScript, the module ran without a single error.'",
        bn: "Perfect Participle ও Past Participle-এর সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "Checking / Being written",
        "Having checked / Written",
        "Checked / Having written",
        "Having been checked / Writing",
      ],
      correctIndex: 1,
      explanation: {
        en: "1) Riya actively completed checking BEFORE pushing → Active Perfect Participle ('Having checked'). 2) The module WAS written (passive) → Past Participle ('Written').",
        bn: "১) আপডেট করার আগেই পরীক্ষা সম্পন্ন হয়েছে (Active) → 'Having checked'; ২) মডিউলটি লেখা হয়েছিল (Passive) → 'Written'।",
      },
    },
    {
      id: "l34-q4",
      prompt: {
        en: "Spot the ONLY sentence completely FREE of a Dangling Participle:",
        bn: "নিচের কোন বাক্যটি Dangling Participle-এর ভুল থেকে সম্পূর্ণ মুক্ত?",
      },
      options: [
        "Walking down the wet lane, my umbrella suddenly flipped inside out.",
        "Having finished the mock exam, the celebration began immediately.",
        "Exhausted after the ten-hour train journey, Kabir fell asleep as soon as he reached home.",
        "Looking through the dusty telescope, the lunar crater appeared remarkably sharp.",
      ],
      correctIndex: 2,
      explanation: {
        en: "'Kabir' sits directly after the comma and IS the person who felt exhausted. In the other three, an umbrella cannot walk, a celebration cannot finish an exam, and a crater cannot look through a telescope!",
        bn: "কমার ঠিক পরে 'Kabir' বসেছে, এবং কবিরই ক্লান্ত ছিল। বাকি তিনটি বাক্যে ছাতা হাঁটছে, উদ্‌যাপন পরীক্ষা দিচ্ছে বা গর্ত টেলিস্কোপে দেখছে—যা হাস্যকর Dangling ভুল!",
      },
    },
    {
      id: "l34-q5",
      prompt: {
        en: "Contrast Passive Perfect Participle vs. Active Perfect Participle: '___ twice about the faulty switch, the contractor finally replaced it; ___ the repair, he tested the voltage.'",
        bn: "Passive বনাম Active Perfect Participle-এর সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "Having warned / Having been completed",
        "Having been warned / Having completed",
        "Being warning / Completing",
        "Warned / Having been completed",
      ],
      correctIndex: 1,
      explanation: {
        en: "The contractor RECEIVED the warning earlier (Passive → 'Having been warned') and actively FINISHED the repair (Active → 'Having completed').",
        bn: "কন্ট্রাক্টরকে আগে সতর্ক করা হয়েছিল (Passive → 'Having been warned') এবং সে মেরামত শেষ করেছিল (Active → 'Having completed')।",
      },
    },
    {
      id: "l34-q6",
      prompt: {
        en: "Complete BOTH Reduced Relative Clauses cleanly: 'The passengers ___ on Platform 3 boarded the express ___ by the central depot.'",
        bn: "Active ও Passive সংক্ষিপ্ত Relative Clause-এর সঠিক জোড়া বেছে নিন: 'The passengers ___ on Platform 3 boarded the express ___ by the central depot.'",
      },
      options: [
        "waited / maintained",
        "waiting / maintaining",
        "waiting / maintained",
        "having waited / maintaining",
      ],
      correctIndex: 2,
      explanation: {
        en: "'who were waiting' reduces to Active Present Participle 'waiting'; 'which is maintained' reduces to Passive Past Participle 'maintained'.",
        bn: "'who were waiting' সংক্ষিপ্ত হয়ে 'waiting' (Active) এবং 'which is maintained' সংক্ষিপ্ত হয়ে 'maintained' (Passive) হয়।",
      },
    },
    {
      id: "l34-q7",
      prompt: {
        en: "Apply the Negative Participle placement rule accurately: '___ the local shortcut, the driver took the main highway; ___ any prior alert, the passengers were surprised by the detour.'",
        bn: "না-বাচক Participle-এর সঠিক অবস্থান বেছে নিন:",
      },
      options: [
        "Not knowing / Not having received",
        "Knowing not / Having not received",
        "Not to know / Not receiving",
        "Don't knowing / Didn't receiving",
      ],
      correctIndex: 0,
      explanation: {
        en: "Always place 'not' directly in front of the participle ('Not knowing', 'Not having received').",
        bn: "না-বাচক Participle-এ 'not' সবসময় ঠিক শুরুতে বসে ('Not knowing', 'Not having received')।",
      },
    },
    {
      id: "l34-q8",
      prompt: {
        en: "Master Nominative Absolute Constructions (Different Subjects!): '___, the farmers returned home from the paddy fields; ___, we will hold the poetry reading outdoors.'",
        bn: "দুটি অংশে ভিন্ন Subject থাকায় Nominative Absolute-এর সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "Having set the sun / Weather permits",
        "The sun having set / Weather permitting",
        "Setting the sun / Permitting weather",
        "The sun set / Weather permitted",
      ],
      correctIndex: 1,
      explanation: {
        en: "Place each clause's own subject directly before its participle: 'The sun having set' and 'Weather permitting'.",
        bn: "প্রতিটি Participle-এর আগে তার নিজস্ব Subject বসাতে হয়: 'The sun having set' এবং 'Weather permitting'।",
      },
    },
    {
      id: "l34-q9",
      prompt: {
        en: "Master 'With + Object + Participle' (Passive vs. Active): 'She sat quietly on the terrace with her arms ___ and watched the morning mist lift with the early sun ___ over the fields.'",
        bn: "'With + Object + Participle'-এর সঠিক জোড়া বেছে নিন:",
      },
      options: [
        "folding / shone",
        "folded / shining",
        "folded / shone",
        "folding / shining",
      ],
      correctIndex: 1,
      explanation: {
        en: "Arms are held in a passive folded state → Past Participle 'folded'; the sun actively shines → Present Participle 'shining'.",
        bn: "হাত ভাঁজ করা অবস্থা (Passive) = 'folded', আর সূর্য নিজে কিরণ দিচ্ছে (Active) = 'shining'।",
      },
    },
    {
      id: "l34-q10",
      prompt: {
        en: "Which sentence uses a 100% VALID Impersonal Participle (legitimate exception to the Dangling Rule)?",
        bn: "নিচের কোন বাক্যটিতে Impersonal Participle-এর সম্পূর্ণ বৈধ প্রয়োগ হয়েছে (Dangling ভুল নয়)?",
      },
      options: [
        "Running toward the bus stop, my notebook slipped out of the bag.",
        "Strictly speaking, tomatoes are fruits rather than vegetables.",
        "Having boiled the milk, the tea tasted wonderfully rich.",
        "Opening the window wide, a cool monsoon breeze rushed in.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Fixed speaker-commentary phrases like 'Strictly speaking', 'Generally speaking', 'Judging by', and 'Considering' are universally accepted standard exceptions—not dangling errors.",
        bn: "'Strictly speaking', 'Generally speaking', 'Judging by'—এই স্থির মন্তব্যগুলো বক্তাকে নির্দেশ করে এবং ব্যাকরণগতভাবে সম্পূর্ণ শুদ্ধ।",
      },
    },
    {
      id: "l34-q11",
      prompt: {
        en: "Choose the right special Attributive '-en' Participial Adjectives BEFORE nouns: 'Marine archaeologists located a ___ wooden vessel near the reef, while the artisan poured ___ bronze into the clay mold.'",
        bn: "Noun-এর আগে বসা বিশেষ '-en' Participial Adjective জোড়াটি বেছে নিন:",
      },
      options: [
        "sunk / melted",
        "sunken / molten",
        "sinking / melting",
        "sunk / melting",
      ],
      correctIndex: 1,
      explanation: {
        en: "Before a noun (attributively), standard English prefers 'sunken' ('a sunken vessel') and 'molten' ('molten bronze / lava').",
        bn: "Noun-এর ঠিক আগে (Attributive অবস্থানে) 'sunken' এবং 'molten' ('sunken vessel', 'molten bronze') ব্যবহৃত হয়।",
      },
    },
    {
      id: "l34-q12",
      prompt: {
        en: "Spot the ONLY sentence completely free of Dangling, Voice, and Absolute Phrase errors:",
        bn: "নিচের কোন বাক্যটিতে Participle-এর কোনো ভুল নেই?",
      },
      options: [
        "Being a rainy Sunday, we stayed indoors and played carrom.",
        "It being a humid afternoon, we switched on the fans, whereas the files stored on the backup server remained safe.",
        "Driving too fast on the muddy curve, the bicycle skidded into the ditch.",
        "The letter writing by Tagore in 1912 was preserved inside a glass case.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'It being a humid afternoon' properly supplies Dummy 'It' (Nominative Absolute), and 'files stored on the backup server' properly uses a passive Past Participle. The others dangle 'Being' and 'Driving', or use active 'writing' instead of passive 'written'.",
        bn: "'It being a humid afternoon' (সঠিক Nominative Absolute) এবং 'files stored' (সঠিক Passive Participle)—উভয়ই সম্পূর্ণ নির্ভুল।",
      },
    },
  ],
};
