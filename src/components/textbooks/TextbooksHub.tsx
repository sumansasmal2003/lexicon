"use client";

import Link from "next/link";
import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Database,
  FileSpreadsheet,
  GraduationCap,
  Layers,
  PenTool,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import type { TextbooksHubPayload } from "@/lib/textbook-types";
import { useLanguage } from "../LanguageProvider";
import { BiText } from "../BiText";
import { StudioCornerTicks, StudioPageGraphic } from "../StudioGraphics";
import { TextbookWritingRenderer } from "./TextbookWritingRenderer";

type HubTab = "classes" | "writing";

export function TextbooksHub({ data }: { data: TextbooksHubPayload }) {
  const { lang } = useLanguage();
  const [tab, setTab] = useState<HubTab>("classes");
  const [query, setQuery] = useState("");
  const [writingTypeFilter, setWritingTypeFilter] = useState<string>("ALL");

  const q = query.trim().toLowerCase();

  const writingTypes = useMemo(() => {
    const types = Array.from(new Set(data.globalWritings.map((w) => w.type)));
    return types.sort();
  }, [data.globalWritings]);

  const filteredWritings = useMemo(() => {
    return data.globalWritings.filter((w) => {
      if (writingTypeFilter !== "ALL" && w.type !== writingTypeFilter)
        return false;
      if (!q) return true;
      return (
        (w.title ?? "").toLowerCase().includes(q) ||
        w.question.toLowerCase().includes(q) ||
        w.type.toLowerCase().includes(q)
      );
    });
  }, [data.globalWritings, writingTypeFilter, q]);

  const totalChapters = data.classes.reduce((s, c) => s + c.chapterCount, 0);
  const totalTestPapers = data.classes.reduce(
    (s, c) => s + c.testPaperCount,
    0
  );

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      {/* Header */}
      <header className="studio-bento relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <StudioCornerTicks />
        <StudioPageGraphic
          variant="textbooks"
          className="pointer-events-none absolute -right-6 bottom-6 hidden h-48 w-68 opacity-55 lg:block"
        />
        <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3.5 py-1 text-xs font-semibold text-accent-text">
            <Database className="h-3.5 w-3.5" />
            <span>
              {lang === "bn"
                ? "শ্রেণিভিত্তিক ইংরেজি পাঠ্যবই ও প্রশ্নপত্র (MongoDB লাইভ)"
                : "Class-Wise English Textbooks & Test Papers (Live MongoDB)"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/admin/activities"
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl border border-line bg-bg px-3.5 text-xs font-semibold text-ink transition hover:border-accent-border hover:bg-accent-soft hover:text-accent-text"
            >
              <ShieldCheck className="h-4 w-4 text-accent-text" />
              <span>
                {lang === "bn" ? "অ্যাক্টিভিটি আপলোড" : "Upload Activities"}
              </span>
            </Link>
            <Link
              href="/textbooks/create-paper"
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl bg-accent px-4 text-xs font-semibold text-accent-fg shadow-xs transition hover:bg-accent-hover"
            >
              <Sparkles className="h-4 w-4" />
              <span>
                {lang === "bn"
                  ? "AI প্রশ্নপত্র তৈরি করুন"
                  : "Create Paper with AI"}
              </span>
            </Link>
          </div>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          <BiText
            text={{
              en: "Class-Wise English Books Library",
              bn: "প্রতিটি শ্রেণির ইংরেজি পাঠ্যবই ভাণ্ডার",
            }}
            bnClassName="mt-2 text-lg sm:text-2xl font-semibold text-ink-body"
          />
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-body">
          {lang === "bn"
            ? "প্রতিটি ক্লাসের ইংরেজি টেক্সটবুকের অধ্যায়, ইউনিটভিত্তিক ইংরেজি-বাংলা অনুবাদ, ১২ ধরনের অ্যাক্টিভিটি সমাধান, রাইটিং এবং পূর্ণাঙ্গ টেস্ট পেপার এক জায়গায় পড়ুন।"
            : "Browse every class's English textbook directly from your MongoDB database—complete with unit-wise English + বাংলা passages, all 12 interactive activity types, chapter writings, class test papers, and the writing bank."}
        </p>

        {data.connected && (
          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-line pt-5 sm:grid-cols-4">
            <div className="rounded-xl border border-line bg-bg px-3.5 py-2.5">
              <div className="font-mono text-xl font-bold text-ink">
                {data.classes.length}
              </div>
              <div className="text-[11px] text-ink-muted">Classes</div>
            </div>
            <div className="rounded-xl border border-line bg-bg px-3.5 py-2.5">
              <div className="font-mono text-xl font-bold text-ink">
                {totalChapters}
              </div>
              <div className="text-[11px] text-ink-muted">Book Chapters</div>
            </div>
            <div className="rounded-xl border border-line bg-bg px-3.5 py-2.5">
              <div className="font-mono text-xl font-bold text-ink">
                {totalTestPapers}
              </div>
              <div className="text-[11px] text-ink-muted">Test Papers</div>
            </div>
            <div className="rounded-xl border border-line bg-bg px-3.5 py-2.5">
              <div className="font-mono text-xl font-bold text-ink">
                {data.globalWritings.length}
              </div>
              <div className="text-[11px] text-ink-muted">DB Writing Bank</div>
            </div>
          </div>
        )}
      </header>

      {/* Setup / Connection Error Banner */}
      {!data.connected && (
        <section className="mt-6 rounded-2xl border border-amber-500/40 bg-amber-500/[0.08] p-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
            <div className="space-y-2 text-sm">
              <h2 className="font-bold text-ink">
                MongoDB Database Connection Required
              </h2>
              <p className="text-xs leading-relaxed text-ink-body sm:text-sm">
                {data.error ||
                  "Unable to reach MongoDB. Check your connection string."}
              </p>
              <div className="rounded-xl border border-line bg-surface p-3.5 font-mono text-xs text-ink">
                <p className="text-ink-muted"># Add to .env.local in project root:</p>
                <p className="mt-1">
                  MONGODB_URI=&quot;mongodb+srv://USER:PASS@cluster.mongodb.net/YOUR_DB_NAME&quot;
                </p>
                <p className="mt-1 text-ink-muted">
                  # Optional if db name is not in the URI:
                </p>
                <p>MONGODB_DB_NAME=&quot;your_database_name&quot;</p>
              </div>
              <p className="text-xs text-ink-muted">
                Also verify <code className="font-mono text-ink">mongoose</code>{" "}
                is installed (<code className="font-mono text-ink">npm i mongoose</code>)
                and restart <code className="font-mono text-ink">npm run dev</code>.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Connected Library Tabs */}
      {data.connected && (
        <>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Textbook library views"
              className="inline-flex flex-wrap rounded-xl border border-line bg-surface p-1"
            >
              {(
                [
                  {
                    key: "classes" as const,
                    en: "Class Textbooks",
                    bn: "শ্রেণিভিত্তিক পাঠ্যবই",
                    count: data.classes.length,
                    Icon: GraduationCap,
                  },
                  {
                    key: "writing" as const,
                    en: "DB Writing Bank",
                    bn: "ডাটাবেস রাইটিং",
                    count: data.globalWritings.length,
                    Icon: PenTool,
                  },
                ] as const
              ).map(({ key, en, bn, count, Icon }) => {
                const active = tab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setTab(key);
                      setQuery("");
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "bg-accent text-accent-fg shadow-2xs"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{lang === "bn" ? bn : en}</span>
                    <span
                      className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                        active
                          ? "bg-accent-fg/15 text-accent-fg"
                          : "bg-surface-subtle text-ink-muted"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {tab === "writing" && (
              <div className="relative w-full sm:w-72">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search DB writing prompts..."
                  className="w-full rounded-xl border border-line bg-surface py-2 pl-8 pr-8 text-xs text-ink outline-none placeholder:text-ink-muted focus:border-accent-border"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear filter"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-ink-muted hover:text-ink"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* TAB 1: CLASS CARDS */}
          {tab === "classes" && (
            <section className="mt-6">
              {data.classes.length === 0 ? (
                <div className="studio-bento rounded-2xl p-12 text-center">
                  <p className="text-sm font-semibold text-ink">
                    Connected to MongoDB, but no classes or chapters were found
                    yet.
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    Verify that <code className="font-mono">MONGODB_URI</code>{" "}
                    points to the exact database containing your{" "}
                    <code className="font-mono">classinfos</code> and{" "}
                    <code className="font-mono">chapters</code> collections.
                  </p>
                </div>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {data.classes.map((cls) => (
                    <Link
                      key={cls.classLevel}
                      href={`/textbooks/class/${cls.classLevel}`}
                      className="group flex flex-col overflow-hidden studio-bento rounded-2xl transition hover:border-accent-border hover:shadow-sm"
                    >
                      {/* Cover Image or Editorial Typographic Header */}
                      <div
                        className="relative w-full overflow-hidden border-b border-line bg-surface-subtle"
                        style={{ height: 176 }}
                      >
                        {cls.coverImage ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={cls.coverImage}
                            alt={`Class ${cls.classLevel} English Textbook`}
                            className="transition duration-300 group-hover:scale-[1.03]"
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                              objectPosition: "center top",
                              display: "block",
                            }}
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-accent-soft/60 p-4 text-center">
                            <BookOpen className="h-8 w-8 text-accent-text" />
                            <span className="mt-2 font-mono text-2xl font-bold text-ink">
                              CLASS {cls.classLevel}
                            </span>
                            <span className="text-xs text-ink-muted">
                              English Textbook &amp; Guide
                            </span>
                          </div>
                        )}
                        <span className="absolute left-3 top-3 rounded-lg bg-bg/90 px-2.5 py-1 font-mono text-xs font-bold text-accent-text shadow-xs backdrop-blur-xs">
                          CLASS {cls.classLevel}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <h2 className="text-lg font-bold text-ink group-hover:text-accent-text">
                            {lang === "bn"
                              ? `শ্রেণি ${cls.classLevel} — ইংরেজি পাঠ্যবই`
                              : `Class ${cls.classLevel} English Book`}
                          </h2>
                          <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-ink-muted">
                            <span className="inline-flex items-center gap-1 rounded-md border border-line bg-bg px-2 py-0.5 font-mono">
                              <Layers className="h-3 w-3 text-accent-text" />
                              {cls.chapterCount} Chapters
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-md border border-line bg-bg px-2 py-0.5 font-mono">
                              {cls.unitCount} Units
                            </span>
                            {cls.testPaperCount > 0 && (
                              <span className="inline-flex items-center gap-1 rounded-md border border-line bg-bg px-2 py-0.5 font-mono">
                                <FileSpreadsheet className="h-3 w-3 text-accent-text" />
                                {cls.testPaperCount} Papers
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs font-semibold text-accent-text">
                          <span>
                            {lang === "bn"
                              ? "সব অধ্যায় দেখুন"
                              : "Open Chapters & Papers"}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* TAB 2: GLOBAL DB WRITING BANK */}
          {tab === "writing" && (
            <section className="mt-6 space-y-4">
              {writingTypes.length > 1 && (
                <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1">
                  <button
                    type="button"
                    onClick={() => setWritingTypeFilter("ALL")}
                    className={`shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      writingTypeFilter === "ALL"
                        ? "border-accent-border bg-accent-soft text-accent-text"
                        : "border-line bg-surface text-ink-muted hover:text-ink"
                    }`}
                  >
                    All Types ({data.globalWritings.length})
                  </button>
                  {writingTypes.map((wt) => (
                    <button
                      key={wt}
                      type="button"
                      onClick={() => setWritingTypeFilter(wt)}
                      className={`shrink-0 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                        writingTypeFilter === wt
                          ? "border-accent-border bg-accent-soft font-semibold text-accent-text"
                          : "border-line bg-surface text-ink-muted hover:text-ink"
                      }`}
                    >
                      {wt.replace(/_/g, " ")}
                    </button>
                  ))}
                </div>
              )}

              {filteredWritings.length === 0 ? (
                <div className="studio-bento rounded-2xl p-10 text-center text-sm text-ink-muted">
                  No writing items found in the MongoDB Writing collection.
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredWritings.map((w) => (
                    <TextbookWritingRenderer key={w.id} writing={w} />
                  ))}
                </div>
              )}
            </section>
          )}
        </>
      )}
    </main>
  );
}
