import type { ModelWriting } from "./types";

export const EXTRA_MODELS_CAT_4: Record<string, ModelWriting[]> = {
  // =========================================================================
  // W13: STORY WRITING (+4 Models → 6 Total)
  // =========================================================================
  "story-writing": [
    {
      id: "story-honest-rickshaw",
      title: {
        en: "Model 3: The Honest Rickshaw Puller and the Forgotten Envelope",
        bn: "নমুনা ৩: সৎ রিকশাচালক ও ভুলে ফেলে যাওয়া খাম",
      },
      level: "Board Outline / B1",
      prompt: {
        en: "Develop a 170–200 word story from the outline: Elderly retired teacher drops off at hospital — forgets cloth envelope containing ₹25,000 for surgery on e-rickshaw seat — poor driver notices it after passenger leaves — searches hospital wards for two hours — returns intact cash — rewarded with gratitude and enduring respect.",
        bn: "প্রদত্ত সূত্র অবলম্বনে একজন সৎ রিকশাচালকের টাকা ফিরিয়ে দেওয়ার ওপর ১৭০–২০০ শব্দের একটি গল্প লেখো।",
      },
      sourceInput: {
        label: { en: "Exam Outline Hints", bn: "প্রদত্ত সূত্র" },
        content:
          "Retired teacher rushes into district hospital — forgets envelope with ₹25,000 on e-rickshaw — driver Bhola discovers money — resists temptation despite needing money for daughter's books — searches wards patiently — finds anxious old man & hands back every rupee — tearful thanks & reward.",
      },
      layout: "prose",
      metaHeader: {
        headline: "Richer Than Gold",
        moral: "Moral: True wealth is measured by honesty, never by the size of one's purse.",
      },
      bodyParagraphs: [
        "Morning traffic was humming outside Midnapore District Hospital when Bhola, a soft-spoken e-rickshaw driver, helped an anxious elderly passenger alight at the main gate. Hurrying toward the cardiac ward, the retired schoolteacher paid his fare and vanished into the crowd—leaving a folded cloth envelope tucked beside the rear cushion.",
        "Ten minutes later, while dusting the seat for his next ride, Bhola spotted the envelope. Peeking inside to look for an address, he gasped: crisp bundles totalling twenty-five thousand rupees lay wrapped around a hospital admission slip. For one fleeting second, Bhola thought of his daughter's unpaid college fees and his own worn-out tyres. Then his conscience spoke louder. 'Someone's life may depend on this money,' he whispered to himself.",
        "Parking his rickshaw outside, Bhola walked from ward to ward for nearly two hours, asking nurses about an elderly man in a cream kurta. At last, he found Professor Sen sitting pale and trembling outside the billing counter.",
        "'Sir, you left this on my seat!' Bhola called out gently, placing the intact envelope into his hands. Tears welled in the old teacher's eyes as he embraced the driver. Though Bhola politely refused any cash reward, Professor Sen insisted on sponsoring Bhola's daughter's books for the entire year—proving that integrity never goes unrewarded.",
      ],
      annotations: [
        {
          en: "Creates genuine internal conflict ('thought of his daughter's unpaid fees... Then his conscience spoke louder') instead of a flat robotic plot.",
          bn: "চরিত্রের অন্তর্দ্বন্দ্ব ও সততার জয় গল্পটিকে গভীর মানবিক আবেদন দিয়েছে।",
        },
      ],
    },
    {
      id: "story-cracked-pot",
      title: {
        en: "Model 4: The Tale of the Cracked Earthen Pot",
        bn: "নমুনা ৪: ফাটা মাটির কলসির গল্প",
      },
      level: "Classic Fable / A2–B1",
      prompt: {
        en: "Write a 160–190 word moral story illustrating how our apparent imperfections can create unexpected beauty.",
        bn: "আমাদের আপাত ত্রুটিও কীভাবে অপ্রত্যাশিত সৌন্দর্য সৃষ্টি করতে পারে—এই ভাব অবলম্বনে ১৬০–১৯০ শব্দের একটি গল্প লেখো।",
      },
      layout: "prose",
      metaHeader: {
        headline: "The Cracked Earthen Pot",
        moral: "Moral: Every perceived flaw can become a quiet source of beauty when guided with wisdom.",
      },
      bodyParagraphs: [
        "Every dawn, an old water-bearer named Gopal walked from the village river to his master's hilltop courtyard carrying two large earthen pots slung across a bamboo pole. One pot was smooth and flawless, always delivering a full measure of cool water. The other had a hairline crack down its side and arrived at the hilltop only half full.",
        "For two full years, this went on. The flawless pot swelled with pride, while the cracked pot grew ashamed of its shortcoming. One quiet morning beside the riverbank, the cracked pot finally spoke to Gopal. 'I am deeply sorry,' it sighed. 'Because of my flaw, half your labour leaks away along the path every day.'",
        "Gopal smiled tenderly and pointed back down the winding dirt trail. 'Look closely at your side of the road as we climb today,' he said.",
        "To the cracked pot's amazement, its side of the path glowed with blooming marigolds, jasmine, and wild bluebells, while the flawless pot's side remained dry dust. 'I knew about your crack from day one,' Gopal explained softly. 'So I planted flower seeds along your side, and every morning you watered them for me. Without your flaw, my master's table would never have fresh flowers.'",
      ],
      annotations: [
        {
          en: "Warm fable pacing with clean dialogue punctuation and a resonant closing reveal.",
          bn: "সহজ ভাষা, নিখুঁত সংলাপ ও হৃদয়স্পর্শী সমাপ্তিসহ চিরায়ত নীতিগল্প।",
        },
      ],
    },
    {
      id: "story-midnight-cyclone",
      title: {
        en: "Model 5: A Midnight Knock During the Cyclone",
        bn: "নমুনা ৫: ঘূর্ণিঝড়ের মধ্যরাতে দরজায় কড়া নাড়া",
      },
      level: "Atmospheric Narrative / B2",
      prompt: {
        en: "Begin a short story (170–200 words) with the prompt line: 'The wind was howling like a trapped beast when a faint, desperate knock rattled our wooden door at midnight...'",
        bn: "'The wind was howling like a trapped beast when a faint, desperate knock rattled our wooden door at midnight...'—এই বাক্যটি দিয়ে ১৭০–২০০ শব্দের একটি গল্প লেখো।",
      },
      layout: "prose",
      metaHeader: {
        headline: "Shelter in the Storm",
        moral: "Moral: A single act of kindness during a dark hour shines brighter than any lantern.",
      },
      bodyParagraphs: [
        "The wind was howling like a trapped beast when a faint, desperate knock rattled our wooden door at midnight. Power had failed three hours earlier as the coastal cyclone roared across Digha, and coconut palms outside were bending almost double under sheets of horizontal rain.",
        "Holding a flickering solar torch, my father cautiously unbolted the latch. On the flooded verandah stood a soaked young couple clutching a shivering toddler wrapped in a torn raincoat. 'Please—our highway bus broke down near the culvert, and the water is rising fast!' the father pleaded breathlessly.",
        "Without a second's hesitation, my parents pulled them inside and bolted the door against the gale. Within minutes, Maa brought dry cotton towels, warm blankets, and steaming bowls of khichuri we had cooked before the storm hit. Exhausted and grateful, the little girl stopped crying as soon as she sipped the warm broth and fell peacefully asleep beside our lantern.",
        "By sunrise, the cyclone had swept inland, leaving fallen branches but clear blue skies. Before departing, the couple folded their hands with quiet tears. That night taught me that our home is never measured by its brick walls, but by how wide its doors open when strangers need shelter.",
      ],
      annotations: [
        {
          en: "Integrates the exact mandatory opening sentence seamlessly and maintains gripping atmospheric tension from start to dawn.",
          bn: "প্রদত্ত সূচনা বাক্যটিকে সঠিকভাবে ব্যবহার করে মানবিক ও উত্তেজনাময় গল্প তৈরি করা হয়েছে।",
        },
      ],
    },
    {
      id: "story-banyan-reed",
      title: {
        en: "Model 6: The Proud Banyan and the Humble Reed",
        bn: "নমুনা ৬: অহংকারী বটগাছ ও বিনয়ী নলখাগড়া",
      },
      level: "Fable / A2–B1",
      prompt: {
        en: "Write a 150–175 word fable based on the hints: Giant banyan tree on riverbank boasts of strength — mocks slender reeds swaying in the breeze — fierce summer Kalbaisakhi storm arrives — reeds bend low and survive — rigid banyan fights the wind and crashes uprooted — Moral.",
        bn: "অহংকারী বটগাছ ও নমনীয় নলখাগড়ার কাহিনি অবলম্বনে ১৫০–১৭৫ শব্দের একটি নীতিগল্প লেখো।",
      },
      sourceInput: {
        label: { en: "Exam Outline Hints", bn: "প্রদত্ত সূত্র" },
        content:
          "Huge banyan tree stands proudly beside river — laughs at thin reeds bending in every mild breeze — reeds reply humbly that flexibility keeps them safe — violent storm hits that evening — reeds bow down to the mud unharmed — proud banyan refuses to yield & is uprooted — Moral.",
      },
      layout: "prose",
      metaHeader: {
        headline: "The Proud Banyan and the Humble Reed",
        moral: "Moral: Humble flexibility outlasts rigid pride — pride always goes before a fall.",
      },
      bodyParagraphs: [
        "On the bank of a wide river stood a colossal banyan tree whose thick trunk and sprawling crown towered above the valley. Down near the muddy water's edge grew a cluster of slender green reeds that nodded gently whenever the slightest breeze drifted past.",
        "'How pitiful you fragile creatures are!' boomed the proud banyan one sunny afternoon. 'Every tiny puff of air forces you to bow your heads! Look at me—I stand tall and unyielding against the sky.'",
        "'We may look weak, mighty friend,' replied a humble reed softly, 'yet bending gracefully is how we stay alive when harder winds arrive.' The banyan merely rustled its leaves in scorn.",
        "That very evening, a ferocious Kalbaisakhi tempest swept across the plains. The reeds bent low until their tips touched the wet earth, letting the raging gusts glide harmlessly overhead. The proud banyan, however, stood stiff and fought the hurricane with all its might—until, with a thunderous crack, its massive roots tore loose from the soil and it crashed helplessly into the river. When morning dawned, the humble reeds stood tall and green once more.",
      ],
      annotations: [
        {
          en: "Clean classic fable structure ideal for WBBSE/CBSE Class 8–10 exams with crisp dialogue and memorable Moral.",
          bn: "বিদ্যালয়ের পরীক্ষার জন্য আদর্শ নীতিগল্প—সুন্দর সংলাপ ও স্পষ্ট Moral-সহ।",
        },
      ],
    },
  ],

  // =========================================================================
  // W14: DIALOGUE WRITING (+4 Models → 6 Total)
  // =========================================================================
  "dialogue-writing": [
    {
      id: "dialogue-bookshop",
      title: {
        en: "Model 3: Customer & Bookseller at a College Street Bookshop",
        bn: "নমুনা ৩: কলেজ স্ট্রিটের বইয়ের দোকানে ক্রেতা ও বিক্রেতার সংলাপ",
      },
      level: "Everyday / A2–B1",
      prompt: {
        en: "Write a 10–12 turn dialogue between a student customer and a friendly bookseller while purchasing an English grammar reference book and a classic Bengali novel.",
        bn: "একটি ইংরেজি গ্রামার বই ও বাংলা উপন্যাস কেনার সময় ক্রেতা শিক্ষার্থী ও বই বিক্রেতার মধ্যে ১০–১২ পালার সংলাপ লেখো।",
      },
      layout: "dialogue",
      metaHeader: { headline: "At the College Street Bookshop" },
      bodyParagraphs: [
        "Bookseller: Good afternoon! Welcome to Vidya Bhavan. How can I help you today?",
        "Student: Good afternoon, Uncle. I'm looking for a comprehensive bilingual English grammar and writing guide for competitive exams.",
        "Bookseller: You've come to the right shelf! Are you preparing for SSC, WBCS, or board exams?",
        "Student: Mainly WBCS and RRB, so I need clear Bengali explanations alongside plenty of error-spotting drills and précis models.",
        "Bookseller: Then have a look at this brand-new 2026 edition of 'Lexicon Complete Grammar & Writing'. It covers Pre-A1 to C2 with 600+ practice questions.",
        "Student: Oh, this layout is super clean! Let me also pick up Bibhutibhushan Bandyopadhyay's 'Aranyak' if you have a paperback copy.",
        "Bookseller: Right here—fresh stock arrived this morning. Would you like to check the print quality?",
        "Student: Both look crisp and smudge-free. How much do the two books come to after the student discount?",
        "Bookseller: The printed total is ₹620, and with our 15% student discount, it comes to ₹527—let's make it an even ₹520.",
        "Student: That's very kind of you! Can I pay via UPI?",
        "Bookseller: Of course—the QR code is right beside the counter. Best of luck with your exams!",
        "Student: Thank you so much, Uncle. Have a wonderful day!",
      ],
      annotations: [
        {
          en: "Natural transactional pacing—covers inquiry, recommendation, quality check, discount negotiation, UPI payment, and courteous closing.",
          bn: "বাস্তব বইয়ের দোকানের কথোপকথনের প্রতিটি ধাপ অত্যন্ত স্বাভাবিকভাবে ফুটে উঠেছে।",
        },
      ],
    },
    {
      id: "dialogue-student-teacher-career",
      title: {
        en: "Model 4: Student & Teacher Discussing Career Paths After Class XII",
        bn: "নমুনা ৪: দ্বাদশ শ্রেণির পর ক্যারিয়ার নির্বাচন নিয়ে ছাত্র ও শিক্ষকের সংলাপ",
      },
      level: "Formal Advisory / B1–B2",
      prompt: {
        en: "Write a respectful dialogue (10–12 turns) between a confused Class XII student and their mentor teacher discussing choosing between Software Engineering and Government Civil Services.",
        bn: "দ্বাদশ শ্রেণির পর সফটওয়্যার ইঞ্জিনিয়ারিং নাকি সরকারি সিভিল সার্ভিস বেছে নেবে—তা নিয়ে ছাত্র ও শিক্ষকের মধ্যে একটি সংলাপ লেখো।",
      },
      layout: "dialogue",
      metaHeader: { headline: "Seeking Guidance on Career Choices After Class XII" },
      bodyParagraphs: [
        "Rohan: Good afternoon, Sir. Do you have five minutes? I needed your advice on choosing my degree after boards.",
        "Teacher: Good afternoon, Rohan! Of course—sit down. What's on your mind?",
        "Rohan: Honestly, Sir, I'm torn between two goals. I love building websites and coding, yet my parents hope I'll prepare for WBCS or SSC.",
        "Teacher: That's actually a very common crossroads, and the good news is they aren't mutually exclusive.",
        "Rohan: Really, Sir? How can I balance both without losing focus?",
        "Teacher: First, choose an undergraduate degree in Computer Science or IT—that nurtures your genuine strength and opens strong private-sector opportunities early.",
        "Rohan: And what about government competitive exams?",
        "Teacher: You only need one dedicated hour a day during college to build strong fundamentals in quantitative aptitude, Indian geography, and English writing. By graduation, you'll have BOTH a solid tech portfolio and exam readiness!",
        "Rohan: That takes a huge weight off my shoulders, Sir. I thought I had to sacrifice one dream for the other.",
        "Teacher: Never pick a path purely out of fear. Build real skills first—skills give you confidence no matter which exam or interview you sit for.",
        "Rohan: Thank you so much for your clarity, Sir. I'll discuss this balanced plan with my parents tonight.",
        "Teacher: Anytime, Rohan. My best wishes are always with you!",
      ],
      annotations: [
        {
          en: "Balances respectful student etiquette ('Good afternoon, Sir', 'Do you have five minutes?') with wise, practical mentoring.",
          bn: "শিক্ষকের প্রতি যথাযথ শ্রদ্ধা ও বাস্তবসম্মত দিকনির্দেশনা সংলাপটিকে সমৃদ্ধ করেছে।",
        },
      ],
    },
    {
      id: "dialogue-community-cleanup",
      title: {
        en: "Model 5: Two Neighbours Planning a Plastic-Free Neighbourhood Clean-Up",
        bn: "নমুনা ৫: প্লাস্টিকমুক্ত পাড়া গড়ার উদ্যোগ নিয়ে দুই প্রতিবেশীর সংলাপ",
      },
      level: "Civic / B1–B2",
      prompt: {
        en: "Write a 10–12 turn dialogue between two neighbours discussing clogged drains in their locality and organizing a Sunday morning clean-up and cloth-bag awareness drive.",
        bn: "পাড়ার নর্দমা প্লাস্টিকে বন্ধ হয়ে যাওয়ায় রবিবার সকালে পরিচ্ছন্নতা ও কাপড়ের ব্যাগ সচেতনতা অভিযান নিয়ে দুই প্রতিবেশীর সংলাপ লেখো।",
      },
      layout: "dialogue",
      metaHeader: { headline: "Planning a Plastic-Free Neighbourhood Drive" },
      bodyParagraphs: [
        "Priya: Good morning, Ananya! Did you see how badly our lane flooded after just twenty minutes of rain yesterday?",
        "Ananya: Yes, it was awful—ankle-deep water right outside the school gate because the side drains are packed solid with plastic bags.",
        "Priya: Complaining in our WhatsApp group hasn't fixed anything. Why don't we organize a neighbourhood clean-up this Sunday morning?",
        "Ananya: Count me in! If we involve the local youth club and a few shopkeepers, we can clear the whole stretch in two hours.",
        "Priya: Great idea. We should also request the municipality to send a waste-collection van at 10 a.m. so the collected trash gets cleared immediately.",
        "Ananya: Definitely—I'll draft a brief formal request to our ward councillor today. What about stopping the plastic from coming right back?",
        "Priya: Let's pair the clean-up with a cloth-bag pledge! Several tailors in the market can stitch sturdy cotton bags from surplus fabric at ₹20 each.",
        "Ananya: Love that! If every family carries two reusable bags to the morning vegetable haat, plastic litter will drop by half within a month.",
        "Priya: Let's put up a clear Notice on the club board this evening so volunteers can sign up.",
        "Ananya: Perfect! Let's meet at the club verandah at 6 p.m. to finalize the poster and gloves.",
      ],
      annotations: [
        {
          en: "Every turn advances the plan concretely (Problem → Action → Municipal Van → Cloth-Bag Sustainability → Tonight's Follow-Up).",
          bn: "প্রতিটি পালায় আলোচনাটি সমস্যার বিবরণ থেকে বাস্তব কর্মপরিকল্পনার দিকে এগিয়েছে।",
        },
      ],
    },
    {
      id: "dialogue-job-interview",
      title: {
        en: "Model 6: Formal Workplace Dialogue — Job Interview Q&A",
        bn: "নমুনা ৬: আনুষ্ঠানিক কর্মক্ষেত্রের সংলাপ — চাকরির ইন্টারভিউ",
      },
      level: "Formal / Career / B2–C1",
      prompt: {
        en: "Write a crisp 10–12 turn interview dialogue between an HR/Tech Interviewer and a candidate applying for a Full-Stack Web Developer role.",
        bn: "একজন Full-Stack Web Developer প্রার্থী ও ইন্টারভিউয়ারের মধ্যে ১০–১২ পালার পেশাদার ইন্টারভিউ সংলাপ লেখো।",
      },
      layout: "dialogue",
      metaHeader: { headline: "Inside a Professional Web Developer Interview" },
      bodyParagraphs: [
        "Interviewer: Good morning, Kabir! Thanks for joining on time. To start, could you briefly introduce yourself?",
        "Candidate: Good morning, Ma'am. I'm a full-stack web developer specializing in Next.js, TypeScript, and MongoDB, with two years of experience shipping accessible production web apps.",
        "Interviewer: Your portfolio mentions fixing a high-priority production ChangeStream issue. What happened there?",
        "Candidate: Our notification watcher was creating duplicate listeners during transient network drops, causing a reconnection storm. I implemented a single-watcher lock, exponential backoff with jitter, and seven automated recovery tests.",
        "Interviewer: Impressive ownership. How do you balance fast shipping with UI accessibility?",
        "Candidate: I build accessibility into our base tokens from day one—WCAG contrast ratios, keyboard focus rings, ARIA landmarks, and mobile-first drawers—so it never slows down feature sprints later.",
        "Interviewer: What if a teammate disagrees with your architecture choice during a pull-request review?",
        "Candidate: I listen to their trade-offs first, benchmark both approaches objectively, and prioritize whichever design keeps the codebase simpler and safer for users.",
        "Interviewer: That's a mature engineering mindset. Do you have any questions for us?",
        "Candidate: Yes—how does your team handle onboarding and technical mentorship during a new developer's first 90 days?",
        "Interviewer: Every hire pairs with a senior buddy for the first month and owns a real feature by week three. We'll get back to you by Friday—thank you, Kabir!",
        "Candidate: Thank you for your time and thoughtful questions, Ma'am. Have a great day!",
      ],
      annotations: [
        {
          en: "Demonstrates STAR-method interview answers (Situation → Action → Result) plus a sharp candidate closing question.",
          bn: "STAR পদ্ধতিতে উত্তর দেওয়া এবং শেষে বুদ্ধিদীপ্ত প্রশ্ন করার পেশাদার কৌশল শেখানো হয়েছে।",
        },
      ],
    },
  ],

  // =========================================================================
  // W15: DIARY ENTRY (+4 Models → 6 Total)
  // =========================================================================
  "diary-entry": [
    {
      id: "diary-night-before-exam",
      title: {
        en: "Model 3: The Night Before My Biggest Competitive Examination",
        bn: "নমুনা ৩: সবচেয়ে বড় প্রতিযোগিতামূলক পরীক্ষার আগের রাত",
      },
      level: "Board / Reflective / B1–B2",
      prompt: {
        en: "Write a 125–150 word diary entry on the night before a major government/board examination, expressing your honest nerves, gratitude, and quiet resolve.",
        bn: "বড় কোনো পরীক্ষার আগের রাতের উত্তেজনা, কৃতজ্ঞতা ও শান্ত আত্মবিশ্বাস নিয়ে ১২৫–১৫০ শব্দের একটি Diary Entry লেখো।",
      },
      layout: "diary",
      metaHeader: {
        day: "Saturday",
        date: "19 December 2026",
        time: "10:25 p.m.",
        salutation: "Dear Diary,",
        signatureName: "Kabir",
      },
      bodyParagraphs: [
        "Everything is finally packed beside my desk—admit card, two black ballpoint pens, water bottle, and wristwatch. Tomorrow morning at 9:00 a.m., I sit for the exam I have spent ten straight months preparing for. My stomach feels like a flutter of butterflies, yet underneath the nerves sits a surprisingly steady calm.",
        "I closed my books at 8:30 p.m. instead of cramming formulas past midnight. Looking back at my dog-eared Mistake Notebook and dozens of timed mock-test sheets, I know I gave this preparation my honest best. Maa just walked in with a glass of warm milk and reminded me that no single scorecard can ever shrink the effort and discipline I've built this year.",
        "Tomorrow I'll breathe slowly, read every question twice, and trust my training. Lights off now—wish me luck!",
      ],
      annotations: [
        {
          en: "Captures authentic pre-exam psychology: concrete sensory anchors ('admit card, two pens, warm milk') paired with calm emotional maturity.",
          bn: "বাস্তব অনুভূতি ও শান্ত আত্মবিশ্বাসের চমৎকার প্রতিফলন।",
        },
      ],
    },
    {
      id: "diary-rainy-kindness",
      title: {
        en: "Model 4: A Quiet Act of Kindness on a Rainy Commute",
        bn: "নমুনা ৪: বৃষ্টির দিনে এক অচেনা মানুষের নিঃস্বার্থ সহায়তা",
      },
      level: "Empathetic / B1",
      prompt: {
        en: "A stranger unexpectedly helped you when your bicycle chain snapped during a heavy downpour. Record your gratitude in a diary entry (120–150 words).",
        bn: "প্রবল বৃষ্টিতে সাইকেলের চেন ছিঁড়ে যাওয়ার পর একজন অপরিচিত মানুষের সাহায্যের অভিজ্ঞতা নিয়ে ১২০–১৫০ শব্দের একটি Diary Entry লেখো।",
      },
      layout: "diary",
      metaHeader: {
        day: "Tuesday",
        date: "15 December 2026",
        time: "9:30 p.m.",
        salutation: "Dear Diary,",
        signatureName: "Riya",
      },
      bodyParagraphs: [
        "Today restored my faith in everyday human kindness in the most unexpected way. On my way home from evening classes, a sudden cloudburst caught me half a kilometre from Balichak station—and right at the worst moment, my bicycle chain snapped and jammed the rear wheel!",
        "I stood drenched and frustrated under a narrow awning, my fingers black with grease, when an elderly tea-stall owner across the lane hurried over holding a huge black umbrella. Not only did he invite me inside and hand me a dry towel, he also borrowed a spanner from the neighbouring cycle mechanic and fixed my chain in ten minutes—refusing to take even a single rupee for the ginger tea he poured me!",
        "His simple words still echo in my head: 'Just help someone else when you see them stuck.' I promise I will.",
      ],
      annotations: [
        {
          en: "Blends vivid Past Tense incident with a heartfelt present/future moral commitment ('I promise I will').",
          bn: "ঘটনার প্রাণবন্ত বর্ণনার সাথে ভবিষ্যতের সুন্দর অঙ্গীকার যুক্ত হয়েছে।",
        },
      ],
    },
    {
      id: "diary-bouncing-back",
      title: {
        en: "Model 5: Handling an Unexpected Setback With Grace",
        bn: "নমুনা ৫: অপ্রত্যাশিত ব্যর্থতা কাটিয়ে নতুন করে ঘুরে দাঁড়ানো",
      },
      level: "Reflective / B2",
      prompt: {
        en: "You did not get selected after the final round of a dream job interview or scholarship. Write a 125–155 word diary entry processing your disappointment and planning your comeback.",
        bn: "স্বপ্নের ইন্টারভিউ বা বৃত্তির চূড়ান্ত পর্বে নির্বাচিত না হওয়ার হতাশা কাটিয়ে ঘুরে দাঁড়ানোর সংকল্প নিয়ে Diary Entry লেখো।",
      },
      layout: "diary",
      metaHeader: {
        day: "Thursday",
        date: "17 December 2026",
        time: "11:00 p.m.",
        salutation: "Dear Diary,",
        signatureName: "Suman",
      },
      bodyParagraphs: [
        "The rejection email landed in my inbox at 4:15 p.m., and I won't pretend it didn't sting. After clearing two technical rounds and pouring whole weekends into the design assignment, seeing 'we have decided to move forward with another candidate' left a heavy silence in my room for hours.",
        "Later this evening, though, I went for a long walk along the quiet village road and reread the interviewer's feedback carefully. They actually praised my full-stack execution and typography, noting only that I hesitated while explaining system-scaling edge cases. That single sentence is pure gold—it showed me the exact gap to close rather than guessing in the dark.",
        "Tonight I'm allowing myself to feel disappointed, but tomorrow morning I'll open my notebook, sharpen those weak areas, and apply again even stronger. Setbacks are detours, never dead ends.",
      ],
      annotations: [
        {
          en: "Avoids fake toxic positivity ('I won't pretend it didn't sting') while modeling healthy resilience and action.",
          bn: "কৃত্রিমতা ছাড়া সত্যিকারের মন খারাপ ও তারপর ঘুরে দাঁড়ানোর বাস্তব প্রত্যয় ফুটে উঠেছে।",
        },
      ],
    },
    {
      id: "diary-first-day-college",
      title: {
        en: "Model 6: My First Day on College Campus",
        bn: "নমুনা ৬: কলেজ ক্যাম্পাসে আমার প্রথম দিন",
      },
      level: "Board / A2–B1",
      prompt: {
        en: "Write a lively 120–150 word diary entry capturing the excitement, new faces, and impressions of your very first day at college or a new workplace.",
        bn: "কলেজ ক্যাম্পাসে প্রথম দিনের উত্তেজনা, নতুন বন্ধু ও অভিজ্ঞতা নিয়ে ১২০–১৫০ শব্দের একটি Diary Entry লেখো।",
      },
      layout: "diary",
      metaHeader: {
        day: "Monday",
        date: "14 December 2026",
        time: "9:50 p.m.",
        salutation: "Dear Diary,",
        signatureName: "Meera",
      },
      bodyParagraphs: [
        "What a whirlwind of a first day! Walking past the heritage brick arch of Midnapore College this morning felt like stepping into a brand-new chapter of life. At first, I felt tiny amidst hundreds of unfamiliar faces rushing between lecture halls and shaded banyan courtyards.",
        "Thankfully, the nervousness melted away within the first hour. Our English Honours professor welcomed us with infectious humour, recommending classics instead of lecturing on dry rules, and during the tea break I struck up an instant friendship with two girls from Debra and Kharagpur who love Bengali poetry just as much as I do. We even explored the massive central library together before catching the 4:10 p.m. train home.",
        "I feel tired yet genuinely excited for tomorrow's classes. If day one was this warm, the next three years are going to be unforgettable!",
      ],
      annotations: [
        {
          en: "Captures the classic transition from initial nervousness to belonging in crisp, warm first-person English.",
          bn: "শুরুর জড়তা কাটিয়ে নতুন পরিবেশে আপন হয়ে ওঠার সুন্দর বিবরণ।",
        },
      ],
    },
  ],

  // =========================================================================
  // W16: CHART, GRAPH & DATA INTERPRETATION (+4 Models → 6 Total)
  // =========================================================================
  "data-interpretation-writing": [
    {
      id: "data-upi-vs-atm",
      title: {
        en: "Model 3: Line-Graph Trend — Growth of UPI Digital Payments vs. Cash ATM Withdrawals (2020–2025)",
        bn: "নমুনা ৩: লাইন-গ্রাফ বিশ্লেষণ — ডিজিটাল UPI লেনদেন বনাম ATM নগদ উত্তোলন (২০২০–২০২৫)",
      },
      level: "IELTS Academic Task 1 / C1",
      prompt: {
        en: "The line graph data below tracks the share (%) of retail payment value made via UPI digital transfers versus ATM cash withdrawals in India between 2020 and 2025. Summarize the main trends (155–185 words).",
        bn: "২০২০ থেকে ২০২৫ সাল পর্যন্ত ভারতে UPI ডিজিটাল পেমেন্ট বনাম ATM নগদ উত্তোলনের শতকরা হার নিয়ে ১৫৫–১৮৫ শব্দে একটি তথ্য বিশ্লেষণ লেখো।",
      },
      sourceInput: {
        label: { en: "Line-Graph Data (% Share of Tracked Retail Payment Value)", bn: "লাইন-গ্রাফের তথ্য (%)" },
        content:
          "2020: UPI = 22% | ATM Cash = 64% | Cards & Others = 14%\n2021: UPI = 34% | ATM Cash = 53% | Cards & Others = 13%\n2022: UPI = 47% | ATM Cash = 41% | Cards & Others = 12%\n2023: UPI = 58% | ATM Cash = 31% | Cards & Others = 11%\n2024: UPI = 66% | ATM Cash = 24% | Cards & Others = 10%\n2025: UPI = 72% | ATM Cash = 19% | Cards & Others = 9%",
      },
      layout: "prose",
      metaHeader: { headline: "Digital Payment Shift: UPI vs. Cash Withdrawals (2020–2025)" },
      bodyParagraphs: [
        "The line graph illustrates the changing percentage shares of tracked retail payment value handled through UPI digital transfers, ATM cash withdrawals, and cards or other methods in India from 2020 to 2025.",
        "Overall, retail payments underwent a complete reversal over the six-year period: UPI surged steadily to become the overwhelmingly dominant payment channel, whereas ATM cash usage fell sharply and card-based payments declined gradually.",
        "In 2020, cash withdrawn from ATMs accounted for nearly two-thirds of retail value at 64%—almost triple UPI's starting share of 22%, while cards and other modes stood at 14%. Over the next two years, however, the two primary trends converged rapidly, with UPI overtaking ATM cash in 2022 at 47% compared with 41%.",
        "From 2022 to 2025, this divergence widened markedly. UPI climbed another 25 percentage points to reach a peak of 72% in 2025—more than tripling its 2020 figure. Over the same span, ATM cash dropped consistently to 19%, less than a third of its initial share, while cards and other methods edged down slowly from 12% to 9%.",
      ],
      annotations: [
        {
          en: "Spots the exact crossover year ('overtaking ATM cash in 2022 at 47% compared with 41%')—the #1 feature examiners reward in line-graph analysis!",
          bn: "দুটি রেখার ছেদবিন্দু বা অতিক্রমণের বছর (২০২২) সঠিকভাবে চিহ্নিত করা হয়েছে—যা পরীক্ষায় সর্বোচ্চ নম্বর আনে।",
        },
      ],
    },
    {
      id: "data-screen-time-age",
      title: {
        en: "Model 4: Bar-Chart Comparison — Daily Screen Time by Age Group Across 4 Activities",
        bn: "নমুনা ৪: বার-চার্ট বিশ্লেষণ — বয়সভেদে দৈনিক স্ক্রিন-টাইমের তুলনা",
      },
      level: "CBSE Analytical / IELTS Task 1 / B2–C1",
      prompt: {
        en: "Summarize and compare the average daily screen hours spent on Study/Work, Video Streaming, Social Media, and Gaming across three age groups (150–180 words).",
        bn: "তিনটি বয়সের মানুষের পড়াশোনা/কাজ, ভিডিও, সোশ্যাল মিডিয়া ও গেমিংয়ে দৈনিক ব্যয়িত ঘণ্টার বার-চার্ট বিশ্লেষণ করো।",
      },
      sourceInput: {
        label: { en: "Bar-Chart Data (Average Daily Hours per Person)", bn: "বার-চার্টের তথ্য (দৈনিক গড় ঘণ্টা)" },
        content:
          "Ages 13–18 (Teens): Study/Work 2.2h | Video 1.8h | Social Media 2.1h | Gaming 1.4h (Total: 7.5h)\nAges 19–30 (Young Adults): Study/Work 4.5h | Video 1.4h | Social Media 1.8h | Gaming 0.6h (Total: 8.3h)\nAges 31–50 (Adults): Study/Work 5.1h | Video 1.1h | Social Media 0.9h | Gaming 0.2h (Total: 7.3h)",
      },
      layout: "prose",
      metaHeader: { headline: "Comparison of Daily Screen-Time Allocation Across Age Groups" },
      bodyParagraphs: [
        "The bar chart compares the average number of hours spent daily across four digital activities—study or work, video streaming, social media, and gaming—among teenagers (13–18), young adults (19–30), and older adults (31–50).",
        "Overall, while total daily screen exposure stays relatively close across all three demographics (between 7.3 and 8.3 hours), screen purpose shifts decisively from entertainment among teenagers toward work and study among older cohorts.",
        "Young adults log the highest combined total at 8.3 hours daily, dedicating 4.5 hours to study or work—more than double the 2.2 hours recorded by teenagers. Adults aged 31–50 spend an even larger share on productive tasks at 5.1 hours, representing roughly 70% of their entire screen day.",
        "By contrast, leisure categories decline steadily with age. Teenagers spend the most time on social media (2.1 hours), video streaming (1.8 hours), and gaming (1.4 hours). Among adults aged 31–50, social media drops to less than half the teenage figure at 0.9 hours, while gaming falls sevenfold to just 0.2 hours per day.",
      ],
      annotations: [
        {
          en: "Groups intelligently by Purpose (Productive vs. Leisure) instead of reading every bar mechanically one by one.",
          bn: "কাজ বনাম বিনোদন—এই দুটি যুক্তিগত ভাগে সাজিয়ে চমৎকার তুলনা করা হয়েছে।",
        },
      ],
    },
    {
      id: "data-literacy-districts",
      title: {
        en: "Model 5: Double-Year Table — Digital Library & Literacy Progress Across Four Regions (2015 vs. 2025)",
        bn: "নমুনা ৫: দ্বি-বর্ষীয় সারণি — চারটি অঞ্চলে সাক্ষরতা ও গ্রন্থাগার ব্যবহারের অগ্রগতি (২০১৫ বনাম ২০২৫)",
      },
      level: "IELTS / Academic / C1",
      prompt: {
        en: "Analyze the table comparing literacy rates (%) and active public/digital library membership (per 1,000 residents) across four sample regions in 2015 and 2025 (150–180 words).",
        bn: "২০১৫ ও ২০২৫ সালে চারটি অঞ্চলের সাক্ষরতার হার ও গ্রন্থাগার সদস্যসংখ্যার সারণিটি ১৫০–১৮০ শব্দে বিশ্লেষণ করো।",
      },
      sourceInput: {
        label: { en: "Comparative Data Table (2015 → 2025)", bn: "তুলনামূলক তথ্যসারণি" },
        content:
          "Region A (Metro): Literacy 86% → 93% | Library Members (per 1,000): 95 → 180\nRegion B (Township): Literacy 79% → 89% | Library Members (per 1,000): 62 → 148\nRegion C (Semi-Rural): Literacy 71% → 84% | Library Members (per 1,000): 35 → 112\nRegion D (Remote Rural): Literacy 63% → 79% | Library Members (per 1,000): 18 → 84",
      },
      layout: "prose",
      metaHeader: { headline: "Ten-Year Growth in Literacy and Library Access (2015–2025)" },
      bodyParagraphs: [
        "The table tracks literacy rates and active public or digital library membership per 1,000 residents across four contrasting regions in 2015 and 2025.",
        "Overall, every region recorded substantial progress on both metrics over the decade, with rural areas achieving the steepest percentage gains and narrowing the historic gap with urban centres.",
        "In terms of literacy, Region A (Metro) led throughout, rising from 86% in 2015 to 93% in 2025, followed by Region B (Township), which climbed 10 percentage points to 89%. Notably, the sharpest literacy jump occurred in Region D (Remote Rural), which surged by 16 percentage points from 63% to 79%, while Region C (Semi-Rural) rose by 13 points to 84%.",
        "Library participation expanded even more dramatically across all four zones. While metro membership nearly doubled from 95 to 180 per 1,000 residents, growth rates were far steeper outside big cities: semi-rural membership more than tripled (35 to 112), and remote rural participation jumped nearly fivefold from 18 to 84 per 1,000.",
      ],
      annotations: [
        {
          en: "Cleanly handles a 2-variable × 2-year table by dedicating Para 3 to Literacy and Para 4 to Library Membership.",
          bn: "দুটি ভিন্ন সূচককে আলাদা অনুচ্ছেদে সাজিয়ে স্পষ্ট ও ত্রুটিমুক্ত বিশ্লেষণ করা হয়েছে।",
        },
      ],
    },
    {
      id: "data-library-genres",
      title: {
        en: "Model 6: Pie-Chart Analysis — Annual College Library Book Borrowing by Genre",
        bn: "নমুনা ৬: পাই-চার্ট বিশ্লেষণ — কলেজ গ্রন্থাগারে বিষয়ভিত্তিক বই ধার নেওয়ার হার",
      },
      level: "CBSE Class 10–12 / B2",
      prompt: {
        en: "Write a 140–160 word analytical paragraph interpreting the annual distribution of book borrowings across five genres in a college library.",
        bn: "কলেজ গ্রন্থাগারে পাঁচটি বিভাগে বাৎসরিক বই ধার নেওয়ার শতকরা হার নিয়ে ১৪০–১৬০ শব্দের একটি Analytical Paragraph লেখো।",
      },
      sourceInput: {
        label: { en: "Pie-Chart Data (Annual Library Borrowings)", bn: "পাই-চার্টের তথ্য (%)" },
        content:
          "Competitive Exam & Grammar Guides: 38%  |  Fiction & Literature: 26%  |  Science & Tech Reference: 20%  |  Biographies & History: 11%  |  Periodicals & General Magazines: 5%",
      },
      layout: "prose",
      metaHeader: { headline: "Annual College Library Borrowing Preferences by Genre" },
      bodyParagraphs: [
        "The pie chart breaks down the annual share of books borrowed across five genres at a college library. Overall, career-oriented study guides and literature overwhelmingly drive student borrowing, together accounting for nearly two-thirds of all checkouts, whereas periodicals attract the smallest readership.",
        "Specifically, competitive-examination and grammar guides top the chart at 38%—representing almost two in every five books issued. Fiction and classic literature rank second at 26%, combining with exam guides to form 64% of total circulation. Science and technology reference volumes occupy a solid third place at exactly one-fifth (20%) of borrowings. By contrast, biographies and history titles make up a modest 11%, while periodicals and general magazines constitute just 5%—less than one-seventh of the share recorded by exam guides. In summary, library demand leans strongly toward exam preparation and literature, with technical references forming a steady secondary tier.",
      ],
      annotations: [
        {
          en: "Translates raw percentages into natural fractions ('almost two in every five', 'nearly two-thirds', 'exactly one-fifth', 'less than one-seventh').",
          bn: "শতকরা হারকে স্বাভাবিক ভগ্নাংশে ('nearly two-thirds', 'one-fifth') প্রকাশ করায় লেখাটি অত্যন্ত মানসম্মত হয়েছে।",
        },
      ],
    },
  ],
};
