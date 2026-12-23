import type { ModelWriting } from "./types";

export const EXTRA_MODELS_CAT_3: Record<string, ModelWriting[]> = {
  // =========================================================================
  // W09: NOTICE WRITING (+4 Models → 6 Total)
  // =========================================================================
  "notice-writing": [
    {
      id: "notice-lost-calculator",
      title: {
        en: "Model 3: Lost & Found School Notice — Missing Scientific Calculator",
        bn: "নমুনা ৩: হারানো ও প্রাপ্তি বিজ্ঞপ্তি — সায়েন্টিফিক ক্যালকুলেটর",
      },
      level: "Board / A2–B1",
      prompt: {
        en: "You lost your black Casio scientific calculator in the school physics laboratory during 5th period. Draft a 55-word Lost & Found Notice offering a small treat to the finder.",
        bn: "স্কুলের পদার্থবিদ্যা ল্যাবে হারিয়ে যাওয়া তোমার কালো Casio ক্যালকুলেটরটি ফিরে পাওয়ার জন্য ৫৫ শব্দের একটি Notice লেখো।",
      },
      layout: "notice",
      metaHeader: {
        orgName: "MIDNAPORE COLLEGIATE SCHOOL, PASCHIM MEDINIPUR",
        docBadge: "NOTICE",
        date: "19 December 2026",
        headline: "LOST! LOST! LOST!",
        signatureName: "Aarav Bose",
        designation: "Class XI (Science), Roll No. 14",
      },
      bodyParagraphs: [
        "All students and staff members are kindly informed that a black Casio fx-991CW scientific calculator in a dark grey slide case was accidentally left behind on Desk 4 of the Physics Laboratory during the 5th period on 18 December 2026. The initials 'A.B.' are written inside the cover.",
        "Whoever finds the calculator is earnestly requested to return it to the undersigned or deposit it at the School Office. A hearty canteen treat is promised to the honest finder!",
      ],
      annotations: [
        {
          en: "Classic eye-catching 'LOST! LOST! LOST!' heading + identifying mark ('initials A.B.') + exact location & time.",
          bn: "আকর্ষণীয় শিরোনাম, শনাক্তকরণ চিহ্ন ও সঠিক স্থান-সময় উল্লেখ করা হয়েছে।",
        },
      ],
    },
    {
      id: "notice-excursion-bishnupur",
      title: {
        en: "Model 4: Educational Excursion Notice — Heritage Tour to Bishnupur",
        bn: "নমুনা ৪: শিক্ষামূলক ভ্রমণের বিজ্ঞপ্তি — বিষ্ণুপুরের টেরাকোটা মন্দির দর্শন",
      },
      level: "CBSE / WBBSE / B1",
      prompt: {
        en: "As Tour Coordinator of your school, draft a Notice (~65 words) informing students of Classes IX–XII about a one-day educational heritage tour to Bishnupur, Bankura.",
        bn: "বিদ্যালয়ের ট্যুর কো-অর্ডিনেটর হিসেবে নবম–দ্বাদশ শ্রেণির শিক্ষার্থীদের বিষ্ণুপুর শিক্ষামূলক ভ্রমণের বিষয়ে একটি Notice লেখো।",
      },
      layout: "notice",
      metaHeader: {
        orgName: "KHARAGPUR CENTRAL HIGH SCHOOL, PASCHIM MEDINIPUR",
        docBadge: "NOTICE",
        date: "19 December 2026",
        headline: "One-Day Educational Heritage Tour to Bishnupur",
        signatureName: "Priya Mukherjee",
        designation: "Student Tour Coordinator (Countersigned by Headmaster)",
      },
      bodyParagraphs: [
        "Students of Classes IX to XII are hereby informed that the school is organizing a one-day Educational Heritage Excursion to the historic terracotta temples and museum of Bishnupur, Bankura, on Saturday, 9 January 2027. Buses will depart from the school gate sharply at 6:30 a.m. and return by 7:30 p.m.",
        "Interested students must submit a signed guardian consent slip along with the excursion fee of ₹650 (covering transport, breakfast, and lunch) to the undersigned by 2 January 2027.",
      ],
      annotations: [
        {
          en: "Includes departure/return times, exact fee breakdown, guardian consent requirement, and firm registration deadline.",
          bn: "যাত্রা ও ফেরার সময়, ফি-র বিবরণ, অভিভাবকের সম্মতিপত্র ও শেষ তারিখ—সব তথ্যই সুস্পষ্ট।",
        },
      ],
    },
    {
      id: "notice-health-eye-camp",
      title: {
        en: "Model 5: Community Notice — Free Eye Check-Up & Cataract Screening Camp",
        bn: "নমুনা ৫: সমাজসেবামূলক বিজ্ঞপ্তি — বিনামূল্যে চক্ষু পরীক্ষা শিবির",
      },
      level: "Civic / Club / B1",
      prompt: {
        en: "Write a Notice (~60 words) for a local community club announcing a Free Eye Check-Up & Spectacles Distribution Camp in association with District Hospital specialists.",
        bn: "জেলা হাসপাতালের বিশেষজ্ঞ চিকিৎসকদের সহায়তায় বিনামূল্যে চক্ষু পরীক্ষা ও চশমা বিতরণ শিবিরের জন্য ক্লাবের পক্ষ থেকে Notice লেখো।",
      },
      layout: "notice",
      metaHeader: {
        orgName: "BALICHAK JANAKALYAN SANGHA, PASCHIM MEDINIPUR",
        docBadge: "NOTICE",
        date: "19 December 2026",
        headline: "Free Eye Check-Up & Spectacles Distribution Camp",
        signatureName: "Subham Jana",
        designation: "General Secretary",
      },
      bodyParagraphs: [
        "All residents of Balichak and neighbouring villages are hereby informed that the Sangha, in collaboration with senior ophthalmologists from Midnapore Medical College, is organizing a Free Eye Check-Up and Cataract Screening Camp on Sunday, 3 January 2027, from 9:00 a.m. to 2:00 p.m. at the Sangha Community Hall.",
        "Free reading glasses and subsidized cataract surgery referrals will be provided to eligible senior citizens. Attendees are requested to carry their Aadhaar card and register at the desk from 8:30 a.m.",
      ],
      annotations: [
        {
          en: "Clear community service logistics: partner hospital, eligibility benefits, required ID, and early token-registration time.",
          bn: "সহযোগী হাসপাতাল, সুবিধাবলি, প্রয়োজনীয় নথি ও নাম লেখানোর সময় স্পষ্ট উল্লেখ রয়েছে।",
        },
      ],
    },
    {
      id: "notice-exam-reschedule",
      title: {
        en: "Model 6: College Official Notice — Rescheduling of Practical Examinations",
        bn: "নমুনা ৬: কলেজের প্রশাসনিক বিজ্ঞপ্তি — প্র্যাকটিক্যাল পরীক্ষার সময়সূচি পরিবর্তন",
      },
      level: "Official Admin / B1–B2",
      prompt: {
        en: "Draft an official academic Notice (~55 words) informing Semester V Computer Science students that their practical examination has been rescheduled due to a university convocation.",
        bn: "বিশ্ববিদ্যালয়ের সমাবর্তন অনুষ্ঠানের কারণে সেমিস্টার ৫-এর কম্পিউটার সায়েন্স প্র্যাকটিক্যাল পরীক্ষার তারিখ পরিবর্তনের বিষয়ে একটি Notice লেখো।",
      },
      layout: "notice",
      metaHeader: {
        orgName: "DEPARTMENT OF COMPUTER SCIENCE · VIDYASAGAR COLLEGE",
        docBadge: "NOTICE",
        date: "19 December 2026",
        headline: "Rescheduling of Semester V Practical Examination",
        signatureName: "Dr. S. Banerjee",
        designation: "Head of Department, Computer Science",
      },
      bodyParagraphs: [
        "All B.Sc. Semester V (Honours) students are hereby notified that the Database & Web Systems Practical Examination originally scheduled for Wednesday, 23 December 2026, has been rescheduled to Monday, 28 December 2026, at 10:30 a.m. in Lab 2 owing to the University Annual Convocation.",
        "Students must report 20 minutes prior with their signed laboratory notebooks and admit cards. For queries, contact the departmental office.",
      ],
      annotations: [
        {
          en: "Contrasts OLD date vs. NEW date unambiguously so zero students misread the timetable.",
          bn: "পূর্বনির্ধারিত ও পরিবর্তিত তারিখ পাশাপাশি স্পষ্টভাবে উল্লেখ করা হয়েছে।",
        },
      ],
    },
  ],

  // =========================================================================
  // W10: NEWSPAPER & EVENT REPORT WRITING (+4 Models → 6 Total)
  // =========================================================================
  "report-writing": [
    {
      id: "report-flash-flood",
      title: {
        en: "Model 3: Newspaper Report — Flash Floods Submerge Low-Lying Villages in Ghatal",
        bn: "নমুনা ৩: সংবাদপত্রের প্রতিবেদন — ভারী বর্ষণে ঘাটালের নিচু গ্রাম প্লাবিত",
      },
      level: "WBCS / Board / B2",
      prompt: {
        en: "Write a newspaper report (160–190 words) on monsoon flash floods submerging several low-lying villages, covering crop damage, evacuation, and relief camps.",
        bn: "ভারী বর্ষণে নিচু গ্রামগুলো প্লাবিত হওয়া, ফসলের ক্ষতি ও ত্রাণশিবির খোলার বিষয়ে ১৬০–১৯০ শব্দের একটি সংবাদ প্রতিবেদন লেখো।",
      },
      layout: "report",
      metaHeader: {
        headline: "Flash Floods Inundate 14 Ghatal Villages; Over 1,200 Evacuated",
        byline: "By a Staff Reporter",
        dateline: "Ghatal, 19 August:",
      },
      bodyParagraphs: [
        "Over 1,200 residents were shifted to elevated relief shelters on Wednesday after three days of incessant monsoon rainfall caused the Shilabati River to breach an earthen embankment, submerging fourteen low-lying villages across Ghatal subdivision.",
        "Floodwaters rose nearly four feet along rural link roads overnight, snapping local transport and submerging over 800 hectares of freshly transplanted aman paddy and vegetable fields. Civil Defence teams and NDRF rescue boats worked from dawn to evacuate elderly residents, children, and livestock from marooned hamlets.",
        "'All six government high schools on higher ground have been converted into round-the-clock relief camps stocked with dry rations, tarpaulins, drinking water pouches, and mobile medical teams,' confirmed the Sub-Divisional Officer after inspecting the flooded stretch.",
        "While rainfall eased slightly by late afternoon, irrigation engineers remain deployed with sandbags to reinforce vulnerable riverbanks. The district administration has launched a 24-hour flood helpline and initiated a preliminary crop-loss survey.",
      ],
      annotations: [
        {
          en: "Authentic regional calamity journalism with exact statistics (1,200 residents, 14 villages, 800 hectares), official quote, and ongoing relief status.",
          bn: "সঠিক পরিসংখ্যান, প্রশাসনিক উদ্ধৃতি ও ত্রাণকার্যের পূর্ণ বিবরণ প্রতিবেদনটিকে বাস্তবসম্মত করেছে।",
        },
      ],
    },
    {
      id: "report-warehouse-fire",
      title: {
        en: "Model 4: Newspaper Report — Midnight Fire Guts Paper Godown; Zero Casualties",
        bn: "নমুনা ৪: সংবাদপত্রের প্রতিবেদন — কাগজের গুদামে বিধ্বংসী অগ্নিকাণ্ড",
      },
      level: "Board / SSC / B2",
      prompt: {
        en: "Write a newspaper report (150–180 words) on a late-night fire caused by a suspected short circuit at a stationery warehouse, highlighting the fire brigade's rapid containment.",
        bn: "শর্ট সার্কিট থেকে একটি কাগজের গুদামে লাগা আগুন ও দমকল বাহিনীর তৎপরতা নিয়ে ১৫০–১৮০ শব্দের প্রতিবেদন লেখো।",
      },
      layout: "report",
      metaHeader: {
        headline: "Fire Guts Stationery Warehouse in Howrah; Six Tenders Control Blaze",
        byline: "By a Staff Reporter",
        dateline: "Howrah, 19 December:",
      },
      bodyParagraphs: [
        "Property and paper stock worth an estimated ₹40 lakh were destroyed when a fierce blaze broke out inside a wholesale stationery godown near Howrah Maidan around 11:45 p.m. on Friday. Prompt action by firefighters prevented the flames from spreading to adjacent residential apartments, and no casualties were reported.",
        "According to night watchmen, thick smoke first billowed from an old electrical junction box on the ground floor before igniting stacks of cardboard and exercise books. Six fire engines rushed to the narrow lane within fifteen minutes, battling intense heat and dense fumes for nearly three hours before declaring the fire fully contained at 2:40 a.m.",
        "'Because the lanes were congested, we laid relay hoses from the main road and evacuated twelve neighbouring families as a precaution,' stated Divisional Fire Officer R. Sen.",
        "Forensic inspectors and police visited the gutted premises on Saturday morning. Preliminary findings point to an electrical short circuit, and civic authorities have ordered a fire-safety audit of commercial storage units in the area.",
      ],
      annotations: [
        {
          en: "Balances dramatic clarity ('billowed', 'gutted premises') with strict factual objectivity and verified official attribution.",
          bn: "তথ্যনিষ্ঠ নিরপেক্ষতা ও দমকল কর্মকর্তার উদ্ধৃতিসহ আদর্শ সংবাদ প্রতিবেদন।",
        },
      ],
    },
    {
      id: "report-mother-language-day",
      title: {
        en: "Model 5: Cultural Event Report — International Mother Language Day Celebrated",
        bn: "নমুনা ৫: সাংস্কৃতিক প্রতিবেদন — আন্তর্জাতিক মাতৃভাষা দিবস উদ্‌যাপন",
      },
      level: "School / College Magazine / B1–B2",
      prompt: {
        en: "Write an event report (150–175 words) on how your college or local literary club celebrated International Mother Language Day (21 February).",
        bn: "তোমার কলেজ বা ক্লাবে আন্তর্জাতিক মাতৃভাষা দিবস (২১শে ফেব্রুয়ারি) উদ্‌যাপন নিয়ে ১৫০–১৭৫ শব্দের একটি প্রতিবেদন লেখো।",
      },
      layout: "report",
      metaHeader: {
        headline: "International Mother Language Day Celebrated With Poetry & Harmony",
        byline: "By Suman Sasmal, Cultural Desk",
        dateline: "Debra, 22 February:",
      },
      bodyParagraphs: [
        "International Mother Language Day was observed with deep solemnity and vibrant cultural pride at Umesh Chandra Smriti Sangha Auditorium on Saturday, 21 February, drawing over 350 students, poets, and local residents.",
        "The morning began at 8:00 a.m. with a barefoot 'Prabhat Pheri' (dawn procession) followed by floral tributes at the makeshift Shaheed Minar while the chorus sang 'Amar Bhaiyer Rokte Rangano Ekushey February'. Renowned Bengali literature professor Dr. M. Roy delivered the keynote address, emphasizing how preserving one's mother tongue enriches multilingual mastery rather than competing with English.",
        "'A student who thinks deeply in their native tongue writes with twice the clarity and originality in any global language,' Dr. Roy observed. The afternoon featured an inter-school bilingual poetry recitation, a hand-lettered Bengali calligraphy exhibit, and a lively quiz on Indian linguistic heritage.",
        "The celebration concluded with prize distribution to young reciters and a collective pledge to keep regional reading libraries thriving.",
      ],
      annotations: [
        {
          en: "Captures authentic cultural atmosphere cleanly in fluent English—an ideal magazine report model.",
          bn: "সাংস্কৃতিক আবহকে সুন্দর ও প্রাঞ্জল ইংরেজিতে ফুটিয়ে তোলা হয়েছে।",
        },
      ],
    },
    {
      id: "report-blood-donation",
      title: {
        en: "Model 6: Social Welfare Report — Voluntary Blood Donation Camp Collects 92 Units",
        bn: "নমুনা ৬: সমাজসেবা প্রতিবেদন — স্বেচ্ছায় রক্তদান শিবিরে ৯২ ইউনিট রক্ত সংগ্রহ",
      },
      level: "Board / PSC / B1–B2",
      prompt: {
        en: "Write a 150–175 word newspaper report on a Voluntary Blood Donation Camp organized by a local youth club in partnership with the District Blood Bank.",
        bn: "জেলা ব্লাড ব্যাংকের সহযোগিতায় স্থানীয় যুব ক্লাব আয়োজিত স্বেচ্ছায় রক্তদান শিবির নিয়ে ১৫০–১৭৫ শব্দের প্রতিবেদন লেখো।",
      },
      layout: "report",
      metaHeader: {
        headline: "92 Units Collected at Debra Youth Voluntary Blood Donation Camp",
        byline: "By a Staff Correspondent",
        dateline: "Debra, 19 December:",
      },
      bodyParagraphs: [
        "Ninety-two units of life-saving blood were collected on Sunday during an annual Voluntary Blood Donation Camp organized by Sijgeria Youth Forum in association with the Paschim Medinipur District Hospital Blood Bank.",
        "Inaugurated at 9:00 a.m. by Dr. P. Chatterjee, Medical Officer of the District Blood Bank, the camp witnessed enthusiastic participation from college students, teachers, and twenty-eight first-time women donors. Every volunteer underwent mandatory haemoglobin, blood-pressure, and weight screening before donating in hygienic, air-cooled bays managed by a six-member clinical team.",
        "'Winter camps like this replenish critical reserves for thalassemia patients and emergency trauma wards across the district,' Dr. Chatterjee noted, commending the organizers for maintaining strict safety protocols. Each donor received nutritious refreshments, a donor card, and a sapling as a token of appreciation.",
        "The camp concluded smoothly at 3:30 p.m., with club volunteers pledging to host a follow-up summer blood drive in May.",
      ],
      annotations: [
        {
          en: "Highlights exact clinical protocols, first-time donor count, and medical impact—turning a common exam topic into a standout report.",
          bn: "চিকিৎসকের উদ্ধৃতি, স্বাস্থ্যবিধি ও থ্যালাসেমিয়া রোগীদের উপকারের উল্লেখ প্রতিবেদনটিকে সমৃদ্ধ করেছে।",
        },
      ],
    },
  ],

  // =========================================================================
  // W11: BIOGRAPHY WRITING (+4 Models → 6 Total)
  // =========================================================================
  "biography-writing": [
    {
      id: "bio-tagore",
      title: {
        en: "Model 3: Rabindranath Tagore",
        bn: "নমুনা ৩: রবীন্দ্রনাথ ঠাকুর",
      },
      level: "Board / B1–B2",
      prompt: {
        en: "Write a biography (160–180 words) of Rabindranath Tagore based on standard biographical points.",
        bn: "প্রদত্ত তথ্য অবলম্বনে বিশ্বকবি রবীন্দ্রনাথ ঠাকুরের ১৬০–১৮০ শব্দের একটি জীবনী লেখো।",
      },
      sourceInput: {
        label: { en: "Input Points", bn: "প্রদত্ত তথ্যসূত্র" },
        content:
          "Born: 7 May 1861, Jorasanko, Kolkata — Parents: Maharshi Debendranath Tagore & Sarada Devi — Disliked rigid schooling; educated at home & briefly studied in England — Literary genius: Gitanjali, Gora, Kabuliwala, 2,000+ songs (Rabindra Sangeet) — Founded Visva-Bharati at Santiniketan (1921) — First Asian Nobel Laureate in Literature (1913) — Renounced British Knighthood after Jallianwala Bagh (1919) — Composed national anthems of India & Bangladesh — Died: 7 August 1941.",
      },
      layout: "prose",
      metaHeader: { headline: "Rabindranath Tagore" },
      bodyParagraphs: [
        "Gurudev Rabindranath Tagore, poet, novelist, composer, painter, and Asia's first Nobel Laureate, was born on 7 May 1861 into the illustrious Tagore family at Jorasanko in Kolkata to Maharshi Debendranath Tagore and Sarada Devi. Feeling stifled by rigid classroom walls, young Rabindranath received a rich, broad education at home before briefly visiting England to study law.",
        "Returning to Bengal, he reshaped modern Indian literature and music with astonishing versatility, authoring timeless masterpieces such as 'Gitanjali', 'Gora', and 'Kabuliwala', alongside over two thousand songs immortalized as Rabindra Sangeet. In 1913, the English translation of 'Gitanjali' won him the Nobel Prize in Literature. Deeply committed to harmonious education close to nature, he founded Santiniketan and later Visva-Bharati University in 1921. A fearless humanist, he renounced his British Knighthood in 1919 to protest the Jallianwala Bagh massacre, and uniquely authored the national anthems of both India and Bangladesh.",
        "Rabindranath Tagore breathed his last on 7 August 1941, yet his universal vision of freedom, beauty, and human unity remains immortal across the globe.",
      ],
      annotations: [
        {
          en: "Weaves 9 historical milestones seamlessly across 3 balanced paragraphs using varied participial openings ('Feeling stifled...', 'Returning to Bengal...', 'Deeply committed...').",
          bn: "বৈচিত্র্যময় বাক্যগঠনের মাধ্যমে রবীন্দ্রনাথের সমগ্র জীবনধারা ৩টি অনুচ্ছেদে সুন্দরভাবে ফুটে উঠেছে।",
        },
      ],
    },
    {
      id: "bio-netaji",
      title: {
        en: "Model 4: Netaji Subhas Chandra Bose",
        bn: "নমুনা ৪: নেতাজি সুভাষচন্দ্র বসু",
      },
      level: "Board / B1–B2",
      prompt: {
        en: "Write a 155–180 word biography of Netaji Subhas Chandra Bose from the given chronological milestones.",
        bn: "প্রদত্ত কালক্রম অবলম্বনে নেতাজি সুভাষচন্দ্র বসুর একটি জীবনী লেখো।",
      },
      sourceInput: {
        label: { en: "Input Points", bn: "প্রদত্ত তথ্যসূত্র" },
        content:
          "Born: 23 January 1897, Cuttack, Odisha — Parents: Janakinath Bose & Prabhavati Devi — Brilliant scholar: Scottish Church College, Kolkata; stood 4th in ICS exam (England, 1920) — Resigned ICS to join India's Freedom Struggle under Deshbandhu C. R. Das — Elected Congress President (1938 & 1939); founded Forward Bloc — Dramatic escape from house arrest (1941) — Led Azad Hind Fauj (INA) & Azad Hind Government (1943) — Famous call: 'Give me blood, and I shall give you freedom' — Reportedly died in plane crash (18 August 1945).",
      },
      layout: "prose",
      metaHeader: { headline: "Netaji Subhas Chandra Bose" },
      bodyParagraphs: [
        "Netaji Subhas Chandra Bose, one of the most fearless and charismatic leaders of India's freedom movement, was born on 23 January 1897 at Cuttack in Odisha to Janakinath Bose and Prabhavati Devi. A brilliant scholar from boyhood, he graduated with first-class honours from Scottish Church College in Kolkata and stunned British examiners by securing fourth place in the prestigious Indian Civil Service (ICS) examination in England in 1920.",
        "Choosing patriotism over colonial privilege, Subhas resigned from the ICS and plunged into the national liberation struggle under his mentor, Deshbandhu Chittaranjan Das. Twice elected President of the Indian National Congress in 1938 and 1939, he later established the Forward Bloc to unite progressive patriots. Following a daring escape from British house arrest in 1941, he reorganized the Indian National Army (Azad Hind Fauj) in Southeast Asia and proclaimed the Provisional Government of Azad Hind in 1943, inspiring millions with his electrifying call: 'Give me blood, and I shall give you freedom.'",
        "Though mystery still surrounds his reported air crash on 18 August 1945, Netaji's indomitable courage, secular unity, and selfless sacrifice continue to ignite patriotic pride in every Indian heart.",
      ],
      annotations: [
        {
          en: "Handles the historically sensitive 1945 date gracefully ('reported air crash') while capturing Netaji's scholarly and revolutionary stature.",
          bn: "ঐতিহাসিক তথ্যের প্রতি যথাযথ শ্রদ্ধা ও নির্ভুল কালক্রম বজায় রাখা হয়েছে।",
        },
      ],
    },
    {
      id: "bio-vivekananda",
      title: {
        en: "Model 5: Swami Vivekananda",
        bn: "নমুনা ৫: স্বামী বিবেকানন্দ",
      },
      level: "Board / B1–B2",
      prompt: {
        en: "Compose a biography (155–180 words) of Swami Vivekananda highlighting his childhood, Guru Sri Ramakrishna, 1893 Chicago address, and Ramakrishna Mission.",
        bn: "স্বামী বিবেকানন্দের শৈশব, শ্রীরামকৃষ্ণের সান্নিধ্য, ১৮৯৩-এর শিকাগো ভাষণ ও রামকৃষ্ণ মিশন প্রতিষ্ঠা নিয়ে একটি জীবনী লেখো।",
      },
      sourceInput: {
        label: { en: "Input Points", bn: "প্রদত্ত তথ্যসূত্র" },
        content:
          "Born: 12 January 1863, Shimla Pally, Kolkata (childhood name: Narendranath Datta) — Parents: Vishwanath Datta & Bhubaneswari Devi — Brilliant student with photographic memory; met Sri Ramakrishna Paramahamsa at Dakshineswar (1881) — Travelled across India on foot to understand poverty — Historic speech at World Parliament of Religions, Chicago (11 September 1893): 'Sisters and Brothers of America' — Founded Ramakrishna Mission (1897) & Belur Math — Call to youth: 'Arise, awake, and stop not till the goal is reached' — Mahasamadhi: 4 July 1902 (age 39).",
      },
      layout: "prose",
      metaHeader: { headline: "Swami Vivekananda" },
      bodyParagraphs: [
        "Swami Vivekananda, the dynamic philosopher-monk who introduced Indian Vedanta to the Western world, was born as Narendranath Datta on 12 January 1863 in Kolkata to Vishwanath Datta and Bhubaneswari Devi. Gifted with a photographic memory, athletic energy, and fearless questioning, he met his spiritual master, Sri Ramakrishna Paramahamsa, at Dakshineswar in 1881—an encounter that transformed the restless scholar into a tireless servant of humanity.",
        "After his master's passing, Vivekananda travelled across the length and breadth of India on foot, witnessing rural poverty firsthand and realizing that spiritual uplift must go hand in hand with education and bread. On 11 September 1893, he captivated the World Parliament of Religions in Chicago with his immortal opening words, 'Sisters and Brothers of America,' winning a standing ovation for India's message of universal tolerance. Returning home, he founded the Ramakrishna Mission in 1897 and established Belur Math to unite meditation with selfless social service.",
        "Swami Vivekananda attained mahasamadhi on 4 July 1902 at just thirty-nine, yet his clarion call—'Arise, awake, and stop not till the goal is reached'—still guides India's youth, celebrated every year on his birthday as National Youth Day.",
      ],
      annotations: [
        {
          en: "Connects his birth date (12 January) back to National Youth Day in the closing tribute for a cohesive circle.",
          bn: "শুরুর জন্মতারিখকে শেষে জাতীয় যুব দিবসের সাথে যুক্ত করে চমৎকার সমাপ্তি টানা হয়েছে।",
        },
      ],
    },
    {
      id: "bio-marie-curie",
      title: {
        en: "Model 6: Marie Curie",
        bn: "নমুনা ৬: মারি কুরি",
      },
      level: "International / B2",
      prompt: {
        en: "Write a 155–180 word biography of pioneering physicist and chemist Marie Curie from the given facts.",
        bn: "প্রখ্যাত পদার্থবিদ ও রসায়নবিদ মারি কুরির জীবন ও বৈজ্ঞানিক অবদান নিয়ে ১৫৫–১৮০ শব্দের একটি জীবনী লেখো।",
      },
      sourceInput: {
        label: { en: "Input Points", bn: "প্রদত্ত তথ্যসূত্র" },
        content:
          "Born: 7 November 1867, Warsaw, Poland (Maria Sklodowska) — Worked as governess to fund studies — Moved to Paris (1891), topped Physics & Math at the Sorbonne — Married Pierre Curie (1895) — Coined 'radioactivity'; discovered Polonium & Radium (1898) — First woman Nobel Laureate (Physics, 1903) & ONLY person to win Nobel Prizes in two different sciences (Chemistry, 1911) — Built mobile X-ray vans ('Little Curies') for wounded soldiers in WWI — Died: 4 July 1934 from radiation-induced anaemia.",
      },
      layout: "prose",
      metaHeader: { headline: "Marie Curie" },
      bodyParagraphs: [
        "Marie Curie, the trailblazing physicist and chemist who remains the only human being to win Nobel Prizes in two different scientific fields, was born Maria Sklodowska on 7 November 1867 in Warsaw, Poland. Barred from Polish universities because of her gender, she worked as a governess to save money before moving to Paris in 1891, where she endured freezing winters to graduate at the top of her class in physics and mathematics at the Sorbonne.",
        "Working alongside her husband and research partner, Pierre Curie, in a leaking wooden shed, Marie coined the term 'radioactivity' and painstakingly isolated two brand-new chemical elements—polonium and radium—in 1898. She became the first woman to win a Nobel Prize in 1903 (Physics) and received a historic second Nobel Prize in Chemistry in 1911. Choosing humanity over personal fortune, she refused to patent radium-extraction methods and personally drove mobile X-ray units—nicknamed 'Little Curies'—to front-line field hospitals during the First World War.",
        "Marie Curie passed away on 4 July 1934 from radiation-induced anaemia, leaving behind a radiant legacy of scientific courage and selflessness.",
      ],
      annotations: [
        {
          en: "Includes exact historical facts with vivid prose ('leaking wooden shed', 'refused to patent', 'radiant legacy').",
          bn: "ঐতিহাসিক তথ্যের পাশাপাশি চমৎকার শব্দচয়ন জীবনীটিকে উচ্চমানের করেছে।",
        },
      ],
    },
  ],

  // =========================================================================
  // W12: ARTICLE, SPEECH & DEBATE WRITING (+4 Models → 6 Total)
  // =========================================================================
  "article-and-speech-writing": [
    {
      id: "article-financial-literacy",
      title: {
        en: "Model 3: Magazine Article — Why Financial Literacy Must Be Taught in Schools",
        bn: "নমুনা ৩: ম্যাগাজিন নিবন্ধ — বিদ্যালয়ে আর্থিক সাক্ষরতা শিক্ষার প্রয়োজনীয়তা",
      },
      level: "CBSE / ISC / B2–C1",
      prompt: {
        en: "Write a magazine article (170–200 words) explaining why practical financial literacy—budgeting, compound interest, and digital fraud safety—belongs in high-school curricula.",
        bn: "বাজেট, চক্রবৃদ্ধি সুদ ও ডিজিটাল প্রতারণা থেকে সুরক্ষা—উচ্চবিদ্যালয়ে আর্থিক সাক্ষরতা শেখানো কেন জরুরি তা নিয়ে ১৭০–২০০ শব্দের নিবন্ধ লেখো।",
      },
      layout: "prose",
      metaHeader: {
        headline: "Beyond Algebra: Why Financial Literacy Belongs in Every School",
        byline: "By Meera Banerjee",
      },
      bodyParagraphs: [
        "Students graduate high school knowing how to factor quadratic equations and name medieval dynasties, yet many step into their first job unable to read a payslip, budget monthly expenses, or spot a predatory loan trap. In an era of one-tap UPI payments and instant buy-now-pay-later credit, financial literacy is no longer an optional adult luxury—it is an essential survival skill.",
        "Without early money education, young earners frequently fall prey to impulse online spending, high-interest credit card debt, and sophisticated phishing scams. Conversely, teaching teenagers simple concepts—such as the 50-30-20 budgeting rule, emergency funds, inflation, and the quiet magic of compounding—empowers them to build lifelong stability regardless of starting salary.",
        "Integrating practical money workshops into Grades IX through XII does not require replacing core academic subjects. Just one interactive period a week analyzing real bank statements, tax basics, and safe digital banking can transform anxious spenders into confident, scam-proof citizens.",
        "True education prepares learners not merely to earn a living, but to manage it wisely. Teaching financial literacy early is one of the smartest investments any nation can make in its youth.",
      ],
      annotations: [
        {
          en: "Engaging Magazine Article register with Title + Byline, crisp opening contrast ('quadratic equations vs. payslip'), and zero speech-style greetings.",
          bn: "আকর্ষণীয় শিরোনাম, Byline ও বাস্তব তুলনার মাধ্যমে নিবন্ধের আদর্শ মান বজায় রাখা হয়েছে।",
        },
      ],
    },
    {
      id: "speech-mental-health",
      title: {
        en: "Model 4: Morning Assembly Speech — Mental Health & Managing Exam Anxiety",
        bn: "নমুনা ৪: সকালের সমাবেশে ভাষণ — মানসিক স্বাস্থ্য ও পরীক্ষার উদ্বেগ জয়",
      },
      level: "Speech / B1–B2",
      prompt: {
        en: "Deliver a 170–200 word morning assembly speech encouraging fellow students to care for their mental well-being and handle exam stress calmly.",
        bn: "পরীক্ষার মানসিক চাপ শান্তভাবে মোকাবিলা ও মানসিক স্বাস্থ্যের যত্ন নেওয়ার আহ্বান জানিয়ে ১৭০–২০০ শব্দের একটি ভাষণ লেখো।",
      },
      layout: "prose",
      metaHeader: { headline: "Morning Assembly Speech: Your Mind Matters as Much as Your Marks" },
      bodyParagraphs: [
        "Respected Principal, beloved teachers, and my dear friends, a very good morning to one and all. As annual examinations draw closer, I wish to speak for two minutes on something we rarely write on our timetables—our mental health.",
        "Look around our corridors this week and you will notice tired eyes, skipped breakfasts, and quiet panic over every half-mark. We often treat our minds like machines that can run eighteen hours straight without rest. Yet would any athlete run a marathon on a sprained ankle? Of course not! Just like physical fitness, emotional balance needs daily care.",
        "Managing exam stress starts with three small, honest habits: first, compare yourself only with yesterday's version of you, never with someone else's scorecard; second, protect seven hours of sleep and twenty minutes of outdoor movement every day; and third, speak up to a parent, teacher, or trusted friend the moment anxiety feels heavy. Asking for help is never a sign of weakness—it is an act of wisdom.",
        "Remember, dear friends, exams test a syllabus, never your worth as a human being. Breathe deeply, prepare steadily, and look out for one another. Thank you!",
      ],
      annotations: [
        {
          en: "Authentic spoken cadence with direct audience address ('Look around our corridors'), rhetorical analogy ('sprained ankle'), Rule of Three, and crisp 'Thank you!'.",
          bn: "শ্রোতাদের সাথে সরাসরি সংযোগ, উপমা, ৩টি সহজ অভ্যাস এবং 'Thank you!'—আদর্শ ভাষণের সব গুণই বর্তমান।",
        },
      ],
    },
    {
      id: "debate-against-no-homework",
      title: {
        en: "Model 5: Formal Debate (Against the Motion) — Homework Should NOT Be Abolished",
        bn: "নমুনা ৫: বিতর্ক ভাষণ (বিপক্ষে) — হোমওয়ার্ক সম্পূর্ণ বন্ধ করা উচিত নয়",
      },
      level: "Debate Against / B2–C1",
      prompt: {
        en: "Write a formal debate speech (170–200 words) speaking AGAINST the motion: 'School Homework Should Be Abolished Completely.'",
        bn: "'বিদ্যালয়ের হোমওয়ার্ক সম্পূর্ণভাবে বন্ধ করা উচিত'—এই প্রস্তাবের বিপক্ষে ১৭০–২০০ শব্দের একটি বিতর্ক ভাষণ লেখো।",
      },
      layout: "prose",
      metaHeader: { headline: "Debate (Against the Motion): Why Purposeful Homework Matters" },
      bodyParagraphs: [
        "Honourable Chairperson, respected judges, teachers, and my worthy opponents, good morning! Today, I stand strongly AGAINST the motion that school homework should be abolished completely.",
        "Let us be honest: a forty-minute classroom period can introduce a new grammar structure or algebra theorem, but it cannot cement lifelong mastery on its own. Cognitive science proves that independent active recall—practicing five well-chosen problems on your own hours later—is what moves knowledge from short-term memory into permanent skill. Abolishing homework altogether would leave students passively listening in class without ever testing whether they can solve problems independently.",
        "My worthy opponents rightly condemn mindless, exhausting homework that steals children's playtime and sleep. Yet the cure for badly designed medicine is better medicine—not banning hospitals! Replacing repetitive copying with brief, 30-minute creative or diagnostic tasks builds time management, self-discipline, and genuine curiosity without causing burnout.",
        "Therefore, let us reform homework to make it smarter and lighter—never abolish the very habit that teaches young learners to think on their own. Thank you!",
      ],
      annotations: [
        {
          en: "Sharp debate strategy: concedes the opponent's strongest grievance ('mindless copying') using a punchy analogy ('better medicine, not banning hospitals') before winning the floor.",
          bn: "বিপক্ষের প্রধান যুক্তিকে চতুর উপমায় খণ্ডন করে নিজের অবস্থান জোরালোভাবে প্রতিষ্ঠা করা হয়েছে।",
        },
      ],
    },
    {
      id: "speech-farewell",
      title: {
        en: "Model 6: Graduation / Farewell Speech by a Senior Student",
        bn: "নমুনা ৬: বিদায়ী জ্যেষ্ঠ শিক্ষার্থীর আবেগঘন ভাষণ (Farewell Speech)",
      },
      level: "Occasion Speech / B2",
      prompt: {
        en: "As Head Student of Class XII, write a heartfelt farewell speech (170–200 words) thanking teachers, addressing juniors, and reflecting on school memories.",
        bn: "দ্বাদশ শ্রেণির বিদায়ী শিক্ষার্থী হিসেবে শিক্ষক ও জুনিয়রদের উদ্দেশে ১৭০–২০০ শব্দের একটি আন্তরিক বিদায় ভাষণ লেখো।",
      },
      layout: "prose",
      metaHeader: { headline: "Farewell Speech: Carrying These Corridors Into Tomorrow" },
      bodyParagraphs: [
        "Respected Principal, our dearest teachers, loving juniors, and my fellow graduating classmates, a warm good afternoon to everyone. Standing at this podium today feels surreal—it seems like only yesterday we walked through these gates with oversized schoolbags, nervously searching for our very first classrooms.",
        "Over these unforgettable years, these walls have given us far more than textbooks and certificates. To our teachers: thank you for your infinite patience—for staying back after the final bell to clear one last doubt, for correcting our mistakes with firmness and warmth, and for believing in our potential even on days when we doubted ourselves.",
        "To our wonderful juniors who organized this thoughtful farewell: treasure these hurried lunch breaks, noisy debates, and rainy sports afternoons—they pass faster than you imagine. Keep the spirit of kindness, curiosity, and pride in our school burning bright.",
        "As our batch steps into colleges and careers across the country, we may leave these classrooms behind, yet the friendships and values shaped here will travel with us for life. Thank you for everything, and goodbye!",
      ],
      annotations: [
        {
          en: "Addresses every group in the auditorium sequentially (Teachers → Juniors → Graduating Batch) with warmth and dignity.",
          bn: "শিক্ষক, জুনিয়র ও সহপাঠী—প্রতিটি শ্রেণিকে আলাদাভাবে আন্তরিক কৃতজ্ঞতা ও শুভেচ্ছা জানানো হয়েছে।",
        },
      ],
    },
  ],
};
