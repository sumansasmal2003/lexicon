import type {
  DictionaryDefinition,
  DictionaryEntry,
  DictionaryMeaning,
  DictionaryPhonetic,
} from "./dictionary-types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type RawObj = Record<string, any>;

const FREE_DICTIONARY_BASE = "https://api.dictionaryapi.dev/api/v2/entries/en";

const POS_BN_MAP: Record<string, string> = {
  noun: "বিশেষ্য",
  verb: "ক্রিয়া",
  adjective: "বিশেষণ",
  adverb: "ক্রিয়াবিশেষণ",
  pronoun: "সর্বনাম",
  preposition: "পদান্বয়ী অব্যয়",
  conjunction: "সংযোজক অব্যয়",
  interjection: "আবেগসূচক অব্যয়",
  determiner: "নির্দেশক",
  exclamation: "বিস্ময়সূচক",
  phrase: "বাক্যাংশ",
  idiom: "বাগধারা",
};

export function normalizeDictionaryWord(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[“”"'`.,!?;:()\[\]{}]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function detectAudioAccentLabel(audioUrl: string): string {
  const lower = audioUrl.toLowerCase();
  if (lower.includes("-uk.") || lower.includes("_uk") || lower.includes("/uk/")) {
    return "UK";
  }
  if (lower.includes("-us.") || lower.includes("_us") || lower.includes("/us/")) {
    return "US";
  }
  if (lower.includes("-au.") || lower.includes("_au") || lower.includes("/au/")) {
    return "AU";
  }
  if (lower.includes("-ca.") || lower.includes("_ca")) {
    return "CA";
  }
  return "Audio";
}

function dedupeStrings(items: unknown[], max = 16): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of items) {
    if (typeof raw !== "string") continue;
    const s = raw.trim();
    if (!s || s.length > 64) continue;
    const key = s.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(s);
    if (out.length >= max) break;
  }
  return out;
}

export function parseFreeDictionaryResponse(
  rawEntries: unknown,
  fallbackWord: string
): DictionaryEntry | null {
  if (!Array.isArray(rawEntries) || rawEntries.length === 0) return null;

  const first = rawEntries[0] as RawObj;
  const word = String(first?.word ?? fallbackWord).trim() || fallbackWord;

  let primaryPhonetic = String(first?.phonetic ?? "").trim();
  const phonetics: DictionaryPhonetic[] = [];
  const seenAudio = new Set<string>();
  const seenPhoneticText = new Set<string>();

  const meaningMap = new Map<string, DictionaryMeaning>();
  const allSynonyms: string[] = [];
  const allAntonyms: string[] = [];
  const sourceUrls: string[] = [];
  let origin: string | undefined;
  let licenseName: string | undefined;
  let licenseUrl: string | undefined;

  for (const item of rawEntries as RawObj[]) {
    if (!item || typeof item !== "object") continue;

    if (!primaryPhonetic && typeof item.phonetic === "string" && item.phonetic.trim()) {
      primaryPhonetic = item.phonetic.trim();
    }

    if (!origin && typeof item.origin === "string" && item.origin.trim()) {
      origin = item.origin.trim();
    }

    if (!licenseName && item.license && typeof item.license === "object") {
      if (typeof item.license.name === "string" && item.license.name.trim()) {
        licenseName = item.license.name.trim();
      }
      if (typeof item.license.url === "string" && item.license.url.trim()) {
        licenseUrl = item.license.url.trim();
      }
    }

    if (Array.isArray(item.sourceUrls)) {
      for (const u of item.sourceUrls) {
        if (typeof u === "string" && u.startsWith("http") && !sourceUrls.includes(u)) {
          sourceUrls.push(u);
        }
      }
    }

    if (Array.isArray(item.phonetics)) {
      for (const ph of item.phonetics as RawObj[]) {
        const text = typeof ph?.text === "string" ? ph.text.trim() : "";
        const audio =
          typeof ph?.audio === "string" && ph.audio.trim().startsWith("http")
            ? ph.audio.trim()
            : undefined;

        if (!primaryPhonetic && text) {
          primaryPhonetic = text;
        }

        if (audio) {
          if (!seenAudio.has(audio)) {
            seenAudio.add(audio);
            phonetics.push({
              text,
              audioUrl: audio,
              accentLabel: detectAudioAccentLabel(audio),
            });
          }
        } else if (text && !seenPhoneticText.has(text)) {
          seenPhoneticText.add(text);
          phonetics.push({ text });
        }
      }
    }

    if (Array.isArray(item.meanings)) {
      for (const m of item.meanings as RawObj[]) {
        const pos = String(m?.partOfSpeech ?? "word").trim().toLowerCase() || "word";
        const posBn = POS_BN_MAP[pos] ?? "";
        const mSyns = dedupeStrings(Array.isArray(m?.synonyms) ? m.synonyms : [], 12);
        const mAnts = dedupeStrings(Array.isArray(m?.antonyms) ? m.antonyms : [], 12);

        const defs: DictionaryDefinition[] = [];
        if (Array.isArray(m?.definitions)) {
          for (const d of m.definitions as RawObj[]) {
            const defText = String(d?.definition ?? "").trim();
            if (!defText) continue;
            const dSyns = dedupeStrings(Array.isArray(d?.synonyms) ? d.synonyms : [], 8);
            const dAnts = dedupeStrings(Array.isArray(d?.antonyms) ? d.antonyms : [], 8);
            allSynonyms.push(...dSyns);
            allAntonyms.push(...dAnts);
            defs.push({
              definition: defText,
              ...(typeof d?.example === "string" && d.example.trim()
                ? { example: d.example.trim() }
                : {}),
              synonyms: dSyns,
              antonyms: dAnts,
            });
          }
        }

        allSynonyms.push(...mSyns);
        allAntonyms.push(...mAnts);

        if (defs.length === 0) continue;

        const existing = meaningMap.get(pos);
        if (existing) {
          const seenDefs = new Set(existing.definitions.map((d) => d.definition));
          for (const d of defs) {
            if (!seenDefs.has(d.definition)) {
              existing.definitions.push(d);
              seenDefs.add(d.definition);
            }
          }
          existing.synonyms = dedupeStrings([...existing.synonyms, ...mSyns], 14);
          existing.antonyms = dedupeStrings([...existing.antonyms, ...mAnts], 14);
        } else {
          meaningMap.set(pos, {
            partOfSpeech: pos,
            partOfSpeechBn: posBn,
            definitions: defs,
            synonyms: mSyns,
            antonyms: mAnts,
          });
        }
      }
    }
  }

  const meanings = Array.from(meaningMap.values());
  if (meanings.length === 0) return null;

  return {
    word,
    phonetic: primaryPhonetic,
    phonetics: phonetics.slice(0, 6),
    ...(origin ? { origin } : {}),
    meanings,
    synonyms: dedupeStrings(allSynonyms, 16),
    antonyms: dedupeStrings(allAntonyms, 16),
    sourceUrls: sourceUrls.slice(0, 3),
    ...(licenseName ? { licenseName } : {}),
    ...(licenseUrl ? { licenseUrl } : {}),
  };
}

export interface FreeDictionaryLookupResult {
  ok: boolean;
  entry: DictionaryEntry | null;
  status: number;
  error?: string;
  resolution?: string;
}

/**
 * Queries ONLY the Free Dictionary API (https://api.dictionaryapi.dev/api/v2/entries/en/{word}).
 * No database reads/writes and no Gemini AI calls.
 */
export async function lookupFreeDictionary(
  rawQuery: string
): Promise<FreeDictionaryLookupResult> {
  const clean = normalizeDictionaryWord(rawQuery);
  if (!clean || clean.length > 80) {
    return {
      ok: false,
      entry: null,
      status: 400,
      error: "Please enter a valid English word (1–80 characters).",
    };
  }

  try {
    const res = await fetch(
      `${FREE_DICTIONARY_BASE}/${encodeURIComponent(clean)}`,
      {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(6000),
        cache: "no-store",
      }
    );

    if (res.status === 404) {
      let message = `No definitions found for "${clean}".`;
      let resolution = "Check the spelling or try the base form of the word.";
      try {
        const errJson = (await res.json()) as {
          message?: string;
          resolution?: string;
        };
        if (errJson?.message) message = String(errJson.message);
        if (errJson?.resolution) resolution = String(errJson.resolution);
      } catch {
        // use default 404 text
      }
      return {
        ok: false,
        entry: null,
        status: 404,
        error: message,
        resolution,
      };
    }

    if (!res.ok) {
      return {
        ok: false,
        entry: null,
        status: 502,
        error: `Free Dictionary API returned HTTP ${res.status}. Please try again.`,
      };
    }

    const rawJson = await res.json();
    const entry = parseFreeDictionaryResponse(rawJson, clean);
    if (!entry) {
      return {
        ok: false,
        entry: null,
        status: 404,
        error: `No definitions found for "${clean}".`,
      };
    }

    return { ok: true, entry, status: 200 };
  } catch {
    return {
      ok: false,
      entry: null,
      status: 502,
      error: "Could not reach Free Dictionary API (dictionaryapi.dev). Please check your connection.",
    };
  }
}
