import type { ModelWriting } from "./types";

export const EXTRA_MODELS_CAT_2: Record<string, ModelWriting[]> = {
  // =========================================================================
  // W05: FORMAL LETTERS (+4 Models → 6 Total)
  // =========================================================================
  "formal-letters": [
    {
      id: "letter-municipal-water",
      title: {
        en: "Model 3: Municipal Complaint — Irregular Drinking Water & Broken Pipeline",
        bn: "নমুনা ৩: পৌরসভায় অভিযোগপত্র — পানীয় জলের সংকট ও ভাঙা পাইপলাইন",
      },
      level: "Board / Civic / B1–B2",
      prompt: {
        en: "Write a formal complaint letter to the Chairman of your Municipality reporting a leaking main water pipeline and irregular drinking water supply in your ward.",
        bn: "তোমার ওয়ার্ডে ভাঙা জলের পাইপ ও অনিয়মিত পানীয় জল সরবরাহের অভিযোগ জানিয়ে পৌরসভার চেয়ারম্যানের কাছে একটি আনুষ্ঠানিক চিঠি লেখো।",
      },
      layout: "letter-formal",
      metaHeader: {
        senderAddress: ["Ward No. 11, Inda Colony", "Kharagpur, Paschim Medinipur — 721305"],
        date: "19 December 2026",
        receiverAddress: ["The Chairman", "Kharagpur Municipality", "Paschim Medinipur — 721301"],
        subject: "Urgent repair of leaking water pipeline and irregular supply in Ward 11",
        salutation: "Sir,",
        signOff: "Yours faithfully,",
        signatureName: "Arjun Mondal",
        designation: "On behalf of the residents of Inda Colony",
      },
      bodyParagraphs: [
        "I am writing on behalf of the residents of Inda Colony (Ward No. 11) to draw your urgent attention to a burst municipal drinking-water pipeline near the main crossroads and the resulting acute water shortage over the past ten days.",
        "Because the damaged joint has remained unrepaired since 9 December, thousands of litres of treated water flood the lane every morning while taps inside nearly eighty households run dry or discharge muddy, contaminated water. Elderly citizens and school-going children are facing severe hardship, and stagnant puddles along the road have begun breeding mosquitoes.",
        "We kindly request you to instruct the Water Supply Department to inspect and replace the ruptured pipe immediately and arrange temporary water tankers until normal clean supply is restored. We shall remain deeply grateful for your prompt intervention.",
      ],
      annotations: [
        {
          en: "Includes exact ward number, start date ('since 9 December'), affected household count, and two concrete remedies (pipe repair + interim tankers).",
          bn: "নির্দিষ্ট ওয়ার্ড, তারিখ, ক্ষতিগ্রস্ত পরিবারের সংখ্যা ও বাস্তবসম্মত সমাধানের অনুরোধ চিঠিটিকে কার্যকর করেছে।",
        },
      ],
    },
    {
      id: "letter-consumer-laptop",
      title: {
        en: "Model 4: Consumer Complaint — Defective Laptop Replacement Under Warranty",
        bn: "নমুনা ৪: ক্রেতা অভিযোগপত্র — ওয়ারেন্টিভুক্ত ত্রুটিপূর্ণ ল্যাপটপ বদলের আবেদন",
      },
      level: "CBSE / IELTS GT / B2",
      prompt: {
        en: "You recently bought a laptop that repeatedly overheats and shuts down within two weeks of purchase. Write a formal letter to the Store Manager requesting a warranty replacement.",
        bn: "সম্প্রতি কেনা একটি ল্যাপটপ দুই সপ্তাহের মধ্যে বারবার গরম হয়ে বন্ধ হয়ে যাচ্ছে—ওয়ারেন্টি অনুযায়ী সেটি বদলের অনুরোধ জানিয়ে স্টোর ম্যানেজারকে চিঠি লেখো।",
      },
      layout: "letter-formal",
      metaHeader: {
        senderAddress: ["42 College Road, Prembazar", "Kharagpur — 721302"],
        date: "19 December 2026",
        receiverAddress: ["The Store Manager", "Apex Digital Electronics", "Gole Bazar, Kharagpur — 721301"],
        subject: "Request for replacement of defective laptop (Invoice No. ADE/2026/418)",
        salutation: "Dear Sir/Madam,",
        signOff: "Yours faithfully,",
        signatureName: "Priya Sen",
        designation: "Encl.: Copy of Tax Invoice & 1-Year Warranty Card",
      },
      bodyParagraphs: [
        "On 4 December 2026, I purchased a NovaBook Pro 14 laptop (Serial No. NB-88421, Invoice No. ADE/2026/418) from your Gole Bazar showroom for ₹58,900. Unfortunately, the device has developed serious hardware faults within two weeks of normal use.",
        "Whenever the laptop runs standard browser or coding applications for more than twenty minutes, the cooling fan emits a loud grinding noise, the keyboard becomes uncomfortably hot, and the system shuts down abruptly without warning. Moreover, the battery drains from 100% to 25% in under forty minutes. As a student relying on this device daily, these defects have severely disrupted my work.",
        "Since the product is well within your 30-day replacement guarantee and one-year manufacturer warranty, I request you to arrange an immediate replacement with a brand-new unit—or a full refund if stock is unavailable—within seven working days. I look forward to your prompt response.",
      ],
      annotations: [
        {
          en: "Cites Invoice Number, Serial Number, exact date, price, specific faults, and a clear 7-day remedy—textbook business complaint precision.",
          bn: "ইনভয়েস নম্বর, সিরিয়াল নম্বর, ক্রয়ের তারিখ ও স্পষ্ট প্রতিকারের উল্লেখ থাকায় পূর্ণ নম্বর নিশ্চিত।",
        },
      ],
    },
    {
      id: "letter-editor-roadsafety",
      title: {
        en: "Model 5: Letter to the Editor — Reckless Driving Near School Zones",
        bn: "নমুনা ৫: সম্পাদকীয় পত্র — বিদ্যালয় চত্বরে বেপরোয়া গাড়ি চালানো",
      },
      level: "Board / SSC / B2",
      prompt: {
        en: "Write a letter to the Editor of a national daily expressing alarm over speeding vehicles and the absence of zebra crossings and speed breakers outside local schools.",
        bn: "বিদ্যালয়ের সামনে বেপরোয়া গতি ও জেব্রা ক্রসিংয়ের অভাবে ছাত্রছাত্রীদের ঝুঁকির বিষয়ে সংবাদপত্রের সম্পাদকের কাছে চিঠি লেখো।",
      },
      layout: "letter-formal",
      metaHeader: {
        senderAddress: ["17 Rabindra Pally", "Midnapore — 721101"],
        date: "19 December 2026",
        receiverAddress: ["The Editor", "The Hindu", "Kolkata Edition — 700071"],
        subject: "Urgent need for speed breakers and traffic marshals near school zones",
        salutation: "Sir,",
        signOff: "Yours truly,",
        signatureName: "Subham Roy",
      },
      bodyParagraphs: [
        "Through the columns of your respected newspaper, I wish to voice growing public anxiety over reckless driving along school zones during morning assembly and afternoon dispersal hours.",
        "Outside several high schools bordering busy arterial roads, motorists routinely ignore speed limits while overtaking buses and autos. The complete absence of clearly painted zebra crossings, reflective 'School Ahead' warning boards, and rumble strips forces young children and anxious parents to dash dangerously across fast-moving traffic every single day. Two near-miss incidents in the past fortnight alone underscore how urgently preventive action is needed.",
        "Installing scientific speed breakers, repainting high-visibility pedestrian crossings, and deploying civic traffic volunteers between 9:30–10:30 a.m. and 3:30–4:30 p.m. can safeguard hundreds of young lives. I sincerely hope the traffic police and civic authorities respond swiftly before a preventable tragedy occurs.",
      ],
      annotations: [
        {
          en: "Combines vivid problem evidence with 3 realistic, time-bound civic recommendations.",
          bn: "বাস্তব ঝুঁকির বিবরণ এবং তিনটি সুনির্দিষ্ট সমাধানের প্রস্তাব চিঠিটিকে শক্তিশালী করেছে।",
        },
      ],
    },
    {
      id: "letter-inquiry-course",
      title: {
        en: "Model 6: Official Inquiry Letter — Requesting Course Details & Fee Structure",
        bn: "নমুনা ৬: তথ্য অনুসন্ধান পত্র — কোর্সের বিবরণ, ফি ও বৃত্তি সংক্রান্ত জিজ্ঞাসা",
      },
      level: "Board / IELTS GT / B1–B2",
      prompt: {
        en: "Write a formal letter to the Director of a reputed institute inquiring about their 6-month English Communication & Competitive Exam Foundation course.",
        bn: "একটি খ্যাতনামা প্রতিষ্ঠানের ৬ মাসের English Communication ও Competitive Exam কোর্সের ফি, সময়সূচি ও ভর্তি প্রক্রিয়া জানতে চেয়ে ডিরেক্টরকে চিঠি লেখো।",
      },
      layout: "letter-formal",
      metaHeader: {
        senderAddress: ["Village & P.O. Balichak", "Paschim Medinipur — 721124"],
        date: "19 December 2026",
        receiverAddress: ["The Director", "Beacon Academy of Languages & Competitive Studies", "Salt Lake Sector V, Kolkata — 700091"],
        subject: "Inquiry regarding 6-month English Communication & Exam Foundation course",
        salutation: "Dear Sir/Madam,",
        signOff: "Yours faithfully,",
        signatureName: "Neha Chatterjee",
      },
      bodyParagraphs: [
        "With reference to your prospectus announcement on your official website, I am writing to inquire about admission details for the upcoming January 2027 batch of your six-month English Communication and Competitive Exam Foundation programme.",
        "As a final-year undergraduate student preparing for state and national examinations, I would appreciate detailed information on the following points:\n• Eligibility criteria, batch timings (weekend vs. weekday), and online/hybrid attendance options.\n• Complete course fee structure, instalment facilities, and merit-based scholarship availability.\n• Printed study materials, mock-test frequency, and certification issued upon completion.",
        "I would be grateful if you could email or post the official course brochure along with the registration form at your earliest convenience. Thank you for your time and assistance.",
      ],
      annotations: [
        {
          en: "Uses crisp bulleted questions in Paragraph 2 so the institute can answer every query rapidly.",
          bn: "২য় অনুচ্ছেদে বুলেট পয়েন্টে প্রশ্নগুলো সাজানোয় উত্তর দেওয়া সহজ ও পরিচ্ছন্ন হয়েছে।",
        },
      ],
    },
  ],

  // =========================================================================
  // W06: INFORMAL LETTERS (+4 Models → 6 Total)
  // =========================================================================
  "informal-letters": [
    {
      id: "informal-congrats-exam",
      title: {
        en: "Model 3: Congratulating a Close Friend on Clearing a Government Exam",
        bn: "নমুনা ৩: সরকারি চাকরির পরীক্ষায় সাফল্যের জন্য বন্ধুকে অভিনন্দন",
      },
      level: "Board / B1",
      prompt: {
        en: "Your close friend has just cleared the SSC / RRB competitive examination with a top rank. Write an informal letter (130–160 words) congratulating them warmly.",
        bn: "তোমার ঘনিষ্ঠ বন্ধু সদ্য প্রতিযোগিতামূলক পরীক্ষায় দারুণ সাফল্য পেয়েছে—তাকে আন্তরিক অভিনন্দন জানিয়ে একটি ব্যক্তিগত চিঠি লেখো।",
      },
      layout: "letter-informal",
      metaHeader: {
        senderAddress: ["Sijgeria, Debra", "Paschim Medinipur — 721139"],
        date: "19 December 2026",
        salutation: "My dear Kabir,",
        signOff: "Your proud friend,",
        signatureName: "Suman",
      },
      bodyParagraphs: [
        "Heartiest congratulations! I literally jumped out of my chair when Riya texted me that your name appeared right near the top of the final merit list. You truly deserve every bit of this triumph!",
        "I remember all those chilly winter mornings when you woke up at five to practice quantitative shortcuts, revise Indian geography maps, and drill English error spotting while everyone else was still asleep. Even when last year's cutoff missed you by two marks, you never lost heart—you simply analyzed your mistakes and came back twice as sharp. Seeing your quiet grit pay off makes all of us genuinely proud.",
        "I'm sure Uncle and Aunt are over the moon today! Please convey my deepest pranams to them—and remember, you owe our whole study group a grand mishti party the moment you return home!",
      ],
      annotations: [
        {
          en: "Feels deeply personal by citing specific shared memories (5 a.m. study mornings, bouncing back from a near-miss) rather than generic praise.",
          bn: "ব্যক্তিগত স্মৃতি ও পরিশ্রমের প্রশংসা চিঠিটিকে অত্যন্ত প্রাণবন্ত করেছে।",
        },
      ],
    },
    {
      id: "informal-thank-gift",
      title: {
        en: "Model 4: Thanking an Aunt for a Thoughtful Birthday Gift",
        bn: "নমুনা ৪: জন্মদিনের সুন্দর উপহারের জন্য পিসিকে ধন্যবাদ জানিয়ে চিঠি",
      },
      level: "Board / A2–B1",
      prompt: {
        en: "Your aunt who lives in another city sent you a fountain pen and Rabindranath Tagore's 'Gitanjali' for your birthday. Write a warm thank-you letter.",
        bn: "দূরের শহরে থাকা পিসি তোমার জন্মদিনে একটি ফাউন্টেন পেন ও রবীন্দ্রনাথের 'গীতাঞ্জলি' পাঠিয়েছেন—তাঁকে ধন্যবাদ জানিয়ে একটি চিঠি লেখো।",
      },
      layout: "letter-informal",
      metaHeader: {
        senderAddress: ["12 Station Para", "Midnapore — 721101"],
        date: "19 December 2026",
        salutation: "Dearest Pishi,",
        signOff: "With lots of love,",
        signatureName: "Riya",
      },
      bodyParagraphs: [
        "Thank you so much for the lovely birthday parcel that arrived right on time yesterday morning! I was smiling from ear to ear the moment I unwrapped the navy-blue fountain pen and the hardcover edition of Tagore's 'Gitanjali'.",
        "You always somehow know exactly what will make my day special. I've been wanting a smooth fountain pen for writing my poems and diary entries, and I'm actually writing this very letter to you with it! Last evening I read the first ten songs from 'Gitanjali' aloud to Maa, and the calm rhythm felt like the finest birthday celebration I could ask for.",
        "We missed having you here for the payesh, though! Please plan a trip home during the spring holidays—we're all eager to see you and Pishemoshai. Convey my pranams to him.",
      ],
      annotations: [
        {
          en: "Directly mentions using the gift right now ('writing this very letter to you with it') — a hallmark of warm, authentic thank-you letters.",
          bn: "উপহারটি ইতিমধ্যেই ব্যবহার করার কথা উল্লেখ করায় কৃতজ্ঞতাটি আন্তরিক হয়ে উঠেছে।",
        },
      ],
    },
    {
      id: "informal-consoling-friend",
      title: {
        en: "Model 5: Encouraging a Friend After an Exam Setback",
        bn: "নমুনা ৫: পরীক্ষায় আশানুরূপ ফল না হওয়ায় বন্ধুকে সান্ত্বনা ও সাহস জোগানো",
      },
      level: "Reflective / B2",
      prompt: {
        en: "Your friend is feeling disheartened after missing an entrance-test cutoff by a narrow margin. Write a supportive personal letter encouraging them not to give up.",
        bn: "প্রবেশিকা পরীক্ষায় অল্প নম্বরের জন্য সুযোগ হাতছাড়া হওয়ায় মন খারাপ করা বন্ধুকে সাহস জুগিয়ে একটি চিঠি লেখো।",
      },
      layout: "letter-informal",
      metaHeader: {
        senderAddress: ["24 Park Avenue", "Durgapur — 713201"],
        date: "19 December 2026",
        salutation: "My dear Ananya,",
        signOff: "Always rooting for you,",
        signatureName: "Meera",
      },
      bodyParagraphs: [
        "I heard yesterday that you missed the final shortlist by just three marks, and I wanted to write right away to tell you how deeply I admire your effort. It's completely natural to feel disappointed after months of hard work—give yourself a couple of quiet days to breathe and reset.",
        "Please remember, though, that coming within three marks on your very first attempt isn't failure; it's solid proof that you already have what it takes to clear it comfortably. You don't have to start from zero! Once the dust settles, we'll sit together, spot the two or three topics that cost you time, and sharpen your mock-test speed for the next cycle.",
        "One exam scorecard never defines your intelligence or your future. Call me whenever you feel like talking—or just taking a long walk over tea. I'm always in your corner.",
      ],
      annotations: [
        {
          en: "Validates feelings first ('It's completely natural to feel disappointed') before reframing the setback constructively.",
          bn: "প্রথমে বন্ধুর অনুভূতিকে সম্মান জানিয়ে তারপর ইতিবাচক ও বাস্তব সাহস জোগানো হয়েছে।",
        },
      ],
    },
    {
      id: "informal-darjeeling-trip",
      title: {
        en: "Model 6: Sharing Experiences of a Winter Trip to Darjeeling",
        bn: "নমুনা ৬: দার্জিলিং ভ্রমণের আনন্দময় অভিজ্ঞতা জানিয়ে বন্ধুকে চিঠি",
      },
      level: "Descriptive / B2",
      prompt: {
        en: "You just returned from a four-day winter vacation in Darjeeling. Write a lively letter to your cousin describing the sights, toy train, and sunrise at Tiger Hill.",
        bn: "চার দিনের দার্জিলিং ভ্রমণের অভিজ্ঞতা—টয় ট্রেন, চা বাগান ও টাইগার হিলের সূর্যোদয়—বর্ণনা করে মামাতো/তুতো ভাইবোনকে চিঠি লেখো।",
      },
      layout: "letter-informal",
      metaHeader: {
        senderAddress: ["9 Sarat Bose Road", "Howrah — 711101"],
        date: "19 December 2026",
        salutation: "Dear Rohan,",
        signOff: "Yours lovingly,",
        signatureName: "Aarav",
      },
      bodyParagraphs: [
        "I just got back home last night from our four-day winter trip to Darjeeling, and my head is still full of pine forests, crisp mountain air, and steaming bowls of thukpa! You would have loved every single minute.",
        "The absolute highlight was waking up at 3:45 a.m. in biting cold to reach Tiger Hill. As the sky slowly turned violet and then gold, the snow-capped peaks of Kanchenjunga lit up like molten copper—the entire crowd fell completely silent in awe. Later that afternoon, we rode the heritage steam Toy Train winding past Batasia Loop, visited Happy Valley Tea Estate, and strolled along Mall Road watching wisps of fog drift right across the benches.",
        "I've saved a packet of first-flush Darjeeling tea and dozens of sunrise photos to show you this weekend. Convey my pranams to Mama and Mami—next winter, you're definitely coming with us!",
      ],
      annotations: [
        {
          en: "Rich sensory imagery ('molten copper', 'wisps of fog', 'steaming bowls of thukpa') brings the travel letter alive.",
          bn: "জীবন্ত দৃশ্যকল্প ও আন্তরিক সুর চিঠিটিকে ভ্রমণকাহিনির মতো উপভোগ্য করেছে।",
        },
      ],
    },
  ],

  // =========================================================================
  // W07: PROFESSIONAL EMAILS (+4 Models → 6 Total)
  // =========================================================================
  "professional-emails": [
    {
      id: "email-leave-request",
      title: {
        en: "Model 3: Planned Leave Request Email (With Clear Handover Plan)",
        bn: "নমুনা ৩: কাজের বিকল্প ব্যবস্থাসহ ছুটির আবেদন ইমেইল",
      },
      level: "Workplace / B1–B2",
      prompt: {
        en: "Write a concise workplace email to your manager requesting 3 days of planned leave next week while confirming task coverage during your absence.",
        bn: "আগামী সপ্তাহে ৩ দিনের ছুটির আবেদন জানিয়ে এবং অনুপস্থিতিতে কাজের বিকল্প ব্যবস্থা স্পষ্ট করে ম্যানেজারকে ইমেইল লেখো।",
      },
      layout: "email",
      metaHeader: {
        to: "rahul.verma@ihsuktech.example",
        cc: "hr@ihsuktech.example",
        subject: "Leave Request: 24–26 December 2026 — Suman Sasmal",
        salutation: "Hi Rahul,",
        signOff: "Best regards,",
        signatureName: "Suman Sasmal",
        designation: "Full-Stack Developer & Team Lead",
      },
      bodyParagraphs: [
        "I am writing to request three days of planned leave from Thursday, 24 December, through Saturday, 26 December 2026, to attend a family function in my hometown. I will resume regular work on Monday, 28 December.",
        "To ensure zero disruption to our sprint deliverables, I have arranged the following handover:\n• Payment & Auth PR reviews: Ansha will oversee staging merges and daily check-ins.\n• Production monitoring: All automated ChangeStream alerts and fallback toggles are verified and documented in our Notion runbook.\n• Pending UI tickets: My assigned tasks for Sprint 14 will be completed and pushed by Wednesday evening.",
        "I will remain reachable by phone for any P0 emergencies. Please let me know if this schedule works for the team.",
      ],
      annotations: [
        {
          en: "Proactively addresses the manager's #1 question ('Who covers your work?') using crisp bullets.",
          bn: "ছুটির তারিখের পাশাপাশি কাজের বিকল্প ব্যবস্থা স্পষ্ট করে দেওয়ায় অনুমোদন পাওয়া সহজ হয়।",
        },
      ],
    },
    {
      id: "email-post-interview",
      title: {
        en: "Model 4: Post-Interview Thank-You & Value Reinforcement Email",
        bn: "নমুনা ৪: চাকরির ইন্টারভিউ পরবর্তী ধন্যবাদ ও ফলো-আপ ইমেইল",
      },
      level: "Career / C1",
      prompt: {
        en: "Write a sharp, memorable thank-you email within 24 hours of a technical/UI interview, referencing a specific topic discussed and reiterating enthusiasm.",
        bn: "একটি টেকনিক্যাল বা UI ইন্টারভিউয়ের ২৪ ঘণ্টার মধ্যে ধন্যবাদ জানিয়ে ও আলোচিত বিষয় উল্লেখ করে একটি পেশাদার ইমেইল লেখো।",
      },
      layout: "email",
      metaHeader: {
        to: "priya.nair@limish.example",
        subject: "Thank you — Web Designer & Frontend Interview (Suman Sasmal)",
        salutation: "Dear Priya,",
        signOff: "Warm regards,",
        signatureName: "Suman Sasmal",
        designation: "Web Designer & Full-Stack Developer · github.com/sumansasmal2003",
      },
      bodyParagraphs: [
        "Thank you for taking the time to speak with me this afternoon about the Remote Web Designer role at Limish. I genuinely enjoyed learning about your upcoming design-system refresh and your focus on accessible, distraction-free reading interfaces.",
        "Our conversation about maintaining WCAG contrast ratios across matte dark themes and replacing screenshot-based reports with crisp vector PDFs resonated strongly with my recent work. Following up on your question about component architecture, I have shared a live preview link to my interactive design playground below so you can inspect the mobile drawer and keyboard navigation firsthand.",
        "Please feel free to reach out if you need any additional portfolio samples or references. I look forward to hearing about the next steps in the process.",
      ],
      annotations: [
        {
          en: "Proves genuine attentiveness by referencing two exact topics from the interview instead of sending a generic template.",
          bn: "ইন্টারভিউয়ে আলোচিত নির্দিষ্ট বিষয়গুলো উল্লেখ করায় ইমেইলটি আন্তরিক ও স্মরণীয় হয়েছে।",
        },
      ],
    },
    {
      id: "email-client-apology",
      title: {
        en: "Model 5: Professional Apology & Incident Recovery Email to a Client",
        bn: "নমুনা ৫: সার্ভার ত্রুটির পর ক্লায়েন্টকে ক্ষমাপ্রার্থনা ও সমাধানের ইমেইল",
      },
      level: "Corporate / C1",
      prompt: {
        en: "Write a calm, transparent apology email to a client after a 35-minute OTP sign-in outage, explaining the fix and preventive safeguards.",
        bn: "৩৫ মিনিটের OTP লগইন বিভ্রাটের পর ক্লায়েন্টের কাছে স্বচ্ছ ক্ষমাপ্রার্থনা ও স্থায়ী সমাধানের নিশ্চয়তা জানিয়ে ইমেইল লেখো।",
      },
      layout: "email",
      metaHeader: {
        to: "operations@meridianpartners.example",
        cc: "support@fixspire.example",
        subject: "Resolved: Brief OTP Sign-In Disruption & Preventive Actions (19 Dec)",
        salutation: "Dear Meridian Team,",
        signOff: "Sincerely,",
        signatureName: "Engineering & Reliability Team",
        designation: "Fixspire Platform Operations",
      },
      bodyParagraphs: [
        "We sincerely apologize for the 35-minute disruption to OTP sign-in requests experienced today between 10:10 a.m. and 10:45 a.m. IST. Full service has been restored, and all user accounts and transaction records remain completely unaffected.",
        "What happened and how we fixed it:\n• Root Cause: A transient connection-pool exhaustion in our email relay caused POST /api/auth/request-otp to return HTTP 500 errors.\n• Immediate Fix: Traffic was switched to our secondary transactional mail provider at 10:42 a.m., restoring 100% login success.\n• Permanent Safeguard: Automated provider failover, rate-limited retries, and synthetic 60-second login checks are now live.",
        "We deeply value your trust and are happy to walk through our full post-incident summary on a brief call if helpful. Please reply directly if any team member still experiences sign-in issues.",
      ],
      annotations: [
        {
          en: "Follows gold-standard corporate crisis communication: Direct Apology + All-Clear Status → Transparent Root Cause/Fix/Prevention → Direct Support Offer.",
          bn: "সরাসরি ক্ষমাপ্রার্থনা, প্রকৃত কারণ ও ভবিষ্যৎ সুরক্ষার নিশ্চয়তা—কর্পোরেট যোগাযোগের আদর্শ মানদণ্ড।",
        },
      ],
    },
    {
      id: "email-meeting-agenda",
      title: {
        en: "Model 6: Crisp Team Meeting Invitation & Pre-Read Agenda Email",
        bn: "নমুনা ৬: টিম মিটিংয়ের আমন্ত্রণ ও স্পষ্ট এজেন্ডা ইমেইল",
      },
      level: "Workplace / B2",
      prompt: {
        en: "Send a brief, well-structured email inviting your cross-functional product team to a 30-minute Q1 roadmap review with a clear 3-item agenda.",
        bn: "৩০ মিনিটের প্রজেক্ট রোডম্যাপ মিটিংয়ের আমন্ত্রণ ও ৩ দফা এজেন্ডা জানিয়ে টিমকে একটি সংক্ষিপ্ত ইমেইল লেখো।",
      },
      layout: "email",
      metaHeader: {
        to: "product-team@lexicon.example",
        subject: "Invite: Q1 Platform Roadmap & QA Sync — Tuesday, 22 Dec (11:00 a.m. IST)",
        salutation: "Hi everyone,",
        signOff: "Best,",
        signatureName: "Ananya Roy",
        designation: "Product Coordinator",
      },
      bodyParagraphs: [
        "I am scheduling a focused 30-minute sync on Tuesday, 22 December, from 11:00 a.m. to 11:30 a.m. IST (Google Meet link attached in the calendar invite) to finalize our Q1 launch milestones.",
        "Agenda (30 minutes):\n• 11:00 – 11:10: Review Q4 release metrics and user feedback on the Writing Studio & Mock Test modules.\n• 11:10 – 11:20: Prioritize top three Q1 features (Offline PWA, Audio Pronunciation, and Placement Test).\n• 11:20 – 11:30: Assign repository owners and lock our staging freeze date.",
        "Pre-read: Please add any blockers to the shared sprint doc by 5:00 p.m. Monday so we can jump straight into decisions. Let me know if you need the slot shifted.",
      ],
      annotations: [
        {
          en: "Time-boxed agenda items and a clear pre-read ask ensure meetings start fast and end on time.",
          bn: "সময়-নির্ধারিত এজেন্ডা ও পূর্বপ্রস্তুতির নির্দেশ পেশাদার টিম পরিচালনার নিখুঁত দৃষ্টান্ত।",
        },
      ],
    },
  ],

  // =========================================================================
  // W08: APPLICATION WITH BIO-DATA / RESUME & COVER LETTER (+4 Models → 6 Total)
  // =========================================================================
  "resume-and-cover-letter": [
    {
      id: "resume-admin-exec",
      title: {
        en: "Model 3: Admin & Operations Executive — Cover Letter + Exam Bio-Data",
        bn: "নমুনা ৩: অ্যাডমিন ও অপারেশনস এক্সিকিউটিভ পদের কভার লেটার ও Bio-Data",
      },
      level: "Board / Fresher / B2",
      prompt: {
        en: "Write a formal job application with Bio-Data for the post of Admin Executive at an e-learning company in Kharagpur.",
        bn: "খড়গপুরের একটি ই-লার্নিং প্রতিষ্ঠানে Admin Executive পদের জন্য কভার লেটার ও সম্পূর্ণ Bio-Data লেখো।",
      },
      layout: "letter-formal",
      metaHeader: {
        senderAddress: ["Village & P.O. Sijgeria", "Debra, Paschim Medinipur — 721139"],
        date: "19 December 2026",
        receiverAddress: ["The HR Manager", "Tutee E-Learning Pvt. Ltd.", "Prembazar, Kharagpur — 721302"],
        subject: "Application for the post of Admin Executive",
        salutation: "Dear Sir/Madam,",
        signOff: "Yours faithfully,",
        signatureName: "Rohan Das",
        designation: "Encl.: Bio-Data & Copies of Academic Certificates",
      },
      bodyParagraphs: [
        "With reference to your vacancy announcement on your careers portal dated 12 December 2026, I wish to apply for the position of Admin Executive at Tutee E-Learning, Kharagpur.",
        "I am an organized, detail-oriented graduate proficient in office coordination, Google Workspace (Docs, Sheets, Calendar), student record management, and bilingual (English & Bengali) stakeholder communication. Having coordinated community events and member databases for local youth clubs, I thrive in fast-paced educational environments that require punctual reporting and courteous support.",
        "My Bio-Data is enclosed below for your kind consideration. I would welcome the opportunity to discuss my suitability at a personal interview.",
        "--- BIO-DATA ---\nName: Rohan Das  |  DOB: 12 August 2003  |  Gender: Male\nContact: +91-97XXX-XXXXX  |  Email: rohan.das.admin@example.com\nEducation:\n• B.A. (Honours) — Vidyasagar University, 2024 (74%)\n• Higher Secondary (WBCHSE) — Debra Vidyamandir, 2021 (84%)\n• Madhyamik (WBBSE) — 2019 (82%)\nCore Skills: MS Office & Google Sheets automation, email correspondence, scheduling, front-office operations\nLanguages: English, Bengali, Hindi\nDeclaration: I hereby declare that the particulars stated above are true and correct to the best of my knowledge.\nDate: 19 December 2026  |  Place: Debra  |  Signature: Rohan Das",
      ],
      annotations: [
        {
          en: "Translates non-corporate volunteer experience ('member databases & community events') credibly for fresher applications.",
          bn: "ফ্রেশার হিসেবে স্বেচ্ছাসেবী অভিজ্ঞতাকে পেশাদারভাবে উপস্থাপন করা হয়েছে।",
        },
      ],
    },
    {
      id: "resume-uiux-cover",
      title: {
        en: "Model 4: Remote UI/UX & Web Designer Cover Letter (Modern Tech Format)",
        bn: "নমুনা ৪: রিমোট UI/UX ও ওয়েব ডিজাইনারের আধুনিক কভার লেটার",
      },
      level: "Tech Career / C1",
      prompt: {
        en: "Write a modern, persuasive cover letter (180–210 words) for a Remote Web Designer & UI Engineer role highlighting responsive systems and real shipped products.",
        bn: "একটি Remote Web Designer পদের জন্য আধুনিক ও তথ্যনির্ভর কভার লেটার লেখো।",
      },
      layout: "letter-formal",
      metaHeader: {
        senderAddress: ["Paschim Medinipur, West Bengal", "suman.portfolio@example.com · github.com/sumansasmal2003"],
        date: "19 December 2026",
        receiverAddress: ["Hiring Manager — Design & Product", "Limish Digital Studio (Remote)"],
        subject: "Application: Remote Web Designer & Frontend UI Specialist",
        salutation: "Dear Hiring Team,",
        signOff: "Best regards,",
        signatureName: "Suman Sasmal",
        designation: "Encl.: ATS Resume (PDF) & Live Design Portfolio",
      },
      bodyParagraphs: [
        "Great web design disappears behind effortless clarity. When I saw Limish's opening for a Remote Web Designer, I was immediately drawn to your emphasis on clean typography, responsive layouts, and distraction-free digital products.",
        "Over the past two years, I have designed and shipped full-stack interfaces in Next.js, Tailwind CSS, and Framer Motion—balancing visual craft with production code reliability. Most recently, I architected an editorial bilingual learning platform featuring matte charcoal dark themes, collapsible accessibility sidebars, custom dropdowns, interactive labs, and print-ready vector PDF books. Beyond visual polish, I regularly audit Lighthouse accessibility, keyboard focus states, and mobile breakpoints down to 360px screens.",
        "Working across multi-repository developer teams has also taught me to communicate clearly through clean Figma handoffs, concise PR descriptions, and iterative feedback loops. I have enclosed my ATS resume and would be delighted to walk through two live case studies during an introductory conversation.",
      ],
      annotations: [
        {
          en: "Opens with a memorable design philosophy hook instead of clichés, then cites specific shipped artifacts and measurable accessibility practices.",
          bn: "গতানুগতিক সূচনার বদলে নিজস্ব কাজের বাস্তব দৃষ্টান্ত তুলে ধরা হয়েছে।",
        },
      ],
    },
    {
      id: "resume-cbse-pharmacist",
      title: {
        en: "Model 5: CBSE Class 12 Standard — Application for Marketing / Sales Executive + Bio-Data",
        bn: "নমুনা ৫: বোর্ড পরীক্ষার আদর্শ — মার্কেটিং এক্সিকিউটিভ আবেদন ও Bio-Data",
      },
      level: "CBSE / WBCHSE Class 12 / B2",
      prompt: {
        en: "You are Neha / Nikhil of 22 Lake Road, Kolkata. Apply for the post of Junior Marketing Executive advertised by Horizon Publications in The Times of India, attaching complete Bio-Data.",
        bn: "Horizon Publications-এ Junior Marketing Executive পদের জন্য সম্পূর্ণ Bio-Data-সহ একটি বোর্ড-মানের আবেদনপত্র লেখো।",
      },
      layout: "letter-formal",
      metaHeader: {
        senderAddress: ["22 Lake Road", "Kolkata — 700029"],
        date: "19 December 2026",
        receiverAddress: ["The Human Resources Manager", "Horizon Publications Pvt. Ltd.", "Park Street, Kolkata — 700016"],
        subject: "Application for the post of Junior Marketing Executive",
        salutation: "Sir/Madam,",
        signOff: "Yours faithfully,",
        signatureName: "Neha Gupta",
        designation: "Encl.: Bio-Data & Testimonials",
      },
      bodyParagraphs: [
        "In response to your advertisement in The Times of India dated 14 December 2026, I wish to submit my candidature for the post of Junior Marketing Executive in your esteemed publishing house.",
        "I am a Commerce graduate with a postgraduate diploma in Digital Marketing and one year of field experience promoting educational textbooks to schools and colleges across West Bengal. I possess strong communication skills, fluency in English, Bengali, and Hindi, and hands-on expertise in CRM tracking and regional sales presentations.",
        "Enclosed please find my Bio-Data for your kind perusal. I assure you of dedicated performance if given the opportunity to serve your organization.",
        "--- BIO-DATA ---\nName: Neha Gupta  |  Father's Name: Mr. R. K. Gupta  |  DOB: 10 March 2001\nAddress: 22 Lake Road, Kolkata — 700029  |  Phone: +91-98XXX-XXXXX\nQualifications:\n• PG Diploma in Digital Marketing — IISWBM, Kolkata (2025, 79%)\n• B.Com. (Hons.) — University of Calcutta (2023, 76%)\n• Class XII (CBSE) — South Point High School (2020, 91%)\nExperience: Sales Trainee, Eastern Book House, Kolkata (2025–2026)\nExpected Salary: As per company norms  |  References: Available on request\nDeclaration: I solemnly declare that the details above are true to the best of my belief.\nSignature: Neha Gupta",
      ],
      annotations: [
        {
          en: "Includes every CBSE Class 12 rubric checkpoint (reference to newspaper + date, tabular qualifications, expected salary, references, declaration).",
          bn: "বোর্ড পরীক্ষার নম্বর বণ্টনের প্রতিটি শর্ত নিখুঁতভাবে পূরণ করা হয়েছে।",
        },
      ],
    },
    {
      id: "resume-fresher-student",
      title: {
        en: "Model 6: Campus Placement One-Page ATS Resume (Final-Year Fresher)",
        bn: "নমুনা ৬: ক্যাম্পাস প্লেসমেন্ট এক-পাতার ATS Resume (ফ্রেশার)",
      },
      level: "Campus Placement / B2–C1",
      prompt: {
        en: "Create a crisp, one-page ATS resume for a final-year computer science student with no full-time corporate experience yet, emphasizing projects, internships, and coursework.",
        bn: "ফাইনাল ইয়ার শিক্ষার্থীর জন্য প্রজেক্ট, ইন্টার্নশিপ ও দক্ষতাভিত্তিক এক-পাতার ATS Resume তৈরি করো।",
      },
      layout: "resume",
      metaHeader: {
        headline: "ANANYA ROY — COMPUTER SCIENCE UNDERGRADUATE",
        byline: "Kharagpur, West Bengal · ananya.roy.cs@example.com · linkedin.com/in/ananyaroy · github.com/ananyaroy",
      },
      bodyParagraphs: [
        "OBJECTIVE\nFinal-year B.Sc. Computer Science student seeking a Frontend / Full-Stack Software Engineering internship or graduate role to build fast, accessible web products using React, TypeScript, and Node.js.",
        "EDUCATION\nB.Sc. (Hons.) in Computer Science — Midnapore College (Autonomous) · 2024–2027 (Expected) · CGPA: 9.1 / 10\nHigher Secondary (Science, WBCHSE) — 2024 · 92.4%",
        "TECHNICAL SKILLS\nLanguages: TypeScript, JavaScript (ES6+), Python, SQL, HTML5, CSS3\nFrameworks & Tools: React, Next.js, Tailwind CSS, Node.js, Express, MongoDB, Git & GitHub, Figma",
        "ACADEMIC & PERSONAL PROJECTS\n• Campus Notes Vault (Next.js, MongoDB, Cloudinary): Built a searchable PDF study-notes repository used by 350+ department peers with role-based upload moderation and dark-mode reading.\n• Smart Exam Timer & Analytics (React, TypeScript): Developed a CBT-style quiz simulator with negative-marking math, question status palettes, and local Mistake Notebook sync.",
        "ACHIEVEMENTS & EXTRACURRICULARS\n• First Prize, Inter-College Web Hackathon (2026) — designed an accessible rural bus-timetable finder in 24 hours.\n• Coordinator, College Coding & English Debating Society (2025–Present).",
      ],
      annotations: [
        {
          en: "Proves freshers don't need prior corporate jobs: puts Education & Real Shipped Projects right at the top with concrete user counts ('350+ peers').",
          bn: "পূর্ব অভিজ্ঞতা না থাকলেও শক্তিশালী প্রজেক্ট ও সাফল্যের পরিসংখ্যান দিয়ে Resume-টি আকর্ষণীয় করা হয়েছে।",
        },
      ],
    },
  ],
};
