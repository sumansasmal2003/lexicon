import { LessonContent } from "../types";

export const lesson21: LessonContent = {
  number: "21",
  slug: "future-tenses",
  stage: "stage-3",
  cefr: "A2–B2",
  readTime: "25 min read",
  title: {
    en: "Future Tenses & Future Expressions",
    bn: "ভবিষ্যৎ কাল (Future — ৪টি ভাগ ও ভবিষ্যৎ প্রকাশের সব উপায়)",
  },
  subtitle: {
    en: "Master every way English expresses the future—all 4 Future Tenses, will vs. shall, the 4-way choice among will / going to / Present Continuous / Present Simple, advanced expressions (be about to, be to, be due to), and the Future Time Clause rule.",
    bn: "ইংরেজিতে ভবিষ্যৎ প্রকাশের প্রতিটি নিয়ম সম্পূর্ণ শিখুন—৪টি Future Tense, will বনাম shall, will / going to / Present Continuous / Present Simple-এর সূক্ষ্ম পার্থক্য, বিশেষ ভবিষ্যৎ কাঠামো এবং Future Time Clause-এর নিয়ম।",
  },
  sections: [
    {
      id: "future-overview-and-matrix",
      heading: {
        en: "1. Overview of the 4 Future Tenses (+ Interactive Matrix)",
        bn: "১. এক নজরে ভবিষ্যৎ কালের ৪টি ভাগ (ইন্টারঅ্যাক্টিভ ছকসহ)",
      },
      body: {
        en: "Strictly speaking, English verbs have no special future ending—instead, English expresses future time using modal 'will' (and 'shall') alongside several present constructions. Switch the interactive matrix below to 'Future' to inspect all four Future Tenses visually.",
        bn: "ইংরেজিতে ক্রিয়ার শেষে কোনো আলাদা ভবিষ্যৎ বিভক্তি নেই—বরং 'will / shall' এবং বেশ কয়েকটি বর্তমান কালের কাঠামোর সাহায্যে ভবিষ্যৎ প্রকাশ করা হয়। নিচের ছকে 'Future' ফিল্টারে ক্লিক করে ৪টি Future Tense-এর গঠন ও টাইমলাইন দেখে নিন।",
      },
      widget: "tense-matrix",
      table: {
        caption: {
          en: "Quick Map: The 4 Future Tenses & Bengali Recognition Cues",
          bn: "এক নজরে ৪টি Future Tense ও বাংলায় চেনার উপায়",
        },
        headers: [
          { en: "Tense", bn: "কাল (Tense)" },
          { en: "Core Formula", bn: "মূল গঠন" },
          { en: "Core Idea", bn: "মূল ভাব" },
          { en: "Bengali Cue", bn: "বাংলায় চেনার উপায়" },
        ],
        rows: [
          [
            { en: "1. Future Simple", bn: "১. সাধারণ ভবিষ্যৎ" },
            "S + will / shall + V1",
            { en: "Instant decisions, promises, offers, general predictions", bn: "তাৎক্ষণিক সিদ্ধান্ত, প্রতিশ্রুতি, প্রস্তাব ও অনুমান" },
            "করব, করবে, যাবে, পড়বে",
          ],
          [
            { en: "2. Future Continuous", bn: "২. ঘটমান ভবিষ্যৎ" },
            "S + will be + V-ing",
            { en: "In progress at a specific future moment; routine future; polite inquiry", bn: "ভবিষ্যতের নির্দিষ্ট সময়ে চলতে থাকবে" },
            "করতে থাকব, যেতে থাকবে, পড়তে থাকবে",
          ],
          [
            { en: "3. Future Perfect", bn: "৩. পুরাঘটিত ভবিষ্যৎ" },
            "S + will have + V3",
            { en: "Already completed BEFORE a future deadline ('by...')", bn: "ভবিষ্যতের নির্দিষ্ট সময়ের আগেই শেষ হয়ে যাবে" },
            "করে থাকব, শেষ হয়ে গিয়ে থাকবে",
          ],
          [
            { en: "4. Future Perfect Continuous", bn: "৪. পুরাঘটিত ঘটমান ভবিষ্যৎ" },
            "S + will have been + V-ing",
            { en: "Duration of an ongoing activity measured up to a future milestone", bn: "ভবিষ্যতের নির্দিষ্ট সময় পর্যন্ত দীর্ঘকাল ধরে চলতে থাকবে" },
            "ধরে করতে থাকব, অনেকক্ষণ ধরে চলতে থাকবে",
          ],
        ],
      },
    },
    {
      id: "future-simple-will-vs-shall",
      heading: {
        en: "2. Future Simple: All 7 Uses of 'Will' + Traditional vs. Modern 'Shall'",
        bn: "২. Future Simple: 'Will'-এর ৭টি ব্যবহার এবং 'Shall'-এর প্রথাগত ও আধুনিক নিয়ম",
      },
      body: {
        en: "Future Simple ('will + V1') is identical for EVERY subject—never add '-s' or 'to' after 'will'. In modern global English, 'will' is used with ALL persons (I, we, you, he, she, it, they), while 'shall' survives mainly for polite offers/suggestions with 'I / We' and in legal contracts.",
        bn: "Future Simple-এ সব Subject-এর সাথেই 'will + V1' বসে (কখনো '-s' বা 'to' বসে না)। আধুনিক ইংরেজিতে সব Person-এ 'will' ব্যবহৃত হয়, আর 'shall' মূলত 'I / We' দিয়ে ভদ্র প্রস্তাব বা পরামর্শ ('Shall we begin?') এবং আইনি নথিতে ব্যবহৃত হয়।",
      },
      formula: "(+) S + will + V1   |   (−) S + will not (won't) + V1   |   (?) Will + S + V1 ...?   ||   Offers/Suggestions: Shall I / Shall we + V1 ...?",
      table: {
        caption: {
          en: "All 7 Uses of 'Will' & Exact Modern Rules for 'Shall'",
          bn: "'Will'-এর ৭টি ব্যবহার এবং 'Shall'-এর সঠিক প্রয়োগ",
        },
        headers: [
          { en: "Use", bn: "ব্যবহার" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Spontaneous (On-the-Spot) Decisions", bn: "১. ঠিক সেই মুহূর্তে নেওয়া সিদ্ধান্ত" },
            "'The doorbell is ringing.' — 'I'll get it!' · 'We're out of milk.' — 'I'll pick some up right now.'",
          ],
          [
            { en: "2. Promises, Pledges & Determinations", bn: "২. প্রতিশ্রুতি ও দৃঢ় সংকল্প" },
            "I won't forget your birthday. · I will send you the notes tonight, I promise.",
          ],
          [
            { en: "3. Offers & Polite Requests", bn: "৩. সাহায্য করার প্রস্তাব ও অনুরোধ" },
            "That bag looks heavy—I'll carry it for you. · Will you please turn down the fan?",
          ],
          [
            { en: "4. Predictions Based on Opinion / Belief (NO physical proof)", bn: "৪. ব্যক্তিগত ধারণা বা বিশ্বাসের ওপর অনুমান" },
            "I think India will win the series. · She'll probably love this novel. (Often pairs with: I think, I expect, probably, surely, maybe)",
          ],
          [
            { en: "5. Inevitable Future Facts", bn: "৫. অনিবার্য ভবিষ্যৎ সত্য" },
            "Next Sunday will be my 24th birthday. · The eclipse will last four minutes.",
          ],
          [
            { en: "6. Refusal / Stubborn Resistance ('won't')", bn: "৬. অস্বীকৃতি বা কোনো যন্ত্র কাজ না করা ('won't')" },
            "The key won't turn in this lock! · He won't listen to any advice.",
          ],
          [
            { en: "7. 'Shall' — Modern vs. Traditional Exam Rule", bn: "৭. 'Shall'-এর আধুনিক বনাম প্রথাগত নিয়ম" },
            "Modern Offers/Suggestions (I/We ONLY): 'Shall I open the window?' / 'Shall we take a break?' · Legal/Rules: 'The tenant shall pay rent by the 5th.' · Traditional British reversal: 'I/We shall' (plain future) vs. 'I/We will' (determination); 'You/He shall' (command/promise: 'You shall be rewarded').",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Will we go for tea now? (when making a suggestion) · She wills finish tomorrow.",
          correct: "Shall we go for tea now? · She will finish tomorrow.",
          explanation: {
            en: "For joint suggestions with 'we' or offers with 'I', standard English uses 'Shall we...?' / 'Shall I...?'. Modals like 'will' NEVER take '-s'.",
            bn: "'We' দিয়ে যৌথ প্রস্তাব বা 'I' দিয়ে সাহায্য করতে চাইলে 'Shall we...?' / 'Shall I...?' বসান। আর 'will'-এর সাথে কখনো '-s' বসে না।",
          },
        },
      ],
    },
    {
      id: "four-way-future-showdown",
      heading: {
        en: "3. The 4-Way Core Future Choice: Will vs. Going To vs. Present Continuous vs. Present Simple",
        bn: "৩. ভবিষ্যৎ নির্বাচনের ৪-মুখী ছক: Will বনাম Going To বনাম Present Continuous বনাম Present Simple",
      },
      body: {
        en: "Choosing between 'will', 'be going to', Present Continuous, and Present Simple is the single most important skill in English future grammar. All four can talk about tomorrow, yet each sends a different signal about WHEN the decision was made and HOW fixed the plan or evidence is!",
        bn: "'will', 'be going to', Present Continuous এবং Present Simple—চারটিই আগামীকালের কথা বলতে পারে, কিন্তু সিদ্ধান্তটি কখন নেওয়া হয়েছে এবং পরিকল্পনা বা প্রমাণ কতটা নিশ্চিত তার ওপর ভিত্তি করে সঠিক রূপটি বেছে নিতে হয়।",
      },
      table: {
        caption: {
          en: "Master 4-Way Decision Matrix for Everyday Future",
          bn: "দৈনন্দিন ভবিষ্যৎ প্রকাশের ৪টি প্রধান উপায়ের তুলনা",
        },
        headers: [
          { en: "Form", bn: "গঠন" },
          { en: "When Decision Was Made / Basis", bn: "সিদ্ধান্তের সময় / ভিত্তি" },
          { en: "Clear Examples", bn: "স্পষ্ট উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Will + V1", bn: "১. Will + V1" },
            { en: "Decided RIGHT NOW (spontaneous) OR opinion-based prediction", bn: "ঠিক এখনই নেওয়া সিদ্ধান্ত বা ব্যক্তিগত অনুমান" },
            "'Oh, I forgot my notebook—I'll run back and grab it.' · 'I think it will be a warm winter.'",
          ],
          [
            { en: "2. Be going to + V1", bn: "২. Be going to + V1" },
            { en: "1) Prior INTENTION (decided BEFORE speaking)  2) Prediction based on VISIBLE PRESENT EVIDENCE", bn: "১) আগে থেকেই ঠিক করা ইচ্ছা  ২) চোখের সামনের প্রমাণ দেখে অনুমান" },
            "Intention: 'I'm going to learn Python this winter.' (Already decided earlier!) · Evidence: 'Look at those black clouds—it's going to pour!' · 'Watch out! That vase is going to fall!'",
          ],
          [
            { en: "3. Present Continuous (am/is/are + V-ing)", bn: "৩. Present Continuous" },
            { en: "Fixed PERSONAL ARRANGEMENT (time/place/tickets/other people already confirmed)", bn: "নিশ্চিত ব্যক্তিগত বন্দোবস্ত (সময়, স্থান বা টিকিট চূড়ান্ত)" },
            "'We are flying to Siliguri at 7 a.m. tomorrow.' · 'I'm meeting Ananya for coffee at 5 p.m.' (Always include/imply a future time word!)",
          ],
          [
            { en: "4. Present Simple (V1 / V5)", bn: "৪. Present Simple" },
            { en: "Fixed OFFICIAL TIMETABLE / SCHEDULE (trains, flights, classes, exams, cinema)", bn: "সরকারি বা নির্ধারিত সময়সূচি (ট্রেন, ফ্লাইট, পরীক্ষা)" },
            "'The Rupasi Bangla Express departs at 6:25 a.m.' · 'Term 2 starts on January 5.'",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Look! The cyclist doesn't see the pothole—he will crash!",
          correct: "Look! The cyclist doesn't see the pothole—he is going to crash!",
          explanation: {
            en: "When physical evidence is staring right at you NOW ('dark clouds', 'heading straight into a pothole', 'carrying too many plates'), use 'be going to', not bare 'will'.",
            bn: "চোখের সামনে স্পষ্ট বর্তমান প্রমাণ দেখে আসন্ন ঘটনা অনুমান করলে 'will' নয়, 'be going to' ('is going to crash / is going to rain') বসবে।",
          },
        },
        {
          incorrect: "I am going to go to Debra tomorrow, and it is raining tomorrow afternoon.",
          correct: "We say 'I'm going to Debra tomorrow' (avoiding awkward 'going to go'), and 'It is going to rain / It will rain tomorrow' (you cannot 'arrange' the weather with Present Continuous!).",
          explanation: {
            en: "Present Continuous for future ONLY works for human-arranged events—never for weather or involuntary events (*It is raining tomorrow or *I am sneezing tomorrow).",
            bn: "Present Continuous কেবল মানুষের পূর্বনির্ধারিত পরিকল্পনায় বসে—আবহাওয়া বা অনিচ্ছাকৃত ঘটনায় কখনো বসে না।",
          },
        },
      ],
    },
    {
      id: "future-continuous-complete",
      heading: {
        en: "4. Future Continuous: All 4 Uses (Including Polite Non-Intrusive Questions)",
        bn: "৪. Future Continuous (ঘটমান ভবিষ্যৎ): ৪টি সম্পূর্ণ ব্যবহার ও ভদ্র জিজ্ঞাসা",
      },
      body: {
        en: "Future Continuous ('will be + V-ing') puts you inside a future scene as it unfolds. Beyond describing an action in progress at a specific future time, native speakers use it constantly to sound polite and non-demanding when asking about someone's plans.",
        bn: "ভবিষ্যতের কোনো নির্দিষ্ট সময়ে একটি কাজ চলতে থাকবে বোঝাতে Future Continuous ('will be + V-ing') বসে। এ ছাড়া কারো ওপর চাপ সৃষ্টি না করে খুব ভদ্রভাবে তার পরিকল্পনা জানতেও এটি ব্যবহৃত হয়।",
      },
      formula: "(+) S + will be + V-ing   |   (−) S + won't be + V-ing   |   (?) Will + S + be + V-ing ...?",
      table: {
        caption: {
          en: "All 4 Uses of Future Continuous",
          bn: "Future Continuous-এর ৪টি ব্যবহার",
        },
        headers: [
          { en: "Use", bn: "ব্যবহার" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Action in Progress at an Exact Future Time", bn: "১. ভবিষ্যতের নির্দিষ্ট মুহূর্তে চলতে থাকবে" },
            "This time tomorrow, we will be cruising down the Hooghly. · Don't call at 8 p.m.—I'll be having dinner.",
          ],
          [
            { en: "2. Routine / Matter-of-Course Future Event", bn: "২. স্বাভাবিক নিয়মেই ঘটবে এমন ভবিষ্যৎ ঘটনা" },
            "I'll be passing the post office on my way home, so I can mail your letter. (Not a special effort—already part of my routine!)",
          ],
          [
            { en: "3. Polite, Non-Intrusive Inquiry About Someone's Plans", bn: "৩. চাপ না দিয়ে ভদ্রভাবে পরিকল্পনা জানা" },
            "Will you be using your bicycle this afternoon? (Polite inquiry—just checking!)  VS.  Will you lend me your bicycle? (Direct request)",
          ],
          [
            { en: "4. Guessing What Someone Is Probably Doing RIGHT NOW", bn: "৪. ঠিক এখন কেউ কী করছে তা অনুমান করা" },
            "It's 7 a.m.—Grandma will be watering the tulsi plant right now.",
          ],
        ],
      },
    },
    {
      id: "future-perfect-and-continuous",
      heading: {
        en: "5. Future Perfect & Future Perfect Continuous (Deadlines & Milestones)",
        bn: "৫. Future Perfect ও Future Perfect Continuous (সময়সীমা ও দীর্ঘ ব্যাপ্তি)",
      },
      body: {
        en: "Both tenses look BACKWARD from a chosen point in the future (usually marked with 'by + future time' or 'by the time + Present Simple'). Use Future Perfect ('will have + V3') when focusing on COMPLETION before that deadline, and Future Perfect Continuous ('will have been + V-ing') when focusing on DURATION ('for X hours/years') measured up to that future milestone.",
        bn: "এই দুটি Tense-ই ভবিষ্যতের একটি নির্দিষ্ট সময়সীমার ('by...', 'by the time...') দিকে তাকিয়ে দেখে কাজটি শেষ হয়ে যাবে কি না বা কতক্ষণ ধরে চলতে থাকবে। কাজটি শেষ হয়ে যাবে বোঝাতে Future Perfect ('will have + V3') এবং নির্দিষ্ট সময় ধরে চলতে থাকবে বোঝাতে Future Perfect Continuous ('will have been + V-ing') বসে।",
      },
      formula: "Future Perfect: S + will have + V3 + by [future deadline]   ||   Future Perfect Cont.: S + will have been + V-ing + for [duration] + by [milestone]",
      table: {
        caption: {
          en: "Comparing Future Perfect vs. Future Perfect Continuous",
          bn: "Future Perfect বনাম Future Perfect Continuous-এর তুলনা",
        },
        headers: [
          { en: "Tense", bn: "Tense" },
          { en: "Key Focus & Signals", bn: "মূল জোর ও সংকেত শব্দ" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "Future Perfect (will have + V3)", bn: "Future Perfect (সম্পন্ন হওয়া)" },
            "Completion before a deadline · Counted outputs ('5 chapters') · Stative verbs · Signals: by Friday, by 2030, by then, by the time + Present Simple",
            "By Friday, we will have published all Stage 3 lessons. · By the time you arrive, the rain will have stopped. · Next month, I will have known Kabir for ten years. (Stative!)",
          ],
          [
            { en: "Future Perfect Continuous (will have been + V-ing)", bn: "Future Perfect Continuous (ব্যাপ্তি)" },
            "Ongoing duration up to a future milestone · Dynamic verbs + 'for + duration' + 'by / in + future point'",
            "By December 2027, she will have been teaching at this college for fifteen years. · At 6 p.m., we will have been driving for seven hours straight.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "By next June, I will have been owning this laptop for three years, and I will have been writing twenty lessons.",
          correct: "By next June, I will have owned this laptop for three years, and I will have written twenty lessons.",
          explanation: {
            en: "Just like in Present and Past, Stative verbs ('own', 'know') and Counted completed results ('twenty lessons') MUST use Future Perfect Simple ('will have + V3'), never Continuous.",
            bn: "Stative Verb ('own') এবং সম্পন্ন সংখ্যা ('twenty lessons')-এ সবসময় Future Perfect Simple ('will have owned', 'will have written') বসে, Continuous নয়।",
          },
        },
      ],
    },
    {
      id: "advanced-future-expressions",
      heading: {
        en: "6. Other Essential Future Expressions (Imminent, Official & Probability)",
        bn: "৬. ভবিষ্যৎ প্রকাশের আরও ৫টি উচ্চতর গঠন (আসন্ন, সরকারি ও সম্ভাবনামূলক)",
      },
      body: {
        en: "To read newspapers, write formal emails, and speak like a C1–C2 user, add these five high-precision future expressions alongside the four core tenses:",
        bn: "সংবাদপত্র পড়া, ফর্মাল ইমেইল লেখা ও উচ্চতর ইংরেজি বলার জন্য নিচের ৫টি বিশেষ ভবিষ্যৎ কাঠামো আয়ত্ত করা অত্যন্ত জরুরি:",
      },
      table: {
        caption: {
          en: "5 High-Value Future Structures Beyond 'Will' & 'Going To'",
          bn: "'Will' ও 'Going To'-এর বাইরের ৫টি গুরুত্বপূর্ণ ভবিষ্যৎ গঠন",
        },
        headers: [
          { en: "Structure", bn: "গঠন" },
          { en: "Exact Meaning & Register", bn: "সঠিক অর্থ ও ব্যবহারক্ষেত্র" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            "be about to + V1",
            { en: "Happening in the NEXT FEW SECONDS/MINUTES (imminent — NEVER use with specific clock times like '*about to leave at 5 p.m.')", bn: "ঠিক এই মুহূর্তেই ঘটতে চলেছে (অতি আসন্ন)" },
            "Hurry up—the gate is about to close! · I was just about to call you.",
          ],
          [
            "be on the point / verge of + V-ing / Noun",
            { en: "Even stronger dramatic imminence ('right on the edge of')", bn: "একদম প্রান্তে / ঘটবার উপক্রম" },
            "The researchers are on the verge of a breakthrough. · She was on the point of resigning.",
          ],
          [
            "be to + V1",
            { en: "Formal official plans, news headlines (often dropping 'be' in headlines!), and strict orders", bn: "সরকারি পূর্বনির্ধারিত সূচি, সংবাদের শিরোনাম ও কঠোর নির্দেশ" },
            "The Prime Minister is to address the summit tomorrow. · Headline: 'ISRO to launch lunar rover next week.' · Order: 'No one is to leave this room.'",
          ],
          [
            "be due to + V1",
            { en: "Expected / scheduled to arrive or happen at a specific time", bn: "নির্ধারিত সময় অনুযায়ী ঘটবার কথা" },
            "The express train is due to arrive at 9:40 p.m. · The report is due to be published in May.",
          ],
          [
            "be bound / sure / certain / likely / unlikely to + V1",
            { en: "Ranking probability cleanly from 99% to 10%", bn: "ভবিষ্যতের সম্ভাবনা নির্ভুলভাবে প্রকাশ করা" },
            "With this much practice, you are bound to succeed! (99%) · Prices are likely to rise before the festival. (70%) · It is unlikely to rain today. (15%)",
          ],
        ],
      },
    },
    {
      id: "future-time-clause-rule",
      heading: {
        en: "7. The Golden Future Time Clause Rule (NEVER Use 'Will' After When / Until / As Soon As!)",
        bn: "৭. Future Time Clause-এর সোনালি নিয়ম (When / Until / As Soon As-এর পরে 'Will' নিষিদ্ধ!)",
      },
      body: {
        en: "This is one of the #1 rules tested across school boards, IELTS, and competitive exams: when a sentence refers to the FUTURE, put 'will' ONLY in the Main Clause—inside the Time Clause (starting with when, as soon as, until/till, before, after, once, while, the moment, by the time) or Conditional Clause (if, unless, in case), use PRESENT SIMPLE (or PRESENT PERFECT to stress completion first), NEVER 'will'!",
        bn: "পরীক্ষায় সবচেয়ে বেশি আসা নিয়মগুলোর একটি: ভবিষ্যতের দুটি অংশ যুক্ত হলে কেবল Main Clause-এ 'will' বসে; কিন্তু Time Clause (when, as soon as, until, before, after, once, by the time) বা শর্তযুক্ত ক্লজে (if, unless) কখনোই 'will' বসে না—সবসময় Present Simple (অথবা কাজটি আগে শেষ হওয়া বোঝাতে Present Perfect) বসে!",
      },
      formula: "Main Clause (Future: will / going to / Imperative)  +  when / as soon as / until / before / after / once / by the time  +  PRESENT SIMPLE (or PRESENT PERFECT)",
      examples: [
        {
          en: "Present Simple in Time Clause: 'I will call you as soon as I reach Kolkata.' (NEVER *as soon as I will reach)",
          bn: "আমি কলকাতায় পৌঁছানোমাত্রই তোমাকে ফোন করব। ('will reach' ভুল, 'reach' সঠিক)",
        },
        {
          en: "With 'By the time' + Future Perfect: 'By the time the guests arrive (Present Simple), we will have decorated the whole hall (Future Perfect).'",
          bn: "অতিথিরা পৌঁছাতে পৌঁছাতে আমরা পুরো হল সাজিয়ে ফেলব।",
        },
        {
          en: "Present Perfect in Time Clause (stresses Event 1 MUST finish BEFORE Event 2 starts): 'You can go out once you have finished your homework.' · 'I'll send the file after I have double-checked every line.'",
          bn: "প্রথম কাজটি পুরোপুরি শেষ হওয়ার পর দ্বিতীয়টি ঘটবে—এই জোর দিতে Time Clause-এ Present Perfect ('have finished') বসে।",
        },
        {
          en: "CRITICAL EXCEPTION — Noun Clauses CAN Take 'Will'! Compare carefully: Time Clause: 'Tell me when he ARRIVES.' (= at the moment he gets here)  VS.  Noun Clause (Indirect Question): 'Tell me when he WILL ARRIVE.' (= tell me the scheduled time right now!).",
          bn: "গুরুত্বপূর্ণ ব্যতিক্রম — Noun Clause-এ 'will' বসে! পার্থক্য দেখুন: 'Tell me when he arrives' (সে এলে আমাকে জানিও — Time Clause) বনাম 'I don't know when he will arrive' (সে কখন পৌঁছাবে আমি জানি না — Noun Clause / পরোক্ষ প্রশ্ন)।",
        },
      ],
      comparisons: [
        {
          incorrect: "Wait here until the rain will stop, and I will text you before the bus will leave.",
          correct: "Wait here until the rain stops, and I will text you before the bus leaves.",
          explanation: {
            en: "Drop 'will' inside both future time clauses ('until the rain stops', 'before the bus leaves') and use Present Simple.",
            bn: "'until' এবং 'before'-এর পরের ভবিষ্যৎ ক্লজ থেকে 'will' বাদ দিয়ে Present Simple ('stops', 'leaves') বসাতে হবে।",
          },
        },
      ],
    },
  ],
  drill: [
    {
      id: "l21-q1",
      prompt: {
        en: "Spontaneous Decision vs. Prior Intention: (A) 'The phone is ringing!' — 'I ___ answer it.'  (B) 'Why did you buy paint?' — 'I ___ repaint my study this weekend.'",
        bn: "তাৎক্ষণিক সিদ্ধান্ত বনাম পূর্ব-পরিকল্পনা অনুযায়ী সঠিক জোড়া বেছে নিন: (A) 'The phone is ringing!' — 'I ___ answer it.'  (B) 'Why did you buy paint?' — 'I ___ repaint my study this weekend.'",
      },
      options: [
        "am going to / will",
        "will / am going to",
        "am going to / am going to",
        "will / will",
      ],
      correctIndex: 1,
      explanation: {
        en: "(A) Instant on-the-spot decision → 'will'. (B) Already decided earlier (bought paint beforehand) → 'am going to'.",
        bn: "(A) মুহূর্তে নেওয়া সিদ্ধান্ত → 'will'। (B) আগে থেকেই ঠিক করা পরিকল্পনা (রং আগেই কেনা হয়েছে) → 'am going to'।",
      },
    },
    {
      id: "l21-q2",
      prompt: {
        en: "Look at that overloaded shelf bending under the books—it ___ collapse any second!",
        bn: "চোখের সামনের স্পষ্ট প্রমাণ দেখে সঠিক রূপ বেছে নিন: 'Look at that overloaded shelf bending under the books—it ___ collapse any second!'",
      },
      options: [
        "is going to",
        "collapses",
        "will have",
        "is collapsing",
      ],
      correctIndex: 0,
      explanation: {
        en: "Predictions backed by visible physical evidence right now use 'be going to' ('is going to collapse').",
        bn: "চোখের সামনে স্পষ্ট বর্তমান প্রমাণ দেখে আসন্ন ঘটনা অনুমানে 'is going to' বসে।",
      },
    },
    {
      id: "l21-q3",
      prompt: {
        en: "Choose the correct Future Time Clause structure: 'We ___ the deployment as soon as the final test ___.'",
        bn: "Future Time Clause-এর সঠিক নিয়ম অনুযায়ী শূন্যস্থান পূরণ করুন: 'We ___ the deployment as soon as the final test ___.'",
      },
      options: [
        "will start / will pass",
        "start / will pass",
        "will start / passes",
        "will have started / will pass",
      ],
      correctIndex: 2,
      explanation: {
        en: "Main clause takes future ('will start'), while the time clause after 'as soon as' MUST use Present Simple ('passes')—never 'will'.",
        bn: "Main Clause-এ 'will start' এবং 'as soon as'-যুক্ত Time Clause-এ Present Simple ('passes') বসবে।",
      },
    },
    {
      id: "l21-q4",
      prompt: {
        en: "Distinguish a Future Time Clause from a Noun Clause (Indirect Question): 'I don't know when Kabir ___, so please call me when he ___.'",
        bn: "Noun Clause ও Time Clause-এর পার্থক্য বুঝে সঠিক জোড়া বেছে নিন: 'I don't know when Kabir ___, so please call me when he ___.'",
      },
      options: [
        "arrives / will arrive",
        "will arrive / arrives",
        "will arrive / will arrive",
        "arrives / arrives",
      ],
      correctIndex: 1,
      explanation: {
        en: "'when Kabir will arrive' is a Noun Clause (object of 'know' → 'will' is valid!). 'when he arrives' is a Future Time Clause (→ Present Simple 'arrives').",
        bn: "প্রথমটি 'know'-এর Object (Noun Clause), তাই 'will arrive' সঠিক; আর দ্বিতীয়টি Time Clause, তাই Present Simple ('arrives') বসবে।",
      },
    },
    {
      id: "l21-q5",
      prompt: {
        en: "Complete the Future Perfect deadline sentence accurately: 'By the time the train ___ at Kharagpur, we ___ three chapters.'",
        bn: "ভবিষ্যৎ সময়সীমার (Future Perfect) সঠিক জোড়া বেছে নিন: 'By the time the train ___ at Kharagpur, we ___ three chapters.'",
      },
      options: [
        "will arrive / will finish",
        "arrives / will have finished",
        "arrives / will have been finishing",
        "will have arrived / finish",
      ],
      correctIndex: 1,
      explanation: {
        en: "'By the time' + Present Simple ('arrives') pairs with Future Perfect Simple ('will have finished' — counted output: 'three chapters').",
        bn: "'By the time + Present Simple ('arrives')'-এর সাথে সম্পন্ন সংখ্যার জন্য Future Perfect Simple ('will have finished') বসবে।",
      },
    },
    {
      id: "l21-q6",
      prompt: {
        en: "Measure ongoing duration up to a future milestone: 'By October next year, Riya ___ at this hospital for ten years.'",
        bn: "ভবিষ্যতের নির্দিষ্ট মাইলফলক পর্যন্ত চলমান সময়কাল বোঝাতে কোনটি সঠিক: 'By October next year, Riya ___ at this hospital for ten years.'",
      },
      options: [
        "will work",
        "will be working",
        "will have been working",
        "has been working",
      ],
      correctIndex: 2,
      explanation: {
        en: "Dynamic verb ('work') + duration ('for ten years') + future milestone ('By October next year') → Future Perfect Continuous ('will have been working').",
        bn: "ভবিষ্যতের নির্দিষ্ট সময় পর্যন্ত ('By October next year') দীর্ঘ ব্যাপ্তি ('for ten years') বোঝাতে Future Perfect Continuous ('will have been working') বসে।",
      },
    },
    {
      id: "l21-q7",
      prompt: {
        en: "Watch the Stative Verb! Fill in the blank: 'By December, we ___ this apartment for exactly five years.'",
        bn: "Stative Verb সতর্কতা! সঠিক উত্তর বেছে নিন: 'By December, we ___ this apartment for exactly five years.'",
      },
      options: [
        "will have been owning",
        "will be owning",
        "will have owned",
        "are owning",
      ],
      correctIndex: 2,
      explanation: {
        en: "'Own' is a stative verb and rejects Continuous '-ing', so use Future Perfect Simple ('will have owned').",
        bn: "'Own' Stative Verb হওয়ায় Continuous হয় না—সঠিক উত্তর Future Perfect Simple ('will have owned')।",
      },
    },
    {
      id: "l21-q8",
      prompt: {
        en: "Which question is the most POLITE, non-intrusive way to check someone's plans?",
        bn: "কোনো চাপ না দিয়ে অত্যন্ত ভদ্রভাবে কারো ভবিষ্যৎ পরিকল্পনা জানতে কোন প্রশ্নটি সবচেয়ে স্বাভাবিক?",
      },
      options: [
        "Are you going to lend me your car tonight?",
        "Will you be using your car this evening?",
        "Shall you use your car this evening?",
        "Do you use your car tonight?",
      ],
      correctIndex: 1,
      explanation: {
        en: "Future Continuous ('Will you be + V-ing?') politely asks about existing plans without sounding demanding.",
        bn: "Future Continuous ('Will you be using...?') অত্যন্ত ভদ্র ও স্বাভাবিক ভঙ্গিতে কারো পরিকল্পনা জানতে ব্যবহৃত হয়।",
      },
    },
    {
      id: "l21-q9",
      prompt: {
        en: "Choose the natural modern offer and joint suggestion:",
        bn: "ভদ্র সাহায্য-প্রস্তাব এবং যৌথ পরামর্শের জন্য কোন জোড়াটি সম্পূর্ণ স্বাভাবিক?",
      },
      options: [
        "Will I carry your bag?  /  Will we start now?",
        "Shall I carry your bag?  /  Shall we start now?",
        "Shall you carry my bag?  /  Shall they start now?",
        "Am I carrying your bag?  /  Do we shall start now?",
      ],
      correctIndex: 1,
      explanation: {
        en: "Use 'Shall I...?' for offers and 'Shall we...?' for suggestions (ONLY with 1st person 'I / We').",
        bn: "'I' দিয়ে সাহায্য করার প্রস্তাব ('Shall I...?') এবং 'We' দিয়ে যৌথ পরামর্শে ('Shall we...?') 'Shall' বসে।",
      },
    },
    {
      id: "l21-q10",
      prompt: {
        en: "Which sentence uses 'be about to' accurately for an IMMINENT event?",
        bn: "অতি আসন্ন ঘটনার জন্য 'be about to'-এর সঠিক ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "The express train is about to depart at 8:30 p.m. next Friday.",
        "Hurry—the express train is about to depart!",
        "The express train is about departing right now.",
        "The express train will about to depart soon.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'be about to + V1' means happening in the next few seconds/moments—never combine it with distant clock times ('next Friday').",
        bn: "'Be about to + V1' ঠিক আসন্ন মুহূর্ত বোঝায়; এর সাথে দূরের কোনো নির্দিষ্ট তারিখ বা সময় ('next Friday') বসে না।",
      },
    },
    {
      id: "l21-q11",
      prompt: {
        en: "What does 'This time next Sunday, I will be sitting on a train to Darjeeling' emphasize?",
        bn: "'This time next Sunday, I will be sitting on a train to Darjeeling.' — এই বাক্যে Future Continuous কী বোঝাচ্ছে?",
      },
      options: [
        "The train journey will already be finished by then",
        "The action will be in progress at that exact future point in time",
        "It is an instant spontaneous decision",
        "It is a past habit",
      ],
      correctIndex: 1,
      explanation: {
        en: "Future Continuous ('will be sitting') captures an ongoing activity mid-way at a specific future moment ('This time next Sunday').",
        bn: "ভবিষ্যতের ওই নির্দিষ্ট মুহূর্তে ('আগামী রবিবার ঠিক এই সময়ে') কাজটি চলমান অবস্থায় থাকবে।",
      },
    },
    {
      id: "l21-q12",
      prompt: {
        en: "Spot the ONLY sentence completely free of Future Tense & Expression errors:",
        bn: "নিচের কোন বাক্যটিতে Future Tense ও Expression-এর কোনো ভুল নেই?",
      },
      options: [
        "It is snowing in Darjeeling tomorrow afternoon.",
        "The conference is due to begin at 10 a.m., and with your preparation you are bound to succeed.",
        "I will email you once I will have checked the server logs.",
        "The key doesn't will open this rusty padlock!",
      ],
      correctIndex: 1,
      explanation: {
        en: "'is due to begin' (scheduled) and 'are bound to succeed' (near certainty) are both spotless. The others should be 'is going to / will snow', 'once I have checked' (no 'will' in time clause), and 'won't open'.",
        bn: "'Is due to begin' ও 'are bound to succeed' সম্পূর্ণ সঠিক। বাকিগুলোতে আবহাওয়ায় Present Continuous, Time Clause-এ 'will' এবং '*doesn't will'-এর ভুল রয়েছে।",
      },
    },
  ],
};
