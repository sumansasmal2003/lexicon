"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import React, {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Edit3,
  Eye,
  EyeOff,
  FileCheck2,
  Loader2,
  Minus,
  Plus,
  Printer,
  RefreshCw,
  Save,
  Shuffle,
  Sparkles,
  Trash2,
  Wand2,
  X,
} from "lucide-react";
import type { SerializedClassOverview } from "@/lib/textbook-types";
import { DownloadPaperPdfMenu } from "./DownloadPaperPdfMenu";
import {
  GRAMMAR_TOPIC_PRESETS,
  type ChapterOptionForBuilder,
  type ClassBuilderBundle,
  type ClassWritingCandidate,
  type GeneratedPaperDraft,
  type SelectedGrammarItem,
  type SelectedWritingInput,
  type WritingAttemptMode,
} from "@/lib/paper-builder-types";

const OPTION_LETTERS = ["A", "B", "C", "D", "E", "F"];

const WRITING_TYPES: { key: SelectedWritingInput["type"]; label: string }[] = [
  { key: "PARAGRAPH", label: "Paragraph" },
  { key: "STORY", label: "Story" },
  { key: "NOTICE", label: "Notice" },
  { key: "FORMAL_LETTER", label: "Formal Letter" },
  { key: "INFORMAL_LETTER", label: "Informal Letter" },
  { key: "PROCESS", label: "Process" },
  { key: "DIARY", label: "Diary Entry" },
  { key: "DIALOGUE", label: "Dialogue" },
  { key: "SUMMARY", label: "Summary / Précis" },
  { key: "BIOGRAPHY", label: "Biography" },
  { key: "REPORT", label: "Report" },
];

const UNSEEN_THEMES = [
  "Auto (AI Decides)",
  "Biography / Great Personality",
  "Nature & Environment",
  "Science & Everyday Invention",
  "Short Moral Story",
  "Indian Heritage & Culture",
];

function ClassQuerySync({
  availableClasses,
  onSelectClass,
}: {
  availableClasses: number[];
  onSelectClass: (lvl: number) => void;
}) {
  const searchParams = useSearchParams();
  const raw = searchParams.get("class");

  useEffect(() => {
    if (!raw) return;
    const parsed = Number(raw);
    if (Number.isInteger(parsed) && availableClasses.includes(parsed)) {
      onSelectClass(parsed);
    }
  }, [raw, availableClasses, onSelectClass]);

  return null;
}

/** Custom accessible chapter picker dropdown */
function ChapterPicker({
  label,
  badge,
  chapters,
  selectedId,
  otherSelectedId,
  onSelect,
}: {
  label: string;
  badge: string;
  chapters: ChapterOptionForBuilder[];
  selectedId: string;
  otherSelectedId?: string;
  onSelect: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = chapters.find((c) => c.id === selectedId);

  return (
    <div className="relative" ref={ref}>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span className="text-xs font-bold text-ink">{label}</span>
        <span className="rounded-md border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-[10.5px] font-bold text-accent-text">
          {badge}
        </span>
      </div>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex min-h-[48px] w-full items-center justify-between gap-2 rounded-xl border border-line bg-bg px-3.5 py-2.5 text-left text-xs transition hover:border-line-strong"
      >
        {current ? (
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold text-ink">
              {current.chapterNumber !== undefined
                ? `Lesson ${current.chapterNumber}: `
                : ""}
              {current.title}
            </p>
            <p className="mt-0.5 truncate font-mono text-[10.5px] text-ink-muted">
              {current.author ? `${current.author} · ` : ""}
              {current.unitCount} units · ~{current.wordCount} words
            </p>
          </div>
        ) : (
          <span className="text-ink-muted">Choose a chapter...</span>
        )}
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-ink-muted transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute left-0 right-0 z-30 mt-1.5 max-h-72 overflow-y-auto rounded-xl border border-line bg-surface p-1.5 shadow-xl">
          {chapters.map((ch, idx) => {
            const isSelected = ch.id === selectedId;
            const isOther = ch.id === otherSelectedId && chapters.length > 1;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  onSelect(ch.id);
                  setOpen(false);
                }}
                className={`flex w-full items-start justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs transition ${
                  isSelected
                    ? "bg-accent-soft font-semibold text-accent-text"
                    : "text-ink-body hover:bg-surface-subtle hover:text-ink"
                }`}
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-ink">
                    <span className="mr-1.5 font-mono text-accent-text">
                      {String(ch.chapterNumber ?? idx + 1).padStart(2, "0")}
                    </span>
                    {ch.title}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-ink-muted">
                    {ch.unitCount} units · ~{ch.wordCount} words
                    {isOther ? " · (Selected in other slot)" : ""}
                  </p>
                </div>
                {isSelected && (
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-text" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function distributeMarksEvenly(
  items: SelectedGrammarItem[],
  targetTotal: number
): SelectedGrammarItem[] {
  if (items.length === 0) return [];
  const base = Math.max(1, Math.floor(targetTotal / items.length));
  let remainder = targetTotal - base * items.length;
  return items.map((item) => {
    let m = base;
    if (remainder > 0) {
      m += 1;
      remainder -= 1;
    } else if (remainder < 0 && m > 1) {
      m -= 1;
      remainder += 1;
    }
    return { ...item, marks: m };
  });
}

function recalcWritingMarks(
  writings: SelectedWritingInput[],
  mode: WritingAttemptMode,
  totalMarks = 10
): SelectedWritingInput[] {
  if (writings.length === 0) return [];
  if (writings.length === 1) {
    return [{ ...writings[0], marks: totalMarks }];
  }
  if (mode === "any_one") {
    return writings.map((w) => ({ ...w, marks: totalMarks }));
  }
  if (mode === "any_two") {
    const each = Math.max(1, Math.round(totalMarks / 2));
    return writings.map((w) => ({ ...w, marks: each }));
  }
  // mode === "all"
  if (writings.length === 2) {
    const first = Math.ceil(totalMarks / 2);
    const second = totalMarks - first;
    return [
      { ...writings[0], marks: first },
      { ...writings[1], marks: second },
    ];
  }
  // 3 compulsory writings summing to 10 => 4, 3, 3
  const base = Math.floor(totalMarks / writings.length);
  let rem = totalMarks - base * writings.length;
  return writings.map((w) => {
    const extra = rem > 0 ? 1 : 0;
    if (rem > 0) rem--;
    return { ...w, marks: base + extra };
  });
}

export function QuestionPaperCreator({
  classes,
  mongoConnected,
  mongoError,
  aiConfigured,
}: {
  classes: SerializedClassOverview[];
  mongoConnected: boolean;
  mongoError?: string;
  aiConfigured: boolean;
}) {
  const availableClassLevels = useMemo(
    () => classes.map((c) => c.classLevel),
    [classes]
  );

  // Step 1: Class & Paper Info
  const [selectedClass, setSelectedClass] = useState<number | null>(
    classes[0]?.classLevel ?? null
  );
  const [paperTitle, setPaperTitle] = useState<string>(
    classes[0] ? `Class ${classes[0].classLevel} — English Question Paper` : ""
  );
  const [schoolName, setSchoolName] = useState<string>("");
  const [examTime, setExamTime] = useState<string>("2 Hours 30 Minutes");

  // Loaded MongoDB class bundle
  const [bundle, setBundle] = useState<ClassBuilderBundle | null>(null);
  const [loadingBundle, setLoadingBundle] = useState(false);
  const [bundleError, setBundleError] = useState<string | null>(null);

  // Step 2: Two Seen Chapters (20M + 10M)
  const [seen1Id, setSeen1Id] = useState<string>("");
  const [seen2Id, setSeen2Id] = useState<string>("");

  // Step 3: Unseen Passage (15M)
  const [unseenTheme, setUnseenTheme] = useState<string>("Auto (AI Decides)");
  const [customUnseenTopic, setCustomUnseenTopic] = useState<string>("");

  // Step 4: Grammar & Vocabulary (15M)
  const [selectedGrammar, setSelectedGrammar] = useState<SelectedGrammarItem[]>(
    () => [
      {
        id: "tense",
        label: "Tense (Suitable Verb Forms)",
        instructionHint:
          "Fill in the blanks with the correct form of verbs given in brackets",
        marks: 4,
      },
      {
        id: "voice",
        label: "Voice Change (Active ↔ Passive)",
        instructionHint: "Change the voice of the following sentences",
        marks: 4,
      },
      {
        id: "articles-prepositions",
        label: "Articles & Prepositions",
        instructionHint:
          "Fill in the blanks with appropriate articles and prepositions",
        marks: 4,
      },
      {
        id: "narration",
        label: "Narration Change (Direct ↔ Indirect)",
        instructionHint: "Change the mode of narration",
        marks: 3,
      },
    ]
  );
  const [customGrammarLabel, setCustomGrammarLabel] = useState("");
  const [customGrammarFormat, setCustomGrammarFormat] = useState("");

  // Step 5: Writing Skills (10M — min 1, max 3)
  const [writingSourceTab, setWritingSourceTab] = useState<
    "chapter" | "global" | "custom"
  >("chapter");
  const [writingFilterChapter, setWritingFilterChapter] = useState<string>("all");
  const [selectedWritings, setSelectedWritings] = useState<
    SelectedWritingInput[]
  >([]);
  const [writingAttemptMode, setWritingAttemptMode] =
    useState<WritingAttemptMode>("all");

  // Custom / Random writing inputs
  const [customWritingType, setCustomWritingType] =
    useState<SelectedWritingInput["type"]>("PARAGRAPH");
  const [customWritingPrompt, setCustomWritingPrompt] = useState("");
  const [customWritingHints, setCustomWritingHints] = useState("");
  const [customWritingLimit, setCustomWritingLimit] = useState("100–120 words");

  // Generation & Preview state
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const [generatedPaper, setGeneratedPaper] =
    useState<GeneratedPaperDraft | null>(null);
  const [showAnswerKey, setShowAnswerKey] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedPaperId, setSavedPaperId] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  const handleClassSelect = useCallback((lvl: number) => {
    setSelectedClass(lvl);
    setPaperTitle(`Class ${lvl} — English Examination Paper`);
    setSavedPaperId(null);
    setSaveError(null);
  }, []);

  // Fetch chapters & chapter-wise writings whenever selectedClass changes
  useEffect(() => {
    if (!selectedClass || !mongoConnected) return;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (cancelled) return;
      setLoadingBundle(true);
      setBundleError(null);

      fetch(`/api/textbooks/paper-builder/class/${selectedClass}`)
      .then((res) => res.json())
      .then((json) => {
        if (cancelled) return;
        if (!json.ok) {
          setBundleError(json.error || "Failed to load class data.");
          setBundle(null);
          return;
        }
        const loaded: ClassBuilderBundle = {
          classLevel: json.classLevel,
          chapters: json.chapters ?? [],
          chapterWritings: json.chapterWritings ?? [],
          globalWritings: json.globalWritings ?? [],
        };
        setBundle(loaded);
        setWritingFilterChapter("all");

        // Auto-select first 2 chapters for Seen 1 & Seen 2
        if (loaded.chapters.length >= 2) {
          setSeen1Id(loaded.chapters[0].id);
          setSeen2Id(loaded.chapters[1].id);
        } else if (loaded.chapters.length === 1) {
          setSeen1Id(loaded.chapters[0].id);
          setSeen2Id(loaded.chapters[0].id);
        } else {
          setSeen1Id("");
          setSeen2Id("");
        }

        // Auto-select 1st chapter writing if available (user can easily swap/add up to 3)
        if (loaded.chapterWritings.length > 0) {
          const w0 = loaded.chapterWritings[0];
          setSelectedWritings([
            {
              id: w0.id,
              source: "chapter",
              type: w0.type,
              title: w0.title,
              chapterTitle: w0.chapterTitle,
              question: w0.question,
              hints: w0.data?.hints,
              wordLimit: w0.data?.wordLimit,
              modelAnswer: w0.modelAnswer,
              marks: 10,
            },
          ]);
          setWritingAttemptMode("all");
        } else {
          setSelectedWritings([]);
        }
      })
      .catch((err) => {
        if (cancelled) return;
        setBundleError(err instanceof Error ? err.message : "Network error.");
      })
        .finally(() => {
          if (!cancelled) setLoadingBundle(false);
        });
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [selectedClass, mongoConnected]);

  // Grammar helpers
  const grammarTotalMarks = selectedGrammar.reduce((s, g) => s + g.marks, 0);

  const toggleGrammarPreset = (presetId: string) => {
    const exists = selectedGrammar.some((g) => g.id === presetId);
    if (exists) {
      setSelectedGrammar((prev) => prev.filter((g) => g.id !== presetId));
      return;
    }
    const preset = GRAMMAR_TOPIC_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    const remaining = Math.max(1, 15 - grammarTotalMarks);
    setSelectedGrammar((prev) => [
      ...prev,
      {
        id: preset.id,
        label: preset.label,
        instructionHint: preset.defaultFormat,
        marks: Math.min(preset.defaultMarks, remaining),
      },
    ]);
  };

  const adjustGrammarMarks = (id: string, delta: number) => {
    setSelectedGrammar((prev) =>
      prev.map((g) =>
        g.id === id
          ? { ...g, marks: Math.max(1, Math.min(15, g.marks + delta)) }
          : g
      )
    );
  };

  const addCustomGrammarTopic = () => {
    const label = customGrammarLabel.trim();
    if (!label) return;
    const id = `custom-${Date.now()}`;
    const remaining = Math.max(1, 15 - grammarTotalMarks);
    setSelectedGrammar((prev) => [
      ...prev,
      {
        id,
        label,
        instructionHint:
          customGrammarFormat.trim() || `Answer the following questions on ${label}`,
        marks: Math.min(3, remaining),
      },
    ]);
    setCustomGrammarLabel("");
    setCustomGrammarFormat("");
  };

  // Writing helpers
  const updateWritingSelection = (
    nextList: SelectedWritingInput[],
    nextMode?: WritingAttemptMode
  ) => {
    const resolvedMode: WritingAttemptMode =
      nextMode ??
      (nextList.length === 1
        ? "all"
        : nextList.length === 2
          ? writingAttemptMode === "any_two"
            ? "all"
            : writingAttemptMode
          : writingAttemptMode === "all"
            ? "any_two"
            : writingAttemptMode);

    setWritingAttemptMode(resolvedMode);
    setSelectedWritings(recalcWritingMarks(nextList, resolvedMode, 10));
  };

  const toggleCandidateWriting = (candidate: ClassWritingCandidate) => {
    const exists = selectedWritings.some((w) => w.id === candidate.id);
    if (exists) {
      updateWritingSelection(
        selectedWritings.filter((w) => w.id !== candidate.id)
      );
      return;
    }
    if (selectedWritings.length >= 3) return;
    const nextItem: SelectedWritingInput = {
      id: candidate.id,
      source: candidate.source,
      type: candidate.type,
      title: candidate.title,
      chapterTitle: candidate.chapterTitle,
      question: candidate.question,
      hints: candidate.data?.hints,
      wordLimit: candidate.data?.wordLimit,
      modelAnswer: candidate.modelAnswer,
      marks: 5,
    };
    updateWritingSelection([...selectedWritings, nextItem]);
  };

  const addCustomWriting = () => {
    if (!customWritingPrompt.trim() || selectedWritings.length >= 3) return;
    const hints = customWritingHints
      .split(/[,\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const item: SelectedWritingInput = {
      id: `custom-w-${Date.now()}`,
      source: "custom",
      type: customWritingType,
      question: customWritingPrompt.trim(),
      hints: hints.length > 0 ? hints : undefined,
      wordLimit: customWritingLimit.trim() || undefined,
      marks: 5,
    };
    updateWritingSelection([...selectedWritings, item]);
    setCustomWritingPrompt("");
    setCustomWritingHints("");
  };

  const addAiRandomWriting = (type: SelectedWritingInput["type"]) => {
    if (selectedWritings.length >= 3) return;
    const label =
      WRITING_TYPES.find((t) => t.key === type)?.label ?? type;
    const item: SelectedWritingInput = {
      id: `ai-random-${Date.now()}`,
      source: "ai-random",
      type,
      question: `AI will generate a fresh Class ${selectedClass ?? ""} ${label} question with hints & model answer.`,
      marks: 5,
    };
    updateWritingSelection([...selectedWritings, item]);
  };

  const removeSelectedWriting = (id: string) => {
    updateWritingSelection(selectedWritings.filter((w) => w.id !== id));
  };

  const filteredChapterWritings = useMemo(() => {
    if (!bundle) return [];
    if (writingFilterChapter === "all") return bundle.chapterWritings;
    return bundle.chapterWritings.filter(
      (w) => w.chapterId === writingFilterChapter
    );
  }, [bundle, writingFilterChapter]);

  // Validation before calling AI
  const validationErrors: string[] = [];
  if (!selectedClass) validationErrors.push("Select a class.");
  if (!seen1Id || !seen2Id)
    validationErrors.push("Select two chapters for Seen Passage 1 & 2.");
  if (selectedGrammar.length === 0)
    validationErrors.push("Select at least one Grammar topic.");
  if (grammarTotalMarks !== 15)
    validationErrors.push(
      `Grammar marks must total 15 (currently ${grammarTotalMarks}). Click Auto-Balance.`
    );
  if (selectedWritings.length < 1 || selectedWritings.length > 3)
    validationErrors.push("Select 1 to 3 Writing questions.");

  const canGenerate =
    mongoConnected &&
    aiConfigured &&
    validationErrors.length === 0 &&
    !generating;

  // Generate Paper with Self-Hosted AI
  const handleGeneratePaper = async () => {
    if (!canGenerate || !selectedClass) return;
    setGenerating(true);
    setGenError(null);
    setSavedPaperId(null);
    setSaveError(null);

    try {
      const topicHint =
        customUnseenTopic.trim() ||
        (unseenTheme === "Auto (AI Decides)" ? "" : unseenTheme);

      const res = await fetch("/api/textbooks/generate-paper", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          classLevel: selectedClass,
          paperTitle:
            paperTitle.trim() || `Class ${selectedClass} English Question Paper`,
          schoolName: schoolName.trim() || undefined,
          time: examTime.trim() || "2 Hours 30 Minutes",
          seenChapter1Id: seen1Id,
          seenChapter1Marks: 20,
          seenChapter2Id: seen2Id,
          seenChapter2Marks: 10,
          unseenMarks: 15,
          unseenTopicHint: topicHint || undefined,
          grammarMarks: 15,
          grammarTopics: selectedGrammar,
          writingMarks: 10,
          writingAttemptMode,
          writings: selectedWritings,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Paper generation failed.");
      }

      setGeneratedPaper(json.paper as GeneratedPaperDraft);
      setShowAnswerKey(false);
      setEditMode(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setGenError(
        err instanceof Error ? err.message : "Failed to generate paper."
      );
    } finally {
      setGenerating(false);
    }
  };

  // Save generated paper directly into MongoDB TestPaper collection
  const handleSaveToMongo = async () => {
    if (!generatedPaper || saving) return;
    setSaving(true);
    setSaveError(null);

    try {
      const res = await fetch("/api/textbooks/test-papers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(generatedPaper),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Failed to save paper.");
      }
      setSavedPaperId(json.id);
    } catch (err) {
      setSaveError(
        err instanceof Error ? err.message : "Failed to save test paper."
      );
    } finally {
      setSaving(false);
    }
  };

  // Inline Paper Editing helpers
  const updateSectionText = (secIdx: number, customText: string) => {
    setGeneratedPaper((prev) => {
      if (!prev) return prev;
      const sections = prev.sections.map((s, i) =>
        i === secIdx ? { ...s, customText } : s
      );
      return { ...prev, sections };
    });
  };

  const updateQuestionField = (
    secIdx: number,
    grpIdx: number,
    qIdx: number,
    field: "text" | "correctAnswer",
    value: string
  ) => {
    setGeneratedPaper((prev) => {
      if (!prev) return prev;
      const sections = prev.sections.map((s, si) => {
        if (si !== secIdx) return s;
        return {
          ...s,
          groups: s.groups.map((g, gi) => {
            if (gi !== grpIdx) return g;
            return {
              ...g,
              questions: g.questions.map((q, qi) =>
                qi === qIdx ? { ...q, [field]: value } : q
              ),
            };
          }),
        };
      });
      return { ...prev, sections };
    });
  };

  // =========================================================================
  // VIEW B: GENERATED PAPER PREVIEW, EDITOR, SAVE TO MONGODB & A4 PRINT
  // =========================================================================
  if (generatedPaper) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:py-10">
        {/* Sticky Action Bar (Hidden in Print) */}
        <div className="print-hidden studio-dock sticky top-[4.75rem] z-30 mb-6 flex flex-wrap items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setGeneratedPaper(null)}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-bg px-3 text-xs font-semibold text-ink transition hover:border-line-strong"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Builder
            </button>
            {generatedPaper.modelUsed && (
              <span className="hidden rounded-md border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-[10.5px] font-semibold text-accent-text sm:inline">
                {generatedPaper.modelUsed}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setEditMode((v) => !v)}
              aria-pressed={editMode}
              className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition ${
                editMode
                  ? "border-accent-border bg-accent-soft text-accent-text"
                  : "border-line bg-bg text-ink-body hover:border-line-strong hover:text-ink"
              }`}
            >
              <Edit3 className="h-3.5 w-3.5" />
              {editMode ? "Done Editing" : "Edit Paper"}
            </button>

            <button
              type="button"
              onClick={() => setShowAnswerKey((v) => !v)}
              aria-pressed={showAnswerKey}
              className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition ${
                showAnswerKey
                  ? "border-emerald-500/40 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                  : "border-line bg-bg text-ink-body hover:border-line-strong hover:text-ink"
              }`}
            >
              {showAnswerKey ? (
                <EyeOff className="h-3.5 w-3.5" />
              ) : (
                <Eye className="h-3.5 w-3.5" />
              )}
              {showAnswerKey ? "Hide Key" : "Answer Key"}
            </button>

            <button
              type="button"
              onClick={handleGeneratePaper}
              disabled={generating}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-bg px-3 text-xs font-semibold text-ink-body transition hover:border-line-strong hover:text-ink disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${generating ? "animate-spin" : ""}`}
              />
              Regenerate
            </button>

            <button
              type="button"
              onClick={handleSaveToMongo}
              disabled={saving || Boolean(savedPaperId)}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-accent-border bg-accent-soft px-3 text-xs font-semibold text-accent-text transition hover:bg-accent hover:text-accent-fg disabled:opacity-60"
            >
              {saving ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : savedPaperId ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-300" />
              ) : (
                <Save className="h-3.5 w-3.5" />
              )}
              <span>{savedPaperId ? "Saved to DB" : "Save to MongoDB"}</span>
            </button>

            <DownloadPaperPdfMenu
              paper={generatedPaper}
              onError={(msg) => setSaveError(msg)}
            />

            <button
              type="button"
              onClick={() => window.print()}
              title="Browser print preview"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-bg px-2.5 text-xs font-medium text-ink-muted transition hover:border-line-strong hover:text-ink"
            >
              <Printer className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Print</span>
            </button>
          </div>
        </div>

        {/* Save Feedback Banner */}
        {savedPaperId && (
          <div className="print-hidden mb-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs font-semibold text-emerald-900 dark:text-emerald-200">
            <span className="inline-flex items-center gap-2">
              <FileCheck2 className="h-4 w-4" />
              Question paper saved to MongoDB TestPaper collection!
            </span>
            <Link
              href={`/textbooks/test-paper/${savedPaperId}`}
              className="underline hover:opacity-80"
            >
              Open Permanent Paper Link →
            </Link>
          </div>
        )}
        {saveError && (
          <div className="print-hidden mb-5 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-700 dark:text-rose-300">
            {saveError}
          </div>
        )}

        {/* Publication-Grade Examination Paper Sheet */}
        <article className="exam-paper-sheet studio-bento rounded-2xl p-6 shadow-2xs sm:p-9">
          <header className="border-b-2 border-ink/85 pb-5 text-center">
            {generatedPaper.schoolName && (
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink-muted">
                {generatedPaper.schoolName}
              </p>
            )}

            {editMode ? (
              <input
                value={generatedPaper.title}
                onChange={(e) =>
                  setGeneratedPaper((p) =>
                    p ? { ...p, title: e.target.value } : p
                  )
                }
                className="mt-2 w-full rounded-xl border border-accent-border bg-bg px-3 py-1.5 text-center text-xl font-bold text-ink outline-none"
              />
            ) : (
              <h1 className="mt-1.5 text-2xl font-bold text-ink sm:text-3xl">
                {generatedPaper.title}
              </h1>
            )}

            <p className="mt-1 font-mono text-xs font-semibold text-accent-text">
              SUBJECT: ENGLISH · CLASS {generatedPaper.classLevel}
              {showAnswerKey ? " (TEACHER ANSWER KEY)" : ""}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 font-mono text-xs font-bold text-ink">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-accent-text" />
                Time: {generatedPaper.time}
              </span>
              <span>Full Marks: {generatedPaper.totalMarks}</span>
            </div>
          </header>

          {/* Sections */}
          <div className="mt-8 space-y-10">
            {generatedPaper.sections.map((section, sIdx) => {
              const secMarks =
                section.type === "WRITING"
                  ? 10
                  : section.groups.reduce(
                      (gs, g) =>
                        gs +
                        g.questions.reduce((qs, q) => qs + (q.marks || 1), 0),
                      0
                    );

              return (
                <section key={section.id} className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-bold text-accent-text">
                        SECTION {String.fromCharCode(65 + sIdx)} ·{" "}
                        {section.type}
                      </span>
                      <h2 className="text-base font-bold text-ink sm:text-lg">
                        {section.title}
                      </h2>
                    </div>
                    <span className="font-mono text-xs font-bold text-ink-muted">
                      [{secMarks} Marks]
                    </span>
                  </div>

                  {/* Seen / Unseen Passage Box */}
                  {section.customText && (
                    <div className="exam-passage-box rounded-xl border border-line-strong bg-bg p-4 sm:p-5">
                      <p className="mb-2 text-[10.5px] font-bold uppercase tracking-wider text-accent-text">
                        {section.type === "UNSEEN"
                          ? "Read the following passage carefully and answer the questions below:"
                          : "Read the following excerpt from your textbook carefully:"}
                      </p>
                      {editMode ? (
                        <textarea
                          value={section.customText}
                          onChange={(e) =>
                            updateSectionText(sIdx, e.target.value)
                          }
                          rows={8}
                          className="w-full rounded-lg border border-accent-border bg-surface p-3 text-sm leading-relaxed text-ink outline-none"
                        />
                      ) : (
                        <p className="whitespace-pre-line text-sm leading-[1.8] text-ink">
                          {section.customText}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Question Groups */}
                  <div className="space-y-5">
                    {section.groups.map((grp, gIdx) => {
                      const grpSum = grp.questions.reduce(
                        (s, q) => s + (q.marks || 1),
                        0
                      );
                      return (
                        <div
                          key={grp.id}
                          className="exam-group-card space-y-3 rounded-xl border border-line bg-bg/50 p-4 sm:p-5"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <p className="text-sm font-bold text-ink">
                              <span className="mr-1.5 font-mono text-xs text-accent-text">
                                {gIdx + 1}.
                              </span>
                              {grp.instruction}
                            </p>
                            {section.type !== "WRITING" && (
                              <span className="shrink-0 font-mono text-[11px] font-semibold text-ink-muted">
                                [{grpSum}M]
                              </span>
                            )}
                          </div>

                          <ol className="space-y-3">
                            {grp.questions.map((q, qi) => (
                              <li
                                key={qi}
                                className="rounded-xl border border-line bg-surface p-3.5 text-sm"
                              >
                                <div className="flex items-start justify-between gap-3">
                                  <div className="min-w-0 flex-1">
                                    {editMode ? (
                                      <textarea
                                        value={q.text}
                                        onChange={(e) =>
                                          updateQuestionField(
                                            sIdx,
                                            gIdx,
                                            qi,
                                            "text",
                                            e.target.value
                                          )
                                        }
                                        rows={2}
                                        className="w-full rounded-lg border border-accent-border bg-bg p-2 text-xs text-ink outline-none"
                                      />
                                    ) : (
                                      <p className="whitespace-pre-line font-medium leading-relaxed text-ink">
                                        <span className="mr-1.5 font-mono text-xs font-bold text-ink-muted">
                                          ({String.fromCharCode(97 + qi)})
                                        </span>
                                        {q.text}
                                      </p>
                                    )}
                                  </div>
                                  <span className="shrink-0 rounded bg-bg px-2 py-0.5 font-mono text-[11px] font-bold text-ink-muted">
                                    [{q.marks}]
                                  </span>
                                </div>

                                {q.options && q.options.length > 0 && (
                                  <ul className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
                                    {q.options.map((opt, oi) => (
                                      <li
                                        key={oi}
                                        className="rounded-lg border border-line bg-bg px-3 py-1.5 text-xs text-ink-body"
                                      >
                                        <strong className="mr-1.5 font-mono text-ink-muted">
                                          ({OPTION_LETTERS[oi] ?? oi + 1})
                                        </strong>
                                        {opt}
                                      </li>
                                    ))}
                                  </ul>
                                )}

                                {(showAnswerKey || editMode) &&
                                  (q.correctAnswer || editMode) && (
                                    <div className="mt-3 rounded-lg border border-emerald-500/30 bg-emerald-500/[0.08] px-3 py-2 text-xs text-emerald-900 dark:text-emerald-200">
                                      <strong className="font-bold">
                                        Answer:{" "}
                                      </strong>
                                      {editMode ? (
                                        <textarea
                                          value={q.correctAnswer ?? ""}
                                          onChange={(e) =>
                                            updateQuestionField(
                                              sIdx,
                                              gIdx,
                                              qi,
                                              "correctAnswer",
                                              e.target.value
                                            )
                                          }
                                          rows={2}
                                          className="mt-1 w-full rounded border border-emerald-500/40 bg-surface p-1.5 text-xs text-ink outline-none"
                                        />
                                      ) : (
                                        <span className="whitespace-pre-line">
                                          {q.correctAnswer}
                                        </span>
                                      )}
                                      {q.explanation && !editMode && (
                                        <p className="mt-1 opacity-85">
                                          <em>Note: {q.explanation}</em>
                                        </p>
                                      )}
                                    </div>
                                  )}
                              </li>
                            ))}
                          </ol>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </article>
      </main>
    );
  }

  // =========================================================================
  // VIEW A: 5-STEP AI QUESTION PAPER BUILDER WORKSPACE
  // =========================================================================
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
      <Suspense fallback={null}>
        <ClassQuerySync
          availableClasses={availableClassLevels}
          onSelectClass={handleClassSelect}
        />
      </Suspense>

      {/* Top Breadcrumb */}
      <nav className="mb-5 flex items-center gap-2 text-xs font-medium text-ink-muted">
        <Link
          href="/textbooks"
          className="inline-flex items-center gap-1 font-semibold text-accent-text hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Class Textbooks
        </Link>
        <span className="opacity-45">/</span>
        <span className="font-semibold text-ink">AI Question Paper Creator</span>
      </nav>

      {/* Hero Header + Live 70-Mark Blueprint Strip */}
      <header className="studio-bento rounded-2xl p-6 shadow-2xs sm:p-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3.5 py-1 text-xs font-semibold text-accent-text">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Gemini AI Examination Setter · MongoDB Textbooks</span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-4xl">
          AI English Question Paper Creator
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-body">
          Select a class and two textbook chapters, pick your exact grammar
          topics, and choose 1–3 chapter or custom writing questions. Gemini AI
          automatically selects authentic prose/poem excerpts from MongoDB and
          builds a complete 70-mark exam paper with Teacher&apos;s Answer Key.
        </p>

        {/* Live 70-Mark Architecture Strip */}
        <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-line pt-5 sm:grid-cols-6">
          {[
            { label: "Seen 1 (Prose)", marks: 20, ok: Boolean(seen1Id) },
            { label: "Seen 2 (Prose/Poem)", marks: 10, ok: Boolean(seen2Id) },
            { label: "Unseen (AI)", marks: 15, ok: true },
            {
              label: "Grammar",
              marks: grammarTotalMarks,
              ok: grammarTotalMarks === 15,
            },
            {
              label: "Writing",
              marks: 10,
              ok: selectedWritings.length >= 1 && selectedWritings.length <= 3,
            },
            { label: "Full Marks", marks: 70, ok: validationErrors.length === 0 },
          ].map((slot, idx) => (
            <div
              key={slot.label}
              className={`rounded-xl border px-3 py-2.5 ${
                idx === 5
                  ? "border-accent-border bg-accent-soft/60"
                  : slot.ok
                    ? "border-line bg-bg"
                    : "border-amber-500/40 bg-amber-500/[0.06]"
              }`}
            >
              <div className="font-mono text-lg font-bold text-ink">
                {slot.marks}M
              </div>
              <div className="truncate text-[11px] font-medium text-ink-muted">
                {slot.label}
              </div>
            </div>
          ))}
        </div>
      </header>

      {/* Missing ENV Config Warnings */}
      {(!mongoConnected || !aiConfigured) && (
        <section className="mt-6 space-y-3">
          {!mongoConnected && (
            <div className="flex items-start gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/[0.08] p-4 text-xs text-ink">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <div>
                <p className="font-bold">MongoDB is not connected</p>
                <p className="mt-0.5 text-ink-body">
                  {mongoError || "Add MONGODB_URI to .env.local to load classes and chapters."}
                </p>
              </div>
            </div>
          )}
          {!aiConfigured && (
            <div className="flex items-start gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/[0.08] p-4 text-xs text-ink">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <div>
                <p className="font-bold">GEMINI_API_KEY is missing</p>
                <p className="mt-0.5 text-ink-body">
                  Add <code className="font-mono font-bold">GEMINI_API_KEY=&quot;your-google-ai-studio-key&quot;</code> to{" "}
                  <code className="font-mono">.env.local</code> and restart{" "}
                  <code className="font-mono">npm run dev</code>.
                </p>
              </div>
            </div>
          )}
        </section>
      )}

      {/* ===================================================================
          BUILDER STEPS
         =================================================================== */}
      <div className="mt-7 space-y-6">
        {/* STEP 1: SELECT CLASS & METADATA */}
        <section className="studio-bento rounded-2xl p-5 shadow-2xs sm:p-6">
          <div className="mb-4 flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent font-mono text-xs font-bold text-accent-fg">
              1
            </span>
            <h2 className="text-base font-bold text-ink sm:text-lg">
              Choose Class &amp; Paper Details
            </h2>
          </div>

          {/* Class Cards */}
          <div className="flex flex-wrap gap-2">
            {classes.map((cls) => {
              const active = selectedClass === cls.classLevel;
              return (
                <button
                  key={cls.classLevel}
                  type="button"
                  onClick={() => handleClassSelect(cls.classLevel)}
                  aria-pressed={active}
                  className={`flex min-h-[48px] items-center gap-2.5 rounded-xl border px-4 py-2 text-left transition ${
                    active
                      ? "border-accent bg-accent text-accent-fg shadow-2xs"
                      : "border-line bg-bg text-ink-body hover:border-line-strong hover:text-ink"
                  }`}
                >
                  <span className="font-mono text-sm font-bold">
                    Class {cls.classLevel}
                  </span>
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                      active
                        ? "bg-accent-fg/15 text-accent-fg"
                        : "bg-surface-subtle text-ink-muted"
                    }`}
                  >
                    {cls.chapterCount} ch
                  </span>
                </button>
              );
            })}
          </div>

          {/* Paper Metadata Inputs */}
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-ink-muted">
                Examination Title
              </label>
              <input
                value={paperTitle}
                onChange={(e) => setPaperTitle(e.target.value)}
                placeholder="e.g. 3rd Summative Evaluation — English"
                className="w-full rounded-xl border border-line bg-bg px-3 py-2 text-xs text-ink outline-none focus:border-accent-border"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-ink-muted">
                School / Institution Name (Optional)
              </label>
              <input
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                placeholder="e.g. Debra High School"
                className="w-full rounded-xl border border-line bg-bg px-3 py-2 text-xs text-ink outline-none focus:border-accent-border"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-ink-muted">
                Time Duration
              </label>
              <input
                value={examTime}
                onChange={(e) => setExamTime(e.target.value)}
                placeholder="e.g. 2 Hours 30 Minutes"
                className="w-full rounded-xl border border-line bg-bg px-3 py-2 text-xs text-ink outline-none focus:border-accent-border"
              />
            </div>
          </div>
        </section>

        {/* Loading indicator while fetching selected class bundle */}
        {loadingBundle && (
          <div className="flex items-center gap-3 studio-bento rounded-2xl p-5 text-xs font-medium text-ink-muted">
            <Loader2 className="h-4 w-4 animate-spin text-accent-text" />
            <span>
              Fetching Class {selectedClass} chapters and writings from MongoDB...
            </span>
          </div>
        )}

        {bundleError && (
          <div className="rounded-2xl border border-rose-500/35 bg-rose-500/10 p-4 text-xs font-semibold text-rose-700 dark:text-rose-300">
            {bundleError}
          </div>
        )}

        {/* STEP 2: TWO SEEN CHAPTERS (20M + 10M) */}
        {bundle && !loadingBundle && (
          <>
            <section className="studio-bento rounded-2xl p-5 shadow-2xs sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent font-mono text-xs font-bold text-accent-fg">
                    2
                  </span>
                  <div>
                    <h2 className="text-base font-bold text-ink sm:text-lg">
                      Seen Section — Select Two Textbook Chapters
                    </h2>
                    <p className="text-xs text-ink-muted">
                      Lexicon AI selects an authentic prose/poem excerpt from
                      each chapter and creates Fill-in-the-blanks, Short Answer
                      (1M), Long Answer (2M), and True/False with Supporting
                      Statement questions.
                    </p>
                  </div>
                </div>
                <span className="rounded-lg border border-accent-border bg-accent-soft px-2.5 py-1 font-mono text-xs font-bold text-accent-text">
                  20 + 10 = 30 Marks
                </span>
              </div>

              {bundle.chapters.length === 0 ? (
                <p className="rounded-xl border border-line bg-bg p-4 text-xs text-ink-muted">
                  No chapters found in MongoDB for Class {selectedClass}.
                </p>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  <ChapterPicker
                    label="Chapter 1 — Prose Passage (Primary Seen)"
                    badge="20 Marks"
                    chapters={bundle.chapters}
                    selectedId={seen1Id}
                    otherSelectedId={seen2Id}
                    onSelect={setSeen1Id}
                  />
                  <ChapterPicker
                    label="Chapter 2 — Prose or Poem Passage"
                    badge="10 Marks"
                    chapters={bundle.chapters}
                    selectedId={seen2Id}
                    otherSelectedId={seen1Id}
                    onSelect={setSeen2Id}
                  />
                </div>
              )}
            </section>

            {/* STEP 3: UNSEEN PASSAGE (15M) */}
            <section className="studio-bento rounded-2xl p-5 shadow-2xs sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent font-mono text-xs font-bold text-accent-fg">
                    3
                  </span>
                  <div>
                    <h2 className="text-base font-bold text-ink sm:text-lg">
                      Unseen Comprehension Passage (AI Generated)
                    </h2>
                    <p className="text-xs text-ink-muted">
                      Lexicon AI writes a brand-new Class {selectedClass} passage +
                      15 marks of comprehension &amp; vocabulary questions.
                    </p>
                  </div>
                </div>
                <span className="rounded-lg border border-accent-border bg-accent-soft px-2.5 py-1 font-mono text-xs font-bold text-accent-text">
                  15 Marks
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {UNSEEN_THEMES.map((theme) => {
                  const active =
                    !customUnseenTopic.trim() && unseenTheme === theme;
                  return (
                    <button
                      key={theme}
                      type="button"
                      onClick={() => {
                        setUnseenTheme(theme);
                        setCustomUnseenTopic("");
                      }}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                        active
                          ? "border-accent-border bg-accent-soft text-accent-text"
                          : "border-line bg-bg text-ink-body hover:border-line-strong hover:text-ink"
                      }`}
                    >
                      {theme}
                    </button>
                  );
                })}
              </div>

              <input
                value={customUnseenTopic}
                onChange={(e) => setCustomUnseenTopic(e.target.value)}
                placeholder="Or enter a specific unseen passage topic (optional, e.g. 'Solar Energy in Villages' or 'Dr. Jagadish Chandra Bose')..."
                className="mt-3 w-full rounded-xl border border-line bg-bg px-3.5 py-2 text-xs text-ink outline-none placeholder:text-ink-muted focus:border-accent-border"
              />
            </section>

            {/* STEP 4: GRAMMAR & VOCABULARY BUILDER (15M) */}
            <section className="studio-bento rounded-2xl p-5 shadow-2xs sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent font-mono text-xs font-bold text-accent-fg">
                    4
                  </span>
                  <div>
                    <h2 className="text-base font-bold text-ink sm:text-lg">
                      Grammar &amp; Vocabulary — Choose Exact Topics
                    </h2>
                    <p className="text-xs text-ink-muted">
                      Pick any combination of core, transformation, or
                      foundational grammar topics (Tense, Voice, Narration,
                      Gender, Singular–Plural, Articles, etc.) totaling 15
                      marks.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-bold ${
                      grammarTotalMarks === 15
                        ? "border-emerald-500/40 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                        : "border-amber-500/45 bg-amber-500/12 text-amber-700 dark:text-amber-300"
                    }`}
                  >
                    {grammarTotalMarks} / 15 Marks
                  </span>
                  {selectedGrammar.length > 0 && grammarTotalMarks !== 15 && (
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedGrammar((prev) =>
                          distributeMarksEvenly(prev, 15)
                        )
                      }
                      className="rounded-lg bg-accent px-2.5 py-1 text-xs font-semibold text-accent-fg transition hover:bg-accent-hover"
                    >
                      Auto-Balance to 15
                    </button>
                  )}
                </div>
              </div>

              {/* Grammar Preset Chips Grouped */}
              <div className="space-y-3">
                {(
                  [
                    {
                      key: "core",
                      title: "Core Grammar (Tense, Articles, Prepositions, Phrasal Verbs)",
                    },
                    {
                      key: "transformation",
                      title: "Transformations (Voice, Narration, Degrees, Joining)",
                    },
                    {
                      key: "foundational",
                      title: "Foundational / Small Grammar (Gender, Singular–Plural, Opposites, Parts of Speech)",
                    },
                  ] as const
                ).map((cat) => (
                  <div key={cat.key}>
                    <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                      {cat.title}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {GRAMMAR_TOPIC_PRESETS.filter(
                        (p) => p.category === cat.key
                      ).map((preset) => {
                        const active = selectedGrammar.some(
                          (g) => g.id === preset.id
                        );
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => toggleGrammarPreset(preset.id)}
                            aria-pressed={active}
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                              active
                                ? "border-accent-border bg-accent-soft text-accent-text"
                                : "border-line bg-bg text-ink-body hover:border-line-strong hover:text-ink"
                            }`}
                          >
                            {active ? (
                              <Check className="h-3 w-3" />
                            ) : (
                              <Plus className="h-3 w-3 opacity-60" />
                            )}
                            <span>{preset.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Add Any Custom Grammar Topic */}
              <div className="mt-4 flex flex-col gap-2 rounded-xl border border-dashed border-line-strong bg-bg p-3 sm:flex-row">
                <input
                  value={customGrammarLabel}
                  onChange={(e) => setCustomGrammarLabel(e.target.value)}
                  placeholder="Add any custom grammar topic (e.g. Collective Nouns, Punctuation)..."
                  className="flex-1 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs text-ink outline-none focus:border-accent-border"
                />
                <input
                  value={customGrammarFormat}
                  onChange={(e) => setCustomGrammarFormat(e.target.value)}
                  placeholder="Question style (optional, e.g. Fill in the blanks)"
                  className="flex-1 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs text-ink outline-none focus:border-accent-border"
                />
                <button
                  type="button"
                  disabled={!customGrammarLabel.trim()}
                  onClick={addCustomGrammarTopic}
                  className="inline-flex h-8 shrink-0 items-center justify-center gap-1 rounded-lg bg-accent px-3 text-xs font-semibold text-accent-fg transition hover:bg-accent-hover disabled:opacity-45"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Topic
                </button>
              </div>

              {/* Active Grammar Allocation List */}
              {selectedGrammar.length > 0 && (
                <div className="mt-4 space-y-2">
                  {selectedGrammar.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-bg px-3.5 py-2.5 text-xs"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-ink">{item.label}</p>
                        <p className="truncate text-[11px] text-ink-muted">
                          {item.instructionHint}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => adjustGrammarMarks(item.id, -1)}
                          aria-label={`Decrease marks for ${item.label}`}
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-surface text-ink hover:border-line-strong"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-12 text-center font-mono font-bold text-accent-text">
                          {item.marks}M
                        </span>
                        <button
                          type="button"
                          onClick={() => adjustGrammarMarks(item.id, 1)}
                          aria-label={`Increase marks for ${item.label}`}
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-surface text-ink hover:border-line-strong"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedGrammar((prev) =>
                              prev.filter((g) => g.id !== item.id)
                            )
                          }
                          aria-label={`Remove ${item.label}`}
                          className="ml-1 flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted hover:border-rose-500/40 hover:text-rose-600 dark:hover:text-rose-600 dark:text-rose-400"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* STEP 5: WRITING SKILLS SELECTOR (10M · MIN 1, MAX 3) */}
            <section className="studio-bento rounded-2xl p-5 shadow-2xs sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent font-mono text-xs font-bold text-accent-fg">
                    5
                  </span>
                  <div>
                    <h2 className="text-base font-bold text-ink sm:text-lg">
                      Writing Skills — Choose 1 to 3 Questions
                    </h2>
                    <p className="text-xs text-ink-muted">
                      Pick from all Class {selectedClass} chapter-wise writings
                      in MongoDB, add your own custom writing prompt, or ask AI
                      for a random writing question.
                    </p>
                  </div>
                </div>
                <span className="rounded-lg border border-accent-border bg-accent-soft px-2.5 py-1 font-mono text-xs font-bold text-accent-text">
                  Selected: {selectedWritings.length} / 3 · 10 Marks
                </span>
              </div>

              {/* Selected Writings Basket + Mark Distribution Mode */}
              {selectedWritings.length > 0 && (
                <div className="mb-5 rounded-xl border border-accent-border bg-accent-soft/30 p-4">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-ink">
                      Selected Writing Questions ({selectedWritings.length})
                    </span>

                    {selectedWritings.length === 2 && (
                      <div className="inline-flex rounded-lg border border-line bg-surface p-0.5 text-[11px]">
                        <button
                          type="button"
                          onClick={() =>
                            updateWritingSelection(selectedWritings, "all")
                          }
                          className={`rounded-md px-2.5 py-1 font-semibold transition ${
                            writingAttemptMode === "all"
                              ? "bg-accent text-accent-fg"
                              : "text-ink-muted hover:text-ink"
                          }`}
                        >
                          Both Compulsory (5 + 5 = 10M)
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateWritingSelection(selectedWritings, "any_one")
                          }
                          className={`rounded-md px-2.5 py-1 font-semibold transition ${
                            writingAttemptMode === "any_one"
                              ? "bg-accent text-accent-fg"
                              : "text-ink-muted hover:text-ink"
                          }`}
                        >
                          Attempt Any 1 (10M)
                        </button>
                      </div>
                    )}

                    {selectedWritings.length === 3 && (
                      <div className="inline-flex flex-wrap rounded-lg border border-line bg-surface p-0.5 text-[11px]">
                        {(
                          [
                            { key: "any_two", label: "Attempt Any 2 (5×2=10M)" },
                            { key: "any_one", label: "Attempt Any 1 (10M)" },
                            { key: "all", label: "All Compulsory (4+3+3=10M)" },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() =>
                              updateWritingSelection(selectedWritings, opt.key)
                            }
                            className={`rounded-md px-2.5 py-1 font-semibold transition ${
                              writingAttemptMode === opt.key
                                ? "bg-accent text-accent-fg"
                                : "text-ink-muted hover:text-ink"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    {selectedWritings.map((w, idx) => (
                      <div
                        key={w.id}
                        className="flex items-start justify-between gap-3 rounded-xl border border-line bg-surface p-3 text-xs"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono font-bold text-accent-text">
                              W{idx + 1}
                            </span>
                            <span className="rounded bg-bg px-1.5 py-0.5 font-mono text-[10px] font-semibold text-ink">
                              {w.type.replace(/_/g, " ")}
                            </span>
                            <span className="rounded bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] font-bold text-accent-text">
                              {w.marks} Marks
                            </span>
                            {w.chapterTitle && (
                              <span className="truncate text-[10.5px] text-ink-muted">
                                · {w.chapterTitle}
                              </span>
                            )}
                            {w.source === "ai-random" && (
                              <span className="rounded bg-emerald-500/12 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                                AI Random
                              </span>
                            )}
                          </div>
                          <p className="mt-1 line-clamp-2 text-ink-body">
                            {w.question}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeSelectedWriting(w.id)}
                          aria-label="Remove writing question"
                          className="shrink-0 rounded-lg border border-line bg-bg p-1.5 text-ink-muted hover:border-rose-500/40 hover:text-rose-600 dark:hover:text-rose-600 dark:text-rose-400"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Writing Source Tabs */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex rounded-xl border border-line bg-bg p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setWritingSourceTab("chapter")}
                    className={`rounded-lg px-3 py-1.5 font-semibold transition ${
                      writingSourceTab === "chapter"
                        ? "bg-accent text-accent-fg"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    Class {selectedClass} Chapter Writings (
                    {bundle.chapterWritings.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setWritingSourceTab("global")}
                    className={`rounded-lg px-3 py-1.5 font-semibold transition ${
                      writingSourceTab === "global"
                        ? "bg-accent text-accent-fg"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    DB Writing Bank ({bundle.globalWritings.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setWritingSourceTab("custom")}
                    className={`rounded-lg px-3 py-1.5 font-semibold transition ${
                      writingSourceTab === "custom"
                        ? "bg-accent text-accent-fg"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    Custom / AI Random
                  </button>
                </div>

                {selectedWritings.length < 3 && (
                  <button
                    type="button"
                    onClick={() => {
                      const randomPick =
                        WRITING_TYPES[
                          Math.floor(Math.random() * WRITING_TYPES.length)
                        ].key;
                      addAiRandomWriting(randomPick);
                    }}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-accent-border bg-accent-soft px-3 text-xs font-semibold text-accent-text transition hover:bg-accent hover:text-accent-fg"
                  >
                    <Shuffle className="h-3.5 w-3.5" />
                    + Add Random AI Writing
                  </button>
                )}
              </div>

              {/* TAB A: Class Chapter-Wise Writings */}
              {writingSourceTab === "chapter" && (
                <div className="space-y-3">
                  {bundle.chapters.length > 1 &&
                    bundle.chapterWritings.length > 0 && (
                      <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1">
                        <button
                          type="button"
                          onClick={() => setWritingFilterChapter("all")}
                          className={`shrink-0 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                            writingFilterChapter === "all"
                              ? "border-accent-border bg-accent-soft text-accent-text"
                              : "border-line bg-bg text-ink-muted hover:text-ink"
                          }`}
                        >
                          All Chapters ({bundle.chapterWritings.length})
                        </button>
                        {bundle.chapters
                          .filter((c) => c.writingCount > 0)
                          .map((ch) => (
                            <button
                              key={ch.id}
                              type="button"
                              onClick={() => setWritingFilterChapter(ch.id)}
                              className={`shrink-0 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                                writingFilterChapter === ch.id
                                  ? "border-accent-border bg-accent-soft font-semibold text-accent-text"
                                  : "border-line bg-bg text-ink-muted hover:text-ink"
                              }`}
                            >
                              {ch.chapterNumber !== undefined
                                ? `Ch. ${ch.chapterNumber}: `
                                : ""}
                              {ch.title} ({ch.writingCount})
                            </button>
                          ))}
                      </div>
                    )}

                  {filteredChapterWritings.length === 0 ? (
                    <div className="rounded-xl border border-line bg-bg p-6 text-center text-xs text-ink-muted">
                      No chapter-wise writings stored for this selection yet.
                      Use the{" "}
                      <button
                        type="button"
                        onClick={() => setWritingSourceTab("custom")}
                        className="font-semibold text-accent-text underline"
                      >
                        Custom / AI Random
                      </button>{" "}
                      tab to add any writing question.
                    </div>
                  ) : (
                    <div className="grid max-h-80 gap-2.5 overflow-y-auto pr-1 md:grid-cols-2">
                      {filteredChapterWritings.map((w) => {
                        const isPicked = selectedWritings.some(
                          (s) => s.id === w.id
                        );
                        const disabled =
                          !isPicked && selectedWritings.length >= 3;

                        return (
                          <button
                            key={w.id}
                            type="button"
                            disabled={disabled}
                            onClick={() => toggleCandidateWriting(w)}
                            aria-pressed={isPicked}
                            className={`flex flex-col justify-between rounded-xl border p-3.5 text-left text-xs transition disabled:cursor-not-allowed disabled:opacity-45 ${
                              isPicked
                                ? "border-accent bg-accent-soft/60 ring-1 ring-accent/30"
                                : "border-line bg-bg hover:border-line-strong"
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="rounded bg-surface px-2 py-0.5 font-mono text-[10px] font-bold text-accent-text">
                                  {w.type.replace(/_/g, " ")}
                                </span>
                                <span className="truncate font-mono text-[10px] text-ink-muted">
                                  {w.chapterNumber !== undefined
                                    ? `Ch. ${w.chapterNumber} · `
                                    : ""}
                                  {w.chapterTitle}
                                </span>
                              </div>
                              <p className="mt-2 line-clamp-3 leading-relaxed text-ink">
                                {w.question}
                              </p>
                            </div>
                            <div className="mt-2.5 flex items-center justify-between border-t border-line pt-2 text-[10.5px]">
                              <span className="text-ink-muted">
                                {w.unitTitle || "Chapter Writing"}
                              </span>
                              <span className="font-bold text-accent-text">
                                {isPicked ? "✓ Selected" : "+ Select"}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* TAB B: Global DB Writing Bank */}
              {writingSourceTab === "global" && (
                <div className="grid max-h-80 gap-2.5 overflow-y-auto pr-1 md:grid-cols-2">
                  {bundle.globalWritings.length === 0 ? (
                    <p className="col-span-2 rounded-xl border border-line bg-bg p-6 text-center text-xs text-ink-muted">
                      No standalone items in MongoDB Writing collection.
                    </p>
                  ) : (
                    bundle.globalWritings.map((w) => {
                      const isPicked = selectedWritings.some(
                        (s) => s.id === w.id
                      );
                      const disabled =
                        !isPicked && selectedWritings.length >= 3;
                      return (
                        <button
                          key={w.id}
                          type="button"
                          disabled={disabled}
                          onClick={() => toggleCandidateWriting(w)}
                          className={`rounded-xl border p-3.5 text-left text-xs transition disabled:opacity-45 ${
                            isPicked
                              ? "border-accent bg-accent-soft/60"
                              : "border-line bg-bg hover:border-line-strong"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded bg-surface px-2 py-0.5 font-mono text-[10px] font-bold text-accent-text">
                              {w.type.replace(/_/g, " ")}
                            </span>
                            <span className="font-bold text-accent-text">
                              {isPicked ? "✓ Selected" : "+ Select"}
                            </span>
                          </div>
                          {w.title && (
                            <p className="mt-1.5 font-bold text-ink">
                              {w.title}
                            </p>
                          )}
                          <p className="mt-1 line-clamp-3 text-ink-body">
                            {w.question}
                          </p>
                        </button>
                      );
                    })
                  )}
                </div>
              )}

              {/* TAB C: Custom / Random Writing Builder */}
              {writingSourceTab === "custom" && (
                <div className="space-y-3 rounded-xl border border-line bg-bg p-4">
                  <div>
                    <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                      Writing Format Type
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {WRITING_TYPES.map((t) => (
                        <button
                          key={t.key}
                          type="button"
                          onClick={() => setCustomWritingType(t.key)}
                          className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                            customWritingType === t.key
                              ? "border-accent-border bg-accent-soft text-accent-text"
                              : "border-line bg-surface text-ink-muted hover:text-ink"
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-ink-muted">
                      Custom Writing Prompt
                    </label>
                    <textarea
                      value={customWritingPrompt}
                      onChange={(e) => setCustomWritingPrompt(e.target.value)}
                      rows={3}
                      placeholder="Type any custom writing question (e.g. 'Write a letter to your friend describing your school sports day...')"
                      className="w-full rounded-xl border border-line bg-surface p-3 text-xs text-ink outline-none focus:border-accent-border"
                    />
                  </div>

                  <div className="grid gap-2.5 sm:grid-cols-2">
                    <input
                      value={customWritingHints}
                      onChange={(e) => setCustomWritingHints(e.target.value)}
                      placeholder="Optional hints (comma separated)..."
                      className="rounded-xl border border-line bg-surface px-3 py-2 text-xs text-ink outline-none focus:border-accent-border"
                    />
                    <input
                      value={customWritingLimit}
                      onChange={(e) => setCustomWritingLimit(e.target.value)}
                      placeholder="Word limit (e.g. 100–120 words)"
                      className="rounded-xl border border-line bg-surface px-3 py-2 text-xs text-ink outline-none focus:border-accent-border"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      disabled={
                        !customWritingPrompt.trim() ||
                        selectedWritings.length >= 3
                      }
                      onClick={addCustomWriting}
                      className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-accent px-4 text-xs font-semibold text-accent-fg transition hover:bg-accent-hover disabled:opacity-45"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add Custom Question
                    </button>

                    <button
                      type="button"
                      disabled={selectedWritings.length >= 3}
                      onClick={() => addAiRandomWriting(customWritingType)}
                      className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-accent-border bg-accent-soft px-4 text-xs font-semibold text-accent-text transition hover:bg-accent hover:text-accent-fg disabled:opacity-45"
                    >
                      <Wand2 className="h-3.5 w-3.5" />
                      Let AI Invent a{" "}
                      {WRITING_TYPES.find((t) => t.key === customWritingType)
                        ?.label ?? customWritingType}
                    </button>
                  </div>
                </div>
              )}
            </section>

            {/* GENERATE CTA PANEL */}
            <section className="rounded-2xl border border-accent-border bg-surface p-5 shadow-xs sm:p-6">
              {validationErrors.length > 0 && (
                <div className="mb-4 flex items-start gap-2 rounded-xl border border-amber-500/35 bg-amber-500/[0.08] px-3.5 py-2.5 text-xs text-amber-900 dark:text-amber-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <ul className="list-disc space-y-0.5 pl-4">
                    {validationErrors.map((err, i) => (
                      <li key={i}>{err}</li>
                    ))}
                  </ul>
                </div>
              )}

              {genError && (
                <div className="mb-4 flex items-start gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-700 dark:text-rose-300">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{genError}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-ink-muted">
                  <p className="text-sm font-bold text-ink">
                    Ready to Generate Complete 70-Mark Paper (Class{" "}
                    {selectedClass})
                  </p>
                  <p className="mt-0.5">
                    Seen 1 (20M) + Seen 2 (10M) + Unseen (15M) + Grammar (15M) +
                    Writing (10M) · Includes full Teacher Answer Key
                  </p>
                </div>

                <button
                  type="button"
                  disabled={!canGenerate}
                  onClick={handleGeneratePaper}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-accent px-6 py-2.5 text-sm font-semibold text-accent-fg shadow-xs transition hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {generating ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Generating Paper with Gemini AI...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      <span>Generate Question Paper (70 Marks)</span>
                    </>
                  )}
                </button>
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
