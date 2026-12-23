"use client";

import { LocalizedText } from "@/curriculum/types";
import { useLanguage } from "./LanguageProvider";

interface Props {
  text: LocalizedText;
  enClassName?: string;
  bnClassName?: string;
  inline?: boolean;
}

export function BiText({
  text,
  enClassName = "",
  bnClassName = "mt-1 text-[0.94em] text-ink-muted",
  inline = false,
}: Props) {
  const { lang } = useLanguage();

  if (lang === "en") {
    return <span className={enClassName}>{text.en}</span>;
  }

  if (lang === "bn") {
    return <span className={enClassName}>{text.bn}</span>;
  }

  if (inline) {
    return (
      <span className={enClassName}>
        {text.en} <span className="text-ink-muted">({text.bn})</span>
      </span>
    );
  }

  return (
    <span className="block">
      <span className={`block ${enClassName}`}>{text.en}</span>
      <span className={`block ${bnClassName}`}>{text.bn}</span>
    </span>
  );
}
