import type { WritingGuide } from "./types";

export const CORRESPONDENCE_WRITING_GUIDES: WritingGuide[] = [
  // =========================================================================
  // W05: FORMAL LETTERS (EDITORIAL, OFFICIAL & COMPLAINT)
  // =========================================================================
  {
    number: "05",
    slug: "formal-letters",
    category: "correspondence",
    title: {
      en: "Formal Letters (Editorial, Official & Complaint)",
      bn: "আনুষ্ঠানিক পত্র (Formal Letters — সম্পাদকীয় ও দাপ্তরিক)",
    },
    subtitle: {
      en: "Master modern full-block formal letter layout for Letters to the Editor, municipal complaints, school/college applications, and official inquiries.",
      bn: "সম্পাদকীয় চিঠি, দাপ্তরিক আবেদন ও অভিযোগপত্রের আধুনিক ফুল-ব্লক ফরম্যাট ও নিখুঁত লিখন পদ্ধতি শিখুন।",
    },
    overview: {
      en: "Formal letters follow a strict, left-aligned Full-Block architecture with zero indentation, crisp impersonal register, a mandatory one-line Subject, and a concise 3-paragraph body (Purpose → Details/Impact → Concrete Action Requested).",
      bn: "আনুষ্ঠানিক চিঠিতে বাম-সারিবদ্ধ (Full-Block) ফরম্যাট, স্পষ্ট এক-লাইনের Subject, সংযত ভাষা এবং ৩ অনুচ্ছেদের মূল দেহ (উদ্দেশ্য → বিস্তারিত ও প্রভাব → কাঙ্ক্ষিত পদক্ষেপ) মানা বাধ্যতামূলক।",
    },
    cefr: "B1 – C1",
    wordLimitLabel: "140 – 200 words",
    targetMinWords: 130,
    targetMaxWords: 220,
    tone: { en: "Formal, Courteous & Direct", bn: "আনুষ্ঠানিক, ভদ্র ও সুনির্দিষ্ট" },
    examTags: ["Board Exams", "WBCS / SSC / PSC", "IELTS General Task 1"],
    blueprint: [
      {
        slot: "1. Sender's Address (Top Left)",
        bnSlot: "প্রেরকের ঠিকানা (বাম দিকে ওপরে)",
        detail: {
          en: "2–3 crisp lines without sender's name (name goes only at the bottom signature).",
          bn: "২–৩ লাইনে কেবল নিজের ঠিকানা (এখানে নিজের নাম লিখবেন না)।",
        },
        exampleLine: "14 Station Road, Debra, Paschim Medinipur — 721126",
      },
      {
        slot: "2. Date (Expanded Formal Style)",
        bnSlot: "তারিখ (পূর্ণ বানানে)",
        detail: {
          en: "Write the month in full ('19 December 2026' or 'December 19, 2026') — never '19/12/26'.",
          bn: "মাসের নাম পূর্ণ বানানে লিখুন ('19 December 2026')—সংখ্যা (19/12/26) নয়।",
        },
        exampleLine: "19 December 2026",
      },
      {
        slot: "3. Receiver's Designation & Address",
        bnSlot: "প্রাপকের পদবি ও ঠিকানা",
        detail: {
          en: "Start with 'The Editor' / 'The Headmaster' / 'The Municipal Commissioner', followed by organization and city.",
          bn: "প্রাপকের পদবি ('The Editor' / 'The Principal'), প্রতিষ্ঠানের নাম ও শহরের ঠিকানা লিখুন।",
        },
        exampleLine: "The Editor, The Telegraph, 6 Prafulla Sarkar Street, Kolkata — 700001",
      },
      {
        slot: "4. Subject (1 Crisp Line, Underlined/Bold)",
        bnSlot: "বিষয় (১টি সংক্ষিপ্ত বাক্যাংশ)",
        detail: {
          en: "5–10 words stating the exact issue or request without a full sentence.",
          bn: "৫–১০ শব্দের মধ্যে চিঠির মূল উদ্দেশ্য স্পষ্টভাবে লিখুন।",
        },
        exampleLine: "Subject: Urgent repair of damaged streetlights along NH-16 service lane",
      },
      {
        slot: "5. Salutation + 3-Paragraph Body",
        bnSlot: "সম্বোধন ও ৩ অনুচ্ছেদের মূল দেহ",
        detail: {
          en: "'Sir / Madam,' → Para 1: Purpose → Para 2: Causes, facts & impact → Para 3: Specific remedy requested.",
          bn: "'Sir / Madam,' → প্যারা ১: উদ্দেশ্য → প্যারা ২: সমস্যা ও প্রভাব → প্যারা ৩: সমাধানের অনুরোধ।",
        },
      },
      {
        slot: "6. Complimentary Close & Signature",
        bnSlot: "সমাপনী অভিবাদন ও স্বাক্ষর",
        detail: {
          en: "Use 'Yours faithfully,' (when salutation is 'Sir/Madam') or 'Yours sincerely,' (when using a name like 'Dear Mr. Sen'). Never write an apostrophe in 'Yours'!",
          bn: "'Sir/Madam' হলে 'Yours faithfully,' এবং নাম জানা থাকলে 'Yours sincerely,' বসান। 'Yours'-এ কখনো অ্যাপস্ট্রফি বসবে না!",
        },
        exampleLine: "Yours faithfully, / Ananya Roy",
      },
    ],
    procedure: [
      {
        step: 1,
        title: { en: "Align Every Block Flush-Left", bn: "সম্পূর্ণ চিঠি বাম-সারিবদ্ধ (Full-Block) রাখুন" },
        instruction: {
          en: "Place Sender's Address, Date, Receiver's Address, Subject, Salutation, Body, and Sign-Off strictly on the left margin with one blank line separating each block.",
          bn: "প্রেরক, তারিখ, প্রাপক, Subject, সম্বোধন, মূল অংশ ও স্বাক্ষর—সবকিছু বাম মার্জিন ঘেঁষে এক লাইন ফাঁকা রেখে সাজান।",
        },
      },
      {
        step: 2,
        title: { en: "Match Salutation to Complimentary Close", bn: "সম্বোধনের সাথে সঠিক সমাপনী মেলান" },
        instruction: {
          en: "Follow the iron exam rule: 'Sir / Madam' → 'Yours faithfully' (or 'Yours truly' for Editors); 'Dear Mr./Ms. [Surname]' → 'Yours sincerely'.",
          bn: "'Sir / Madam' → 'Yours faithfully' (সম্পাদকের ক্ষেত্রে 'Yours truly'); আর 'Dear Mr./Ms. Sen' → 'Yours sincerely'।",
        },
      },
      {
        step: 3,
        title: { en: "Open Paragraph 1 Directly With Purpose", bn: "১ম অনুচ্ছেদে সরাসরি উদ্দেশ্য বলুন" },
        instruction: {
          en: "For Editorial letters: 'Through the columns of your esteemed daily, I wish to draw the attention of the concerned authorities to...'. For applications/complaints: state your request or complaint in Sentence 1.",
          bn: "প্রথম বাক্যেই কোনো ভনিতা ছাড়াই চিঠি লেখার উদ্দেশ্য বা সমস্যার কথা জানান।",
        },
      },
      {
        step: 4,
        title: { en: "Build Facts & Solutions Across Paragraphs 2 & 3", bn: "২য় অনুচ্ছেদে তথ্য ও ৩য় অনুচ্ছেদে সমাধানের প্রস্তাব দিন" },
        instruction: {
          en: "In Paragraph 2, give specific locations, durations, and real consequences. In Paragraph 3, propose 1–2 constructive actions and close politely with 'Thanking you,' (for applications) or a hopeful closing line (for editorial letters).",
          bn: "২য় প্যারায় সুনির্দিষ্ট তথ্য ও দুর্ভোগের বিবরণ দিন; ৩য় প্যারায় বাস্তবসম্মত সমাধান ও বিনীত অনুরোধ জানান।",
        },
      },
      {
        step: 5,
        title: { en: "Check Formal Register & Apostrophe Traps", bn: "ভাষার মান ও অ্যাপস্ট্রফি যাচাই করুন" },
        instruction: {
          en: "Remove contractions ('can't' → 'cannot'), verify there is NO apostrophe in 'Yours faithfully', and confirm the date is written out cleanly.",
          bn: "সংক্ষিপ্ত রূপ বাদ দিন এবং 'Your's' ভুলটি যাতে না হয় তা নিশ্চিত করুন।",
        },
      },
    ],
    phraseBank: [
      {
        purpose: { en: "Letter to the Editor Openings", bn: "সম্পাদকীয় চিঠির সূচনা" },
        phrases: [
          { en: "Through the columns of your esteemed newspaper, I wish to draw urgent public attention to ...", bn: "আপনার সম্মানিত পত্রিকার স্তম্ভের মাধ্যমে আমি সংশ্লিষ্ট কর্তৃপক্ষের দৃষ্টি আকর্ষণ করতে চাই..." },
          { en: "I shall be obliged if you kindly publish my concern regarding ... in your widely read daily.", bn: "আপনার বহুল পঠিত দৈনিকে ... বিষয়ে আমার উদ্বেগ প্রকাশ করলে বাধিত হব।" },
        ],
      },
      {
        purpose: { en: "Official Requests & Complaints", bn: "দাপ্তরিক আবেদন ও অভিযোগ" },
        phrases: [
          { en: "I am writing to formally request / report ...", bn: "আমি আনুষ্ঠানিকভাবে অনুরোধ / অভিযোগ জানাতে লিখছি..." },
          { en: "Despite repeated reminders, the issue has remained unresolved for the past ...", bn: "বারবার জানানো সত্ত্বেও গত ... ধরে সমস্যাটি অমীমাংসিত রয়েছে।" },
        ],
      },
      {
        purpose: { en: "Polite Action Closings", bn: "ভদ্র ও কার্যকর সমাপ্তি" },
        phrases: [
          { en: "I earnestly hope the concerned authorities will take prompt remedial measures at the earliest.", bn: "আশা করি সংশ্লিষ্ট কর্তৃপক্ষ দ্রুত প্রয়োজনীয় পদক্ষেপ গ্রহণ করবে।" },
          { en: "I look forward to your prompt and favorable response.", bn: "আপনার দ্রুত ও ইতিবাচক উত্তরের প্রত্যাশায় রইলাম।" },
        ],
      },
    ],
    dos: [
      { en: "Use 'Yours faithfully' (NO apostrophe!) with 'Sir / Madam'.", bn: "'Sir / Madam'-এর সাথে অ্যাপস্ট্রফি ছাড়া 'Yours faithfully' লিখুন।" },
      { en: "Keep the Subject crisp (under 10 words) and specific.", bn: "Subject ১০ শব্দের মধ্যে এবং সুনির্দিষ্ট রাখুন।" },
      { en: "Stick to 3 clean paragraphs: Purpose → Facts/Impact → Action.", bn: "মূল দেহ ৩টি সুবিন্যস্ত অনুচ্ছেদে ভাগ করুন।" },
    ],
    donts: [
      { en: "Never write '*Your's faithfully' or '*Yours obediently' (except in school student-to-principal letters).", bn: "ভুলেও '*Your's faithfully' লিখবেন না।" },
      { en: "Do not ask the Editor to repair the road—ask the Editor to publish your letter so authorities take action!", bn: "সম্পাদককে রাস্তা মেরামত করতে বলবেন না—চিঠিটি প্রকাশ করে কর্তৃপক্ষের দৃষ্টি আকর্ষণের অনুরোধ করুন।" },
    ],
    rubric: [
      {
        criterion: { en: "Full-Block Format Accuracy", bn: "সঠিক ফরম্যাট" },
        weight: "25%",
        whatExaminersCheck: { en: "All 6 structural slots present, properly ordered, and error-free.", bn: "ঠিকানা, তারিখ, Subject, সম্বোধন ও স্বাক্ষরের নিখুঁত বিন্যাস।" },
      },
      {
        criterion: { en: "Content & Specificity", bn: "বিষয়বস্তু ও সুনির্দিষ্টতা" },
        weight: "40%",
        whatExaminersCheck: { en: "Clear problem description, impacts, and practical suggestions.", bn: "সমস্যার স্পষ্ট বিবরণ, প্রভাব ও কার্যকর সমাধানের প্রস্তাব।" },
      },
      {
        criterion: { en: "Formal Register & Grammar", bn: "আনুষ্ঠানিক ভাষা ও ব্যাকরণ" },
        weight: "35%",
        whatExaminersCheck: { en: "Polite formal tone, zero contractions, accurate syntax.", bn: "ভদ্র আনুষ্ঠানিক ভাষা ও নির্ভুল ব্যাকরণ।" },
      },
    ],
    models: [
      {
        id: "letter-editor-plastic",
        title: { en: "Model 1: Letter to the Editor — Reckless Use of Single-Use Plastics", bn: "নমুনা ১: সম্পাদকীয় পত্র — একবার ব্যবহারযোগ্য প্লাস্টিকের যথেচ্ছ ব্যবহার" },
        level: "Board / WBCS / B2",
        prompt: {
          en: "Write a letter to the Editor of an English daily expressing concern over the unchecked use of single-use plastics clogging local drains and polluting rivers.",
          bn: "একবার ব্যবহারযোগ্য প্লাস্টিকের যথেচ্ছ ব্যবহারে নর্দমা বন্ধ ও নদী দূষণের বিষয়ে উদ্বেগ জানিয়ে একটি ইংরেজি দৈনিকের সম্পাদকের কাছে চিঠি লেখো।",
        },
        layout: "letter-formal",
        metaHeader: {
          senderAddress: ["24 Vidyasagar Road", "Kharagpur, Paschim Medinipur — 721301"],
          date: "19 December 2026",
          receiverAddress: ["The Editor", "The Statesman", "4 Chowringhee Square, Kolkata — 700001"],
          subject: "Urgent need to curb the unchecked use of single-use plastics",
          salutation: "Sir,",
          signOff: "Yours truly,",
          signatureName: "Riya Chatterjee",
        },
        bodyParagraphs: [
          "Through the columns of your esteemed daily, I wish to draw the attention of both the municipal authorities and the general public to the alarming rise in single-use plastic waste across our local markets and residential lanes.",
          "Despite existing statutory bans on thin polythene carry bags, vendors and shoppers continue to use and discard them indiscriminately. These non-biodegradable sheets routinely choke roadside drains, causing severe waterlogging even after brief monsoon showers. Worse still, stray cattle frequently ingest discarded plastic mixed with food scraps, while tonnes of plastic debris wash into nearby canals and fertile agricultural fields, degrading soil health for decades.",
          "Strict enforcement of fines on wholesale plastic suppliers, combined with affordable cloth-bag kiosks at market entrances and sustained school awareness campaigns, can swiftly reverse this crisis. I earnestly hope the concerned authorities will take decisive action before environmental damage becomes irreversible.",
        ],
        annotations: [
          { en: "Exact 6-slot full-block format with expanded date ('19 December 2026') and crisp 10-word Subject.", bn: "সম্পূর্ণ নির্ভুল ফুল-ব্লক ফরম্যাট, পূর্ণ বানানের তারিখ ও সংক্ষিপ্ত Subject।" },
          { en: "Correctly addresses the Editor to publish the concern while appealing to the 'concerned authorities' for enforcement.", bn: "সম্পাদকের মাধ্যমে সংশ্লিষ্ট কর্তৃপক্ষের দৃষ্টি আকর্ষণের সঠিক রীতি মানা হয়েছে।" },
        ],
      },
      {
        id: "letter-official-library",
        title: { en: "Model 2: Official Application — Requesting Extended Library Hours & Competitive Exam Books", bn: "নমুনা ২: দাপ্তরিক আবেদন — গ্রন্থাগারের সময় বৃদ্ধি ও নতুন বই সংযোজন" },
        level: "Official / B2",
        prompt: {
          en: "Write a formal letter to the Librarian / Principal of your college requesting extended reading-room hours and updated competitive-examination reference books.",
          bn: "কলেজ গ্রন্থাগারের সময়সীমা বৃদ্ধি ও প্রতিযোগিতামূলক পরীক্ষার নতুন বই সংযোজনের আবেদন জানিয়ে অধ্যক্ষের কাছে একটি আনুষ্ঠানিক চিঠি লেখো।",
        },
        layout: "letter-formal",
        metaHeader: {
          senderAddress: ["Department of English (Semester V)", "Midnapore College, Paschim Medinipur — 721101"],
          date: "19 December 2026",
          receiverAddress: ["The Principal", "Midnapore College", "Paschim Medinipur — 721101"],
          subject: "Request for extended library hours and competitive-exam reference books",
          salutation: "Respected Sir,",
          signOff: "Yours obediently,",
          signatureName: "Kabir Sen",
          designation: "Class Representative, B.A. Semester V (Roll No. 42)",
        },
        bodyParagraphs: [
          "On behalf of the final-year undergraduate students, I am writing to respectfully request an extension of our central library reading-room hours along with the addition of updated competitive-examination reference books.",
          "Currently, the reading room closes at 4:00 p.m., which leaves students with barely an hour for quiet self-study after afternoon lectures conclude. Furthermore, many of our peers preparing for WBCS, SSC, RRB, and postgraduate entrance tests rely heavily on the library because standard quantitative aptitude, Indian geography, and advanced grammar volumes are expensive to purchase individually.",
          "Extending reading-room access until 6:30 p.m. on weekdays and procuring two copies each of key standard reference titles would immensely benefit hundreds of aspiring learners. I shall be deeply grateful for your kind and favorable consideration of this request.",
        ],
        annotations: [
          { en: "Uses courteous, concrete persuasion with exact timings ('4:00 p.m.' → '6:30 p.m.') and specific reasoning.", bn: "সুনির্দিষ্ট সময় ও যৌক্তিক প্রয়োজনের উল্লেখ আবেদনটিকে গ্রহণযোগ্য করেছে।" },
          { en: "Includes appropriate institutional designation under the signature.", bn: "স্বাক্ষরের নিচে শিক্ষার্থীর যথাযথ পরিচয় ও রোল নম্বর যুক্ত করা হয়েছে।" },
        ],
      },
    ],
    checklist: [
      { en: "Are Sender's Address, Date (month in words), Receiver's Address, and Subject all aligned flush-left?", bn: "প্রেরক, তারিখ, প্রাপক ও Subject সবই কি বাম দিকে সারিবদ্ধ?" },
      { en: "Is my Subject concise (5–10 words) and specific?", bn: "Subject কি সংক্ষিপ্ত ও সুনির্দিষ্ট?" },
      { en: "Is the body structured in 3 clean paragraphs (Purpose → Details → Action)?", bn: "মূল অংশ কি ৩টি স্পষ্ট অনুচ্ছেদে বিভক্ত?" },
      { en: "Did I write 'Yours faithfully / sincerely / truly' WITHOUT an apostrophe?", bn: "'Yours'-এ কি কোনো অ্যাপস্ট্রফি ছাড়া সঠিক সমাপনী লিখেছি?" },
    ],
    practicePrompts: [
      {
        id: "prac-fletter-1",
        title: { en: "Editorial Letter: Noise Pollution During Exam Season", bn: "সম্পাদকীয় পত্র: পরীক্ষার সময় শব্দদূষণ" },
        prompt: {
          en: "Write a formal letter to the Editor of a newspaper highlighting how unregulated loudspeakers during festival nights disturb board-exam students and elderly patients.",
          bn: "পরীক্ষার মরশুমে অনিয়ন্ত্রিত মাইক ও শব্দদূষণের সমস্যা নিয়ে সংবাদপত্রের সম্পাদকের কাছে একটি চিঠি লেখো।",
        },
        hints: ["Full-block format", "Mention night-time decibel limits", "Suggest police helpline & civic awareness"],
      },
    ],
  },

  // =========================================================================
  // W06: INFORMAL / PERSONAL LETTERS
  // =========================================================================
  {
    number: "06",
    slug: "informal-letters",
    category: "correspondence",
    title: {
      en: "Informal / Personal Letters",
      bn: "ব্যক্তিগত পত্র (Informal Letters)",
    },
    subtitle: {
      en: "Write warm, natural personal letters to friends and family with authentic conversational flow, proper layout, and heartfelt closings.",
      bn: "বন্ধু বা আত্মীয়ের কাছে আন্তরিক, সাবলীল ও সঠিক ফরম্যাটে ব্যক্তিগত চিঠি লেখার নিয়ম শিখুন।",
    },
    overview: {
      en: "Informal letters are written to friends, siblings, parents, or close relatives—to share news, invite, congratulate, advise, or describe a trip. Unlike formal letters, they omit Receiver's Address and Subject, welcome natural contractions ('I'm', 'don't'), and use a warm, personal voice.",
      bn: "বন্ধু, বাবা-মা বা আত্মীয়দের কাছে খবর জানানো, নিমন্ত্রণ, অভিনন্দন বা অভিজ্ঞতা ভাগ করে নিতে ব্যক্তিগত চিঠি লেখা হয়। এতে প্রাপকের ভেতরের ঠিকানা ও Subject থাকে না এবং ভাষা হয় আন্তরিক ও সহজ।",
    },
    cefr: "A2 – B2",
    wordLimitLabel: "130 – 180 words",
    targetMinWords: 120,
    targetMaxWords: 200,
    tone: { en: "Warm, Conversational & Personal", bn: "আন্তরিক, সহজ ও ঘরোয়া" },
    examTags: ["Board Exams", "IELTS General Task 1", "Personal"],
    blueprint: [
      {
        slot: "1. Sender's Address & Date",
        bnSlot: "প্রেরকের ঠিকানা ও তারিখ",
        detail: {
          en: "Short address + full date. NO Receiver's Address and NO Subject line!",
          bn: "সংক্ষিপ্ত ঠিকানা ও তারিখ। প্রাপকের ঠিকানা ও Subject বসবে না!",
        },
        exampleLine: "Sijgeria, Debra, Paschim Medinipur — 721139 / 19 December 2026",
      },
      {
        slot: "2. Warm Salutation",
        bnSlot: "আন্তরিক সম্বোধন",
        detail: {
          en: "Use 'My dear Aarav,' or 'Dear Maa,' — always followed by a comma.",
          bn: "'Dear Aarav,' বা 'My dear Didi,' লিখে শেষে কমা দিন।",
        },
      },
      {
        slot: "3. Friendly Opening (Para 1)",
        bnSlot: "কুশল বিনিময় (প্যারা ১)",
        detail: {
          en: "Enquire warmly about their health/family or react to their last letter.",
          bn: "তাঁদের কুশল জিজ্ঞাসা করে বা আগের চিঠির উত্তর দিয়ে শুরু করুন।",
        },
      },
      {
        slot: "4. Main Message / Story (Para 2)",
        bnSlot: "মূল বক্তব্য বা বিবরণ (প্যারা ২)",
        detail: {
          en: "Share your news, advice, or invitation vividly in natural, conversational English.",
          bn: "আপনার মূল খবর, আমন্ত্রণ বা পরামর্শ প্রাণবন্ত ও সহজ ভাষায় লিখুন।",
        },
      },
      {
        slot: "5. Warm Closing & First-Name Sign-Off",
        bnSlot: "ভালোবাসা ও ডাকনাম স্বাক্ষর",
        detail: {
          en: "Convey regards to elders ('Convey my pranams to Uncle and Aunt') + 'Yours lovingly / Your loving friend,' + first name only.",
          bn: "বড়দের প্রণাম ও ছোটদের স্নেহ জানিয়ে 'Yours lovingly,' লিখে কেবল নিজের ডাকনাম লিখুন।",
        },
        exampleLine: "Yours lovingly, / Suman",
      },
    ],
    procedure: [
      {
        step: 1,
        title: { en: "Skip Formal Clutter (No Subject, No Receiver Address)", bn: "Subject ও প্রাপকের ঠিকানা বাদ দিন" },
        instruction: {
          en: "Begin cleanly with your own address and the date, leave a line, and greet the recipient by their first name or family title.",
          bn: "নিজের ঠিকানা ও তারিখের পর এক লাইন ফাঁকা রেখে সরাসরি নাম বা সম্পর্ক ধরে সম্বোধন করুন।",
        },
      },
      {
        step: 2,
        title: { en: "Open With Genuine Warmth", bn: "আন্তরিক কুশল বিনিময়ে শুরু করুন" },
        instruction: {
          en: "Sound like a real person talking to a close friend—mention the season, their recent milestone, or how glad you were to hear from them.",
          bn: "যান্ত্রিক শুরুর বদলে বন্ধুর সাথে কথা বলার মতো স্বাভাবিক ও আন্তরিক ভঙ্গিতে প্রথম অনুচ্ছেদ শুরু করুন।",
        },
      },
      {
        step: 3,
        title: { en: "Deliver the Core Message Vividly", bn: "মূল কথাটি প্রাণবন্তভাবে তুলে ধরুন" },
        instruction: {
          en: "Use contractions naturally ('I've', 'you'll'), specific sensory details, and engaging questions ('Remember how we used to...?') to keep the tone lively.",
          bn: "সহজ সংক্ষিপ্ত রূপ, ব্যক্তিগত স্মৃতি ও প্রাসঙ্গিক প্রশ্ন ব্যবহার করলে চিঠিটি জীবন্ত হয়।",
        },
      },
      {
        step: 4,
        title: { en: "Close With Regards & First Name Only", bn: "শুভেচ্ছা জানিয়ে ডাকনামে শেষ করুন" },
        instruction: {
          en: "Send warm wishes to family members, invite a reply, and sign off with 'Yours affectionately,' or 'Your loving friend,' plus your first name only (never your full formal surname).",
          bn: "পরিবারের সবার খোঁজ ও উত্তরের প্রত্যাশা জানিয়ে কেবল নিজের ডাকনামে স্বাক্ষর করুন।",
        },
      },
    ],
    phraseBank: [
      {
        purpose: { en: "Natural Openings", bn: "স্বাভাবিক সূচনা" },
        phrases: [
          { en: "Hope this letter finds you and everyone at home in great spirits.", bn: "আশা করি তুমি ও বাড়ির সবাই খুব ভালো আছ।" },
          { en: "I was thrilled to receive your letter yesterday and hear all your news!", bn: "গতকাল তোমার চিঠি পেয়ে ও সব খবর জেনে ভীষণ আনন্দ হলো!" },
        ],
      },
      {
        purpose: { en: "Warm Closings", bn: "আন্তরিক সমাপ্তি" },
        phrases: [
          { en: "No more today—do write back as soon as you get a free evening.", bn: "আজ আর নয়—সময় পেলেই অবশ্যই উত্তর দিয়ো।" },
          { en: "Please convey my warmest regards to Uncle and Aunt and love to little Rohan.", bn: "কাকু-কাকিমাকে আমার প্রণাম এবং ছোট্ট রোহনকে ভালোবাসা জানিয়ো।" },
        ],
      },
    ],
    dos: [
      { en: "Use warm, conversational phrasing and natural contractions ('I'm', 'we'll').", bn: "সহজ, আন্তরিক ভাষা ও স্বাভাবিক contraction ব্যবহার করুন।" },
      { en: "Sign off using ONLY your first name (not full name + designation).", bn: "শেষে কেবল নিজের ডাকনাম লিখুন।" },
    ],
    donts: [
      { en: "Never add a 'Subject:' line or 'Yours faithfully' in an informal letter.", bn: "ব্যক্তিগত চিঠিতে কখনো 'Subject:' বা 'Yours faithfully' লিখবেন না।" },
      { en: "Avoid stiff bureaucratic phrases like 'I beg to inform you' or 'as per your letter'.", bn: "'I beg to inform you'-এর মতো কাঠখোট্টা দাপ্তরিক ভাষা বর্জন করুন।" },
    ],
    rubric: [
      {
        criterion: { en: "Informal Format", bn: "ব্যক্তিগত ফরম্যাট" },
        weight: "20%",
        whatExaminersCheck: { en: "Address, date, friendly salutation, warm close, first name only.", bn: "সঠিক ঠিকানা, তারিখ, আন্তরিক সম্বোধন ও ডাকনাম।" },
      },
      {
        criterion: { en: "Tone & Authenticity", bn: "স্বাভাবিক আন্তরিকতা" },
        weight: "40%",
        whatExaminersCheck: { en: "Sounds genuinely personal, warm, and engaging—not stiff.", bn: "আন্তরিক ও প্রাণবন্ত ব্যক্তিগত সুর।" },
      },
      {
        criterion: { en: "Language & Accuracy", bn: "ভাষার সাবলীলতা ও শুদ্ধতা" },
        weight: "40%",
        whatExaminersCheck: { en: "Clean grammar, natural idioms, and well-organized paragraphs.", bn: "নির্ভুল ব্যাকরণ ও সুশৃঙ্খল অনুচ্ছেদ।" },
      },
    ],
    models: [
      {
        id: "informal-winter-invite",
        title: { en: "Model 1: Inviting a Friend to Spend Winter Vacation at Your Village", bn: "নমুনা ১: শীতের ছুটিতে গ্রামে বেড়াতে আসার আমন্ত্রণ" },
        level: "Board / B1",
        prompt: {
          en: "Write a letter (140–170 words) to your friend living in Kolkata inviting them to spend a few winter days in your village.",
          bn: "কলকাতায় বসবাসকারী বন্ধুকে শীতের ছুটিতে তোমার গ্রামে কয়েক দিন কাটানোর আমন্ত্রণ জানিয়ে একটি চিঠি লেখো।",
        },
        layout: "letter-informal",
        metaHeader: {
          senderAddress: ["Village & P.O. Sijgeria", "Debra, Paschim Medinipur — 721139"],
          date: "19 December 2026",
          salutation: "My dear Aarav,",
          signOff: "Your loving friend,",
          signatureName: "Suman",
        },
        bodyParagraphs: [
          "Hope this letter finds you and everyone at home in great health! Now that your semester exams have finally wrapped up, I'm writing to insist that you spend at least four days with us here in Sijgeria before the New Year rush begins.",
          "December is easily the finest season in our village. Early mornings open with golden mist drifting over green mustard fields, and fresh date-palm jaggery (nolen gur) has already arrived at the morning haat. Maa has promised to make steaming patishapta and puli pitha the moment you arrive! In the afternoons, we can cycle along the quiet canal embankment, play a friendly badminton match at our local club, and catch up on everything we missed this year under clear starry skies.",
          "Just let me know which morning train from Howrah to Balichak suits you best, and I'll be waiting at the station with my bike. Convey my pranams to Uncle and Aunt—don't say no this time!",
        ],
        annotations: [
          { en: "Warm, natural contractions ('I'm', 'don't', 'I'll') and vivid local details make the letter sound completely authentic.", bn: "স্বাভাবিক সংক্ষিপ্ত রূপ ও প্রাণবন্ত বর্ণনা চিঠিটিকে জীবন্ত করেছে।" },
          { en: "No Subject line, no Receiver's Address, and signed with first name only ('Suman').", bn: "সঠিক ব্যক্তিগত ফরম্যাট মেনে কেবল ডাকনামে স্বাক্ষর করা হয়েছে।" },
        ],
      },
      {
        id: "informal-exam-advice",
        title: { en: "Model 2: Advising a Younger Brother on Balanced Exam Preparation", bn: "নমুনা ২: পরীক্ষার প্রস্তুতি নিয়ে ছোট ভাইকে পরামর্শ" },
        level: "Board / B1–B2",
        prompt: {
          en: "Write a letter to your younger brother advising him how to stay calm and study smartly in the final month before his board examinations.",
          bn: "বোর্ড পরীক্ষার শেষ মাসে শান্ত থেকে স্মার্টভাবে প্রস্তুতি নেওয়ার পরামর্শ দিয়ে ছোট ভাইকে চিঠি লেখো।",
        },
        layout: "letter-informal",
        metaHeader: {
          senderAddress: ["Prembazar, Near IIT Gate", "Kharagpur — 721302"],
          date: "19 December 2026",
          salutation: "My dear Rohan,",
          signOff: "Yours lovingly,",
          signatureName: "Dada",
        },
        bodyParagraphs: [
          "Maa told me over the phone last evening that you've been staying up past midnight worrying about your upcoming board exams. Take a deep breath—you've worked steadily all year, and panic is the only thing that can slow you down now.",
          "In this final month, focus on smart revision rather than chasing brand-new reference books. Divide each day into focused 50-minute study blocks followed by short 10-minute walks away from screens. Practice solving at least two previous-year question papers under timed conditions every week so that time management feels automatic in the exam hall. Most importantly, sleep seven full hours every night and drink plenty of water—a rested brain recalls formulas twice as fast as an exhausted one.",
          "I'm coming home next Sunday, and we can review your tricky English grammar chapters together over tea. Keep smiling, trust your preparation, and give my pranams to Maa and Baba.",
        ],
        annotations: [
          { en: "Strikes an encouraging elder-sibling tone—supportive rather than preachy—while delivering concrete, actionable advice.", bn: "ধমক নয়, বরং বড় ভাইয়ের স্নেহশীল ও বাস্তবসম্মত পরামর্শ ফুটে উঠেছে।" },
        ],
      },
    ],
    checklist: [
      { en: "Did I omit Receiver's Address and Subject line?", bn: "প্রাপকের ভেতরের ঠিকানা ও Subject বাদ দেওয়া হয়েছে কি?" },
      { en: "Does the tone feel warm, personal, and conversational?", bn: "ভাষা কি আন্তরিক ও সহজ-স্বাভাবিক?" },
      { en: "Did I sign off warmly using ONLY my first name?", bn: "কেবল ডাকনাম দিয়ে আন্তরিকভাবে শেষ করেছি কি?" },
    ],
    practicePrompts: [
      {
        id: "prac-iletter-1",
        title: { en: "Congratulating a Friend on Winning a Coding / Debate Prize", bn: "প্রতিযোগিতায় পুরস্কার জয়ের জন্য বন্ধুকে অভিনন্দন" },
        prompt: {
          en: "Write a 140–160 word informal letter congratulating your close friend on winning first prize in a state-level competition.",
          bn: "রাজ্যস্তরের প্রতিযোগিতায় প্রথম পুরস্কার পাওয়ায় বন্ধুকে অভিনন্দন জানিয়ে ১৪০–১৬০ শব্দের চিঠি লেখো।",
        },
        hints: ["Express genuine excitement", "Praise their hard work", "Ask how they celebrated & promise to meet soon"],
      },
    ],
  },

  // =========================================================================
  // W07: PROFESSIONAL EMAILS
  // =========================================================================
  {
    number: "07",
    slug: "professional-emails",
    category: "correspondence",
    title: {
      en: "Professional & Workplace Emails",
      bn: "পেশাদার ও কর্পোরেট ইমেইল (Professional Emails)",
    },
    subtitle: {
      en: "Master crisp, scannable workplace emails using the BLUF principle (Bottom Line Up Front), clear subject lines, and polite calls to action.",
      bn: "স্পষ্ট Subject Line, BLUF নীতি, বুলেট পয়েন্ট ও ভদ্র Call-to-Action সহ আধুনিক কর্পোরেট ইমেইল লেখা শিখুন।",
    },
    overview: {
      en: "Modern workplace emails are NOT Victorian paper letters pasted into Gmail. Busy managers and clients scan emails in 15 seconds on mobile screens—so top-tier emails feature an actionable Subject line, a 1-sentence purpose opening (BLUF), scannable bullets, an explicit next step with a deadline, and a clean signature.",
      bn: "পেশাদার ইমেইল পুরোনো কাগজের চিঠির মতো দীর্ঘ হওয়া উচিত নয়। ব্যস্ত ম্যানেজার বা ক্লায়েন্টরা মোবাইলে কয়েক সেকেন্ডে ইমেইল পড়েন—তাই সুনির্দিষ্ট Subject, প্রথম লাইনেই মূল কথা (BLUF), বুলেট পয়েন্ট ও স্পষ্ট পরবর্তী পদক্ষেপ থাকা জরুরি।",
    },
    cefr: "B1 – C2",
    wordLimitLabel: "80 – 160 words",
    targetMinWords: 75,
    targetMaxWords: 180,
    tone: { en: "Crisp, Courteous & Action-Oriented", bn: "সংক্ষিপ্ত, ভদ্র ও কর্মমুখী" },
    examTags: ["Workplace", "Interviews", "Board / ISC / CBSE"],
    blueprint: [
      {
        slot: "1. To / Cc / Subject Line",
        bnSlot: "প্রাপক ও কার্যকর Subject Line",
        detail: {
          en: "Subject must state Action + Topic + Date/Reference (5–9 words) — never leave it blank or write just 'Hi'.",
          bn: "৫–৯ শব্দে কাজ + বিষয় + তারিখ স্পষ্ট করুন (যেমন: 'Application for Frontend Role — Suman Sasmal')।",
        },
        exampleLine: "Subject: Project Handover & Deployment Checklist — Phase 2",
      },
      {
        slot: "2. Greeting",
        bnSlot: "সম্বোধন",
        detail: {
          en: "'Dear Ms. Roy,' (formal external) or 'Hi Ananya,' (colleagues/clients you know).",
          bn: "বাইরের আনুষ্ঠানিক প্রাপকে 'Dear Ms. Roy,' এবং পরিচিত সহকর্মীতে 'Hi Ananya,'।",
        },
      },
      {
        slot: "3. BLUF Opening Line",
        bnSlot: "প্রথম লাইনেই মূল কথা (BLUF)",
        detail: {
          en: "State why you are writing in Sentence 1 ('I am writing to share...', 'Following up on...').",
          bn: "প্রথম বাক্যেই সরাসরি ইমেইলের উদ্দেশ্য জানিয়ে দিন।",
        },
      },
      {
        slot: "4. Scannable Context / Bullet Points",
        bnSlot: "সংক্ষিপ্ত বিবরণ বা বুলেট পয়েন্ট",
        detail: {
          en: "Break multi-part details (dates, deliverables, attachments) into 2–4 clean bullets.",
          bn: "একাধিক তথ্য, তারিখ বা কাজের তালিকা ২–৪টি স্পষ্ট বুলেট পয়েন্টে সাজান।",
        },
      },
      {
        slot: "5. Clear Call to Action (CTA) + Signature",
        bnSlot: "স্পষ্ট পরবর্তী পদক্ষেপ ও স্বাক্ষর",
        detail: {
          en: "Specify what you need and by when ('Could you please confirm by 5:00 p.m. Friday?'), then close with 'Best regards,' + Name, Role, Contact.",
          bn: "কী সিদ্ধান্ত বা উত্তর প্রয়োজন এবং কবে নাগাদ তা বিনীতভাবে লিখে 'Best regards,' ও নিজের পরিচয় দিন।",
        },
      },
    ],
    procedure: [
      {
        step: 1,
        title: { en: "Write an Unmistakable Subject Line", bn: "নির্ভুল Subject Line লিখুন" },
        instruction: {
          en: "Summarize the exact topic so the recipient can find your email months later via search (e.g., 'Leave Request: 24–26 December — Kabir Sen').",
          bn: "এমন Subject লিখুন যাতে প্রাপক না খুলেই বিষয়টি বোঝেন এবং পরে সার্চ করে খুঁজে পান।",
        },
      },
      {
        step: 2,
        title: { en: "Lead With the Bottom Line (BLUF)", bn: "শুরুতেই মূল উদ্দেশ্য বলুন (BLUF)" },
        instruction: {
          en: "Avoid burying your actual request in paragraph 3. Open cleanly with 1 brief courtesy line (optional) and immediately state your core request or update.",
          bn: "আসল কথা শেষে লুকিয়ে না রেখে প্রথম দুটি বাক্যের মধ্যেই স্পষ্ট করুন।",
        },
      },
      {
        step: 3,
        title: { en: "Format for 10-Second Mobile Scanning", bn: "মোবাইলে দ্রুত পড়ার উপযোগী করুন" },
        instruction: {
          en: "Keep paragraphs to 2–3 lines max and use bullet points whenever listing 3+ items, times, or questions.",
          bn: "প্রতিটি অনুচ্ছেদ ২–৩ লাইনের মধ্যে রাখুন এবং একাধিক তথ্য বুলেট পয়েন্টে সাজান।",
        },
      },
      {
        step: 4,
        title: { en: "End With a Polite, Specific CTA", bn: "ভদ্র ও সুনির্দিষ্ট Call-to-Action দিন" },
        instruction: {
          en: "Replace vague endings ('Do the needful') with clear polite phrasing ('Please let me know by Thursday if Tuesday at 11:00 a.m. works for you').",
          bn: "'Do the needful'-এর মতো সেকেলে বাক্য বাদ দিয়ে স্পষ্ট ও ভদ্র অনুরোধ লিখুন।",
        },
      },
      {
        step: 5,
        title: { en: "Double-Check Attachments, Recipients & Tone", bn: "Attachment, প্রাপক ও ভাষা যাচাই করুন" },
        instruction: {
          en: "If you wrote 'Please find attached...', verify the file is actually attached! Check spelling of the recipient's name before hitting Send.",
          bn: "ফাইল সংযুক্ত করা হয়েছে কি না এবং প্রাপকের নামের বানান সঠিক কি না তা পাঠানোর আগে মিলিয়ে নিন।",
        },
      },
    ],
    phraseBank: [
      {
        purpose: { en: "Opening Lines", bn: "ইমেইল শুরুর বাক্য" },
        phrases: [
          { en: "I am writing to share an update on ...", bn: "... বিষয়ে সর্বশেষ আপডেট জানাতে লিখছি।" },
          { en: "Thank you for taking the time to speak with me yesterday regarding ...", bn: "গতকাল ... বিষয়ে সময় দেওয়ার জন্য আপনাকে ধন্যবাদ।" },
          { en: "I hope you are having a productive week. I am reaching out regarding ...", bn: "আশা করি আপনার সপ্তাহ ভালো কাটছে। ... বিষয়ে যোগাযোগ করছি।" },
        ],
      },
      {
        purpose: { en: "Polite Requests & Attachments", bn: "বিনীত অনুরোধ ও সংযুক্তি" },
        phrases: [
          { en: "I have attached the updated [document] for your review.", bn: "আপনার পর্যালোচনার জন্য হালনাগাদ [নথি] সংযুক্ত করেছি।" },
          { en: "Could you please confirm whether ... works for your team by [Day/Time]?", bn: "অনুগ্রহ করে [দিন/সময়]-এর মধ্যে জানাবেন কি ... আপনার দলের জন্য সুবিধাজনক কি না?" },
        ],
      },
      {
        purpose: { en: "Modern Professional Sign-Offs", bn: "আধুনিক পেশাদার সমাপনী" },
        phrases: [
          { en: "Best regards, / Warm regards, / Kind regards,", bn: "বিনীত শুভেচ্ছান্তে (আধুনিক কর্পোরেট মান)" },
          { en: "Thank you for your time and support,", bn: "আপনার সময় ও সহযোগিতার জন্য ধন্যবাদ," },
        ],
      },
    ],
    dos: [
      { en: "Keep Subject lines crisp, searchable, and specific.", bn: "Subject Line সংক্ষিপ্ত ও সুনির্দিষ্ট রাখুন।" },
      { en: "Use short paragraphs and bullet lists for dates, actions, or deliverables.", bn: "ছোট অনুচ্ছেদ ও বুলেট পয়েন্ট ব্যবহার করুন।" },
    ],
    donts: [
      { en: "Never write ALL CAPS in the subject or body (it reads like shouting).", bn: "পুরো Subject বা বাক্য বড় হাতের অক্ষরে (ALL CAPS) লিখবেন না।" },
      { en: "Avoid outdated clichés like 'Kindly do the needful' or 'PFA the same'.", bn: "'Kindly do the needful'-এর মতো সেকেলে বাক্য পরিহার করুন।" },
    ],
    rubric: [
      {
        criterion: { en: "Subject & Email Header", bn: "Subject ও হেডার" },
        weight: "20%",
        whatExaminersCheck: { en: "Actionable subject, proper To/Salutation/Signature.", bn: "স্পষ্ট Subject, প্রাপক, সম্বোধন ও পেশাদার স্বাক্ষর।" },
      },
      {
        criterion: { en: "Clarity & Conciseness (BLUF)", bn: "স্পষ্টতা ও সংক্ষিপ্ততা" },
        weight: "45%",
        whatExaminersCheck: { en: "Immediate purpose, scannable layout, clear next step.", bn: "শুরুতেই মূল কথা, পরিপাটি বিন্যাস ও স্পষ্ট CTA।" },
      },
      {
        criterion: { en: "Professional Tone & Grammar", bn: "পেশাদার সুর ও ব্যাকরণ" },
        weight: "35%",
        whatExaminersCheck: { en: "Courteous diplomacy, clean spelling, accurate register.", bn: "ভদ্র কর্পোরেট ভাষা ও নির্ভুল ব্যাকরণ।" },
      },
    ],
    models: [
      {
        id: "email-job-application",
        title: { en: "Model 1: Job Application Email (Web Designer / Developer)", bn: "নমুনা ১: চাকরির আবেদনের পেশাদার ইমেইল" },
        level: "Workplace / B2–C1",
        prompt: {
          en: "Write a crisp professional email applying for a Remote Full-Stack Web Developer position, highlighting key skills and attaching your CV and portfolio link.",
          bn: "একটি Remote Full-Stack Web Developer পদের জন্য CV ও পোর্টফোলিও লিংকসহ একটি পেশাদার ইমেইল লেখো।",
        },
        layout: "email",
        metaHeader: {
          to: "careers@northstarlabs.in",
          subject: "Application for Full-Stack Web Developer (Next.js / TypeScript) — Suman Sasmal",
          salutation: "Dear Hiring Team,",
          signOff: "Best regards,",
          signatureName: "Suman Sasmal",
          designation: "Full-Stack Web Developer · github.com/sumansasmal2003 · +91-98XXX-XXXXX",
        },
        bodyParagraphs: [
          "I am writing to apply for the Remote Full-Stack Web Developer position advertised on your careers page. Over the past two years, I have led full-stack web architecture and production deployments using Next.js (App Router), TypeScript, Node.js, and MongoDB.",
          "A few highlights relevant to your team's stack:",
          "• Production Architecture: Designed multi-repository web platforms, admin panels, and real-time notification services with automated test coverage.\n• Accessible UI Engineering: Built responsive light/dark editorial interfaces in Tailwind CSS with WCAG-compliant navigation and vector PDF exports.\n• Team Leadership: Coordinated sprint tasks, conducted pull-request reviews, and resolved high-priority production reliability issues.",
          "I have attached my updated resume in PDF format for your review, and you can explore my live repositories at github.com/sumansasmal2003. I would welcome the opportunity to discuss how my experience aligns with your upcoming product roadmap.",
        ],
        annotations: [
          { en: "Subject line includes Role + Core Stack + Candidate Name so recruiters can filter instantly.", bn: "Subject-এ পদের নাম, প্রযুক্তি ও প্রার্থীর নাম থাকায় রিক্রুটার দ্রুত শনাক্ত করতে পারবেন।" },
          { en: "3 bold-lead bullets make qualifications readable in under 10 seconds.", bn: "৩টি সংক্ষিপ্ত বুলেট পয়েন্টে মূল যোগ্যতা ১০ সেকেন্ডেই পড়া যায়।" },
        ],
      },
      {
        id: "email-project-status",
        title: { en: "Model 2: Client / Team Release Update & Deadline Confirmation", bn: "নমুনা ২: ক্লায়েন্ট বা টিমকে প্রজেক্ট আপডেট ও মিটিং নিশ্চিতকরণ" },
        level: "Corporate / B2",
        prompt: {
          en: "Write a brief workplace email updating your project manager on a completed security audit and proposing two slots for a quick release-signoff call.",
          bn: "একটি সম্পন্ন নিরাপত্তা অডিটের আপডেট জানিয়ে ও রিলিজ মিটিংয়ের সময় চেয়ে প্রজেক্ট ম্যানেজারকে ইমেইল লেখো।",
        },
        layout: "email",
        metaHeader: {
          to: "meera.sen@fixspire.example",
          cc: "engineering@fixspire.example",
          subject: "Phase 2 Security Audit Complete — Requesting Release Sign-Off",
          salutation: "Hi Meera,",
          signOff: "Warm regards,",
          signatureName: "Ansha",
          designation: "Software Engineer · Platform Team",
        },
        bodyParagraphs: [
          "I am pleased to confirm that the Phase 2 security audit and ChangeStream reconnection fixes have passed all automated recovery tests on staging.",
          "Summary of completed deliverables:",
          "• Single-watcher lifecycle lock and exponential backoff with jitter verified under load.\n• Rate-limited error logging and emergency feature-flag switch tested across staging.\n• Pull request #142 is ready for final review (not yet merged or deployed).",
          "Could we schedule a brief 15-minute sign-off call tomorrow to approve the production window? I am available at 11:00 a.m. or 3:30 p.m. IST—please let me know which slot works best for you.",
        ],
        annotations: [
          { en: "Classic BLUF opening confirms green status immediately in line 1.", bn: "প্রথম লাইনেই মূল সুখবর (BLUF) স্পষ্টভাবে জানানো হয়েছে।" },
          { en: "Proposes two concrete time slots with timezone ('IST') instead of open-ended 'whenever you are free'.", bn: "দুটি সুনির্দিষ্ট সময় প্রস্তাব করায় উত্তর দেওয়া সহজ হয়।" },
        ],
      },
    ],
    checklist: [
      { en: "Is my Subject line specific (Action + Topic + Name/Ref)?", bn: "Subject Line কি স্পষ্ট ও সুনির্দিষ্ট?" },
      { en: "Does Sentence 1 immediately state why I am writing (BLUF)?", bn: "প্রথম বাক্যেই কি ইমেইলের মূল উদ্দেশ্য স্পষ্ট হয়েছে?" },
      { en: "Are multi-item details formatted as clean bullets?", bn: "একাধিক তথ্য কি বুলেট পয়েন্টে সাজানো হয়েছে?" },
      { en: "Is there a polite, specific Call to Action and complete signature?", bn: "ভদ্র Call-to-Action ও পূর্ণাঙ্গ স্বাক্ষর আছে কি?" },
    ],
    practicePrompts: [
      {
        id: "prac-email-1",
        title: { en: "Requesting 3 Days' Leave for a Family Event", bn: "পারিবারিক অনুষ্ঠানে ৩ দিনের ছুটির ইমেইল" },
        prompt: {
          en: "Write a 90–130 word professional email to your team lead requesting 3 days of planned leave next week, confirming how your current tasks will be covered.",
          bn: "আগামী সপ্তাহে ৩ দিনের পরিকল্পিত ছুটি চেয়ে এবং কাজের বিকল্প ব্যবস্থার নিশ্চয়তা দিয়ে টিম লিডকে ৯০–১৩০ শব্দে একটি ইমেইল লেখো।",
        },
        hints: ["Include exact dates in Subject", "State handover plan clearly", "Offer limited emergency reachability if appropriate"],
      },
    ],
  },

  // =========================================================================
  // W08: APPLICATION WITH BIO-DATA / RESUME & COVER LETTER
  // =========================================================================
  {
    number: "08",
    slug: "resume-and-cover-letter",
    category: "correspondence",
    title: {
      en: "Job Application, Cover Letter & Bio-Data / Resume",
      bn: "চাকরির আবেদনপত্র, কভার লেটার ও জীবনবৃত্তান্ত (Bio-Data / CV)",
    },
    subtitle: {
      en: "Pair an impactful cover letter with a clean, ATS-friendly Resume / Bio-Data featuring quantified achievements and crisp academic tables.",
      bn: "প্রভাবশালী Cover Letter এবং আধুনিক ATS-বান্ধব Resume বা পরীক্ষার আদর্শ Bio-Data তৈরির পূর্ণাঙ্গ পদ্ধতি শিখুন।",
    },
    overview: {
      en: "In Board exams (CBSE/WBCHSE Class 12) and real-world hiring alike, a complete job application consists of TWO complementary parts: (1) a concise Cover Letter explaining WHY you fit the role, and (2) an enclosed Bio-Data / Resume presenting your education, skills, and achievements in a clean scannable format.",
      bn: "উচ্চমাধ্যমিক পরীক্ষা ও বাস্তব কর্মক্ষেত্র—উভয় ক্ষেত্রেই সম্পূর্ণ চাকরির আবেদনের দুটি অংশ থাকে: (১) Cover Letter (কেন আপনি যোগ্য তার সংক্ষিপ্ত ব্যাখ্যা) এবং (২) সংযুক্ত Bio-Data বা Resume (শিক্ষাগত যোগ্যতা, দক্ষতা ও অভিজ্ঞতার সুবিন্যস্ত বিবরণ)।",
    },
    cefr: "B2 – C2",
    wordLimitLabel: "Cover Letter (130w) + Structured CV",
    targetMinWords: 150,
    targetMaxWords: 320,
    tone: { en: "Confident, Professional & Evidence-Backed", bn: "আত্মবিশ্বাসী, পেশাদার ও তথ্যনির্ভর" },
    examTags: ["Class 12 Boards", "Job Search", "Campus Placements"],
    blueprint: [
      {
        slot: "Part A — Cover Letter (Full-Block Format)",
        bnSlot: "অংশ ক — কভার লেটার",
        detail: {
          en: "Sender's Address → Date → Employer's Address → Subject ('Application for the post of ...') → Reference to advertisement → Core strengths & value → Interview request + Encl: Resume/Bio-Data.",
          bn: "প্রেরক → তারিখ → নিয়োগকর্তা → Subject → বিজ্ঞাপনের সূত্র → মূল দক্ষতা → সাক্ষাৎকারের অনুরোধ ও Encl: Bio-Data।",
        },
      },
      {
        slot: "Part B1 — Resume Header & Profile Summary",
        bnSlot: "অংশ খ১ — পরিচিতি ও সংক্ষিপ্ত লক্ষ্য",
        detail: {
          en: "Full Name, City, Phone, Professional Email, Portfolio/GitHub + 2-line Career Summary.",
          bn: "পূর্ণ নাম, শহর, ফোন, ইমেইল ও ২ লাইনের পেশাগত সারসংক্ষেপ।",
        },
      },
      {
        slot: "Part B2 — Academic Qualifications (Reverse Chronological)",
        bnSlot: "অংশ খ২ — শিক্ষাগত যোগ্যতা (সাম্প্রতিক থেকে আগে)",
        detail: {
          en: "List latest degree FIRST (Degree | Board/University | Year | Percentage/CGPA).",
          bn: "সর্বশেষ ডিগ্রি সবার আগে রেখে বোর্ড/বিশ্ববিদ্যালয়, সাল ও নম্বর উল্লেখ করুন।",
        },
      },
      {
        slot: "Part B3 — Experience, Projects, Skills & Declaration",
        bnSlot: "অংশ খ৩ — অভিজ্ঞতা, দক্ষতা ও ঘোষণাপত্র",
        detail: {
          en: "Quantified action-verb bullets ('Built...', 'Improved... by 40%'), Technical & Language skills, and (for Indian exam Bio-Data) Declaration + Signature.",
          bn: "Action Verb-সহ অভিজ্ঞতা/প্রজেক্ট, দক্ষতা এবং পরীক্ষার Bio-Data হলে শেষে Declaration ও স্বাক্ষর।",
        },
      },
    ],
    procedure: [
      {
        step: 1,
        title: { en: "Reference the Exact Post & Source in Line 1", bn: "প্রথম লাইনেই পদ ও বিজ্ঞাপনের সূত্র লিখুন" },
        instruction: {
          en: "Open your Cover Letter by naming the exact role and where you saw the opening (e.g., 'With reference to your advertisement in The Telegraph dated 15 December 2026 for the post of...').",
          bn: "কোন পত্রিকায় বা পোর্টালে কোন তারিখে বিজ্ঞাপনটি দেখেছেন তা প্রথম বাক্যেই স্পষ্ট করুন।",
        },
      },
      {
        step: 2,
        title: { en: "Connect Your Skills Directly to Employer Needs", bn: "আপনার দক্ষতাকে প্রতিষ্ঠানের প্রয়োজনের সাথে মেলান" },
        instruction: {
          en: "Never repeat your entire resume inside the cover letter. Pick 2–3 strongest relevant achievements and show what measurable value you bring.",
          bn: "কভার লেটারে পুরো CV না ঢেলে ২–৩টি সবচেয়ে প্রাসঙ্গিক যোগ্যতা ও সাফল্য তুলে ধরুন।",
        },
      },
      {
        step: 3,
        title: { en: "Order Education & Experience Reverse-Chronologically", bn: "শিক্ষা ও অভিজ্ঞতা সাম্প্রতিক থেকে পুরোনো ক্রমে সাজান" },
        instruction: {
          en: "Always list your newest degree and most recent role FIRST. Start experience bullets with strong Past/Present Action Verbs (Led, Designed, Engineered, Taught, Streamlined).",
          bn: "সর্বশেষ ডিগ্রি ও বর্তমান কাজ সবার ওপরে রাখুন এবং প্রতিটি পয়েন্ট শক্তিশালী Action Verb দিয়ে শুরু করুন।",
        },
      },
      {
        step: 4,
        title: { en: "Keep Layout Clean, Single-Column & ATS-Safe", bn: "পরিপাটি ও ATS-বান্ধব বিন্যাস বজায় রাখুন" },
        instruction: {
          en: "Use clear section headings, standard fonts, consistent dates, and zero spelling slips. For school/college exam questions asking for Bio-Data, include a crisp 'Declaration' line at the bottom.",
          bn: "স্পষ্ট শিরোনাম, সামঞ্জস্যপূর্ণ তারিখ ও নির্ভুল বানান নিশ্চিত করুন; পরীক্ষার Bio-Data-তে শেষে Declaration যোগ করুন।",
        },
      },
    ],
    phraseBank: [
      {
        purpose: { en: "Cover Letter Stems", bn: "কভার লেটারের বাক্যাংশ" },
        phrases: [
          { en: "With reference to your advertisement in [Newspaper/Portal] dated [Date], I wish to offer my candidature for the post of ...", bn: "[তারিখ]-এর [পত্রিকা]-য় প্রকাশিত বিজ্ঞাপনের সূত্রে আমি ... পদের জন্য আবেদন করছি।" },
          { en: "Enclosed please find my detailed Bio-Data / Resume for your kind perusal.", bn: "আপনার সদয় অবগতির জন্য আমার বিস্তারিত জীবনবৃত্তান্ত সংযুক্ত করা হলো।" },
        ],
      },
      {
        purpose: { en: "High-Impact Resume Action Verbs", bn: "প্রভাবশালী Resume Action Verb" },
        phrases: [
          { en: "Architected · Developed · Streamlined · Coordinated · Mentored · Audited", bn: "নির্মাণ, উন্নয়ন, সমন্বয়, পরিচালনা ও নিরীক্ষণ বোঝাতে" },
          { en: "Declaration: I hereby declare that all particulars furnished above are true to the best of my knowledge and belief.", bn: "ঘোষণাপত্র: আমি ঘোষণা করছি যে ওপরের সমস্ত তথ্য আমার জ্ঞান ও বিশ্বাস অনুযায়ী সত্য।" },
        ],
      },
    ],
    dos: [
      { en: "Always write 'Encl.: Resume / Bio-Data' at the foot of the Cover Letter.", bn: "কভার লেটারের শেষে অবশ্যই 'Encl.: Bio-Data / Resume' উল্লেখ করুন।" },
      { en: "Quantify achievements wherever possible ('60-chapter platform', 'reduced load time by 40%').", bn: "সম্ভব হলে সংখ্যা বা ফলাফল দিয়ে সাফল্য প্রমাণ করুন।" },
    ],
    donts: [
      { en: "Never use unprofessional email IDs (e.g., 'coolboy99@...') on a resume.", bn: "অপেশাদার ইমেইল আইডি কখনো Resume-এ ব্যবহার করবেন না।" },
      { en: "Avoid generic empty buzzwords ('hardworking, dynamic, synergy') without evidence.", bn: "প্রমাণ ছাড়া ফাঁকা বিশেষণ ('hardworking, dynamic') গাদাগাদি করবেন না।" },
    ],
    rubric: [
      {
        criterion: { en: "Cover Letter Format & Tone", bn: "কভার লেটারের ফরম্যাট ও সুর" },
        weight: "40%",
        whatExaminersCheck: { en: "Full-block layout, advertisement reference, polite interview request, Encl.", bn: "সঠিক ফরম্যাট, বিজ্ঞাপনের সূত্র, ভদ্র আবেদন ও সংযুক্তি।" },
      },
      {
        criterion: { en: "Bio-Data / Resume Completeness", bn: "জীবনবৃত্তান্তের পূর্ণাঙ্গতা" },
        weight: "40%",
        whatExaminersCheck: { en: "Reverse-chronological education, skills, experience/projects, declaration.", bn: "সঠিক ক্রমে শিক্ষাগত যোগ্যতা, দক্ষতা, অভিজ্ঞতা ও ঘোষণাপত্র।" },
      },
      {
        criterion: { en: "Precision & Proofreading", bn: "নির্ভুলতা ও পরিচ্ছন্নতা" },
        weight: "20%",
        whatExaminersCheck: { en: "Zero typos, consistent date style, crisp professional phrasing.", bn: "বানানশুদ্ধি, সামঞ্জস্যপূর্ণ তারিখ ও পরিপাটি ভাষা।" },
      },
    ],
    models: [
      {
        id: "resume-cover-teacher",
        title: { en: "Model 1: Cover Letter + Exam Bio-Data (English Teacher)", bn: "নমুনা ১: ইংরেজি শিক্ষক পদের আবেদনপত্র ও Bio-Data" },
        level: "Board Class 12 / B2",
        prompt: {
          en: "Write a job application with Bio-Data for the post of Assistant English Teacher at Heritage Public School, Kolkata, in response to an advertisement in The Telegraph.",
          bn: "Heritage Public School, কলকাতায় Assistant English Teacher পদের জন্য Bio-Data-সহ একটি চাকরির আবেদনপত্র লেখো।",
        },
        layout: "letter-formal",
        metaHeader: {
          senderAddress: ["18 Park Lane, Salt Lake", "Kolkata — 700064"],
          date: "19 December 2026",
          receiverAddress: ["The Principal", "Heritage Public School", "Ballygunge, Kolkata — 700019"],
          subject: "Application for the post of Assistant English Teacher",
          salutation: "Respected Madam,",
          signOff: "Yours faithfully,",
          signatureName: "Meera Banerjee",
          designation: "Encl.: Detailed Bio-Data & Attested Testimonials",
        },
        bodyParagraphs: [
          "With reference to your advertisement published in The Telegraph dated 15 December 2026, I wish to offer my candidature for the post of Assistant English Teacher at your esteemed institution.",
          "I hold a Master's degree in English Literature (First Class) along with a B.Ed. qualification and three years of classroom teaching experience across Grades IX–XII. I specialize in interactive grammar instruction, structured academic writing workshops, and mentoring students for board and olympiad excellence.",
          "I am enclosing my detailed Bio-Data for your kind perusal. If granted an opportunity to appear for a personal interview and demonstration class, I assure you of my sincere dedication to upholding your school's academic standards.",
          "--- BIO-DATA ---\nName: Meera Banerjee  |  Date of Birth: 14 May 1998  |  Nationality: Indian\nContact: +91-98XXX-XXXXX  |  Email: meera.banerjee.edu@example.com\nAcademic Qualifications:\n• B.Ed. (English Method) — University of Calcutta, 2023 (82%)\n• M.A. in English — Jadavpur University, 2021 (74%, First Class)\n• B.A. (Hons.) in English — Presidency University, 2019 (76%)\nExperience: Assistant English Teacher, Sunrise Academy, Howrah (2023–Present)\nCore Strengths: Bilingual grammar pedagogy, CBSE/WBCHSE writing workshops, debate coaching\nLanguages Known: English, Bengali, Hindi\nDeclaration: I hereby declare that all information provided above is true and accurate to the best of my knowledge.\nDate: 19 December 2026   |   Place: Kolkata   |   Signature: Meera Banerjee",
        ],
        annotations: [
          { en: "Combines a crisp 3-paragraph full-block Cover Letter with a complete, reverse-chronological Indian-exam Bio-Data.", bn: "নিখুঁত কভার লেটার ও সাম্প্রতিক-থেকে-পূর্ববর্তী ক্রমে সাজানো সম্পূর্ণ Bio-Data।" },
          { en: "Includes 'Encl.:' and a formal 'Declaration' — two high-scoring board-exam checkpoints.", bn: "'Encl.' এবং 'Declaration'—উভয় পরীক্ষার নম্বরদায়ক অংশই অন্তর্ভুক্ত।" },
        ],
      },
      {
        id: "resume-ats-developer",
        title: { en: "Model 2: Modern ATS-Ready Technical Resume (Full-Stack Developer)", bn: "নমুনা ২: আধুনিক ATS-বান্ধব প্রফেশনাল Resume" },
        level: "Career / C1",
        prompt: {
          en: "Draft a crisp, single-column ATS-compliant professional resume for a Full-Stack Web Developer & UI Designer.",
          bn: "একজন Full-Stack Web Developer-এর জন্য পরিপাটি, ATS-বান্ধব প্রফেশনাল Resume তৈরি করো।",
        },
        layout: "resume",
        metaHeader: {
          headline: "ARJUN SEN — FULL-STACK WEB DEVELOPER",
          byline: "Kolkata, West Bengal · arjun.sen.dev@example.com · github.com/arjunsen-dev · +91-98XXX-XXXXX",
        },
        bodyParagraphs: [
          "PROFESSIONAL SUMMARY\nFull-Stack Developer with 2+ years of hands-on experience building production Next.js, TypeScript, and MongoDB applications. Focused on accessible UI engineering, automated reliability testing, and clean server-side architecture.",
          "TECHNICAL SKILLS\nFrontend: Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion, WCAG Accessibility\nBackend & Data: Node.js, Express, MongoDB (Atlas & 2dsphere Geospatial), REST APIs, NextAuth\nTooling & DevOps: Git/GitHub PR Workflows, Vercel, Cloudinary, Vector PDF Generation, Jest",
          "EXPERIENCE\nSoftware Team Lead & Full-Stack Developer — Northstar Web Systems (2025–Present)\n• Architected multi-repository customer, technician, and admin portals serving 12,000+ monthly active users.\n• Resolved a critical MongoDB ChangeStream reconnection storm with single-watcher locks and exponential backoff, backed by 100% automated recovery tests.\n• Standardized accessible light/dark UI components, reducing Lighthouse accessibility issues to zero.",
          "KEY PROJECTS\n• Lexicon Grammar Platform: 60-chapter bilingual English learning academy featuring interactive labs, CBT timed mock tests, ⌘K deep search, and CSS Paged Media vector PDF book export.\n• FindYourWay Transit Guide: Geospatial bus routing and live timetable web app built with Next.js, MongoDB, and OpenStreetMap Nominatim.",
          "EDUCATION\nB.Sc. / B.Tech. in Computer Science — Vidyasagar University (2021–2024) · CGPA: 8.6 / 10",
        ],
        annotations: [
          { en: "Single-column, text-selectable hierarchy passes 100% of automated ATS parsers without broken tables or graphics.", bn: "এক-কলামের পরিচ্ছন্ন বিন্যাস যেকোনো ATS সফটওয়্যারে নিখুঁতভাবে পার্স হয়।" },
          { en: "Every experience bullet opens with a strong Action Verb and cites measurable impact ('12,000+ users', 'zero accessibility issues').", bn: "প্রতিটি পয়েন্ট শক্তিশালী Action Verb ও পরিমাপযোগ্য ফলাফল দিয়ে প্রমাণিত।" },
        ],
      },
    ],
    checklist: [
      { en: "Does my Cover Letter cite the exact post and advertisement date/source?", bn: "কভার লেটারে কি পদের নাম ও বিজ্ঞাপনের সূত্র উল্লেখ আছে?" },
      { en: "Are degrees and jobs ordered from MOST RECENT to oldest?", bn: "শিক্ষাগত যোগ্যতা ও অভিজ্ঞতা কি সাম্প্রতিক থেকে পুরোনো ক্রমে সাজানো?" },
      { en: "Do experience bullets start with strong Action Verbs and real outcomes?", bn: "অভিজ্ঞতার পয়েন্টগুলো কি শক্তিশালী Action Verb দিয়ে শুরু?" },
      { en: "Did I include contact details cleanly and a Declaration (for exam Bio-Data)?", bn: "যোগাযোগের তথ্য ও (পরীক্ষার ক্ষেত্রে) Declaration যুক্ত করেছি কি?" },
    ],
    practicePrompts: [
      {
        id: "prac-resume-1",
        title: { en: "Cover Letter + Bio-Data for Junior UI/UX Designer", bn: "Junior UI/UX Designer পদের জন্য আবেদন ও Resume" },
        prompt: {
          en: "Draft a 140-word Cover Letter and concise Bio-Data applying for a Junior UI/UX Designer role at a remote SaaS company.",
          bn: "একটি রিমোট সফটওয়্যার কোম্পানিতে Junior UI/UX Designer পদের জন্য কভার লেটার ও সংক্ষিপ্ত Bio-Data লেখো।",
        },
        hints: ["Mention Figma, Tailwind CSS, responsive design", "Include 2 portfolio projects", "Add Encl. & Declaration"],
      },
    ],
  },
];
