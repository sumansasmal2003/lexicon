"use client";

import { Check, X } from "lucide-react";
import { GrammarComparison } from "@/curriculum/types";
import { BiText } from "./BiText";
import { useLanguage } from "./LanguageProvider";
import { SpeakButton } from "./SpeakButton";

export function ComparisonCard({ item }: { item: GrammarComparison }) {
  const { lang } = useLanguage();

  return (
    <div className="studio-card overflow-hidden rounded-2xl">
      <div className="grid divide-y divide-line sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        <div className="p-4">
          <span className="mb-1.5 inline-flex items-center gap-1 rounded-md border border-rose-500/25 bg-rose-500/10 px-2 py-0.5 text-[11px] font-semibold text-rose-700 dark:text-rose-300">
            <X className="h-3 w-3" />{" "}
            {lang === "bn" ? "ভুল (Incorrect)" : "Incorrect"}
          </span>
          <p className="mt-1.5 text-sm text-ink-body line-through decoration-rose-400/70">
            {item.incorrect}
          </p>
        </div>

        <div className="p-4">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
              <Check className="h-3 w-3" />{" "}
              {lang === "bn" ? "সঠিক (Correct)" : "Correct"}
            </span>
            <SpeakButton text={item.correct} size="xs" />
          </div>
          <p className="mt-1.5 text-sm font-medium text-ink">{item.correct}</p>
        </div>
      </div>

      <div className="border-t border-line bg-surface-inset px-4 py-3 text-xs text-ink-body">
        <BiText text={item.explanation} bnClassName="mt-1 text-ink-muted" />
      </div>
    </div>
  );
}
