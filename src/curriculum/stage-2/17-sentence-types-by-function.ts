import { LessonContent } from "../types";

export const lesson17: LessonContent = {
  number: "17",
  slug: "sentence-types-by-function",
  stage: "stage-2",
  cefr: "A1–B1",
  readTime: "22 min read",
  title: {
    en: "Sentence Types by Function & Mood Intro",
    bn: "অর্থ ও উদ্দেশ্য অনুসারে ৫ প্রকার বাক্য এবং Mood-এর পরিচিতি",
  },
  subtitle: {
    en: "Master all five functional types of English sentences—Assertive, Interrogative, Imperative (including Let/Let's), Optative, and Exclamatory (What vs. How)—plus Form vs. Function and Grammatical Mood.",
    bn: "অর্থ ও উদ্দেশ্য অনুসারে ৫ প্রকার ইংরেজি বাক্য সম্পূর্ণ শিখুন—Assertive, Interrogative, Imperative ('Let' ও 'Let's'-সহ), Optative ও Exclamatory ('What' বনাম 'How')—এবং বাক্যের গঠন বনাম ভাব ও Mood-এর প্রাথমিক ধারণা।",
  },
  sections: [
    {
      id: "five-sentence-types-overview",
      heading: {
        en: "1. Master Map: The 5 Sentence Types by Function (Meaning)",
        bn: "১. এক নজরে অর্থ ও উদ্দেশ্য অনুসারে ৫ প্রকার বাক্য",
      },
      body: {
        en: "English classifies sentences in two completely different ways: by STRUCTURE (Simple, Complex, Compound — Stage 5) and by FUNCTION/MEANING (what job the sentence performs — this lesson). Traditional grammar divides sentences by function into FIVE clear types, each with its own structure and end punctuation.",
        bn: "ইংরেজিতে বাক্যকে দুটি ভিন্ন দিক থেকে ভাগ করা হয়: গঠন অনুসারে (Simple, Complex, Compound — Stage 5) এবং অর্থ বা উদ্দেশ্য অনুসারে (এই পাঠ)। প্রথাগত গ্রামারে অর্থ ও উদ্দেশ্য অনুযায়ী বাক্য ৫ প্রকার, যাদের প্রত্যেকের আলাদা গঠন ও বিরামচিহ্ন আছে।",
      },
      table: {
        caption: {
          en: "All 5 Functional Types of English Sentences",
          bn: "অর্থ অনুসারে ৫ প্রকার ইংরেজি বাক্যের তুলনামূলক ছক",
        },
        headers: [
          { en: "Type", bn: "প্রকারভেদ" },
          { en: "Purpose / Function", bn: "উদ্দেশ্য / কাজ" },
          { en: "End Punctuation", bn: "শেষের বিরামচিহ্ন" },
          { en: "Example", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Assertive (Declarative)", bn: "১. বর্ণনামূলক বাক্য" },
            { en: "States a fact, opinion, habit, or information (Affirmative or Negative)", bn: "কোনো তথ্য, ঘটনা, মতামত বা বিবৃতি প্রকাশ করে" },
            ". (Period / Full stop)",
            "The sun rises in the east. · She did not miss the train.",
          ],
          [
            { en: "2. Interrogative", bn: "২. প্রশ্নবোধক বাক্য" },
            { en: "Asks a direct question to seek information or confirmation", bn: "কোনো তথ্য জানতে বা নিশ্চিত হতে প্রশ্ন করে" },
            "? (Question mark)",
            "Are you ready? · Where does Riya live?",
          ],
          [
            { en: "3. Imperative", bn: "৩. অনুজ্ঞাসূচক বাক্য" },
            { en: "Gives a command, request, advice, instruction, warning, or proposal", bn: "আদেশ, অনুরোধ, উপদেশ, নিষেধ বা প্রস্তাব বোঝায়" },
            ". (or ! for strong command)",
            "Open your notebook. · Please wait here. · Let's start!",
          ],
          [
            { en: "4. Optative", bn: "৪. ইচ্ছা বা প্রার্থনাসূচক বাক্য" },
            { en: "Expresses a prayer, blessing, wish, hope, or curse", bn: "মনের ইচ্ছা, আশীর্বাদ, প্রার্থনা বা অভিশাপ প্রকাশ করে" },
            ". (or ! for strong wish)",
            "May you succeed in life! · Long live our friendship!",
          ],
          [
            { en: "5. Exclamatory", bn: "৫. বিস্ময়সূচক বাক্য" },
            { en: "Expresses sudden strong emotion (joy, sorrow, surprise, admiration)", bn: "হঠাৎ তীব্র আনন্দ, দুঃখ, বিস্ময় বা প্রশংসা প্রকাশ করে" },
            "! (Exclamation mark)",
            "What a clear explanation! · How quickly time flies!",
          ],
        ],
      },
      note: {
        en: "Traditional 5-Type vs. Modern 4-Type Note: In modern Western linguistics (Cambridge/Oxford), Optative sentences are folded into Exclamatory or Subjunctive clauses, leaving 4 primary clause types (Declarative, Interrogative, Imperative, Exclamative). In Indian, Bangladeshi, and traditional grammar (including Narration/Voice exams), all 5 types are taught separately—so mastering all 5 prepares you for every system.",
        bn: "নোট: আধুনিক পশ্চিমা ব্যাকরণে Optative বাক্যকে আলাদা না ধরে ৪ প্রকার ধরা হয়, কিন্তু প্রথাগত ও ভারতীয়/বাংলাদেশি পাঠ্যক্রমে (বিশেষ করে Narration পরিবর্তনে) ৫ প্রকার বাক্যই আলাদাভাবে অত্যন্ত গুরুত্বপূর্ণ।",
      },
    },
    {
      id: "assertive-and-interrogative",
      heading: {
        en: "2. Assertive (Declarative) & Interrogative Sentences",
        bn: "২. Assertive (বর্ণনামূলক) ও Interrogative (প্রশ্নবোধক) বাক্য",
      },
      body: {
        en: "Assertive (Declarative) sentences are the default workhorse of English. They follow standard S + V order and come in two halves: Affirmative (positive statement) and Negative (denying a statement using 'not', 'never', 'no', 'nobody', 'hardly'). Interrogative sentences invert Auxiliary + Subject to ask four main kinds of questions (covered in full operational detail in Lesson 18).",
        bn: "Assertive বাক্য সাধারণ S + V ক্রমে চলে এবং দুই ভাগে বিভক্ত: Affirmative (হ্যাঁ-বাচক) ও Negative (না-বাচক)। আর Interrogative বাক্যে Auxiliary Verb-কে Subject-এর আগে এনে চার ধরনের প্রশ্ন করা হয় (যার পূর্ণ অনুশীলন পাঠ ১৮-এ রয়েছে)।",
      },
      table: {
        caption: {
          en: "Sub-Types of Assertive & Interrogative Sentences",
          bn: "Assertive ও Interrogative বাক্যের উপবিভাগসমূহ",
        },
        headers: [
          { en: "Category", bn: "শ্রেণি" },
          { en: "Sub-Type", bn: "উপ-ধরন" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "Assertive", bn: "বর্ণনামূলক" },
            { en: "Affirmative (Positive)", bn: "হ্যাঁ-বাচক" },
            "West Bengal has rich literary heritage. · I do appreciate your effort.",
          ],
          [
            { en: "Assertive", bn: "বর্ণনামূলক" },
            { en: "Negative", bn: "না-বাচক" },
            "He does not drink tea. · Nobody arrived late. · She has never been to Sikkim.",
          ],
          [
            { en: "Interrogative", bn: "প্রশ্নবোধক" },
            { en: "1. Yes / No Question (Polar)", bn: "১. হ্যাঁ/না প্রশ্ন" },
            "Did the parcel arrive? · Is this seat taken? · Have you read Byomkesh?",
          ],
          [
            { en: "Interrogative", bn: "প্রশ্নবোধক" },
            { en: "2. Wh- Question (Open)", bn: "২. Wh- প্রশ্ন" },
            "Who designed this bridge? · Why did the server restart? · How far is Kharagpur?",
          ],
          [
            { en: "Interrogative", bn: "প্রশ্নবোধক" },
            { en: "3. Alternative (Choice) Question", bn: "৩. বিকল্প প্রশ্ন ('or')" },
            "Would you like tea or coffee? · Should we walk or take the bus?",
          ],
          [
            { en: "Interrogative", bn: "প্রশ্নবোধক" },
            { en: "4. Tag Question (Confirmation)", bn: "৪. কোয়েশ্চন ট্যাগ" },
            "You finished the draft, didn't you? · It's breezy today, isn't it?",
          ],
        ],
      },
    },
    {
      id: "imperative-sentences-complete",
      heading: {
        en: "3. Imperative Sentences: Commands, Requests, Advice & All 'Let' Patterns",
        bn: "৩. Imperative (অনুজ্ঞাসূচক) বাক্য এবং 'Let' ও 'Let's'-এর সম্পূর্ণ ব্যবহার",
      },
      body: {
        en: "Imperative sentences ALWAYS begin with the bare Base Verb (V1)—NEVER V2, V-s, or 'to + V1'—because the subject '(You)' is understood and omitted. Even the verb 'be' uses its base form ('Be quiet!', 'Don't be afraid!'). Notice also how 'Let' creates 1st-person and 3rd-person imperatives (suggestions and permission).",
        bn: "Imperative বাক্য সবসময় মূল ক্রিয়ার Base রূপ (V1) দিয়ে শুরু হয় (এমনকি 'Be'-এর ক্ষেত্রেও 'Be honest!', 'Don't be late!'), কারণ এখানে কর্তা 'You' উহ্য থাকে। আর 1st ও 3rd Person-এ প্রস্তাব বা অনুমতি বোঝাতে 'Let' ব্যবহৃত হয়।",
      },
      formula: "Positive: (Please / Always / Do) + V1 + ...   |   Negative: Don't / Never + V1 + ...   |   1st/3rd Person: Let + Object Pronoun + V1 + ...",
      table: {
        caption: {
          en: "All 7 Patterns of Imperative Sentences",
          bn: "Imperative বাক্যের ৭টি সম্পূর্ণ ধরন",
        },
        headers: [
          { en: "Pattern", bn: "ধরন" },
          { en: "Structure", bn: "গঠন" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Direct Command / Instruction", bn: "১. সরাসরি আদেশ বা নির্দেশ" },
            "V1 + Object / Complement",
            "Close the window. · Mix two spoons of sugar. · Be silent!",
          ],
          [
            { en: "2. Polite Request", bn: "২. বিনয়ী অনুরোধ" },
            "Please / Kindly + V1 (or '..., please.')",
            "Please pass the salt. · Kindly review the attached invoice.",
          ],
          [
            { en: "3. Advice / Warning", bn: "৩. উপদেশ বা সতর্কতা" },
            "Always / Never + V1  |  Watch out!",
            "Always back up your code. · Never judge a book by its cover. · Mind the gap!",
          ],
          [
            { en: "4. Negative Prohibition", bn: "৪. নিষেধাজ্ঞা" },
            "Do not (Don't) + V1 (even with 'be'!)",
            "Don't touch the wet paint. · Don't be discouraged by one setback.",
          ],
          [
            { en: "5. Emphatic / Warm Invitation", bn: "৫. আন্তরিক অনুরোধ বা জোরপ্রদান" },
            "Do + V1",
            "Do come in! · Do have another cup of tea! · Do be careful on the stairs.",
          ],
          [
            { en: "6. Named / Contrastive Subject", bn: "৬. নির্দিষ্ট ব্যক্তিকে সম্বোধন বা জোর" },
            "You + V1 / Somebody + V1 / Name, V1",
            "You wait here while I fetch the keys! · Somebody open the gate! · Kabir, check the cable.",
          ],
          [
            { en: "7. 'Let' — Suggestion vs. Permission", bn: "৭. 'Let' — প্রস্তাব বনাম অনুমতি" },
            "Let's (Let us) + V1 (Proposal)  ||  Let + me/him/her/them + V1 (Permission)",
            "Proposal: Let's take a short break. / Negative: Let's not waste time. (or: Don't let's — dated UK)  ||  Permission: Let him speak. / Let me help you. / Negative: Don't let them enter.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Let's to go for a walk, and let he finish his explanation.",
          correct: "Let's go for a walk, and let him finish his explanation.",
          explanation: {
            en: "'Let' ALWAYS takes an OBJECT pronoun ('him', 'her', 'us', 'them', 'me') followed by a BARE infinitive (V1 without 'to').",
            bn: "'Let'-এর পরে সবসময় Object Pronoun ('him', 'her', 'us', 'me') এবং 'to' ছাড়া মূল Verb (V1) বসে।",
          },
        },
        {
          incorrect: "No be afraid! / Don't afraid!",
          correct: "Don't be afraid!",
          explanation: {
            en: "'Afraid' is an adjective, not a verb—you MUST include the base verb 'be' after 'Don't' ('Don't be afraid / late / angry').",
            bn: "'Afraid' একটি Adjective, Verb নয়—তাই 'Don't'-এর পরে অবশ্যই 'be' বসাতে হবে ('Don't be afraid')।",
          },
        },
      ],
    },
    {
      id: "optative-sentences-complete",
      heading: {
        en: "4. Optative Sentences: Wishes, Prayers, Blessings & Curses",
        bn: "৪. Optative (ইচ্ছা ও প্রার্থনাসূচক) বাক্যের সম্পূর্ণ নিয়ম",
      },
      body: {
        en: "An Optative sentence expresses a heartfelt wish, blessing, prayer, or curse. Notice an unusual grammar rule: inside an Optative sentence, the verb NEVER takes third-person '-s' even with a singular subject like 'God' or 'the king' ('God bless you!', 'Long live the republic!')—because it uses the Base Subjunctive form!",
        bn: "মনের ইচ্ছা, আশীর্বাদ, প্রার্থনা বা অভিশাপ প্রকাশক বাক্যকে Optative Sentence বলে। এর একটি দারুণ নিয়ম মনে রাখুন: Subject একবচন ('God', 'our king') হলেও Optative বাক্যের Verb-এ কখনো '-s/-es' বসে না ('God bless you!', 'Long live the king!')—কারণ এখানে Subjunctive Base রূপ ব্যবহৃত হয়।",
      },
      formula: "May + Subject + Base Verb (V1) + ...!   ||   Long live + Subject!   ||   (May) God + Base Verb (V1) + ...!",
      table: {
        caption: {
          en: "All 5 Patterns of Optative Sentences",
          bn: "Optative বাক্যের ৫টি মূল গঠন",
        },
        headers: [
          { en: "Pattern", bn: "গঠন" },
          { en: "Examples", bn: "উদাহরণ" },
          { en: "Bengali Sense", bn: "বাংলা ভাব" },
        ],
        rows: [
          [
            { en: "1. Classic 'May' Prayer / Blessing", bn: "১. 'May' যুক্ত প্রার্থনা/আশীর্বাদ" },
            "May God bless you! · May you recover soon! · May all your dreams come true!",
            "ঈশ্বর তোমার মঙ্গল করুন! · তুমি দ্রুত সুস্থ হয়ে ওঠো!",
          ],
          [
            { en: "2. Omitted 'May' (Fixed Blessings)", bn: "২. 'May' উহ্য রেখে আশীর্বাদ" },
            "God bless you! · God save our homeland! · Heaven help us! · Peace be upon you!",
            "স্রষ্টা তোমার সহায় হোন! · শান্তি বর্ষিত হোক!",
          ],
          [
            { en: "3. 'Long live ...' (Inverted Wish)", bn: "৩. 'Long live' (দীর্ঘায়ু কামনা)" },
            "Long live our republic! · Long live the bond between us! (NOT *Long lives!)",
            "আমাদের প্রজাতন্ত্র দীর্ঘজীবী হোক!",
          ],
          [
            { en: "4. Everyday Greeting Wishes", bn: "৪. দৈনন্দিন শুভেচ্ছা" },
            "Wish you a joyful journey! · Have a wonderful birthday! · Happy New Year!",
            "তোমার যাত্রা শুভ হোক! · শুভ নববর্ষ!",
          ],
          [
            { en: "5. Literary Unreal Wish ('Would that / Oh that / If only')", bn: "৫. কল্পিত তীব্র ইচ্ছা" },
            "Would that I were a bird! · If only I had wings! · Oh, that spring would come early!",
            "আহা, আমি যদি পাখি হতাম! (একবচন 'I'-এর পরেও 'were' বসে!)",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "May God blesses you, and long lives our teacher!",
          correct: "May God bless you, and long live our teacher!",
          explanation: {
            en: "After modal 'May' AND in 'Long live...', always use the bare base verb without '-s' ('bless', 'live').",
            bn: "Modal 'May'-এর পরে এবং 'Long live' গঠনে Verb-এর সাথে কখনো '-s' যোগ হয় না ('bless', 'live')।",
          },
        },
      ],
    },
    {
      id: "exclamatory-sentences-complete",
      heading: {
        en: "5. Exclamatory Sentences: Complete 'What' vs. 'How' Rules & Interjections",
        bn: "৫. Exclamatory (বিস্ময়সূচক) বাক্য: 'What' বনাম 'How' এবং Interjection-এর নিয়ম",
      },
      body: {
        en: "Exclamatory sentences express sudden strong emotion—surprise, joy, grief, admiration, or disgust. Two rules trip learners up constantly: (1) knowing when to start with 'What' (needs a NOUN!) vs. 'How' (directly before an ADJECTIVE or ADVERB), and (2) keeping STATEMENT word order (Subject BEFORE Verb) instead of question inversion!",
        bn: "হঠাৎ তীব্র আবেগ (বিস্ময়, আনন্দ, শোক বা প্রশংসা) প্রকাশ করতে Exclamatory Sentence বসে। এতে দুটি নিয়ম সবচেয়ে জরুরি: (১) শেষে Noun থাকলে 'What', আর শুধু Adjective বা Adverb থাকলে 'How' বসে; (২) শেষে Subject + Verb-এর সাধারণ ক্রম বজায় থাকে—প্রশ্নবোধকের মতো Verb আগে আসে না!",
      },
      formula: "What + a/an + (Adj) + Singular Countable Noun + (S + V)!  |  What + (Adj) + Plural / Uncountable Noun + (S + V)!  ||  How + Adj / Adv + (S + V)!",
      table: {
        caption: {
          en: "Master Comparison: Every Exclamatory Sentence Pattern",
          bn: "Exclamatory বাক্যের সকল গঠনের সম্পূর্ণ ছক",
        },
        headers: [
          { en: "Pattern", bn: "গঠন" },
          { en: "Examples", bn: "উদাহরণ" },
          { en: "Key Watchout", bn: "সতর্কতা" },
        ],
        rows: [
          [
            { en: "1. What + a/an + (Adj) + Sing. Countable", bn: "১. What + a/an + একবচন Countable" },
            "What a brilliant idea that is! · What an honest boy he is! · What a pity!",
            { en: "MUST include 'a/an' before singular countable nouns!", bn: "একবচন Countable Noun-এ 'a/an' বাধ্যতামূলক!" },
          ],
          [
            { en: "2. What + (Adj) + Plural / Uncountable", bn: "২. What + বহুবচন / Uncountable" },
            "What lovely flowers these are! · What pleasant weather it is! · What nonsense!",
            { en: "NEVER put 'a/an' before plural or uncountable nouns (*What a nice weather!)", bn: "বহুবচন ও Uncountable-এ কখনো 'a/an' বসে না!" },
          ],
          [
            { en: "3. How + Adjective / Adverb + S + V", bn: "৩. How + Adjective / Adverb + S + V" },
            "How calm the river looks! · How gracefully she danced! · How kind of you!",
            { en: "NO noun immediately after the adjective! Keep S before V ('How fast he runs!', NOT '*How fast does he run!').", bn: "Adjective-এর ঠিক পরে Noun থাকলে 'How' নয় 'What' বসবে, এবং Subject সবসময় Verb-এর আগে থাকবে।" },
          ],
          [
            { en: "4. Interjection + Assertive Sentence", bn: "৪. Interjection + বিবৃতি" },
            "Hurrah! We won the championship. · Alas! The old bridge collapsed. · Bravo! You nailed the solo. · Ouch! That stove is hot.",
            { en: "Exclamation mark sits right after the Interjection (or at the end if comma follows: 'Oh, what a relief!').", bn: "Interjection-এর ঠিক পরে (!) বসে এবং পরের বাক্য Capital Letter দিয়ে শুরু হয়।" },
          ],
          [
            { en: "5. Assertive-Form Exclamation ('so / such')", bn: "৫. 'so / such' যুক্ত আবেগী বিবৃতি" },
            "That was such a thrilling finish! · She is so generous!",
            { en: "Normal statement structure ending in '!' for strong spoken emotion.", bn: "সাধারণ বাক্যক্রমে 'so' বা 'such' বসিয়ে শেষে '!' ব্যবহৃত হয়।" },
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "What a wonderful music this is! · How a tall building! · How sweetly does the koel sing!",
          correct: "What wonderful music this is! · What a tall building! (or: How tall this building is!) · How sweetly the koel sings!",
          explanation: {
            en: "1) 'Music' is uncountable → drop 'a'. 2) 'a tall building' has a noun → use 'What', not 'How'. 3) Exclamations keep statement order ('the koel sings'), never question inversion ('*does the koel sing').",
            bn: "১) 'Music' Uncountable তাই 'a' বাদ। ২) 'a tall building'-এ Noun থাকায় 'What' বসবে। ৩) Exclamatory বাক্যে প্রশ্নবোধকের মতো 'does' আগে আনা ভুল—হবে 'How sweetly the koel sings!'।",
          },
        },
      ],
    },
    {
      id: "form-vs-function",
      heading: {
        en: "6. Sentence Form vs. Real-Life Function (Indirect Speech Acts)",
        bn: "৬. বাক্যের গঠন (Form) বনাম প্রকৃত উদ্দেশ্য (Function)",
      },
      body: {
        en: "A crucial insight for fluent, natural English: grammatical FORM and real communicative FUNCTION do not always match one-to-one! In polite English, we constantly disguise commands as questions or statements so we do not sound bossy.",
        bn: "প্রাঞ্জল ইংরেজির একটি চমৎকার দিক হলো—বাক্যের বাহ্যিক ব্যাকরণগত গঠন (Form) এবং তার আসল উদ্দেশ্য (Function) সবসময় এক হয় না! ভদ্রতা রক্ষার জন্য ইংরেজিতে প্রায়ই আদেশকে প্রশ্ন বা বিবৃতির ছদ্মবেশে বলা হয়।",
      },
      table: {
        caption: {
          en: "When Grammatical Form Differs from Communicative Purpose",
          bn: "বাহ্যিক গঠন ও প্রকৃত অর্থের পার্থক্য",
        },
        headers: [
          { en: "Sentence", bn: "বাক্য" },
          { en: "Grammatical Form", bn: "ব্যাকরণগত গঠন" },
          { en: "Actual Real-Life Function", bn: "প্রকৃত উদ্দেশ্য" },
        ],
        rows: [
          [
            "Could you please close the window?",
            { en: "Interrogative (?)", bn: "প্রশ্নবোধক" },
            { en: "Polite Request (Imperative intent — not asking about your physical ability!)", bn: "বিনয়ী অনুরোধ (আসলে কাজটি করতে বলা হচ্ছে)" },
          ],
          [
            "Who doesn't love a cool monsoon breeze?",
            { en: "Interrogative (Rhetorical Question)", bn: "আলংকারিক প্রশ্ন" },
            { en: "Emphatic Assertion (= Everybody loves a cool monsoon breeze!)", bn: "জোরালো বিবৃতি ('সকলেই ভালোবাসে')" },
          ],
          [
            "You will report to the lab at 8 a.m. sharp.",
            { en: "Assertive / Declarative (.)", bn: "বর্ণনামূলক" },
            { en: "Strict Command (Imperative intent)", bn: "কঠোর আদেশ" },
          ],
          [
            "Isn't this sunset breathtaking!",
            { en: "Negative Interrogative Form", bn: "না-বাচক প্রশ্নের গঠন" },
            { en: "Exclamation of Admiration (= This sunset is truly breathtaking!)", bn: "বিস্ময় ও প্রশংসা প্রকাশ" },
          ],
        ],
      },
    },
    {
      id: "grammatical-mood-intro",
      heading: {
        en: "7. Introduction to Grammatical Mood (Indicative, Imperative & Subjunctive Preview)",
        bn: "৭. ক্রিয়াভাব বা Grammatical Mood-এর প্রাথমিক পরিচিতি (Indicative, Imperative ও Subjunctive)",
      },
      body: {
        en: "While Tense shows TIME (past/present/future), Mood shows the speaker's ATTITUDE toward reality—whether they are stating a fact, giving an order, or imagining a wish/requirement. English has three Grammatical Moods, linking directly to the sentence types you just mastered (with Subjunctive explored in full C1 depth in Lesson 54).",
        bn: "Tense যেমন কাজের সময় বোঝায়, Mood তেমনি কাজের প্রতি বক্তার মানসিক ভাব বা বাস্তবতার দৃষ্টিভঙ্গি প্রকাশ করে। ইংরেজিতে Mood মূলত ৩ প্রকার—যা ওপরে শেখা বাক্যের ধরনগুলোর সাথে সরাসরি যুক্ত:",
      },
      table: {
        caption: {
          en: "The 3 Grammatical Moods of English Verbs",
          bn: "ইংরেজি ক্রিয়ার ৩টি Mood",
        },
        headers: [
          { en: "Mood", bn: "Mood" },
          { en: "Speaker's Attitude", bn: "বক্তার দৃষ্টিভঙ্গি" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Indicative Mood", bn: "১. নির্দেশক ভাব (Indicative)" },
            { en: "Facts, realities, opinions & direct questions (Assertive & Interrogative sentences)", bn: "বাস্তব তথ্য, বিবৃতি ও প্রশ্ন (সবচেয়ে বেশি ব্যবহৃত)" },
            "Water freezes at 0°C. · Did she arrive? · We are building a grammar app.",
          ],
          [
            { en: "2. Imperative Mood", bn: "২. অনুজ্ঞা ভাব (Imperative)" },
            { en: "Direct commands, requests, instructions & advice (always Base V1)", bn: "আদেশ, অনুরোধ ও উপদেশ (সর্বদা V1 বসে)" },
            "Save your work. · Be patient. · Don't give up.",
          ],
          [
            { en: "3. Subjunctive Mood (Preview → Lesson 54)", bn: "৩. সংযোজক / কল্পনা ভাব (Subjunctive)" },
            {
              en: "Wishes, prayers (Optative), imaginary contrary-to-fact situations ('If I were'), and formal demands ('suggest that he be')",
              bn: "ইচ্ছা, প্রার্থনা, অবাস্তব কল্পনা ('If I were') এবং জোরালো প্রস্তাব ('suggest that he be')",
            },
            "God bless you! · If I were you, I would accept. · The doctor advised that he rest (= base V1, no '-s'!).",
          ],
        ],
      },
    },
  ],
  drill: [
    {
      id: "l17-q1",
      prompt: {
        en: "Identify the sentence type of: 'May your hard work bring you lasting success!'",
        bn: "'May your hard work bring you lasting success!' — এটি কোন ধরনের বাক্য?",
      },
      options: [
        "Assertive Sentence",
        "Imperative Sentence",
        "Optative Sentence",
        "Interrogative Sentence",
      ],
      correctIndex: 2,
      explanation: {
        en: "Sentences expressing a blessing, prayer, or wish (typically opening with 'May') are Optative Sentences.",
        bn: "'May' দিয়ে শুরু হয়ে আশীর্বাদ বা শুভকামনা প্রকাশ করায় এটি Optative Sentence।",
      },
    },
    {
      id: "l17-q2",
      prompt: {
        en: "Choose the grammatically correct Imperative sentence using 'Let':",
        bn: "'Let' যুক্ত কোন Imperative বাক্যটি ব্যাকরণগতভাবে সম্পূর্ণ সঠিক?",
      },
      options: [
        "Let's to review the lesson, and let she speak first.",
        "Let's review the lesson, and let her speak first.",
        "Let's reviewing the lesson, and let her to speak first.",
        "Let we review the lesson, and let she speaks first.",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Let' always takes an Object Pronoun ('us' in 'Let's', 'her') followed by a bare base verb V1 ('review', 'speak').",
        bn: "'Let'-এর পরে সবসময় Object Pronoun ('us', 'her') এবং 'to' ছাড়া মূল Verb V1 ('review', 'speak') বসে।",
      },
    },
    {
      id: "l17-q3",
      prompt: {
        en: "Which Exclamatory sentence uses 'What' and 'How' with zero mistakes?",
        bn: "'What' এবং 'How'-এর সম্পূর্ণ নির্ভুল ব্যবহার কোন Exclamatory বাক্যে আছে?",
      },
      options: [
        "What a refreshing rain this is! / How a bright morning!",
        "What refreshing rain this is! / How bright this morning is!",
        "What refreshing rain is this! / How bright is this morning!",
        "How refreshing rain this is! / What bright morning it is!",
      ],
      correctIndex: 1,
      explanation: {
        en: "'Rain' is uncountable (no 'a' → 'What refreshing rain this is!'), and 'How' sits directly before an adjective with statement word order ('How bright this morning is!').",
        bn: "'Rain' Uncountable বলে 'a' বসবে না ('What refreshing rain this is!'), আর 'How'-এর পরে Adjective + Subject + Verb ক্রম থাকবে ('How bright this morning is!')।",
      },
    },
    {
      id: "l17-q4",
      prompt: {
        en: "Spot the ONLY grammatically correct negative Imperative sentence:",
        bn: "নিচের কোন নিষেধসূচক Imperative বাক্যটি একমাত্র সঠিক?",
      },
      options: [
        "No be late for the interview!",
        "Don't late for the interview!",
        "Don't be late for the interview!",
        "Not to be late for the interview!",
      ],
      correctIndex: 2,
      explanation: {
        en: "Negative imperatives use 'Don't + Base Verb'. Since 'late' is an adjective, include base verb 'be' → 'Don't be late!'.",
        bn: "Negative Imperative-এর গঠন 'Don't + V1'; 'late' Adjective হওয়ায় মাঝে 'be' বসবে ('Don't be late!')।",
      },
    },
    {
      id: "l17-q5",
      prompt: {
        en: "Choose the sentence that forms an Optative blessing accurately:",
        bn: "নিচের কোন Optative বাক্যটি ব্যাকরণগতভাবে সম্পূর্ণ সঠিক?",
      },
      options: [
        "May peace prevails across the world!",
        "Long lives our friendship!",
        "God bless you, and long live our homeland!",
        "May you succeeded in every exam!",
      ],
      correctIndex: 2,
      explanation: {
        en: "Optative sentences use the bare base subjunctive verb without '-s' or past tense ('God bless you', 'Long live').",
        bn: "Optative বাক্যে Verb-এ কখনো '-s' বা Past রূপ বসে না—সবসময় Base রূপ ('bless', 'live') বসে।",
      },
    },
    {
      id: "l17-q6",
      prompt: {
        en: "Compare the two sentences: (A) 'How fast does this train travel?' vs. (B) 'How fast this train travels!' — What is the difference?",
        bn: "(A) 'How fast does this train travel?' এবং (B) 'How fast this train travels!' — এই দুটির মধ্যে মূল পার্থক্য কী?",
      },
      options: [
        "(A) is Exclamatory; (B) is Interrogative",
        "(A) is Interrogative (asks speed); (B) is Exclamatory (expresses amazement at speed)",
        "Both sentences are Interrogative",
        "(B) is grammatically wrong because 'does' is missing",
      ],
      correctIndex: 1,
      explanation: {
        en: "Question inversion ('does this train travel?') creates an Interrogative sentence; normal S + V order ('this train travels!') creates an Exclamatory sentence.",
        bn: "প্রথমটিতে 'does' আগে আসায় এটি প্রশ্নবোধক (Interrogative), আর দ্বিতীয়টিতে সাধারণ S + V ক্রম থাকায় এটি বিস্ময়সূচক (Exclamatory)।",
      },
    },
    {
      id: "l17-q7",
      prompt: {
        en: "Which option correctly negates the proposal 'Let's take the highway'?",
        bn: "'Let's take the highway' — এই প্রস্তাবটির স্বাভাবিক না-বাচক রূপ কোনটি?",
      },
      options: [
        "Let's don't take the highway.",
        "Let's not take the highway.",
        "Don't let's to take the highway.",
        "Not let's take the highway.",
      ],
      correctIndex: 1,
      explanation: {
        en: "The clean, universal negative of 'Let's + V1' is 'Let's not + V1' ('Let's not take the highway').",
        bn: "'Let's + V1'-এর স্বাভাবিক ও সর্বজনস্বীকৃত না-বাচক রূপ হলো 'Let's not + V1'।",
      },
    },
    {
      id: "l17-q8",
      prompt: {
        en: "In 'Would you mind lowering the volume?', what are the Grammatical Form and the Real-Life Function?",
        bn: "'Would you mind lowering the volume?' — এর ব্যাকরণগত গঠন (Form) এবং প্রকৃত উদ্দেশ্য (Function) কী?",
      },
      options: [
        "Form: Imperative | Function: Statement",
        "Form: Interrogative | Function: Polite Request (Imperative intent)",
        "Form: Optative | Function: Exclamation",
        "Form: Assertive | Function: Question",
      ],
      correctIndex: 1,
      explanation: {
        en: "Structurally it is an Interrogative question, but communicatively it functions as a polite request.",
        bn: "গঠনগতভাবে এটি প্রশ্নবোধক (Interrogative), কিন্তু প্রকৃত উদ্দেশ্য হলো বিনয়ী অনুরোধ (Polite Request)।",
      },
    },
    {
      id: "l17-q9",
      prompt: {
        en: "Which Mood is used in: 'If I were the principal, I would extend library hours'?",
        bn: "'If I were the principal, I would extend library hours.' — এখানে 'were' কোন Mood প্রকাশ করছে?",
      },
      options: [
        "Indicative Mood",
        "Imperative Mood",
        "Subjunctive Mood",
        "Interrogative Mood",
      ],
      correctIndex: 2,
      explanation: {
        en: "Using 'were' with singular 'I' for an imaginary, contrary-to-fact situation is a hallmark of the Subjunctive Mood.",
        bn: "একবচন 'I'-এর সাথে অবাস্তব কল্পনা বোঝাতে 'were' ব্যবহার করা Subjunctive Mood-এর অন্যতম প্রধান বৈশিষ্ট্য।",
      },
    },
    {
      id: "l17-q10",
      prompt: {
        en: "Rewrite the Assertive sentence 'It is a very quiet courtyard' into a proper Exclamatory sentence:",
        bn: "'It is a very quiet courtyard.' — এই Assertive বাক্যটির সঠিক Exclamatory রূপ কোনটি?",
      },
      options: [
        "How quiet courtyard it is!",
        "What a very quiet courtyard it is!",
        "What a quiet courtyard it is!",
        "What quiet courtyard is it!",
      ],
      correctIndex: 2,
      explanation: {
        en: "Drop 'very' (since 'What' already supplies the exclamation intensity!) and keep 'a' before the singular countable noun: 'What a quiet courtyard it is!'.",
        bn: "Exclamatory করার সময় 'very' বাদ যায় এবং একবচন Countable Noun-এর আগে 'a' থাকে: 'What a quiet courtyard it is!'।",
      },
    },
  ],
};
