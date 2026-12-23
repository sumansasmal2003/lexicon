import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  computeNextSm2,
  formatDueStatus,
  isMistakeDue,
  type MistakeRecord,
} from "../mistake-store";

const BASE_RECORD: MistakeRecord = {
  questionId: "q-test-1",
  lessonKey: "stage-1/articles",
  wrongCount: 1,
  clearStreak: 0,
  lastPickedIndex: 2,
  lastMissedAt: 1_700_000_000_000,
  source: "drill",
  easeFactor: 2.5,
  intervalDays: 0,
  repetitions: 0,
  dueAt: 1_700_000_000_000,
};

describe("SM-2 Spaced Repetition Engine", () => {
  it("resets repetitions and keeps item due immediately on Again (quality 1)", () => {
    const now = 1_700_050_000_000;
    const res = computeNextSm2(BASE_RECORD, 1, now);
    assert.equal(res.repetitions, 0);
    assert.equal(res.intervalDays, 0);
    assert.equal(res.dueAt, now);
    assert.ok(res.easeFactor >= 1.3 && res.easeFactor < 2.5);
  });

  it("grows intervals progressively on Good (quality 4) recalls", () => {
    const now = 1_700_000_000_000;
    const r1 = computeNextSm2(BASE_RECORD, 4, now);
    assert.equal(r1.repetitions, 1);
    assert.equal(r1.intervalDays, 1);

    const r2 = computeNextSm2({ ...BASE_RECORD, ...r1 }, 4, r1.dueAt);
    assert.equal(r2.repetitions, 2);
    assert.equal(r2.intervalDays, 6);

    const r3 = computeNextSm2({ ...BASE_RECORD, ...r2 }, 4, r2.dueAt);
    assert.equal(r3.repetitions, 3);
    assert.ok(r3.intervalDays >= 14);
  });

  it("never drops easeFactor below the 1.3 SM-2 floor", () => {
    let cur = { ...BASE_RECORD, easeFactor: 1.35 };
    for (let i = 0; i < 6; i++) {
      const next = computeNextSm2(cur, 1, 1_700_000_000_000);
      assert.ok(next.easeFactor >= 1.3);
      cur = { ...cur, ...next };
    }
    assert.equal(cur.easeFactor, 1.3);
  });

  it("correctly evaluates due status and bilingual labels", () => {
    const now = 1_700_000_000_000;
    assert.equal(isMistakeDue(BASE_RECORD, now), true);
    assert.equal(formatDueStatus(BASE_RECORD, "en", now).isDue, true);

    const futureRec: MistakeRecord = {
      ...BASE_RECORD,
      dueAt: now + 3 * 24 * 60 * 60 * 1000,
    };
    assert.equal(isMistakeDue(futureRec, now), false);
    assert.equal(formatDueStatus(futureRec, "en", now).label, "In 3d");
    assert.equal(formatDueStatus(futureRec, "bn", now).label, "3 দিন পর");
  });
});
