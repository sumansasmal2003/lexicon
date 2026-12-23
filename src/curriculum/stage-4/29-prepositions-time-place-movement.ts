import { LessonContent } from "../types";

export const lesson29: LessonContent = {
  number: "29",
  slug: "prepositions",
  stage: "stage-4",
  cefr: "A2–B2",
  readTime: "26 min read",
  title: {
    en: "Prepositions of Time, Place, Movement & Relations",
    bn: "পদান্বয়ী অব্যয় (Preposition) — সময়, স্থান, গতি ও সম্পর্ক",
  },
  subtitle: {
    en: "Master the complete spatial, temporal, and relational logic of English prepositions—from the at/on/in pyramids and movement trajectories to by/until, during/for/while, between/among, by/with, made of/from, despite/in spite of, and zero-preposition traps.",
    bn: "ইংরেজি Preposition-এর সময়, স্থান, গতি ও সম্পর্কের সম্পূর্ণ যুক্তি শিখুন—at/on/in-এর পিরামিড, গতির দিকনির্দেশনা, by বনাম until, during/for/while, between/among, by/with, made of/from, despite বনাম in spite of এবং Preposition-বিহীন ফাঁদসহ।",
  },
  sections: [
    {
      id: "preposition-types-and-object-rule",
      heading: {
        en: "1. What Is a Preposition? Structural Types & The Golden Object Rule",
        bn: "১. Preposition কী? গঠনগত শ্রেণিবিভাগ ও Object-এর সোনালি নিয়ম",
      },
      body: {
        en: "A Preposition sits BEFORE a noun, pronoun, or gerund ('pre-position') to show its relationship in time, space, direction, cause, or means with another word in the sentence. In Bengali, these relations appear AFTER the noun as case endings or postpositions ('টেবিলের উপরে', 'সকালের মধ্যে'), whereas English places them strictly BEFORE the noun ('on the table', 'by morning').",
        bn: "Preposition কোনো Noun, Pronoun বা Gerund-এর আগে বসে বাক্যের অন্য পদের সাথে সময়, স্থান, গতি, কারণ বা উপায়ের সম্পর্ক তৈরি করে। বাংলায় এগুলো বিভক্তি বা অনুসর্গ হিসেবে শব্দের পরে বসে ('টেবিলের ওপর', 'সকালের মধ্যে'), কিন্তু ইংরেজিতে সবসময় Noun-এর আগে বসে ('on the table', 'by morning')।",
      },
      formula: "Preposition  +  Noun / Object Pronoun (me, him, her, us, them) / Gerund (V-ing)   —   NEVER a Subject Pronoun or Base Verb V1!",
      table: {
        caption: {
          en: "The 5 Structural Categories of English Prepositions",
          bn: "গঠন অনুসারে ৫ প্রকার Preposition",
        },
        headers: [
          { en: "Category", bn: "ধরন" },
          { en: "How It Is Built", bn: "গঠন" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Simple Prepositions", bn: "১. সরল Preposition" },
            { en: "Single short root words", bn: "একক ছোট শব্দ" },
            "at, on, in, by, to, for, of, off, from, with, up, down, near, till, through, over",
          ],
          [
            { en: "2. Double Prepositions", bn: "২. যুগ্ম (Double) Preposition" },
            { en: "Two simple prepositions fused or paired for motion/precision", bn: "দুটি সরল Preposition যুক্ত হয়ে" },
            "into, onto, upon, within, without, out of, from behind, from under, next to",
          ],
          [
            { en: "3. Compound Prepositions", bn: "৩. যৌগিক (Compound) Preposition" },
            { en: "Prefix (a- / be-) + noun/adjective/adverb", bn: "উপসর্গ যুক্ত হয়ে গঠিত" },
            "about, above, across, along, amid, among, around, before, behind, below, beneath, beside, between, beyond, inside, outside",
          ],
          [
            { en: "4. Participial Prepositions", bn: "৪. Participle-জাত Preposition" },
            { en: "Present/Past Participles functioning directly as prepositions", bn: "Participle যা Preposition হিসেবে বসে" },
            "during, regarding, concerning, considering, including, excluding, following, pending, notwithstanding",
          ],
          [
            { en: "5. Phrase / Complex Prepositions", bn: "৫. বাক্যাংশ (Phrase) Preposition" },
            { en: "Multi-word unit acting as ONE single preposition", bn: "একাধিক শব্দ মিলে একটি Preposition" },
            "in front of, in spite of, because of, due to, owing to, according to, instead of, by means of, on behalf of, in addition to, with regard to",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Keep this between you and I, and she improved by practice daily instead of wait.",
          correct: "Keep this between you and me, and she improved by practicing daily instead of waiting.",
          explanation: {
            en: "The Golden Object Rule: After ANY preposition ('between', 'by', 'instead of', 'without', 'before', 'after'), use an OBJECT pronoun ('me', 'him', 'us') or a GERUND ('practicing', 'waiting')—never a bare verb V1.",
            bn: "যেকোনো Preposition-এর পরে সর্বদা Object Pronoun ('me', 'him') এবং Verb এলে তার সাথে '-ing' (Gerund: 'practicing', 'waiting') বসে।",
          },
        },
      ],
      note: {
        en: "Watch Preposition 'to' vs. Infinitive 'to': Usually 'to + V1' is an infinitive ('want to learn'), EXCEPT in fixed phrases where 'to' is a true PREPOSITION—there it MUST take V-ing: 'look forward to meeting you', 'be used to waking up early', 'object to paying', 'be addicted to scrolling', 'with a view to improving'.",
        bn: "'to'-এর বিশেষ ফাঁদ: 'look forward to', 'be used to', 'get used to', 'object to', 'with a view to', 'dedicated to'—এগুলোতে 'to' হলো Preposition, তাই এদের পরে V1 নয়, সবসময় V-ing বসে ('look forward to seeing you')!",
      },
    },
    {
      id: "prepositions-of-time",
      heading: {
        en: "2. Prepositions of Time: The At / On / In Pyramid & All Precision Time Pairs",
        bn: "২. সময়বাচক Preposition: At / On / In পিরামিড ও সূক্ষ্ম সময়ের জোড়া",
      },
      body: {
        en: "Time prepositions move cleanly from TINY pinpoint moments ('at') → SINGLE calendar days ('on') → WIDE enclosed spans ('in'). Master the pyramid, the Zero-Preposition Time Trap, and the six most tested time pairs below.",
        bn: "সময়ের Preposition ক্ষুদ্র বিন্দু ('at') থেকে একক দিন/তারিখ ('on') হয়ে বড় সময়কাল ('in')-এ বিস্তৃত হয়। নিচের পিরামিড, Zero-Preposition ফাঁদ এবং ৬টি গুরুত্বপূর্ণ সময়ের জোড়া আয়ত্ত করুন।",
      },
      formula: "AT (Pinpoint Clock / Moment)  <  ON (1 Day / Exact Date)  <  IN (Month / Season / Year / Century / Duration)",
      table: {
        caption: {
          en: "Master Guide to Time Prepositions (Core Pyramid + 6 Confusable Pairs)",
          bn: "সময়বাচক Preposition-এর সম্পূর্ণ ছক (At/On/In এবং ৬টি বিভ্রান্তিকর জোড়া)",
        },
        headers: [
          { en: "Preposition / Pair", bn: "Preposition / জোড়া" },
          { en: "Exact Rule & Distinction", bn: "সঠিক নিয়ম ও পার্থক্য" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            "AT (Exact Point)",
            { en: "Clock times, mealtimes, exact points of day, whole festival seasons, 'at the weekend' (UK)", bn: "নির্দিষ্ট ঘড়ির সময়, রাত/দুপুর/ভোর, উৎসবের মরসুম" },
            "at 7:30 a.m. · at noon / midnight / dawn / dusk / night · at lunchtime · at Durga Puja / Diwali · at the moment · at present",
          ],
          [
            "ON (Days & Dates)",
            { en: "Days of week, exact dates, named special days, SPECIFIC part of a named day, 'on the weekend' (US)", bn: "বার, তারিখ, বিশেষ দিন এবং নির্দিষ্ট বারের সকাল/বিকেল" },
            "on Monday · on 18 December · on Independence Day · on my birthday · on Friday evening · on a rainy night (Notice: 'in the morning' → 'on Sunday morning'!)",
          ],
          [
            "IN (Longer Spans & Future Delay)",
            { en: "Parts of day, months, seasons, years, decades, centuries, OR 'after X amount of time from now'", bn: "সকাল/বিকেল/সন্ধ্যা, মাস, ঋতু, সাল, শতাব্দী এবং 'এত সময় পরে'" },
            "in the morning / afternoon / evening · in December · in winter · in 2026 · in the 1990s · in the 21st century · 'The train leaves in ten minutes.'",
          ],
          [
            "IN TIME vs. ON TIME",
            { en: "'ON TIME' = punctual / exact scheduled minute (neither early nor late). 'IN TIME' = early enough before a deadline/disaster!", bn: "'on time' = ঠিক নির্ধারিত সময়ে; 'in time' = দেরি হওয়ার আগেই যথেষ্ট সময় হাতে রেখে" },
            "The express departed on time at 6:00 a.m. · We reached the station just in time to catch it!",
          ],
          [
            "AT THE END vs. IN THE END",
            { en: "'AT THE END (of)' = physical/temporal endpoint of something. 'IN THE END' = finally / after a long struggle (NO 'of'!)", bn: "'at the end of' = কোনো কিছুর শেষ প্রান্তে; 'in the end' = অবশেষে/পরিশেষে" },
            "Pay the fee at the end of the month. · We debugged three errors, and in the end everything passed!",
          ],
          [
            "BY vs. UNTIL (TILL)",
            { en: "'BY' = DEADLINE ('at or before that point' — single completed action!). 'UNTIL' = CONTINUOUS state/action lasting up to that point (then stops).", bn: "'by' = নির্দিষ্ট সময়সীমার মধ্যে (কাজ শেষ হওয়া); 'until' = ওই সময় পর্যন্ত একটানা চলতে থাকা" },
            "Submit the assignment by Friday. (NOT *until Friday!) · Stay inside until the storm stops. · Wait here till 5 p.m.",
          ],
          [
            "DURING vs. FOR vs. WHILE",
            { en: "'DURING' + Noun (names the event/period: 'when?'). 'FOR' + Length of Time ('how long?'). 'WHILE' + Subject + Verb (conjunction — clause!).", bn: "'during' + Noun (কোন ঘটনার সময়), 'for' + সময়কাল, 'while' + পূর্ণ ক্লজ" },
            "He fell asleep during the lecture. · He slept for two hours. · He fell asleep while the speaker was talking.",
          ],
          [
            "SINCE vs. FROM",
            { en: "'SINCE' = past starting point continuing up to NOW (Perfect tenses ONLY). 'FROM' = starting point in ANY tense (often paired with 'to / till / until').", bn: "'since' কেবল Perfect Tense-এ বর্তমান পর্যন্ত; 'from' যেকোনো Tense-এ ('from...to')" },
            "She has lived here since 2021. · The library is open from 9 a.m. to 7 p.m. · Classes start from Monday.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Let's meet on next Friday at the evening, and please finish the report until 6 p.m.",
          correct: "Let's meet next Friday in the evening (or: on Friday evening), and please finish the report by 6 p.m.",
          explanation: {
            en: "1) ZERO-PREPOSITION TIME RULE: NEVER put 'at / on / in' before 'this, that, next, last, every, each, all, today, tomorrow, yesterday' ('next Friday', 'last summer', 'every morning'). 2) A completion deadline takes 'by 6 p.m.', never 'until 6 p.m.'.",
            bn: "১) this, next, last, every, yesterday, tomorrow-এর আগে কখনো at/on/in বসে না ('next Friday', '*on next Friday' ভুল)। ২) কাজ শেষ করার শেষ সময়সীমায় 'by' বসে, 'until' নয়।",
          },
        },
      ],
    },
    {
      id: "prepositions-of-place",
      heading: {
        en: "3. Prepositions of Place & Position: 3D Space Logic & Relative Pairs",
        bn: "৩. স্থান ও অবস্থানবাচক Preposition: ত্রিমাত্রিক (3D) যুক্তি এবং অবস্থানগত জোড়া",
      },
      body: {
        en: "Think of English spatial prepositions in three geometric dimensions: AT = 0D pinpoint location, ON = 2D flat surface or line, IN = 3D enclosed container or boundary. Beyond at/on/in, six precision pairs—above/over, below/under, between/among, beside/besides, in front of/opposite, and corner positions—govern exact spatial clarity.",
        bn: "স্থানের Preposition তিনটি জ্যামিতিক মাত্রায় ভাবুন: AT = একটি নির্দিষ্ট বিন্দু বা ছোট স্থান, ON = সমতল পৃষ্ঠ বা রেখা (2D), IN = ঘেরা বা বৃহৎ পরিসরের ভেতর (3D)। এর সাথে অবস্থানগত ৬টি সূক্ষ্ম জোড়া নিচে দেখুন।",
      },
      formula: "AT (0D Point / Small Place / Event)  ·  ON (2D Surface / Line / Public Transit)  ·  IN (3D Enclosed Space / Large Area / Private Car)",
      table: {
        caption: {
          en: "Complete Spatial & Positional Preposition Matrix",
          bn: "স্থান ও অবস্থানবাচক Preposition-এর সম্পূর্ণ ছক",
        },
        headers: [
          { en: "Preposition / Pair", bn: "Preposition / জোড়া" },
          { en: "Exact Spatial Logic", bn: "সঠিক স্থানিক যুক্তি" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            "AT (Point / Small Place)",
            { en: "Exact point, house number address, stop/station, village/small town (compared to a city!), event, work/study institution", bn: "নির্দিষ্ট বিন্দু, বাড়ির নম্বর, স্টেশন, অপেক্ষাকৃত ছোট গ্রাম, অনুষ্ঠান" },
            "at the gate · at 42 Park Street · at Howrah Station · at Sijgeria in Paschim Medinipur · at a wedding · at home / school / work",
          ],
          [
            "ON (Surface / Line / Screens)",
            { en: "Touching a 2D surface (floor, wall, ceiling!), along a line/river/road, building floors, digital screens, large walk-in vehicles", bn: "পৃষ্ঠতলের স্পর্শে, নদী/রাস্তার তীরে, তলা, স্ক্রিন এবং বড় যানবাহন" },
            "on the wall · on the ceiling · Kolkata sits on the Hooghly · on the second floor · on my phone / on TV · on the bus / train / plane / bicycle",
          ],
          [
            "IN (Enclosed Volume / Large Area)",
            { en: "Inside 3D boundaries, cities/districts/states/countries, printed pages/books, small sit-in vehicles", bn: "চারপাশে ঘেরা স্থান, বড় শহর/রাজ্য/দেশ, বই/পত্রিকা, ছোট গাড়ি" },
            "in the drawer · in West Bengal · in India · in the newspaper · in a photo · in a car / taxi / rickshaw · in bed",
          ],
          [
            "ABOVE vs. OVER",
            { en: "'ABOVE' = higher level/elevation (NO contact, not directly vertical; temperatures/sea level). 'OVER' = directly vertically above, covering/touching, moving across, OR 'more than' with numbers!", bn: "'above' = উঁচু স্তরে (তাপমাত্রা/সমুদ্রপৃষ্ঠ); 'over' = ঠিক মাথার ওপরে, ঢেকে রাখা বা সংখ্যার চেয়ে বেশি" },
            "Darjeeling is 2,000 meters above sea level. · 38°C is above normal. · Spread a cloth over the table. · Over fifty students joined. (NOT *above fifty students!)",
          ],
          [
            "BELOW vs. UNDER vs. BENEATH",
            { en: "'BELOW' = lower level/scale (opposite of 'above'). 'UNDER' = directly beneath/covered by, OR 'less than' (age/price). 'BENEATH' = directly under (formal/literary or dignity: 'beneath contempt').", bn: "'below' = নিচু স্তর/মাত্রা; 'under' = ঠিক নিচে বা সংখ্যার কম; 'beneath' = সাহিত্যিক/ঠিক তলায়" },
            "Temperatures dropped below zero. · The cat hid under the bed. · Children under twelve enter free. · The secret lay beneath the floorboards.",
          ],
          [
            "BETWEEN vs. AMONG (AMONGST)",
            { en: "'BETWEEN' = TWO items, OR 3+ SPECIFIC, DISTINCT named items (treaties, borders, choices!). 'AMONG' = 3+ items viewed as ONE collective crowd/group.", bn: "'between' = দুটি অথবা ৩+ স্পষ্ট আলাদা নামযুক্ত জিনিস; 'among' = ৩+ অনির্দিষ্ট সমষ্টি বা ভিড়ের মাঝে" },
            "Divide the sweets between Riya and Meera. · A trade pact between India, Japan, and Australia (3 distinct named nations!). · She spotted her friend among the crowd.",
          ],
          [
            "BESIDE vs. BESIDES",
            { en: "'BESIDE' = physically NEXT TO ('পাশে'). 'BESIDES' = IN ADDITION TO / APART FROM ('তাছাড়া / পাশাপাশি')!", bn: "'beside' = পাশে (অবস্থান); 'besides' = এ ছাড়াও (অতিরিক্ত)" },
            "Sit beside me on the bench. · Besides Bengali and English, he reads Sanskrit.",
          ],
          [
            "IN FRONT OF vs. OPPOSITE",
            { en: "'IN FRONT OF' = ahead of something facing the same direction (or outside a building). 'OPPOSITE' = directly across facing EACH OTHER.", bn: "'in front of' = ঠিক সামনে (একই দিকে); 'opposite' = মুখোমুখি বা রাস্তার উল্টো পাশে" },
            "He sat in front of me in the cinema. · The pharmacy is right opposite the post office (across the road).",
          ],
        ],
      },
      examples: [
        {
          en: "Corner Nuance: 'in the corner of the room' (enclosed interior corner)  VS.  'at / on the corner of the street' (open exterior junction).",
          bn: "ঘরের ভেতরের কোণে = 'in the corner of the room'; রাস্তার বাইরের মোড়ে = 'at / on the corner of the street'।",
        },
        {
          en: "Front/Back Nuance: 'at the front/back of a building or queue' (position on a line)  VS.  'in the front/back of a car' (enclosed inside)  VS.  'on the front/back of a postcard or envelope' (2D surface).",
          bn: "সারি/ভবনে 'at the front', গাড়ির ভেতরে 'in the front', আর খাম বা কাগজের পৃষ্ঠে 'on the back'।",
        },
      ],
      comparisons: [
        {
          incorrect: "Besides the window sat a boy, and there were above hundred people in the bus.",
          correct: "Beside the window sat a boy, and there were over a hundred people on the bus.",
          explanation: {
            en: "1) Physical 'next to' is 'beside' (no '-s'). 2) With numbers meaning 'more than', use 'over' (not 'above'). 3) Large public transit vehicles take 'on' ('on the bus / train').",
            bn: "১) 'পাশে' অর্থে 'beside' ('besides' নয়)। ২) সংখ্যার বেশি বোঝাতে 'over' বসে। ৩) বাস/ট্রেন/বিমানে 'on the bus' বসে।",
          },
        },
      ],
    },
    {
      id: "prepositions-of-movement",
      heading: {
        en: "4. Prepositions of Movement & Direction (Static vs. Dynamic Motion)",
        bn: "৪. গতি ও দিকনির্দেশক Preposition (স্থির বনাম চলমান অবস্থা)",
      },
      body: {
        en: "One of the sharpest upgrades in English precision is separating STATIC position ('in', 'on') from DYNAMIC movement ('into', 'onto', 'across', 'through', 'along', 'towards'). Also watch the three universal movement traps: 'to' vs. 'towards', 'home/abroad', and 'arrive' vs. 'reach'.",
        bn: "স্থির অবস্থান ('in', 'on') আর গতিশীল প্রবেশ বা চলাচল ('into', 'onto', 'across', 'through', 'along') আলাদা করতে জানলে ইংরেজি অনেক নিখুঁত হয়। পাশাপাশি 'to' বনাম 'towards', 'home' এবং 'arrive/reach'-এর নিয়ম দেখুন।",
      },
      table: {
        caption: {
          en: "Complete Movement & Trajectory Prepositions",
          bn: "গতি ও পথনির্দেশক Preposition-এর সম্পূর্ণ ছক",
        },
        headers: [
          { en: "Preposition / Contrast", bn: "Preposition / তুলনা" },
          { en: "Exact Motion Picture", bn: "সঠিক গতির চিত্র" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            "IN (Static) vs. INTO (Motion Inside)",
            { en: "'in' = already inside; 'into' = crossing from outside to inside (or changing state!)", bn: "'in' = ভেতরে স্থির; 'into' = বাইরে থেকে ভেতরে প্রবেশ বা রূপান্তর" },
            "He is swimming in the pond. · He dived into the pond. · Translate this poem into Bengali. (State change!)",
          ],
          [
            "ON (Static) vs. ONTO (Motion Onto Surface)",
            { en: "'on' = resting on top; 'onto' = jumping/climbing up to land on top", bn: "'on' = ওপরে স্থির; 'onto' = লাফিয়ে বা উঠে ওপরে যাওয়া" },
            "The cat is sleeping on the wall. · The cat jumped onto the wall.",
          ],
          [
            "OUT OF vs. OFF",
            { en: "'out of' = exiting an enclosed 3D space (car, room, box). 'off' = moving away from a 2D surface or large vehicle (bus, bike, roof).", bn: "'out of' = ঘেরা জায়গা থেকে বেরোনো; 'off' = পৃষ্ঠতল বা বাস/সাইকেল থেকে নামা" },
            "She stepped out of the taxi. · He got off the bus at Debra crossing. · The book slid off the desk.",
          ],
          [
            "TO vs. TOWARDS",
            { en: "'TO' = reaches the final DESTINATION. 'TOWARDS' = moving in that DIRECTION only (may stop before reaching!).", bn: "'to' = গন্তব্যে পৌঁছানো; 'towards' = কেবল ওই দিক অভিমুখে যাত্রা" },
            "We drove to Kolkata. (= arrived in Kolkata) · We drove towards Kolkata, then turned off at Kolaghat.",
          ],
          [
            "ACROSS vs. THROUGH vs. ALONG",
            { en: "'ACROSS' = side to side over a 2D open surface (road, bridge, field, river). 'THROUGH' = inside a 3D enclosed space (tunnel, forest, crowd, window). 'ALONG' = following the length of a line (lane, riverbank, beach).", bn: "'across' = খোলা পৃষ্ঠের এপার-ওপার; 'through' = ঘেরা স্থান/বন/সুড়ঙ্গের মধ্য দিয়ে; 'along' = রাস্তা/নদী বরাবর" },
            "Walk across the footbridge. · The express sped through the tunnel. · We strolled along the riverbank.",
          ],
          [
            "OVER vs. PAST vs. AROUND",
            { en: "'over' = arching above an obstacle; 'past' = passing by and continuing; 'around' = curving outside or circling", bn: "'over' = ওপর দিয়ে টপকানো; 'past' = পাশ কাটিয়ে এগিয়ে যাওয়া; 'around' = চারপাশ ঘুরে" },
            "The deer leapt over the fence. · Walk past the post office. · We cycled around the lake.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "After work I went to home, and the train arrived to Kolkata after passing across the dark tunnel.",
          correct: "After work I went home, and the train arrived in Kolkata after passing through the dark tunnel.",
          explanation: {
            en: "1) Drop 'to' before 'home', 'abroad', 'here', 'there', 'upstairs', 'downstairs' ('go home', 'travel abroad'). 2) 'Arrive' NEVER takes 'to'—use 'arrive IN' (cities/countries) or 'arrive AT' (stations/buildings/events). 3) A tunnel is a 3D enclosed passage → 'through the tunnel'.",
            bn: "১) home, abroad, here, there-এর আগে 'to' বসে না ('go home')। ২) 'arrive'-এর পরে কখনো 'to' বসে না—বড় শহরে 'arrive in' ও স্টেশন/ছোট স্থানে 'arrive at' বসে। ৩) সুড়ঙ্গের ভেতর দিয়ে যাওয়া = 'through the tunnel'।",
          },
        },
      ],
    },
    {
      id: "means-agent-cause-and-relations",
      heading: {
        en: "5. Prepositions of Means, Agent, Material, Cause, Concession & Role",
        bn: "৫. মাধ্যম, কর্তা, উপাদান, কারণ, বৈপরীত্য ও ভূমিকা সূচক Preposition",
      },
      body: {
        en: "Beyond time and space, English prepositions encode logic: WHO did it vs. WHAT tool they used, HOW you traveled, WHAT something is made of, WHY something happened, and CONTRAST or ROLE. Every single pair in this table is a classic exam favorite.",
        bn: "সময় ও স্থান ছাড়াও কে কাজটি করল, কোন যন্ত্র দিয়ে করল, কোন উপাদানে তৈরি, কী কারণে ঘটল বা বৈপরীত্য বোঝাতে নির্দিষ্ট Preposition বসে। নিচের প্রতিটি জোড়া পরীক্ষায় অত্যন্ত গুরুত্বপূর্ণ।",
      },
      table: {
        caption: {
          en: "Master Table of Relational Prepositions (Agent, Means, Material, Cause & Contrast)",
          bn: "সম্পর্কবাচক Preposition-এর সম্পূর্ণ তুলনামূলক ছক",
        },
        headers: [
          { en: "Relation / Pair", bn: "সম্পর্ক / জোড়া" },
          { en: "Exact Distinction", bn: "সঠিক পার্থক্য" },
          { en: "Worked Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            "BY (Agent) vs. WITH (Instrument) vs. IN (Medium)",
            { en: "'BY' = living doer/agent (Passive). 'WITH' = physical tool/instrument held in hand. 'IN' = writing medium/language/material ('in ink', 'in pencil', 'in Bengali').", bn: "'by' = ব্যক্তি/কর্তা; 'with' = যন্ত্র/অস্ত্র; 'in' = কালি/ভাষা/মাধ্যম" },
            "The snake was killed by the farmer with a stick. · Sign your name in blue ink (OR: with a blue pen). · Write the letter in Bengali.",
          ],
          [
            "Transport: BY Ø vs. ON / IN + Determiner",
            { en: "General mode (NO article/possessive): 'by bus / train / car / air / sea' & ALWAYS 'on foot' (NEVER *by foot!). With a/the/my: 'on a bus / on the 7 a.m. train / on my bike' vs. 'in a car / in his taxi'!", bn: "আর্টিকেল ছাড়া সাধারণ মাধ্যম = 'by bus/car' এবং হেঁটে = 'on foot'। কিন্তু a/the/my বসলে 'on the bus' ও 'in my car'!" },
            "She commutes by train, goes to the market on foot, and arrived today in her uncle's car.",
          ],
          [
            "MADE OF vs. MADE FROM",
            { en: "'MADE OF' = physical form stays visible/unchanged (reversible/recognizable). 'MADE FROM' = raw material chemically/physically transformed into something new!", bn: "'made of' = মূল উপাদান অপরিবর্তিত ও দৃশ্যমান; 'made from' = মূল উপাদান রূপান্তরিত হয়ে নতুন কিছু তৈরি" },
            "This desk is made of teak wood. (Still wood!) · Paper is made from bamboo pulp. · Curd is made from milk. · Wine is made from grapes.",
          ],
          [
            "DIE OF vs. DIE FROM vs. DIE FOR",
            { en: "'DIE OF' = disease, hunger, thirst, old age, grief. 'DIE FROM' = external cause (wound, snakebite, overwork, accident). 'DIE FOR' = a noble cause/country. 'DIE IN' = battle/accident/poverty.", bn: "'die of' = রোগ/ক্ষুধা/শোক; 'die from' = আঘাত/অতিরিক্ত পরিশ্রম; 'die for' = দেশের জন্য; 'die in' = দুর্ঘটনা/যুদ্ধে" },
            "He died of malaria. · The worker died from exhaustion. · Patriots die for their homeland. · He died in an accident.",
          ],
          [
            "DESPITE vs. IN SPITE OF",
            { en: "100% IDENTICAL meaning ('সত্ত্বেও') + Noun / V-ing — NEVER write '*despite of'!", bn: "অর্থ সম্পূর্ণ এক ('সত্ত্বেও'), তবে 'despite'-এর পরে কখনোই 'of' বসে না!" },
            "Despite the heavy rain, the concert continued. = In spite of the heavy rain, the concert continued. (Before a full clause, add 'the fact that': 'Despite the fact that it rained...')",
          ],
          [
            "LIKE vs. AS",
            { en: "'LIKE' (+ Noun/Pronoun) = SIMILARITY ('মতো' — not actually that thing). 'AS' (+ Noun) = ACTUAL role, job, or function ('হিসেবে' — literally IS that thing)!", bn: "'like' = সদৃশ/মতো (আসলে সেটি নয়); 'as' = প্রকৃত পদবি বা ভূমিকা (আসলেই সেটি)" },
            "He works as a team lead. (= He IS a team lead.) · He leads like a veteran. (= Similar to a veteran.) · Use this box as a stool.",
          ],
          [
            "BY vs. WITH (Time / Measurement / Manner)",
            { en: "'BY' = clock/watch reading ('What is the time by your watch?'), unit of sale ('sold by the dozen / by weight'), margin ('won by 10 runs'). 'WITH' = accompanying feature ('the girl with curly hair') or manner ('with patience').", bn: "ঘড়িতে সময় ('by your watch'), এককে বিক্রি ('by the kilo'), ব্যবধান ('by 5 points'); আর বৈশিষ্ট্য বা ভাবে 'with'" },
            "It is 10:20 by my watch. (NOT *in my watch!) · Bananas are sold by the dozen. · She handled the crisis with remarkable calm.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Despite of arriving by foot, he wrote the exam with blue ink, and cheese is made of milk.",
          correct: "Despite arriving on foot, he wrote the exam in blue ink, and cheese is made from milk.",
          explanation: {
            en: "1) Drop 'of' after 'despite'. 2) Always say 'on foot'. 3) Ink is a medium ('in blue ink', or 'with a blue pen'). 4) Milk transforms chemically into cheese → 'made from milk'.",
            bn: "১) 'despite'-এর পরে 'of' বসে না। ২) হেঁটে যাওয়া = 'on foot'। ৩) কালির ক্ষেত্রে 'in blue ink'। ৪) দুধ রূপান্তরিত হয়ে পনির হয় তাই 'made from milk'।",
          },
        },
      ],
    },
    {
      id: "zero-preposition-and-end-placement",
      heading: {
        en: "6. Zero-Preposition Traps & When Ending a Sentence with a Preposition Is 100% Natural",
        bn: "৬. কোথায় Preposition বসে না এবং বাক্যের শেষে Preposition রাখার সঠিক নিয়ম",
      },
      body: {
        en: "Knowing when to OMIT a preposition is just as important as knowing which one to insert. Conversely, drop the outdated myth that 'you must never end a sentence with a preposition'—in modern standard English, end-placed prepositions are completely natural and often mandatory across four clear constructions!",
        bn: "কোথায় Preposition বসানো 'নিষিদ্ধ' তা জানা যেমন জরুরি, তেমনি 'বাক্যের শেষে Preposition বসানো যাবে না'—এই পুরনো ভ্রান্ত ধারণাটিও ত্যাগ করা দরকার। আধুনিক মান্য ইংরেজিতে ৪টি নির্দিষ্ট গঠনে বাক্যের শেষে Preposition থাকাই সবচেয়ে স্বাভাবিক।",
      },
      table: {
        caption: {
          en: "Where Prepositions Are Omitted vs. Where End-Placement Is Natural",
          bn: "Preposition বর্জনের ক্ষেত্র বনাম বাক্যের শেষে Preposition-এর স্বাভাবিক ব্যবহার",
        },
        headers: [
          { en: "Category", bn: "ক্ষেত্র" },
          { en: "Rule & Examples", bn: "নিয়ম ও উদাহরণ" },
        ],
        rows: [
          [
            { en: "Omit 1: Time Determiners", bn: "বর্জন ১: নির্দিষ্ট সময় শব্দ" },
            "No 'at/on/in' before this, that, next, last, every, each, all, today, tomorrow, yesterday: 'See you next Monday' (NOT *on next Monday).",
          ],
          [
            { en: "Omit 2: Home & Place Adverbs", bn: "বর্জন ২: Home ও স্থানবাচক Adverb" },
            "No 'to' before home, abroad, here, there, upstairs, downstairs, downtown: 'go home', 'come here', 'move abroad' (Static 'be/stay' CAN take 'at home'!).",
          ],
          [
            { en: "Omit 3: Direct Transitive Verbs", bn: "বর্জন ৩: সরাসরি Transitive Verb" },
            "No preposition after discuss, reach, enter (a room), order, resemble, marry (active), comprise, emphasize, await, investigate, sign: 'discuss the plan', 'reach Debra', 'order tea'.",
          ],
          [
            { en: "End-Placement 1: Everyday Wh-Questions", bn: "শেষে অবস্থান ১: স্বাভাবিক Wh-প্রশ্ন" },
            "Where are you coming from? · What are you looking for? · Who did you share the link with?",
          ],
          [
            { en: "End-Placement 2: Passive Voice", bn: "শেষে অবস্থান ২: Passive Voice" },
            "The orphan was well cared for. · That rumour has already been laughed at. (Cannot move the preposition forward here!)",
          ],
          [
            { en: "End-Placement 3: Infinitives Describing a Noun", bn: "শেষে অবস্থান ৩: Noun-পরবর্তী Infinitive" },
            "Please bring a chair to sit on. · We need a quiet room to study in. · I don't have a pen to write with.",
          ],
          [
            { en: "End-Placement 4: Defining Relative Clauses", bn: "শেষে অবস্থান ৪: Relative Clause" },
            "That is the mentor (whom/that) I told you about. (Formal alternative: 'the mentor about whom I told you' — note 'about who' is wrong!)",
          ],
        ],
      },
    },
    {
      id: "ten-pair-master-audit",
      heading: {
        en: "7. Quick-Reference Audit: 10 Most Tested Preposition Pairs at a Glance",
        bn: "৭. এক নজরে সবচেয়ে বেশি পরীক্ষিত ১০ জোড়া Preposition",
      },
      body: {
        en: "Use this compact master audit right before taking the drill—and as a rapid cheat sheet before any exam or essay review.",
        bn: "অনুশীলনী শুরু করার আগে নিচের ১০ জোড়া Preposition-এর সারাংশ এক নজরে ঝালিয়ে নিন:",
      },
      table: {
        caption: {
          en: "10 High-Frequency Preposition Contrasts",
          bn: "পরীক্ষার ১০টি সর্বাধিক গুরুত্বপূর্ণ Preposition পার্থক্য",
        },
        headers: [
          { en: "Pair", bn: "জোড়া" },
          { en: "One-Line Memory Anchor", bn: "এক লাইনে মনে রাখার সূত্র" },
        ],
        rows: [
          ["1. in time vs. on time", "in time = early enough before it's too late  |  on time = exact scheduled minute"],
          ["2. by vs. until", "by = completion deadline ('by 5 p.m.')  |  until = continuous duration stopping at that point"],
          ["3. during vs. for vs. while", "during + Noun ('during the storm')  |  for + duration ('for 2 hours')  |  while + Clause ('while it rained')"],
          ["4. in vs. into", "in = static inside  |  into = dynamic entry from outside or transformation"],
          ["5. across vs. through vs. along", "across = 2D surface  |  through = 3D enclosed tunnel/forest  |  along = following a line/road"],
          ["6. above vs. over", "above = higher level/temp  |  over = directly vertical / covering / 'more than' numbers"],
          ["7. between vs. among", "between = 2 or 3+ distinct named items  |  among = 3+ collective crowd/group"],
          ["8. beside vs. besides", "beside = physically next to  |  besides = in addition to / apart from"],
          ["9. made of vs. made from", "made of = original material unchanged (wood → chair)  |  made from = transformed (milk → butter)"],
          ["10. despite vs. in spite of", "Both = 'even though' + Noun/V-ing — NEVER write '*despite of'!"],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l29-q1",
      prompt: {
        en: "Master Time Prepositions & the Zero-Preposition Trap: 'The seminar begins ___ 9:30 a.m. ___ Monday morning, and we have another review ___ next Friday.'",
        bn: "সময়ের Preposition ও Zero-Preposition নিয়ম অনুযায়ী সঠিক ক্রম বেছে নিন: 'The seminar begins ___ 9:30 a.m. ___ Monday morning, and we have another review ___ next Friday.'",
      },
      options: [
        "at / in / on",
        "at / on / Ø (no preposition)",
        "in / on / on",
        "at / on / in",
      ],
      correctIndex: 1,
      explanation: {
        en: "Exact clock time → 'at 9:30 a.m.'; specific part of a named day → 'on Monday morning'; before 'next / last / this / every' → NO preposition ('next Friday').",
        bn: "ঘড়ির সময়ে 'at', নির্দিষ্ট বারের সকালে 'on Monday morning', আর 'next Friday'-এর আগে কোনো Preposition বসে না (Ø)।",
      },
    },
    {
      id: "l29-q2",
      prompt: {
        en: "Distinguish 'on time' vs. 'in time' and 'at the end' vs. 'in the end': 'The express arrived right ___ at 7:00, we boarded just ___ before the doors locked, and ___ we reached Kolkata smoothly.'",
        bn: "সঠিক বাক্যাংশগুলো বেছে নিন: 'The express arrived right ___ at 7:00, we boarded just ___ before the doors locked, and ___ we reached Kolkata smoothly.'",
      },
      options: [
        "in time / on time / at the end",
        "on time / in time / in the end",
        "on time / in time / at the end",
        "in time / in time / in the end",
      ],
      correctIndex: 1,
      explanation: {
        en: "Exact schedule → 'on time'; before it was too late → 'in time'; 'finally / eventually' without 'of' → 'in the end'.",
        bn: "ঠিক নির্ধারিত সময়ে 'on time', দেরি হওয়ার আগেই 'in time', এবং 'অবশেষে' অর্থে 'in the end' বসবে।",
      },
    },
    {
      id: "l29-q3",
      prompt: {
        en: "Contrast 'by' vs. 'until': 'Please keep the backup server running ___ midnight, and make sure you upload the logs ___ 11:30 p.m.'",
        bn: "'By' এবং 'until'-এর সঠিক জোড়া বেছে নিন: 'Please keep the backup server running ___ midnight, and make sure you upload the logs ___ 11:30 p.m.'",
      },
      options: [
        "by / until",
        "until / by",
        "by / by",
        "until / until",
      ],
      correctIndex: 1,
      explanation: {
        en: "Continuous action up to a stop point ('keep running') → 'until midnight'; completion deadline ('upload') → 'by 11:30 p.m.'.",
        bn: "একটানা চলমান কাজে 'until midnight' এবং কাজ শেষ করার সময়সীমায় 'by 11:30 p.m.' বসে।",
      },
    },
    {
      id: "l29-q4",
      prompt: {
        en: "Choose accurately among 'during', 'for', and 'while': 'It poured heavily ___ the night, the power stayed out ___ three hours, and we played chess ___ we waited.'",
        bn: "'during', 'for' এবং 'while'-এর সঠিক ক্রম বেছে নিন: 'It poured heavily ___ the night, the power stayed out ___ three hours, and we played chess ___ we waited.'",
      },
      options: [
        "for / during / while",
        "during / for / while",
        "while / for / during",
        "during / while / for",
      ],
      correctIndex: 1,
      explanation: {
        en: "'during' + noun ('the night'), 'for' + length of time ('three hours'), and 'while' + subject & verb clause ('we waited').",
        bn: "Noun-এর আগে 'during', সময়কালের আগে 'for' এবং পূর্ণ ক্লজের আগে 'while' বসে।",
      },
    },
    {
      id: "l29-q5",
      prompt: {
        en: "Master Trajectory & Motion: 'We walked ___ the narrow canal bank, crossed ___ the iron footbridge, and then cycled ___ the dense pine forest.'",
        bn: "গতির সঠিক Preposition ক্রম বেছে নিন: 'We walked ___ the narrow canal bank, crossed ___ the iron footbridge, and then cycled ___ the dense pine forest.'",
      },
      options: [
        "across / along / through",
        "along / across / through",
        "through / across / along",
        "along / through / across",
      ],
      correctIndex: 1,
      explanation: {
        en: "Following a line ('canal bank') → 'along'; side-to-side over a 2D surface ('footbridge') → 'across'; inside a 3D enclosed space ('dense forest') → 'through'.",
        bn: "পাড় বরাবর = 'along', সেতুর এপার-ওপার = 'across', আর ঘন বনের ভেতর দিয়ে = 'through'।",
      },
    },
    {
      id: "l29-q6",
      prompt: {
        en: "Watch 'between' vs. 'among' & 'beside' vs. 'besides': '___ Riya sat her notebook; ___ Hindi, she speaks Bengali, and the river forms a border ___ India, Nepal, and Bangladesh.'",
        bn: "সঠিক ক্রম বেছে নিন: '___ Riya sat her notebook; ___ Hindi, she speaks Bengali, and the river forms a border ___ India, Nepal, and Bangladesh.'",
      },
      options: [
        "Besides / Beside / among",
        "Beside / Besides / between",
        "Beside / Besides / among",
        "Besides / Beside / between",
      ],
      correctIndex: 1,
      explanation: {
        en: "Next to → 'Beside'; in addition to → 'besides'; 3 SPECIFIC distinct named countries sharing a border/treaty → 'between'!",
        bn: "পাশে = 'Beside', এ ছাড়াও = 'besides', আর তিনটি স্পষ্ট আলাদা নামযুক্ত দেশের সীমানায় 'between' বসে!",
      },
    },
    {
      id: "l29-q7",
      prompt: {
        en: "Distinguish Agent ('by'), Instrument ('with'), and Medium ('in'): 'The manuscript was edited ___ Professor Sen, marked ___ a red pen, and annotated ___ black ink.'",
        bn: "'by', 'with' এবং 'in'-এর সঠিক ক্রম বেছে নিন: 'The manuscript was edited ___ Professor Sen, marked ___ a red pen, and annotated ___ black ink.'",
      },
      options: [
        "with / by / with",
        "by / with / in",
        "by / in / with",
        "from / with / by",
      ],
      correctIndex: 1,
      explanation: {
        en: "Living agent → 'by Professor Sen'; physical tool → 'with a red pen'; writing medium → 'in black ink'.",
        bn: "ব্যক্তি/কর্তা = 'by', কলম/যন্ত্র = 'with', আর কালি/মাধ্যম = 'in black ink'।",
      },
    },
    {
      id: "l29-q8",
      prompt: {
        en: "Choose the ONLY sentence with 100% accurate transport prepositions:",
        bn: "যানবাহনের Preposition-এর সম্পূর্ণ নির্ভুল ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "He went to school by foot, returned in the 5 p.m. bus, and later traveled on his father's car.",
        "He went to school on foot, returned on the 5 p.m. bus, and later traveled in his father's car.",
        "He went to school on foot, returned by the 5 p.m. bus, and later traveled on a taxi.",
        "He went to school by walking foot, returned in bus, and traveled by his father's car.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'on foot' (never '*by foot'), 'on the 5 p.m. bus' (large vehicle + determiner), and 'in his father's car' (small enclosed car + determiner).",
        bn: "হেঁটে = 'on foot', নির্দিষ্ট বাসে = 'on the 5 p.m. bus', এবং ব্যক্তিগত গাড়িতে = 'in his father's car'।",
      },
    },
    {
      id: "l29-q9",
      prompt: {
        en: "Contrast 'made of / made from' and 'die of / die from': 'These bowls are made ___ clay, jaggery is made ___ date-palm sap, and sadly the explorer died ___ malaria rather than ___ his fall.'",
        bn: "সঠিক ক্রম বেছে নিন: 'These bowls are made ___ clay, jaggery is made ___ date-palm sap, and sadly the explorer died ___ malaria rather than ___ his fall.'",
      },
      options: [
        "from / of / from / of",
        "of / from / of / from",
        "of / of / from / of",
        "from / from / of / from",
      ],
      correctIndex: 1,
      explanation: {
        en: "Unchanged visible material ('clay') → 'made of'; transformed material ('sap → jaggery') → 'made from'; disease ('malaria') → 'died of'; external injury/cause ('his fall') → 'died from'.",
        bn: "অপরিবর্তিত উপাদান → 'made of', রূপান্তরিত উপাদান → 'made from', রোগে মৃত্যু → 'died of', এবং আঘাত/বাহ্যিক কারণে → 'died from'।",
      },
    },
    {
      id: "l29-q10",
      prompt: {
        en: "Spot the ONLY sentence completely free of 'despite / in spite of' and 'like / as' errors:",
        bn: "'Despite / in spite of' এবং 'like / as'-এর সম্পূর্ণ নির্ভুল ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "Despite of the fog, she works like a senior architect at the firm.",
        "In spite the fog, she works as a senior architect at the firm.",
        "Despite the fog, she arrived early; she works as a senior architect and sketches like an artist.",
        "Despite of working as a senior architect, she arrived on time.",
      ],
      correctIndex: 2,
      explanation: {
        en: "Never add 'of' after 'despite'. Use 'as' for an actual profession ('works as a senior architect') and 'like' for similarity ('sketches like an artist').",
        bn: "'Despite'-এর পরে 'of' বসে না; প্রকৃত পেশায় 'as a senior architect' এবং তুলনায় 'like an artist' সম্পূর্ণ সঠিক।",
      },
    },
    {
      id: "l29-q11",
      prompt: {
        en: "Choose accurately between 'above / over' and 'below / under': 'The hill town sits 1,800 meters ___ sea level, temperatures fell ___ 4°C, and ___ two hundred visitors attended.'",
        bn: "'above / over' ও 'below / under'-এর সঠিক ক্রম বেছে নিন: 'The hill town sits 1,800 meters ___ sea level, temperatures fell ___ 4°C, and ___ two hundred visitors attended.'",
      },
      options: [
        "over / under / above",
        "above / below / over",
        "above / under / above",
        "over / below / over",
      ],
      correctIndex: 1,
      explanation: {
        en: "Elevation & temperature scales use 'above / below' ('above sea level', 'below 4°C'), while 'more than' with numbers uses 'over' ('over two hundred visitors').",
        bn: "উচ্চতা ও তাপমাত্রার স্কেলে 'above / below' এবং সংখ্যার চেয়ে বেশি বোঝাতে 'over' ('over two hundred') বসে।",
      },
    },
    {
      id: "l29-q12",
      prompt: {
        en: "Watch Zero-Preposition Verbs & Preposition 'to + V-ing'! Choose the ONLY completely error-free sentence:",
        bn: "নিচের কোন বাক্যটিতে Preposition-এর কোনো ভুল নেই?",
      },
      options: [
        "We reached to Debra early, went to home, and look forward to meet you.",
        "What is the time in your watch? I arrived to the station five minutes ago.",
        "We reached Debra early, went home, and look forward to meeting you tomorrow.",
        "Let's discuss about the itinerary before we enter into the conference hall.",
      ],
      correctIndex: 2,
      explanation: {
        en: "'Reach' takes NO preposition ('reached Debra'), 'home' drops 'to' ('went home'), and 'look forward to' takes a Gerund ('meeting'). Also note: 'by your watch', 'arrived at the station', 'discuss the itinerary', 'enter the hall'.",
        bn: "'Reached Debra' (Preposition নেই), 'went home' ('to' নেই) এবং 'look forward to meeting' (V-ing)—তিনটিই সম্পূর্ণ নিখুঁত।",
      },
    },
  ],
};
