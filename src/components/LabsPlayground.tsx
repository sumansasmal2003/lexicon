"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import React, { Suspense, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Clock,
  Layers,
  ShieldAlert,
  Shuffle,
  Sparkles,
} from "lucide-react";
import { IrregularVerbsLab } from "./IrregularVerbsLab";
import { TenseMatrix } from "./TenseMatrix";
import { VoiceTransformer } from "./VoiceTransformer";
import { ErrorLab } from "./ErrorLab";
import { useLanguage } from "./LanguageProvider";

type LabKey = "verbs" | "tenses" | "voice" | "errors";

const LAB_TABS: {
  key: LabKey;
  badge: string;
  en: string;
  bn: string;
  descEn: string;
  descBn: string;
  chapterHref: string;
  chapterLabel: string;
  Icon: typeof Layers;
}[] = [
  {
    key: "verbs",
    badge: "Ch. 14",
    en: "Irregular Verbs Lab",
    bn: "Irregular Verbs ল্যাব",
    descEn: "108 verbs grouped by AAA–ABC memory patterns with audio & 3D flashcards.",
    descBn: "১০৮টি অনিয়মিত ক্রিয়া, উচ্চারণ অডিও এবং ৩D ফ্ল্যাশকার্ড অনুশীলন।",
    chapterHref: "/lessons/stage-2/verb-forms-and-conjugation",
    chapterLabel: "Open Chapter 14",
    Icon: Layers,
  },
  {
    key: "tenses",
    badge: "Ch. 19–21",
    en: "12-Tense Matrix",
    bn: "১২-Tense টাইমলাইন ছক",
    descEn: "Interactive timeline diagram showing all 12 tenses, formulas & signals.",
    descBn: "১২টি Tense-এর ইন্টারঅ্যাক্টিভ টাইমলাইন, সূত্র ও চেনার উপায়।",
    chapterHref: "/lessons/stage-3/present-tenses",
    chapterLabel: "Open Chapter 19",
    Icon: Clock,
  },
  {
    key: "voice",
    badge: "Ch. 41–42",
    en: "Voice Transformer",
    bn: "Voice Transformer",
    descEn: "Animated Active ↔ Passive role swapper for core & advanced structures.",
    descBn: "Active ↔ Passive অ্যানিমেটেড রূপান্তর ও এজেন্ট বিশ্লেষণ।",
    chapterHref: "/lessons/stage-5/active-and-passive-voice",
    chapterLabel: "Open Chapter 41",
    Icon: Shuffle,
  },
  {
    key: "errors",
    badge: "Ch. 53",
    en: "Error-Spotting Lab",
    bn: "Error-Spotting ল্যাব",
    descEn: "14 competitive exam cases paired with a 7-point diagnostic scanner.",
    descBn: "১৪টি প্রতিযোগিতামূলক পরীক্ষার কেস ও ৭-দফা ডায়াগনস্টিক স্ক্যানার।",
    chapterHref: "/lessons/stage-6/error-spotting-lab",
    chapterLabel: "Open Chapter 53",
    Icon: ShieldAlert,
  },
];

function LabsPlaygroundInner() {
  const { lang } = useLanguage();
  const searchParams = useSearchParams();
  const rawParam = searchParams.get("lab");
  const paramLab: LabKey | null =
    rawParam === "verbs" ||
    rawParam === "tenses" ||
    rawParam === "voice" ||
    rawParam === "errors"
      ? rawParam
      : null;

  const [override, setOverride] = useState<{
    forParam: LabKey | null;
    tab: LabKey;
  } | null>(null);

  const active: LabKey =
    override && override.forParam === paramLab
      ? override.tab
      : (paramLab ?? "verbs");

  const current = LAB_TABS.find((t) => t.key === active) ?? LAB_TABS[0];

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <header className="studio-bento rounded-3xl p-6 sm:p-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface-inset px-3.5 py-1 text-xs font-semibold text-ink">
          <Sparkles className="h-3.5 w-3.5" />
          <span>
            {lang === "bn"
              ? "ইন্টারঅ্যাক্টিভ গ্রামার ল্যাব"
              : "Interactive Grammar Labs Playground"}
          </span>
        </div>
        <h1 className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
          {lang === "bn"
            ? "হাতে-কলমে গ্রামার অনুশীলন করুন।"
            : "Hands-on grammar labs, in one studio."}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-body sm:text-base">
          {lang === "bn"
            ? "অধ্যায় না খুঁজেও এক ক্লিকেই অনিয়মিত ক্রিয়া, ১২-Tense টাইমলাইন, Active ↔ Passive রূপান্তর এবং Error-Spotting ল্যাব ব্যবহার করুন।"
            : "Jump straight into all four interactive grammar workbenches without hunting through chapters—perfect for daily 5-minute drills."}
        </p>

        {/* Tab Bar with Framer Motion layoutId Pill */}
        <div className="no-scrollbar mt-6 flex items-center gap-1.5 overflow-x-auto rounded-2xl border border-line bg-surface-inset p-1.5">
          {LAB_TABS.map(({ key, badge, en, bn, Icon }) => {
            const isSelected = active === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setOverride({ forParam: paramLab, tab: key })}
                aria-pressed={isSelected}
                className={`relative flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isSelected
                    ? "text-accent-fg"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="labs-playground-pill"
                    transition={{ type: "spring", stiffness: 460, damping: 36 }}
                    className="studio-btn-primary absolute inset-0 rounded-xl"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">{lang === "bn" ? bn : en}</span>
                <span
                  className={`relative z-10 hidden rounded px-1.5 py-0.5 font-mono text-[10px] sm:inline ${
                    isSelected
                      ? "bg-accent-fg/15 text-accent-fg"
                      : "bg-surface text-ink-muted"
                  }`}
                >
                  {badge}
                </span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Active Lab Description Strip */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 px-1">
        <div>
          <h2 className="text-lg font-bold text-ink">
            {lang === "bn" ? current.bn : current.en}
          </h2>
          <p className="text-xs text-ink-muted sm:text-sm">
            {lang === "bn" ? current.descBn : current.descEn}
          </p>
        </div>
        <Link
          href={current.chapterHref}
          className="studio-btn-secondary inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-semibold"
        >
          <span>{current.chapterLabel}</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Lab Stage */}
      <section className="mt-4">
        {active === "verbs" && <IrregularVerbsLab />}
        {active === "tenses" && <TenseMatrix />}
        {active === "voice" && <VoiceTransformer defaultCategory="core" />}
        {active === "errors" && <ErrorLab />}
      </section>
    </main>
  );
}

export function LabsPlayground() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="studio-bento h-48 animate-pulse rounded-3xl" />
        </div>
      }
    >
      <LabsPlaygroundInner />
    </Suspense>
  );
}
