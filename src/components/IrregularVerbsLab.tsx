"use client";

import { useMemo, useState } from "react";
import { Eye, EyeOff, Layers, Search } from "lucide-react";
import { FlashcardModal, FlashcardItem } from "./FlashcardModal";
import { SpeakButton, VoiceControlsBar } from "./SpeakButton";
import { PronunciationCheckButton } from "./PronunciationCheckButton";
import { useLanguage } from "./LanguageProvider";

type PatternKey = "all" | "AAA" | "ABB" | "ABA" | "ABC";

interface VerbRow {
  v1: string;
  v2: string;
  v3: string;
  bn: string;
  pattern: Exclude<PatternKey, "all">;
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

const PATTERN_TABS: { key: PatternKey; label: string; desc: string }[] = [
  { key: "all", label: "All", desc: "All patterns" },
  { key: "AAA", label: "AAA", desc: "All 3 same (cut–cut–cut)" },
  { key: "ABB", label: "ABB", desc: "V2 = V3 (buy–bought–bought)" },
  { key: "ABA", label: "ABA", desc: "V1 = V3 (come–came–come)" },
  { key: "ABC", label: "ABC", desc: "All 3 different (go–went–gone)" },
];

export function IrregularVerbsLab() {
  const { lang } = useLanguage();
  const [pattern, setPattern] = useState<PatternKey>("all");
  const [query, setQuery] = useState("");
  const [quizMode, setQuizMode] = useState(false);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [flashOpen, setFlashOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return IRREGULAR_VERBS.filter((v) => {
      if (pattern !== "all" && v.pattern !== pattern) return false;
      if (!q) return true;
      return (
        v.v1.toLowerCase().includes(q) ||
        v.v2.toLowerCase().includes(q) ||
        v.v3.toLowerCase().includes(q) ||
        v.bn.toLowerCase().includes(q)
      );
    });
  }, [pattern, query]);

  const flashCards = useMemo<FlashcardItem[]>(
    () =>
      filtered.map((v) => ({
        id: v.v1,
        badge: `${v.pattern} Pattern`,
        front: v.v1,
        frontSub: lang !== "en" ? v.bn : "Base form (V1)",
        backTitle: `${v.v1} → ${v.v2} → ${v.v3}`,
        backDetail: v.note ?? (lang !== "en" ? v.bn : "Past (V2) & Past Participle (V3)"),
        speakText: `${v.v1}, ${v.v2}, ${v.v3}`,
      })),
    [filtered, lang]
  );

  const toggleReveal = (v1: string) => {
    setRevealed((prev) => ({ ...prev, [v1]: !prev[v1] }));
  };

  return (
    <div className="space-y-4 studio-bento rounded-2xl p-4 sm:p-5">
      {/* Header + Quiz Mode Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-ink">
            {lang === "bn"
              ? "ইন্টারঅ্যাক্টিভ Irregular Verbs অনুশীলন ছক"
              : "Interactive Irregular Verbs Lab"}
          </p>
          <p className="text-xs text-ink-muted">
            {lang === "bn"
              ? `মোট ${IRREGULAR_VERBS.length}টি গুরুত্বপূর্ণ Irregular Verb — প্যাটার্ন বা বাংলা অর্থ দিয়ে খুঁজুন।`
              : `${IRREGULAR_VERBS.length} essential irregular verbs grouped by memory pattern.`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFlashOpen(true)}
            disabled={filtered.length === 0}
            className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-surface-inset px-3 py-1.5 text-xs font-semibold text-ink transition hover:bg-surface-hover disabled:opacity-40"
          >
            <Layers className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "ফ্ল্যাশকার্ড" : `Flashcards (${filtered.length})`}</span>
          </button>

          <button
          type="button"
          onClick={() => {
            setQuizMode((q) => !q);
            setRevealed({});
          }}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
            quizMode
              ? "border-accent bg-accent text-accent-fg"
              : "border-line bg-bg text-ink-body hover:border-line-strong hover:text-ink"
          }`}
        >
          {quizMode ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          {quizMode
            ? lang === "bn"
              ? "সব উত্তর দেখান"
              : "Show All Forms"
            : lang === "bn"
            ? "নিজেকে যাচাই করুন (V2/V3 লুকান)"
            : "Self-Test (Hide V2 & V3)"}
          </button>
        </div>
      </div>

      {/* Global Accent (IN/UK/US) & Playback Speed Selector */}
      <VoiceControlsBar compact />

      {/* Controls: Search + Pattern Pills */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === "bn"
                ? "ইংরেজি বা বাংলা অর্থ খুঁজুন (যেমন: write, লেখা)..."
                : "Filter by V1, V2, V3, or বাংলা meaning..."
            }
            className="w-full rounded-lg border border-line bg-bg py-2 pl-9 pr-3 text-xs text-ink outline-none transition placeholder:text-ink-muted focus:border-accent-border"
          />
        </div>

        <div className="inline-flex flex-wrap gap-1 rounded-lg border border-line bg-bg p-1">
          {PATTERN_TABS.map((tab) => {
            const active = pattern === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                title={tab.desc}
                onClick={() => setPattern(tab.key)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  active
                    ? "bg-accent text-accent-fg"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Table View (md+) */}
      <div className="hidden max-h-96 overflow-y-auto rounded-xl border border-line bg-bg md:block">
        <table className="w-full border-collapse text-left text-xs">
          <thead className="sticky top-0 z-10 border-b border-line bg-surface">
            <tr>
              <th className="px-3.5 py-2.5 font-semibold text-ink">V1 (Base)</th>
              <th className="px-3.5 py-2.5 font-semibold text-ink">V2 (Past)</th>
              <th className="px-3.5 py-2.5 font-semibold text-ink">V3 (Participle)</th>
              {lang !== "en" && (
                <th className="px-3.5 py-2.5 font-semibold text-ink">বাংলা অর্থ</th>
              )}
              <th className="px-3.5 py-2.5 font-semibold text-ink">Group</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-6 text-center text-ink-muted">
                  No matching verbs found.
                </td>
              </tr>
            ) : (
              filtered.map((row) => {
                const isHidden = quizMode && !revealed[row.v1];
                return (
                  <tr
                    key={row.v1}
                    onClick={() => quizMode && toggleReveal(row.v1)}
                    className={`transition hover:bg-surface-subtle/50 ${
                      quizMode ? "cursor-pointer" : ""
                    }`}
                  >
                    <td className="px-3.5 py-2 font-semibold text-ink">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span>{row.v1}</span>
                        <SpeakButton text={`${row.v1}, ${row.v2}, ${row.v3}`} size="xs" />
                        <PronunciationCheckButton
                          targetText={`${row.v1} ${row.v2} ${row.v3}`}
                          size="xs"
                          label={`Speak ${row.v1}, ${row.v2}, ${row.v3}`}
                        />
                      </div>
                      {row.note && (
                        <span className="mt-0.5 block text-[10px] font-normal text-ink-muted">
                          {row.note}
                        </span>
                      )}
                    </td>
                    <td className="px-3.5 py-2 font-mono text-ink-body">
                      {isHidden ? (
                        <span className="rounded bg-surface-subtle px-2 py-0.5 text-[10px] text-ink-muted">
                          tap to reveal
                        </span>
                      ) : (
                        row.v2
                      )}
                    </td>
                    <td className="px-3.5 py-2 font-mono text-ink-body">
                      {isHidden ? (
                        <span className="rounded bg-surface-subtle px-2 py-0.5 text-[10px] text-ink-muted">
                          tap to reveal
                        </span>
                      ) : (
                        row.v3
                      )}
                    </td>
                    {lang !== "en" && (
                      <td className="px-3.5 py-2 text-ink-muted">{row.bn}</td>
                    )}
                    <td className="px-3.5 py-2">
                      <span className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] font-semibold text-ink-muted">
                        {row.pattern}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View (< md) */}
      <div className="max-h-96 space-y-2 overflow-y-auto md:hidden">
        {filtered.length === 0 ? (
          <p className="rounded-xl border border-line bg-bg p-5 text-center text-xs text-ink-muted">
            No matching verbs found.
          </p>
        ) : (
          filtered.map((row) => {
            const isHidden = quizMode && !revealed[row.v1];
            return (
              <div
                key={row.v1}
                onClick={() => quizMode && toggleReveal(row.v1)}
                className="rounded-xl border border-line bg-bg p-3 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-ink">
                    {row.v1}
                    {lang !== "en" && (
                      <span className="ml-2 font-normal text-ink-muted">
                        ({row.bn})
                      </span>
                    )}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <SpeakButton text={`${row.v1}, ${row.v2}, ${row.v3}`} size="xs" />
                    <PronunciationCheckButton
                      targetText={`${row.v1} ${row.v2} ${row.v3}`}
                      size="xs"
                      label={`Speak ${row.v1}, ${row.v2}, ${row.v3}`}
                    />
                    <span className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] font-semibold text-ink-muted">
                      {row.pattern}
                    </span>
                  </div>
                </div>

                <div className="mt-2 grid grid-cols-2 gap-2 font-mono">
                  <div className="rounded-lg bg-surface px-2.5 py-1.5">
                    <span className="block text-[10px] text-ink-muted">V2 (Past)</span>
                    <span className="text-ink">
                      {isHidden ? "••• (tap)" : row.v2}
                    </span>
                  </div>
                  <div className="rounded-lg bg-surface px-2.5 py-1.5">
                    <span className="block text-[10px] text-ink-muted">V3 (Participle)</span>
                    <span className="text-ink">
                      {isHidden ? "••• (tap)" : row.v3}
                    </span>
                  </div>
                </div>

                {row.note && (
                  <p className="mt-1.5 text-[11px] text-ink-muted">{row.note}</p>
                )}
              </div>
            );
          })
        )}
      </div>

      <p className="text-right font-mono text-[11px] text-ink-muted">
        Showing {filtered.length} of {IRREGULAR_VERBS.length} verbs
      </p>

      <FlashcardModal
        open={flashOpen}
        onClose={() => setFlashOpen(false)}
        title={lang === "bn" ? "Irregular Verbs ফ্ল্যাশকার্ড" : `Irregular Verbs (${pattern.toUpperCase()})`}
        cards={flashCards}
      />
    </div>
  );
}
