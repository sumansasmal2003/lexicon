import fs from "fs";
import path from "path";
import { createRequire } from "module";
import {
  PDFDocument,
  PageSizes,
  StandardFonts,
  rgb,
  type PDFFont,
  type PDFPage,
} from "pdf-lib";
import type {
  SerializedTestPaper,
  SerializedTestSection,
} from "./textbook-types";

export type PdfExportMode = "student" | "key" | "combined";

export interface PdfPaperInput extends SerializedTestPaper {
  schoolName?: string;
}

export interface BuildPaperPdfOptions {
  mode?: PdfExportMode;
  includeStudentHeader?: boolean;
  /** Target max page count for the Student Question Paper (default: 4 pages). Set 0 for unconstrained. */
  targetPages?: number;
}

interface DensityPreset {
  name: string;
  marginX: number;
  marginTop: number;
  marginBottom: number;
  titleSize: number;
  subtitleSize: number;
  metaSize: number;
  noteSize: number;
  bannerH: number;
  bannerFontSize: number;
  passageSize: number;
  passageLineH: number;
  passagePadX: number;
  passagePadY: number;
  instSize: number;
  instLineH: number;
  qSize: number;
  qLineH: number;
  optSize: number;
  optLineH: number;
  ansSize: number;
  ansLineH: number;
  sectionGap: number;
  groupGap: number;
  questionGap: number;
  passageAfterGap: number;
}

/**
 * Progressive publication-grade exam typography presets.
 * Preset 0 ("balanced") fits standard 70-mark papers cleanly into 4 crisp A4 pages.
 * If an unusually long paper exceeds `targetPages`, the engine automatically steps
 * through tighter presets so no orphan lines spill onto page 5.
 */
const DENSITY_PRESETS: DensityPreset[] = [
  {
    name: "balanced",
    marginX: 38,
    marginTop: 38,
    marginBottom: 40,
    titleSize: 14.5,
    subtitleSize: 8.8,
    metaSize: 9.8,
    noteSize: 8.4,
    bannerH: 20,
    bannerFontSize: 8.9,
    passageSize: 9.4,
    passageLineH: 12.6,
    passagePadX: 10,
    passagePadY: 6.5,
    instSize: 9.8,
    instLineH: 13.0,
    qSize: 9.5,
    qLineH: 12.8,
    optSize: 9.0,
    optLineH: 12.0,
    ansSize: 8.8,
    ansLineH: 11.8,
    sectionGap: 6,
    groupGap: 4.5,
    questionGap: 2.8,
    passageAfterGap: 7,
  },
  {
    name: "compact",
    marginX: 35,
    marginTop: 34,
    marginBottom: 36,
    titleSize: 13.8,
    subtitleSize: 8.5,
    metaSize: 9.4,
    noteSize: 8.1,
    bannerH: 18.5,
    bannerFontSize: 8.5,
    passageSize: 8.9,
    passageLineH: 11.8,
    passagePadX: 9,
    passagePadY: 5.5,
    instSize: 9.3,
    instLineH: 12.2,
    qSize: 9.0,
    qLineH: 12.0,
    optSize: 8.6,
    optLineH: 11.4,
    ansSize: 8.4,
    ansLineH: 11.2,
    sectionGap: 4.5,
    groupGap: 3.5,
    questionGap: 2.0,
    passageAfterGap: 5.5,
  },
  {
    name: "tight",
    marginX: 32,
    marginTop: 32,
    marginBottom: 34,
    titleSize: 13.2,
    subtitleSize: 8.2,
    metaSize: 9.0,
    noteSize: 7.8,
    bannerH: 17,
    bannerFontSize: 8.2,
    passageSize: 8.5,
    passageLineH: 11.1,
    passagePadX: 8,
    passagePadY: 4.8,
    instSize: 8.9,
    instLineH: 11.5,
    qSize: 8.6,
    qLineH: 11.3,
    optSize: 8.2,
    optLineH: 10.8,
    ansSize: 8.0,
    ansLineH: 10.6,
    sectionGap: 3.5,
    groupGap: 2.8,
    questionGap: 1.5,
    passageAfterGap: 4.5,
  },
  {
    name: "ultra-tight",
    marginX: 30,
    marginTop: 30,
    marginBottom: 32,
    titleSize: 12.6,
    subtitleSize: 8.0,
    metaSize: 8.8,
    noteSize: 7.5,
    bannerH: 16,
    bannerFontSize: 7.9,
    passageSize: 8.1,
    passageLineH: 10.5,
    passagePadX: 7.5,
    passagePadY: 4.2,
    instSize: 8.5,
    instLineH: 10.9,
    qSize: 8.2,
    qLineH: 10.7,
    optSize: 7.9,
    optLineH: 10.2,
    ansSize: 7.8,
    ansLineH: 10.2,
    sectionGap: 3.0,
    groupGap: 2.2,
    questionGap: 1.2,
    passageAfterGap: 4.0,
  },
];

const OPTION_LETTERS = ["A", "B", "C", "D", "E", "F"];
const [PAGE_W, PAGE_H] = PageSizes.A4;
const MARKS_COL_W = 48;

// Print-Friendly Monochrome Editorial Palette (Obsidian Carbon + Neutral Grays)
const COLOR_INK = rgb(0.05, 0.05, 0.05);
const COLOR_BODY = rgb(0.18, 0.18, 0.18);
const COLOR_MUTED = rgb(0.42, 0.42, 0.42);
const COLOR_ACCENT = rgb(0.08, 0.08, 0.08);
const COLOR_LINE = rgb(0.82, 0.82, 0.82);
const COLOR_LINE_STRONG = rgb(0.25, 0.25, 0.25);
const COLOR_SEC_BG = rgb(0.95, 0.95, 0.95);
const COLOR_PASSAGE_BG = rgb(0.975, 0.975, 0.975);
const COLOR_ANS_BG = rgb(0.93, 0.98, 0.95);
const COLOR_ANS_BORDER = rgb(0.16, 0.62, 0.39);
const COLOR_ANS_INK = rgb(0.07, 0.33, 0.20);

const BENGALI_CHAR_RE = /[\u0980-\u09FF\u0964\u0965]/;
const BENGALI_RUN_RE = /([\u0980-\u09FF\u0964\u0965\u200C\u200D]+)/g;

interface BengaliFontAssets {
  regular: Uint8Array;
  bold: Uint8Array;
}

let cachedBengaliFonts: BengaliFontAssets | null | undefined;
let cachedFontkit: unknown | null | undefined;

function resolveBundledFontPath(filename: string): string | null {
  const candidates = [
    path.join(process.cwd(), "src", "lib", "fonts", filename),
    path.join(process.cwd(), "lib", "fonts", filename),
  ];
  for (const p of candidates) {
    try {
      if (fs.existsSync(p)) return p;
    } catch {
      // ignore
    }
  }
  return null;
}

function loadBundledBengaliFonts(): BengaliFontAssets | null {
  if (cachedBengaliFonts !== undefined) return cachedBengaliFonts;
  try {
    const regPath = resolveBundledFontPath("NotoSansBengali-Regular.ttf");
    const boldPath = resolveBundledFontPath("NotoSansBengali-Bold.ttf");
    if (!regPath) {
      cachedBengaliFonts = null;
      return null;
    }
    const regular = new Uint8Array(fs.readFileSync(regPath));
    const bold = boldPath ? new Uint8Array(fs.readFileSync(boldPath)) : regular;
    cachedBengaliFonts = { regular, bold };
    return cachedBengaliFonts;
  } catch {
    cachedBengaliFonts = null;
    return null;
  }
}

function loadOptionalFontkit(): unknown | null {
  if (cachedFontkit !== undefined) return cachedFontkit;
  try {
    const req = createRequire(import.meta.url);
    const pkgName = ["@pdf-lib", "fontkit"].join("/");
    const mod = req(pkgName) as { default?: unknown } | undefined;
    cachedFontkit = mod?.default ?? mod ?? null;
    return cachedFontkit;
  } catch {
    cachedFontkit = null;
    return null;
  }
}

export interface BengaliPdfFontStatus {
  fontFilesPresent: boolean;
  fontkitInstalled: boolean;
  ready: boolean;
}

export function getBengaliPdfFontStatus(): BengaliPdfFontStatus {
  const fontFilesPresent = Boolean(loadBundledBengaliFonts());
  const fontkitInstalled = Boolean(loadOptionalFontkit());
  return {
    fontFilesPresent,
    fontkitInstalled,
    ready: fontFilesPresent && fontkitInstalled,
  };
}

function sanitizeWinAnsi(input: string, allowBengali = false): string {
  if (!input) return "";
  const mapped = input
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/\t/g, "    ")
    .replace(/↔/g, "<->")
    .replace(/→/g, "->")
    .replace(/←/g, "<-")
    .replace(/⇒/g, "=>")
    .replace(/₹/g, "Rs. ")
    .replace(/≤/g, "<=")
    .replace(/≥/g, ">=")
    .replace(/≠/g, "!=")
    .replace(/✓|✔/g, "[Correct]")
    .replace(/✗|✘/g, "[Wrong]")
    .replace(/−/g, "-")
    .replace(/—/g, " - ")
    .replace(/–/g, "-")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/…/g, "...")
    .replace(/•/g, "-")
    .replace(/·/g, "|")
    .replace(/×/g, "x")
    .replace(/\u00A0/g, " ");

  let out = "";
  for (let i = 0; i < mapped.length; i++) {
    const code = mapped.charCodeAt(i);
    const isLatinOk =
      code === 10 ||
      (code >= 32 && code <= 126) ||
      (code >= 160 && code <= 255);
    const isBengaliOk =
      allowBengali &&
      ((code >= 0x0980 && code <= 0x09ff) ||
        code === 0x0964 ||
        code === 0x0965 ||
        code === 0x200c ||
        code === 0x200d);
    if (isLatinOk || isBengaliOk) {
      out += mapped[i];
    }
  }
  return out;
}

/**
 * Cleans redundant AI-generated prefixes like "A. " or "1. " and trailing "(1 x 4 = 4)"
 * from group instructions so we never render "1. A. ... (1x4=4) [4]".
 */
function cleanGroupInstruction(raw: string): string {
  return raw
    .trim()
    .replace(/^(?:\d+\.\s*)?[A-Z]\.\s+/, "")
    .replace(/^\d+\.\s+/, "")
    .replace(/\s*\(\s*\d+\s*[x×*]\s*\d+\s*=\s*\d+\s*\)\s*$/i, "")
    .replace(/\s*\[\s*\d+\s*(?:Marks?)?\s*\]\s*$/i, "")
    .replace(/:\s*$/, ":")
    .trim();
}

/**
 * Formats crisp board-style right-margin mark labels: e.g. "[1x4=4]" when all
 * questions share equal marks, or "[Total]" otherwise.
 */
function formatGroupMarksLabel(questions: { marks?: number }[]): string {
  if (questions.length === 0) return "";
  const marksArr = questions.map((q) => Math.max(1, Number(q.marks) || 1));
  const total = marksArr.reduce((s, m) => s + m, 0);
  const allSame = marksArr.every((m) => m === marksArr[0]);
  if (allSame && questions.length > 1) {
    return `[${marksArr[0]}x${questions.length}=${total}]`;
  }
  return `[${total}]`;
}

/**
 * Converts multi-line vertical "Hints:\n- A\n- B\n- C" blocks inside Writing
 * questions into crisp inline exam hints: "Hints: A - B - C" (saves ~10 lines!).
 */
function compactQuestionText(text: string, sectionType: string, allowBengali = false): string {
  const safe = sanitizeWinAnsi(text, allowBengali);
  if (sectionType !== "WRITING") return safe;

  // Match "Hints:" followed by newline-separated bullet items
  return safe.replace(
    /Hints\s*:\s*\n((?:\s*[-*]?\s*[^\n]+\n?)+)/i,
    (_match, block: string) => {
      const items = block
        .split("\n")
        .map((line) => line.replace(/^\s*[-*•]\s*/, "").trim())
        .filter(Boolean);
      if (items.length === 0) return "";
      return `Hints: ${items.join(" - ")}`;
    }
  );
}

/**
 * Compacts excessive empty lines inside prose passages while preserving poem stanzas.
 */
function normalizePassageText(raw: string, allowBengali = false): string {
  const safe = sanitizeWinAnsi(raw, allowBengali);
  const lines = safe.split("\n").map((l) => l.trim());
  const collapsed: string[] = [];
  let lastEmpty = false;
  for (const line of lines) {
    if (!line) {
      if (!lastEmpty && collapsed.length > 0) {
        collapsed.push("");
      }
      lastEmpty = true;
    } else {
      collapsed.push(line);
      lastEmpty = false;
    }
  }
  while (collapsed.length > 0 && collapsed[collapsed.length - 1] === "") {
    collapsed.pop();
  }
  return collapsed.join("\n");
}

interface PdfContext {
  doc: PDFDocument;
  page: PDFPage;
  y: number;
  p: DensityPreset;
  contentW: number;
  qTextMaxW: number;
  times: PDFFont;
  timesBold: PDFFont;
  timesItalic: PDFFont;
  sans: PDFFont;
  sansBold: PDFFont;
  bengali?: PDFFont;
  bengaliBold?: PDFFont;
}

function splitScriptRuns(
  text: string
): { text: string; isBengali: boolean }[] {
  if (!BENGALI_CHAR_RE.test(text)) {
    return [{ text, isBengali: false }];
  }
  const parts = text.split(BENGALI_RUN_RE);
  const runs: { text: string; isBengali: boolean }[] = [];
  for (const part of parts) {
    if (!part) continue;
    runs.push({ text: part, isBengali: BENGALI_CHAR_RE.test(part) });
  }
  return runs;
}

function getBengaliFontForBase(ctx: PdfContext, baseFont: PDFFont): PDFFont | undefined {
  if (baseFont === ctx.timesBold || baseFont === ctx.sansBold) {
    return ctx.bengaliBold ?? ctx.bengali;
  }
  return ctx.bengali;
}

function measureRichText(
  ctx: PdfContext,
  text: string,
  baseFont: PDFFont,
  size: number
): number {
  const allowBn = Boolean(ctx.bengali);
  const safe = sanitizeWinAnsi(text, allowBn);
  if (!safe) return 0;
  if (!allowBn || !BENGALI_CHAR_RE.test(safe)) {
    return baseFont.widthOfTextAtSize(safe, size);
  }
  const bnFont = getBengaliFontForBase(ctx, baseFont) ?? baseFont;
  let total = 0;
  for (const run of splitScriptRuns(safe)) {
    const f = run.isBengali ? bnFont : baseFont;
    total += f.widthOfTextAtSize(run.text, size);
  }
  return total;
}

function drawRichText(
  ctx: PdfContext,
  page: PDFPage,
  text: string,
  opts: {
    x: number;
    y: number;
    size: number;
    font: PDFFont;
    color: ReturnType<typeof rgb>;
  }
): void {
  const allowBn = Boolean(ctx.bengali);
  const safe = sanitizeWinAnsi(text, allowBn);
  if (!safe) return;

  if (!allowBn || !BENGALI_CHAR_RE.test(safe)) {
    page.drawText(safe, opts);
    return;
  }

  const bnFont = getBengaliFontForBase(ctx, opts.font) ?? opts.font;
  let cursorX = opts.x;
  for (const run of splitScriptRuns(safe)) {
    const f = run.isBengali ? bnFont : opts.font;
    page.drawText(run.text, {
      x: cursorX,
      y: opts.y,
      size: opts.size,
      font: f,
      color: opts.color,
    });
    cursorX += f.widthOfTextAtSize(run.text, opts.size);
  }
}

function wrapText(
  ctx: PdfContext,
  text: string,
  font: PDFFont,
  size: number,
  maxWidth: number
): string[] {
  const safe = sanitizeWinAnsi(text, Boolean(ctx.bengali));
  const rawParagraphs = safe.split("\n");
  const allLines: string[] = [];

  for (const para of rawParagraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      allLines.push("");
      continue;
    }

    const words = trimmed.split(/\s+/);
    let currentLine = "";

    for (const word of words) {
      const candidate = currentLine ? `${currentLine} ${word}` : word;
      if (measureRichText(ctx, candidate, font, size) <= maxWidth) {
        currentLine = candidate;
      } else {
        if (currentLine) {
          allLines.push(currentLine);
          currentLine = "";
        }
        if (measureRichText(ctx, word, font, size) > maxWidth) {
          let chunk = "";
          for (const ch of word) {
            if (measureRichText(ctx, chunk + ch, font, size) <= maxWidth) {
              chunk += ch;
            } else {
              if (chunk) allLines.push(chunk);
              chunk = ch;
            }
          }
          currentLine = chunk;
        } else {
          currentLine = word;
        }
      }
    }

    if (currentLine) {
      allLines.push(currentLine);
    }
  }

  return allLines;
}

function addFreshPage(ctx: PdfContext): void {
  ctx.page = ctx.doc.addPage([PAGE_W, PAGE_H]);
  ctx.y = PAGE_H - ctx.p.marginTop;
}

function ensureSpace(ctx: PdfContext, neededHeight: number): void {
  if (ctx.y - neededHeight < ctx.p.marginBottom) {
    addFreshPage(ctx);
  }
}

function drawCenteredText(
  ctx: PdfContext,
  text: string,
  font: PDFFont,
  size: number,
  color = COLOR_INK
): void {
  const lines = wrapText(ctx, text, font, size, ctx.contentW);
  const lineH = size * 1.28;
  for (const line of lines) {
    ensureSpace(ctx, lineH);
    const w = measureRichText(ctx, line, font, size);
    drawRichText(ctx, ctx.page, line, {
      x: (PAGE_W - w) / 2,
      y: ctx.y - size,
      size,
      font,
      color,
    });
    ctx.y -= lineH;
  }
}

function computeSectionMarks(section: SerializedTestSection): number {
  if (section.type === "WRITING") {
    const inst = section.groups[0]?.instruction ?? "";
    const match = inst.match(/(\d+)\s*Marks?/i);
    if (match) return Number(match[1]);
  }
  return section.groups.reduce(
    (gs, g) => gs + g.questions.reduce((qs, q) => qs + (Number(q.marks) || 1), 0),
    0
  );
}

function drawExamHeader(
  ctx: PdfContext,
  paper: PdfPaperInput,
  opts: { isAnswerKey: boolean; includeStudentHeader: boolean }
): void {
  const { p } = ctx;

  if (paper.schoolName?.trim()) {
    drawCenteredText(
      ctx,
      paper.schoolName.trim().toUpperCase(),
      ctx.sansBold,
      9.2,
      COLOR_MUTED
    );
    ctx.y -= 1;
  }

  drawCenteredText(
    ctx,
    paper.title || `Class ${paper.classLevel} English Examination Paper`,
    ctx.timesBold,
    p.titleSize,
    COLOR_INK
  );
  ctx.y -= 1;

  const subtitle = opts.isAnswerKey
    ? `SUBJECT: ENGLISH   |   CLASS ${paper.classLevel}   |   TEACHER'S ANSWER KEY`
    : `SUBJECT: ENGLISH   |   CLASS ${paper.classLevel}`;
  drawCenteredText(
    ctx,
    subtitle,
    ctx.sansBold,
    p.subtitleSize,
    opts.isAnswerKey ? COLOR_ANS_INK : COLOR_ACCENT
  );
  ctx.y -= 4;

  // Time (Left) & Full Marks (Right)
  ensureSpace(ctx, 18);
  const timeText = sanitizeWinAnsi(`Time: ${paper.time || "2 Hours 30 Minutes"}`, Boolean(ctx.bengali));
  const marksText = sanitizeWinAnsi(`Full Marks: ${paper.totalMarks}`, Boolean(ctx.bengali));
  const marksW = measureRichText(ctx, marksText, ctx.timesBold, p.metaSize);

  drawRichText(ctx, ctx.page, timeText, {
    x: p.marginX,
    y: ctx.y - p.metaSize,
    size: p.metaSize,
    font: ctx.timesBold,
    color: COLOR_INK,
  });
  drawRichText(ctx, ctx.page, marksText, {
    x: PAGE_W - p.marginX - marksW,
    y: ctx.y - p.metaSize,
    size: p.metaSize,
    font: ctx.timesBold,
    color: COLOR_INK,
  });
  ctx.y -= p.metaSize + 5;

  // Double Rule Border
  ctx.page.drawLine({
    start: { x: p.marginX, y: ctx.y },
    end: { x: PAGE_W - p.marginX, y: ctx.y },
    thickness: 1.2,
    color: COLOR_INK,
  });
  ctx.page.drawLine({
    start: { x: p.marginX, y: ctx.y - 2.2 },
    end: { x: PAGE_W - p.marginX, y: ctx.y - 2.2 },
    thickness: 0.45,
    color: COLOR_LINE_STRONG,
  });
  ctx.y -= 7;

  // Compact Student Candidate Strip
  if (opts.includeStudentHeader && !opts.isAnswerKey) {
    const boxH = 21;
    ensureSpace(ctx, boxH + 6);
    ctx.page.drawRectangle({
      x: p.marginX,
      y: ctx.y - boxH,
      width: ctx.contentW,
      height: boxH,
      borderColor: COLOR_LINE,
      borderWidth: 0.7,
      color: COLOR_PASSAGE_BG,
    });

    const textY = ctx.y - 13.5;
    const fSize = Math.min(9.0, p.qSize);
    ctx.page.drawText("Name: _________________________________", {
      x: p.marginX + 8,
      y: textY,
      size: fSize,
      font: ctx.times,
      color: COLOR_BODY,
    });
    ctx.page.drawText("Roll No.: ___________", {
      x: p.marginX + ctx.contentW * 0.53,
      y: textY,
      size: fSize,
      font: ctx.times,
      color: COLOR_BODY,
    });
    ctx.page.drawText("Sec.: ______", {
      x: p.marginX + ctx.contentW * 0.81,
      y: textY,
      size: fSize,
      font: ctx.times,
      color: COLOR_BODY,
    });
    ctx.y -= boxH + 5;
  }

  // General Instruction Note
  const note = opts.isAnswerKey
    ? "Confidential Teacher's Marking Scheme & Model Solutions. Verify supporting statements and key points."
    : "General Instructions: Read all passages carefully before answering. Figures in the right-hand margin indicate full marks.";
  const noteLines = wrapText(ctx, note, ctx.timesItalic, p.noteSize, ctx.contentW);
  for (const line of noteLines) {
    ctx.page.drawText(line, {
      x: p.marginX,
      y: ctx.y - p.noteSize,
      size: p.noteSize,
      font: ctx.timesItalic,
      color: COLOR_MUTED,
    });
    ctx.y -= p.noteSize * 1.32;
  }

  ctx.y -= 5;
}

function drawPassageBox(
  ctx: PdfContext,
  leadLabel: string,
  passageText: string
): void {
  const { p } = ctx;
  const padX = p.passagePadX;
  const padY = p.passagePadY;
  const innerW = ctx.contentW - padX * 2;
  const fontSize = p.passageSize;
  const lineH = p.passageLineH;

  const normalized = normalizePassageText(passageText, Boolean(ctx.bengali));
  const lines = wrapText(ctx, normalized, ctx.times, fontSize, innerW);
  if (lines.length === 0) return;

  // Compact paragraph break height (half-line for blank lines instead of full line!)
  const getLineStep = (line: string) => (line === "" ? lineH * 0.45 : lineH);

  ensureSpace(ctx, 36);
  drawRichText(ctx, ctx.page, leadLabel, {
    x: p.marginX,
    y: ctx.y - (fontSize - 0.3),
    size: fontSize - 0.3,
    font: ctx.timesItalic,
    color: COLOR_ACCENT,
  });
  ctx.y -= fontSize + 3.5;

  let idx = 0;
  while (idx < lines.length) {
    const availH = ctx.y - p.marginBottom - padY * 2;
    const chunk: string[] = [];
    let usedH = 0;

    while (idx + chunk.length < lines.length) {
      const nextLine = lines[idx + chunk.length];
      // Skip leading blank line at the top of a continued box
      if (chunk.length === 0 && nextLine === "") {
        idx++;
        continue;
      }
      const step = getLineStep(nextLine);
      if (usedH + step > availH) break;
      chunk.push(nextLine);
      usedH += step;
    }

    if (chunk.length < 2 && idx < lines.length) {
      // Avoid tiny 1-line sliver at bottom of page
      if (chunk.length === 0 || availH < lineH * 2.2) {
        addFreshPage(ctx);
        continue;
      }
    }

    // Trim trailing blank line inside chunk
    while (chunk.length > 0 && chunk[chunk.length - 1] === "") {
      chunk.pop();
      usedH -= lineH * 0.45;
    }
    if (chunk.length === 0) break;

    const boxH = usedH + padY * 2;

    ctx.page.drawRectangle({
      x: p.marginX,
      y: ctx.y - boxH,
      width: ctx.contentW,
      height: boxH,
      color: COLOR_PASSAGE_BG,
      borderColor: COLOR_LINE,
      borderWidth: 0.65,
    });

    ctx.page.drawRectangle({
      x: p.marginX,
      y: ctx.y - boxH,
      width: 2.2,
      height: boxH,
      color: COLOR_ACCENT,
    });

    let lineY = ctx.y - padY;
    for (const line of chunk) {
      if (line) {
        drawRichText(ctx, ctx.page, line, {
          x: p.marginX + padX,
          y: lineY - fontSize,
          size: fontSize,
          font: ctx.times,
          color: COLOR_INK,
        });
      }
      lineY -= getLineStep(line);
    }

    ctx.y -= boxH + p.passageAfterGap;
    idx += chunk.length;
    if (idx < lines.length) {
      addFreshPage(ctx);
    }
  }
}

function drawAnswerBox(
  ctx: PdfContext,
  answerText: string,
  explanation?: string
): void {
  const { p } = ctx;
  const padX = 8;
  const padY = 4.5;
  const boxX = p.marginX + 16;
  const boxW = ctx.contentW - 16;
  const innerW = boxW - padX * 2;
  const fontSize = p.ansSize;
  const lineH = p.ansLineH;

  const combinedLines: { text: string; italic?: boolean }[] = [];
  const ansLines = wrapText(ctx, `Ans: ${answerText}`, ctx.times, fontSize, innerW);
  for (const l of ansLines) combinedLines.push({ text: l, italic: false });

  if (explanation?.trim()) {
    const noteLines = wrapText(ctx, 
      `Note: ${explanation.trim()}`,
      ctx.timesItalic,
      fontSize - 0.4,
      innerW
    );
    for (const l of noteLines) combinedLines.push({ text: l, italic: true });
  }

  let idx = 0;
  while (idx < combinedLines.length) {
    const availH = ctx.y - p.marginBottom - padY * 2;
    const maxHere = Math.floor(availH / lineH);
    if (maxHere < 2) {
      addFreshPage(ctx);
      continue;
    }

    const chunk = combinedLines.slice(idx, idx + maxHere);
    const boxH = chunk.length * lineH + padY * 2;

    ctx.page.drawRectangle({
      x: boxX,
      y: ctx.y - boxH,
      width: boxW,
      height: boxH,
      color: COLOR_ANS_BG,
      borderColor: COLOR_ANS_BORDER,
      borderWidth: 0.55,
    });

    let lineY = ctx.y - padY - fontSize;
    for (const item of chunk) {
      if (item.text) {
        drawRichText(ctx, ctx.page, item.text, {
          x: boxX + padX,
          y: lineY,
          size: item.italic ? fontSize - 0.4 : fontSize,
          font: item.italic ? ctx.timesItalic : ctx.times,
          color: COLOR_ANS_INK,
        });
      }
      lineY -= lineH;
    }

    ctx.y -= boxH + 4.5;
    idx += chunk.length;
    if (idx < combinedLines.length) {
      addFreshPage(ctx);
    }
  }
}

function renderPaperBody(
  ctx: PdfContext,
  paper: PdfPaperInput,
  includeAnswers: boolean
): void {
  const { p } = ctx;

  paper.sections.forEach((section, sIdx) => {
    const secLetter = String.fromCharCode(65 + sIdx);
    const secMarks = computeSectionMarks(section);

    // Keep section banner attached to opening passage or first question
    ensureSpace(ctx, p.bannerH + 54);

    // Section Banner Bar
    ctx.page.drawRectangle({
      x: p.marginX,
      y: ctx.y - p.bannerH,
      width: ctx.contentW,
      height: p.bannerH,
      color: COLOR_SEC_BG,
      borderColor: COLOR_LINE,
      borderWidth: 0.55,
    });
    ctx.page.drawRectangle({
      x: p.marginX,
      y: ctx.y - p.bannerH,
      width: 3,
      height: p.bannerH,
      color: COLOR_ACCENT,
    });

    const secHeading = sanitizeWinAnsi(
      `SECTION ${secLetter} (${section.type})  -  ${section.title}`,
      Boolean(ctx.bengali)
    );
    const marksLabel = sanitizeWinAnsi(`[${secMarks} Marks]`);
    const marksW = ctx.sansBold.widthOfTextAtSize(
      marksLabel,
      p.bannerFontSize - 0.3
    );

    const maxHeadW = ctx.contentW - marksW - 22;
    let displayHeading = secHeading;
    while (
      displayHeading.length > 10 &&
      measureRichText(ctx, displayHeading, ctx.sansBold, p.bannerFontSize) >
        maxHeadW
    ) {
      displayHeading = displayHeading.slice(0, -4) + "...";
    }

    const bannerTextY = ctx.y - (p.bannerH + p.bannerFontSize) / 2 + 1.5;
    drawRichText(ctx, ctx.page, displayHeading, {
      x: p.marginX + 9,
      y: bannerTextY,
      size: p.bannerFontSize,
      font: ctx.sansBold,
      color: COLOR_INK,
    });
    ctx.page.drawText(marksLabel, {
      x: PAGE_W - p.marginX - marksW - 7,
      y: bannerTextY,
      size: p.bannerFontSize - 0.3,
      font: ctx.sansBold,
      color: COLOR_ACCENT,
    });

    ctx.y -= p.bannerH + 7;

    // Optional Section Passage
    if (section.customText?.trim()) {
      const lead =
        section.type === "UNSEEN"
          ? "Read the following unseen passage carefully and answer the questions given below:"
          : "Read the following passage carefully and answer the questions given below:";
      drawPassageBox(ctx, lead, section.customText);
    }

    // Question Groups
    section.groups.forEach((grp, gIdx) => {
      ensureSpace(ctx, p.instLineH + p.qLineH * 2 + 8);

      if (grp.instruction?.trim()) {
        const cleanedInst = cleanGroupInstruction(grp.instruction);
        const instText = sanitizeWinAnsi(`${gIdx + 1}. ${cleanedInst}`, Boolean(ctx.bengali));
        const instLines = wrapText(ctx, 
          instText,
          ctx.timesBold,
          p.instSize,
          ctx.qTextMaxW
        );
        const grpMarksStr =
          section.type === "WRITING"
            ? ""
            : sanitizeWinAnsi(formatGroupMarksLabel(grp.questions));
        const grpMarksW = grpMarksStr
          ? ctx.timesBold.widthOfTextAtSize(grpMarksStr, p.instSize - 0.4)
          : 0;

        instLines.forEach((line, li) => {
          ensureSpace(ctx, p.instLineH + 2);
          drawRichText(ctx, ctx.page, line, {
            x: p.marginX,
            y: ctx.y - p.instSize,
            size: p.instSize,
            font: ctx.timesBold,
            color: COLOR_INK,
          });
          if (li === 0 && grpMarksStr) {
            ctx.page.drawText(grpMarksStr, {
              x: PAGE_W - p.marginX - grpMarksW,
              y: ctx.y - p.instSize,
              size: p.instSize - 0.4,
              font: ctx.timesBold,
              color: COLOR_ACCENT,
            });
          }
          ctx.y -= p.instLineH;
        });
        ctx.y -= 1.5;
      }

      if (grp.passage?.trim()) {
        drawPassageBox(ctx, "Reference Passage:", grp.passage);
      }

      // Questions inside Group
      grp.questions.forEach((q, qi) => {
        const label = `(${String.fromCharCode(97 + qi)})`;
        const qIndent = 18;
        const formattedText = compactQuestionText(q.text, section.type, Boolean(ctx.bengali));
        const qLines = wrapText(ctx, 
          formattedText,
          ctx.times,
          p.qSize,
          ctx.qTextMaxW - qIndent
        );

        const qBlockH = Math.max(1, qLines.length) * p.qLineH + 2;
        ensureSpace(ctx, Math.min(qBlockH + 10, 88));

        const qMarksStr = sanitizeWinAnsi(`[${q.marks || 1}]`);
        const qMarksW = ctx.timesBold.widthOfTextAtSize(
          qMarksStr,
          p.qSize - 0.4
        );

        qLines.forEach((line, li) => {
          ensureSpace(ctx, p.qLineH + 1);
          if (li === 0) {
            ctx.page.drawText(label, {
              x: p.marginX + 2,
              y: ctx.y - p.qSize,
              size: p.qSize,
              font: ctx.timesBold,
              color: COLOR_BODY,
            });
            ctx.page.drawText(qMarksStr, {
              x: PAGE_W - p.marginX - qMarksW,
              y: ctx.y - p.qSize,
              size: p.qSize - 0.4,
              font: ctx.timesBold,
              color: COLOR_MUTED,
            });
          }
          if (line) {
            const isHintsLine =
              section.type === "WRITING" && line.startsWith("Hints:");
            drawRichText(ctx, ctx.page, line, {
              x: p.marginX + qIndent,
              y: ctx.y - p.qSize,
              size: isHintsLine ? p.qSize - 0.4 : p.qSize,
              font: isHintsLine ? ctx.timesItalic : ctx.times,
              color: isHintsLine ? COLOR_BODY : COLOR_INK,
            });
          }
          ctx.y -= p.qLineH;
        });

        // MCQ Options (compact 2-column grid whenever possible)
        if (q.options && q.options.length > 0) {
          ctx.y -= 1;
          const optIndent = p.marginX + qIndent + 4;
          const availOptW = ctx.qTextMaxW - qIndent - 4;
          const halfColW = (availOptW - 12) / 2;

          const allFitHalf = q.options.every((opt, oi) => {
            const full = sanitizeWinAnsi(
              `(${OPTION_LETTERS[oi] ?? oi + 1}) ${opt}`,
              Boolean(ctx.bengali)
            );
            return measureRichText(ctx, full, ctx.times, p.optSize) <= halfColW;
          });

          if (allFitHalf && q.options.length >= 2) {
            for (let oi = 0; oi < q.options.length; oi += 2) {
              ensureSpace(ctx, p.optLineH + 1);
              const leftStr = sanitizeWinAnsi(
                `(${OPTION_LETTERS[oi] ?? oi + 1}) ${q.options[oi]}`,
                Boolean(ctx.bengali)
              );
              drawRichText(ctx, ctx.page, leftStr, {
                x: optIndent,
                y: ctx.y - p.optSize,
                size: p.optSize,
                font: ctx.times,
                color: COLOR_BODY,
              });

              if (oi + 1 < q.options.length) {
                const rightStr = sanitizeWinAnsi(
                  `(${OPTION_LETTERS[oi + 1] ?? oi + 2}) ${q.options[oi + 1]}`,
                  Boolean(ctx.bengali)
                );
                drawRichText(ctx, ctx.page, rightStr, {
                  x: optIndent + halfColW + 12,
                  y: ctx.y - p.optSize,
                  size: p.optSize,
                  font: ctx.times,
                  color: COLOR_BODY,
                });
              }
              ctx.y -= p.optLineH;
            }
          } else {
            q.options.forEach((opt, oi) => {
              const lines = wrapText(
                ctx,
                `(${OPTION_LETTERS[oi] ?? oi + 1}) ${opt}`,
                ctx.times,
                p.optSize,
                availOptW
              );
              for (const line of lines) {
                ensureSpace(ctx, p.optLineH);
                drawRichText(ctx, ctx.page, line, {
                  x: optIndent,
                  y: ctx.y - p.optSize,
                  size: p.optSize,
                  font: ctx.times,
                  color: COLOR_BODY,
                });
                ctx.y -= p.optLineH;
              }
            });
          }
        }

        if (includeAnswers && (q.correctAnswer?.trim() || q.explanation?.trim())) {
          ctx.y -= 2;
          drawAnswerBox(
            ctx,
            q.correctAnswer?.trim() || "—",
            q.explanation?.trim()
          );
        } else {
          ctx.y -= p.questionGap;
        }
      });

      ctx.y -= p.groupGap;
    });

    ctx.y -= p.sectionGap;
  });

  // End-of-Paper Signpost
  ensureSpace(ctx, 18);
  ctx.y -= 2;
  drawCenteredText(
    ctx,
    includeAnswers
      ? "*** END OF ANSWER KEY ***"
      : "*** END OF QUESTION PAPER ***",
    ctx.sansBold,
    8.2,
    COLOR_MUTED
  );
}

function stampRunningHeadersAndFooters(
  ctx: PdfContext,
  paper: PdfPaperInput,
  mode: PdfExportMode,
  keyStartPageIdx: number | null
): void {
  const { p } = ctx;
  const pages = ctx.doc.getPages();
  const total = pages.length;

  const rawTitle = paper.title || "English Examination Paper";
  const alreadyHasClass = new RegExp(
    `class\\s*${escapeRegex(String(paper.classLevel))}\\b`,
    "i"
  ).test(rawTitle);
  const headerTitle = sanitizeWinAnsi(
    alreadyHasClass ? rawTitle : `${rawTitle}  |  Class ${paper.classLevel}`,
    Boolean(ctx.bengali)
  );

  pages.forEach((page, idx) => {
    const pageNum = idx + 1;
    const isKeyPage =
      mode === "key" || (keyStartPageIdx !== null && idx >= keyStartPageIdx);

    if (idx > 0 && idx !== keyStartPageIdx) {
      const topY = PAGE_H - 22;
      drawRichText(ctx, page, headerTitle.slice(0, 88), {
        x: p.marginX,
        y: topY,
        size: 7.6,
        font: ctx.sans,
        color: COLOR_MUTED,
      });

      const rightTag = isKeyPage
        ? "ANSWER KEY"
        : `Full Marks: ${paper.totalMarks}`;
      const rw = ctx.sansBold.widthOfTextAtSize(rightTag, 7.6);
      page.drawText(rightTag, {
        x: PAGE_W - p.marginX - rw,
        y: topY,
        size: 7.6,
        font: ctx.sansBold,
        color: isKeyPage ? COLOR_ANS_INK : COLOR_ACCENT,
      });

      page.drawLine({
        start: { x: p.marginX, y: topY - 4 },
        end: { x: PAGE_W - p.marginX, y: topY - 4 },
        thickness: 0.45,
        color: COLOR_LINE,
      });
    }

    const footY = 20;
    page.drawLine({
      start: { x: p.marginX, y: footY + 10 },
      end: { x: PAGE_W - p.marginX, y: footY + 10 },
      thickness: 0.45,
      color: COLOR_LINE,
    });

    page.drawText("Lexicon Examination Paper", {
      x: p.marginX,
      y: footY,
      size: 7.6,
      font: ctx.sans,
      color: COLOR_MUTED,
    });

    const pageStr = `Page ${pageNum} of ${total}`;
    const pw = ctx.sansBold.widthOfTextAtSize(pageStr, 7.8);
    page.drawText(pageStr, {
      x: (PAGE_W - pw) / 2,
      y: footY,
      size: 7.8,
      font: ctx.sansBold,
      color: COLOR_BODY,
    });

    const rightEdition = isKeyPage ? "Teacher Copy" : "Student Copy";
    const rew = ctx.sans.widthOfTextAtSize(rightEdition, 7.6);
    page.drawText(rightEdition, {
      x: PAGE_W - p.marginX - rew,
      y: footY,
      size: 7.6,
      font: ctx.sans,
      color: COLOR_MUTED,
    });
  });
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

async function renderWithPreset(
  paper: PdfPaperInput,
  preset: DensityPreset,
  mode: PdfExportMode,
  includeStudentHeader: boolean
): Promise<{
  bytes: Uint8Array;
  studentPages: number;
  totalPages: number;
}> {
  const doc = await PDFDocument.create();
  doc.setTitle(sanitizeWinAnsi(paper.title || "English Examination Paper"));
  doc.setAuthor("Lexicon");
  doc.setSubject(
    sanitizeWinAnsi(`Class ${paper.classLevel} English Question Paper`)
  );
  doc.setCreator("Lexicon AI Question Paper Studio");

  const [times, timesBold, timesItalic, sans, sansBold] = await Promise.all([
    doc.embedFont(StandardFonts.TimesRoman),
    doc.embedFont(StandardFonts.TimesRomanBold),
    doc.embedFont(StandardFonts.TimesRomanItalic),
    doc.embedFont(StandardFonts.Helvetica),
    doc.embedFont(StandardFonts.HelveticaBold),
  ]);

  // Register @pdf-lib/fontkit + embed bundled NotoSansBengali Regular/Bold when available
  let bengali: PDFFont | undefined;
  let bengaliBold: PDFFont | undefined;
  const fontkit = loadOptionalFontkit();
  const bnAssets = loadBundledBengaliFonts();
  if (fontkit && bnAssets) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      doc.registerFontkit(fontkit as any);
      [bengali, bengaliBold] = await Promise.all([
        doc.embedFont(bnAssets.regular, { subset: true }),
        doc.embedFont(bnAssets.bold, { subset: true }),
      ]);
    } catch (err) {
      console.warn("[TestPaperPDF] Bengali font embed fallback:", err);
      bengali = undefined;
      bengaliBold = undefined;
    }
  }

  const contentW = PAGE_W - preset.marginX * 2;
  const ctx: PdfContext = {
    doc,
    page: doc.addPage([PAGE_W, PAGE_H]),
    y: PAGE_H - preset.marginTop,
    p: preset,
    contentW,
    qTextMaxW: contentW - MARKS_COL_W - 10,
    times,
    timesBold,
    timesItalic,
    sans,
    sansBold,
    bengali,
    bengaliBold,
  };

  let keyStartPageIdx: number | null = null;
  let studentPages = 0;

  if (mode === "student") {
    drawExamHeader(ctx, paper, {
      isAnswerKey: false,
      includeStudentHeader,
    });
    renderPaperBody(ctx, paper, false);
    studentPages = doc.getPageCount();
  } else if (mode === "key") {
    drawExamHeader(ctx, paper, {
      isAnswerKey: true,
      includeStudentHeader: false,
    });
    renderPaperBody(ctx, paper, true);
    studentPages = doc.getPageCount();
  } else {
    drawExamHeader(ctx, paper, {
      isAnswerKey: false,
      includeStudentHeader,
    });
    renderPaperBody(ctx, paper, false);
    studentPages = doc.getPageCount();

    addFreshPage(ctx);
    keyStartPageIdx = doc.getPageCount() - 1;
    drawExamHeader(ctx, paper, {
      isAnswerKey: true,
      includeStudentHeader: false,
    });
    renderPaperBody(ctx, paper, true);
  }

  stampRunningHeadersAndFooters(ctx, paper, mode, keyStartPageIdx);

  const bytes = await doc.save();
  return {
    bytes,
    studentPages,
    totalPages: doc.getPageCount(),
  };
}

export function buildPdfFilename(
  paper: PdfPaperInput,
  mode: PdfExportMode
): string {
  const safeTitle = (paper.title || `Class-${paper.classLevel}-English-Paper`)
    .replace(/[^a-zA-Z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 60);
  const suffix =
    mode === "key"
      ? "Answer-Key"
      : mode === "combined"
        ? "Paper-and-Key"
        : "Question-Paper";
  return `${safeTitle || "Question-Paper"}-${suffix}.pdf`;
}

/**
 * Generates a crisp, selectable-text A4 PDF that automatically adapts typography
 * density so the Student Question Paper fits cleanly within `targetPages` (default 4).
 */
export async function buildTestPaperPdf(
  paper: PdfPaperInput,
  options: BuildPaperPdfOptions = {}
): Promise<Uint8Array> {
  const mode: PdfExportMode = options.mode ?? "student";
  const includeStudentHeader = options.includeStudentHeader ?? true;
  // Default to 4-page precision fit for Student Copy (and Student section of Combined Pack)
  const targetPages =
    options.targetPages !== undefined
      ? options.targetPages
      : mode === "key"
        ? 0
        : 4;

  // If no page target is enforced (e.g. standalone Teacher Answer Key), use crisp Balanced preset
  if (targetPages <= 0) {
    const res = await renderWithPreset(
      paper,
      DENSITY_PRESETS[0],
      mode,
      includeStudentHeader
    );
    return res.bytes;
  }

  // Try presets from most spacious -> tightest until student copy fits <= targetPages
  let bestResult: { bytes: Uint8Array; studentPages: number } | null = null;

  for (const preset of DENSITY_PRESETS) {
    const attempt = await renderWithPreset(
      paper,
      preset,
      mode,
      includeStudentHeader
    );
    bestResult = attempt;
    if (attempt.studentPages <= targetPages) {
      return attempt.bytes;
    }
  }

  return bestResult!.bytes;
}
