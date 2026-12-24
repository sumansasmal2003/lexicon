"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import React, { Suspense, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Clock,
  Headphones,
  Languages,
  Layers,
  ShieldAlert,
  Shuffle,
  Sparkles,
} from "lucide-react";
import { IrregularVerbsLab } from "./IrregularVerbsLab";
import { TenseMatrix } from "./TenseMatrix";
import { VoiceTransformer } from "./VoiceTransformer";
import { ErrorLab } from "./ErrorLab";
import { TranslationLab } from "./TranslationLab";
import { DictationLab } from "./DictationLab";
import { useLanguage } from "./LanguageProvider";
import { StudioCornerTicks, StudioPageGraphic } from "./StudioGraphics";

type LabKey =
  | "verbs"
  | "tenses"
  | "voice"
  | "errors"
  | "translation"
  | "dictation";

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
    en: "Irregular Verbs",
    bn: "Irregular Verbs",
    descEn: "108 verbs grouped by AAA–ABC memory patterns with audio, speaking check & 3D flashcards.",
    descBn: "১০৮টি অনিয়মিত ক্রিয়া, উচ্চারণ যাচাই এবং ৩D ফ্ল্যাশকার্ড অনুশীলন।",
    chapterHref: "/lessons/stage-2/verb-forms-and-conjugation",
    chapterLabel: "Open Chapter 14",
    Icon: Layers,
  },
  {
    key: "tenses",
    badge: "Ch. 19–21",
    en: "12-Tense Matrix",
    bn: "১২-Tense ছক",
    descEn: "Interactive timeline diagram showing all 12 tenses, formulas & signal words.",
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
    en: "Error Spotting",
    bn: "Error Spotting",
    descEn: "14 competitive exam cases paired with a 7-point diagnostic scanner.",
    descBn: "১৪টি প্রতিযোগিতামূলক পরীক্ষার কেস ও ৭-দফা ডায়াগনস্টিক স্ক্যানার।",
    chapterHref: "/lessons/stage-6/error-spotting-lab",
    chapterLabel: "Open Chapter 53",
    Icon: ShieldAlert,
  },
  {
    key: "translation",
    badge: "24 Prompts",
    en: "BN → EN Translation",
    bn: "বাংলা → ইংরেজি অনুবাদ",
    descEn: "Board, WBCS & passage translation drills with instant key-concept scoring & AI Examiner grading.",
    descBn: "বোর্ড, WBCS ও অনুচ্ছেদ অনুবাদ অনুশীলন—তাৎক্ষণিক স্কোর ও AI পরীক্ষকের মতামতসহ।",
    chapterHref: "/checker",
    chapterLabel: "Open Sentence Checker",
    Icon: Languages,
  },
  {
    key: "dictation",
    badge: "Audio",
    en: "Listening & Dictation",
    bn: "শ্রবণ ও বানান অনুশীলন",
    descEn: "Hear English sentences or your own Vocab Deck aloud, type what you hear & check word-by-word.",
    descBn: "ইংরেজি বাক্য বা আপনার সংরক্ষিত শব্দ শুনে টাইপ করুন এবং শব্দভিত্তিক বানান যাচাই করুন।",
    chapterHref: "/dictionary",
    chapterLabel: "Open A–Z Dictionary",
    Icon: Headphones,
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
    rawParam === "errors" ||
    rawParam === "translation" ||
    rawParam === "dictation"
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
      <header className="studio-bento relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <StudioCornerTicks />
        <StudioPageGraphic
          variant="labs"
          className="pointer-events-none absolute -right-4 top-2 hidden h-48 w-68 opacity-60 lg:block"
        />
        <div className="relative z-10 mb-3 inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface-inset px-3.5 py-1 text-xs font-semibold text-ink">
          <Sparkles className="h-3.5 w-3.5" />
          <span>
            {lang === "bn"
              ? "৬টি ইন্টারঅ্যাক্টিভ গ্রামার ও অনুবাদ ল্যাব"
              : "6 Interactive Grammar, Translation & Dictation Labs"}
          </span>
        </div>
        <h1 className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
          {lang === "bn"
            ? "হাতে-কলমে গ্রামার অনুশীলন করুন।"
            : "Hands-on practice labs, in one studio."}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-body sm:text-base">
          {lang === "bn"
            ? "অনিয়মিত ক্রিয়া, ১২-Tense টাইমলাইন, Voice রূপান্তর, Error Spotting, বাংলা → ইংরেজি অনুবাদ এবং Listening Dictation—সব এক জায়গায়।"
            : "Jump straight into all six interactive workbenches without hunting through chapters—built for focused daily 5-minute drills."}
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
        {active === "translation" && <TranslationLab />}
        {active === "dictation" && <DictationLab />}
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
