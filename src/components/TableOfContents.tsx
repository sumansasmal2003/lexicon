"use client";

import { useEffect, useState } from "react";
import { LocalizedText } from "@/curriculum/types";
import { useLanguage } from "./LanguageProvider";

interface SectionItem {
  id: string;
  heading: LocalizedText;
}

export function TableOfContents({
  sections,
  hasDrill = true,
}: {
  sections: SectionItem[];
  hasDrill?: boolean;
}) {
  const { lang } = useLanguage();
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");

  useEffect(() => {
    const ids = [
      ...sections.map((s) => s.id),
      ...(hasDrill ? ["practice-drill"] : []),
    ];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: "-96px 0px -65% 0px", threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections, hasDrill]);

  if (sections.length === 0) return null;

  return (
    <aside className="hidden w-60 shrink-0 xl:block">
      <div className="sticky top-28 pr-2">
        <p className="mb-3 text-[10.5px] font-bold uppercase tracking-[0.12em] text-ink-muted">
          {lang === "bn" ? "এই পাঠে যা আছে" : "On This Page"}
        </p>
        <ul className="space-y-0.5 border-l border-line">
          {sections.map((section) => {
            const isActive = activeId === section.id;
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`-ml-px block border-l-2 py-1.5 pl-3.5 text-xs leading-snug transition ${
                    isActive
                      ? "border-ink font-semibold text-ink"
                      : "border-transparent text-ink-muted hover:border-line-strong hover:text-ink-body"
                  }`}
                >
                  {lang === "bn" ? section.heading.bn : section.heading.en}
                </a>
              </li>
            );
          })}

          {hasDrill && (
            <li>
              <a
                href="#practice-drill"
                aria-current={
                  activeId === "practice-drill" ? "location" : undefined
                }
                className={`-ml-px block border-l-2 py-1.5 pl-3.5 text-xs leading-snug transition ${
                  activeId === "practice-drill"
                    ? "border-ink font-semibold text-ink"
                    : "border-transparent text-ink-muted hover:border-line-strong hover:text-ink-body"
                }`}
              >
                {lang === "bn" ? "অনুশীলনী (Practice)" : "Quick Practice Check"}
              </a>
            </li>
          )}
        </ul>
      </div>
    </aside>
  );
}
