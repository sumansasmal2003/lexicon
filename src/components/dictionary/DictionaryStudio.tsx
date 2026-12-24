"use client";

import { useRouter, useSearchParams } from "next/navigation";
import React, {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookA,
  Bookmark,
  BookmarkCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Download,
  History,
  Layers,
  Loader2,
  Mic,
  MicOff,
  Search,
  Share2,
  Sparkles,
  Trash2,
  Volume2,
  X,
} from "lucide-react";
import type { DictionaryEntry, SavedVocabEntry } from "@/lib/dictionary-types";
import {
  DICTIONARY_LETTER_COUNTS,
  DICTIONARY_LETTERS,
  DICTIONARY_TOTAL_WORDS,
  type DictionaryLetter,
  getNeighborWords,
  getWordOfTheDayFromIndex,
  getWordsForLetter,
  isDictionaryLetter,
  searchHeadwordIndex,
} from "@/lib/dictionary-index";
import {
  buildVocabCsv,
  getSavedVocab,
  isVocabDue,
  isWordSaved,
  recordVocabSm2Review,
  removeVocabWord,
  toggleEntryInVocab,
} from "@/lib/vocab-store";
import type { Sm2Quality } from "@/lib/mistake-store";
import { recordStudyActivity } from "@/lib/study-stats";
import {
  SAVED_VOCAB_UPDATED_EVENT,
  USER_STATE_HYDRATED_EVENT,
} from "@/lib/user-sync";
import { getSpeechPrefs } from "@/lib/speech-prefs";
import { SpeakButton, VoiceControlsBar } from "@/components/SpeakButton";
import { PronunciationCheckButton } from "@/components/PronunciationCheckButton";
import { FlashcardModal, type FlashcardItem } from "@/components/FlashcardModal";
import { useLanguage } from "@/components/LanguageProvider";
import { showToast } from "@/components/StudioToast";
import { StudioCornerTicks, StudioPageGraphic } from "@/components/StudioGraphics";

const RECENT_DICT_KEY = "lexicon-dict-recent-v1";
const WORDS_PER_PAGE = 60;

type StudioTab = "dictionary" | "vocab";

interface SpeechRecLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((ev: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}
type SpeechRecCtor = new () => SpeechRecLike;

function getVoiceSearchCtor(): SpeechRecCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as Window & {
    SpeechRecognition?: SpeechRecCtor;
    webkitSpeechRecognition?: SpeechRecCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

function DictionaryStudioInner() {
  const { lang } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = (searchParams.get("q") ?? "").trim();

  const [activeTab, setActiveTab] = useState<StudioTab>("dictionary");

  // Search bar + instant 0ms autocomplete
  const [query, setQuery] = useState(initialQuery);
  const [sugOpen, setSugOpen] = useState(false);
  const [activeSugIdx, setActiveSugIdx] = useState(-1);

  // A–Z Directory Browser State
  const [selectedLetter, setSelectedLetter] = useState<DictionaryLetter>("A");
  const [letterFilter, setLetterFilter] = useState("");
  const [page, setPage] = useState(1);

  // Active Word & Live Free Dictionary API Result
  const [activeWord, setActiveWord] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [entry, setEntry] = useState<DictionaryEntry | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [resolutionMsg, setResolutionMsg] = useState<string | null>(null);
  const [recentWords, setRecentWords] = useState<string[]>([]);

  // Saved Vocab Deck
  const [savedVocab, setSavedVocab] = useState<SavedVocabEntry[]>([]);
  const [nowMs, setNowMs] = useState<number>(0);
  const [vocabFilter, setVocabFilter] = useState("");
  const [vocabDueOnly, setVocabDueOnly] = useState(false);
  const [flashOpen, setFlashOpen] = useState(false);

  // Audio playback, copy, voice search & refs
  const [playingAudioUrl, setPlayingAudioUrl] = useState<string | null>(null);
  const [copiedWord, setCopiedWord] = useState(false);
  const [voiceListening, setVoiceListening] = useState(false);
  const voiceRef = useRef<SpeechRecLike | null>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const definitionRef = useRef<HTMLDivElement>(null);
  const entryCacheRef = useRef<Map<string, DictionaryEntry>>(new Map());
  const bootDoneRef = useRef(false);

  const voiceSupported = useSyncExternalStore(
    () => () => {},
    () => getVoiceSearchCtor() !== null,
    () => false
  );

  // Instant 0ms suggestions from the 11,900+ static A-Z headword index
  const suggestions = useMemo(() => {
    if (!query.trim()) return [];
    return searchHeadwordIndex(query, 8);
  }, [query]);

  // Saved words Set for O(1) bookmark dot lookup inside the A–Z directory
  const savedWordSet = useMemo(
    () => new Set(savedVocab.map((v) => v.word.toLowerCase())),
    [savedVocab]
  );

  // Hydrate saved vocab & recent history
  useEffect(() => {
    const syncLocal = () => {
      setNowMs(new Date().getTime());
      setSavedVocab(getSavedVocab());
      try {
        const raw = localStorage.getItem(RECENT_DICT_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) setRecentWords(parsed.slice(0, 10));
        }
      } catch {
        // ignore
      }
    };
    const id = window.setTimeout(syncLocal, 0);
    window.addEventListener(SAVED_VOCAB_UPDATED_EVENT, syncLocal);
    window.addEventListener(USER_STATE_HYDRATED_EVENT, syncLocal);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener(SAVED_VOCAB_UPDATED_EVENT, syncLocal);
      window.removeEventListener(USER_STATE_HYDRATED_EVENT, syncLocal);
    };
  }, []);

  // Close autocomplete popover on outside click
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(e.target as Node)
      ) {
        setSugOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const pushRecentWord = useCallback((w: string) => {
    setRecentWords((prev) => {
      const next = [
        w,
        ...prev.filter((x) => x.toLowerCase() !== w.toLowerCase()),
      ].slice(0, 10);
      try {
        localStorage.setItem(RECENT_DICT_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const syncDirectoryToWord = useCallback((word: string) => {
    const clean = word.trim().toLowerCase();
    if (!clean) return;
    const upper = clean[0].toUpperCase();
    if (!isDictionaryLetter(upper)) return;
    setSelectedLetter(upper);
    setLetterFilter("");
    const bucket = getWordsForLetter(upper);
    const idx = bucket.indexOf(clean);
    if (idx >= 0) {
      setPage(Math.floor(idx / WORDS_PER_PAGE) + 1);
    } else {
      setPage(1);
    }
  }, []);

  const performLookup = useCallback(
    async (
      rawTarget: string,
      options?: {
        syncUrl?: boolean;
        syncDirectory?: boolean;
        scrollMobile?: boolean;
      }
    ) => {
      const clean = rawTarget.trim();
      if (!clean) return;

      const syncUrl = options?.syncUrl ?? true;
      const syncDirectory = options?.syncDirectory ?? true;

      setActiveTab("dictionary");
      setActiveWord(clean.toLowerCase());
      setQuery(clean);
      setSugOpen(false);
      setActiveSugIdx(-1);
      setErrorMsg(null);
      setResolutionMsg(null);

      if (syncDirectory) {
        syncDirectoryToWord(clean);
      }

      if (syncUrl) {
        router.replace(`/dictionary?q=${encodeURIComponent(clean)}`, {
          scroll: false,
        });
      }

      if (
        options?.scrollMobile &&
        typeof window !== "undefined" &&
        window.innerWidth < 1024
      ) {
        definitionRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }

      const cacheKey = clean.toLowerCase();
      const cached = entryCacheRef.current.get(cacheKey);
      if (cached) {
        setEntry(cached);
        setLoading(false);
        pushRecentWord(cached.word);
        return;
      }

      setLoading(true);
      try {
        const res = await fetch(
          `/api/dictionary?q=${encodeURIComponent(clean)}`,
          { cache: "no-store" }
        );
        const json = (await res.json()) as {
          ok?: boolean;
          entry?: DictionaryEntry | null;
          error?: string;
          resolution?: string;
        };
        if (json.ok && json.entry) {
          entryCacheRef.current.set(cacheKey, json.entry);
          entryCacheRef.current.set(json.entry.word.toLowerCase(), json.entry);
          setEntry(json.entry);
          setActiveWord(json.entry.word.toLowerCase());
          pushRecentWord(json.entry.word);
        } else {
          setEntry(null);
          setErrorMsg(json.error || `No definitions found for "${clean}".`);
          setResolutionMsg(json.resolution || null);
        }
      } catch {
        setEntry(null);
        setErrorMsg(
          "Could not reach Free Dictionary API (dictionaryapi.dev). Check your internet connection."
        );
      } finally {
        setLoading(false);
      }
    },
    [router, pushRecentWord, syncDirectoryToWord]
  );

  // Initial load: open ?q=... if provided, otherwise load today's featured word live from Free Dictionary API!
  useEffect(() => {
    if (bootDoneRef.current) return;
    bootDoneRef.current = true;
    const target = initialQuery || getWordOfTheDayFromIndex();
    const id = window.setTimeout(() => {
      void performLookup(target, {
        syncUrl: Boolean(initialQuery),
        syncDirectory: true,
        scrollMobile: false,
      });
    }, 0);
    return () => window.clearTimeout(id);
  }, [initialQuery, performLookup]);

  // React if user navigates to /dictionary?q=other from CommandPalette
  useEffect(() => {
    if (!initialQuery) return;
    if (initialQuery.toLowerCase() === activeWord) return;
    const id = window.setTimeout(() => {
      void performLookup(initialQuery, {
        syncUrl: false,
        syncDirectory: true,
        scrollMobile: false,
      });
    }, 0);
    return () => window.clearTimeout(id);
  }, [initialQuery, activeWord, performLookup]);

  // Current Letter Word List + Filter + Pagination
  const letterWords = useMemo(() => {
    const all = getWordsForLetter(selectedLetter);
    const f = letterFilter.trim().toLowerCase();
    if (!f) return all;
    return all.filter((w) => w.startsWith(f) || w.includes(f));
  }, [selectedLetter, letterFilter]);

  const totalPages = Math.max(1, Math.ceil(letterWords.length / WORDS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageWords = useMemo(() => {
    const start = (safePage - 1) * WORDS_PER_PAGE;
    return letterWords.slice(start, start + WORDS_PER_PAGE);
  }, [letterWords, safePage]);

  const guideRangeLabel =
    pageWords.length > 0
      ? `${pageWords[0]} — ${pageWords[pageWords.length - 1]}`
      : "";

  const neighbors = useMemo(
    () => (entry ? getNeighborWords(entry.word) : getNeighborWords(activeWord)),
    [entry, activeWord]
  );

  const handleSelectLetter = (letter: DictionaryLetter) => {
    setSelectedLetter(letter);
    setLetterFilter("");
    setPage(1);
    const firstWord = getWordsForLetter(letter)[0];
    if (firstWord) {
      void performLookup(firstWord, {
        syncUrl: true,
        syncDirectory: false,
        scrollMobile: false,
      });
    }
  };

  const handleVoiceSearch = () => {
    if (voiceListening) {
      try {
        voiceRef.current?.stop();
      } catch {
        // ignore
      }
      setVoiceListening(false);
      return;
    }
    const Ctor = getVoiceSearchCtor();
    if (!Ctor) return;
    try {
      const rec = new Ctor();
      rec.lang = getSpeechPrefs().accent;
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.onresult = (ev) => {
        const spoken = ev.results?.[0]?.[0]?.transcript?.trim() ?? "";
        if (spoken) void performLookup(spoken);
      };
      rec.onerror = () => setVoiceListening(false);
      rec.onend = () => {
        setVoiceListening(false);
        voiceRef.current = null;
      };
      voiceRef.current = rec;
      setVoiceListening(true);
      rec.start();
    } catch {
      setVoiceListening(false);
    }
  };

  const playAudioUrl = (url: string) => {
    try {
      setPlayingAudioUrl(url);
      const audio = new Audio(url);
      audio.onended = () => setPlayingAudioUrl(null);
      audio.onerror = () => setPlayingAudioUrl(null);
      void audio.play();
    } catch {
      setPlayingAudioUrl(null);
    }
  };

  const entrySaved = entry ? isWordSaved(entry.word) : false;

  const dueVocabCount = useMemo(
    () => savedVocab.filter((v) => isVocabDue(v, nowMs)).length,
    [savedVocab, nowMs]
  );

  const filteredVocab = useMemo(() => {
    const q = vocabFilter.trim().toLowerCase();
    return savedVocab
      .filter((v) => {
        if (vocabDueOnly && !isVocabDue(v, nowMs)) return false;
        if (!q) return true;
        return (
          v.word.toLowerCase().includes(q) ||
          v.meaningEn.toLowerCase().includes(q) ||
          v.partOfSpeech.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        const ad = isVocabDue(a, nowMs);
        const bd = isVocabDue(b, nowMs);
        if (ad !== bd) return ad ? -1 : 1;
        return b.savedAt - a.savedAt;
      });
  }, [savedVocab, vocabFilter, vocabDueOnly, nowMs]);

  const vocabFlashcards = useMemo<FlashcardItem[]>(
    () =>
      filteredVocab.map((v) => ({
        id: v.word,
        badge: v.partOfSpeech,
        front: v.word,
        frontSub: v.phonetic || undefined,
        backTitle: v.meaningEn,
        backDetail: v.exampleEn,
        speakText: v.word,
      })),
    [filteredVocab]
  );

  const handleExportVocabCsv = () => {
    if (savedVocab.length === 0) return;
    const csv = buildVocabCsv(savedVocab);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `lexicon-vocabulary-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Exported ${savedVocab.length} words as CSV`, "success");
  };

  const audioPhonetics = entry?.phonetics.filter((p) => p.audioUrl) ?? [];

  return (
    <main className="relative mx-auto max-w-6xl px-4 pb-24 pt-6 sm:px-6 lg:py-10">
      {/* =======================================================
          1. COMPACT DICTIONARY HEADER + LIVE SEARCH + A-Z RAIL
         ======================================================= */}
      <header className="studio-bento relative overflow-hidden rounded-3xl p-5 sm:p-7">
        <StudioCornerTicks />
        <StudioPageGraphic
          variant="dictionary"
          className="pointer-events-none absolute -right-6 -top-6 hidden h-48 w-68 opacity-50 lg:block"
        />
        <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface-inset px-3 py-1 text-[11px] font-semibold text-ink">
              <BookA className="h-3.5 w-3.5" />
              <span>
                {lang === "bn"
                  ? `A–Z ইংরেজি অভিধান · ${DICTIONARY_TOTAL_WORDS.toLocaleString()} শব্দ`
                  : `A–Z English Dictionary · ${DICTIONARY_TOTAL_WORDS.toLocaleString()} Headwords`}
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-[-0.03em] text-ink sm:text-3xl">
              {lang === "bn"
                ? "সম্পূর্ণ A–Z ইংরেজি অভিধান"
                : "Browse A–Z or look up any English word."}
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
              {lang === "bn"
                ? "যেকোনো অক্ষর বা শব্দে ক্লিক করুন—Free Dictionary API থেকে সরাসরি IPA, UK/US অডিও, অর্থ, উদাহরণ ও Synonyms দেখুন।"
                : "Click any letter or headword below — live IPA, UK/US audio, definitions, examples & synonyms fetched directly from Free Dictionary API."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <VoiceControlsBar compact />
          </div>
        </div>

        {/* Search Bar + 0ms Autocomplete Dropdown */}
        <div ref={searchBoxRef} className="relative mt-5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (activeSugIdx >= 0 && suggestions[activeSugIdx]) {
                void performLookup(suggestions[activeSugIdx], { scrollMobile: true });
              } else {
                void performLookup(query, { scrollMobile: true });
              }
            }}
            className="flex items-center gap-2"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                value={query}
                onFocus={() => setSugOpen(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSugOpen(true);
                  setActiveSugIdx(-1);
                }}
                onKeyDown={(e) => {
                  if (!sugOpen || suggestions.length === 0) return;
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActiveSugIdx((i) => (i + 1) % suggestions.length);
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActiveSugIdx((i) =>
                      i <= 0 ? suggestions.length - 1 : i - 1
                    );
                  } else if (e.key === "Escape") {
                    setSugOpen(false);
                  }
                }}
                placeholder={
                  lang === "bn"
                    ? "যেকোনো ইংরেজি শব্দ খুঁজুন (যেমন: serendipity, resilient, articulate)..."
                    : "Search any English word (e.g. serendipity, resilient, articulate)..."
                }
                aria-label="Search English dictionary"
                className="h-11 w-full rounded-2xl border border-line-strong bg-surface-inset pl-10 pr-20 text-sm text-ink outline-none transition placeholder:text-ink-muted focus:border-accent"
              />

              <div className="absolute right-1.5 top-1/2 flex -translate-y-1/2 items-center gap-1">
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="flex h-8 w-8 items-center justify-center rounded-xl text-ink-muted hover:bg-tint-hover hover:text-ink"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
                {voiceSupported && (
                  <button
                    type="button"
                    onClick={handleVoiceSearch}
                    title="Voice search"
                    aria-label={voiceListening ? "Stop voice search" : "Search by voice"}
                    className={`flex h-8 w-8 items-center justify-center rounded-xl border transition ${
                      voiceListening
                        ? "animate-pulse border-rose-500/50 bg-rose-500/15 text-rose-700 dark:text-rose-300"
                        : "border-line bg-surface text-ink-muted hover:border-line-strong hover:text-ink"
                    }`}
                  >
                    {voiceListening ? (
                      <MicOff className="h-3.5 w-3.5" />
                    ) : (
                      <Mic className="h-3.5 w-3.5" />
                    )}
                  </button>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="studio-btn-primary inline-flex h-11 shrink-0 items-center gap-1.5 rounded-2xl px-4 text-xs font-semibold transition disabled:opacity-45 sm:px-5 sm:text-sm"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Search className="h-4 w-4" />
              )}
              <span className="hidden sm:inline">Define</span>
            </button>
          </form>

          {/* 0ms Instant Autocomplete Popover */}
          {sugOpen && query.trim().length > 0 && suggestions.length > 0 && (
            <ul
              role="listbox"
              aria-label="Headword suggestions"
              className="studio-popover absolute inset-x-0 z-40 mt-2 max-h-64 overflow-y-auto rounded-2xl p-1.5"
            >
              {suggestions.map((w, idx) => (
                <li key={w} role="option" aria-selected={idx === activeSugIdx}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveSugIdx(idx)}
                    onClick={() => void performLookup(w, { scrollMobile: true })}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition ${
                      idx === activeSugIdx
                        ? "bg-tint-active text-ink"
                        : "text-ink-body hover:bg-tint-hover hover:text-ink"
                    }`}
                  >
                    <span className="font-semibold text-ink">{w}</span>
                    <span className="font-mono text-[10px] text-ink-muted">
                      {w[0].toUpperCase()}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Tabs + Recent Lookups */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("dictionary")}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                activeTab === "dictionary"
                  ? "studio-btn-primary border-transparent"
                  : "border-line bg-surface-inset text-ink-body hover:border-line-strong hover:text-ink"
              }`}
            >
              <BookA className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "A–Z অভিধান" : "A–Z Dictionary"}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("vocab")}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                activeTab === "vocab"
                  ? "studio-btn-primary border-transparent"
                  : "border-line bg-surface-inset text-ink-body hover:border-line-strong hover:text-ink"
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              <span>
                {lang === "bn"
                  ? `আমার শব্দভাণ্ডার (${savedVocab.length})`
                  : `My Vocab Deck (${savedVocab.length})`}
              </span>
              {dueVocabCount > 0 && (
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                    activeTab === "vocab"
                      ? "bg-accent-fg/20 text-accent-fg"
                      : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                  }`}
                >
                  {dueVocabCount} due
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() =>
                void performLookup(getWordOfTheDayFromIndex(), {
                  scrollMobile: true,
                })
              }
              className="inline-flex items-center gap-1 rounded-full border border-line bg-surface-inset px-3 py-1.5 text-xs font-medium text-ink-muted transition hover:border-line-strong hover:text-ink"
            >
              <Sparkles className="h-3 w-3" />
              <span>Word of the Day</span>
            </button>
          </div>

          {recentWords.length > 0 && (
            <div className="no-scrollbar flex max-w-full items-center gap-1.5 overflow-x-auto text-[11px]">
              <History className="h-3 w-3 shrink-0 text-ink-muted" />
              {recentWords.slice(0, 5).map((rw) => (
                <button
                  key={rw}
                  type="button"
                  onClick={() => void performLookup(rw, { scrollMobile: true })}
                  className="shrink-0 rounded-full border border-line bg-surface-inset px-2.5 py-0.5 font-medium text-ink-body transition hover:border-line-strong hover:text-ink"
                >
                  {rw}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 26-Letter A–Z Alphabet Index Bar */}
        {activeTab === "dictionary" && (
          <nav
            aria-label="A to Z dictionary alphabet index"
            className="no-scrollbar mt-4 flex items-center gap-1 overflow-x-auto border-t border-line pt-4 pb-0.5"
          >
            {DICTIONARY_LETTERS.map((ch) => {
              const isActive = selectedLetter === ch;
              const count = DICTIONARY_LETTER_COUNTS[ch];
              return (
                <button
                  key={ch}
                  type="button"
                  onClick={() => handleSelectLetter(ch)}
                  title={`Letter ${ch} (${count} words)`}
                  aria-current={isActive ? "true" : undefined}
                  className={`flex h-8 min-w-[2rem] flex-1 shrink-0 items-center justify-center rounded-xl border font-mono text-xs font-bold transition ${
                    isActive
                      ? "studio-btn-primary border-transparent"
                      : "border-line bg-surface-inset text-ink-muted hover:border-line-strong hover:text-ink"
                  }`}
                >
                  {ch}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {/* =======================================================
          TAB 1: 2-COLUMN A–Z DICTIONARY BROWSER + LIVE DEFINITION
         ======================================================= */}
      {activeTab === "dictionary" && (
        <div className="mt-5 grid items-start gap-5 lg:grid-cols-12">
          {/* LEFT PANE (4 cols): Browsable A–Z Word Directory */}
          <aside className="studio-bento flex flex-col overflow-hidden rounded-3xl lg:sticky lg:top-24 lg:col-span-4 lg:max-h-[calc(100vh-7.5rem)]">
            {/* Directory Header + Guide Words */}
            <div className="border-b border-line p-4">
              <div className="flex items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent font-mono text-base font-bold text-accent-fg">
                    {selectedLetter}
                  </span>
                  <div>
                    <h2 className="text-sm font-bold text-ink">
                      Letter {selectedLetter}
                    </h2>
                    <p className="font-mono text-[10.5px] text-ink-muted">
                      {letterWords.length.toLocaleString()} words
                    </p>
                  </div>
                </div>
                {guideRangeLabel && (
                  <span className="max-w-[140px] truncate rounded-md border border-line bg-surface-inset px-2 py-0.5 font-mono text-[10px] font-semibold text-ink-muted">
                    {guideRangeLabel}
                  </span>
                )}
              </div>

              {/* Filter inside current letter */}
              <div className="relative mt-3">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted" />
                <input
                  value={letterFilter}
                  onChange={(e) => {
                    setLetterFilter(e.target.value);
                    setPage(1);
                  }}
                  placeholder={`Filter ${selectedLetter} words...`}
                  aria-label={`Filter words starting with ${selectedLetter}`}
                  className="h-9 w-full rounded-xl border border-line bg-surface-inset pl-8 pr-8 text-xs text-ink outline-none placeholder:text-ink-muted focus:border-line-strong"
                />
                {letterFilter && (
                  <button
                    type="button"
                    onClick={() => {
                      setLetterFilter("");
                      setPage(1);
                    }}
                    aria-label="Clear letter filter"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-ink-muted hover:text-ink"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>

            {/* Scrollable Word List */}
            <div className="max-h-[340px] flex-1 overflow-y-auto p-2.5 lg:max-h-none">
              {pageWords.length === 0 ? (
                <p className="py-10 text-center text-xs text-ink-muted">
                  No words under &ldquo;{selectedLetter}&rdquo; match &ldquo;{letterFilter}&rdquo;.
                </p>
              ) : (
                <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-2">
                  {pageWords.map((w) => {
                    const isSelected = activeWord === w;
                    const isSaved = savedWordSet.has(w);
                    return (
                      <li key={w}>
                        <button
                          type="button"
                          onClick={() =>
                            void performLookup(w, {
                              syncUrl: true,
                              syncDirectory: false,
                              scrollMobile: true,
                            })
                          }
                          aria-current={isSelected ? "true" : undefined}
                          className={`flex w-full items-center justify-between gap-1 rounded-xl px-2.5 py-2 text-left text-xs transition ${
                            isSelected
                              ? "studio-btn-primary font-bold"
                              : "text-ink-body hover:bg-tint-hover hover:text-ink"
                          }`}
                        >
                          <span className="truncate">{w}</span>
                          {isSaved && (
                            <span
                              aria-label="Saved in vocab deck"
                              className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                                isSelected ? "bg-accent-fg" : "bg-emerald-500"
                              }`}
                            />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Pagination Footer */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between gap-2 border-t border-line bg-surface-inset/50 px-3 py-2.5 text-xs">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-line bg-surface px-2.5 text-[11px] font-semibold text-ink transition hover:border-line-strong disabled:opacity-40"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Prev</span>
                </button>
                <span className="font-mono text-[11px] font-semibold text-ink-muted">
                  {safePage} / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-line bg-surface px-2.5 text-[11px] font-semibold text-ink transition hover:border-line-strong disabled:opacity-40"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </aside>

          {/* RIGHT PANE (8 cols): Live Free Dictionary API Entry Reader */}
          <div ref={definitionRef} className="min-w-0 space-y-4 lg:col-span-8">
            {/* Book-Style Previous / Next Word Strip */}
            {neighbors && (
              <div className="studio-bento flex items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 text-xs">
                {neighbors.prev ? (
                  <button
                    type="button"
                    onClick={() => void performLookup(neighbors.prev!)}
                    className="inline-flex min-w-0 items-center gap-1.5 rounded-lg px-2 py-1 font-semibold text-ink-body transition hover:bg-tint-hover hover:text-ink"
                  >
                    <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{neighbors.prev}</span>
                  </button>
                ) : (
                  <span className="px-2 text-ink-muted">—</span>
                )}

                <span className="shrink-0 font-mono text-[11px] text-ink-muted">
                  {neighbors.letter} · #{neighbors.indexInLetter + 1} of{" "}
                  {neighbors.totalInLetter}
                </span>

                {neighbors.next ? (
                  <button
                    type="button"
                    onClick={() => void performLookup(neighbors.next!)}
                    className="inline-flex min-w-0 items-center gap-1.5 rounded-lg px-2 py-1 font-semibold text-ink-body transition hover:bg-tint-hover hover:text-ink"
                  >
                    <span className="truncate">{neighbors.next}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </button>
                ) : (
                  <span className="px-2 text-ink-muted">—</span>
                )}
              </div>
            )}

            {/* Loading State */}
            {loading && (
              <div className="studio-bento space-y-4 rounded-3xl p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <Loader2 className="h-5 w-5 animate-spin text-ink" />
                  <span className="text-sm font-semibold text-ink">
                    Loading &ldquo;{activeWord}&rdquo; from Free Dictionary API...
                  </span>
                </div>
                <div className="space-y-3">
                  <div className="studio-shimmer h-9 w-48 rounded-xl" />
                  <div className="studio-shimmer h-16 w-full rounded-2xl" />
                  <div className="studio-shimmer h-24 w-full rounded-2xl" />
                  <div className="studio-shimmer h-20 w-full rounded-2xl" />
                </div>
              </div>
            )}

            {/* Error / 404 State */}
            {!loading && errorMsg && (
              <div className="studio-bento rounded-3xl p-8 text-center">
                <p className="text-base font-bold text-ink">{errorMsg}</p>
                {resolutionMsg && (
                  <p className="mx-auto mt-1.5 max-w-md text-xs text-ink-muted">
                    {resolutionMsg}
                  </p>
                )}
                {neighbors?.next && (
                  <button
                    type="button"
                    onClick={() => void performLookup(neighbors.next!)}
                    className="studio-btn-secondary mt-4 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
                  >
                    <span>Try next word ({neighbors.next})</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            )}

            {/* Full Live Entry Card */}
            {!loading && entry && (
              <article className="studio-bento rounded-3xl p-6 sm:p-8">
                {/* Headword + Audio + Actions */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
                  <div>
                    <h2 className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
                      {entry.word}
                    </h2>
                    {entry.phonetic && (
                      <p className="mt-1.5 font-mono text-sm text-ink-muted">
                        {entry.phonetic}
                      </p>
                    )}

                    {/* Native Free Dictionary API MP3 Pronunciation Audio Buttons */}
                    {audioPhonetics.length > 0 && (
                      <div className="mt-3 flex flex-wrap items-center gap-1.5">
                        {audioPhonetics.map((ph) => (
                          <button
                            key={ph.audioUrl}
                            type="button"
                            onClick={() => playAudioUrl(ph.audioUrl!)}
                            className={`inline-flex h-8 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition ${
                              playingAudioUrl === ph.audioUrl
                                ? "studio-btn-primary border-transparent"
                                : "border-line bg-surface-inset text-ink-body hover:border-line-strong hover:text-ink"
                            }`}
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                            <span>{ph.accentLabel || "Audio"}</span>
                            {ph.text && (
                              <span className="font-mono text-[10.5px] opacity-75">
                                {ph.text}
                              </span>
                            )}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Browser TTS, Mic Speaking Check, Save, Copy, Share */}
                  <div className="flex flex-wrap items-center gap-2">
                    <SpeakButton text={entry.word} size="sm" />
                    <PronunciationCheckButton targetText={entry.word} size="sm" />
                    <button
                      type="button"
                      onClick={() => {
                        const res = toggleEntryInVocab(entry);
                        setSavedVocab(res.list);
                        if (res.saved) {
                          recordStudyActivity(1);
                          showToast(`Saved "${entry.word}" to Vocab Deck`, "success");
                        } else {
                          showToast(`Removed "${entry.word}" from Vocab Deck`);
                        }
                      }}
                      className={`inline-flex h-8 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition ${
                        entrySaved
                          ? "studio-btn-primary border-transparent"
                          : "border-line bg-surface-inset text-ink-body hover:border-line-strong hover:text-ink"
                      }`}
                    >
                      {entrySaved ? (
                        <BookmarkCheck className="h-3.5 w-3.5" />
                      ) : (
                        <Bookmark className="h-3.5 w-3.5" />
                      )}
                      <span>{entrySaved ? "Saved" : "Save Word"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        const firstDef =
                          entry.meanings[0]?.definitions[0]?.definition ?? "";
                        const summaryText = `${entry.word} ${entry.phonetic}
${firstDef}`;
                        try {
                          await navigator.clipboard.writeText(summaryText);
                          setCopiedWord(true);
                          showToast("Word & definition copied", "success");
                          window.setTimeout(() => setCopiedWord(false), 1600);
                        } catch {
                          // ignore
                        }
                      }}
                      aria-label="Copy definition"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-line bg-surface-inset text-ink-muted hover:border-line-strong hover:text-ink"
                    >
                      {copiedWord ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        const url = `${window.location.origin}/dictionary?q=${encodeURIComponent(entry.word)}`;
                        try {
                          await navigator.clipboard.writeText(url);
                          showToast("Direct word link copied", "success");
                        } catch {
                          // ignore
                        }
                      }}
                      aria-label="Share word link"
                      title="Copy direct link"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-line bg-surface-inset text-ink-muted hover:border-line-strong hover:text-ink"
                    >
                      <Share2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Meanings Grouped by Part of Speech */}
                <div className="mt-6 space-y-6">
                  {entry.meanings.map((m, mi) => (
                    <section key={`${m.partOfSpeech}-${mi}`} className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-lg bg-accent px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase text-accent-fg">
                          {m.partOfSpeech}
                        </span>
                        {m.partOfSpeechBn && (
                          <span className="text-xs font-semibold text-ink-muted">
                            {m.partOfSpeechBn}
                          </span>
                        )}
                        <span className="font-mono text-[11px] text-ink-muted">
                          · {m.definitions.length}{" "}
                          {m.definitions.length === 1 ? "sense" : "senses"}
                        </span>
                      </div>

                      <ol className="space-y-2.5">
                        {m.definitions.map((d, di) => (
                          <li
                            key={di}
                            className="rounded-2xl border border-line bg-surface-inset/60 p-4"
                          >
                            <p className="text-sm font-medium leading-relaxed text-ink">
                              <span className="mr-2 font-mono text-xs text-ink-muted">
                                {di + 1}.
                              </span>
                              {d.definition}
                            </p>

                            {d.example && (
                              <div className="mt-2.5 flex items-start justify-between gap-2 border-l-2 border-line-strong pl-3">
                                <p className="flex-1 text-xs italic leading-relaxed text-ink-muted">
                                  &ldquo;{d.example}&rdquo;
                                </p>
                                <div className="flex shrink-0 items-center gap-1">
                                  <SpeakButton text={d.example} size="xs" />
                                  <PronunciationCheckButton
                                    targetText={d.example}
                                    size="xs"
                                  />
                                </div>
                              </div>
                            )}

                            {(d.synonyms.length > 0 || d.antonyms.length > 0) && (
                              <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px]">
                                {d.synonyms.slice(0, 5).map((s) => (
                                  <button
                                    key={`s-${s}`}
                                    type="button"
                                    onClick={() => void performLookup(s)}
                                    className="rounded-full border border-emerald-500/25 bg-emerald-500/[0.07] px-2 py-0.5 font-medium text-emerald-700 hover:bg-emerald-500/15 dark:text-emerald-300"
                                  >
                                    ≈ {s}
                                  </button>
                                ))}
                                {d.antonyms.slice(0, 4).map((a) => (
                                  <button
                                    key={`a-${a}`}
                                    type="button"
                                    onClick={() => void performLookup(a)}
                                    className="rounded-full border border-rose-500/25 bg-rose-500/[0.07] px-2 py-0.5 font-medium text-rose-700 hover:bg-rose-500/15 dark:text-rose-300"
                                  >
                                    ≠ {a}
                                  </button>
                                ))}
                              </div>
                            )}
                          </li>
                        ))}
                      </ol>

                      {(m.synonyms.length > 0 || m.antonyms.length > 0) && (
                        <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs">
                          {m.synonyms.length > 0 && (
                            <>
                              <span className="font-mono text-[10.5px] font-bold uppercase text-ink-muted">
                                Synonyms:
                              </span>
                              {m.synonyms.slice(0, 8).map((s) => (
                                <button
                                  key={s}
                                  type="button"
                                  onClick={() => void performLookup(s)}
                                  className="rounded-full border border-emerald-500/30 bg-emerald-500/[0.08] px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 transition hover:bg-emerald-500/15 dark:text-emerald-300"
                                >
                                  {s}
                                </button>
                              ))}
                            </>
                          )}
                          {m.antonyms.length > 0 && (
                            <>
                              <span className="ml-1 font-mono text-[10.5px] font-bold uppercase text-ink-muted">
                                Antonyms:
                              </span>
                              {m.antonyms.slice(0, 6).map((a) => (
                                <button
                                  key={a}
                                  type="button"
                                  onClick={() => void performLookup(a)}
                                  className="rounded-full border border-rose-500/30 bg-rose-500/[0.08] px-2.5 py-0.5 text-[11px] font-semibold text-rose-700 transition hover:bg-rose-500/15 dark:text-rose-300"
                                >
                                  {a}
                                </button>
                              ))}
                            </>
                          )}
                        </div>
                      )}
                    </section>
                  ))}
                </div>

                {/* Origin + Source Attribution */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 text-[11px] text-ink-muted">
                  <span>
                    {entry.origin
                      ? `Origin: ${entry.origin}`
                      : "Powered by Free Dictionary API (dictionaryapi.dev)"}
                  </span>
                  <div className="flex flex-wrap items-center gap-3 font-mono">
                    {entry.licenseName && (
                      <span>License: {entry.licenseName}</span>
                    )}
                    {entry.sourceUrls[0] && (
                      <a
                        href={entry.sourceUrls[0]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 font-semibold text-ink hover:underline"
                      >
                        <span>Wiktionary</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            )}
          </div>
        </div>
      )}

      {/* =======================================================
          TAB 2: PERSONAL SAVED VOCABULARY DECK + SM-2 FLASHCARDS
         ======================================================= */}
      {activeTab === "vocab" && (
        <section className="mt-6 space-y-4">
          <div className="studio-bento flex flex-wrap items-center justify-between gap-3 rounded-3xl p-5">
            <div className="relative min-w-[200px] flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted" />
              <input
                value={vocabFilter}
                onChange={(e) => setVocabFilter(e.target.value)}
                placeholder="Filter your saved words..."
                className="w-full rounded-xl border border-line bg-surface-inset py-2 pl-9 pr-3 text-xs text-ink outline-none focus:border-line-strong"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setVocabDueOnly((v) => !v)}
                aria-pressed={vocabDueOnly}
                className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition ${
                  vocabDueOnly
                    ? "border-amber-500/50 bg-amber-500/15 text-amber-800 dark:text-amber-200"
                    : "border-line bg-surface-inset text-ink-muted hover:text-ink"
                }`}
              >
                <Clock className="h-3.5 w-3.5" />
                <span>Due ({dueVocabCount})</span>
              </button>

              {filteredVocab.length > 0 && (
                <button
                  type="button"
                  onClick={() => setFlashOpen(true)}
                  className="studio-btn-primary inline-flex h-9 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold"
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>SM-2 Flashcards ({filteredVocab.length})</span>
                </button>
              )}

              {savedVocab.length > 0 && (
                <button
                  type="button"
                  onClick={handleExportVocabCsv}
                  className="studio-btn-secondary inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>CSV</span>
                </button>
              )}
            </div>
          </div>

          {filteredVocab.length === 0 ? (
            <div className="studio-bento rounded-3xl p-12 text-center">
              <p className="text-sm font-bold text-ink">
                {savedVocab.length === 0
                  ? "Your Vocabulary Deck is empty."
                  : "No saved words match this filter."}
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                Browse the A–Z dictionary or highlight any word inside Grammar &amp; Textbook chapters and click Save!
              </p>
              <button
                type="button"
                onClick={() => setActiveTab("dictionary")}
                className="studio-btn-primary mt-4 rounded-xl px-4 py-2 text-xs font-semibold"
              >
                Browse A–Z Dictionary
              </button>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {filteredVocab.map((v) => {
                const due = isVocabDue(v, nowMs);
                return (
                  <article
                    key={v.word}
                    className="studio-bento flex flex-col justify-between rounded-2xl p-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                void performLookup(v.word, { scrollMobile: true })
                              }
                              className="text-base font-bold text-ink hover:underline"
                            >
                              {v.word}
                            </button>
                            <span
                              className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                                due
                                  ? "bg-amber-500/12 text-amber-700 dark:text-amber-300"
                                  : "bg-surface-inset text-ink-muted"
                              }`}
                            >
                              {due ? "Due now" : `${v.intervalDays ?? 1}d interval`}
                            </span>
                          </div>
                          <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                            {v.phonetic} · {v.partOfSpeech}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <SpeakButton text={v.word} size="xs" />
                          <PronunciationCheckButton targetText={v.word} size="xs" />
                          <button
                            type="button"
                            onClick={() => {
                              setSavedVocab(removeVocabWord(v.word));
                              showToast(`Removed "${v.word}"`);
                            }}
                            aria-label={`Remove ${v.word}`}
                            className="flex h-6 w-6 items-center justify-center rounded-lg border border-line bg-surface-inset text-ink-muted hover:border-rose-500/40 hover:text-rose-600 dark:hover:text-rose-400"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      </div>

                      <p className="mt-2 text-xs leading-relaxed text-ink-body">
                        {v.meaningEn}
                      </p>
                      {v.exampleEn && (
                        <p className="mt-1.5 border-l-2 border-line-strong pl-2 text-[11px] italic text-ink-muted">
                          &ldquo;{v.exampleEn}&rdquo;
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Personal Vocab SM-2 Flashcards Modal */}
      <FlashcardModal
        open={flashOpen}
        onClose={() => setFlashOpen(false)}
        title="Vocabulary Deck · SM-2 Flashcards"
        cards={vocabFlashcards}
        onRateSm2={(wordId: string, quality: Sm2Quality) => {
          const res = recordVocabSm2Review(wordId, quality);
          setSavedVocab(getSavedVocab());
          recordStudyActivity(1);
          if (quality === 1) {
            showToast(`"${wordId}" reset for review today`);
          } else {
            showToast(`"${wordId}" scheduled in ${res.intervalDays}d`, "success");
          }
        }}
      />
    </main>
  );
}

export function DictionaryStudio() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-6xl px-4 py-12">
          <div className="studio-bento h-64 animate-pulse rounded-3xl" />
        </main>
      }
    >
      <DictionaryStudioInner />
    </Suspense>
  );
}
