import type { WritingGuide } from "./types";

export const JOURNALISTIC_WRITING_GUIDES: WritingGuide[] = [
  // =========================================================================
  // W09: NOTICE WRITING
  // =========================================================================
  {
    number: "09",
    slug: "notice-writing",
    category: "journalistic",
    title: {
      en: "Notice Writing",
      bn: "বিজ্ঞপ্তি লিখন (Notice Writing)",
    },
    subtitle: {
      en: "Master the exact boxed layout, 5Ws rule, formal third-person voice, and strict 50-word discipline for school, club, and official notices.",
      bn: "বক্স ফরম্যাট, ৫টি W-এর নিয়ম, Third Person ও নির্ভুল ৫০-শব্দের বিজ্ঞপ্তি লেখার পূর্ণাঙ্গ পদ্ধতি শিখুন।",
    },
    overview: {
      en: "A Notice is a short, formal public announcement displayed on a noticeboard or institutional portal to inform a specific group about an upcoming event, competition, camp, lost item, or schedule change. Drawing a neat outer BOX and answering the 5Ws (What, When, Where, Who, Whom to contact) in ~50 words guarantees full marks.",
      bn: "Notice হলো বিদ্যালয়, ক্লাব বা অফিসের নোটিশবোর্ডে নির্দিষ্ট গোষ্ঠীকে কোনো অনুষ্ঠান, প্রতিযোগিতা, শিবির বা জরুরি পরিবর্তনের খবর জানানোর সংক্ষিপ্ত আনুষ্ঠানিক ঘোষণা। চারপাশে বক্স আঁকা এবং প্রায় ৫০ শব্দের মধ্যে What, When, Where, Who ও যোগাযোগের তথ্য দেওয়া এর মূল শর্ত।",
    },
    cefr: "A2 – B2",
    wordLimitLabel: "50 – 75 words (Body)",
    targetMinWords: 45,
    targetMaxWords: 85,
    tone: { en: "Formal, Impersonal & Third-Person", bn: "আনুষ্ঠানিক, সংক্ষিপ্ত ও Third Person" },
    examTags: ["Board Exams (WBBSE/CBSE/ICSE)", "School & Club Admin"],
    blueprint: [
      {
        slot: "1. Outer Rectangular Box (Mandatory!)",
        bnSlot: "চারপাশে পরিপাটি বক্স (বাধ্যতামূলক)",
        detail: {
          en: "Every notice MUST be enclosed inside a crisp border.",
          bn: "সম্পূর্ণ নোটিশটি অবশ্যই একটি স্পষ্ট আয়তাকার বক্সের ভেতরে থাকবে।",
        },
      },
      {
        slot: "2. Issuing Organization (ALL CAPS, Centered) + NOTICE",
        bnSlot: "প্রতিষ্ঠানের নাম (বড় হাতের) + NOTICE",
        detail: {
          en: "Name of the school/club/society on Line 1, followed by the word 'NOTICE' centered below it.",
          bn: "প্রথম লাইনে প্রতিষ্ঠানের নাম ও ঠিকানা, নিচে মাঝখানে বড় অক্ষরে 'NOTICE'।",
        },
        exampleLine: "SIJGERIA UMESH CHANDRA SMRITI SANGHA, DEBRA  /  NOTICE",
      },
      {
        slot: "3. Date (Left) + Crisp Heading (Centered)",
        bnSlot: "তারিখ (বামে) ও আকর্ষণীয় শিরোনাম (মাঝে)",
        detail: {
          en: "Put date on the left margin ('19 December 2026') and an eye-catching 3–6 word event title in the center.",
          bn: "বাম দিকে তারিখ এবং মাঝখানে ৩–৬ শব্দের স্পষ্ট শিরোনাম লিখুন।",
        },
        exampleLine: "19 December 2026   |   Annual Blood Donation & Health Camp",
      },
      {
        slot: "4. Body Answering All 5Ws (≈50 Words)",
        bnSlot: "মূল অংশ — ৫টি W (প্রায় ৫০ শব্দ)",
        detail: {
          en: "State WHO is notified, WHAT the event is, WHEN (Date & Time), WHERE (Venue), and WHOM to contact / deadline.",
          bn: "কাদের জন্য, কী অনুষ্ঠান, কবে ও কখন, কোথায় এবং কার কাছে নাম জমা দিতে হবে তা লিখুন।",
        },
      },
      {
        slot: "5. Signature, Full Name & Designation (Bottom Left)",
        bnSlot: "স্বাক্ষর, পূর্ণ নাম ও পদবি (নিচে বামে)",
        detail: {
          en: "Issuing authority's name and official role ('Secretary', 'Head Girl', 'Cultural Captain'). Add 'Countersigned by Headmaster' for WBBSE school notices.",
          bn: "জারি কারীর নাম ও পদবি। স্কুলের ক্ষেত্রে প্রয়োজনে ডানে 'Countersigned by Headmaster' দিন।",
        },
      },
    ],
    procedure: [
      {
        step: 1,
        title: { en: "Set Up the Header Skeleton First", bn: "প্রথমেই উপরের শিরোনাম কাঠামো সাজান" },
        instruction: {
          en: "Write the Issuing Institution in ALL CAPS (centered), then 'NOTICE' directly underneath, the Date on the left, and a bold centered Event Heading.",
          bn: "প্রতিষ্ঠানের নাম, নিচে NOTICE, বামে তারিখ ও মাঝে অনুষ্ঠানের শিরোনাম পরিপাটি করে লিখুন।",
        },
      },
      {
        step: 2,
        title: { en: "Open in Impersonal Third Person", bn: "Third Person-এ আনুষ্ঠানিকভাবে শুরু করুন" },
        instruction: {
          en: "Start with 'This is to inform all students / members that...' or 'All students of Classes IX–XII are hereby notified that...'. Avoid first-person 'I' or 'You'.",
          bn: "'All students/members are hereby informed that...' দিয়ে শুরু করুন—'I' বা 'You' ব্যবহার করবেন না।",
        },
      },
      {
        step: 3,
        title: { en: "Pack Exact Logistics (Date, Time, Venue, Eligibility)", bn: "তারিখ, সময়, স্থান ও যোগ্যতা স্পষ্ট লিখুন" },
        instruction: {
          en: "Give an exact upcoming date (always AFTER the notice issue date!), clear start/end time, specific venue, and any registration deadline.",
          bn: "অনুষ্ঠানের তারিখ (নোটিশের তারিখের পরে!), সময়, স্থান ও নাম নথিভুক্ত করার শেষ তারিখ উল্লেখ করুন।",
        },
      },
      {
        step: 4,
        title: { en: "Close With Contact Authority & Draw the Box", bn: "যোগাযোগের নির্দেশ ও স্বাক্ষর দিয়ে বক্স টানুন" },
        instruction: {
          en: "End with 'For further details, contact the undersigned.' followed by Name and Designation on the bottom left. Enclose everything inside a clean box.",
          bn: "'For further details, contact the undersigned.' লিখে বামে স্বাক্ষর ও পদবি বসান এবং পুরো অংশটি বক্সে ঘিরে দিন।",
        },
      },
    ],
    phraseBank: [
      {
        purpose: { en: "Standard Notice Openings", bn: "বিজ্ঞপ্তির আদর্শ সূচনা" },
        phrases: [
          { en: "All students / club members are hereby informed that ...", bn: "সমস্ত শিক্ষার্থী / ক্লাব সদস্যদের জানানো যাচ্ছে যে..." },
          { en: "This is to notify all residents that [Organization] is organizing ...", bn: "সকল বাসিন্দাকে জানানো হচ্ছে যে [প্রতিষ্ঠান] আয়োজন করছে..." },
        ],
      },
      {
        purpose: { en: "Registration & Contact Closings", bn: "নাম জমা ও যোগাযোগ" },
        phrases: [
          { en: "Interested participants are requested to submit their names to the undersigned by [Date].", bn: "আগ্রহী প্রতিযোগীদের [তারিখ]-এর মধ্যে নিম্নস্বাক্ষরকারীর কাছে নাম জমা দিতে অনুরোধ করা হচ্ছে।" },
          { en: "For further queries, please contact the undersigned during working hours.", bn: "অতিরিক্ত তথ্যের জন্য কাজের সময়ে নিম্নস্বাক্ষরকারীর সাথে যোগাযোগ করুন।" },
        ],
      },
    ],
    dos: [
      { en: "Always enclose the entire Notice in a neat rectangular box.", bn: "সম্পূর্ণ নোটিশটি অবশ্যই বক্সের মধ্যে রাখুন।" },
      { en: "Ensure the event date is chronologically AFTER the Notice issue date.", bn: "অনুষ্ঠানের তারিখ অবশ্যই নোটিশ প্রকাশের তারিখের পরের দিন হতে হবে।" },
      { en: "Stick strictly to Third Person ('the undersigned', 'students', 'members').", bn: "পুরো বিজ্ঞপ্তিতে Third Person ('the undersigned') বজায় রাখুন।" },
    ],
    donts: [
      { en: "Never use 'I', 'me', 'my', or 'you' inside a formal Notice.", bn: "বিজ্ঞপ্তির ভেতরে কখনো 'I', 'my' বা 'you' লিখবেন না।" },
      { en: "Never exceed the tight ~50–70 word body limit with unnecessary stories.", bn: "অপ্রয়োজনীয় বর্ণনা বাড়িয়ে ৫০–৭০ শব্দের সীমা অতিক্রম করবেন না।" },
    ],
    rubric: [
      {
        criterion: { en: "Box & 5-Part Header/Footer Format", bn: "বক্স ও সঠিক ফরম্যাট" },
        weight: "30%",
        whatExaminersCheck: { en: "Box, Organization, NOTICE, Date, Heading, Signature & Designation.", bn: "বক্স, প্রতিষ্ঠানের নাম, NOTICE, তারিখ, শিরোনাম ও পদবি।" },
      },
      {
        criterion: { en: "5Ws Completeness", bn: "৫টি W-এর উপস্থিতি" },
        weight: "45%",
        whatExaminersCheck: { en: "What, When (Date + Time), Where, Who, and Deadline/Contact.", bn: "কী, কবে, কখন, কোথায় ও যোগাযোগের স্পষ্ট তথ্য।" },
      },
      {
        criterion: { en: "Conciseness & Impersonal Grammar", bn: "সংক্ষিপ্ততা ও ব্যাকরণ" },
        weight: "25%",
        whatExaminersCheck: { en: "Crisp ~50–65 words, zero 1st/2nd person pronouns, clean passive/future tense.", bn: "সংক্ষিপ্ত শব্দসংখ্যা ও নির্ভুল Third-Person ব্যাকরণ।" },
      },
    ],
    models: [
      {
        id: "notice-tree-plantation",
        title: { en: "Model 1: Community Club Notice — 'Ek Ped Maa Ke Naam' Tree Plantation Drive", bn: "নমুনা ১: ক্লাবের বিজ্ঞপ্তি — বৃক্ষরোপণ ও চারা বিতরণ কর্মসূচি" },
        level: "Board / Community / B1",
        prompt: {
          en: "As Secretary of your local community club, draft a Notice (~60 words) inviting members and students to join an upcoming Tree Plantation & Sapling Distribution Drive.",
          bn: "ক্লাব সম্পাদক হিসেবে আসন্ন বৃক্ষরোপণ ও চারা বিতরণ কর্মসূচিতে যোগদানের আহ্বান জানিয়ে একটি Notice লেখো।",
        },
        layout: "notice",
        metaHeader: {
          orgName: "SIJGERIA UMESH CHANDRA SMRITI SANGHA, DEBRA",
          docBadge: "NOTICE",
          date: "19 December 2026",
          headline: "Green Village Tree Plantation Drive",
          signatureName: "Suman Sasmal",
          designation: "Secretary, Eco & Youth Wing",
        },
        bodyParagraphs: [
          "All club members and local students are hereby informed that the Sangha is organizing a community Tree Plantation & Free Sapling Distribution Drive on Sunday, 27 December 2026, from 8:00 a.m. to 11:30 a.m. at the Club Ground and adjacent canal road.",
          "Over 300 native fruit and shade saplings will be planted and distributed free of cost. Volunteers wishing to participate are requested to register their names with the undersigned by 24 December 2026.",
        ],
        annotations: [
          { en: "Answers all 5Ws cleanly: Who (members & students), What (Tree Plantation Drive), When (27 Dec 2026, 8:00–11:30 a.m.), Where (Club Ground), Deadline (24 Dec).", bn: "৫টি W-এর প্রতিটি তথ্য মাত্র ৬৫ শব্দের মধ্যে নিখুঁতভাবে সাজানো হয়েছে।" },
          { en: "Strictly Third Person ('the undersigned') — zero 'I/you'.", bn: "সম্পূর্ণ Third Person বজায় রাখা হয়েছে।" },
        ],
      },
      {
        id: "notice-inter-school-debate",
        title: { en: "Model 2: School Notice — Inter-School English Debate Competition", bn: "নমুনা ২: বিদ্যালয়ের বিজ্ঞপ্তি — আন্তঃবিদ্যালয় ইংরেজি বিতর্ক প্রতিযোগিতা" },
        level: "CBSE / WBBSE / B1",
        prompt: {
          en: "As Cultural Secretary of your school, write a Notice (~55 words) inviting students of Classes IX–XII to register for an Inter-School English Debate Competition.",
          bn: "বিদ্যালয়ের সাংস্কৃতিক সম্পাদক হিসেবে নবম–দ্বাদশ শ্রেণির শিক্ষার্থীদের আন্তঃবিদ্যালয় ইংরেজি বিতর্ক প্রতিযোগিতায় নাম নথিভুক্তির জন্য একটি Notice লেখো।",
        },
        layout: "notice",
        metaHeader: {
          orgName: "DEBRA HARIMATI SARASWAT VIDYAMANDIR, PASCHIM MEDINIPUR",
          docBadge: "NOTICE",
          date: "19 December 2026",
          headline: "Inter-School English Debate Competition",
          signatureName: "Ananya Das",
          designation: "Cultural Secretary (Countersigned by Headmaster)",
        },
        bodyParagraphs: [
          "Students of Classes IX to XII are hereby informed that the school is hosting an Inter-School English Debate Competition on Friday, 8 January 2027, at 10:30 a.m. in the Rabindra Auditorium. The motion is: 'Digital Classrooms Can Replace Traditional Textbooks.'",
          "Interested speakers must submit their names to the undersigned on or before 3 January 2027 for preliminary auditions.",
        ],
        annotations: [
          { en: "Includes the exact debate motion, target classes, audition deadline, and school countersignature note.", bn: "বিতর্কের বিষয়, শ্রেণি, সময়, স্থান ও অডিশনের শেষ তারিখ—সবকিছুই স্পষ্ট।" },
        ],
      },
    ],
    checklist: [
      { en: "Is the entire Notice enclosed inside a box?", bn: "সম্পূর্ণ বিজ্ঞপ্তিটি কি বক্সের ভেতরে আছে?" },
      { en: "Did I include Organization Name, NOTICE, Date, Event Heading, and Signature/Designation?", bn: "প্রতিষ্ঠান, NOTICE, তারিখ, শিরোনাম ও স্বাক্ষর—সব অংশ আছে কি?" },
      { en: "Are Date, Time, Venue, and Registration Deadline clearly stated?", bn: "তারিখ, সময়, স্থান ও শেষ তারিখ স্পষ্ট লেখা হয়েছে কি?" },
      { en: "Did I avoid 'I/we/you' and stay around 50–70 words?", bn: "Third Person ও ~৫০–৭০ শব্দের সীমা মানা হয়েছে কি?" },
    ],
    practicePrompts: [
      {
        id: "prac-notice-1",
        title: { en: "Lost & Found School Notice", bn: "হারানো ও প্রাপ্তি বিজ্ঞপ্তি" },
        prompt: {
          en: "Draft a 50-word Notice for your school noticeboard reporting a lost wrist-watch / geometry box left in the computer lab and promising a small treat to the finder.",
          bn: "কম্পিউটার ল্যাবে হারিয়ে যাওয়া একটি ঘড়ি বা বই খুঁজে পাওয়ার অনুরোধ জানিয়ে স্কুলের নোটিশবোর্ডের জন্য ৫০ শব্দের Notice লেখো।",
        },
        hints: ["Heading: LOST! LOST! LOST!", "Describe brand/color/time lost", "State class & contact point"],
      },
    ],
  },

  // =========================================================================
  // W10: NEWSPAPER & EVENT REPORT WRITING
  // =========================================================================
  {
    number: "10",
    slug: "report-writing",
    category: "journalistic",
    title: {
      en: "Newspaper & Event Report Writing",
      bn: "সংবাদ ও অনুষ্ঠান প্রতিবেদন (Report Writing)",
    },
    subtitle: {
      en: "Master the journalistic Inverted Pyramid — punchy headlines, datelines, 5Ws+1H lead paragraphs, eyewitness quotes, and official follow-up.",
      bn: "সংবাদপত্রের Inverted Pyramid পদ্ধতিতে আকর্ষণীয় শিরোনাম, Dateline, Lead Paragraph ও প্রত্যক্ষদর্শীর বিবরণসহ প্রতিবেদন লেখা শিখুন।",
    },
    overview: {
      en: "Report Writing covers two major exam formats: (1) Newspaper Reports (accidents, floods, civic drives, science exhibitions) and (2) School/College Magazine Event Reports. Both rely on objective Past Tense, Passive Voice where natural, and the Inverted Pyramid (most critical facts FIRST, background details later).",
      bn: "Report Writing দুই ধরনের হয়: (১) সংবাদপত্রের প্রতিবেদন (দুর্ঘটনা, বন্যা, অভিযান) এবং (২) বিদ্যালয় বা প্রতিষ্ঠানের অনুষ্ঠান প্রতিবেদন। উভয় ক্ষেত্রেই অতীত কাল (Past Tense), নিরপেক্ষ ভাষা এবং Inverted Pyramid (সবচেয়ে জরুরি তথ্য সবার আগে) অনুসরণ করতে হয়।",
    },
    cefr: "B1 – C1",
    wordLimitLabel: "150 – 200 words",
    targetMinWords: 140,
    targetMaxWords: 220,
    tone: { en: "Factual, Objective & Past-Tense", bn: "তথ্যনিষ্ঠ, নিরপেক্ষ ও অতীত কাল" },
    examTags: ["WBCS / PSC / SSC", "Board Exams (WBBSE/CBSE/ISC)"],
    blueprint: [
      {
        slot: "1. Punchy Headline (Present Simple / Elliptical)",
        bnSlot: "আকর্ষণীয় শিরোনাম (সংক্ষিপ্ত Present / Passive)",
        detail: {
          en: "Headline grammar drops articles & 'be' ('12 Injured as Bus Skids on Foggy Highway' — NO full stop!).",
          bn: "সংক্ষিপ্ত ও তথ্যবহুল শিরোনাম (সংবাদপত্রে a/the/is বাদ যায়, শেষে ফুলস্টপ নয়)।",
        },
        exampleLine: "Over 400 Saplings Planted in Debra Eco-Drive",
      },
      {
        slot: "2. Byline",
        bnSlot: "প্রতিবেদকের পরিচয় (Byline)",
        detail: {
          en: "'— By a Staff Reporter' (newspaper) or '— By Riya Sen, Class XII' (school magazine).",
          bn: "সংবাদপত্রে 'By a Staff Reporter' এবং স্কুল ম্যাগাজিনে নিজের নাম ও শ্রেণি।",
        },
      },
      {
        slot: "3. Dateline + Lead Paragraph (5Ws + 1H)",
        bnSlot: "স্থান-তারিখ (Dateline) ও প্রথম অনুচ্ছেদ",
        detail: {
          en: "'Kharagpur, 19 December:' followed by WHAT happened, WHEN, WHERE, WHO was involved, and WHY/HOW in 2–3 tight sentences.",
          bn: "'খড়গপুর, ১৯ ডিসেম্বর:' দিয়ে শুরু করে ২–৩ বাক্যেই মূল ঘটনা, সময়, স্থান ও কারণ জানিয়ে দিন।",
        },
      },
      {
        slot: "4. Detailed Body + Eyewitness / Chief Guest Quote",
        bnSlot: "বিস্তারিত বিবরণ ও প্রত্যক্ষদর্শী/অতিথির মন্তব্য",
        detail: {
          en: "Chronological unfolding of the incident or event, key statistics, and 1 brief realistic quote in quotation marks.",
          bn: "ঘটনার ধারাবাহিক বিবরণ, পরিসংখ্যান ও প্রত্যক্ষদর্শী বা প্রধান অতিথির একটি সংক্ষিপ্ত উদ্ধৃতি দিন।",
        },
      },
      {
        slot: "5. Relief, Police Action or Concluding Takeaway",
        bnSlot: "প্রশাসনিক পদক্ষেপ বা অনুষ্ঠানের সমাপ্তি",
        detail: {
          en: "State medical/police inquiry (for accidents) or prize distribution & vote of thanks (for events).",
          bn: "দুর্ঘটনায় উদ্ধারকাজ ও তদন্ত, আর অনুষ্ঠানে পুরস্কার বিতরণ ও ধন্যবাদ জ্ঞাপন দিয়ে শেষ করুন।",
        },
      },
    ],
    procedure: [
      {
        step: 1,
        title: { en: "Write a Crisp Headline in Newspaper Style", bn: "সংবাদপত্রের ধরনে সংক্ষিপ্ত শিরোনাম দিন" },
        instruction: {
          en: "Keep it 5–9 words. Drop 'a/an/the' and auxiliary 'was/were' (e.g., 'Fire Guts Textile Warehouse; No Casualties' instead of a long full sentence).",
          bn: "৫–৯ শব্দের মধ্যে মূল ঘটনাটি চমকপ্রদভাবে তুলে ধরুন—অপ্রয়োজনীয় a/the/was বাদ দিন।",
        },
      },
      {
        step: 2,
        title: { en: "Open With Place & Date + The 5Ws Lead", bn: "Dateline দিয়ে ৫Ws-সহ Lead Paragraph লিখুন" },
        instruction: {
          en: "Start Paragraph 1 with 'City, Date:' and summarize the entire event in 2–3 crisp Past Tense sentences so even a hurried reader gets the complete story.",
          bn: "'শহর, তারিখ:' লিখে প্রথম ২–৩ বাক্যেই কী, কখন, কোথায় ও কীভাবে ঘটল তা Past Tense-এ জানিয়ে দিন।",
        },
      },
      {
        step: 3,
        title: { en: "Expand Details & Add One Authentic Quote", bn: "বিস্তারিত তথ্য ও একটি বাস্তবসম্মত উদ্ধৃতি দিন" },
        instruction: {
          en: "Use Paragraph 2 to report sequence, exact numbers, and one direct/indirect statement from an eyewitness, doctor, police officer, or chief guest.",
          bn: "২য় অনুচ্ছেদে ঘটনার ধারাবাহিকতা, সংখ্যা এবং একজন প্রত্যক্ষদর্শী বা কর্মকর্তার সংক্ষিপ্ত বক্তব্য যোগ করুন।",
        },
      },
      {
        step: 4,
        title: { en: "Finish With Official Action or Event Wrap-Up", bn: "বর্তমান অবস্থা বা সমাপ্তি দিয়ে শেষ করুন" },
        instruction: {
          en: "Close objectively without personal emotional bias ('I felt very sad' is strictly forbidden in news reporting!).",
          bn: "ব্যক্তিগত আবেগ ('I felt very sad') বাদ দিয়ে নিরপেক্ষভাবে উদ্ধার, তদন্ত বা সমাপ্তি অনুষ্ঠান উল্লেখ করুন।",
        },
      },
    ],
    phraseBank: [
      {
        purpose: { en: "Accident / Calamity Leads", bn: "দুর্ঘটনা ও দুর্যোগের প্রতিবেদন" },
        phrases: [
          { en: "At least [N] people were injured when ... early yesterday morning.", bn: "গতকাল ভোরে ... অন্তত [N] জন আহত হয়েছেন।" },
          { en: "Local residents rushed to the spot and assisted rescue teams before ...", bn: "স্থানীয় বাসিন্দারা ঘটনাস্থলে ছুটে এসে উদ্ধারকাজে সহায়তা করেন..." },
          { en: "Police have registered a case and launched an inquiry into the exact cause.", bn: "পুলিশ মামলা রুজু করে প্রকৃত কারণ অনুসন্ধানে তদন্ত শুরু করেছে।" },
        ],
      },
      {
        purpose: { en: "Event / Cultural Report Stems", bn: "অনুষ্ঠান ও প্রদর্শনী প্রতিবেদন" },
        phrases: [
          { en: "The event was inaugurated by [Chief Guest] with the lighting of the ceremonial lamp.", bn: "প্রদীপ প্রজ্বলনের মাধ্যমে [প্রধান অতিথি] অনুষ্ঠানের উদ্বোধন করেন।" },
          { en: "The programme concluded with a formal vote of thanks and the National Anthem.", bn: "আনুষ্ঠানিক ধন্যবাদ জ্ঞাপন ও জাতীয় সংগীতের মাধ্যমে অনুষ্ঠান সমাপ্ত হয়।" },
        ],
      },
    ],
    dos: [
      { en: "Use Past Tense & Passive Voice naturally ('were rushed to hospital', 'was inaugurated by').", bn: "অতীত কাল ও উপযুক্ত Passive Voice ব্যবহার করুন।" },
      { en: "Include Byline and Dateline (Place, Date) before the Lead Paragraph.", bn: "Byline এবং স্থান-তারিখ (Dateline) অবশ্যই উল্লেখ করুন।" },
      { en: "Maintain strict third-person journalistic objectivity.", bn: "সম্পূর্ণ নিরপেক্ষ Third Person সাংবাদিক ভাষা বজায় রাখুন।" },
    ],
    donts: [
      { en: "Never insert personal opinions ('I think the driver should be punished').", bn: "নিজস্ব মতামত বা আবেগ কখনো প্রতিবেদনে ঢোকাবেন না।" },
      { en: "Do not leave out the Headline or Byline.", bn: "শিরোনাম ও Byline কখনো বাদ দেবেন না।" },
    ],
    rubric: [
      {
        criterion: { en: "Headline, Byline & Dateline", bn: "শিরোনাম, Byline ও Dateline" },
        weight: "25%",
        whatExaminersCheck: { en: "Crisp newspaper headline, byline, and Place/Date header.", bn: "সংক্ষিপ্ত শিরোনাম, প্রতিবেদকের নাম ও স্থান-তারিখ।" },
      },
      {
        criterion: { en: "Inverted Pyramid & 5Ws", bn: "তথ্যবিন্যাস ও ৫Ws" },
        weight: "45%",
        whatExaminersCheck: { en: "Key facts upfront, eyewitness/guest quote, official follow-up.", bn: "শুরুতেই মূল তথ্য, উদ্ধৃতি ও পরবর্তী পদক্ষেপ।" },
      },
      {
        criterion: { en: "Objective Past-Tense Grammar", bn: "নিরপেক্ষ অতীত কালের ব্যাকরণ" },
        weight: "30%",
        whatExaminersCheck: { en: "Consistent Past Tense, accurate reported speech, clean punctuation.", bn: "সঠিক Past Tense ও উদ্ধৃতিচিহ্নের নির্ভুল ব্যবহার।" },
      },
    ],
    models: [
      {
        id: "report-highway-fog",
        title: { en: "Model 1: Newspaper Report — Dense Fog Triggers Multi-Vehicle Pile-Up on NH-16", bn: "নমুনা ১: সংবাদপত্রের প্রতিবেদন — ঘন কুয়াশায় জাতীয় সড়কে দুর্ঘটনা" },
        level: "WBCS / Board / B2",
        prompt: {
          en: "Write a newspaper report (160–190 words) on a highway traffic accident caused by dense winter fog, covering rescue efforts and police response.",
          bn: "ঘন শীতের কুয়াশায় জাতীয় সড়কে যানজট ও দুর্ঘটনা, উদ্ধারকাজ এবং পুলিশের পদক্ষেপ নিয়ে ১৬০–১৯০ শব্দের একটি সংবাদ প্রতিবেদন লেখো।",
        },
        layout: "report",
        metaHeader: {
          headline: "Dense Fog Triggers 4-Vehicle Pile-Up on NH-16; Six Injured",
          byline: "By a Staff Reporter",
          dateline: "Debra, 19 December:",
        },
        bodyParagraphs: [
          "Six passengers sustained injuries early Saturday morning when four vehicles collided in a chain reaction near Debra Toll Plaza on National Highway 16 amid near-zero winter visibility. No fatalities were reported.",
          "According to highway patrol officers, the mishap occurred around 6:15 a.m. when a Kolkata-bound goods truck braked abruptly to avoid a stray animal. A private bus and two passenger cars trailing close behind failed to spot its tail-lights in the thick mist and rammed into each other. Local villagers and toll-plaza staff rushed immediately to the spot, pulling trapped passengers from the damaged bus before ambulances arrived.",
          "'Visibility dropped below ten metres within minutes, and most vehicles were travelling without fog lamps,' said Sub-Inspector A. Ghosh of Debra Traffic Guard. The injured were admitted to Debra Super Speciality Hospital, where four were discharged after first aid while two remain under stable observation.",
          "Cranes cleared the wreckage by 8:30 a.m., restoring normal Kolkata–Kharagpur traffic. Highway authorities have urged motorists to install reflective tape and restrict early-morning speeds during winter fog alerts.",
        ],
        annotations: [
          { en: "Classic Inverted Pyramid: Paragraph 1 delivers exact count, location, time, cause, and zero-fatality status immediately.", bn: "প্রথম অনুচ্ছেদেই সংখ্যা, স্থান, সময়, কারণ ও হতাহতের খবর স্পষ্টভাবে দেওয়া হয়েছে।" },
          { en: "Includes a realistic attributed quote and concludes with traffic restoration and official advisory.", bn: "কর্তৃপক্ষের উদ্ধৃতি ও উদ্ধারকাজের পূর্ণাঙ্গ বিবরণ প্রতিবেদনটিকে প্রামাণ্য করেছে।" },
        ],
      },
      {
        id: "report-science-exhibition",
        title: { en: "Model 2: Event Report — Annual Science & Innovation Exhibition", bn: "নমুনা ২: অনুষ্ঠান প্রতিবেদন — বার্ষিক বিজ্ঞান ও উদ্ভাবন প্রদর্শনী" },
        level: "School Magazine / B1–B2",
        prompt: {
          en: "Write an event report (150–180 words) for your school/college magazine on an Annual Science & Green Technology Exhibition.",
          bn: "বিদ্যালয় বা কলেজের বার্ষিক বিজ্ঞান ও পরিবেশবান্ধব প্রযুক্তি প্রদর্শনী নিয়ে ম্যাগাজিনের জন্য একটি প্রতিবেদন লেখো।",
        },
        layout: "report",
        metaHeader: {
          headline: "Young Innovators Shine at Annual Science & Green Tech Expo",
          byline: "By Priya Mukherjee, Class XII",
          dateline: "Midnapore, 19 December:",
        },
        bodyParagraphs: [
          "Over 600 students, parents, and visiting faculty attended the Annual Science & Green Technology Exhibition hosted at Vidyasagar Academy Hall on Friday, 18 December. The exhibition aimed to inspire practical, low-cost engineering solutions for everyday rural and urban challenges.",
          "The programme was inaugurated at 10:00 a.m. by Dr. S. K. Roy, Professor of Physics at IIT Kharagpur, who praised the students' curiosity during his keynote address. Forty-eight student teams displayed working prototypes ranging from solar-powered drip irrigation controllers and rainwater-harvesting filters to bilingual grammar-learning web applications.",
          "'True scientific temper begins when students solve problems right outside their own classrooms,' Dr. Roy remarked while inspecting the Eco-Energy pavilion. A three-member jury evaluated each project on originality, affordability, and live demonstration clarity. Team SolarSense of Class XI clinched First Prize for its automated crop-moisture alert device.",
          "The vibrant day concluded at 4:00 p.m. with prize distribution by the Principal and a warm vote of thanks from the Science Club Coordinator.",
        ],
        annotations: [
          { en: "Vibrant yet factual magazine register with exact attendance, team counts, chief guest quote, and winner details.", bn: "সঠিক সংখ্যা, প্রধান অতিথির উদ্ধৃতি ও বিজয়ী দলের বিবরণ প্রতিবেদনটিকে প্রাণবন্ত করেছে।" },
        ],
      },
    ],
    checklist: [
      { en: "Did I include a punchy Headline (no full stop), Byline, and Dateline?", bn: "সংক্ষিপ্ত শিরোনাম, Byline ও স্থান-তারিখ দেওয়া হয়েছে কি?" },
      { en: "Does Paragraph 1 answer What, When, Where, Who, and Why/How?", bn: "প্রথম অনুচ্ছেদেই কি ৫Ws+1H স্পষ্ট হয়েছে?" },
      { en: "Did I include at least one attributed quote and maintain objective Past Tense?", bn: "একটি উদ্ধৃতি ও নিরপেক্ষ Past Tense বজায় রাখা হয়েছে কি?" },
    ],
    practicePrompts: [
      {
        id: "prac-report-1",
        title: { en: "Blood Donation Camp Report", bn: "রক্তদান শিবিরের প্রতিবেদন" },
        prompt: {
          en: "Write a 160-word newspaper report on a Voluntary Blood Donation Camp organized by a local youth club where 85 units of blood were collected.",
          bn: "স্থানীয় যুব ক্লাব আয়োজিত স্বেচ্ছায় রক্তদান শিবির (৮৫ ইউনিট রক্ত সংগ্রহ) নিয়ে ১৬০ শব্দের একটি সংবাদ প্রতিবেদন লেখো।",
        },
        hints: ["Headline + Byline + Dateline", "Medical team from District Hospital", "Quote from club secretary or donor", "Certificates & refreshments"],
      },
    ],
  },

  // =========================================================================
  // W11: BIOGRAPHY WRITING
  // =========================================================================
  {
    number: "11",
    slug: "biography-writing",
    category: "journalistic",
    title: {
      en: "Biography Writing",
      bn: "জীবনী রচনা (Biography Writing)",
    },
    subtitle: {
      en: "Transform chronological fact-points into graceful narrative prose covering birth, early struggles, defining milestones, awards, and enduring legacy.",
      bn: "প্রদত্ত তথ্য-সূত্র থেকে জন্ম, শিক্ষা, কর্মজীবন, পুরস্কার ও অবদান নিয়ে সাবলীল Past Tense-এ জীবনী রচনা শিখুন।",
    },
    overview: {
      en: "A Biography recounts the life and lasting contribution of a notable figure in Third Person using Past Simple (for completed events) and Present Simple (for living figures or timeless legacy). The key skill is turning choppy exam hint-notes into flowing, varied sentences—never listing bare facts mechanically.",
      bn: "কোনো মহৎ ব্যক্তির জন্ম, শৈশব, শিক্ষা, সংগ্রাম, কৃতিত্ব ও অবদান Third Person-এ ধারাবাহিকভাবে তুলে ধরাই Biography। প্রদত্ত টুকরো তথ্যগুলোকে যান্ত্রিকভাবে না বসিয়ে সুন্দর ও বৈচিত্র্যময় বাক্যে গাঁথাই এর মূল শিল্প।",
    },
    cefr: "A2 – B2",
    wordLimitLabel: "130 – 180 words",
    targetMinWords: 120,
    targetMaxWords: 200,
    tone: { en: "Respectful, Chronological & Narrative", bn: "শ্রদ্ধাশীল, কালানুক্রমিক ও বর্ণনামূলক" },
    examTags: ["Board Exams (WBBSE/CBSE)", "Academic"],
    blueprint: [
      {
        slot: "1. Title (Full Name of the Personality)",
        bnSlot: "শিরোনাম (ব্যক্তির পূর্ণ নাম)",
        detail: {
          en: "Write the subject's full name cleanly at the top.",
          bn: "ওপরে ব্যক্তির পূর্ণ নাম লিখুন।",
        },
        exampleLine: "Ishwar Chandra Vidyasagar",
      },
      {
        slot: "2. Opening Identity Hook + Birth & Parentage",
        bnSlot: "পরিচয়, জন্ম ও পিতামাতা",
        detail: {
          en: "Open with who the person is remembered as, followed by date/place of birth and parents.",
          bn: "তিনি কেন স্মরণীয় তা বলে জন্মতারিখ, জন্মস্থান ও পিতামাতার পরিচয় দিন।",
        },
      },
      {
        slot: "3. Education & Formative Turning Points",
        bnSlot: "শিক্ষা ও জীবনের মোড় ঘোরানো অধ্যায়",
        detail: {
          en: "Weave schooling, degrees, hardships, and early career milestones smoothly.",
          bn: "পড়াশোনা, প্রতিকূলতা জয় ও প্রাথমিক কর্মজীবন ধারাবাহিকভাবে লিখুন।",
        },
      },
      {
        slot: "4. Major Works, Reforms & Honours",
        bnSlot: "প্রধান অবদান, রচনা ও সম্মাননা",
        detail: {
          en: "Highlight landmark books, discoveries, social reforms, and national/international awards.",
          bn: "উল্লেখযোগ্য গ্রন্থ, আবিষ্কার, সমাজসংস্কার ও পুরস্কারসমূহ তুলে ধরুন।",
        },
      },
      {
        slot: "5. Passing (If Deceased) & Timeless Legacy",
        bnSlot: "প্রয়াণ ও চিরস্থায়ী অবদান",
        detail: {
          en: "Close with date of passing ('breathed his/her last on...') and a Present Simple tribute to their enduring inspiration.",
          bn: "প্রয়াণের তারিখ উল্লেখ করে বর্তমান কালে তাঁর চিরন্তন অনুপ্রেরণার কথা বলে শেষ করুন।",
        },
      },
    ],
    procedure: [
      {
        step: 1,
        title: { en: "Start With Identity Before Birth Date", bn: "শুধু জন্মতারিখ নয়, পরিচয় দিয়ে শুরু করুন" },
        instruction: {
          en: "Instead of a dull 'X was born on...', open strong: 'Dr. A. P. J. Abdul Kalam, celebrated as the Missile Man of India, was born on 15 October 1931 in Rameswaram...'",
          bn: "সরাসরি 'was born' না লিখে তাঁর পরিচিতি জুড়ে শুরু করুন (যেমন: 'Ishwar Chandra Vidyasagar, a towering polymath and social reformer, was born on...')।",
        },
      },
      {
        step: 2,
        title: { en: "Combine Related Hints With Appositives & Participles", bn: "Appositive ও Participle দিয়ে ছোট তথ্য জুড়ুন" },
        instruction: {
          en: "Avoid writing 12 short sentences starting with 'He... He... He...'. Merge hints cleanly using participial openings ('After completing his studies...', 'Honoured with the Nobel Prize in 1913...').",
          bn: "প্রতিটি বাক্য 'He...' দিয়ে শুরু না করে 'After graduating...', 'Known for his...' দিয়ে বৈচিত্র্য আনুন।",
        },
      },
      {
        step: 3,
        title: { en: "Use Precise Prepositions With Dates & Places", bn: "তারিখ ও স্থানের সাথে সঠিক Preposition বসান" },
        instruction: {
          en: "Remember: 'ON + exact date' (on 26 September 1820), 'IN + month/year' (in 1856), 'AT + small village' / 'IN + city/district' (at Birsingha in Paschim Medinipur).",
          bn: "নির্দিষ্ট তারিখে 'on', মাসে/সালে 'in', ছোট গ্রামে 'at' এবং জেলা/শহরে 'in' বসান।",
        },
      },
      {
        step: 4,
        title: { en: "Conclude With Enduring Legacy in Present Simple", bn: "বর্তমান কালে তাঁর চিরন্তন অবদান লিখে শেষ করুন" },
        instruction: {
          en: "After noting their passing in Past Simple, switch to Present Simple for the final tribute ('His ideals continue to inspire generations').",
          bn: "প্রয়াণের পর শেষ বাক্যে Present Simple-এ তাঁর অমর অবদান ও অনুপ্রেরণার কথা লিখুন।",
        },
      },
    ],
    phraseBank: [
      {
        purpose: { en: "Dignified Openings & Transitions", bn: "মর্যাদাপূর্ণ সূচনা ও সংযোজন" },
        phrases: [
          { en: "[Name], widely hailed as [Title], was born on [Date] at [Village] in [District].", bn: "[উপাধি] হিসেবে খ্যাত [নাম] [তারিখ]-এ [স্থান]-এ জন্মগ্রহণ করেন।" },
          { en: "Despite financial hardship, he/she displayed extraordinary brilliance from early childhood.", bn: "আর্থিক অনটন সত্ত্বেও শৈশব থেকেই তিনি অসাধারণ মেধার পরিচয় দেন।" },
          { en: "In recognition of his/her pioneering contribution, he/she was conferred the [Award] in [Year].", bn: "তাঁর অনন্য অবদানের স্বীকৃতিস্বরূপ [সাল]-এ তাঁকে [পুরস্কার] প্রদান করা হয়।" },
          { en: "He/She breathed his/her last on [Date], leaving behind a legacy that continues to inspire millions.", bn: "[তারিখ]-এ তিনি শেষ নিঃশ্বাস ত্যাগ করেন, তবে তাঁর আদর্শ আজও অগণিত মানুষকে অনুপ্রাণিত করে।" },
        ],
      },
    ],
    dos: [
      { en: "Include every single fact/year supplied in the prompt accurately.", bn: "প্রশ্নে দেওয়া প্রতিটি সাল ও তথ্য নির্ভুলভাবে যুক্ত করুন।" },
      { en: "Vary sentence openings so you don't repeat 'He was... He did... He wrote...'.", bn: "বাক্যের শুরুতে বৈচিত্র্য আনুন—বারবার 'He...' এড়িয়ে চলুন।" },
    ],
    donts: [
      { en: "Never invent false dates or alter historical facts supplied in the hints.", bn: "ভুল সাল বা কাল্পনিক ঐতিহাসিক তথ্য কখনো জুড়বেন না।" },
      { en: "Do not write a biography as bullet points—always compose flowing paragraphs.", bn: "বুলেট পয়েন্টে নয়, সাবলীল অনুচ্ছেদে জীবনী লিখুন।" },
    ],
    rubric: [
      {
        criterion: { en: "Factual Accuracy & Chronology", bn: "তথ্যের নির্ভুলতা ও কালক্রম" },
        weight: "40%",
        whatExaminersCheck: { en: "All prompt hints covered accurately in chronological order.", bn: "সব তথ্য সঠিক কালক্রমে অন্তর্ভুক্ত।" },
      },
      {
        criterion: { en: "Sentence Variety & Flow", bn: "বাক্যবৈচিত্র্য ও প্রবাহ" },
        weight: "35%",
        whatExaminersCheck: { en: "Smooth synthesis using appositives, relative clauses, and linkers.", bn: "টুকরো তথ্যগুলোকে মসৃণ বাক্যে সংযোজন।" },
      },
      {
        criterion: { en: "Tense & Preposition Precision", bn: "Tense ও Preposition-এর শুদ্ধতা" },
        weight: "25%",
        whatExaminersCheck: { en: "Past Simple for life events, on/in/at for dates & places.", bn: "সঠিক Past Simple ও on/in/at প্রিপজিশন।" },
      },
    ],
    models: [
      {
        id: "bio-vidyasagar",
        title: { en: "Model 1: Ishwar Chandra Vidyasagar", bn: "নমুনা ১: ঈশ্বরচন্দ্র বিদ্যাসাগর" },
        level: "Board / B1–B2",
        prompt: {
          en: "Write a biography (150–175 words) of Ishwar Chandra Vidyasagar based on the given points.",
          bn: "প্রদত্ত তথ্য অবলম্বনে ঈশ্বরচন্দ্র বিদ্যাসাগরের একটি জীবনী লেখো।",
        },
        sourceInput: {
          label: { en: "Input Points", bn: "প্রদত্ত তথ্যসূত্র" },
          content:
            "Born: 26 September 1820 at Birsingha, Paschim Medinipur — Parents: Thakurdas Bandyopadhyay & Bhagavati Devi — Education: Village pathshala, Sanskrit College, Kolkata (title 'Vidyasagar' in 1839) — Career: Principal of Sanskrit College (1851) — Reforms: Widow Remarriage Act (1856), founded 35 girls' schools — Books: Barnaparichay, Betal Panchabingshati — Died: 29 July 1891.",
        },
        layout: "prose",
        metaHeader: { headline: "Ishwar Chandra Vidyasagar" },
        bodyParagraphs: [
          "Ishwar Chandra Vidyasagar, one of the brightest pillars of the Bengal Renaissance, was born on 26 September 1820 at Birsingha village in Paschim Medinipur to Thakurdas Bandyopadhyay and Bhagavati Devi. Raised in humble circumstances, he displayed extraordinary intellect and relentless perseverance from childhood, reportedly studying beneath Calcutta's gas streetlamps when his family could not afford lamp oil.",
          "After completing his early schooling at the village pathshala, he enrolled at Sanskrit College in Kolkata, where his unmatched command over Sanskrit philosophy and grammar earned him the revered title 'Vidyasagar'—Ocean of Knowledge—in 1839. Appointed Principal of Sanskrit College in 1851, he modernized its curriculum and opened its doors to students across all castes. Beyond scholarship, Vidyasagar championed women's dignity with fearless compassion, spearheading the passage of the Hindu Widows' Remarriage Act in 1856 and establishing thirty-five girls' schools across Bengal. His timeless primer 'Barnaparichay' still introduces Bengali children to the alphabet, alongside classics like 'Betal Panchabingshati'.",
          "This towering humanist breathed his last on 29 July 1891, yet his courage, kindness, and devotion to education continue to illuminate Bengal and India.",
        ],
        annotations: [
          { en: "Smoothly combines birth, location ('on 26 September 1820 at Birsingha village in Paschim Medinipur'), and identity in Sentence 1.", bn: "প্রথম বাক্যেই পরিচয় ও সঠিক Preposition (on/at/in) ব্যবহার করে জন্মতথ্য যুক্ত হয়েছে।" },
          { en: "Uses varied openings ('After completing...', 'Appointed Principal...', 'Beyond scholarship...') instead of repetitive 'He...'.", bn: "বাক্যের শুরুতে বৈচিত্র্য থাকায় লেখাটি অত্যন্ত প্রাঞ্জল হয়েছে।" },
        ],
      },
      {
        id: "bio-kalam",
        title: { en: "Model 2: Dr. A. P. J. Abdul Kalam", bn: "নমুনা ২: ড. এ. পি. জে. আব্দুল কালাম" },
        level: "Board / B2",
        prompt: {
          en: "Write a 150-word biography of Dr. A. P. J. Abdul Kalam using standard biographical points.",
          bn: "ড. এ. পি. জে. আব্দুল কালামের জীবন ও কর্ম নিয়ে ১৫০ শব্দের একটি জীবনী লেখো।",
        },
        sourceInput: {
          label: { en: "Input Points", bn: "প্রদত্ত তথ্যসূত্র" },
          content:
            "Born: 15 October 1931, Rameswaram, Tamil Nadu — Parents: Jainulabdeen & Ashiamma — Education: St. Joseph's College, Tiruchirappalli; Aerospace Engineering at MIT, Madras — Career: DRDO & ISRO (SLV-III, Agni & Prithvi missiles — 'Missile Man of India') — 11th President of India (2002–2007) — Awards: Padma Bhushan, Padma Vibhushan, Bharat Ratna (1997) — Books: Wings of Fire, Ignited Minds — Died: 27 July 2015 while lecturing at IIM Shillong.",
        },
        layout: "prose",
        metaHeader: { headline: "Dr. A. P. J. Abdul Kalam" },
        bodyParagraphs: [
          "Dr. Avul Pakir Jainulabdeen Abdul Kalam, fondly remembered as the 'Missile Man of India' and the People's President, was born on 15 October 1931 in Rameswaram, Tamil Nadu, to Jainulabdeen and Ashiamma. Despite modest beginnings—selling newspapers as a boy to support his family—his curiosity for flight carried him through St. Joseph's College in Tiruchirappalli and Aerospace Engineering at the Madras Institute of Technology.",
          "Joining DRDO and later ISRO, Dr. Kalam directed India's first indigenous satellite launch vehicle (SLV-III) and led the development of the Agni and Prithvi missile systems, bolstering national self-reliance. In recognition of his monumental service, the nation honoured him with the Padma Bhushan, Padma Vibhushan, and the Bharat Ratna in 1997. Serving as India's 11th President from 2002 to 2007, he won hearts nationwide through his humility and bestselling books such as 'Wings of Fire' and 'Ignited Minds'.",
          "True to his lifelong passion for teaching, he passed away on 27 July 2015 while addressing students at IIM Shillong. His dream of an empowered youth continues to inspire learners worldwide.",
        ],
        annotations: [
          { en: "Every supplied fact flows naturally inside 3 well-proportioned paragraphs (~170 words) ending with a Present Simple legacy tribute.", bn: "সব তথ্য ৩টি সুবিন্যস্ত অনুচ্ছেদে সাজিয়ে চিরন্তন অনুপ্রেরণায় সমাপ্ত করা হয়েছে।" },
        ],
      },
    ],
    checklist: [
      { en: "Did I open with the personality's identity + exact birth date and place?", bn: "পরিচিতিসহ সঠিক জন্মতারিখ ও জন্মস্থান লেখা হয়েছে কি?" },
      { en: "Did I use accurate on/in/at prepositions with dates, years, and places?", bn: "তারিখ ও স্থানের সাথে সঠিক on/in/at বসেছে কি?" },
      { en: "Did I avoid repeating 'He/She...' at the start of every sentence?", bn: "বারবার 'He/She' পুনরাবৃত্তি এড়িয়ে বাক্যে বৈচিত্র্য এনেছি কি?" },
    ],
    practicePrompts: [
      {
        id: "prac-bio-1",
        title: { en: "Biography of Rabindranath Tagore", bn: "রবীন্দ্রনাথ ঠাকুরের জীবনী" },
        prompt: {
          en: "Write a 150-word biography using: Born 7 May 1861, Jorasanko, Kolkata — Parents: Debendranath & Sarada Devi — Disliked rigid schooling, educated at home — Founded Visva-Bharati at Santiniketan — Nobel Prize in Literature (1913) for Gitanjali — Composed national anthems of India & Bangladesh — Renounced Knighthood (1919) — Passed away 7 August 1941.",
          bn: "প্রদত্ত সূত্র অবলম্বনে রবীন্দ্রনাথ ঠাকুরের ১৫০ শব্দের একটি জীবনী লেখো।",
        },
        hints: ["Open with 'Gurudev Rabindranath Tagore, Asia's first Nobel Laureate...'", "Use Past Simple for life milestones & Present Simple for legacy"],
      },
    ],
  },

  // =========================================================================
  // W12: ARTICLE & SPEECH / DEBATE WRITING
  // =========================================================================
  {
    number: "12",
    slug: "article-and-speech-writing",
    category: "journalistic",
    title: {
      en: "Article, Speech & Debate Writing",
      bn: "নিবন্ধ, ভাষণ ও বিতর্ক রচনা (Article, Speech & Debate)",
    },
    subtitle: {
      en: "Engage readers in magazine articles and captivate live audiences in speeches and formal debates using rhetorical craft and strong structure.",
      bn: "পত্রিকার নিবন্ধ (Article) এবং মঞ্চের ভাষণ বা বিতর্কের (Speech & Debate) আকর্ষণীয় ভাষা, সম্বোধন ও যুক্তিবিন্যাস শিখুন।",
    },
    overview: {
      en: "Articles and Speeches share persuasive energy but differ in voice: an Article addresses READERS (Title + Byline + engaging hook + causes/effects/solutions), whereas a Speech or Debate addresses a LIVE AUDIENCE directly ('Respected Principal, esteemed judges, and dear friends...' + rhetorical questions + 'Thank you!').",
      bn: "Article লেখা হয় পাঠকের জন্য (শিরোনাম + Byline + আকর্ষণীয় ভূমিকা ও বিশ্লেষণ), আর Speech বা Debate লেখা হয় উপস্থিত শ্রোতাদের উদ্দেশে (সম্বোধন + সরাসরি প্রশ্ন + স্পষ্ট অবস্থান + ধন্যবাদ জ্ঞাপন)।",
    },
    cefr: "B1 – C2",
    wordLimitLabel: "160 – 220 words",
    targetMinWords: 150,
    targetMaxWords: 240,
    tone: { en: "Engaging, Persuasive & Audience-Aware", bn: "আকর্ষণীয়, যুক্তিপূর্ণ ও শ্রোতাবান্ধব" },
    examTags: ["CBSE / ISC / WBCHSE", "Public Speaking", "Competitions"],
    blueprint: [
      {
        slot: "Article Format: Title + Byline + 3–4 Crisp Paragraphs",
        bnSlot: "নিবন্ধের গঠন: শিরোনাম + Byline + ৩–৪ অনুচ্ছেদ",
        detail: {
          en: "Catchy Title → 'By [Author Name]' → Hook + Context → Analysis (Causes/Impact) → Actionable Solutions & Memorable Close.",
          bn: "আকর্ষণীয় শিরোনাম → লেখকের নাম → সূচনা → বিশ্লেষণ → বাস্তবসম্মত সমাধান।",
        },
      },
      {
        slot: "Speech Format: Formal Greeting + Topic + Engaging Body + Thank You",
        bnSlot: "ভাষণের গঠন: সম্বোধন + মূল বক্তব্য + ধন্যবাদ",
        detail: {
          en: "'Good morning, Respected Principal, teachers, and dear friends...' → State topic → 2–3 vivid points with rhetorical questions → Inspiring call to action → 'Thank you!'",
          bn: "মঞ্চ ও শ্রোতাদের সম্বোধন → বিষয়ের ঘোষণা → প্রশ্ন ও উদাহরণসহ ২–৩টি যুক্তি → আহ্বান ও 'Thank you!'।",
        },
      },
      {
        slot: "Debate Format: Chair Salutation + Explicit Stance (For / Against)",
        bnSlot: "বিতর্কের গঠন: সভাপতিকে সম্বোধন ও স্পষ্ট পক্ষ ঘোষণা",
        detail: {
          en: "Declare your exact side in Paragraph 1 ('I stand firmly in favour of / against the motion...'), counter your opponent's likely point, and close forcefully.",
          bn: "শুরুতেই 'for' না 'against' তা স্পষ্ট ঘোষণা করুন, বিপক্ষের যুক্তি খণ্ডন করুন এবং দৃঢ়ভাবে শেষ করুন।",
        },
      },
    ],
    procedure: [
      {
        step: 1,
        title: { en: "Choose the Exact Voice (Reader vs. Live Audience)", bn: "পাঠক বনাম শ্রোতা অনুযায়ী ভঙ্গি ঠিক করুন" },
        instruction: {
          en: "For an Article, include a catchy Title + Byline and address readers thoughtfully. For a Speech/Debate, open with a formal salutation to the audience/judges and speak directly using 'we' and 'you'.",
          bn: "Article-এ শিরোনাম ও Byline দিন; Speech বা Debate-এ অবশ্যই উপস্থিত অতিথি, বিচারক ও বন্ধুদের সম্বোধন করে সরাসরি কথা বলুন।",
        },
      },
      {
        step: 2,
        title: { en: "Hook Attention in the First 2 Sentences", bn: "প্রথম দুই বাক্যেই মনোযোগ আকর্ষণ করুন" },
        instruction: {
          en: "Open with a striking rhetorical question ('How many times did you unlock your phone before breakfast today?'), a crisp statistic, or a vivid contrast.",
          bn: "একটি চমকপ্রদ প্রশ্ন, পরিসংখ্যান বা বাস্তব তুলনা দিয়ে শুরু করলে পাঠক-শ্রোতা শুরু থেকেই যুক্ত হয়।",
        },
      },
      {
        step: 3,
        title: { en: "Apply the Rule of Three & Concrete Examples", bn: "তিনটি মূল যুক্তি ও বাস্তব উদাহরণ সাজান" },
        instruction: {
          en: "Structure the core around 2–3 memorable points. In Debates, explicitly challenge one opponent argument ('My worthy opponent may argue that..., yet...').",
          bn: "২–৩টি জোরালো পয়েন্ট সাজান এবং বিতর্কে অবশ্যই বিপক্ষের একটি সম্ভাব্য যুক্তি খণ্ডন করুন।",
        },
      },
      {
        step: 4,
        title: { en: "End With a Memorable Call to Action", bn: "স্মরণীয় আহ্বান ও সমাপ্তি টানুন" },
        instruction: {
          en: "Leave the audience with one clear action they can take today—and always end a Speech or Debate with 'Thank you!'",
          bn: "শেষে শ্রোতাদের মনে গেঁথে থাকার মতো একটি স্পষ্ট বার্তা দিন এবং ভাষণ/বিতর্কের শেষে 'Thank you!' লিখুন।",
        },
      },
    ],
    phraseBank: [
      {
        purpose: { en: "Speech & Debate Openings", bn: "ভাষণ ও বিতর্কের সূচনা" },
        phrases: [
          { en: "Respected Chairperson, honourable judges, teachers, and my dear friends, a very good morning to one and all.", bn: "মাননীয় সভাপতি, বিচারকমণ্ডলী, শিক্ষকবৃন্দ ও প্রিয় বন্ধুরা, সবাইকে সুপ্রভাত।" },
          { en: "Today, I stand firmly in favour of / strongly against the motion that ...", bn: "আজ আমি ... প্রস্তাবটির সপক্ষে / বিপক্ষে দৃঢ়ভাবে আমার বক্তব্য রাখছি।" },
        ],
      },
      {
        purpose: { en: "Rhetorical Devices & Rebuttal", bn: "বক্তৃতার অলংকার ও যুক্তিখণ্ডন" },
        phrases: [
          { en: "Pause for a moment and ask yourself: ...", bn: "এক মুহূর্ত থেমে নিজেকে প্রশ্ন করুন..." },
          { en: "My worthy opponent might claim that ...; however, the ground reality proves otherwise.", bn: "আমার প্রতিপক্ষ হয়তো বলবেন...; কিন্তু বাস্তব চিত্র সম্পূর্ণ ভিন্ন কথা বলে।" },
        ],
      },
    ],
    dos: [
      { en: "Always write a catchy Title + Byline for an Article.", bn: "Article-এ আকর্ষণীয় শিরোনাম ও Byline অবশ্যই লিখুন।" },
      { en: "Always open a Speech/Debate with an audience salutation and close with 'Thank you!'.", bn: "ভাষণ ও বিতর্কের শুরুতে সম্বোধন এবং শেষে 'Thank you!' লিখুন।" },
      { en: "In a Debate, pick ONE clear side (For OR Against) — never sit on the fence.", bn: "বিতর্কে অবশ্যই একটি স্পষ্ট পক্ষ (পক্ষে অথবা বিপক্ষে) বেছে নিন।" },
    ],
    donts: [
      { en: "Do not put 'Good morning everyone' inside a newspaper/magazine Article.", bn: "ম্যাগাজিনের Article-এ কখনো 'Good morning everyone' লিখবেন না।" },
      { en: "Do not sit in the middle during a formal Debate—defend your chosen stance decisively.", bn: "বিতর্কে মাঝামাঝি অবস্থান নেবেন না—নিজের পক্ষ দৃঢ়ভাবে প্রতিষ্ঠা করুন।" },
    ],
    rubric: [
      {
        criterion: { en: "Format & Audience Voice", bn: "ফরম্যাট ও শ্রোতা/পাঠক সংযোগ" },
        weight: "25%",
        whatExaminersCheck: { en: "Title/Byline (Article) or Salutation/Stance/Thank you (Speech/Debate).", bn: "নিবন্ধ বা ভাষণ/বিতর্কের নির্ভুল কাঠামো ও সুর।" },
      },
      {
        criterion: { en: "Persuasive Depth & Evidence", bn: "যুক্তির গভীরতা ও উদাহরণ" },
        weight: "45%",
        whatExaminersCheck: { en: "Compelling hook, logical points, rebuttal (for debate), practical call to action.", bn: "শক্তিশালী সূচনা, বাস্তব যুক্তি ও কার্যকর সমাধান।" },
      },
      {
        criterion: { en: "Rhetorical Fluency & Grammar", bn: "ভাষার প্রাঞ্জলতা ও শুদ্ধতা" },
        weight: "30%",
        whatExaminersCheck: { en: "Rhetorical questions, parallelism, crisp vocabulary, clean grammar.", bn: "সমান্তরাল বাক্য, বলিষ্ঠ শব্দচয়ন ও নির্ভুল ব্যাকরণ।" },
      },
    ],
    models: [
      {
        id: "article-digital-detox",
        title: { en: "Model 1: Magazine Article — Reclaiming Focus in the Age of Infinite Scroll", bn: "নমুনা ১: ম্যাগাজিন নিবন্ধ — ডিজিটাল আসক্তির যুগে মনোযোগ পুনরুদ্ধার" },
        level: "CBSE / ISC / B2–C1",
        prompt: {
          en: "Write a magazine article (170–200 words) on how constant smartphone notifications erode student concentration and how to build a healthy digital balance.",
          bn: "অবিরাম স্মার্টফোন নোটিফিকেশন কীভাবে শিক্ষার্থীদের মনোযোগ নষ্ট করছে এবং এর সমাধান কী—১৭০–২০০ শব্দে একটি নিবন্ধ লেখো।",
        },
        layout: "prose",
        metaHeader: {
          headline: "Reclaiming Deep Focus in the Age of Infinite Scroll",
          byline: "By Kabir Chatterjee",
        },
        bodyParagraphs: [
          "How many times have you unlocked your smartphone in the last hour without remembering why? For millions of students today, a five-minute study break quietly dissolves into forty minutes of short videos and endless notifications, leaving the mind fatigued before real learning even begins.",
          "Cognitive research shows that every brief phone interruption costs far more than a few seconds: it fractures working memory and forces the brain to rebuild concentration from scratch. Over weeks, this habit of rapid switching weakens deep reading comprehension, disrupts restorative sleep, and fuels quiet anxiety about unfinished goals.",
          "Fortunately, restoring focus does not require abandoning technology altogether; it requires intentional boundaries. Switching non-essential notifications off, keeping the phone in another room during fifty-minute study sprints, and replacing late-night scrolling with ten pages of physical reading can dramatically sharpen mental clarity within a single fortnight.",
          "Technology was built to serve human ambition, not hijack human attention. The sooner we master our screens instead of letting them master us, the richer our learning—and our lives—will become.",
        ],
        annotations: [
          { en: "Opens with a direct rhetorical question that hooks every reader instantly.", bn: "প্রথম বাক্যের প্রশ্নটি পাঠকের সাথে তাৎক্ষণিক সংযোগ তৈরি করে।" },
          { en: "Follows the exact Article arc: Hook → Root Impact → Practical Solutions → Quotable Finale.", bn: "আকর্ষণীয় সূচনা → প্রভাব → বাস্তব সমাধান → স্মরণীয় উপসংহার।" },
        ],
      },
      {
        id: "debate-exams-vs-projects",
        title: { en: "Model 2: Formal Debate Speech (For the Motion) — Skill-Based Projects Over Rote Exams", bn: "নমুনা ২: বিতর্ক ভাষণ (পক্ষে) — মুখস্থ পরীক্ষার চেয়ে দক্ষতাভিত্তিক মূল্যায়ন" },
        level: "Debate / B2–C1",
        prompt: {
          en: "Write a debate speech (170–200 words) speaking FOR the motion: 'Continuous Project-Based Assessment Is Superior to One-Day Rote Examinations.'",
          bn: "'মুখস্থনির্ভর একদিনের পরীক্ষার চেয়ে ধারাবাহিক প্রজেক্টভিত্তিক মূল্যায়ন শ্রেয়'—এই প্রস্তাবের পক্ষে ১৭০–২০০ শব্দের একটি বিতর্ক ভাষণ লেখো।",
        },
        layout: "prose",
        metaHeader: {
          headline: "Debate (For the Motion): Continuous Projects Over One-Day Rote Exams",
        },
        bodyParagraphs: [
          "Respected Chairperson, honourable judges, teachers, and my worthy opponents, a very good morning to you all. Today, I stand firmly in favour of the motion that continuous project-based assessment is far superior to one-day rote examinations.",
          "Ask yourselves a simple question: can a single three-hour memory test truly measure a student's creativity, teamwork, or problem-solving grit? Under traditional rote exams, a bright learner who falls ill on exam morning or freezes under clock pressure is unfairly judged for an entire year's work. By contrast, continuous project-based assessment rewards steady effort, real-world research, lab experiments, and original thinking.",
          "My worthy opponents may argue that standardized written exams are easier to grade objectively. Yet clear scoring rubrics, oral project defenses, and documented portfolios maintain complete fairness while preparing students for real workplaces—where nobody asks you to recite definitions from memory, only to solve problems.",
          "Let us move beyond testing how much students can memorize and start celebrating what they can build, analyze, and create. Thank you!",
        ],
        annotations: [
          { en: "Opens with formal Chair/Judge salutation and unmistakable stance declaration ('stand firmly in favour of the motion').", bn: "সঠিক সম্বোধন ও স্পষ্ট পক্ষ ঘোষণার মাধ্যমে বিতর্কের আদর্শ সূচনা।" },
          { en: "Directly anticipates and rebuts the opponent's strongest point ('standardization/objectivity') and closes with 'Thank you!'.", bn: "বিপক্ষের প্রধান যুক্তি খণ্ডন করে শক্তিশালী আহ্বান ও 'Thank you!' দিয়ে সমাপ্তি।" },
        ],
      },
    ],
    checklist: [
      { en: "For Articles: Did I include a catchy Title + Byline and avoid 'Good morning'?", bn: "নিবন্ধে কি আকর্ষণীয় শিরোনাম ও Byline আছে (এবং 'Good morning' বাদ দেওয়া হয়েছে)?" },
      { en: "For Speeches/Debates: Did I greet the audience/judges and end with 'Thank you!'?", bn: "ভাষণ/বিতর্কে কি সম্বোধন ও শেষে 'Thank you!' আছে?" },
      { en: "For Debates: Is my stance (For or Against) crystal clear with at least one rebuttal?", bn: "বিতর্কে কি স্পষ্ট পক্ষ ও বিপক্ষের যুক্তিখণ্ডন আছে?" },
    ],
    practicePrompts: [
      {
        id: "prac-article-1",
        title: { en: "Morning Assembly Speech: Mental Health Matters", bn: "সকালের সমাবেশে ভাষণ: মানসিক স্বাস্থ্যের গুরুত্ব" },
        prompt: {
          en: "Write a 160–190 word morning assembly speech encouraging students to speak openly about exam stress and support one another.",
          bn: "পরীক্ষার মানসিক চাপ নিয়ে খোলামেলা কথা বলা ও একে অপরের পাশে দাঁড়ানোর আহ্বান জানিয়ে ১৬০–১৯০ শব্দের একটি ভাষণ লেখো।",
        },
        hints: ["Greet Principal, teachers, friends", "Use 1 rhetorical question", "Share 2 practical stress-relief habits", "End with Thank you!"],
      },
    ],
  },
];
