export type DictationCategory =
  | "everyday"
  | "homophones"
  | "exam-sentences"
  | "punctuation";

export interface DictationItem {
  id: string;
  category: DictationCategory;
  cefr: "A2" | "B1" | "B2" | "C1";
  text: string;
  bn: string;
  focusTip: string;
}

export const DICTATION_ITEMS: DictationItem[] = [
  {
    id: "dic-e-01",
    category: "everyday",
    cefr: "A2",
    text: "Please remember to bring your library card tomorrow morning.",
    bn: "অনুগ্রহ করে আগামীকাল সকালে তোমার লাইব্রেরি কার্ডটি আনতে মনে রেখো।",
    focusTip: "Double consonant in 'tomorrow' (one m, two r's).",
  },
  {
    id: "dic-e-02",
    category: "everyday",
    cefr: "A2",
    text: "The morning train arrived fifteen minutes earlier than scheduled.",
    bn: "সকালের ট্রেনটি নির্ধারিত সময়ের পনেরো মিনিট আগেই পৌঁছে গেল।",
    focusTip: "Check silent/soft spelling in 'scheduled' and 'earlier'.",
  },
  {
    id: "dic-e-03",
    category: "everyday",
    cefr: "B1",
    text: "She has been preparing for the scholarship interview since January.",
    bn: "সে জানুয়ারি মাস থেকে বৃত্তির ইন্টারভিউয়ের জন্য প্রস্তুতি নিচ্ছে।",
    focusTip: "Capitalize 'January' and check 'scholarship'.",
  },
  {
    id: "dic-e-04",
    category: "everyday",
    cefr: "B1",
    text: "Although the weather was chilly, we enjoyed walking beside the river.",
    bn: "আবহাওয়া ঠান্ডা হওয়া সত্ত্বেও আমরা নদীর ধার দিয়ে হাঁটা উপভোগ করেছিলাম।",
    focusTip: "Comma after the opening 'Although' clause.",
  },
  {
    id: "dic-e-05",
    category: "everyday",
    cefr: "B1",
    text: "Could you explain how to solve this geometry problem step by step?",
    bn: "তুমি কি ধাপে ধাপে এই জ্যামিতির সমস্যাটি সমাধান করার উপায় ব্যাখ্যা করতে পারবে?",
    focusTip: "Polite question ends with a question mark (?).",
  },
  {
    id: "dic-e-06",
    category: "everyday",
    cefr: "B2",
    text: "Regular revision strengthens memory far more effectively than late-night cramming.",
    bn: "রাত জেগে মুখস্থ করার চেয়ে নিয়মিত পুনরাবৃত্তি স্মৃতিশক্তিকে অনেক বেশি দৃঢ় করে।",
    focusTip: "Check 'strengthens', 'effectively', and hyphen in 'late-night'.",
  },

  {
    id: "dic-h-01",
    category: "homophones",
    cefr: "B1",
    text: "Their teacher told them to leave their notebooks over there.",
    bn: "তাদের শিক্ষক তাদের খাতাগুলো ওখানে রাখতে বললেন।",
    focusTip: "Distinguish possessive 'their' vs. location 'there'.",
  },
  {
    id: "dic-h-02",
    category: "homophones",
    cefr: "B2",
    text: "Poor sleep can seriously affect your concentration and have a negative effect on exam scores.",
    bn: "অপর্যাপ্ত ঘুম তোমার মনোযোগে মারাত্মক প্রভাব ফেলতে পারে এবং পরীক্ষার নম্বরে নেতিবাচক ফল আনতে পারে।",
    focusTip: "'Affect' is the verb; 'effect' is the noun.",
  },
  {
    id: "dic-h-03",
    category: "homophones",
    cefr: "B2",
    text: "The school principal spoke warmly about the principle of honesty.",
    bn: "স্কুলের অধ্যক্ষ সততার আদর্শ নিয়ে আন্তরিকভাবে কথা বললেন।",
    focusTip: "'Principal' (head of school) vs. 'principle' (moral rule).",
  },
  {
    id: "dic-h-04",
    category: "homophones",
    cefr: "B1",
    text: "Everyone accepted the invitation except my younger cousin.",
    bn: "আমার ছোট তুতো ভাই ছাড়া সবাই নিমন্ত্রণটি গ্রহণ করল।",
    focusTip: "'Accepted' (received willingly) vs. 'except' (excluding).",
  },
  {
    id: "dic-h-05",
    category: "homophones",
    cefr: "B2",
    text: "The stationery shop sells notebooks, while the bus remained stationary at the signal.",
    bn: "স্টেশনারি দোকানে খাতা বিক্রি হয়, আর বাসটি সিগন্যালে স্থির দাঁড়িয়ে রইল।",
    focusTip: "'Stationery' (-ery = paper/pens) vs. 'stationary' (-ary = still).",
  },
  {
    id: "dic-h-06",
    category: "homophones",
    cefr: "B2",
    text: "Please check whether the weather will remain clear for our cricket match.",
    bn: "অনুগ্রহ করে দেখো আমাদের ক্রিকেট ম্যাচের জন্য আবহাওয়া পরিষ্কার থাকবে কিনা।",
    focusTip: "'Whether' (if) vs. 'weather' (climate/sky).",
  },

  {
    id: "dic-x-01",
    category: "exam-sentences",
    cefr: "B2",
    text: "The committee reached a unanimous decision to accommodate all applicants.",
    bn: "কমিটি সকল আবেদনকারীর স্থান সংকুলান করার বিষয়ে সর্বসম্মত সিদ্ধান্ত নিয়েছে।",
    focusTip: "Classic exam spellings: 'committee' (mm-tt-ee), 'unanimous', 'accommodate' (cc-mm).",
  },
  {
    id: "dic-x-02",
    category: "exam-sentences",
    cefr: "B2",
    text: "Necessary precautions were taken before the scientific exhibition began.",
    bn: "বিজ্ঞান প্রদর্শনী শুরু হওয়ার আগে প্রয়োজনীয় সতর্কতা অবলম্বন করা হয়েছিল।",
    focusTip: "'Necessary' (one c, two s's), 'precautions', 'exhibition'.",
  },
  {
    id: "dic-x-03",
    category: "exam-sentences",
    cefr: "C1",
    text: "Her meticulous perseverance eventually yielded extraordinary academic achievements.",
    bn: "তার খুঁটিনাটি যত্নশীল অধ্যবসায় অবশেষে অসাধারণ একাডেমিক সাফল্য এনে দিল।",
    focusTip: "Watch 'meticulous', 'perseverance', 'yielded', and 'achievements'.",
  },
  {
    id: "dic-x-04",
    category: "exam-sentences",
    cefr: "C1",
    text: "Environmental sustainability requires conscientious effort from every citizen.",
    bn: "পরিবেশগত স্থায়িত্বের জন্য প্রতিটি নাগরিকের সচেতন প্রচেষ্টা প্রয়োজন।",
    focusTip: "Watch 'sustainability' and 'conscientious'.",
  },
  {
    id: "dic-x-05",
    category: "exam-sentences",
    cefr: "B2",
    text: "Neither the captain nor the players were disappointed by the sudden rain.",
    bn: "হঠাৎ বৃষ্টিতে অধিনায়ক বা খেলোয়াড় কেউই হতাশ হননি।",
    focusTip: "Check 'disappointed' (one s, two p's) and 'neither ... nor'.",
  },
  {
    id: "dic-x-06",
    category: "exam-sentences",
    cefr: "C1",
    text: "Effective communication depends on clarity, brevity, and grammatical precision.",
    bn: "কার্যকর যোগাযোগ নির্ভর করে স্পষ্টতা, সংক্ষিপ্ততা এবং ব্যাকরণগত নির্ভুলতার ওপর।",
    focusTip: "Watch 'brevity', 'grammatical', and 'precision'.",
  },

  {
    id: "dic-p-01",
    category: "punctuation",
    cefr: "B1",
    text: "It's important to check a cat's paws after it walks through wet mud.",
    bn: "ভেজা কাদার মধ্য দিয়ে হাঁটার পর বিড়ালের থাবা পরীক্ষা করা গুরুত্বপূর্ণ।",
    focusTip: "'It's' = 'it is'; 'cat's' = possessive apostrophe.",
  },
  {
    id: "dic-p-02",
    category: "punctuation",
    cefr: "B1",
    text: "Wait, didn't you say you'd finish the assignment before Friday?",
    bn: "দাঁড়াও, তুমি কি বলোনি যে শুক্রবারের আগেই অ্যাসাইনমেন্টটি শেষ করবে?",
    focusTip: "Contractions 'didn't' & 'you'd', comma after 'Wait', question mark at end.",
  },
  {
    id: "dic-p-03",
    category: "punctuation",
    cefr: "B2",
    text: "She packed three essentials: a notebook, a fountain pen, and a dictionary.",
    bn: "সে তিনটি প্রয়োজনীয় জিনিস গুছিয়ে নিল: একটি খাতা, একটি ফাউন্টেন পেন এবং একটি অভিধান।",
    focusTip: "Colon introducing a list + commas separating items.",
  },
  {
    id: "dic-p-04",
    category: "punctuation",
    cefr: "B2",
    text: "The monsoon arrived late; however, the harvest was surprisingly abundant.",
    bn: "বর্ষা দেরিতে এলেও ফসল আশ্চর্যজনকভাবে প্রচুর হয়েছিল।",
    focusTip: "Semicolon before 'however,' and comma immediately after it.",
  },
  {
    id: "dic-p-05",
    category: "punctuation",
    cefr: "B1",
    text: "You're going to love your new desk once it's set up by the window.",
    bn: "জানালার পাশে সাজিয়ে নেওয়ার পর তোমার নতুন ডেস্কটি তোমার খুব ভালো লাগবে।",
    focusTip: "'You're' (you are) vs. 'your' (possessive) vs. 'it's' (it is).",
  },
  {
    id: "dic-p-06",
    category: "punctuation",
    cefr: "C1",
    text: "No matter how difficult a rule appears, patient practice makes it second nature.",
    bn: "যেকোনো নিয়ম যত কঠিনই মনে হোক না কেন, ধৈর্যশীল অনুশীলন তাকে সহজাত করে তোলে।",
    focusTip: "Comma separating introductory adverbial clause from main clause.",
  },
];
