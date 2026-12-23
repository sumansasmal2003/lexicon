import { LessonContent } from "../types";

export const lesson18: LessonContent = {
  number: "18",
  slug: "negation-and-basic-questions",
  stage: "stage-2",
  cefr: "A1–B1",
  readTime: "22 min read",
  title: {
    en: "Negation & Basic Question Formation",
    bn: "না-বাচক বাক্য ও প্রাথমিক প্রশ্ন গঠন",
  },
  subtitle: {
    en: "Lock in auxiliary control before entering Tenses—mastering all negation rules, semi-negatives, transferred negation, Yes/No inversion, every Wh- & How-question pattern, Subject vs. Object questions, and negative questions.",
    bn: "Tense শেখার আগে Auxiliary-র সম্পূর্ণ দখল নিন—না-বাচক বাক্যের সব নিয়ম, Semi-Negative, Transferred Negation, Yes/No প্রশ্ন, সব Wh- ও How-প্রশ্ন, Subject বনাম Object প্রশ্ন এবং না-বাচক প্রশ্নের উত্তর দেওয়ার সঠিক কৌশলসহ।",
  },
  sections: [
    {
      id: "golden-rules-of-negation",
      heading: {
        en: "1. The Golden Rules of Negation (First Auxiliary + 'not' vs. Do-Support)",
        bn: "১. না-বাচক বাক্য (Negation) গঠনের সোনালি নিয়ম",
      },
      body: {
        en: "Unlike Bengali—which simply places 'না' after any verb ('আমি যাই না', 'সে পড়ছে না')—English NEVER places bare 'not' directly before or after an ordinary main verb (*I not go / *I go not). Instead, 'not' ALWAYS attaches directly after the FIRST Auxiliary Verb (or main verb 'be'). If a Present Simple or Past Simple sentence has no auxiliary, call in 'do / does / did' and return the main verb to base V1!",
        bn: "বাংলায় যেকোনো ক্রিয়ার পরেই সহজে 'না' বসানো যায় ('আমি যাই না'), কিন্তু ইংরেজিতে সাধারণ মূল Verb-এর সাথে সরাসরি 'not' বসে না (*I not go বা *I go not ভুল)। ইংরেজিতে 'not' সবসময় প্রথম Auxiliary Verb (অথবা 'be')-এর ঠিক পরে বসে। আর Present/Past Simple-এ কোনো Auxiliary না থাকলে 'do / does / did' এনে মূল Verb-কে V1 করতে হয়।",
      },
      formula: "Has Auxiliary / 'Be': S + 1st Aux + NOT + ...   ||   No Auxiliary (Simple Present/Past): S + do/does/did + NOT + Base Verb (V1)",
      table: {
        caption: {
          en: "Negating Every Type of English Verb Phrase",
          bn: "বিভিন্ন ধরনের ইংরেজি বাক্যকে না-বাচক করার সম্পূর্ণ ছক",
        },
        headers: [
          { en: "Verb Type", bn: "Verb-এর ধরন" },
          { en: "Affirmative", bn: "হ্যাঁ-বাচক" },
          { en: "Negative (Exact Rule)", bn: "না-বাচক (সঠিক গঠন)" },
        ],
        rows: [
          [
            { en: "1. Main Verb 'Be'", bn: "১. মূল ক্রিয়া 'Be'" },
            "She is ready. · They were late.",
            "She is not (isn't) ready. · They were not (weren't) late.",
          ],
          [
            { en: "2. 1+ Auxiliaries / Modals", bn: "২. এক বা একাধিক Auxiliary / Modal" },
            "He has been working. · You must leave.",
            "He has NOT been working. (AFTER 1st aux ONLY!) · You must not (mustn't) leave.",
          ],
          [
            { en: "3. Present Simple (Main Verb)", bn: "৩. Present Simple (মূল ক্রিয়া)" },
            "I play chess. · Riya plays chess.",
            "I do not (don't) play chess. · Riya does not (doesn't) play chess. (Drop '-s'!)",
          ],
          [
            { en: "4. Past Simple (Main Verb)", bn: "৪. Past Simple (মূল ক্রিয়া)" },
            "They went home. · He wrote a letter.",
            "They did not (didn't) go home. · He did not (didn't) write a letter. (V2 → V1!)",
          ],
          [
            { en: "5. Imperatives (including 'Be')", bn: "৫. আদেশমূলক বাক্য ('Be'-সহ)" },
            "Open the door. · Be nervous.",
            "Do not (Don't) open the door. · Don't be nervous.",
          ],
          [
            { en: "6. Non-Finite Forms (Infinitive / Gerund / Participle)", bn: "৬. অসমাপিকা ক্রিয়া (to-V1 / V-ing)" },
            "She told him to rush. · Knowing the route...",
            "Place 'not' directly BEFORE the non-finite form: She told him NOT to rush. · NOT knowing the route, we asked for help. · I regret NOT saving the file.",
          ],
          [
            { en: "7. 'Have to' & 'Used to'", bn: "৭. 'Have to' ও 'Used to'" },
            "He has to pay. · She used to live here.",
            "He doesn't have to pay. · She didn't use to live here. (Drop '-d' after 'didn't'!)",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "He did not went to school, and she told me to not worry.",
          correct: "He did not go to school, and she told me not to worry.",
          explanation: {
            en: "After 'did not', return 'went' to V1 ('go'). In standard formal English, place 'not' BEFORE 'to' ('not to worry').",
            bn: "'Did not'-এর পরে V2 ('went') নয়, V1 ('go') বসে। আর Infinitive-কে না-বাচক করতে 'not' বসে 'to'-এর আগে ('not to worry')।",
          },
        },
      ],
    },
    {
      id: "negative-words-double-negatives-and-scope",
      heading: {
        en: "2. Other Negative Words, Semi-Negatives, Transferred & Partial Negation",
        bn: "২. অন্যান্য না-বাচক শব্দ, Semi-Negative, Double Negative নিষেধ ও সূক্ষ্ম অর্থ",
      },
      body: {
        en: "You can also negate a sentence WITHOUT using 'not' by inserting a negative word (never, no, nobody, nothing, nowhere, neither...nor) or a Semi-Negative adverb (hardly, scarcely, barely, seldom, rarely). In standard English, ONE negative word per clause is the absolute maximum—two negatives inside the same clause cancel out or become ungrammatical!",
        bn: "'not' ছাড়াও never, no, nobody, nothing, neither...nor এবং প্রায়-না-বাচক শব্দ (hardly, scarcely, barely, seldom, rarely) দিয়ে বাক্য না-বাচক করা যায়। মান্য ইংরেজিতে একটি ক্লজে একটির বেশি না-বাচক শব্দ বসানো নিষিদ্ধ (Double Negative ভুল)।",
      },
      formula: "not ... any / anybody / anything / anywhere / ever   ↔   [Positive Verb] + no / nobody / nothing / nowhere / never",
      table: {
        caption: {
          en: "Four Advanced Negation Nuances Every Learner Must Know",
          bn: "না-বাচক বাক্যের ৪টি অত্যন্ত গুরুত্বপূর্ণ সূক্ষ্ম নিয়ম",
        },
        headers: [
          { en: "Rule", bn: "নিয়ম" },
          { en: "Explanation & Examples", bn: "ব্যাখ্যা ও উদাহরণ" },
        ],
        rows: [
          [
            { en: "1. Two Equivalent Ways to Negate", bn: "১. না-বাচক করার দুটি সমার্থক উপায়" },
            "I don't know anybody here.  ↔  I know nobody here. (Stronger/crisper)  ||  She didn't buy anything.  ↔  She bought nothing.",
          ],
          [
            { en: "2. Semi-Negatives (Already Negative!)", bn: "২. Semi-Negative (নিজেরাই না-বাচক)" },
            "hardly, scarcely, barely, seldom, rarely, little, few, without → Pair with a POSITIVE verb and 'any/ever': 'I can hardly hear anything.' (NOT *can't hardly) · 'He seldom visits.' (NOT *doesn't seldom)",
          ],
          [
            { en: "3. Transferred Negation (think / believe / suppose / seem)", bn: "৩. Transferred Negation (স্বাভাবিক ইংরেজি ভঙ্গি)" },
            "Natural English puts 'not' on the FIRST opinion verb instead of the second clause: 'I don't think he will arrive before noon.' (More natural than 'I think he won't arrive before noon.') — Exception: 'hope' NEVER transfers! Say 'I hope it doesn't rain' (NEVER *I don't hope it rains!).",
          ],
          [
            { en: "4. Partial Negation ('Not all / Not every' vs. 'None')", bn: "৪. আংশিক না-বাচক বনাম সম্পূর্ণ না-বাচক" },
            "'All that glitters is not gold.' / 'Not all students passed.' (= SOME passed, some didn't). To mean ZERO passed, use 'None of the students passed' or 'No student passed'.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "I couldn't hardly see nothing in the fog, and I don't hope you get wet.",
          correct: "I could hardly see anything in the fog, and I hope you don't get wet.",
          explanation: {
            en: "'Hardly' is already negative, so use positive 'could' + 'anything'. Never transfer 'not' onto 'hope' ('I hope you don't...').",
            bn: "'Hardly' নিজেই না-বাচক হওয়ায় 'could' ও 'anything' বসবে। আর 'hope'-এর সাথে কখনো 'I don't hope' বসে না—হবে 'I hope you don't...'।",
          },
        },
      ],
    },
    {
      id: "yes-no-questions",
      heading: {
        en: "3. Forming Yes / No (Polar) Questions & Short Answers",
        bn: "৩. Yes / No (হ্যাঁ-না) প্রশ্ন গঠন ও সংক্ষিপ্ত উত্তর",
      },
      body: {
        en: "A Yes/No question expects 'Yes' or 'No' as its core answer. Its mechanical rule mirrors Negation: (1) If the sentence has 'be' or ANY Auxiliary/Modal, move ONLY the FIRST auxiliary in front of the Subject. (2) If the sentence is Present Simple or Past Simple with no auxiliary, place 'Do / Does / Did' at the front and reset the main verb to V1.",
        bn: "Yes/No প্রশ্ন গঠনের নিয়মও অত্যন্ত সুশৃঙ্খল: (১) বাক্যে 'be' বা কোনো Auxiliary/Modal থাকলে কেবল প্রথম Auxiliary-টিকে Subject-এর আগে নিয়ে আসুন। (২) কোনো Auxiliary না থাকলে শুরুতে 'Do / Does / Did' বসিয়ে মূল Verb-কে V1 করে দিন।",
      },
      formula: "First Auxiliary (or Be / Do / Does / Did)  +  Subject  +  Rest of Verb Phrase  +  ... ?",
      table: {
        caption: {
          en: "Statement → Yes/No Question Transformation Across Patterns",
          bn: "বিবৃতি থেকে Yes/No প্রশ্ন গঠনের সম্পূর্ণ ছক",
        },
        headers: [
          { en: "Statement", bn: "বিবৃতি (Statement)" },
          { en: "Yes / No Question", bn: "Yes / No প্রশ্ন" },
          { en: "Natural Short Answers", bn: "সংক্ষিপ্ত উত্তর" },
        ],
        rows: [
          ["You are from West Bengal.", "Are you from West Bengal?", "Yes, I am. / No, I'm not."],
          ["She has been waiting long.", "Has she been waiting long? (Move ONLY 'Has'!)", "Yes, she has. / No, she hasn't."],
          ["They can finish by Friday.", "Can they finish by Friday?", "Yes, they can. / No, they can't."],
          ["Aarav speaks fluent Bengali.", "Does Aarav speak fluent Bengali?", "Yes, he does. / No, he doesn't."],
          ["You saw the meteor shower.", "Did you see the meteor shower?", "Yes, I did. / No, I didn't."],
          ["There is a bus at 6 a.m.", "Is there a bus at 6 a.m.?", "Yes, there is. / No, there isn't."],
        ],
      },
    },
    {
      id: "all-wh-question-words",
      heading: {
        en: "4. Master Guide to Every Wh-Question Word & All 'How' Compounds",
        bn: "৪. সকল Wh-প্রশ্নবোধক শব্দ এবং 'How' যুক্ত সব প্রশ্নের সম্পূর্ণ তালিকা",
      },
      body: {
        en: "Open (Information) Questions begin with a Wh-word (or a Wh-phrase like 'What time', 'Which train', 'Whose laptop', 'How long') followed by normal question inversion (Aux + Subject + Verb). Master every single Wh-word and the sharp differences between 'What' vs. 'Which' and 'What...like?' vs. 'How...?'.",
        bn: "নির্দিষ্ট তথ্য জানার জন্য বাক্যের শুরুতে Wh-শব্দ (বা Wh-phrase) এবং ঠিক তার পরে Auxiliary + Subject + Verb বসে। নিচের ছকে প্রতিটি Wh-শব্দ ও 'How'-যুক্ত প্রশ্নের সূক্ষ্ম ব্যবহার দেখুন:",
      },
      formula: "Wh-Word / Wh-Phrase  +  First Auxiliary (or do/does/did)  +  Subject  +  Main Verb  +  ... ?",
      table: {
        caption: {
          en: "Complete Wh-Words & 'How' Compound Reference",
          bn: "সকল Wh-শব্দ ও 'How' যৌগিক প্রশ্নের তালিকা",
        },
        headers: [
          { en: "Question Word", bn: "প্রশ্নবোধক শব্দ" },
          { en: "Asks About", bn: "কী জানতে চায়" },
          { en: "Examples", bn: "উদাহরণ" },
        ],
        rows: [
          ["Who / Whom", { en: "Person (Subject / Object)", bn: "ব্যক্তি (কর্তা / কর্ম)" }, "Who wrote Gitanjali? · Whom did you meet? (Spoken: Who did you meet?)"],
          ["Whose", { en: "Possession / Owner", bn: "কার (মালিকানা)" }, "Whose notebook is this? · Whose idea did they choose?"],
          ["What", { en: "Open/unlimited things, actions, professions", bn: "কী (অসীম/সাধারণ পছন্দ বা কাজ)" }, "What do you do? · What time does the train leave? · What color do you prefer?"],
          ["Which", { en: "Selection from a LIMITED / KNOWN set (people OR things!)", bn: "কোনটি / কোনজন (সীমিত তালিকার মধ্যে)" }, "Which of these two laptops is lighter? · Which sister is the doctor?"],
          ["Where", { en: "Place / Destination / Origin", bn: "কোথায় / কোথা থেকে" }, "Where do you live? · Where are you coming from?"],
          ["When", { en: "Time / Date / Occasion", bn: "কখন / কবে" }, "When does the exam begin? · When did India gain independence?"],
          ["Why", { en: "Reason / Purpose (also 'What...for?')", bn: "কেন / কী কারণে" }, "Why was the flight delayed? · What is this button for? (= Why is it here?)"],
          ["How", { en: "Manner, Means, Health, Condition", bn: "কীভাবে / কেমন" }, "How did you fix the bug? · How do you commute? · How is your grandmother?"],
          [
            "How + Adj / Adv",
            { en: "Quantity, Frequency, Duration, Distance, Age, Dimensions", bn: "কত, কতবার, কতক্ষণ, কতদূর, বয়স, উচ্চতা" },
            "How many (countable) · How much (uncountable / price) · How long (duration / length) · How often (frequency) · How far (distance) · How old (age) · How tall / wide / deep / fast",
          ],
        ],
      },
      examples: [
        {
          en: "3-Way Trap — 'How is she?' vs. 'What is she like?' vs. 'What does she look like?':",
          bn: "এই ৩টি প্রশ্নের অর্থ সম্পূর্ণ আলাদা—ভালো করে পার্থক্য দেখুন:",
        },
        {
          en: "1) 'How is Riya?' → asks about her HEALTH or current mood ('She's feeling much better today').",
          bn: "১) 'How is Riya?' = সে এখন কেমন আছে (স্বাস্থ্য বা মনমেজাজ)।",
        },
        {
          en: "2) 'What is Riya like?' → asks about her CHARACTER / personality ('She is warm, sharp, and patient').",
          bn: "২) 'What is Riya like?' = তার স্বভাব বা চরিত্র কেমন (কখনো উত্তরে 'like' বলবেন না!)।",
        },
        {
          en: "3) 'What does Riya look like?' → asks about her PHYSICAL appearance ('She is tall with short curly hair').",
          bn: "৩) 'What does Riya look like?' = তাকে দেখতে কেমন (বাহ্যিক চেহারা)।",
        },
      ],
    },
    {
      id: "subject-vs-object-questions",
      heading: {
        en: "5. The #1 Question Trap: Subject Wh-Questions vs. Object Wh-Questions",
        bn: "৫. প্রশ্ন গঠনের সবচেয়ে বড় ফাঁদ: Subject প্রশ্ন বনাম Object প্রশ্ন",
      },
      body: {
        en: "This is the single most common error learners make when forming Wh-questions! When the Wh-word (Who, What, Which + Noun, Whose + Noun) asks for the SUBJECT (the doer of the action), you do NOT invert and do NOT add 'do / does / did'—you simply plug the Wh-word into the Subject slot and keep normal statement verb order! Only when the Wh-word asks for the OBJECT (receiver) do you insert 'do / does / did'!",
        bn: "Wh-প্রশ্ন তৈরির সবচেয়ে বড় ভুল ঘটে এখানেই! Wh-শব্দটি (Who, What, Which...) যখন কাজের কর্তাকে (Subject) জানতে চায়, তখন কখনোই 'do / does / did' বসে না—বরং সাধারণ বাক্যের মতো সরাসরি V2 বা V5 বসে! কেবল যখন Wh-শব্দটি কর্মকে (Object) জানতে চায়, তখনই 'do / does / did' বসাতে হয়।",
      },
      formula: "SUBJECT Question (NO do/does/did!): Who / What + Verb (V2 / V5) + Object?   ||   OBJECT Question (USE do/does/did!): Who / What + do/does/did + Subject + V1?",
      table: {
        caption: {
          en: "Side-by-Side Contrast: Subject Questions vs. Object Questions",
          bn: "Subject প্রশ্ন বনাম Object প্রশ্নের পাশাপাশি তুলনা",
        },
        headers: [
          { en: "Base Fact", bn: "মূল ঘটনা" },
          { en: "Subject Question (Asks DOER — NO do/does/did)", bn: "Subject প্রশ্ন (কর্তা জানতে — do/does/did নেই)" },
          { en: "Object Question (Asks RECEIVER — WITH do/does/did)", bn: "Object প্রশ্ন (কর্ম জানতে — do/does/did বসে)" },
        ],
        rows: [
          [
            "[Riya] called [Kabir].",
            "Who called Kabir? (Answer: Riya)",
            "Who(m) did Riya call? (Answer: Kabir)",
          ],
          [
            "[A fallen tree] blocked [the road].",
            "What blocked the road? (Answer: A fallen tree)",
            "What did the fallen tree block? (Answer: The road)",
          ],
          [
            "[The 7 a.m. train] stops at [Debra].",
            "Which train stops at Debra? (Answer: The 7 a.m. train)",
            "Which station does the 7 a.m. train stop at? (Answer: Debra)",
          ],
          [
            "[Three students] won [prizes].",
            "How many students won prizes? (Answer: Three)",
            "How many prizes did the students win? (Answer: Three)",
          ],
          [
            "[Something] happened.",
            "What happened? (NEVER *What did happen? unless emphatic!)",
            "What did you do after that?",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Who did break the window? · What does cause lightning?",
          correct: "Who broke the window? · What causes lightning?",
          explanation: {
            en: "'Who' and 'What' are the SUBJECTS performing 'break' and 'cause'—omit 'did/does' and conjugate the verb directly ('broke', 'causes'). Note: 'Who/What' as a subject normally takes a SINGULAR verb ('Who knows?', 'What happens?') unless a plural noun follows ('Which books belong here?').",
            bn: "এখানে 'Who' এবং 'What' নিজেরাই Subject, তাই সাধারণ প্রশ্নে 'did/does' বসবে না—সরাসরি 'Who broke...?' ও 'What causes...?' হবে।",
          },
        },
      ],
    },
    {
      id: "prepositions-and-negative-questions",
      heading: {
        en: "6. Prepositions in Questions & Negative Questions (How to Answer Without Confusion!)",
        bn: "৬. প্রশ্নে Preposition-এর অবস্থান এবং না-বাচক প্রশ্ন (উত্তর দেওয়ার নির্ভুল নিয়ম!)",
      },
      body: {
        en: "Two essential mechanics separate textbook English from fluent real-world English: (1) placing prepositions cleanly at the end of everyday Wh-questions (versus fronting them in ultra-formal prose), and (2) understanding Negative Questions—especially how to answer them without falling into the classic Bengali-to-English 'Yes/No' trap!",
        bn: "দৈনন্দিন প্রাঞ্জল ইংরেজির দুটি জরুরি নিয়ম এখানে শিখুন: (১) Wh-প্রশ্নে Preposition-এর সঠিক অবস্থান, এবং (২) না-বাচক প্রশ্ন ('Aren't you coming?')-এর উত্তর দেওয়ার নিয়ম—যেখানে বাংলাভাষী শিক্ষার্থীরা সবচেয়ে বেশি বিভ্রান্ত হন!",
      },
      table: {
        caption: {
          en: "Prepositions in Questions + Negative Question Structure",
          bn: "প্রশ্নে Preposition এবং না-বাচক প্রশ্নের কাঠামো",
        },
        headers: [
          { en: "Feature", bn: "বিষয়" },
          { en: "Natural Everyday English", bn: "স্বাভাবিক আধুনিক ইংরেজি" },
          { en: "Very Formal Written Style", bn: "অতি আনুষ্ঠানিক (Formal) শৈলী" },
        ],
        rows: [
          [
            { en: "Preposition in Wh-Question", bn: "Wh-প্রশ্নে Preposition" },
            "Who are you waiting for? · What are they talking about? · Where does this train come from?",
            "For whom are you waiting? · About what are they talking? (Notice: after a preposition, MUST use 'whom', NEVER 'who'!)",
          ],
          [
            { en: "Negative Question (Contracted vs. Uncontracted)", bn: "না-বাচক প্রশ্নের শব্দক্রম" },
            "Contracted 'n't' goes BEFORE Subject: Didn't you get my email? · Isn't she coming? · Aren't I invited?",
            "Full 'not' goes AFTER Subject: Did you not get my email? · Is she not coming? (NEVER *Did not you get...!)",
          ],
          [
            { en: "3 Uses of Negative Questions", bn: "না-বাচক প্রশ্নের ৩টি ব্যবহার" },
            "1) Surprise / disbelief: 'Haven't you eaten yet?'  2) Expecting agreement: 'Isn't this morning breeze lovely?'  3) Polite suggestion: 'Why don't we take a short break?'",
            "Used identically in speech and dialogue.",
          ],
        ],
      },
      comparisons: [
        {
          incorrect: "Q: 'Didn't you go to college today?' — Bengali-influenced answer: 'Yes, I didn't go.'",
          correct: "Q: 'Didn't you go to college today?' — If you stayed home: 'No, I didn't.'  |  If you went: 'Yes, I did.'",
          explanation: {
            en: "CRITICAL ENGLISH RULE: In English, 'Yes' ALWAYS means the FACT is POSITIVE ('Yes, I went'), and 'No' ALWAYS means the FACT is NEGATIVE ('No, I didn't go')—regardless of whether the question was negative! Never mix 'Yes' with a negative verb ('*Yes, I didn't') or 'No' with a positive verb ('*No, I did').",
            bn: "অত্যন্ত জরুরি নিয়ম: বাংলায় আমরা বলি 'হ্যাঁ, আমি যাইনি', কিন্তু ইংরেজিতে 'Yes'-এর সাথে কখনো না-বাচক উত্তর বসে না! ঘটনাটি না-বাচক হলে সবসময় 'No, I didn't' এবং ঘটনাটি হ্যাঁ-বাচক হলে সবসময় 'Yes, I did' বলতে হয়।",
          },
        },
      ],
    },
    {
      id: "alternative-and-echo-questions",
      heading: {
        en: "7. Alternative ('Or') Questions & Declarative / Echo Questions",
        bn: "৭. বিকল্প প্রশ্ন (Alternative) এবং বিস্ময়সূচক Echo প্রশ্ন",
      },
      body: {
        en: "To round out all basic question forms before diving into Tenses in Stage 3, note two everyday conversational question shapes that do not follow standard Yes/No answers or standard inversion.",
        bn: "Stage 3-এ Tense শুরু করার আগে কথোপকথনে ব্যবহৃত আরও দুটি সহজ প্রশ্নের ধরন জেনে নিন:",
      },
      examples: [
        {
          en: "1. Alternative ('Or') Questions — NEVER answer with 'Yes/No'; choose an option (or 'Both' / 'Neither'): 'Would you like tea or coffee?' → 'Coffee, please.' / 'Neither, thanks.'",
          bn: "১. বিকল্প প্রশ্ন ('or'): উত্তরে 'Yes/No' না বলে একটি বিকল্প (অথবা 'Both'/'Neither') বেছে নিন।",
        },
        {
          en: "2. Declarative Questions (Surprise / Verification — statement order + rising tone + '?'): 'You finished the entire book in one day?' / 'She lives right across the street?'",
          bn: "২. Declarative প্রশ্ন: বিস্ময় বা নিশ্চিত হওয়ার জন্য সাধারণ বাক্যের শেষে '?' ও কণ্ঠস্বর উঁচু করে প্রশ্ন করা হয়।",
        },
        {
          en: "3. Echo Questions (Asking to repeat a surprising detail — Wh-word stays in place!): A: 'I met the Chief Minister.' → B: 'You met WHO?'",
          bn: "৩. Echo প্রশ্ন: অবিশ্বাস বা স্পষ্ট শোনার জন্য Wh-শব্দটি বাক্যের শেষেই রেখে প্রশ্ন করা হয় ('You went WHERE?')।",
        },
      ],
      note: {
        en: "Stage 2 Milestone Complete! You now command Adjectives, Degrees, Verbs, Primary Auxiliaries, V1–V5 Conjugation, All 7 Sentence Patterns, Introductory There/It, All 5 Sentence Types, Negation, and Questions. You are 100% ready to master all 12 Tenses in Stage 3!",
        bn: "অভিনন্দন—Stage 2 সম্পূর্ণ হলো! এখন আপনি Stage 3-এ ১২টি Tense নিখুঁতভাবে শেখার জন্য পুরোপুরি প্রস্তুত।",
      },
    },
  ],
  drill: [
    {
      id: "l18-q1",
      prompt: {
        en: "Choose the grammatically correct negative form of: 'She has been practicing the violin, and he used to live in Debra.'",
        bn: "সঠিক না-বাচক রূপ কোন বাক্যটিতে আছে?",
      },
      options: [
        "She has been not practicing the violin, and he didn't used to live in Debra.",
        "She has not been practicing the violin, and he didn't use to live in Debra.",
        "She doesn't have been practicing the violin, and he not used to live in Debra.",
        "She hasn't been not practicing the violin, and he didn't use to lived in Debra.",
      ],
      correctIndex: 1,
      explanation: {
        en: "Place 'not' right after the FIRST auxiliary ('has not been'), and drop '-d' from 'used to' after 'didn't' ('didn't use to').",
        bn: "প্রথম Auxiliary-র ঠিক পরে 'not' বসে ('has not been') এবং 'didn't'-এর পরে 'used to' বদলে 'use to' হয়।",
      },
    },
    {
      id: "l18-q2",
      prompt: {
        en: "Which sentence correctly uses a Semi-Negative word without creating a Double Negative?",
        bn: "Double Negative-এর ভুল ছাড়াই Semi-Negative শব্দের সঠিক ব্যবহার কোন বাক্যটিতে আছে?",
      },
      options: [
        "He doesn't seldom miss a deadline.",
        "There wasn't barely no light in the corridor.",
        "We could hardly hear anything above the thunder.",
        "She didn't never tell nobody the password.",
      ],
      correctIndex: 2,
      explanation: {
        en: "'Hardly' already carries negative force, so pair it with positive 'could' and 'anything'.",
        bn: "'Hardly' নিজেই না-বাচক, তাই এর সাথে হ্যাঁ-বাচক 'could' এবং 'anything' বসেছে।",
      },
    },
    {
      id: "l18-q3",
      prompt: {
        en: "Which option shows natural Transferred Negation AND avoids the 'hope' negation trap?",
        bn: "Transferred Negation এবং 'hope'-এর নিয়ম অনুযায়ী কোন জোড়াটি সম্পূর্ণ সঠিক?",
      },
      options: [
        "I don't think the bus will be late.  /  I hope it doesn't rain.",
        "I don't think the bus won't be late.  /  I don't hope it rains.",
        "I think not the bus will be late.  /  I don't hope it rains.",
        "I don't think the bus will be late.  /  I don't hope it rains.",
      ],
      correctIndex: 0,
      explanation: {
        en: "Transfer 'not' naturally to 'think' ('I don't think it will...'), but NEVER transfer 'not' onto 'hope' ('I hope it doesn't rain').",
        bn: "'Think'-এর সাথে 'I don't think...' স্বাভাবিক, কিন্তু 'hope'-এর সাথে কখনো 'I don't hope' বসে না—হবে 'I hope it doesn't rain'।",
      },
    },
    {
      id: "l18-q4",
      prompt: {
        en: "Identify the ONLY grammatically correct Subject Wh-Question:",
        bn: "নিচের কোন Subject Wh-প্রশ্নটি একমাত্র সঠিক?",
      },
      options: [
        "Who did design this clean dark theme?",
        "What did happen during the rehearsal?",
        "Which platform does lead to the east exit?",
        "Who designed this clean dark theme?",
      ],
      correctIndex: 3,
      explanation: {
        en: "When 'Who / What / Which' is the subject doing the verb, omit 'do/does/did' and use the conjugated verb directly ('Who designed...?').",
        bn: "'Who' নিজেই Subject হওয়ায় 'did' বসবে না—সরাসরি V2 ('Who designed...?') বসবে।",
      },
    },
    {
      id: "l18-q5",
      prompt: {
        en: "Form the correct OBJECT question for the bracketed answer: 'Kabir emailed [the team lead] yesterday.'",
        bn: "ব্র্যাকেটের উত্তরটি জানতে সঠিক Object Wh-প্রশ্ন কোনটি হবে: 'Kabir emailed [the team lead] yesterday.'?",
      },
      options: [
        "Who emailed Kabir yesterday?",
        "Who(m) did Kabir email yesterday?",
        "Who(m) did Kabir emailed yesterday?",
        "Who Kabir emailed yesterday?",
      ],
      correctIndex: 1,
      explanation: {
        en: "Because 'the team lead' is the Object, insert 'did' before subject 'Kabir' and reset 'emailed' to base V1 ('email').",
        bn: "'The team lead' হলো Object, তাই 'did' এনে মূল Verb-কে V1 ('email') করতে হবে: 'Who(m) did Kabir email yesterday?'।",
      },
    },
    {
      id: "l18-q6",
      prompt: {
        en: "You want to ask about a new colleague's PERSONALITY (not her health or physical appearance). Which question should you ask?",
        bn: "একজন নতুন সহকর্মীর স্বভাব-চরিত্র কেমন তা জানতে কোন প্রশ্নটি করা সঠিক?",
      },
      options: [
        "How is she?",
        "What does she look like?",
        "What is she like?",
        "How does she like?",
      ],
      correctIndex: 2,
      explanation: {
        en: "'What is she like?' asks about character/personality; 'How is she?' asks about health; 'What does she look like?' asks about physical appearance.",
        bn: "'What is she like?' = স্বভাব কেমন, 'How is she?' = কেমন আছে (স্বাস্থ্য), এবং 'What does she look like?' = দেখতে কেমন।",
      },
    },
    {
      id: "l18-q7",
      prompt: {
        en: "Which pair correctly shows an Uncontracted Formal Negative Question and a Contracted Everyday Negative Question?",
        bn: "কোন জোড়াটি আনুষ্ঠানিক (পূর্ণ 'not') এবং দৈনন্দিন (সংক্ষিপ্ত 'n't') না-বাচক প্রশ্নের সঠিক শব্দক্রম দেখাচ্ছে?",
      },
      options: [
        "Did not you receive the file?  /  Didn't you receive the file?",
        "Did you not receive the file?  /  Didn't you receive the file?",
        "Did you not receive the file?  /  Did youn't receive the file?",
        "Did not you receive the file?  /  Did you not received the file?",
      ],
      correctIndex: 1,
      explanation: {
        en: "Full 'not' sits AFTER the subject ('Did you not receive...?'), while contracted '-n't' attaches to the auxiliary BEFORE the subject ('Didn't you receive...?').",
        bn: "পূর্ণ 'not' বসে Subject-এর পরে ('Did you not...?'), আর সংক্ষিপ্ত 'n't' বসে Subject-এর আগে ('Didn't you...?')।",
      },
    },
    {
      id: "l18-q8",
      prompt: {
        en: "Someone asks: 'Haven't you submitted the form yet?' — Suppose you have NOT submitted it. What is the correct English answer?",
        bn: "কেউ প্রশ্ন করল: 'Haven't you submitted the form yet?' — ধরুন আপনি সত্যিই এখনো জমা দেননি। ইংরেজিতে সঠিক উত্তর কী হবে?",
      },
      options: [
        "Yes, I haven't.",
        "No, I haven't.",
        "No, I have.",
        "Yes, not yet.",
      ],
      correctIndex: 1,
      explanation: {
        en: "In English, 'No' ALWAYS pairs with a negative fact ('No, I haven't'), and 'Yes' ALWAYS pairs with a positive fact ('Yes, I have').",
        bn: "ঘটনাটি না-বাচক হলে ইংরেজিতে সবসময় 'No, I haven't' বলতে হয় (কখনো '*Yes, I haven't' নয়)।",
      },
    },
    {
      id: "l18-q9",
      prompt: {
        en: "Choose the sentence that places a preposition correctly in BOTH everyday and formal Wh-questions:",
        bn: "দৈনন্দিন এবং আনুষ্ঠানিক—উভয় শৈলীতে Preposition-এর সঠিক অবস্থান কোন জোড়াটিতে আছে?",
      },
      options: [
        "Who are you looking at?  /  At whom are you looking?",
        "Who are you looking at?  /  At who are you looking?",
        "For who are you waiting?  /  Who are you waiting?",
        "About what are you thinking of?  /  What are you thinking?",
      ],
      correctIndex: 0,
      explanation: {
        en: "Everyday English puts the preposition at the end ('Who are you looking at?'); formal English fronts the preposition directly before 'whom' ('At whom are you looking?').",
        bn: "স্বাভাবিক ইংরেজিতে Preposition শেষে বসে ('Who are you looking at?'), আর ফর্মাল ইংরেজিতে শুরুতে 'whom'-এর আগে বসে ('At whom are you looking?')।",
      },
    },
    {
      id: "l18-q10",
      prompt: {
        en: "Choose the right 'How' compound for each blank: '___ does it take to reach Kolkata, ___ is the station from here, and ___ do trains run?'",
        bn: "সঠিক 'How' প্রশ্নগুলো বেছে নিন: '___ does it take to reach Kolkata, ___ is the station from here, and ___ do trains run?'",
      },
      options: [
        "How far / How long / How many",
        "How long / How far / How often",
        "How much / How far / How long",
        "How often / How long / How far",
      ],
      correctIndex: 1,
      explanation: {
        en: "Duration → 'How long'; Distance → 'How far'; Frequency → 'How often'.",
        bn: "সময়কাল = 'How long', দূরত্ব = 'How far', এবং কত ঘন ঘন = 'How often'।",
      },
    },
  ],
};
