export interface WordDiffToken {
  type: "equal" | "remove" | "add";
  text: string;
}

export interface DictationWordResult {
  expected: string;
  typed?: string;
  status: "correct" | "wrong" | "missing" | "extra";
}

export interface DictationEvaluation {
  accuracyPct: number;
  matchedCount: number;
  totalExpected: number;
  punctuationMatch: boolean;
  items: DictationWordResult[];
}

export interface OfflineTranslationResult {
  scorePct: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  bestModel: string;
  gradeLabel: "Excellent" | "Good" | "Developing" | "Needs Practice";
}

function tokenizeWords(text: string): string[] {
  return text.trim().split(/\s+/).filter(Boolean);
}

export function normalizeTokenForMatch(token: string): string {
  return token
    .toLowerCase()
    .replace(/[“”"'`.,!?;:()\[\]{}—–-]/g, "")
    .trim();
}

/**
 * Computes a clean word-level diff using Longest Common Subsequence (LCS).
 */
export function computeWordDiff(
  original: string,
  revised: string
): WordDiffToken[] {
  const a = tokenizeWords(original);
  const b = tokenizeWords(revised);
  const m = a.length;
  const n = b.length;

  if (m === 0 && n === 0) return [];
  if (m === 0) return b.map((text) => ({ type: "add", text }));
  if (n === 0) return a.map((text) => ({ type: "remove", text }));

  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    new Array<number>(n + 1).fill(0)
  );

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (a[i] === b[j]) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const out: WordDiffToken[] = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (a[i] === b[j]) {
      out.push({ type: "equal", text: a[i] });
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      out.push({ type: "remove", text: a[i] });
      i += 1;
    } else {
      out.push({ type: "add", text: b[j] });
      j += 1;
    }
  }
  while (i < m) {
    out.push({ type: "remove", text: a[i++] });
  }
  while (j < n) {
    out.push({ type: "add", text: b[j++] });
  }

  return out;
}

/**
 * Word-by-word dictation grader (case-insensitive word match + punctuation check).
 */
export function evaluateDictation(
  expectedText: string,
  typedText: string
): DictationEvaluation {
  const expTokens = tokenizeWords(expectedText);
  const typTokens = tokenizeWords(typedText);
  const expNorm = expTokens.map(normalizeTokenForMatch);
  const typNorm = typTokens.map(normalizeTokenForMatch);

  const m = expNorm.length;
  const n = typNorm.length;

  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    new Array<number>(n + 1).fill(0)
  );
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (expNorm[i] && expNorm[i] === typNorm[j]) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const items: DictationWordResult[] = [];
  let i = 0;
  let j = 0;
  let matchedCount = 0;

  while (i < m && j < n) {
    if (expNorm[i] && expNorm[i] === typNorm[j]) {
      items.push({
        expected: expTokens[i],
        typed: typTokens[j],
        status: "correct",
      });
      matchedCount += 1;
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] === dp[i][j + 1] && i < m && j < n) {
      items.push({
        expected: expTokens[i],
        typed: typTokens[j],
        status: "wrong",
      });
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] > dp[i][j + 1]) {
      items.push({
        expected: expTokens[i],
        status: "missing",
      });
      i += 1;
    } else {
      items.push({
        expected: "",
        typed: typTokens[j],
        status: "extra",
      });
      j += 1;
    }
  }

  while (i < m) {
    items.push({ expected: expTokens[i++], status: "missing" });
  }
  while (j < n) {
    items.push({ expected: "", typed: typTokens[j++], status: "extra" });
  }

  const extraPenalty = items.filter((it) => it.status === "extra").length * 0.35;
  const rawPct =
    m === 0 ? 0 : Math.max(0, ((matchedCount - extraPenalty) / m) * 100);
  const accuracyPct = Math.round(Math.min(100, rawPct));

  const expPunct = expectedText.trim().replace(/[^.,!?;:'"-]/g, "");
  const typPunct = typedText.trim().replace(/[^.,!?;:'"-]/g, "");
  const punctuationMatch = expPunct === typPunct;

  return {
    accuracyPct,
    matchedCount,
    totalExpected: m,
    punctuationMatch,
    items,
  };
}

/**
 * Instant offline translation evaluator comparing a learner's English translation
 * against one or more model translations + required key concepts.
 */
export function evaluateTranslationOffline(
  typed: string,
  models: string[],
  keywords: string[]
): OfflineTranslationResult {
  const cleanTyped = typed.trim();
  const typedWords = tokenizeWords(cleanTyped)
    .map(normalizeTokenForMatch)
    .filter(Boolean);
  const typedSet = new Set(typedWords);
  const typedLower = cleanTyped.toLowerCase();

  let bestModel = models[0] ?? "";
  let bestOverlap = 0;

  for (const model of models) {
    const modelWords = tokenizeWords(model)
      .map(normalizeTokenForMatch)
      .filter(Boolean);
    if (modelWords.length === 0) continue;

    let hits = 0;
    for (const mw of modelWords) {
      if (typedSet.has(mw)) hits += 1;
    }
    const recall = hits / modelWords.length;
    const precision = typedWords.length > 0 ? hits / typedWords.length : 0;
    const f1 =
      recall + precision > 0 ? (2 * recall * precision) / (recall + precision) : 0;
    if (f1 > bestOverlap) {
      bestOverlap = f1;
      bestModel = model;
    }
  }

  const matchedKeywords: string[] = [];
  const missingKeywords: string[] = [];
  for (const kw of keywords) {
    const kwClean = kw.trim().toLowerCase();
    if (!kwClean) continue;
    const parts = kwClean.split("|").map((p) => p.trim());
    const hit = parts.some((p) => typedLower.includes(p));
    if (hit) matchedKeywords.push(parts[0]);
    else missingKeywords.push(parts[0]);
  }

  const kwScore =
    keywords.length > 0 ? matchedKeywords.length / keywords.length : bestOverlap;
  const combined = Math.round(
    Math.min(100, (bestOverlap * 0.58 + kwScore * 0.42) * 100)
  );

  const gradeLabel: OfflineTranslationResult["gradeLabel"] =
    combined >= 82
      ? "Excellent"
      : combined >= 64
        ? "Good"
        : combined >= 42
          ? "Developing"
          : "Needs Practice";

  return {
    scorePct: cleanTyped.length === 0 ? 0 : combined,
    matchedKeywords,
    missingKeywords,
    bestModel,
    gradeLabel,
  };
}
