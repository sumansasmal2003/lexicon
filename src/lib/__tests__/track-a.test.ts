import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  computeWordDiff,
  evaluateDictation,
  evaluateTranslationOffline,
} from "../text-diff";
import {
  resolveChapterForIssue,
  runLocalGrammarHeuristic,
} from "../checker-rules";
import { TRANSLATION_ITEMS } from "../translation-data";
import { DICTATION_ITEMS } from "../dictation-data";
import { CURRICULUM_STAGES } from "../../curriculum/meta";

describe("Track A: Sentence Checker, Word Diff, Translation & Dictation", () => {
  it("computes accurate word-level diffs between original and revised text", () => {
    const diff = computeWordDiff(
      "I didn't went to school",
      "I didn't go to school"
    );
    assert.ok(diff.some((t) => t.type === "remove" && t.text === "went"));
    assert.ok(diff.some((t) => t.type === "add" && t.text === "go"));
    assert.ok(diff.some((t) => t.type === "equal" && t.text === "school"));
  });

  it("detects common exam-trap errors locally and maps them to real Lexicon chapters", () => {
    const res = runLocalGrammarHeuristic(
      "Yesterday I didn't went because we discussed about an university exam."
    );
    assert.equal(res.isCorrect, false);
    assert.ok(res.issues.length >= 3);
    assert.ok(res.correctedText.includes("didn't go"));
    assert.ok(res.correctedText.includes("discussed a university"));
    for (const issue of res.issues) {
      assert.ok(issue.chapter.href.startsWith("/lessons/stage-"));
    }

    const ch = resolveChapterForIssue("Subject-Verb Agreement");
    assert.equal(ch.number, "24");
  });

  it("evaluates dictation word-by-word with punctuation awareness", () => {
    const exact = evaluateDictation(
      "Their teacher left their notebooks over there.",
      "Their teacher left their notebooks over there."
    );
    assert.equal(exact.accuracyPct, 100);
    assert.equal(exact.punctuationMatch, true);

    const partial = evaluateDictation(
      "Their teacher left their notebooks over there.",
      "There teacher left their notebooks over their"
    );
    assert.ok(partial.accuracyPct < 100 && partial.accuracyPct > 50);
    assert.equal(partial.punctuationMatch, false);
    assert.ok(partial.items.some((it) => it.status === "wrong"));
  });

  it("scores offline BN->EN translations against models and key concepts", () => {
    const item = TRANSLATION_ITEMS[0];
    const good = evaluateTranslationOffline(
      "It has been raining heavily since morning.",
      [item.modelAnswer, ...item.alternatives],
      item.keywords
    );
    assert.ok(good.scorePct >= 90);
    assert.equal(good.missingKeywords.length, 0);

    const weak = evaluateTranslationOffline(
      "Rain today.",
      [item.modelAnswer, ...item.alternatives],
      item.keywords
    );
    assert.ok(weak.scorePct < 50);
    assert.ok(weak.missingKeywords.length > 0);
  });

  it("has 24 valid translation items (with real Lexicon chapter hrefs) & 24 dictation items", () => {
    assert.equal(TRANSLATION_ITEMS.length, 24);
    assert.equal(DICTATION_ITEMS.length, 24);

    const validHrefs = new Set<string>();
    for (const st of CURRICULUM_STAGES) {
      for (const l of st.lessons) {
        validHrefs.add(`/lessons/${l.stage}/${l.slug}`);
      }
    }

    for (const item of TRANSLATION_ITEMS) {
      assert.ok(
        validHrefs.has(item.chapterHref),
        `Invalid chapterHref in ${item.id}: ${item.chapterHref}`
      );
      assert.ok(item.bengali.length > 5);
      assert.ok(item.modelAnswer.length > 5);
    }

    for (const d of DICTATION_ITEMS) {
      assert.ok(d.text.length > 10);
      assert.ok(d.bn.length > 5);
    }
  });
});
