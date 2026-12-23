import type { ModelWriting } from "./types";

export const EXTRA_MODELS_CAT_1: Record<string, ModelWriting[]> = {
  // =========================================================================
  // W01: PARAGRAPH WRITING (+4 Models → 6 Total)
  // =========================================================================
  "paragraph-writing": [
    {
      id: "para-discipline",
      title: {
        en: "Model 3: The Value of Discipline in Student Life",
        bn: "নমুনা ৩: ছাত্রজীবনে শৃঙ্খলার গুরুত্ব",
      },
      level: "Expository / A2–B1",
      prompt: {
        en: "Write a paragraph (120–150 words) on 'The Value of Discipline in Student Life' covering daily routine, focus, character building, and future success.",
        bn: "'ছাত্রজীবনে শৃঙ্খলার গুরুত্ব' বিষয়ে ১২০–১৫০ শব্দের একটি অনুচ্ছেদ লেখো।",
      },
      layout: "prose",
      metaHeader: { headline: "The Value of Discipline in Student Life" },
      bodyParagraphs: [
        "Discipline is the quiet backbone of every successful student's life. Far from being a harsh set of restrictions, true discipline is the habit of managing one's time, attention, and conduct with steady purpose. For a student, following a balanced daily routine—setting fixed hours for study, physical exercise, rest, and revision—eliminates last-minute exam panic and deepens understanding. In the classroom, disciplined learners listen attentively, respect teachers and peers, and complete assignments honestly without needing constant supervision. Moreover, self-discipline strengthens willpower, helping young people resist endless digital distractions and stay committed to long-term goals even when motivation fades. History shows that talent alone rarely reaches its full height without consistent effort. In short, the discipline cultivated during student years shapes both academic excellence and lifelong character.",
      ],
      annotations: [
        {
          en: "Redefines 'discipline' positively in Sentence 2 ('Far from being a harsh set of restrictions...') to elevate tone beyond cliché.",
          bn: "শৃঙ্খলাকে কঠোর নিষেধাজ্ঞা নয় বরং সুশৃঙ্খল অভ্যাস হিসেবে সংজ্ঞায়িত করায় লেখাটি মানসম্মত হয়েছে।",
        },
        {
          en: "Maintains strict single-paragraph unity (~134 words) with clean transitions ('Moreover', 'In short').",
          bn: "একটি মাত্র অনুচ্ছেদে প্রায় ১৩৪ শব্দে সবকটি দিক সুন্দরভাবে সাজানো।",
        },
      ],
    },
    {
      id: "para-social-media",
      title: {
        en: "Model 4: Social Media — Connection or Distraction?",
        bn: "নমুনা ৪: সামাজিক মাধ্যম — সংযোগ না বিভ্রান্তি?",
      },
      level: "Argumentative / B2",
      prompt: {
        en: "Write a balanced paragraph (125–150 words) evaluating the double-edged impact of social media on modern youth.",
        bn: "আধুনিক তরুণ প্রজন্মের ওপর সামাজিক মাধ্যমের ইতিবাচক ও নেতিবাচক প্রভাব নিয়ে ১২৫–১৫০ শব্দের একটি অনুচ্ছেদ লেখো।",
      },
      layout: "prose",
      metaHeader: { headline: "Social Media: Connection or Distraction?" },
      bodyParagraphs: [
        "Social media has transformed how young people learn, communicate, and view the world, acting simultaneously as a powerful bridge and a subtle trap. On the positive side, digital platforms connect students across continents, giving them instant access to free educational tutorials, coding communities, career opportunities, and civic campaigns. Small creators and rural learners can now showcase talent globally without needing expensive intermediaries. However, unchecked scrolling carries undeniable costs: algorithm-driven feeds are designed to capture attention for hours, eroding deep study habits, disrupting sleep cycles, and fueling unhealthy social comparison. Furthermore, the rapid spread of unverified news often misleads impressionable users. Ultimately, social media is neither inherently harmful nor automatically beneficial; its impact depends entirely on mindful boundaries and purposeful use.",
      ],
      annotations: [
        {
          en: "Balances both sides seamlessly inside one paragraph using 'On the positive side' → 'However' → 'Furthermore' → 'Ultimately'.",
          bn: "উভয় দিককে ভারসাম্যপূর্ণ সংযোগকারী শব্দের মাধ্যমে একই অনুচ্ছেদে সুন্দরভাবে যুক্ত করা হয়েছে।",
        },
      ],
    },
    {
      id: "para-book-fair",
      title: {
        en: "Model 5: A Visit to the International Book Fair",
        bn: "নমুনা ৫: আন্তর্জাতিক বইমেলায় ভ্রমণ",
      },
      level: "Narrative / B1–B2",
      prompt: {
        en: "Write a narrative paragraph (125–150 words) describing an unforgettable afternoon spent at a book fair.",
        bn: "একটি বইমেলায় কাটানো স্মরণীয় বিকেলের অভিজ্ঞতা নিয়ে ১২৫–১৫০ শব্দের একটি অনুচ্ছেদ লেখো।",
      },
      layout: "prose",
      metaHeader: { headline: "An Afternoon at the Kolkata Book Fair" },
      bodyParagraphs: [
        "Walking through the bustling gates of the International Kolkata Book Fair last January felt like stepping into a vibrant festival of ideas. Hundreds of brightly lit pavilions stretched across the fairground, each filled with the crisp fragrance of freshly printed pages and the lively chatter of readers of every age. My friends and I spent hours browsing little-magazine stalls, admiring rare Bengali classics by Rabindranath Tagore and Bibhutibhushan Bandyopadhyay, and flipping through modern science and grammar compendiums. Near the central stage, an open-air poetry recitation drew an attentive crowd, while young illustrators sketched portraits along the shaded pathways. By dusk, our cloth bags hung heavy with carefully chosen books and our feet ached from walking, yet our spirits felt completely refreshed. That joyful afternoon reaffirmed that even in a digital age, the magic of holding a real book remains unmatched.",
      ],
      annotations: [
        {
          en: "Consistent Past Simple narrative tense ('felt', 'stretched', 'spent', 'drew', 'reaffirmed') with rich sensory imagery.",
          bn: "ধারাবাহিক Past Simple Tense এবং দৃশ্য-গন্ধ-শব্দের বর্ণনা লেখাটিকে জীবন্ত করেছে।",
        },
      ],
    },
    {
      id: "para-water-conservation",
      title: {
        en: "Model 6: Water Conservation — Every Drop Counts",
        bn: "নমুনা ৬: জল সংরক্ষণ — প্রতিটি ফোঁটাই অমূল্য",
      },
      level: "Problem–Solution / B1–B2",
      prompt: {
        en: "Write a paragraph (120–150 words) explaining why freshwater conservation is urgent and how citizens can save water daily.",
        bn: "মিষ্টি জলের সংরক্ষণ কেন জরুরি এবং নাগরিক হিসেবে আমাদের করণীয় কী—১২০–১৫০ শব্দে অনুচ্ছেদ লেখো।",
      },
      layout: "prose",
      metaHeader: { headline: "Water Conservation: Every Drop Counts" },
      bodyParagraphs: [
        "Freshwater is the lifeblood of agriculture, industry, and human survival, yet rapid groundwater depletion has turned water conservation into an urgent global priority. Although oceans cover most of our planet, less than one percent of Earth's water is readily usable freshwater, and shrinking ponds, erratic monsoons, and careless urban wastage are straining this finite reserve every summer. Fortunately, meaningful conservation begins with simple everyday habits: repairing leaking taps promptly, turning off running faucets while brushing, reusing kitchen rinse water for garden plants, and adopting drip irrigation on farms. At the community level, installing rooftop rainwater-harvesting tanks and reviving local village ponds can recharge groundwater naturally during the monsoon. In essence, conserving every drop today is not merely an environmental slogan—it is a vital duty to protect life for future generations.",
      ],
      annotations: [
        {
          en: "Follows a crisp Problem → Practical Personal Habits → Community Solutions → Clincher sequence.",
          bn: "সমস্যা → ব্যক্তিগত অভ্যাস → সামাজিক সমাধান → উপসংহার—এই যুক্তিগত ক্রমে রচিত।",
        },
      ],
    },
  ],

  // =========================================================================
  // W02: ESSAY WRITING (+4 Models → 6 Total)
  // =========================================================================
  "essay-writing": [
    {
      id: "essay-online-vs-classroom",
      title: {
        en: "Model 3: Online Learning vs. Traditional Classroom Education",
        bn: "নমুনা ৩: অনলাইন শিক্ষা বনাম প্রথাগত শ্রেণিকক্ষ",
      },
      level: "IELTS Discussion / B2–C1",
      prompt: {
        en: "Some people believe online learning will replace traditional classrooms, while others argue face-to-face schools remain essential. Discuss both views and give your opinion (300–350 words).",
        bn: "কেউ মনে করেন অনলাইন শিক্ষা শ্রেণিকক্ষের বিকল্প হবে, আবার কারও মতে সরাসরি বিদ্যালয় অপরিহার্য। উভয় মত আলোচনা করে নিজের মতামত দাও।",
      },
      layout: "prose",
      metaHeader: {
        headline: "Online Learning vs. Traditional Classrooms: The Case for a Blended Future",
      },
      bodyParagraphs: [
        "The rapid growth of high-speed internet and interactive learning platforms has ignited an intense debate over the future of schooling. While proponents of e-learning celebrate its flexibility and reach, defenders of brick-and-mortar classrooms emphasize irreplaceable human mentorship. Examining both viewpoints suggests that a thoughtful blended model outperforms either extreme alone.",
        "Supporters of online education rightly point to its unmatched accessibility and self-paced efficiency. A student in a remote town can now attend lectures by top educators, replay complex grammar or mathematics explanations as many times as needed, and take instant diagnostic mock tests without spending hours commuting. For working professionals and competitive-exam aspirants, digital platforms dramatically lower financial barriers while fitting around tight schedules.",
        "Conversely, advocates of traditional classrooms highlight crucial developmental dimensions that screens struggle to replicate. Physical schools nurture face-to-face communication, teamwork, emotional resilience, and spontaneous classroom debates where teachers read subtle facial cues of confusion and adjust instruction immediately. Moreover, fixed school routines cultivate social discipline and provide equal access to science laboratories, sports grounds, and peer friendships—especially for children who lack quiet study rooms or reliable internet at home.",
        "Weighing both perspectives, replacing physical schools entirely with virtual portals would impoverish holistic human growth, yet ignoring digital tools would waste unprecedented educational leverage. The smartest path forward integrates classroom mentorship with digital practice labs, recorded revision guides, and adaptive assessments.",
        "In conclusion, online learning and traditional classrooms are not rivals fighting for survival, but complementary partners. Combining human warmth in the classroom with digital precision at home offers learners the strongest foundation for the twenty-first century.",
      ],
      annotations: [
        {
          en: "Textbook IELTS Discussion Essay: Paraphrases both sides in Intro → View A (Para 2) → View B (Para 3) → Clear Opinion Synthesis (Para 4) → Strong Conclusion.",
          bn: "উভয় মতকে সমান গুরুত্ব দিয়ে ৪র্থ অনুচ্ছেদে নিজের ভারসাম্যপূর্ণ সিদ্ধান্ত স্পষ্ট করা হয়েছে।",
        },
      ],
    },
    {
      id: "essay-women-empowerment",
      title: {
        en: "Model 4: Women Empowerment — Key to Inclusive National Progress",
        bn: "নমুনা ৪: নারীর ক্ষমতায়ন — সামগ্রিক জাতীয় অগ্রগতির চাবিকাঠি",
      },
      level: "WBCS / UPSC Mains / C1",
      prompt: {
        en: "Write an analytical essay (300–350 words) on why women's education and economic empowerment are foundational to national development.",
        bn: "জাতীয় উন্নয়নে নারীশিক্ষা ও অর্থনৈতিক ক্ষমতায়নের ভূমিকা নিয়ে ৩০০–৩৫০ শব্দের একটি প্রবন্ধ লেখো।",
      },
      layout: "prose",
      metaHeader: {
        headline: "Women Empowerment: The Cornerstone of Inclusive National Progress",
      },
      bodyParagraphs: [
        "No nation can realize its full human or economic potential while half of its population remains underrepresented in classrooms, boardrooms, and civic leadership. Women empowerment—defined not as charity but as equal access to education, healthcare, safety, financial independence, and decision-making—is both a moral imperative and the single highest-return driver of national progress.",
        "Education stands as the primary catalyst of this transformation. Empirical studies across developing economies consistently demonstrate that educated women marry later, ensure superior nutrition and schooling for their children, and lift entire families out of generational poverty. From pioneering social reformers like Ishwar Chandra Vidyasagar and Begum Rokeya to modern scholarship initiatives, expanding girls' secondary and higher education has repeatedly reshaped social indicators within a single generation.",
        "Equally decisive is women's participation in the formal workforce and entrepreneurship. When women gain access to digital skills, institutional credit, and safe transport, household incomes diversify and national GDP grows substantially. Today, Indian women lead space missions, software engineering teams, village panchayats, and healthcare systems—proving that capability has never been constrained by gender, only by unequal opportunity.",
        "Admittedly, stubborn barriers still persist, including unequal domestic caregiving burdens, wage gaps, and safety concerns in public spaces. Overcoming these structural obstacles requires more than legislation alone: it demands affordable childcare, strict workplace equality enforcement, and a cultural shift that encourages men and women alike to share household responsibilities.",
        "Ultimately, empowering women uplifts every sphere of society—economic, ethical, and intellectual. When every girl can learn freely, work safely, and lead confidently, the entire nation moves forward on both wings.",
      ],
      annotations: [
        {
          en: "Cites grounded socio-historical context (Vidyasagar, Begum Rokeya, space missions, panchayats) ideal for WBCS/UPSC Mains.",
          bn: "বাস্তব ও ঐতিহাসিক প্রেক্ষাপট উল্লেখ করায় প্রবন্ধটি প্রতিযোগিতামূলক পরীক্ষার জন্য অত্যন্ত উপযোগী।",
        },
      ],
    },
    {
      id: "essay-urban-traffic",
      title: {
        en: "Model 5: Urban Traffic Congestion — Root Causes and Practical Solutions",
        bn: "নমুনা ৫: শহরের যানজট — মূল কারণ ও বাস্তবসম্মত সমাধান",
      },
      level: "Problem–Solution / B2–C1",
      prompt: {
        en: "Traffic congestion in growing cities wastes millions of hours and worsens air pollution. Analyze its main causes and propose practical solutions (290–340 words).",
        bn: "শহরে ক্রমবর্ধমান যানজটের প্রধান কারণগুলো বিশ্লেষণ করো এবং বাস্তবসম্মত সমাধান প্রস্তাব করো।",
      },
      layout: "prose",
      metaHeader: {
        headline: "Untangling Urban Gridlock: Causes and Sustainable Remedies",
      },
      bodyParagraphs: [
        "Across rapidly expanding cities, daily commuters spend hours trapped in bumper-to-bumper traffic, losing productive time while inhaling hazardous exhaust fumes. Rather than an unavoidable by-product of urban growth, chronic gridlock stems from solvable structural imbalances that require coordinated planning rather than merely building wider roads.",
        "Two root factors drive modern urban congestion. First, private car and two-wheeler ownership has surged far faster than road capacity, largely because existing buses and suburban trains are often overcrowded, irregular, or poorly connected to residential neighborhoods. Second, encroachments along footpaths, unplanned roadside parking, and uncoordinated traffic signals routinely shrink four-lane avenues into narrow bottlenecks.",
        "Addressing this crisis requires prioritizing the movement of people rather than private vehicles. Expanding punctual metro rail networks, introducing clean electric feeder buses for last-mile connectivity, and creating dedicated cycling and pedestrian corridors immediately encourage commuters to leave personal cars at home. Simultaneously, smart AI-synchronized traffic signals, strict digital fines for illegal parking, and staggered office timings or hybrid work policies can flatten peak-hour rushes without massive land acquisition.",
        "Of course, public transit reforms require sustained municipal funding and firm political will. Yet cities worldwide—from Singapore to parts of Delhi and Kolkata's expanding metro corridors—have demonstrated that when public transport becomes fast, safe, and predictable, citizens adopt it willingly.",
        "In conclusion, widening highways alone merely invites more cars onto the asphalt. By investing in reliable mass transit, smart traffic management, and pedestrian-friendly streets, cities can reclaim cleaner air, safer roads, and millions of wasted hours.",
      ],
      annotations: [
        {
          en: "Crisp Problem–Solution essay structure: Intro → 2 Root Causes (Para 2) → Multi-Tier Solutions (Para 3) → Realistic Feasibility Check (Para 4) → Decisive Conclusion.",
          bn: "সমস্যা-সমাধান প্রবন্ধের আদর্শ কাঠামো মেনে কারণ, সমাধান ও বাস্তব দৃষ্টান্ত সাজানো হয়েছে।",
        },
      ],
    },
    {
      id: "essay-public-libraries",
      title: {
        en: "Model 6: Why Free Public Libraries Remain Vital in the Digital Age",
        bn: "নমুনা ৬: ডিজিটাল যুগেও বিনামূল্যে গণগ্রন্থাগার কেন অপরিহার্য",
      },
      level: "Opinion / C1–C2",
      prompt: {
        en: "Some argue that public funds should no longer support physical public libraries since information is freely available online. To what extent do you agree or disagree? (300–350 words)",
        bn: "অনেকের মতে ইন্টারনেটে সব তথ্য সহজলভ্য হওয়ায় গণগ্রন্থাগারে সরকারি ব্যয় অপ্রয়োজনীয়। তুমি এই মতের সাথে কতটা একমত বা দ্বিমত? প্রবন্ধ লেখো।",
      },
      layout: "prose",
      metaHeader: {
        headline: "More Than Bookshelves: Why Public Libraries Remain Indispensable",
      },
      bodyParagraphs: [
        "With billions of web pages accessible from a pocket smartphone, some fiscal commentators contend that funding physical public libraries is an outdated expense. I strongly disagree with this view: far from becoming obsolete, public libraries remain vital democratic sanctuaries that bridge economic inequality and foster deep intellectual culture.",
        "Firstly, the assumption that every citizen enjoys equal digital access ignores harsh economic realities. Millions of low-income students, rural exam aspirants, and senior citizens lack quiet study spaces, high-speed broadband, or paid subscriptions to academic journals and reference textbooks. A neighborhood library levels this playing field by offering free curated books, computers, and distraction-free reading halls to everyone regardless of income.",
        "Secondly, unlike commercial search engines and social feeds saturated with misinformation and paywalls, libraries provide verified knowledge guided by trained librarians. Modern public libraries have also evolved far beyond silent book warehouses: they host digital-literacy workshops, children's storytelling hours, local heritage archives, and community literary clubs that combat urban isolation.",
        "Admittedly, municipalities must modernize library budgets rather than maintaining dusty, underutilized buildings. Investing modestly in digitized catalogues, e-book lending terminals, and extended evening hours ensures that every rupee of public funding delivers maximum community value.",
        "In conclusion, closing public libraries to save money would be profoundly short-sighted. In an era of commercialized screens and rising inequality, free public libraries remain one of the last truly open spaces where every citizen is welcomed purely to learn, think, and grow.",
      ],
      annotations: [
        {
          en: "Unmistakable Opinion stance ('I strongly disagree with this view') backed by equity, curation, and civic-space arguments.",
          bn: "মতামতমূলক প্রবন্ধে স্পষ্ট অবস্থান নিয়ে যুক্তিপূর্ণ ও উচ্চমানের C1–C2 বিশ্লেষণ দেওয়া হয়েছে।",
        },
      ],
    },
  ],

  // =========================================================================
  // W03: PRÉCIS & SUMMARY WRITING (+4 Models → 6 Total)
  // =========================================================================
  "precis-and-summary-writing": [
    {
      id: "precis-listening",
      title: {
        en: "Model 3: The Art of Attentive Listening (150 → 50 Words)",
        bn: "নমুনা ৩: মনোযোগী শ্রবণের শিল্প (১৫০ → ৫০ শব্দ)",
      },
      level: "WBCS / SSC / B2",
      prompt: {
        en: "Write a précis of the following 150-word passage in about one-third of its length and add a suitable title.",
        bn: "নিচের ১৫০ শব্দের অনুচ্ছেদটির এক-তৃতীয়াংশে একটি Précis লেখো ও শিরোনাম দাও।",
      },
      sourceInput: {
        label: { en: "Original Passage (150 Words)", bn: "মূল অনুচ্ছেদ (১৫০ শব্দ)" },
        content:
          "Many people equate effective communication solely with eloquent speaking, forgetting that attentive listening is half of every meaningful conversation. When we listen merely to prepare our next reply, we miss unspoken concerns, subtle objections, and valuable ideas. In classrooms, workplaces, and families alike, people feel genuinely respected when someone listens without interrupting or glancing at a phone. Good listeners maintain calm eye contact, ask clarifying questions, reflect key points accurately, and pause before judging. Far from being a passive habit, disciplined listening prevents costly misunderstandings, builds deep mutual trust, and frequently resolves conflicts before they escalate into bitterness. Great leaders across history have rarely been the loudest voices in the room; instead, they absorbed diverse viewpoints before making sound decisions. Consequently, anyone aspiring to collaborate or lead well must cultivate the quiet discipline of listening first and speaking second.",
      },
      layout: "precis",
      metaHeader: { headline: "The Power of Attentive Listening" },
      bodyParagraphs: [
        "Effective communication depends as much on attentive listening as on fluent speaking. Rather than planning replies or interrupting, good listeners give undivided attention, clarify ideas, and withhold hasty judgment. This active discipline fosters respect, builds trust, prevents misunderstandings, resolves conflicts early, and enables wise leadership through informed decision-making.",
      ],
      annotations: [
        {
          en: "Exact 1/3rd compression: 150 words → 47 words (31.3%) with zero copied sentences.",
          bn: "১৫০ শব্দ থেকে ৪৭ শব্দে (প্রায় এক-তৃতীয়াংশ) নিখুঁত সংক্ষেপণ।",
        },
        {
          en: "Stripped the 'classrooms, workplaces, families, phone' list and converted First Person ('we') cleanly into Third Person.",
          bn: "তালিকা বাদ দিয়ে এবং 'we'-কে Third Person-এ রূপান্তর করে লেখা হয়েছে।",
        },
      ],
    },
    {
      id: "precis-dignity-labour",
      title: {
        en: "Model 4: The Dignity of Honest Labour (159 → 52 Words)",
        bn: "নমুনা ৪: সৎ শ্রমের মর্যাদা (১৫৯ → ৫২ শব্দ)",
      },
      level: "Board / PSC / B1–B2",
      prompt: {
        en: "Condense the 159-word passage below into a one-third précis with an appropriate title.",
        bn: "নিচের ১৫৯ শব্দের অনুচ্ছেদটি এক-তৃতীয়াংশে সংক্ষিপ্ত করে শিরোনাম দাও।",
      },
      sourceInput: {
        label: { en: "Original Passage (159 Words)", bn: "মূল অনুচ্ছেদ (১৫৯ শব্দ)" },
        content:
          "A lingering prejudice in many societies wrongly divides work into 'respectable' desk jobs and 'inferior' manual labour. Because of this outdated mindset, many educated youths prefer remaining unemployed while waiting for clerical posts rather than learning carpentry, organic farming, electrical engineering, or culinary crafts. Yet a moment's reflection shows that no civilized community could function for even a single day without farmers growing grain, technicians repairing power lines, sanitation workers keeping streets healthy, and artisans crafting everyday essentials. Every honest occupation that serves human needs deserves equal dignity. In fact, nations that honour skilled trades alongside academic degrees enjoy lower unemployment, stronger manufacturing, and far greater self-reliance. True disgrace lies not in working with one's hands, but in idleness, dishonesty, and living off others' efforts. Respecting every form of honest labour is therefore essential for both personal self-respect and a prosperous society.",
      },
      layout: "precis",
      metaHeader: { headline: "The Dignity of Honest Labour" },
      bodyParagraphs: [
        "Treating manual trades as inferior to desk jobs is a harmful social prejudice that fuels unemployment. Because society relies equally on farmers, technicians, artisans, and scholars, every honest occupation serving human needs deserves equal respect. Honouring skilled labour builds self-reliance and prosperity, whereas true disgrace lies solely in idleness and dishonesty.",
      ],
      annotations: [
        {
          en: "Compresses 159 words → 50 words (31.4%) while preserving both the economic argument and the closing moral contrast.",
          bn: "১৫৯ শব্দ থেকে ৫০ শব্দে মূল যুক্তি ও নৈতিক বার্তা সম্পূর্ণ অক্ষুণ্ণ রাখা হয়েছে।",
        },
      ],
    },
    {
      id: "precis-cybersecurity",
      title: {
        en: "Model 5: Everyday Digital Hygiene & Cyber Safety (162 → 53 Words)",
        bn: "নমুনা ৫: দৈনন্দিন সাইবার নিরাপত্তা ও ডিজিটাল সতর্কতা (১৬২ → ৫৩ শব্দ)",
      },
      level: "SSC / Banking Mains / B2–C1",
      prompt: {
        en: "Write a crisp précis (about 54 words) of the following 162-word passage with an apt title.",
        bn: "নিচের ১৬২ শব্দের অনুচ্ছেদটির প্রায় ৫৪ শব্দে একটি Précis ও শিরোনাম লেখো।",
      },
      sourceInput: {
        label: { en: "Original Passage (162 Words)", bn: "মূল অনুচ্ছেদ (১৬২ শব্দ)" },
        content:
          "As banking, shopping, healthcare records, and government services move rapidly onto smartphones, digital convenience has been matched by a surge in online fraud. Cybercriminals rarely break into encrypted bank servers directly; instead, they exploit human haste and trust through fake KYC messages, urgent lottery links, spoofed customer-care numbers, and reused weak passwords. Fortunately, protecting oneself online does not require advanced coding skills. Just as citizens routinely lock their front doors before leaving home, basic 'digital hygiene' prevents the vast majority of cyber thefts. Using unique strong passwords, enabling two-factor authentication, verifying sender URLs before clicking, keeping device software updated, and never sharing one-time passwords (OTPs) with anyone—even callers claiming to be bank officers—form an effective shield. In an interconnected digital economy, cyber awareness is no longer optional for technical specialists alone; it has become an essential life skill for every responsible citizen.",
      },
      layout: "precis",
      metaHeader: { headline: "Digital Hygiene: Essential Cyber Safety" },
      bodyParagraphs: [
        "Growing digital services have triggered rising online fraud, which mainly exploits human haste rather than technical flaws. Citizens can prevent most cyber thefts through simple digital hygiene: using strong unique passwords, enabling two-factor authentication, updating software, verifying links, and never sharing OTPs. Today, basic cyber awareness is indispensable for everyone.",
      ],
      annotations: [
        {
          en: "Exact 1/3rd length: 162 words → 50 words (30.9%). Cuts the 'front door' analogy and caller examples cleanly.",
          bn: "১৬২ শব্দ থেকে ৫০ শব্দে নিখুঁত সংক্ষেপণ; উপমা ও উদাহরণ ছেঁটে ফেলা হয়েছে।",
        },
      ],
    },
    {
      id: "precis-curiosity-science",
      title: {
        en: "Model 6: Curiosity as the Engine of Scientific Discovery (153 → 51 Words)",
        bn: "নমুনা ৬: বৈজ্ঞানিক আবিষ্কারের চালিকাশক্তি কৌতূহল (১৫৩ → ৫১ শব্দ)",
      },
      level: "UPSC / Academic / C1",
      prompt: {
        en: "Summarize the 153-word passage below in roughly 51 words with a fitting title.",
        bn: "নিচের ১৫৩ শব্দের অনুচ্ছেদটি প্রায় ৫১ শব্দে সংক্ষিপ্ত করে উপযুক্ত শিরোনাম দাও।",
      },
      sourceInput: {
        label: { en: "Original Passage (153 Words)", bn: "মূল অনুচ্ছেদ (১৫৩ শব্দ)" },
        content:
          "Textbooks often portray scientific progress as a neat, predictable march from clever hypotheses to triumphant breakthroughs. In reality, science advances chiefly through relentless curiosity and the courage to question what everyone else takes for granted. When Newton watched an apple fall or Fleming noticed mould halting bacteria in a forgotten petri dish, countless others had seen similar sights without pausing to ask 'why?'. Equally vital is a willingness to welcome failed experiments. Every disproved theory narrows the search space, revealing hidden assumptions and guiding researchers closer to truth. Schools that punish honest mistakes and reward only flawless memorization inadvertently extinguish this inquiring spirit. If societies wish to nurture genuine innovators rather than passive test-takers, classrooms must encourage bold questions, hands-on experimentation, and patient resilience in the face of uncertainty. Curiosity, paired with disciplined observation, remains humanity's greatest engine of discovery.",
      },
      layout: "precis",
      metaHeader: { headline: "Curiosity: The Engine of Discovery" },
      bodyParagraphs: [
        "Contrary to textbook myths, scientific progress stems from relentless curiosity, questioning everyday assumptions, and learning patiently from failed experiments. Because punishing mistakes suppresses inquiry, education must replace rote memorization with questioning, experimentation, and resilience. Ultimately, disciplined curiosity—not mere flawless recall—drives genuine innovation and human discovery.",
      ],
      annotations: [
        {
          en: "Compresses 153 words → 46 words (30.1%) while removing both the Newton and Fleming historical anecdotes cleanly.",
          bn: "নিউটন ও ফ্লেমিংয়ের উদাহরণ বাদ দিয়ে মূল দার্শনিক বক্তব্য ৪৬ শব্দে সংহত করা হয়েছে।",
        },
      ],
    },
  ],

  // =========================================================================
  // W04: PROCESS & FLOW-CHART DESCRIPTION (+4 Models → 6 Total)
  // =========================================================================
  "process-and-flowchart-writing": [
    {
      id: "proc-darjeeling-tea",
      title: {
        en: "Model 3: How Darjeeling Black Tea Is Processed",
        bn: "নমুনা ৩: দার্জিলিং ব্ল্যাক টি প্রক্রিয়াকরণ পদ্ধতি",
      },
      level: "Board / IELTS Task 1 / B2",
      prompt: {
        en: "Describe the processing of Darjeeling black tea from garden to packet (130–160 words) based on the given flow chart.",
        bn: "ফ্লো-চার্ট অবলম্বনে বাগান থেকে প্যাকেট পর্যন্ত দার্জিলিং ব্ল্যাক টি তৈরির প্রক্রিয়া ১৩০–১৬০ শব্দে বর্ণনা করো।",
      },
      sourceInput: {
        label: { en: "Input Flow Chart", bn: "প্রদত্ত ধাপসমূহ" },
        content:
          "Tender 'two leaves and a bud' plucked by hand → transported to factory → spread on troughs for withering (moisture reduced) → rolled in machines to release natural oils → fermented/oxidized in cool humid room (turns coppery brown) → fired/dried in hot-air ovens → graded by leaf size via sieves → tasted, packed in airtight chests & dispatched.",
      },
      layout: "prose",
      metaHeader: { headline: "How Darjeeling Black Tea Is Processed" },
      bodyParagraphs: [
        "World-renowned Darjeeling black tea acquires its delicate muscatel aroma through a meticulous sequence of factory stages. First, tender shoots consisting of two young leaves and a bud are hand-plucked from hillside estates and transported swiftly to the processing factory. Next, the fresh leaves are spread evenly across wire-mesh troughs, where warm air is blown through them for withering so excess moisture is gently reduced. Once pliable, the withered leaves are fed into mechanical rollers where they are twisted to break leaf cells and release essential aromatic oils. Following this, the rolled leaves are laid out in a cool, humid room to undergo oxidation, gradually turning a rich coppery brown. Thereafter, oxidation is halted as the leaves are fired in hot-air drying ovens until crisp. Finally, the dried tea is sorted into grades through vibrating sieves, sampled by expert tasters, sealed in moisture-proof chests or packets, and dispatched worldwide.",
      ],
      annotations: [
        {
          en: "100% consistent Present Simple Passive ('are hand-plucked', 'is blown', 'are fed', 'is halted', 'is sorted', 'dispatched') with crisp transitions.",
          bn: "প্রতিটি ধাপে নির্ভুল Present Simple Passive এবং উচ্চমানের Sequence Linker ব্যবহৃত হয়েছে।",
        },
      ],
    },
    {
      id: "proc-mango-pickle",
      title: {
        en: "Model 4: How Traditional Homemade Mango Pickle Is Prepared",
        bn: "নমুনা ৪: ঐতিহ্যবাহী আমের আচার তৈরির প্রক্রিয়া",
      },
      level: "WBBSE / CBSE / A2–B1",
      prompt: {
        en: "Write a process description (120–145 words) on preparing traditional mango pickle using the given hints.",
        bn: "প্রদত্ত সূত্র অবলম্বনে আমের আচার তৈরির প্রক্রিয়া ১২০–১৪৫ শব্দে লেখো।",
      },
      sourceInput: {
        label: { en: "Input Flow Chart", bn: "প্রদত্ত সূত্র" },
        content:
          "Firm green mangoes bought → washed thoroughly & wiped completely dry → chopped into uniform pieces → smeared with salt & turmeric → sun-dried for 2–3 days → mustard oil heated & cooled → roasted panch-phoron, red chilli & fenugreek ground → pieces mixed with spices & oil → stored in sterilized dry glass jars & sunned weekly.",
      },
      layout: "prose",
      metaHeader: { headline: "Preparation of Traditional Homemade Mango Pickle" },
      bodyParagraphs: [
        "Traditional homemade mango pickle is a tangy summer delicacy prepared through a careful series of sun-curing and spicing steps. At the outset, firm, unripe green mangoes are bought from the market, washed thoroughly in clean water, and wiped completely dry with a cotton cloth so no moisture remains. Next, the mangoes are chopped into uniform bite-sized pieces and generously coated with salt and turmeric powder. After that, the salted pieces are spread on clean trays and sun-dried for two to three days until their surface turns leathery. Meanwhile, pure mustard oil is heated until smoking and then cooled, while roasted fenugreek, fennel, mustard seeds, and dried red chillies are coarsely ground into an aromatic spice blend. Subsequently, the dried mango pieces are tossed thoroughly with the ground spices and cooled oil. Finally, the pickle is packed into dry, sterilized glass jars, topped with extra oil, and placed in bright sunlight for a week to mature.",
      ],
      annotations: [
        {
          en: "Uses 'Meanwhile' cleanly to connect parallel actions (heating oil & grinding spices) without robotic 'Then... Then...'.",
          bn: "'Meanwhile' ব্যবহার করে সমান্তরাল দুটি কাজকে মসৃণভাবে যুক্ত করা হয়েছে।",
        },
      ],
    },
    {
      id: "proc-rainwater-harvesting",
      title: {
        en: "Model 5: How Rooftop Rainwater Harvesting Works",
        bn: "নমুনা ৫: ছাদে বৃষ্টির জল সংরক্ষণ (Rainwater Harvesting) পদ্ধতি",
      },
      level: "IELTS Academic Task 1 / B2",
      prompt: {
        en: "Explain how a domestic rooftop rainwater-harvesting system collects, filters, and stores rainwater (130–160 words).",
        bn: "ছাদ থেকে বৃষ্টির জল সংগ্রহ, পরিশোধন ও সংরক্ষণের প্রক্রিয়াটি ১৩০–১৬০ শব্দে বর্ণনা করো।",
      },
      sourceInput: {
        label: { en: "System Diagram Stages", bn: "প্রক্রিয়ার ধাপসমূহ" },
        content:
          "Rain falls on sloped roof (catchment) → guided into perimeter gutters covered with leaf-mesh → first-flush diverter discards initial dusty runoff → water passes through multi-layer filter (gravel, sand & activated charcoal) → clean water flows into underground storage tank → pumped for household/garden use → surplus overflow piped into recharge pit to replenish groundwater.",
      },
      layout: "prose",
      metaHeader: { headline: "How Rooftop Rainwater Harvesting Works" },
      bodyParagraphs: [
        "Rooftop rainwater harvesting is an eco-friendly method by which seasonal rainfall is captured, purified, and stored for domestic use and groundwater recharge. The cycle begins when rainwater falls onto a clean, sloped rooftop acting as the catchment surface and is channeled into perimeter gutters fitted with fine wire mesh to block leaves and twigs. Next, the water descends through downpipes into a first-flush diverter, where the initial dusty runoff of a shower is automatically drained away. Once clear, the rainwater is directed through a multi-layered filtration chamber containing coarse gravel, fine sand, and activated charcoal so suspended impurities and odours are trapped. Subsequently, the filtered water is piped into a covered underground storage tank from which it is pumped for gardening, cleaning, or further domestic purification. Finally, any excess overflow during heavy monsoons is diverted into a deep percolation pit so local underground water tables are naturally replenished.",
      ],
      annotations: [
        {
          en: "Ideal for both Board exams and IELTS Academic Task 1: clear technical nouns ('catchment', 'first-flush diverter', 'percolation pit') paired with accurate Passive Voice.",
          bn: "নির্ভুল পারিভাষিক শব্দ ও Passive Voice-এর চমৎকার সমন্বয়।",
        },
      ],
    },
    {
      id: "proc-newspaper-printing",
      title: {
        en: "Model 6: How a Daily Newspaper Is Produced and Delivered",
        bn: "নমুনা ৬: দৈনিক সংবাদপত্র প্রকাশ ও বিতরণের প্রক্রিয়া",
      },
      level: "Board / B1–B2",
      prompt: {
        en: "Write a 125–150 word process paragraph showing how daily news becomes a printed morning newspaper.",
        bn: "সংবাদ সংগ্রহ থেকে পাঠকের হাতে পৌঁছানো পর্যন্ত দৈনিক সংবাদপত্র তৈরির প্রক্রিয়া ১২৫–১৫০ শব্দে লেখো।",
      },
      sourceInput: {
        label: { en: "Input Flow Chart", bn: "প্রদত্ত ধাপসমূহ" },
        content:
          "News gathered by reporters & agencies → verified & edited by sub-editors → headlines & photos arranged in page-layout software → digital pages converted to metal printing plates → printed at high speed on giant paper reels → folded, cut & stacked automatically → bundled & loaded onto dawn vans → distributed by local agents & hawkers.",
      },
      layout: "prose",
      metaHeader: { headline: "How a Daily Newspaper Is Produced" },
      bodyParagraphs: [
        "A morning newspaper reaches readers' doorsteps through a tightly synchronized overnight production cycle. First, local, national, and international reports are gathered throughout the day by staff reporters and press agencies and transmitted electronically to the newsroom. Next, the raw stories are fact-checked, shortened, and polished by sub-editors while crisp headlines and relevant photographs are selected. Once approved, the text and images are arranged into balanced columns using digital page-layout software. Following this, the finalized pages are etched onto lightweight aluminium plates and mounted onto high-speed rotary offset presses. Thousands of copies are then printed onto continuous reels of newsprint, after which the sheets are automatically cut, folded, and counted into neat stacks. Finally, before dawn, the freshly printed bundles are loaded onto delivery vans and dispatched to distribution hubs, from where local agents and hawkers deliver them to homes and stalls.",
      ],
      annotations: [
        {
          en: "Covers every step smoothly in chronological Passive Voice without repeating 'Then' or drifting into Active 'They print...'.",
          bn: "প্রতিটি ধাপ কালানুক্রমিক Passive Voice-এ মসৃণভাবে বর্ণিত হয়েছে।",
        },
      ],
    },
  ],
};
