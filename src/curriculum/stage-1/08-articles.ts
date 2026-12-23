import { LessonContent } from "../types";

export const lesson08: LessonContent = {
  number: "08",
  slug: "articles",
  stage: "stage-1",
  cefr: "A1",
  readTime: "18 min read",
  title: {
    en: "Articles (a, an, the & Zero Article)",
    bn: "আর্টিকেল (a, an, the ও Zero Article)",
  },
  subtitle: {
    en: "Master every rule of English articles—from sound-based a/an and acronyms to geographic uses of 'the', zero-article omissions, institutional nuances, and meaning shifts from repeating articles.",
    bn: "ইংরেজি আর্টিকেলের খুঁটিনাটি সম্পূর্ণ শিখুন—ধ্বনিভিত্তিক a/an, সংক্ষিপ্ত শব্দের নিয়ম, ভৌগোলিক নামে 'the', কোথায় আর্টিকেল বসে না (Zero Article), প্রতিষ্ঠানগত পার্থক্য এবং আর্টিকেল পুনরাবৃত্তির অর্থবদলসহ।",
  },
  sections: [
    {
      id: "article-system-and-pronunciation",
      heading: {
        en: "1. The 3-Part Article System & Pronunciation of 'The'",
        bn: "১. আর্টিকেলের ৩টি রূপ এবং 'The'-এর সঠিক উচ্চারণ",
      },
      body: {
        en: "Articles are special determiners placed before nouns to show whether we are referring to something specific or non-specific. English uses three choices: Indefinite Articles ('a' / 'an' — only with singular countable nouns), the Definite Article ('the' — with singular, plural, or uncountable nouns), and the Zero Article (Ø — omitting the article intentionally).",
        bn: "আর্টিকেল হলো বিশেষ ধরনের Determiner, যা Noun-এর আগে বসে সেটিকে নির্দিষ্ট বা অনির্দিষ্ট করে। ইংরেজিতে তিনটি বিকল্প আছে: Indefinite Article ('a' / 'an' — কেবল একবচন গণনযোগ্য Noun-এ), Definite Article ('the' — নির্দিষ্ট একবচন, বহুবচন বা অগণনযোগ্য Noun-এ), এবং Zero Article (Ø — যখন ব্যাকরণগতভাবে কোনো আর্টিকেল বসে না)।",
      },
      table: {
        caption: {
          en: "How Countability & Specificity Choose the Article",
          bn: "গণনযোগ্যতা ও নির্দিষ্টতা অনুযায়ী আর্টিকেল নির্বাচন",
        },
        headers: [
          { en: "Noun Type", bn: "Noun-এর ধরন" },
          { en: "Non-Specific / General", bn: "অনির্দিষ্ট / সাধারণ অর্থে" },
          { en: "Specific / Known", bn: "নির্দিষ্ট / পরিচিত অর্থে" },
        ],
        rows: [
          [
            { en: "Singular Countable", bn: "একবচন Countable" },
            "a / an  (a book, an apple)",
            "the  (the book on your desk)",
          ],
          [
            { en: "Plural Countable", bn: "বহুবচন Countable" },
            "Zero Article Ø  (Books are useful.)",
            "the  (the books you lent me)",
          ],
          [
            { en: "Uncountable", bn: "Uncountable (অগণনযোগ্য)" },
            "Zero Article Ø  (Water is essential.)",
            "the  (the water in this bottle)",
          ],
        ],
      },
      note: {
        en: "Pronunciation of 'the': Pronounce it /ðə/ ('দ্য') before a CONSONANT sound (the book, the university) and /ðiː/ ('দি') before a VOWEL sound (the apple, the hour, the end)—or when stressing 'the one and only' ('He is THE expert').",
        bn: "'The'-এর উচ্চারণ: ব্যঞ্জনধ্বনির আগে 'দ্য' (the pen, the university) এবং স্বরধ্বনির আগে 'দি' (the orange, the hour, the end) উচ্চারিত হয়। বিশেষ জোর দিতেও 'দি' বলা হয়।",
      },
    },
    {
      id: "indefinite-articles-sound-and-uses",
      heading: {
        en: "2. Indefinite Articles (a / an): Sound Rules, Acronyms & Core Uses",
        bn: "২. Indefinite Article (a / an): ধ্বনি-নিয়ম, সংক্ষিপ্ত রূপ ও প্রধান ব্যবহার",
      },
      body: {
        en: "Choosing between 'a' and 'an' depends 100% on the OPENING SOUND of the very next word—NEVER its spelling. Remember: the word directly after 'a/an' might be an adjective or adverb ('an honest boy', 'a very old tree'), so always check the sound of that immediate word.",
        bn: "'a' নাকি 'an' বসবে তা সম্পূর্ণভাবে ঠিক পরের শব্দটির প্রথম 'উচ্চারণ' (ধ্বনি)-এর ওপর নির্ভর করে—বানানের ওপর নয়। মনে রাখবেন, আর্টিকেলের ঠিক পরে Adjective বা Adverb থাকলে সেই শব্দটির প্রথম ধ্বনি অনুযায়ী 'a/an' বসবে।",
      },
      formula: "a + Consonant SOUND  |  an + Vowel SOUND (a, e, i, o, u sound)  —  ONLY before Singular Countable Nouns",
      table: {
        caption: {
          en: "Every Tricky Sound & Acronym Pattern for a / an",
          bn: "a ও an-এর সকল ব্যতিক্রমী ধ্বনি ও সংক্ষিপ্ত শব্দের তালিকা",
        },
        headers: [
          { en: "Pattern", bn: "ধরন" },
          { en: "Takes 'a' (Consonant Sound)", bn: "'a' বসে (ব্যঞ্জনধ্বনি)" },
          { en: "Takes 'an' (Vowel Sound)", bn: "'an' বসে (স্বরধ্বনি)" },
        ],
        rows: [
          [
            { en: "Normal Words", bn: "সাধারণ শব্দ" },
            "a pen, a river, a house, a yellow shirt, a window",
            "an egg, an umbrella, an orange, an idea, an Indian",
          ],
          [
            { en: "U / Eu / Ew (/juː/ vs /ʌ/)", bn: "U / Eu / Ew উচ্চারণ" },
            "a university, a unit, a union, a useful tool, a European, a ewe, a unique plan ('ইউ' ধ্বনি)",
            "an umbrella, an uncle, an urgent email, an ugly bug ('আ' ধ্বনি)",
          ],
          [
            { en: "O (/w/ vs /ɒ/)", bn: "O উচ্চারণ" },
            "a one-rupee note, a one-eyed man, a one-way street ('ওয়া' ধ্বনি)",
            "an owl, an onion, an open window, an ox ('অ/ও' ধ্বনি)",
          ],
          [
            { en: "Silent vs. Pronounced 'H'", bn: "অনুচ্চারিত বনাম উচ্চারিত 'H'" },
            "a hotel, a house, a horse, a historical novel, a hero ('হ' উচ্চারিত)",
            "an hour, an honest man, an honour, an heir, an honorary degree ('হ' অনুচ্চারিত)",
          ],
          [
            { en: "Acronyms & Letters", bn: "সংক্ষিপ্ত শব্দ (Acronyms)" },
            "a B.A., a B.Sc., a PhD, a UFO, a UNICEF project, a VIP, a UNESCO site",
            "an M.A. ('এম'), an MBA, an MP, an MLA, an FIR ('এফ'), an LLB ('এল'), an X-ray ('এক্স'), an SMS ('এস'), an NGO ('এন'), an HTML file ('এইচ')",
          ],
        ],
      },
      examples: [
        { en: "1. First mention (unknown to listener): I saw a stray puppy near the gate.", bn: "প্রথমবার কোনো অনির্দিষ্ট জিনিসের উল্লেখ করতে।" },
        { en: "2. Professions, roles & beliefs: She is an architect. / He is a teacher.", bn: "পেশা, পরিচয় বা ধর্মীয়/জাতীয় পরিচয় বোঝাতে (ইংরেজিতে 'a/an' আবশ্যিক)।" },
        { en: "3. Rate, speed, price & frequency (= per): 60 kilometers an hour · ₹80 a kilo · twice a week.", bn: "হার, গতি, দাম বা পর্যায়ক্রমিক সময় ('প্রতি') বোঝাতে।" },
        { en: "4. Whole class (singular generic): A cow is a useful animal. / An eagle flies high.", bn: "একবচন Noun দিয়ে পুরো জাতিকে বোঝাতে।" },
        { en: "5. Exclamations with What / Such + singular countable: What a lovely morning! / Such an inspiring speech!", bn: "বিস্ময়সূচক বাক্যে What বা Such-এর পরে একবচন গণনযোগ্য Noun থাকলে।" },
        { en: "6. Unknown person (= a certain): A Mr. Bose called while you were away.", bn: "অপরিচিত কোনো ব্যক্তির নামের আগে ('কোনো এক মিস্টার বোস')।" },
        { en: "7. Fixed everyday phrases: in a hurry · make a noise · tell a lie · have a headache / a cold · take a rest · in a temper · a hundred / a thousand / a dozen.", bn: "নির্দিষ্ট প্রচলিত শব্দজোটে: in a hurry, make a noise, tell a lie, have a headache।" },
      ],
      comparisons: [
        {
          incorrect: "My sister is engineer, and she drives at 70 km per an hour.",
          correct: "My sister is an engineer, and she drives at 70 km an hour (or: per hour).",
          explanation: {
            en: "Always place 'a/an' before singular job titles ('an engineer'), and never combine 'per' with 'a/an' (use either 'an hour' OR 'per hour').",
            bn: "পেশার নামের আগে অবশ্যই 'a/an' বসে ('an engineer'), এবং 'per' ও 'a/an' একসাথে বসে না।",
          },
        },
        {
          incorrect: "What a nice weather! / He gave me an useful advice.",
          correct: "What nice weather! / He gave me useful advice (or: a useful piece of advice).",
          explanation: {
            en: "'Weather' and 'advice' are uncountable—never place 'a/an' directly before them (and 'useful' starts with a /j/ sound anyway!).",
            bn: "'Weather' ও 'advice' Uncountable Noun, তাই এদের আগে সরাসরি 'a/an' বসে না।",
          },
        },
      ],
    },
    {
      id: "definite-article-rules",
      heading: {
        en: "3. The Definite Article ('the'): All Core Functional Rules",
        bn: "৩. Definite Article ('the') ব্যবহারের সকল প্রধান নিয়ম",
      },
      body: {
        en: "Use 'the' whenever the listener or reader can pinpoint WHICH exact person, thing, or group you mean—either from earlier mention, shared surroundings, modifiers following the noun, or fixed grammatical structures.",
        bn: "বক্তা ও শ্রোতা উভয়েই যখন নির্দিষ্ট কোনো ব্যক্তি, বস্তু বা শ্রেণিকে চিনতে পারে—অথবা ব্যাকরণের নির্দিষ্ট গঠন থাকে—তখন 'the' বসে।",
      },
      table: {
        caption: {
          en: "10 Essential Rules for Using 'The'",
          bn: "'The' ব্যবহারের ১০টি মূল নিয়ম",
        },
        headers: [
          { en: "Rule", bn: "নিয়ম" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Second Mention or Immediate Context", bn: "১. পুনরায় উল্লেখ বা পরিচিত পরিবেশ" },
            "I bought a notebook. The notebook has dotted pages. · Please close the window.",
          ],
          [
            { en: "2. Specified by a Phrase / Clause ('of...', 'that...')", bn: "২. পরে Phrase বা Clause দিয়ে নির্দিষ্ট করলে" },
            "The water in this glass is cold. · The honesty of that child moved us. · The book that you lent me is brilliant.",
          ],
          [
            { en: "3. Unique Celestial & World Objects", bn: "৩. মহাবিশ্বের একক বস্তু ও দিক" },
            "the sun, the moon, the sky, the earth, the equator, the universe, the North Pole, the internet, the east / the west",
          ],
          [
            { en: "4. Superlatives, Ordinals & 'Same / Only'", bn: "৪. Superlative, ক্রমবাচক সংখ্যা ও Same/Only" },
            "the fastest train · the best plan · the first chapter · the last bus · the same street · the only witness",
          ],
          [
            { en: "5. Special Comparative Patterns", bn: "৫. তুলনার দুটি বিশেষ গঠন" },
            "Parallel: The harder you work, the luckier you get. · Out of TWO: Riya is the taller of the two sisters.",
          ],
          [
            { en: "6. 'The' + Adjective = Entire Class (PLURAL Verb)", bn: "৬. 'The' + Adjective = পুরো শ্রেণি (বহুবচন Verb)" },
            "The rich should support the poor. · The elderly deserve respect. · The injured were taken to hospital.",
          ],
          [
            { en: "7. Singular Noun Representing a Whole Species", bn: "৭. একবচন Noun দিয়ে পুরো প্রজাতি" },
            "The tiger is an endangered species. · The rose is the sweetest of flowers. (Exception: 'Man' and 'Woman' as humankind take NO 'the': 'Man is mortal.')",
          ],
          [
            { en: "8. Musical Instruments & Inventions", bn: "৮. বাদ্যযন্ত্র বাজানো ও আবিষ্কার" },
            "She plays the sitar / the guitar / the piano. · Who invented the telephone? (Buying one as an object uses 'a': 'He bought a guitar.')",
          ],
          [
            { en: "9. Spoken Dates, Decades & Body Parts (after prep.)", bn: "৯. তারিখ, দশক ও অঙ্গপ্রত্যঙ্গ (Preposition-এর পরে)" },
            "on the 15th of August · in the 1990s · The ball hit him on the shoulder. · She caught him by the arm.",
          ],
          [
            { en: "10. Unique Public Titles & Abstract Force", bn: "১০. একক পদবি ও ভাবার্থে Common Noun" },
            "the Prime Minister, the Chief Justice, the Principal · The mother (= motherly love) rose in her.",
          ],
        ],
      },
    },
    {
      id: "geography-and-proper-nouns",
      heading: {
        en: "4. Geography & Proper Nouns: Exact 'The' vs. No-'The' Matrix",
        bn: "৪. ভৌগোলিক ও নির্দিষ্ট নাম: কোথায় 'The' বসে আর কোথায় বসে না",
      },
      body: {
        en: "Proper nouns usually take NO article, yet dozens of geographic and institutional names REQUIRE 'the'. Memorizing this clean side-by-side contrast eliminates 90% of article mistakes in exams and formal writing.",
        bn: "সাধারণত Proper Noun-এর আগে 'the' বসে না, কিন্তু নির্দিষ্ট কিছু ভৌগোলিক ও সাংস্কৃতিক নামের আগে 'the' বসা বাধ্যতামূলক। নিচের পাশাপাশি তুলনাটি মনে রাখলে ৯০% ভুল দূর হয়ে যাবে।",
      },
      table: {
        caption: {
          en: "Side-by-Side Proper Noun & Geography Guide",
          bn: "Proper Noun-এ 'The' বনাম Zero Article-এর তুলনামূলক ছক",
        },
        headers: [
          { en: "Category", bn: "বিষয়" },
          { en: "USE 'the'", bn: "'the' বসবে" },
          { en: "DO NOT Use 'the' (Ø)", bn: "'the' বসবে না (Ø)" },
        ],
        rows: [
          [
            { en: "Water Bodies", bn: "জলরাশি" },
            "Rivers, oceans, seas, canals, gulfs, bays: the Ganges, the Hooghly, the Indian Ocean, the Bay of Bengal, the Suez Canal",
            "Single lakes (unless plural): Lake Chilika, Dal Lake, Lake Superior (Plural group takes 'the': the Great Lakes)",
          ],
          [
            { en: "Mountains & Islands", bn: "পর্বত ও দ্বীপ" },
            "Mountain RANGES & Island GROUPS: the Himalayas, the Alps, the Western Ghats, the Andamans, the Maldives",
            "SINGLE peaks & SINGLE islands: Mount Everest, Kanchenjunga, Sri Lanka, Java, Sicily",
          ],
          [
            { en: "Deserts & Regions", bn: "মরুভূমি ও অঞ্চল" },
            "Deserts & compass/plural regions: the Sahara, the Thar Desert, the Sundarbans, the Punjab, the Deccan, the Middle East",
            "Continents, normal countries, states & cities: Asia, India, West Bengal, Kolkata, Paschim Medinipur",
          ],
          [
            { en: "Countries", bn: "দেশের নাম" },
            "Plural names or words like Republic/Kingdom/States/Emirates: the USA, the UK, the UAE, the Netherlands, the Philippines, the Czech Republic",
            "All standard singular country names: India, Bangladesh, Japan, France, Brazil, Australia",
          ],
          [
            { en: "Buildings, Streets & Transit", bn: "স্থাপনা, রাস্তা ও স্টেশন" },
            "Monuments, museums, hotels, cinemas, famous ships/trains: the Taj Mahal, the Victoria Memorial, the British Museum, the Titanic, the Rajdhani Express",
            "Streets, squares, parks, stations, airports, universities (Name + Univ): Park Street, Howrah Station, Dum Dum Airport, Oxford University (vs. 'the University of Calcutta')",
          ],
          [
            { en: "Publications, Books & History", bn: "পত্রিকা, গ্রন্থ ও ইতিহাস" },
            "Newspapers, sacred epics/scriptures, historical events: the Telegraph, the Hindu, the Gita, the Quran, the Bible, the Mahabharata, the French Revolution",
            "Most magazines & books with author's possessive: Time, Vogue, Tagore's Gitanjali, Shakespeare's Hamlet",
          ],
          [
            { en: "Languages vs. Nationalities", bn: "ভাষা বনাম জাতি" },
            "Nationality as a WHOLE people: the Indians, the Bengalis, the French, the Japanese · OR 'the + language + language': the English language",
            "Languages by themselves: Bengali, English, Hindi, Sanskrit ('She speaks English', NOT 'the English')",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "The Mount Everest is the highest peak in Himalayas, and he speaks the French.",
          correct: "Mount Everest is the highest peak in the Himalayas, and he speaks French.",
          explanation: {
            en: "Single peaks ('Mount Everest') and languages ('French') take NO 'the', while mountain ranges ('the Himalayas') REQUIRE 'the'.",
            bn: "একক পর্বতশৃঙ্গ ('Mount Everest') ও ভাষার নামের ('French') আগে 'the' বসে না, কিন্তু পর্বতমালার ('the Himalayas') আগে অবশ্যই 'the' বসে।",
          },
        },
      ],
    },
    {
      id: "zero-article-omissions",
      heading: {
        en: "5. The Zero Article (Ø): Where Articles MUST Be Omitted",
        bn: "৫. Zero Article (Ø): কোথায় আর্টিকেল বসা সম্পূর্ণ নিষিদ্ধ",
      },
      body: {
        en: "Adding an unnecessary 'the' or 'a' is just as wrong as leaving one out. Keep the Zero Article in these nine clear situations—and note the rare exceptions where an article returns.",
        bn: "অপ্রয়োজনে 'a/an/the' বসানোও ব্যাকরণগত ভুল। নিচের ৯টি ক্ষেত্রে কোনো আর্টিকেল বসে না (এবং কোন বিশেষ শর্তে আবার বসতে পারে তাও দেখে নিন):",
      },
      table: {
        caption: {
          en: "9 Core Rules for Omitting Articles (Zero Article)",
          bn: "আর্টিকেল না বসানোর ৯টি মূল নিয়ম",
        },
        headers: [
          { en: "Category", bn: "ক্ষেত্র" },
          { en: "Zero Article (Correct)", bn: "আর্টিকেল ছাড়া (সঠিক)" },
          { en: "When an Article Returns", bn: "কখন আবার আর্টিকেল বসে" },
        ],
        rows: [
          [
            { en: "1. General Plurals, Material & Abstract Nouns", bn: "১. সাধারণ বহুবচন, Material ও Abstract" },
            "Dogs are loyal. · Gold is expensive. · Honesty wins respect.",
            "When specified: The dogs in our lane bark. · The gold of this ring is pure.",
          ],
          [
            { en: "2. Meals", bn: "২. প্রতিদিনের খাবার" },
            "We had breakfast at 8. · Dinner is ready. · Come for lunch.",
            "With an adjective or specific event: We had a heavy breakfast. · The dinner hosted by Riya was superb.",
          ],
          [
            { en: "3. Games, Sports & Academic Subjects", bn: "৩. খেলাধুলা ও পাঠ্যবিষয়" },
            "They play cricket and chess. · Physics fascinates her.",
            "Only if specified: The physics of light is fascinating.",
          ],
          [
            { en: "4. Days, Months, Seasons & Festivals", bn: "৪. দিন, মাস, ঋতু ও উৎসব" },
            "on Monday · in October · Winter arrives early. · during Durga Puja / Diwali / Eid",
            "Specific past/future one: the winter of 2024 · a rainy Sunday",
          ],
          [
            { en: "5. Diseases", bn: "৫. রোগের নাম" },
            "malaria, typhoid, diabetes, cancer, cholera, fever",
            "Exceptions: a cold, a headache, a cough, the flu, the measles, the mumps, the plague",
          ],
          [
            { en: "6. Transport with 'by'", bn: "৬. 'by' যুক্ত যানবাহন" },
            "by bus, by train, by air, by sea, by bicycle, on foot",
            "Without 'by' (specific vehicle): take a bus · on the 7 a.m. train · in a taxi",
          ],
          [
            { en: "7. Unique Role after elect / appoint / make / crown", bn: "৭. elect / appoint / make-এর পরে একক পদ" },
            "They elected him captain. · She was appointed Principal. · He became president.",
            "Non-unique ordinary role: She became a doctor.",
          ],
          [
            { en: "8. After 'kind of / sort of / type of'", bn: "৮. 'kind of / sort of / type of'-এর পরে" },
            "What kind of book do you prefer? · That sort of behavior is rude.",
            "Informal spoken English sometimes slips in 'a', but formal/exam English omits it.",
          ],
          [
            { en: "9. Fixed Idiomatic Phrases & Relationships", bn: "৯. প্রচলিত বাগধারা ও নিকটাত্মীয়" },
            "at home, at night, at noon, at dawn, in danger, on duty, catch fire, set sail, lose heart, Father has arrived.",
            "Specified: in the night of the storm · at the home of my friend",
          ],
        ],
      },
    },
    {
      id: "institution-purpose-rule",
      heading: {
        en: "6. The Institution Purpose Rule (School, Hospital, Prison, Bed, Church)",
        bn: "৬. প্রতিষ্ঠানের মূল উদ্দেশ্য বনাম ভবন (School, Hospital, Prison, Bed)",
      },
      body: {
        en: "For public institutions—school, college, university, hospital, church, temple, mosque, prison, court, market, and bed—omitting 'the' signals you are going there for its PRIMARY purpose (studying, being treated, praying, sleeping). Adding 'the' signals you are visiting the BUILDING for another reason.",
        bn: "school, college, hospital, temple, church, prison, court, bed—এই শব্দগুলোর আগে 'the' না বসালে বোঝায় ব্যক্তিটি সেখানকার মূল উদ্দেশ্যে (পড়তে, চিকিৎসা নিতে, বন্দি হিসেবে, ঘুমাতে) যাচ্ছে। আর 'the' বসালে বোঝায় অন্য কোনো কাজে বা দেখা করতে ভবনটিতে যাচ্ছে।",
      },
      table: {
        caption: {
          en: "Primary Purpose (Zero Article) vs. Secondary Purpose ('The')",
          bn: "মূল উদ্দেশ্য (আর্টিকেল নেই) বনাম অন্য কাজ ('The' বসে)",
        },
        headers: [
          { en: "Place", bn: "স্থান" },
          { en: "Zero Article (Primary Purpose)", bn: "আর্টিকেল ছাড়া (মূল উদ্দেশ্য)" },
          { en: "With 'The' (Visiting / Building)", bn: "'The' সহ (ভবন / অন্য কাজে)" },
        ],
        rows: [
          ["school / college", "Aarav goes to school daily. (He is a student.)", "His father went to the school to meet the headmaster. (Visitor)"],
          ["hospital", "She was admitted to hospital last night. (Patient — UK; US uses 'the hospital')", "We went to the hospital to visit our uncle. (Visitors)"],
          ["prison / jail", "The thief was sent to prison. (Inmate)", "The lawyer went to the prison to interview his client. (Visitor)"],
          ["church / temple", "They go to temple every morning. (To pray)", "Tourists visited the temple to photograph its carvings. (Sightseeing)"],
          ["bed", "I usually go to bed at 11 p.m. (To sleep)", "Put the folded clothes on the bed. (Piece of furniture)"],
        ],
      },
    },
    {
      id: "position-and-repetition",
      heading: {
        en: "7. Special Positions & Repetition of Articles (Meaning Shifts)",
        bn: "৭. আর্টিকেলের বিশেষ অবস্থান এবং পুনরাবৃত্তিতে অর্থের পরিবর্তন",
      },
      body: {
        en: "Normally an article sits first before adjectives ('a very bright day'). However, two high-level placement structures invert this order—and repeating or omitting an article before a second noun completely changes whether you are talking about ONE entity or TWO.",
        bn: "সাধারণত আর্টিকেল Adjective-এর আগে বসে ('a nice day')। কিন্তু দুটি বিশেষ গঠনে আর্টিকেল পরে সরে যায়। আর 'and' দিয়ে যুক্ত দুটি Noun-এর আগে আর্টিকেল একবার নাকি দুবার বসছে, তা ঠিক করে ব্যক্তি বা বস্তু একজন নাকি দুজন!",
      },
      formula: "all / both / half / such / what / quite / rather + a/an/the + Noun   ||   so / as / too / how + ADJECTIVE + a/an + Singular Noun",
      examples: [
        { en: "Predeterminers BEFORE article: half an hour · such a nice day · what an idea · all the students · both the sisters · quite a challenge.", bn: "আর্টিকেলের আগে বসে: half an hour, such a nice day, all the students, quite a challenge।" },
        { en: "so / as / too / how + Adj + a/an + Noun: It was too difficult a question. · He is as fine a coder as his mentor. · How bright a morning it is!", bn: "so/as/too/how-এর পরে আগে Adjective, তারপর a/an + Noun বসে: 'too big a risk' (ভুলেও 'a too big risk' নয়)।" },
      ],
      table: {
        caption: {
          en: "How Repeating an Article Changes Number & Verb Agreement",
          bn: "আর্টিকেল একবার বনাম দুবার বসলে অর্থ ও Verb-এর পরিবর্তন",
        },
        headers: [
          { en: "One Article (= ONE Person / Thing → Singular Verb)", bn: "একটি আর্টিকেল (= একজন/একটি → একবচন Verb)" },
          { en: "Two Articles (= TWO People / Things → Plural Verb)", bn: "দুটি আর্টিকেল (= দুজন/দুটি → বহুবচন Verb)" },
        ],
        rows: [
          [
            "The principal and secretary IS addressing the assembly. (1 person holding both posts)",
            "The principal and the secretary ARE addressing the assembly. (2 different people)",
          ],
          [
            "I saw a black and white cow. (1 cow with black-and-white patches)",
            "I saw a black and a white cow. (2 separate cows: one black, one white)",
          ],
          [
            "She is a better singer than dancer. (Comparing 2 skills of 1 person — no second 'a')",
            "He is a better mentor than a strict boss would be. (Comparing 2 different roles/people)",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "It was a too heavy box to lift, and the poet and novelist have arrived (referring to one single person).",
          correct: "It was too heavy a box to lift, and the poet and novelist has arrived (one person).",
          explanation: {
            en: "Use 'too + adj + a + noun' ('too heavy a box'). When one article covers two titles for one person ('the poet and novelist'), use a singular verb ('has').",
            bn: "'too + adj + a + noun' ('too heavy a box') সঠিক গঠন। আর একটি 'the' দিয়ে একই ব্যক্তির দুটি পরিচয় বোঝালে একবচন Verb ('has') বসে।",
          },
        },
      ],
    },
  ],
  drill: [
    {
      id: "l08-q1",
      prompt: {
        en: "Choose the correct sequence of articles: 'She is ___ MBA from ___ European university and waited ___ hour for ___ one-way ticket.'",
        bn: "সঠিক আর্টিকেল ক্রমটি বেছে নিন: 'She is ___ MBA from ___ European university and waited ___ hour for ___ one-way ticket.'",
      },
      options: [
        "a / an / a / an",
        "an / a / an / a",
        "an / an / an / a",
        "a / a / an / a",
      ],
      correctIndex: 1,
      explanation: {
        en: "'MBA' (/em/) and 'hour' (/aʊər/) begin with vowel sounds → 'an'. 'European' (/j/) and 'one-way' (/w/) begin with consonant sounds → 'a'.",
        bn: "'MBA' ('এম') ও 'hour' ('আওয়ার') স্বরধ্বনি হওয়ায় 'an', আর 'European' ('ইউ') ও 'one-way' ('ওয়া') ব্যঞ্জনধ্বনি হওয়ায় 'a' বসবে।",
      },
    },
    {
      id: "l08-q2",
      prompt: {
        en: "Fill in the blanks: '___ Ganges originates in ___ Himalayas and flows into ___ Bay of Bengal.'",
        bn: "শূন্যস্থান পূরণ করুন: '___ Ganges originates in ___ Himalayas and flows into ___ Bay of Bengal.'",
      },
      options: [
        "Ø / the / the",
        "The / Ø / the",
        "The / the / the",
        "The / the / Ø",
      ],
      correctIndex: 2,
      explanation: {
        en: "Rivers ('the Ganges'), mountain ranges ('the Himalayas'), and bays/gulfs ('the Bay of Bengal') all require 'the'.",
        bn: "নদী, পর্বতমালা ও উপসাগর—তিনটির নামেই 'the' বসে।",
      },
    },
    {
      id: "l08-q3",
      prompt: {
        en: "Which sentence uses geographic and language articles with zero mistakes?",
        bn: "ভৌগোলিক ও ভাষার নামের আর্টিকেলের সঠিক ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "The Mount Everest lies between the Nepal and the Tibet.",
        "She lives in the Netherlands and speaks fluent Bengali.",
        "He flew from the India to the United Kingdom via the Asia.",
        "The Lake Superior is located in the North America.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Plural country names ('the Netherlands') take 'the', while languages ('Bengali'), single peaks, single lakes, continents, and normal countries take no article.",
        bn: "বহুবচন দেশের নাম ('the Netherlands')-এ 'the' বসে এবং ভাষার নামের ('Bengali') আগে কোনো আর্টিকেল বসে না।",
      },
    },
    {
      id: "l08-q4",
      prompt: {
        en: "Choose the sentence meaning 'Two DIFFERENT people have arrived':",
        bn: "কোন বাক্যটির অর্থ 'দুজন ভিন্ন ব্যক্তি এসে পৌঁছেছেন'?",
      },
      options: [
        "The founder and CEO has arrived.",
        "The founder and CEO have arrived.",
        "The founder and the CEO have arrived.",
        "The founder and the CEO has arrived.",
      ],
      correctIndex: 2,
      explanation: {
        en: "Repeating 'the' before both nouns signals two distinct individuals and requires the plural verb 'have'.",
        bn: "উভয় পদের আগে 'the' বসালে দুজন আলাদা ব্যক্তি বোঝায় এবং বহুবচন Verb ('have') বসে।",
      },
    },
    {
      id: "l08-q5",
      prompt: {
        en: "Select the correct sentence for a parent VISITING a school (not attending as a student):",
        bn: "একজন অভিভাবক ছাত্র হিসেবে নয়, বরং দেখা করতে স্কুলে যাচ্ছেন—এর সঠিক ইংরেজি কোনটি?",
      },
      options: [
        "Mrs. Sen went to school to speak with the librarian.",
        "Mrs. Sen went to the school to speak with the librarian.",
        "Mrs. Sen went to a school for speak with librarian.",
        "Mrs. Sen went school to speak with the librarian.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Visiting an institution for a secondary purpose (not as a pupil) requires 'the' ('went to the school').",
        bn: "পড়াশোনার মূল উদ্দেশ্য ছাড়া অন্য কাজে বা দেখা করতে গেলে 'the school' ব্যবহার করতে হয়।",
      },
    },
    {
      id: "l08-q6",
      prompt: {
        en: "Which sentence places the article in the right position with 'too'?",
        bn: "'Too'-এর সাথে আর্টিকেলের সঠিক অবস্থান কোন বাক্যটিতে আছে?",
      },
      options: [
        "That is a too risky offer to accept.",
        "That is too risky an offer to accept.",
        "That is too a risky offer to accept.",
        "That is an offer too risky a to accept.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Follow the pattern: so / as / too / how + Adjective + a/an + Singular Noun ('too risky an offer').",
        bn: "সঠিক গঠন হলো: too + Adjective + a/an + Singular Noun ('too risky an offer')।",
      },
    },
    {
      id: "l08-q7",
      prompt: {
        en: "Fill in the blanks: '___ rich are not always happier than ___ poor, and ___ honesty is priceless.'",
        bn: "শূন্যস্থান পূরণ করুন: '___ rich are not always happier than ___ poor, and ___ honesty is priceless.'",
      },
      options: [
        "The / the / the",
        "Ø / Ø / Ø",
        "The / the / Ø",
        "A / a / Ø",
      ],
      correctIndex: 2,
      explanation: {
        en: "'The + adjective' represents a whole class ('The rich', 'the poor'), whereas general abstract nouns ('honesty') take the Zero Article.",
        bn: "পুরো শ্রেণি বোঝাতে 'The rich' ও 'the poor' বসে, কিন্তু সাধারণ Abstract Noun ('honesty')-এর আগে কোনো আর্টিকেল বসে না।",
      },
    },
    {
      id: "l08-q8",
      prompt: {
        en: "Choose the correct sentence using the comparative 'of the two':",
        bn: "'Of the two' যুক্ত তুলনামূলক বাক্যে আর্টিকেলের সঠিক ব্যবহার কোনটি?",
      },
      options: [
        "Riya is taller of the two sisters.",
        "Riya is the taller of the two sisters.",
        "Riya is the tallest of the two sisters.",
        "Riya is a taller of two sisters.",
      ],
      correctIndex: 1,
      explanation: {
        en: "When comparing strictly two items with 'of the two', use 'the + comparative' ('the taller of the two').",
        bn: "দুটির মধ্যে তুলনায় 'of the two' থাকলে Comparative-এর আগে অবশ্যই 'the' বসে ('the taller of the two')।",
      },
    },
    {
      id: "l08-q9",
      prompt: {
        en: "Which sentence omits articles properly?",
        bn: "নিচের কোন বাক্যটিতে Zero Article-এর নিয়ম সম্পূর্ণ সঠিকভাবে মানা হয়েছে?",
      },
      options: [
        "They elected her the captain after the lunch.",
        "They elected her captain after lunch.",
        "They elected her a captain after a lunch.",
        "They elected her captain after the dinner daily.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Unique roles after 'elect/appoint' ('elected her captain') and general daily meals ('after lunch') take the Zero Article.",
        bn: "'Elect'-এর পরে একক পদ ('captain') এবং সাধারণ খাবারের নাম ('lunch')-এর আগে কোনো আর্টিকেল বসে না।",
      },
    },
    {
      id: "l08-q10",
      prompt: {
        en: "How is 'the' pronounced in 'the umbrella' vs. 'the uniform'?",
        bn: "'The umbrella' এবং 'the uniform'-এ 'the'-এর সঠিক উচ্চারণ যথাক্রমে কী?",
      },
      options: [
        "/ðə/ ('দ্য') in both",
        "/ðiː/ ('দি') in both",
        "/ðiː/ ('দি') in 'the umbrella' and /ðə/ ('দ্য') in 'the uniform'",
        "/ðə/ ('দ্য') in 'the umbrella' and /ðiː/ ('দি') in 'the uniform'",
      ],
      correctIndex: 2,
      explanation: {
        en: "'Umbrella' opens with vowel sound /ʌ/ → /ðiː/ ('দি'); 'uniform' opens with consonant sound /j/ → /ðə/ ('দ্য').",
        bn: "'Umbrella' ('আ') স্বরধ্বনি তাই 'দি', আর 'uniform' ('ইউ') ব্যঞ্জনধ্বনি তাই 'দ্য' উচ্চারিত হয়।",
      },
    },
  ],
};
