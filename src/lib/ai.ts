export interface AiJsonResult<T> {
  data: T;
  modelUsed: string;
}

export interface AiInlineImage {
  mimeType: string;
  /** Raw base64 string (with or without data:image/...;base64, prefix) */
  data: string;
}

export type AiQualityTier = "fast" | "balanced" | "high";

export interface AiProviderStatus {
  configured: boolean;
  provider: "gemini" | "hf" | "none";
  primaryModel: string;
  fallbackModel: string | null;
  label: string;
}

// Current GA Gemini API models (gemini-2.5-flash / gemini-2.5-pro deprecated Dec 1, 2026)
const GEMINI_FAST_MODEL = "gemini-3.5-flash-lite";
const GEMINI_FLAGSHIP_MODEL = "gemini-3.8-flash";
const GEMINI_API_BASE = "https://generativelanguage.googleapis.com/v1beta/models";

function getGeminiApiKey(): string {
  return (
    process.env.GEMINI_API_KEY?.trim() ||
    process.env.GOOGLE_API_KEY?.trim() ||
    ""
  );
}

export function getAiBaseUrl(): string {
  return (process.env.HF_AI_URL?.trim() || "").replace(/\/+$/, "");
}

function getHfApiKey(): string {
  return process.env.HF_AI_API_KEY?.trim() || "";
}

function preferHfProvider(): boolean {
  const mode = process.env.AI_PROVIDER?.trim().toLowerCase();
  if (mode === "hf" && getAiBaseUrl()) return true;
  if (!getGeminiApiKey() && getAiBaseUrl()) return true;
  return false;
}

export function getAiProviderStatus(): AiProviderStatus {
  const geminiKey = getGeminiApiKey();
  const customModel = process.env.GEMINI_MODEL?.trim();

  if (geminiKey && process.env.AI_PROVIDER?.trim().toLowerCase() !== "hf") {
    const primary = customModel || GEMINI_FAST_MODEL;
    const fallback =
      primary === GEMINI_FLAGSHIP_MODEL
        ? GEMINI_FAST_MODEL
        : GEMINI_FLAGSHIP_MODEL;
    return {
      configured: true,
      provider: "gemini",
      primaryModel: primary,
      fallbackModel: fallback,
      label: `Gemini AI (${primary})`,
    };
  }

  if (getAiBaseUrl()) {
    return {
      configured: true,
      provider: "hf",
      primaryModel: "self-hosted-ai",
      fallbackModel: null,
      label: "Self-Hosted AI Space",
    };
  }

  return {
    configured: false,
    provider: "none",
    primaryModel: customModel || GEMINI_FAST_MODEL,
    fallbackModel: GEMINI_FLAGSHIP_MODEL,
    label: "Not configured (add GEMINI_API_KEY)",
  };
}

export function isAiConfigured(): boolean {
  return getAiProviderStatus().configured;
}

function getCandidateChain(
  quality: AiQualityTier,
  hasImages: boolean
): { model: string; thinkingLevel: "MINIMAL" | "LOW" | "MEDIUM" }[] {
  const custom = process.env.GEMINI_MODEL?.trim();
  const fastLevel: "MINIMAL" | "LOW" = hasImages ? "MINIMAL" : "LOW";

  if (custom) {
    // gemini-3.8-flash / 3.7-flash do not support MINIMAL, so clamp up to LOW
    const customLevel: "MINIMAL" | "LOW" | "MEDIUM" = custom.includes("flash-lite")
      ? fastLevel
      : quality === "high"
        ? "MEDIUM"
        : "LOW";
    const backup = custom.includes("flash-lite")
      ? { model: GEMINI_FLAGSHIP_MODEL, thinkingLevel: "LOW" as const }
      : { model: GEMINI_FAST_MODEL, thinkingLevel: "LOW" as const };
    return [{ model: custom, thinkingLevel: customLevel }, backup];
  }

  if (quality === "high") {
    return [
      { model: GEMINI_FLAGSHIP_MODEL, thinkingLevel: "MEDIUM" },
      { model: GEMINI_FAST_MODEL, thinkingLevel: "LOW" },
    ];
  }

  if (quality === "fast" || hasImages) {
    return [
      { model: GEMINI_FAST_MODEL, thinkingLevel: "MINIMAL" },
      { model: GEMINI_FLAGSHIP_MODEL, thinkingLevel: "LOW" },
    ];
  }

  return [
    { model: GEMINI_FAST_MODEL, thinkingLevel: "LOW" },
    { model: GEMINI_FLAGSHIP_MODEL, thinkingLevel: "LOW" },
  ];
}

function extractJsonText(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";

  // Strip ```json ... ``` fences if a model wraps output despite responseMimeType
  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch?.[1]) {
    return fenceMatch[1].trim();
  }

  // Extract outermost JSON object/array safely
  const firstBrace = trimmed.indexOf("{");
  const lastBrace = trimmed.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return trimmed.slice(firstBrace, lastBrace + 1);
  }
  const firstBracket = trimmed.indexOf("[");
  const lastBracket = trimmed.lastIndexOf("]");
  if (firstBracket !== -1 && lastBracket > firstBracket) {
    return trimmed.slice(firstBracket, lastBracket + 1);
  }
  return trimmed;
}

async function callGeminiJson<T>({
  systemInstruction,
  userPrompt,
  images,
  maxOutputTokens,
  quality,
}: {
  systemInstruction: string;
  userPrompt: string;
  images: AiInlineImage[];
  maxOutputTokens: number;
  quality: AiQualityTier;
}): Promise<AiJsonResult<T>> {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY is not configured. Add GEMINI_API_KEY="your-key" from Google AI Studio to .env.local and restart the server.'
    );
  }

  const cleanImages = images
    .map((img) => ({
      mimeType: img.mimeType || "image/png",
      data: img.data.replace(/^data:[^;]+;base64,/, "").trim(),
    }))
    .filter((img) => img.data.length > 0);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const userParts: Record<string, any>[] = [];
  for (const img of cleanImages) {
    userParts.push({
      inlineData: {
        mimeType: img.mimeType,
        data: img.data,
      },
    });
  }
  userParts.push({ text: userPrompt });

  const chain = getCandidateChain(quality, cleanImages.length > 0);
  let lastError = "Gemini AI request failed.";

  for (let idx = 0; idx < chain.length; idx++) {
    const candidate = chain[idx];
    const endpoint = `${GEMINI_API_BASE}/${encodeURIComponent(candidate.model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const payload = {
      systemInstruction: {
        parts: [{ text: systemInstruction }],
      },
      contents: [
        {
          role: "user",
          parts: userParts,
        },
      ],
      generationConfig: {
        responseMimeType: "application/json",
        maxOutputTokens: Math.min(8192, Math.max(256, maxOutputTokens)),
        thinkingConfig: {
          thinkingLevel: candidate.thinkingLevel,
        },
      },
    };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(55_000),
      });

      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        let detail = errText.slice(0, 260);
        try {
          const parsed = JSON.parse(errText);
          if (parsed?.error?.message) detail = String(parsed.error.message);
        } catch {
          // keep snippet
        }

        if (res.status === 401 || res.status === 403) {
          throw new Error(
            `Gemini API rejected GEMINI_API_KEY (HTTP ${res.status}): ${detail}`
          );
        }

        lastError = `Gemini (${candidate.model}) HTTP ${res.status}: ${detail}`;
        // Retry on transient overload / quota / server errors with fallback model
        if (
          (res.status === 429 ||
            res.status === 500 ||
            res.status === 503 ||
            res.status === 504 ||
            res.status === 404) &&
          idx < chain.length - 1
        ) {
          continue;
        }
        throw new Error(lastError);
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const json = (await res.json()) as Record<string, any>;
      const parts = json?.candidates?.[0]?.content?.parts;
      const text = Array.isArray(parts)
        ? parts
            // Skip internal thought summary parts if returned
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            .filter((p: Record<string, any>) => p && !p.thought && typeof p.text === "string")
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            .map((p: Record<string, any>) => p.text)
            .join("")
        : "";

      if (!text.trim()) {
        const blockReason =
          json?.promptFeedback?.blockReason ||
          json?.candidates?.[0]?.finishReason ||
          "empty response";
        lastError = `Gemini (${candidate.model}) returned no JSON content (${blockReason}).`;
        if (idx < chain.length - 1) continue;
        throw new Error(lastError);
      }

      const cleaned = extractJsonText(text);
      try {
        const data = JSON.parse(cleaned) as T;
        return {
          data,
          modelUsed: String(json?.modelVersion || candidate.model),
        };
      } catch {
        lastError = `Gemini (${candidate.model}) returned malformed JSON.`;
        if (idx < chain.length - 1) continue;
        throw new Error(lastError);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      // Do not mask API-key rejection errors with fallback
      if (msg.includes("rejected GEMINI_API_KEY")) {
        throw err;
      }
      lastError = msg;
      if (idx < chain.length - 1) continue;
      throw new Error(lastError);
    }
  }

  throw new Error(lastError);
}

async function callHfJson<T>({
  systemInstruction,
  userPrompt,
  images,
  temperature,
  maxOutputTokens,
}: {
  systemInstruction: string;
  userPrompt: string;
  images: AiInlineImage[];
  temperature: number;
  maxOutputTokens: number;
}): Promise<AiJsonResult<T>> {
  const baseUrl = getAiBaseUrl();
  if (!baseUrl) {
    throw new Error(
      'Neither GEMINI_API_KEY nor HF_AI_URL is configured. Add GEMINI_API_KEY="your-key" to .env.local.'
    );
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  const apiKey = getHfApiKey();
  if (apiKey) headers["Authorization"] = `Bearer ${apiKey}`;

  const cleanImages = images
    .map((img) => ({
      mimeType: img.mimeType || "image/png",
      data: img.data.replace(/^data:[^;]+;base64,/, "").trim(),
    }))
    .filter((img) => img.data.length > 0);

  const res = await fetch(`${baseUrl}/api/generate-json`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      systemInstruction,
      userPrompt,
      images: cleanImages,
      temperature,
      maxOutputTokens: Math.min(3584, Math.max(128, maxOutputTokens)),
    }),
    signal: AbortSignal.timeout(240_000),
  });

  if (!res.ok) {
    const errBody = await res.text().catch(() => "");
    let detail = errBody.slice(0, 260);
    try {
      const parsedErr = JSON.parse(errBody);
      if (parsedErr?.detail) detail = String(parsedErr.detail);
    } catch {
      // keep raw snippet
    }
    throw new Error(`Self-hosted AI error (HTTP ${res.status}): ${detail}`);
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const json = (await res.json()) as Record<string, any>;
  if (!json?.ok || json.data === undefined) {
    throw new Error(
      json?.detail || "Self-hosted AI returned an unexpected response format."
    );
  }

  return {
    data: json.data as T,
    modelUsed: String(json.modelUsed || "self-hosted-ai"),
  };
}

/**
 * Unified AI JSON generator powered by Google Gemini AI (`gemini-3.5-flash-lite`
 * + `gemini-3.8-flash` automatic fallback on overload/rate limits).
 * Automatically supports multimodal screenshot OCR and structured JSON extraction.
 */
export async function generateAiJson<T>({
  systemInstruction,
  userPrompt,
  images = [],
  temperature = 0.35,
  maxOutputTokens = 2400,
  quality = "balanced",
}: {
  systemInstruction: string;
  userPrompt: string;
  images?: AiInlineImage[];
  temperature?: number;
  maxOutputTokens?: number;
  quality?: AiQualityTier;
}): Promise<AiJsonResult<T>> {
  if (preferHfProvider()) {
    return callHfJson<T>({
      systemInstruction,
      userPrompt,
      images,
      temperature,
      maxOutputTokens,
    });
  }

  return callGeminiJson<T>({
    systemInstruction,
    userPrompt,
    images,
    maxOutputTokens,
    quality,
  });
}
