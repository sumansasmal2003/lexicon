import { LessonContent } from "../types";

export const lesson59: LessonContent = {
  number: "59",
  slug: "register-style-and-hedging",
  stage: "stage-7",
  cefr: "C1–C2",
  readTime: "28 min read",
  title: {
    en: "Register, Style, Tone & Academic Hedging",
    bn: "ভাষার স্তর (Register), শৈলী (Style), সুর (Tone) ও একাডেমিক Hedging",
  },
  subtitle: {
    en: "Control how your English lands with any audience—mastering the 5 Registers, Formal vs. Informal transformations, diplomatic workplace tone, all 5 Academic Hedging tools (avoiding sweeping claims), Plain-English conciseness, and register-clash repairs.",
    bn: "শ্রোতা ও পরিস্থিতি অনুযায়ী ইংরেজির মান ও সুর নিয়ন্ত্রণের সম্পূর্ণ দক্ষতা অর্জন করুন—৫টি Register স্তর, Formal বনাম Informal রূপান্তর, কর্মক্ষেত্রের মার্জিত সুর, একাডেমিক Hedging-এর ৫টি কৌশল, সংক্ষিপ্ত Plain English এবং Register সংঘাত বর্জন।",
  },
  sections: [
    {
      id: "five-registers-of-english",
      heading: {
        en: "1. The 5 Registers of English (Matching Language to Audience & Purpose)",
        bn: "১. ইংরেজির ৫টি Register স্তর (শ্রোতা ও পরিবেশ অনুযায়ী ভাষার নির্বাচন)",
      },
      body: {
        en: "Grammatically correct English can STILL fail if it wears the wrong REGISTER! Calling a hiring manager 'Hey bro' in a cover letter is too casual, while telling a close friend 'Kindly refrain from departing prior to tea' sounds absurdly stiff. Sociolinguistics divides English into FIVE distinct registers—great communicators shift effortlessly among them.",
        bn: "ব্যাকরণ ১০০% শুদ্ধ হলেও পরিবেশের সাথে মানানসই না হলে ভাষা ব্যর্থ হয়! চাকরির আবেদনে বন্ধুসুলভ কথ্য ভাষা যেমন বেমানান, বন্ধুর সাথে আইনি ভাষাও তেমনি হাস্যকর। ইংরেজিতে ভাষার ৫টি স্তর (Register) রয়েছে:",
      },
      table: {
        caption: {
          en: "The 5 Registers of English With Clear Examples",
          bn: "ইংরেজির ৫টি Register স্তর ও উদাহরণ",
        },
        headers: [
          { en: "Register", bn: "স্তর (Register)" },
          { en: "Context / Audience", bn: "প্রসঙ্গ / শ্রোতা" },
          { en: "Same Message Across All 5 Levels", bn: "একই বার্তার ৫টি ভিন্ন রূপ" },
        ],
        rows: [
          ["1. Frozen (Static)", "Laws, treaties, oaths, proverbs, ceremonies (wording never changes)", "'Unauthorized entry onto these premises is strictly prohibited.'"],
          ["2. Formal (Academic / Executive)", "Research papers, IELTS Task 2, cover letters, official reports, legal memos", "'Visitors are requested to remain outside until the safety check concludes.'"],
          ["3. Consultative (Professional Neutral)", "Colleagues, clients, teachers, technical docs, pull-request reviews", "'Could you wait in the lounge while we finish checking the room?'"],
          ["4. Casual (Everyday Friendly)", "Friends, classmates, family chats, personal blogs", "'Hang on outside for a bit—we're just wrapping up in here.'"],
          ["5. Intimate (Private)", "Close family / inner circle (shared shortcuts & private shorthand)", "'Two mins, nearly done!'"],
        ],
      },
    },
    {
      id: "formal-vs-informal-transformation-toolkit",
      heading: {
        en: "2. Formal vs. Informal Style: The 7 Grammatical & Lexical Switches",
        bn: "২. Formal বনাম Informal শৈলী: ৭টি ব্যাকরণগত ও শব্দগত পরিবর্তন",
      },
      body: {
        en: "Switching cleanly between casual speech and formal academic/business prose is not guesswork—it follows seven concrete levers you can toggle on demand.",
        bn: "কথ্য ভাষা থেকে আনুষ্ঠানিক একাডেমিক বা ব্যবসায়িক ইংরেজিতে রূপান্তরের ৭টি সুনির্দিষ্ট নিয়ম নিচে দেখুন:",
      },
      table: {
        caption: {
          en: "7 Concrete Switches From Informal to Formal English",
          bn: "Informal থেকে Formal ইংরেজিতে রূপান্তরের ৭টি চাবিকাঠি",
        },
        headers: [
          { en: "Lever", bn: "পরিবর্তনের ক্ষেত্র" },
          { en: "Informal / Casual", bn: "Informal (কথ্য)" },
          { en: "Formal / Academic", bn: "Formal (আনুষ্ঠানিক)" },
        ],
        rows: [
          ["1. Vocabulary (Single Latinate Verbs)", "find out · look into · put off · get rid of · a lot of · kids · big", "ascertain · investigate · postpone · eliminate · numerous / considerable · children · substantial"],
          ["2. Contractions & Abbreviations", "don't, can't, it's, won't, info, app, TV, etc.", "do not, cannot, it is, will not, information, application, television, and related factors"],
          ["3. Personal vs. Impersonal Voice", "I think you should test the build before you ship it.", "The build should be verified prior to deployment. / Evidence indicates that..."],
          ["4. Direct Questions → Indirect Statements", "Why did attendance drop? Nobody knows.", "The exact cause of the attendance decline remains unclear."],
          ["5. Clause Complexity & Nominalization", "Because traffic grew fast, buses ran late.", "Rapid traffic expansion resulted in frequent transit delays."],
          ["6. Negative Modifiers ('not any / not much')", "They didn't find any errors; there isn't much time.", "They found NO errors; LITTLE time remains."],
          ["7. Exclamations, Slang & Vague Fillers", "Awesome! Totally crazy! Stuff like that! Pretty cool!", "Remarkable / substantial / related elements / highly effective (NO '!' in essays!)"],
        ],
      },
      comparisons: [
        {
          incorrect: "Register Clash (Mixing Formal & Slang!): 'Furthermore, the quarterly audit revealed that the legacy database was totally messed up and kinda slow.'",
          correct: "Furthermore, the quarterly audit revealed that the legacy database was severely fragmented and significantly slower than target benchmarks.",
          explanation: {
            en: "Never pair formal linkers ('Furthermore, revealed') with casual slang ('totally messed up, kinda')—maintain ONE consistent register throughout a paragraph!",
            bn: "'Furthermore'-এর মতো আনুষ্ঠানিক শব্দের পাশে 'totally messed up / kinda'-র মতো কথ্য শব্দ বসালে Register সংঘাত ঘটে। পুরো লেখায় একই মান বজায় রাখুন।",
          },
        },
      ],
    },
    {
      id: "tone-and-diplomatic-softening",
      heading: {
        en: "3. Controlling Tone: Tact, Diplomacy & Constructive Workplace English",
        bn: "৩. Tone (সুর) নিয়ন্ত্রণ: কর্মক্ষেত্র ও ইমেইলে কূটনৈতিক ও মার্জিত ভাষা",
      },
      body: {
        en: "TONE is the emotional attitude your reader feels between the lines—objective, supportive, defensive, condescending, or diplomatic. In code reviews, client emails, and leadership feedback, blunt imperatives ('Fix this bug now! You missed line 14!') trigger defensiveness, whereas diplomatic softening preserves total clarity while building trust.",
        bn: "লেখার ভেতর থেকে পাঠক যে মানসিক সুর বা মনোভাব অনুভব করেন (আত্মবিশ্বাসী, বিনয়ী, নিরপেক্ষ না কি রূঢ়), তা-ই Tone। ক্লায়েন্ট ইমেইল বা কোড রিভিউয়ে সরাসরি আদেশের বদলে নিচের ৫টি মার্জিত কৌশল সম্পর্ক ও পেশাদারিত্ব দুটোই অটুট রাখে:",
      },
      table: {
        caption: {
          en: "5 Diplomatic Softening Techniques for Emails & Reviews",
          bn: "ইমেইল ও কর্মক্ষেত্রে মার্জিত সুর তৈরির ৫টি কৌশল",
        },
        headers: [
          { en: "Softening Tool", bn: "কৌশল" },
          { en: "Blunt / Abrasive Tone", bn: "রূঢ় ও সরাসরি সুর" },
          { en: "Diplomatic & Clear C1 Tone", bn: "মার্জিত ও স্পষ্ট C1 সুর" },
        ],
        rows: [
          ["1. Past Continuous / Modal Distancing", "I want you to revise this section.", "I was wondering if we could revise this section."],
          ["2. Focus on the Issue, Not the Person", "You broke the login route again!", "It looks like the login route encountered a regression after the latest push."],
          ["3. Negative Question Suggestions", "Move this helper to utils.", "Wouldn't it be cleaner to move this helper into utils?"],
          ["4. Softening Bad News ('Unfortunately / I'm afraid')", "We cannot approve your deadline extension.", "Unfortunately, we are unable to extend the deadline this cycle; however, we can trim two optional items."],
          ["5. Replacing 'Why didn't you...' With Forward Focus", "Why didn't you attach the invoice?", "Could you please share the invoice when you have a moment?"],
        ],
      },
    },
    {
      id: "academic-hedging-five-tools",
      heading: {
        en: "4. Academic Hedging (Cautious Language): The Hallmark of C1–C2 Scholars",
        bn: "৪. একাডেমিক Hedging (সতর্ক ও ভারসাম্যপূর্ণ ভাষা): C1–C2 প্রবন্ধের মূল বৈশিষ্ট্য",
      },
      body: {
        en: "Beginners write sweeping, easily disproved absolutes: '*Social media ruins all teenagers' focus*' or '*Remote work always boosts productivity*'. Experienced scholars and IELTS Band 8–9 writers use HEDGING (cautious, qualified language) to state claims with exact precision—claiming ONLY what the evidence truly supports!",
        bn: "অপরিণত লেখায় 'always, never, proves 100%, everyone'-এর মতো চরম ও অতিরঞ্জিত দাবি থাকে, যা সহজেই খণ্ডন করা যায়। কিন্তু C1–C2 গবেষক ও IELTS Band 8–9 লেখকেরা Hedging (সতর্ক ও পরিমিত ভাষা) ব্যবহার করে প্রমাণ যতটুকু সমর্থন করে ঠিক ততটুকুই বলেন!",
      },
      formula: "Sweeping Claim (Vulnerable!): 'X always causes Y.'   →   Hedged Academic Claim (Defensible!): 'Evidence suggests that X tends to contribute to Y in many contexts.'",
      table: {
        caption: {
          en: "All 5 Academic Hedging Toolkits",
          bn: "একাডেমিক Hedging-এর ৫টি প্রধান উপকরণ",
        },
        headers: [
          { en: "Hedging Tool", bn: "Hedging-এর ধরন" },
          { en: "Key Words & Phrases", bn: "মূল শব্দ ও বাক্যাংশ" },
          { en: "Overstated → Hedged Upgrade", bn: "অতিরঞ্জিত → পরিমিত Hedged রূপ" },
        ],
        rows: [
          [
            "1. Cautious Modal Verbs",
            "may, might, could, can (general possibility), would appear to",
            "'Urban noise destroys sleep.' → 'Prolonged urban noise MAY impair sleep quality.'",
          ],
          [
            "2. Hedging Lexical Verbs",
            "suggest, indicate, appear to, seem to, tend to, point to, imply",
            "'This proves that drills work.' → 'These results SUGGEST that daily drills TEND TO strengthen retention.'",
          ],
          [
            "3. Probability Adverbs & Adjectives",
            "likely, unlikely, possible, probable, arguably, potentially, largely, generally, predominantly, relatively",
            "'Bilingual glosses help all learners.' → 'Bilingual glosses are LARGELY beneficial for early-stage learners.'",
          ],
          [
            "4. Qualified Quantifiers & Frequency",
            "many, several, a majority of, a substantial proportion of, frequently, often, in many cases (instead of 'all / every / always / never'!)",
            "'Students always confuse these two tenses.' → 'Students FREQUENTLY confuse these two tenses.'",
          ],
          [
            "5. Impersonal Framing & Limiting Scope",
            "It appears that..., There is evidence to suggest..., In this context..., Within the scope of this study...",
            "'Online tools replace textbooks.' → 'In many contexts, interactive tools appear to complement traditional textbooks.'",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Double/Excessive Hedging (Sounds Timid & Weak!): 'It might possibly seem that perhaps this method could potentially tend to help somewhat.'",
          correct: "This method may help improve retention. (OR: Evidence suggests that this method tends to improve retention.)",
          explanation: {
            en: "Use ONE clean hedge per clause (or two complementary ones at most)—stacking four hedges together makes your argument sound unsure and bloated!",
            bn: "একটি ক্লজে ১টি (বড়জোর ২টি) পরিমিত Hedge ব্যবহার করুন; একগাদা 'might possibly perhaps could' বসালে যুক্তি দুর্বল ও হাস্যকর শোনায়!",
          },
        },
      ],
    },
    {
      id: "plain-english-conciseness-and-clarity",
      heading: {
        en: "5. Style & Conciseness: Formal Does NOT Mean Wordy!",
        bn: "৫. শৈলী ও সংক্ষিপ্ততা: Formal মানেই ভারী বা অকারণ দীর্ঘ বাক্য নয়!",
      },
      body: {
        en: "A classic C1 misconception is that 'formal writing means packing every sentence with bloated multi-word filler.' True executive and C2 prose is BOTH dignified AND razor-concise—cutting empty prepositional padding without sacrificing formality.",
        bn: "অনেকেই ভাবেন বড় বড় শব্দগুচ্ছ বসালেই লেখা ফর্মাল হয়—আসলে সেরা C2 ও এক্সিকিউটিভ ইংরেজি একই সাথে মার্জিত এবং মেদহীন! নিচের অপ্রয়োজনীয় দীর্ঘ বাক্যাংশগুলো এক-শব্দে সংক্ষিপ্ত করুন:",
      },
      table: {
        caption: {
          en: "10 Wordy Filler Phrases → Crisp Formal Equivalents",
          bn: "১০টি দীর্ঘ অপ্রয়োজনীয় বাক্যাংশ → সংক্ষিপ্ত ও মার্জিত রূপ",
        },
        headers: [
          { en: "Wordy Filler (Cut!)", bn: "অকারণ দীর্ঘ (বর্জনীয়)" },
          { en: "Crisp & Still Formal (Keep!)", bn: "সংক্ষিপ্ত ও মার্জিত (সঠিক)" },
          { en: "Wordy Filler (Cut!)", bn: "অকারণ দীর্ঘ (বর্জনীয়)" },
          { en: "Crisp & Still Formal (Keep!)", bn: "সংক্ষিপ্ত ও মার্জিত (সঠিক)" },
        ],
        rows: [
          ["due to the fact that", "because / since", "in order to (most cases)", "to"],
          ["at this point in time", "now / currently", "in the event that", "if"],
          ["has the ability to", "can", "despite the fact that", "although"],
          ["a large number of", "many / numerous", "with regard to / in reference to", "regarding / about"],
          ["in close proximity to", "near", "is of the opinion that", "believes / argues"],
        ],
      },
    },
    {
      id: "top-eight-register-hedging-traps",
      heading: {
        en: "6. Top 8 Register, Style & Academic Hedging Traps Audit",
        bn: "৬. Register, Style ও Hedging-এর ৮টি প্রধান পরীক্ষার ফাঁদ",
      },
      body: {
        en: "Review these eight recurring C1–C2 traps before attempting the practice drill.",
        bn: "অনুশীলনীর আগে নিচের ৮টি ক্লাসিক ভুল ও তাদের সমাধান ঝালিয়ে নিন:",
      },
      table: {
        caption: {
          en: "8 High-Risk Register, Tone & Hedging Mistakes Repaired",
          bn: "Register, Tone ও Hedging-এর ৮টি ভুল ও সঠিক রূপ",
        },
        headers: [
          { en: "Trap", bn: "ফাঁদ" },
          { en: "Wrong", bn: "ভুল" },
          { en: "Right", bn: "সঠিক" },
        ],
        rows: [
          ["1. Register Clash in Essays", "*In conclusion, this policy is totally awesome.", "In conclusion, this policy appears highly effective."],
          ["2. Contractions & 'etc.' in Formal Papers", "*Don't ignore factors like cost, speed, etc.", "Factors such as cost and speed should not be overlooked."],
          ["3. Sweeping Absolutes ('all / always / proves')", "*Screen time always ruins every child's memory.", "Excessive screen time may impair memory in many children."],
          ["4. Excessive Stacked Hedging", "*It could perhaps possibly seem somewhat likely.", "It appears likely. / It may occur."],
          ["5. Over-Stiff Spoken English", "*Kindly cease speaking whilst I consume tea.", "Hold on a second while I finish my tea!"],
          ["6. Accusatory Workplace Emails", "*You failed to send the updated CSV.", "Could you share the updated CSV when convenient?"],
          ["7. Confusing Wordiness With Formality", "*Due to the fact that rain fell, we halted.", "Because rain fell (or: Owing to rainfall), we halted."],
          ["8. Informal 'You' for General People in Essays", "*When you pollute rivers, you harm agriculture.", "When rivers are polluted, regional agriculture suffers."],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l59-q1",
      prompt: {
        en: "Identify the exact REGISTER of: 'Unauthorized reproduction of this document in whole or in part is strictly prohibited by statute.'",
        bn: "বাক্যটির সঠিক Register স্তর কোনটি?",
      },
      options: [
        "Casual",
        "Consultative",
        "Frozen / Formal Legal",
        "Intimate",
      ],
      correctIndex: 2,
      explanation: {
        en: "Fixed legal prohibition wording ('in whole or in part', 'strictly prohibited by statute') belongs to Frozen / Formal Legal register.",
        bn: "আইনি ও স্থির আনুষ্ঠানিক বাক্যগঠন হওয়ায় এটি Frozen / Formal Legal Register।",
      },
    },
    {
      id: "l59-q2",
      prompt: {
        en: "Spot the Register Clash! Which sentence maintains 100% consistent FORMAL academic style?",
        bn: "কোনো Register সংঘাত ছাড়া নিচের কোন বাক্যটি পুরোপুরি Formal একাডেমিক শৈলী বজায় রেখেছে?",
      },
      options: [
        "Furthermore, the survey shows that lots of rural clinics don't have enough stuff.",
        "Moreover, the regional survey indicates that numerous rural clinics face substantial equipment shortages.",
        "Honestly, you can totally tell that rural clinics experience considerable supply deficits!",
        "The survey found out that rural clinics are pretty short on key medical gear, etc.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Moreover', 'indicates', 'numerous', and 'substantial equipment shortages' maintain uniform formal academic register with zero slang, contractions, or 'etc.'.",
        bn: "'Moreover, indicates, numerous, substantial equipment shortages'—পুরো বাক্যেই অভিন্ন আনুষ্ঠানিক একাডেমিক মান বজায় রয়েছে।",
      },
    },
    {
      id: "l59-q3",
      prompt: {
        en: "Rewrite this sweeping, easily disproved claim with balanced ACADEMIC HEDGING: 'Using bilingual notes always guarantees that every student tops English exams.'",
        bn: "অতিরঞ্জিত দাবিটিকে সবচেয়ে ভারসাম্যপূর্ণ ও শক্তিশালী Academic Hedging-এ রূপান্তর করুন:",
      },
      options: [
        "Using bilingual notes might possibly perhaps seem to sort of help some people maybe.",
        "Evidence suggests that bilingual notes often help many learners strengthen comprehension and exam performance.",
        "Bilingual notes prove 100% that students never fail English exams.",
        "Kids definitely crush English exams whenever they check bilingual notes!",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Evidence suggests', 'often', and 'many learners' hedge the claim cleanly without sounding timid or stacked.",
        bn: "'Evidence suggests', 'often' এবং 'many learners'—অতিশয়োক্তি ও অতিরিক্ত দ্বিধা উভয়ই এড়িয়ে নিখুঁত একাডেমিক ভারসাম্য এনেছে।",
      },
    },
    {
      id: "l59-q4",
      prompt: {
        en: "Diagnose the flaw in: 'It might possibly appear that perhaps urban greenery could potentially tend to lower heat somewhat.'",
        bn: "বাক্যটির প্রধান শৈলীগত ত্রুটি কী?",
      },
      options: [
        "Too blunt and unhedged",
        "Excessive stacked hedging (six hedges piled in one clause weaken credibility)",
        "Use of informal slang",
        "Missing semicolon",
      ],
      correctIndex: 1,
      explanation: {
        en: "Stacking 'might + possibly + appear + perhaps + could + potentially + tend + somewhat' undermines authority—use 1–2 crisp hedges ('Urban greenery appears to moderate local heat').",
        bn: "একই ক্লজে ছয়-সাতটি Hedge গাদাগাদি করে বসালে বক্তব্য দুর্বল ও অনিশ্চিত শোনায়।",
      },
    },
    {
      id: "l59-q5",
      prompt: {
        en: "Upgrade this blunt code-review comment into a DIPLOMATIC, constructive Consultative tone: 'You forgot to close the database listener again—fix it now!'",
        bn: "রূঢ় মন্তব্যটিকে কর্মক্ষেত্রের উপযোগী মার্জিত ও গঠনমূলক সুরে রূপান্তর করুন:",
      },
      options: [
        "Kindly refrain from omitting listener termination henceforth.",
        "It looks like the database listener stays open on reconnect—could we add a cleanup hook before merging?",
        "Why on earth didn't you close the database listener?",
        "Dude, listener's wide open again, patch it ASAP!",
      ],
      correctIndex: 1,
      explanation: {
        en: "Focusing on the technical issue ('the database listener stays open'), using collaborative 'we', and softening with 'could we...' builds trust while remaining crystal clear.",
        bn: "ব্যক্তিকে দোষারোপ না করে প্রযুক্তিগত সমস্যাটি তুলে ধরা এবং 'could we...' ব্যবহার করা সবচেয়ে পেশাদার ও মার্জিত সুর।",
      },
    },
    {
      id: "l59-q6",
      prompt: {
        en: "Replace informal phrasal/generic verbs with their crisp FORMAL academic equivalents: 'We need to [find out] what caused the crash, [get rid of] duplicate alerts, and [put off] the rollout.'",
        bn: "ব্র্যাকেটের তিনটি কথ্য Verb-এর সঠিক Formal একাডেমিক প্রতিশব্দ ক্রম কোনটি?",
      },
      options: [
        "ascertain / eliminate / postpone",
        "spot / dump / hold up",
        "check out / ditch / push back",
        "guess / drop / cancel",
      ],
      correctIndex: 0,
      explanation: {
        en: "'find out' → 'ascertain', 'get rid of' → 'eliminate', 'put off' → 'postpone'.",
        bn: "সঠিক Formal প্রতিশব্দ ক্রম: 'ascertain / eliminate / postpone'।",
      },
    },
    {
      id: "l59-q7",
      prompt: {
        en: "Apply Plain-English Conciseness WITHOUT losing formality! Tighten: 'Due to the fact that traffic increased at this point in time, a large number of commuters arrived late.'",
        bn: "আনুষ্ঠানিক মান বজায় রেখে অকারণ দীর্ঘ বাক্যটিকে সবচেয়ে সংক্ষিপ্ত ও প্রাঞ্জল রূপ দিন:",
      },
      options: [
        "Because traffic increased currently, numerous commuters arrived late.",
        "Because traffic is totally packed right now, tons of commuters showed up late.",
        "Due to the fact of traffic increasing now, many commuters arrived late.",
        "Owing to the current fact of increased traffic, a lot of commuters arrived late.",
      ],
      correctIndex: 0,
      explanation: {
        en: "Replaces 'Due to the fact that' → 'Because', 'at this point in time' → 'currently', and 'a large number of' → 'numerous'—cutting 7 empty words while staying formal!",
        bn: "'Because', 'currently' ও 'numerous' ব্যবহার করে ৭টি অপ্রয়োজনীয় শব্দ বাদ দিয়েও আনুষ্ঠানিক মান অটুট রাখা হয়েছে।",
      },
    },
    {
      id: "l59-q8",
      prompt: {
        en: "Replace informal generic 'you' with an objective FORMAL academic equivalent: 'When you neglect groundwater conservation, you jeopardize future harvests.'",
        bn: "সাধারণ মানুষকে বোঝাতে কথ্য 'you'-এর বদলে সবচেয়ে নির্ভুল Formal একাডেমিক রূপ কোনটি?",
      },
      options: [
        "When guys neglect groundwater conservation, they ruin harvests.",
        "Neglecting groundwater conservation jeopardizes future harvests.",
        "If you guys don't save groundwater, harvests get wrecked.",
        "When you fail to conserve groundwater, you hurt agriculture.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Using a Gerund/Nominalized subject ('Neglecting groundwater conservation...') removes informal generic 'you' cleanly and raises objectivity.",
        bn: "Gerund Subject ('Neglecting groundwater conservation') ব্যবহার করে কথ্য 'you' বর্জন ও একাডেমিক বস্তুনিষ্ঠতা অর্জন করা হয়েছে।",
      },
    },
    {
      id: "l59-q9",
      prompt: {
        en: "Apply Formal Negative Framing cleanly: Convert informal 'The reviewers didn't find any security flaws, and there isn't much latency left' into crisp Formal style:",
        bn: "কথ্য 'didn't...any / isn't much'-এর সবচেয়ে নিখুঁত Formal রূপ কোনটি?",
      },
      options: [
        "The reviewers found no security flaws, and little latency remains.",
        "The reviewers didn't spot zero flaws, and barely any lag is left.",
        "No security flaws weren't found, and not much latency stays.",
        "The reviewers found none security flaws, and few latency remains.",
      ],
      correctIndex: 0,
      explanation: {
        en: "Formal prose prefers concise 'found NO flaws' and 'LITTLE latency remains' over 'didn't find any' and 'isn't much'.",
        bn: "আনুষ্ঠানিক ইংরেজিতে 'found no security flaws' এবং 'little latency remains' সবচেয়ে সংক্ষিপ্ত ও মার্জিত।",
      },
    },
    {
      id: "l59-q10",
      prompt: {
        en: "Which hedging phrase properly limits the SCOPE of an academic claim?",
        bn: "একাডেমিক দাবির পরিসর (Scope) সীমাবদ্ধ করতে কোন Hedging বাক্যাংশটি সবচেয়ে উপযোগী?",
      },
      options: [
        "Without a shadow of a doubt across all nations,",
        "Within the scope of this regional study, the data indicates that...",
        "Everyone on earth agrees that...",
        "It is 100% undeniable that...",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Within the scope of this regional study, the data indicates that...' sets exact boundaries on what the evidence supports.",
        bn: "'Within the scope of this regional study, the data indicates that...' গবেষণার সীমা স্পষ্টভাবে নির্ধারণ করে।",
      },
    },
    {
      id: "l59-q11",
      prompt: {
        en: "How do you decline a client's request for an unscheduled weekend feature in a DIPLOMATIC, constructive tone?",
        bn: "ক্লায়েন্টের অনির্ধারিত অনুরোধ ভদ্র ও কূটনৈতিকভাবে প্রত্যাখ্যানের সেরা উপায় কোনটি?",
      },
      options: [
        "No, that's impossible—we don't work weekends.",
        "Unfortunately, our sprint capacity is committed through Sunday; however, we can prioritize this feature first thing Monday morning.",
        "You shouldn't ask for weekend features at the last minute.",
        "We regret to inform you that your request is hereby denied indefinitely.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Softening with 'Unfortunately', stating a neutral constraint ('sprint capacity is committed'), and immediately offering a constructive alternative ('Monday morning') is gold-standard workplace diplomacy.",
        bn: "'Unfortunately' দিয়ে সীমাবদ্ধতা জানিয়ে সাথে সাথে সোমবার সকালের বিকল্প সমাধান দেওয়া আদর্শ পেশাদার কূটনীতি।",
      },
    },
    {
      id: "l59-q12",
      prompt: {
        en: "Spot the ONLY sentence completely free of Register, Wordiness, and Overstatement errors:",
        bn: "নিচের কোন বাক্যটিতে Register, অপ্রয়োজনীয় দীর্ঘতা ও অতিশয়োক্তির কোনো ত্রুটি নেই?",
      },
      options: [
        "In the event that you are of the opinion that the draft is cool, kindly submit it!",
        "Preliminary findings indicate that structured spaced repetition tends to improve long-term recall across diverse age groups.",
        "Despite the fact that the study was kinda small, it definitely proves our theory forever.",
        "Kids always learn way faster when they don't skip stuff, etc.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Preliminary findings indicate', 'tends to improve', and 'across diverse age groups' combine formal register, exact conciseness, and balanced C2 hedging seamlessly!",
        bn: "'Preliminary findings indicate' ও 'tends to improve'—আনুষ্ঠানিক Register, সংক্ষিপ্ততা ও পরিমিত Hedging-এর নিখুঁত সমন্বয়।",
      },
    },
  ],
};
