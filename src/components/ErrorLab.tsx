"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  CheckCircle2,
  XCircle,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  ShieldCheck,
  BookOpen,
  Shuffle,
} from "lucide-react";
import { useLanguage } from "./LanguageProvider";

type ScanCode = "S" | "T" | "P1" | "M" | "P2" | "C" | "W" | "OK";

interface ScanCheckpoint {
  code: Exclude<ScanCode, "OK">;
  letter: string;
  label: string;
  bnLabel: string;
}

const CHECKPOINTS: ScanCheckpoint[] = [
  { code: "S", letter: "S", label: "Subject–Verb", bnLabel: "কর্তা-ক্রিয়া" },
  { code: "T", letter: "T", label: "Tense / Cond.", bnLabel: "Tense ও শর্ত" },
  { code: "P1", letter: "P", label: "Pronouns", bnLabel: "সর্বনাম" },
  { code: "M", letter: "M", label: "Modifiers", bnLabel: "Modifier" },
  { code: "P2", letter: "P", label: "Prep / Verbs", bnLabel: "Preposition" },
  { code: "C", letter: "C", label: "Conj / Parallel", bnLabel: "সংযোজক ও তুলনা" },
  { code: "W", letter: "W", label: "Word / Redund.", bnLabel: "শব্দচয়ন ও বাহুল্য" },
];

interface ErrorLabItem {
  id: string;
  checkpoint: ScanCode;
  segments: [string, string, string];
  /** 0 = (A), 1 = (B), 2 = (C), 3 = (D) No Error */
  errorIndex: 0 | 1 | 2 | 3;
  corrected: string;
  lessonHref: string;
  lessonLabel: string;
  explanation: { en: string; bn: string };
}

const ERROR_LAB_ITEMS: ErrorLabItem[] = [
  {
    id: "el-1",
    checkpoint: "S",
    segments: [
      "One of the senior architects",
      "who works on the transit portal",
      "has approved the final blueprint.",
    ],
    errorIndex: 1,
    corrected:
      "One of the senior architects who WORK on the transit portal has approved the final blueprint.",
    lessonHref: "/lessons/stage-3/subject-verb-agreement",
    lessonLabel: "Lesson 24 · Subject–Verb Agreement",
    explanation: {
      en: "In 'one of the [Plural Noun] who...', the relative pronoun 'who' refers to plural 'architects' → 'who WORK' (while main verb 'has approved' matches singular 'One').",
      bn: "'one of the [বহুবচন Noun] who...' গঠনে 'who' বহুবচন 'architects'-কে নির্দেশ করে, তাই 'who work' হবে।",
    },
  },
  {
    id: "el-2",
    checkpoint: "S",
    segments: [
      "Neither the project manager",
      "nor his two frontend interns",
      "was informed about the midnight rollout.",
    ],
    errorIndex: 2,
    corrected:
      "Neither the project manager nor his two frontend interns WERE informed about the midnight rollout.",
    lessonHref: "/lessons/stage-3/subject-verb-agreement",
    lessonLabel: "Lesson 24 · Subject–Verb Agreement",
    explanation: {
      en: "With 'neither ... nor', the verb agrees with the NEAREST subject ('his two frontend interns' = plural) → 'were informed'.",
      bn: "'neither ... nor' থাকলে Verb সবচেয়ে কাছের Subject ('two frontend interns' = বহুবচন) অনুযায়ী 'were informed' হয়।",
    },
  },
  {
    id: "el-3",
    checkpoint: "T",
    segments: [
      "Kabir has completed",
      "his diploma in civil engineering",
      "in Kharagpur three years ago.",
    ],
    errorIndex: 0,
    corrected:
      "Kabir COMPLETED his diploma in civil engineering in Kharagpur three years ago.",
    lessonHref: "/lessons/stage-3/past-tenses",
    lessonLabel: "Lesson 20 · Past Tenses",
    explanation: {
      en: "Finished past time marker ('three years ago') forbids Present Perfect → use Past Simple 'completed'.",
      bn: "'three years ago'-এর মতো নির্দিষ্ট অতীত সময়ের সাথে Present Perfect বসে না—Past Simple ('completed') বসবে।",
    },
  },
  {
    id: "el-4",
    checkpoint: "T",
    segments: [
      "Had Riya noticed",
      "the missing environment key earlier,",
      "the production build would not fail.",
    ],
    errorIndex: 2,
    corrected:
      "Had Riya noticed the missing environment key earlier, the production build WOULD NOT HAVE FAILED.",
    lessonHref: "/lessons/stage-5/conditionals-and-alternatives",
    lessonLabel: "Lesson 44 · Conditionals",
    explanation: {
      en: "3rd Conditional Inversion ('Had Riya noticed') requires 'would + have + V3' in the main clause ('would not have failed').",
      bn: "3rd Conditional Inversion ('Had Riya noticed')-এর মূল ক্লজে সর্বদা 'would have + V3' ('would not have failed') বসে।",
    },
  },
  {
    id: "el-5",
    checkpoint: "P1",
    segments: [
      "One must always honour",
      "his commitments if one wishes",
      "to build lasting credibility.",
    ],
    errorIndex: 1,
    corrected:
      "One must always honour ONE'S commitments if one wishes to build lasting credibility.",
    lessonHref: "/lessons/stage-1/pronouns-and-person",
    lessonLabel: "Lesson 07 · Pronouns & Person",
    explanation: {
      en: "Indefinite pronoun 'One' must remain consistent throughout the sentence ('one's commitments'), never shifting to 'his'.",
      bn: "Subject 'One' থাকলে তার Possessive সবসময় 'one's' হয়—কখনো 'his' নয়।",
    },
  },
  {
    id: "el-6",
    checkpoint: "P1",
    segments: [
      "Strictly between you and I,",
      "the matte charcoal dark theme",
      "reads far more comfortably at night.",
    ],
    errorIndex: 0,
    corrected:
      "Strictly between you and ME, the matte charcoal dark theme reads far more comfortably at night.",
    lessonHref: "/lessons/stage-1/pronouns-and-person",
    lessonLabel: "Lesson 07 · Pronouns & Person",
    explanation: {
      en: "'Between' is a preposition, so both pronouns after it MUST be in Objective Case → 'between you and me'.",
      bn: "'Between' একটি Preposition—তাই এর পরে Subject Pronoun 'I' নয়, Object Pronoun 'me' বসে।",
    },
  },
  {
    id: "el-7",
    checkpoint: "M",
    segments: [
      "Being a dense foggy morning,",
      "the morning express passengers decided",
      "to wait inside the station tea stall.",
    ],
    errorIndex: 0,
    corrected:
      "IT being a dense foggy morning, the morning express passengers decided to wait inside the station tea stall.",
    lessonHref: "/lessons/stage-6/misplaced-dangling-modifiers",
    lessonLabel: "Lesson 50 · Misplaced & Dangling Modifiers",
    explanation: {
      en: "Dangling participle! The passengers are NOT a foggy morning—add dummy 'It' to form a clean Nominative Absolute ('It being a dense foggy morning,').",
      bn: "যাত্রীরা নিজেরা কুয়াশাচ্ছন্ন সকাল নয়! ভিন্ন Subject হওয়ায় শুরুতে 'It' বসিয়ে 'It being a dense foggy morning,' লিখতে হবে।",
    },
  },
  {
    id: "el-8",
    checkpoint: "M",
    segments: [
      "To prevent sudden memory leaks,",
      "old WebSocket event listeners",
      "must be cleaned up before reconnecting.",
    ],
    errorIndex: 1,
    corrected:
      "To prevent sudden memory leaks, DEVELOPERS must clean up old WebSocket event listeners before reconnecting.",
    lessonHref: "/lessons/stage-6/misplaced-dangling-modifiers",
    lessonLabel: "Lesson 50 · Misplaced & Dangling Modifiers",
    explanation: {
      en: "Dangling Infinitive of Purpose: 'listeners' do not intend to prevent leaks—put the human agent ('developers') directly after the comma!",
      bn: "'To prevent memory leaks'-এর কর্তা 'listeners' নয়—কমার ঠিক পরে প্রকৃত কর্তা 'developers' বসাতে হবে।",
    },
  },
  {
    id: "el-9",
    checkpoint: "P2",
    segments: [
      "All newly hired interns look forward",
      "to receive constructive feedback",
      "during Friday's architecture review.",
    ],
    errorIndex: 1,
    corrected:
      "All newly hired interns look forward to RECEIVING constructive feedback during Friday's architecture review.",
    lessonHref: "/lessons/stage-4/infinitives-and-gerunds",
    lessonLabel: "Lesson 33 · Infinitives & Gerunds",
    explanation: {
      en: "In 'look forward to', 'to' is a Preposition (not an infinitive marker), so it MUST take a Gerund ('to receiving').",
      bn: "'look forward to'-এর 'to' হলো Preposition, তাই এর পরে সবসময় V-ing ('receiving') বসে।",
    },
  },
  {
    id: "el-10",
    checkpoint: "P2",
    segments: [
      "Despite of encountering",
      "two unexpected database timeouts,",
      "the migration completed ahead of schedule.",
    ],
    errorIndex: 0,
    corrected:
      "DESPITE encountering (or: IN SPITE OF encountering) two unexpected database timeouts, the migration completed ahead of schedule.",
    lessonHref: "/lessons/stage-4/prepositions",
    lessonLabel: "Lesson 29 · Prepositions",
    explanation: {
      en: "NEVER place 'of' after 'Despite'—use either 'Despite + V-ing/Noun' or 'In spite of + V-ing/Noun'.",
      bn: "'Despite'-এর পরে কখনো 'of' বসে না—শুধু 'Despite' অথবা 'In spite of' বসবে।",
    },
  },
  {
    id: "el-11",
    checkpoint: "C",
    segments: [
      "Scarcely had the evening recital begun",
      "than a sudden Kalbaisakhi gust",
      "rattled every shutter in the hall.",
    ],
    errorIndex: 1,
    corrected:
      "Scarcely had the evening recital begun WHEN a sudden Kalbaisakhi gust rattled every shutter in the hall.",
    lessonHref: "/lessons/stage-4/conjunctions-and-interjections",
    lessonLabel: "Lesson 32 · Conjunctions",
    explanation: {
      en: "'Scarcely' and 'Hardly' ALWAYS pair with 'WHEN' (only 'No sooner' pairs with 'than').",
      bn: "'Scarcely / Hardly'-এর সাথে সবসময় 'when' বসে ('than' কেবল 'No sooner'-এর সাথে)।",
    },
  },
  {
    id: "el-12",
    checkpoint: "W",
    segments: [
      "The railway helpdesk provided",
      "all the necessary informations",
      "about the revised festive timetable.",
    ],
    errorIndex: 1,
    corrected:
      "The railway helpdesk provided all the necessary INFORMATION about the revised festive timetable.",
    lessonHref: "/lessons/stage-1/number-and-countability",
    lessonLabel: "Lesson 05 · Number & Countability",
    explanation: {
      en: "'Information' is strictly Uncountable—never add '-s' (same for 'advice, furniture, luggage, equipment, scenery').",
      bn: "'Information' একটি Uncountable Noun—এর সাথে কখনো '-s' যুক্ত হয় না।",
    },
  },
  {
    id: "el-13",
    checkpoint: "OK",
    segments: [
      "The number of students",
      "practicing bilingual grammar drills daily",
      "has doubled since last autumn.",
    ],
    errorIndex: 3,
    corrected: "No correction needed — the sentence is 100% grammatical!",
    lessonHref: "/lessons/stage-3/subject-verb-agreement",
    lessonLabel: "Lesson 24 · Subject–Verb Agreement",
    explanation: {
      en: "NO ERROR! 'The number of + Plural Noun' properly takes a SINGULAR verb ('has doubled'), and 'since last autumn' pairs accurately with Present Perfect.",
      bn: "কোনো ভুল নেই! 'The number of + বহুবচন Noun'-এর সাথে একবচন Verb ('has doubled') এবং 'since' সম্পূর্ণ নিখুঁত।",
    },
  },
  {
    id: "el-14",
    checkpoint: "OK",
    segments: [
      "Not only did Ananya resolve",
      "the production reconnection storm,",
      "but she also added seven automated recovery tests.",
    ],
    errorIndex: 3,
    corrected: "No correction needed — the sentence is 100% grammatical!",
    lessonHref: "/lessons/stage-7/inversion-and-fronting",
    lessonLabel: "Lesson 55 · Inversion & Fronting",
    explanation: {
      en: "NO ERROR! Fronted 'Not only' triggers inversion with bare V1 ('did Ananya resolve'), while the second clause stays in normal parallel order ('but she also added').",
      bn: "কোনো ভুল নেই! 'Not only'-এর সাথে সঠিক Inversion ('did Ananya resolve') এবং দ্বিতীয় ক্লজে স্বাভাবিক ক্রম বজায় আছে।",
    },
  },
];

const SEGMENT_LABELS = ["A", "B", "C", "D"] as const;

export function ErrorLab() {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<"all" | ScanCode>("all");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [picks, setPicks] = useState<Record<string, number>>({});

  const visibleItems = useMemo(() => {
    if (filter === "all") return ERROR_LAB_ITEMS;
    return ERROR_LAB_ITEMS.filter((item) => item.checkpoint === filter);
  }, [filter]);

  const safeIdx = Math.min(currentIdx, Math.max(0, visibleItems.length - 1));
  const current = visibleItems[safeIdx] ?? ERROR_LAB_ITEMS[0];

  const userPick = picks[current.id];
  const answered = userPick !== undefined;
  const isCorrect = answered && userPick === current.errorIndex;

  const totalAttempted = Object.keys(picks).length;
  const totalCorrect = ERROR_LAB_ITEMS.filter(
    (item) => picks[item.id] === item.errorIndex
  ).length;

  const handlePick = (choiceIdx: 0 | 1 | 2 | 3) => {
    if (answered) return;
    setPicks((prev) => ({ ...prev, [current.id]: choiceIdx }));
  };

  const handleRandom = () => {
    if (visibleItems.length <= 1) return;
    let next = Math.floor(Math.random() * visibleItems.length);
    if (next === safeIdx) next = (next + 1) % visibleItems.length;
    setCurrentIdx(next);
  };

  return (
    <div className="space-y-5 studio-bento rounded-2xl p-4 sm:p-6">
      {/* Header + Live Score */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-1.5 text-sm font-bold text-ink">
            <ShieldCheck className="h-4 w-4 text-accent-text" />
            {lang === "bn"
              ? "ইন্টারঅ্যাক্টিভ Error Spotting ও S-T-P-M-P-C-W স্ক্যানার"
              : "Interactive Error-Spotting Workbench (S-T-P-M-P-C-W)"}
          </p>
          <p className="mt-0.5 text-xs text-ink-muted">
            {lang === "bn"
              ? "বাক্যের যে অংশে ভুল আছে—অথবা (D) No Error—তাতে ক্লিক করে ৭-দফা ডায়াগনস্টিক দেখুন।"
              : "Click the segment containing an error—or (D) No Error—to trigger the 7-point diagnostic scan."}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-line bg-bg px-2.5 py-1.5 font-mono text-xs font-semibold text-ink">
            {totalCorrect}/{totalAttempted}
            <span className="ml-1 font-normal text-ink-muted">
              ({ERROR_LAB_ITEMS.length} total)
            </span>
          </span>
          {totalAttempted > 0 && (
            <button
              type="button"
              onClick={() => setPicks({})}
              className="inline-flex items-center gap-1 rounded-lg border border-line bg-bg px-2.5 py-1.5 text-xs font-medium text-ink-body transition hover:border-line-strong hover:text-ink"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {lang === "bn" ? "রিসেট" : "Reset"}
            </button>
          )}
        </div>
      </div>

      {/* Filter Strip by S-T-P-M-P-C-W Checkpoint */}
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => {
            setFilter("all");
            setCurrentIdx(0);
          }}
          className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
            filter === "all"
              ? "border-accent-border bg-accent-soft font-semibold text-accent-text"
              : "border-line bg-bg text-ink-muted hover:border-line-strong hover:text-ink"
          }`}
        >
          All ({ERROR_LAB_ITEMS.length})
        </button>

        {CHECKPOINTS.map((cp) => (
          <button
            key={cp.code}
            type="button"
            onClick={() => {
              setFilter(cp.code);
              setCurrentIdx(0);
            }}
            className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
              filter === cp.code
                ? "border-accent-border bg-accent-soft font-semibold text-accent-text"
                : "border-line bg-bg text-ink-muted hover:border-line-strong hover:text-ink"
            }`}
          >
            <span className="font-mono font-bold">{cp.letter}</span> ·{" "}
            {lang === "bn" ? cp.bnLabel : cp.label}
          </button>
        ))}

        <button
          type="button"
          onClick={() => {
            setFilter("OK");
            setCurrentIdx(0);
          }}
          className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
            filter === "OK"
              ? "border-emerald-500/40 bg-emerald-500/10 font-semibold text-emerald-700 dark:text-emerald-300"
              : "border-line bg-bg text-ink-muted hover:border-line-strong hover:text-ink"
          }`}
        >
          No Error
        </button>
      </div>

      {/* Active Case Card */}
      <div className="space-y-4 rounded-xl border border-line bg-bg p-4 sm:p-5">
        {/* Case Navigation Row */}
        <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
          <span className="font-mono text-xs font-semibold text-ink-muted">
            Case {safeIdx + 1} of {visibleItems.length}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleRandom}
              title="Random Case"
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-line bg-surface px-2.5 text-xs font-medium text-ink-body transition hover:border-line-strong hover:text-ink"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Random</span>
            </button>
            <button
              type="button"
              disabled={safeIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              aria-label="Previous case"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-ink-body transition hover:border-line-strong hover:text-ink disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              disabled={safeIdx >= visibleItems.length - 1}
              onClick={() =>
                setCurrentIdx((i) => Math.min(visibleItems.length - 1, i + 1))
              }
              aria-label="Next case"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-ink-body transition hover:border-line-strong hover:text-ink disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Clickable Segmented Sentence */}
        <div className="grid gap-2 sm:grid-cols-2">
          {[...current.segments, "No Error"].map((segText, idx) => {
            const choiceIdx = idx as 0 | 1 | 2 | 3;
            let btnStyle =
              "border-line bg-surface text-ink hover:border-accent-border hover:bg-accent-soft/50";

            if (answered) {
              if (choiceIdx === current.errorIndex) {
                btnStyle =
                  "border-emerald-500/75 bg-emerald-500/15 text-emerald-950 dark:text-emerald-100";
              } else if (choiceIdx === userPick) {
                btnStyle =
                  "border-rose-500/75 bg-rose-500/15 text-rose-950 dark:text-rose-100";
              } else {
                btnStyle = "border-line bg-surface/50 text-ink-muted opacity-60";
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={answered}
                onClick={() => handlePick(choiceIdx)}
                className={`flex items-start justify-between gap-2.5 rounded-xl border p-3.5 text-left text-sm transition ${btnStyle}`}
              >
                <span className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-current/25 font-mono text-[11px] font-bold">
                    {SEGMENT_LABELS[idx]}
                  </span>
                  <span className="leading-snug font-medium">{segText}</span>
                </span>
                {answered && choiceIdx === current.errorIndex && (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                )}
                {answered &&
                  choiceIdx === userPick &&
                  choiceIdx !== current.errorIndex && (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                  )}
              </button>
            );
          })}
        </div>

        {/* 7-Point S-T-P-M-P-C-W Scanner Strip */}
        <div className="rounded-xl border border-line bg-surface/60 p-3">
          <div className="mb-2 flex items-center justify-between text-[10.5px] font-bold uppercase tracking-wider text-ink-muted">
            <span>7-Point S-T-P-M-P-C-W Diagnostic Radar</span>
            {answered && (
              <span
                className={
                  isCorrect
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-rose-600 dark:text-rose-400"
                }
              >
                {isCorrect
                  ? lang === "bn"
                    ? "সঠিক শনাক্তকরণ!"
                    : "Exact Match!"
                  : `Answer: (${SEGMENT_LABELS[current.errorIndex]})`}
              </span>
            )}
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {CHECKPOINTS.map((cp) => {
              const hit = answered && current.checkpoint === cp.code;
              const allClear = answered && current.checkpoint === "OK";
              return (
                <div
                  key={cp.code}
                  title={cp.label}
                  className={`flex flex-col items-center rounded-lg border px-1 py-1.5 text-center transition ${
                    hit
                      ? "border-accent bg-accent text-accent-fg shadow-xs"
                      : allClear
                        ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                        : "border-line bg-bg text-ink-muted"
                  }`}
                >
                  <span className="font-mono text-xs font-bold">
                    {cp.letter}
                  </span>
                  <span className="mt-0.5 hidden truncate text-[9px] sm:block">
                    {cp.label.split(" ")[0]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Post-Answer Diagnostic Breakdown */}
        {answered && (
          <div className="space-y-3 rounded-xl border border-line bg-surface p-4 text-xs">
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-emerald-950 dark:text-emerald-100">
              <span className="font-bold">
                {lang === "bn" ? "সংশোধিত বাক্য: " : "Corrected: "}
              </span>
              <span className="font-medium">{current.corrected}</span>
            </div>

            <div className="space-y-1 text-ink-body">
              <p>{current.explanation.en}</p>
              {lang !== "en" && (
                <p className="text-ink-muted">{current.explanation.bn}</p>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-line pt-2.5">
              <Link
                href={current.lessonHref}
                className="inline-flex items-center gap-1.5 font-semibold text-accent-text hover:underline"
              >
                <BookOpen className="h-3.5 w-3.5" />
                {lang === "bn"
                  ? `নিয়মটি ঝালিয়ে নিন → ${current.lessonLabel}`
                  : `Review Rule → ${current.lessonLabel}`}
              </Link>

              {safeIdx < visibleItems.length - 1 && (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => i + 1)}
                  className="inline-flex items-center gap-1 rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-accent-fg transition hover:bg-accent-hover"
                >
                  Next Case <ChevronRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
