import React from "react";
import type { LessonWidget } from "@/curriculum/types";

type PatternKey = "AAA" | "ABA" | "ABB" | "ABC";

interface VerbRow {
  v1: string;
  v2: string;
  v3: string;
  bn: string;
  pattern: PatternKey;
  note?: string;
}

const IRREGULAR_VERBS: VerbRow[] = [
  // AAA — All 3 forms identical
  { v1: "bet", v2: "bet", v3: "bet", bn: "বাজি ধরা", pattern: "AAA" },
  { v1: "broadcast", v2: "broadcast", v3: "broadcast", bn: "সম্প্রচার করা", pattern: "AAA" },
  { v1: "burst", v2: "burst", v3: "burst", bn: "ফেটে যাওয়া", pattern: "AAA" },
  { v1: "cast", v2: "cast", v3: "cast", bn: "নিক্ষেপ করা / ভোট দেওয়া", pattern: "AAA" },
  { v1: "cost", v2: "cost", v3: "cost", bn: "দাম পড়া", pattern: "AAA" },
  { v1: "cut", v2: "cut", v3: "cut", bn: "কাটা", pattern: "AAA" },
  { v1: "hit", v2: "hit", v3: "hit", bn: "আঘাত করা", pattern: "AAA" },
  { v1: "hurt", v2: "hurt", v3: "hurt", bn: "ব্যথা দেওয়া", pattern: "AAA" },
  { v1: "let", v2: "let", v3: "let", bn: "অনুমতি দেওয়া", pattern: "AAA" },
  { v1: "put", v2: "put", v3: "put", bn: "রাখা", pattern: "AAA" },
  { v1: "quit", v2: "quit", v3: "quit", bn: "ছেড়ে দেওয়া", pattern: "AAA" },
  { v1: "read", v2: "read", v3: "read", bn: "পড়া", pattern: "AAA", note: "V1 /riːd/ → V2 & V3 /red/" },
  { v1: "set", v2: "set", v3: "set", bn: "স্থাপন করা / অস্ত যাওয়া", pattern: "AAA" },
  { v1: "shut", v2: "shut", v3: "shut", bn: "বন্ধ করা", pattern: "AAA" },
  { v1: "split", v2: "split", v3: "split", bn: "বিভক্ত করা", pattern: "AAA" },
  { v1: "spread", v2: "spread", v3: "spread", bn: "ছড়িয়ে দেওয়া", pattern: "AAA" },

  // ABA — V1 and V3 identical
  { v1: "become", v2: "became", v3: "become", bn: "হয়ে ওঠা", pattern: "ABA" },
  { v1: "come", v2: "came", v3: "come", bn: "আসা", pattern: "ABA" },
  { v1: "overcome", v2: "overcame", v3: "overcome", bn: "জয় করা / কাটিয়ে ওঠা", pattern: "ABA" },
  { v1: "run", v2: "ran", v3: "run", bn: "দৌড়ানো / চালানো", pattern: "ABA" },

  // ABB — V2 and V3 identical
  { v1: "bend", v2: "bent", v3: "bent", bn: "বাঁকানো", pattern: "ABB" },
  { v1: "bind", v2: "bound", v3: "bound", bn: "বাঁধা", pattern: "ABB" },
  { v1: "bleed", v2: "bled", v3: "bled", bn: "রক্তপাত হওয়া", pattern: "ABB" },
  { v1: "bring", v2: "brought", v3: "brought", bn: "আনা", pattern: "ABB" },
  { v1: "build", v2: "built", v3: "built", bn: "নির্মাণ করা", pattern: "ABB" },
  { v1: "buy", v2: "bought", v3: "bought", bn: "কেনা", pattern: "ABB" },
  { v1: "catch", v2: "caught", v3: "caught", bn: "ধরা", pattern: "ABB" },
  { v1: "deal", v2: "dealt", v3: "dealt", bn: "ব্যবহার বা লেনদেন করা", pattern: "ABB" },
  { v1: "dig", v2: "dug", v3: "dug", bn: "খনন করা", pattern: "ABB" },
  { v1: "feed", v2: "fed", v3: "fed", bn: "খাওয়ানো", pattern: "ABB" },
  { v1: "feel", v2: "felt", v3: "felt", bn: "অনুভব করা", pattern: "ABB" },
  { v1: "fight", v2: "fought", v3: "fought", bn: "লড়াই করা", pattern: "ABB" },
  { v1: "find", v2: "found", v3: "found", bn: "খুঁজে পাওয়া", pattern: "ABB" },
  { v1: "flee", v2: "fled", v3: "fled", bn: "পালিয়ে যাওয়া", pattern: "ABB" },
  { v1: "get", v2: "got", v3: "got / gotten", bn: "পাওয়া", pattern: "ABB", note: "UK: got | US: gotten" },
  { v1: "hang", v2: "hung", v3: "hung", bn: "ঝোলানো (বস্তু)", pattern: "ABB", note: "Execution: hanged / hanged" },
  { v1: "have", v2: "had", v3: "had", bn: "থাকা / খাওয়া", pattern: "ABB" },
  { v1: "hear", v2: "heard", v3: "heard", bn: "শোনা", pattern: "ABB" },
  { v1: "hold", v2: "held", v3: "held", bn: "ধরে রাখা", pattern: "ABB" },
  { v1: "keep", v2: "kept", v3: "kept", bn: "রাখা", pattern: "ABB" },
  { v1: "lay", v2: "laid", v3: "laid", bn: "রাখা / ডিম পাড়া", pattern: "ABB" },
  { v1: "lead", v2: "led", v3: "led", bn: "নেতৃত্ব দেওয়া", pattern: "ABB" },
  { v1: "leave", v2: "left", v3: "left", bn: "ত্যাগ করা / চলে যাওয়া", pattern: "ABB" },
  { v1: "lend", v2: "lent", v3: "lent", bn: "ধার দেওয়া", pattern: "ABB" },
  { v1: "lose", v2: "lost", v3: "lost", bn: "হারানো", pattern: "ABB" },
  { v1: "make", v2: "made", v3: "made", bn: "তৈরি করা", pattern: "ABB" },
  { v1: "mean", v2: "meant", v3: "meant", bn: "বোঝানো", pattern: "ABB" },
  { v1: "meet", v2: "met", v3: "met", bn: "সাক্ষাৎ করা", pattern: "ABB" },
  { v1: "pay", v2: "paid", v3: "paid", bn: "পরিশোধ করা", pattern: "ABB" },
  { v1: "say", v2: "said", v3: "said", bn: "বলা", pattern: "ABB" },
  { v1: "seek", v2: "sought", v3: "sought", bn: "খোঁজা / অন্বেষণ করা", pattern: "ABB" },
  { v1: "sell", v2: "sold", v3: "sold", bn: "বিক্রি করা", pattern: "ABB" },
  { v1: "send", v2: "sent", v3: "sent", bn: "পাঠানো", pattern: "ABB" },
  { v1: "shine", v2: "shone", v3: "shone", bn: "কিরণ দেওয়া / উজ্জ্বল হওয়া", pattern: "ABB" },
  { v1: "shoot", v2: "shot", v3: "shot", bn: "গুলি করা / শট নেওয়া", pattern: "ABB" },
  { v1: "sit", v2: "sat", v3: "sat", bn: "বসা", pattern: "ABB" },
  { v1: "sleep", v2: "slept", v3: "slept", bn: "ঘুমানো", pattern: "ABB" },
  { v1: "spend", v2: "spent", v3: "spent", bn: "খরচ করা / কাটানো", pattern: "ABB" },
  { v1: "stand", v2: "stood", v3: "stood", bn: "দাঁড়ানো", pattern: "ABB" },
  { v1: "stick", v2: "stuck", v3: "stuck", bn: "লেগে থাকা", pattern: "ABB" },
  { v1: "strike", v2: "struck", v3: "struck", bn: "আঘাত করা", pattern: "ABB" },
  { v1: "sweep", v2: "swept", v3: "swept", bn: "ঝাঁট দেওয়া", pattern: "ABB" },
  { v1: "teach", v2: "taught", v3: "taught", bn: "শেখানো", pattern: "ABB" },
  { v1: "tell", v2: "told", v3: "told", bn: "বলা", pattern: "ABB" },
  { v1: "think", v2: "thought", v3: "thought", bn: "চিন্তা করা", pattern: "ABB" },
  { v1: "understand", v2: "understood", v3: "understood", bn: "বোঝা", pattern: "ABB" },
  { v1: "weep", v2: "wept", v3: "wept", bn: "কাঁদা", pattern: "ABB" },
  { v1: "win", v2: "won", v3: "won", bn: "জয়ী হওয়া", pattern: "ABB" },
  { v1: "wind", v2: "wound", v3: "wound", bn: "পাকানো / দম দেওয়া", pattern: "ABB", note: "Injure: wound → wounded" },

  // ABC — All 3 forms different
  { v1: "arise", v2: "arose", v3: "arisen", bn: "উদ্ভূত হওয়া / জেগে ওঠা", pattern: "ABC" },
  { v1: "be", v2: "was / were", v3: "been", bn: "হওয়া / থাকা", pattern: "ABC" },
  { v1: "bear", v2: "bore", v3: "borne / born", bn: "বহন করা / সহ্য করা / জন্ম", pattern: "ABC", note: "Birth passive: was born" },
  { v1: "begin", v2: "began", v3: "begun", bn: "শুরু করা", pattern: "ABC" },
  { v1: "bite", v2: "bit", v3: "bitten", bn: "কামড়ানো", pattern: "ABC" },
  { v1: "blow", v2: "blew", v3: "blown", bn: "বাতাস বওয়া / ফুঁ দেওয়া", pattern: "ABC" },
  { v1: "break", v2: "broke", v3: "broken", bn: "ভাঙা", pattern: "ABC" },
  { v1: "choose", v2: "chose", v3: "chosen", bn: "বেছে নেওয়া", pattern: "ABC" },
  { v1: "do", v2: "did", v3: "done", bn: "করা", pattern: "ABC" },
  { v1: "draw", v2: "drew", v3: "drawn", bn: "আঁকা / টানা", pattern: "ABC" },
  { v1: "drink", v2: "drank", v3: "drunk", bn: "পান করা", pattern: "ABC" },
  { v1: "drive", v2: "drove", v3: "driven", bn: "গাড়ি চালানো", pattern: "ABC" },
  { v1: "eat", v2: "ate", v3: "eaten", bn: "খাওয়া", pattern: "ABC" },
  { v1: "fall", v2: "fell", v3: "fallen", bn: "পড়ে যাওয়া", pattern: "ABC" },
  { v1: "fly", v2: "flew", v3: "flown", bn: "ওড়া", pattern: "ABC" },
  { v1: "forbid", v2: "forbade", v3: "forbidden", bn: "নিষেধ করা", pattern: "ABC" },
  { v1: "forget", v2: "forgot", v3: "forgotten", bn: "ভুলে যাওয়া", pattern: "ABC" },
  { v1: "forgive", v2: "forgave", v3: "forgiven", bn: "ক্ষমা করা", pattern: "ABC" },
  { v1: "freeze", v2: "froze", v3: "frozen", bn: "জমে যাওয়া", pattern: "ABC" },
  { v1: "give", v2: "gave", v3: "given", bn: "দেওয়া", pattern: "ABC" },
  { v1: "go", v2: "went", v3: "gone", bn: "যাওয়া", pattern: "ABC" },
  { v1: "grow", v2: "grew", v3: "grown", bn: "বেড়ে ওঠা / চাষ করা", pattern: "ABC" },
  { v1: "hide", v2: "hid", v3: "hidden", bn: "লুকানো", pattern: "ABC" },
  { v1: "know", v2: "knew", v3: "known", bn: "জানা", pattern: "ABC" },
  { v1: "lie", v2: "lay", v3: "lain", bn: "শুয়ে থাকা", pattern: "ABC", note: "Untruth: lie → lied → lied" },
  { v1: "ride", v2: "rode", v3: "ridden", bn: "চড়া", pattern: "ABC" },
  { v1: "ring", v2: "rang", v3: "rung", bn: "ঘণ্টা বাজা", pattern: "ABC" },
  { v1: "rise", v2: "rose", v3: "risen", bn: "ওঠা / উদিত হওয়া", pattern: "ABC" },
  { v1: "see", v2: "saw", v3: "seen", bn: "দেখা", pattern: "ABC" },
  { v1: "shake", v2: "shook", v3: "shaken", bn: "ঝাঁকানো", pattern: "ABC" },
  { v1: "show", v2: "showed", v3: "shown", bn: "দেখানো", pattern: "ABC" },
  { v1: "shrink", v2: "shrank", v3: "shrunk", bn: "সংকুচিত হওয়া", pattern: "ABC" },
  { v1: "sing", v2: "sang", v3: "sung", bn: "গান গাওয়া", pattern: "ABC" },
  { v1: "sink", v2: "sank", v3: "sunk", bn: "ডুবে যাওয়া", pattern: "ABC" },
  { v1: "speak", v2: "spoke", v3: "spoken", bn: "কথা বলা", pattern: "ABC" },
  { v1: "steal", v2: "stole", v3: "stolen", bn: "চুরি করা", pattern: "ABC" },
  { v1: "swear", v2: "swore", v3: "sworn", bn: "শপথ করা", pattern: "ABC" },
  { v1: "swim", v2: "swam", v3: "swum", bn: "সাঁতার কাটা", pattern: "ABC" },
  { v1: "take", v2: "took", v3: "taken", bn: "নেওয়া", pattern: "ABC" },
  { v1: "tear", v2: "tore", v3: "torn", bn: "ছিঁড়ে ফেলা", pattern: "ABC" },
  { v1: "throw", v2: "threw", v3: "thrown", bn: "ছুঁড়ে ফেলা", pattern: "ABC" },
  { v1: "wake", v2: "woke", v3: "woken", bn: "জেগে ওঠা", pattern: "ABC" },
  { v1: "wear", v2: "wore", v3: "worn", bn: "পরিধান করা", pattern: "ABC" },
  { v1: "write", v2: "wrote", v3: "written", bn: "লেখা", pattern: "ABC" },
];

const VERB_GROUPS: { key: PatternKey; title: string; bn: string }[] = [
  { key: "AAA", title: "Group 1 — AAA (All 3 Forms Identical)", bn: "তিনটি রূপই এক (cut–cut–cut)" },
  { key: "ABA", title: "Group 2 — ABA (V1 & V3 Identical)", bn: "V1 ও V3 এক (come–came–come)" },
  { key: "ABB", title: "Group 3 — ABB (V2 & V3 Identical)", bn: "V2 ও V3 এক (buy–bought–bought)" },
  { key: "ABC", title: "Group 4 — ABC (All 3 Forms Different)", bn: "তিনটি রূপই ভিন্ন (go–went–gone)" },
];

type TimeKey = "past" | "present" | "future";
type AspectKey = "simple" | "continuous" | "perfect" | "perfect-continuous";

interface TenseEntry {
  id: string;
  name: string;
  time: TimeKey;
  aspect: AspectKey;
  formula: string;
  useCase: string;
  signals: string[];
  affirmative: string;
  negative: string;
  question: string;
  timelineLabel: string;
  bar?: { left: number; width: number };
  dots?: number[];
  ongoing?: boolean;
}

const TENSES: TenseEntry[] = [
  // PAST
  {
    id: "past-simple",
    name: "Past Simple",
    time: "past",
    aspect: "simple",
    formula: "S + V2 (or did + V1 in neg/q)",
    useCase: "Completed actions at a definite past time.",
    signals: ["yesterday", "last week", "in 2022", "two days ago"],
    affirmative: "She reviewed the pull request yesterday.",
    negative: "She did not review the pull request yesterday.",
    question: "Did she review the pull request yesterday?",
    timelineLabel: "Single finished event before now",
    dots: [24],
  },
  {
    id: "past-continuous",
    name: "Past Continuous",
    time: "past",
    aspect: "continuous",
    formula: "S + was/were + V-ing",
    useCase: "Action in progress at a specific past moment (often interrupted).",
    signals: ["while", "when", "at 8 p.m. yesterday", "all evening"],
    affirmative: "They were testing the API when the server restarted.",
    negative: "They were not testing the API when the server restarted.",
    question: "Were they testing the API when the server restarted?",
    timelineLabel: "Ongoing span inside the past",
    bar: { left: 16, width: 22 },
    dots: [28],
  },
  {
    id: "past-perfect",
    name: "Past Perfect",
    time: "past",
    aspect: "perfect",
    formula: "S + had + V3",
    useCase: "An earlier past action completed before another past action.",
    signals: ["before", "after", "by the time", "already"],
    affirmative: "The train had left before we reached the platform.",
    negative: "The train had not left before we reached the platform.",
    question: "Had the train left before you reached the platform?",
    timelineLabel: "First past event completed prior to a second",
    dots: [14, 34],
  },
  {
    id: "past-perfect-continuous",
    name: "Past Perfect Continuous",
    time: "past",
    aspect: "perfect-continuous",
    formula: "S + had been + V-ing",
    useCase: "Duration of an ongoing activity leading up to a past moment.",
    signals: ["for two hours", "since morning", "before", "until"],
    affirmative: "He had been driving for four hours before he stopped.",
    negative: "He had not been driving long before he stopped.",
    question: "Had he been driving long before he stopped?",
    timelineLabel: "Continuous duration ending at a past reference point",
    bar: { left: 10, width: 24 },
    dots: [34],
  },

  // PRESENT
  {
    id: "present-simple",
    name: "Present Simple",
    time: "present",
    aspect: "simple",
    formula: "S + V1 (-s/-es for he/she/it)",
    useCase: "Habits, routines, general truths, and fixed timetables.",
    signals: ["usually", "every day", "always", "often"],
    affirmative: "Water boils at 100 degrees Celsius.",
    negative: "She does not drink coffee after 6 p.m.",
    question: "Does the library open on Sundays?",
    timelineLabel: "Repeated or timeless fact across past, now, and future",
    dots: [20, 35, 50, 65, 80],
  },
  {
    id: "present-continuous",
    name: "Present Continuous",
    time: "present",
    aspect: "continuous",
    formula: "S + am/is/are + V-ing",
    useCase: "Actions happening right now, temporary states, or arranged near-future plans.",
    signals: ["now", "right now", "at the moment", "currently"],
    affirmative: "I am drafting the design spec right now.",
    negative: "I am not drafting the design spec right now.",
    question: "Are you drafting the design spec right now?",
    timelineLabel: "In progress around the present moment",
    bar: { left: 40, width: 20 },
    dots: [50],
  },
  {
    id: "present-perfect",
    name: "Present Perfect",
    time: "present",
    aspect: "perfect",
    formula: "S + have/has + V3",
    useCase: "Past actions with present relevance, life experience, or unfinished time periods.",
    signals: ["already", "yet", "ever", "just", "since", "for"],
    affirmative: "We have published three lessons this week.",
    negative: "We have not published the quiz yet.",
    question: "Have you ever visited Darjeeling?",
    timelineLabel: "Past action connected directly to now",
    bar: { left: 26, width: 24 },
    dots: [26, 50],
  },
  {
    id: "present-perfect-continuous",
    name: "Present Perfect Continuous",
    time: "present",
    aspect: "perfect-continuous",
    formula: "S + have/has been + V-ing",
    useCase: "Emphasizes duration or ongoing activity from the past up to right now.",
    signals: ["since 8 a.m.", "for three hours", "lately", "all day"],
    affirmative: "She has been studying since 7 a.m.",
    negative: "She has not been sleeping well lately.",
    question: "How long have you been learning English?",
    timelineLabel: "Started in the past, still continuing through now",
    bar: { left: 24, width: 32 },
    ongoing: true,
  },

  // FUTURE
  {
    id: "future-simple",
    name: "Future Simple",
    time: "future",
    aspect: "simple",
    formula: "S + will + V1",
    useCase: "Spontaneous decisions, promises, offers, and general predictions.",
    signals: ["tomorrow", "soon", "next month", "probably"],
    affirmative: "I will send the updated notes shortly.",
    negative: "I will not forget to lock the studio.",
    question: "Will you join the review call at four?",
    timelineLabel: "Single event after now",
    dots: [74],
  },
  {
    id: "future-continuous",
    name: "Future Continuous",
    time: "future",
    aspect: "continuous",
    formula: "S + will be + V-ing",
    useCase: "Action that will be in progress at a specific future time.",
    signals: ["this time tomorrow", "at 9 p.m.", "next Monday morning"],
    affirmative: "At 9 p.m., we will be boarding the flight.",
    negative: "At 9 p.m., we will not be checking emails.",
    question: "Will you be working from home tomorrow?",
    timelineLabel: "Ongoing span at a future point",
    bar: { left: 64, width: 20 },
    dots: [74],
  },
  {
    id: "future-perfect",
    name: "Future Perfect",
    time: "future",
    aspect: "perfect",
    formula: "S + will have + V3",
    useCase: "Action that will already be finished before a specific future deadline.",
    signals: ["by Friday", "by next year", "by the time"],
    affirmative: "By Friday, the team will have finished the migration.",
    negative: "By noon, they will not have packed every box.",
    question: "Will you have completed the course by June?",
    timelineLabel: "Completed before a chosen future deadline",
    bar: { left: 50, width: 28 },
    dots: [78],
  },
  {
    id: "future-perfect-continuous",
    name: "Future Perfect Continuous",
    time: "future",
    aspect: "perfect-continuous",
    formula: "S + will have been + V-ing",
    useCase: "Duration of an ongoing activity measured up to a future milestone.",
    signals: ["for ten years by...", "by December", "since..."],
    affirmative: "In June, he will have been teaching for ten years.",
    negative: "He will not have been living there long by March.",
    question: "How long will you have been working here by 2027?",
    timelineLabel: "Continuous span reaching a future milestone",
    bar: { left: 38, width: 46 },
    dots: [84],
    ongoing: true,
  },
];

interface BookWidgetTablesProps {
  widget: LessonWidget;
  lessonNumber: string;
  showBn: boolean;
}

export function BookWidgetTables({
  widget,
  lessonNumber,
  showBn,
}: BookWidgetTablesProps) {
  if (widget === "irregular-verbs") {
    return (
      <div className="space-y-4 pt-1">
        {VERB_GROUPS.map((group) => {
          const rows = IRREGULAR_VERBS.filter((v) => v.pattern === group.key);
          return (
            <div key={group.key} className="book-table-wrap overflow-x-auto">
              <div className="book-table-caption mb-1.5 text-[11px] font-bold tracking-wide uppercase text-neutral-700">
                {group.title} ({rows.length} Verbs)
                {showBn && (
                  <span className="ml-1.5 font-normal normal-case text-neutral-500">
                    — {group.bn}
                  </span>
                )}
              </div>
              <table className="w-full border-collapse border border-neutral-300 text-left text-[11px]">
                <thead>
                  <tr className="bg-neutral-100">
                    <th className="border border-neutral-300 px-2.5 py-1.5 font-bold text-neutral-900">
                      V1 (Base)
                    </th>
                    <th className="border border-neutral-300 px-2.5 py-1.5 font-bold text-neutral-900">
                      V2 (Past)
                    </th>
                    <th className="border border-neutral-300 px-2.5 py-1.5 font-bold text-neutral-900">
                      V3 (Past Participle)
                    </th>
                    {showBn && (
                      <th className="border border-neutral-300 px-2.5 py-1.5 font-bold text-neutral-900">
                        বাংলা অর্থ
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, idx) => (
                    <tr
                      key={row.v1}
                      className={idx % 2 === 1 ? "bg-neutral-50/70" : "bg-white"}
                    >
                      <td className="border border-neutral-300 px-2.5 py-1.5 font-semibold text-neutral-900">
                        {row.v1}
                        {row.note && (
                          <div className="text-[9.5px] font-normal text-neutral-500">
                            {row.note}
                          </div>
                        )}
                      </td>
                      <td className="border border-neutral-300 px-2.5 py-1.5 font-mono text-neutral-800">
                        {row.v2}
                      </td>
                      <td className="border border-neutral-300 px-2.5 py-1.5 font-mono text-neutral-800">
                        {row.v3}
                      </td>
                      {showBn && (
                        <td className="border border-neutral-300 px-2.5 py-1.5 text-neutral-700">
                          {row.bn}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}
      </div>
    );
  }

  if (widget === "tense-matrix") {
    const filterTime: TimeKey | null =
      lessonNumber === "19"
        ? "present"
        : lessonNumber === "20"
          ? "past"
          : lessonNumber === "21"
            ? "future"
            : null;

    const entries = filterTime
      ? TENSES.filter((t) => t.time === filterTime)
      : TENSES;

    const captionLabel = filterTime
      ? `${filterTime.charAt(0).toUpperCase() + filterTime.slice(1)} Tenses Visual Matrix (Formula, Signals & Forms)`
      : "Complete 12-Tense Visual Matrix";

    return (
      <div className="book-table-wrap overflow-x-auto pt-1">
        <div className="book-table-caption mb-1.5 text-[11px] font-bold tracking-wide uppercase text-neutral-700">
          {captionLabel}
        </div>
        <table className="w-full border-collapse border border-neutral-300 text-left text-[11px]">
          <thead>
            <tr className="bg-neutral-100">
              <th className="border border-neutral-300 px-2.5 py-2 font-bold text-neutral-900">
                Tense &amp; Formula
              </th>
              <th className="border border-neutral-300 px-2.5 py-2 font-bold text-neutral-900">
                Core Use &amp; Signal Words
              </th>
              <th className="border border-neutral-300 px-2.5 py-2 font-bold text-neutral-900">
                Positive (+) / Negative (−) / Question (?)
              </th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry, idx) => (
              <tr
                key={entry.id}
                className={idx % 2 === 1 ? "bg-neutral-50/70" : "bg-white"}
              >
                <td className="border border-neutral-300 px-2.5 py-2 align-top">
                  <div className="font-bold text-neutral-900">{entry.name}</div>
                  <div className="mt-1 font-mono text-[10.5px] text-neutral-900">
                    {entry.formula}
                  </div>
                </td>
                <td className="border border-neutral-300 px-2.5 py-2 align-top">
                  <div className="text-neutral-800">{entry.useCase}</div>
                  <div className="mt-1 text-[10px] text-neutral-500">
                    <span className="font-semibold text-neutral-700">Signals:</span> 
                    {entry.signals.join(" · ")}
                  </div>
                </td>
                <td className="border border-neutral-300 px-2.5 py-2 align-top space-y-1 text-[10.5px]">
                  <div>
                    <span className="font-bold text-emerald-800">+</span> 
                    {entry.affirmative}
                  </div>
                  <div>
                    <span className="font-bold text-rose-800">−</span> 
                    {entry.negative}
                  </div>
                  <div>
                    <span className="font-bold text-neutral-800">?</span> 
                    {entry.question}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (widget === "voice-transformer") {
    const isAdvanced = lessonNumber === "42";
    const rows = isAdvanced
      ? [
          ["Non-'by' Preposition", "Thick smoke filled the kitchen.", "The kitchen was filled WITH thick smoke."],
          ["Double Object (Retained)", "The principal awarded Riya a gold medal.", "Riya was awarded a gold medal (by the principal)."],
          ["'Who' Interrogative", "Who composed Gitanjali?", "By whom was Gitanjali composed?"],
          ["Negative Imperative", "Do not disturb him.", "Let him not be disturbed."],
          ["Personal Reporting (C1)", "Experts think this arch was carved in 1720.", "This arch is thought to have been carved in 1720."],
          ["Causative 'Make' (Restore 'to')", "The officer made everyone wait outside.", "Everyone was made TO wait outside."],
        ]
      : [
          ["Present Simple", "Suman writes clean code.", "Clean code is written by Suman."],
          ["Present Continuous", "The crew is repairing the pipes.", "The pipes are being repaired by the crew."],
          ["Present Perfect", "Riya has published sixty lessons.", "Sixty lessons have been published by Riya."],
          ["Past Simple", "She baked a mango cake.", "A mango cake was baked by her."],
          ["Past Continuous", "Kabir was reviewing two PRs.", "Two PRs were being reviewed by Kabir."],
          ["Past Perfect", "Volunteers had distributed 300 blankets.", "300 blankets had been distributed by volunteers."],
          ["Future Simple", "The team will launch the exporter.", "The exporter will be launched by the team."],
          ["Future Perfect", "Ananya will have tested the build.", "The build will have been tested by Ananya."],
          ["Modal (must)", "We must protect old manuscripts.", "Old manuscripts must be protected."],
          ["Perfect Modal", "Someone should have locked the gate.", "The gate should have been locked."],
        ];

    return (
      <div className="book-table-wrap overflow-x-auto pt-1">
        <div className="book-table-caption mb-1.5 text-[11px] font-bold tracking-wide uppercase text-neutral-700">
          {isAdvanced
            ? "Voice Transformer Quick-Reference: 6 Advanced Passive Patterns"
            : "Voice Transformer Quick-Reference: 8 Passive Tenses + Modals"}
        </div>
        <table className="w-full border-collapse border border-neutral-300 text-left text-[11px]">
          <thead>
            <tr className="bg-neutral-100">
              <th className="border border-neutral-300 px-2.5 py-1.5 font-bold text-neutral-900">
                Structure
              </th>
              <th className="border border-neutral-300 px-2.5 py-1.5 font-bold text-neutral-900">
                Active Voice
              </th>
              <th className="border border-neutral-300 px-2.5 py-1.5 font-bold text-neutral-900">
                Passive Voice
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, act, pas], idx) => (
              <tr
                key={label}
                className={idx % 2 === 1 ? "bg-neutral-50/70" : "bg-white"}
              >
                <td className="border border-neutral-300 px-2.5 py-1.5 font-semibold text-neutral-900">
                  {label}
                </td>
                <td className="border border-neutral-300 px-2.5 py-1.5 text-neutral-700">
                  {act}
                </td>
                <td className="border border-neutral-300 px-2.5 py-1.5 font-medium text-neutral-900">
                  {pas}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (widget === "error-lab") {
    const cases = [
      ["S", "One of the architects who *works* here has signed.", "who WORK (matches plural 'architects')"],
      ["T", "Kabir *has completed* his diploma three years ago.", "COMPLETED ('ago' requires Past Simple)"],
      ["P", "Strictly between you and *I*, this layout is cleaner.", "between you and ME (object after prep)"],
      ["M", "*Being a foggy morning*, passengers waited indoors.", "IT being a foggy morning (avoid dangling)"],
      ["P", "Interns look forward to *receive* feedback.", "to RECEIVING (preposition 'to' + V-ing)"],
      ["C", "Scarcely had it begun *than* a storm struck.", "WHEN a storm struck ('Scarcely...when')"],
      ["W", "They supplied all the necessary *informations*.", "INFORMATION (strictly uncountable)"],
    ];

    return (
      <div className="book-table-wrap overflow-x-auto pt-1">
        <div className="book-table-caption mb-1.5 text-[11px] font-bold tracking-wide uppercase text-neutral-700">
          Error-Spotting Lab — 7-Point S-T-P-M-P-C-W Mini-Cases
        </div>
        <table className="w-full border-collapse border border-neutral-300 text-left text-[11px]">
          <thead>
            <tr className="bg-neutral-100">
              <th className="border border-neutral-300 px-2 py-1.5 font-bold text-neutral-900">
                Scan
              </th>
              <th className="border border-neutral-300 px-2.5 py-1.5 font-bold text-neutral-900">
                Spotted Error (*Marked*)
              </th>
              <th className="border border-neutral-300 px-2.5 py-1.5 font-bold text-neutral-900">
                Exact Repair
              </th>
            </tr>
          </thead>
          <tbody>
            {cases.map(([code, err, fix], idx) => (
              <tr
                key={`${code}-${idx}`}
                className={idx % 2 === 1 ? "bg-neutral-50/70" : "bg-white"}
              >
                <td className="border border-neutral-300 px-2 py-1.5 text-center font-mono font-bold text-neutral-900">
                  {code}
                </td>
                <td className="border border-neutral-300 px-2.5 py-1.5 text-neutral-700">
                  {err}
                </td>
                <td className="border border-neutral-300 px-2.5 py-1.5 font-medium text-emerald-900">
                  {fix}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return null;
}
