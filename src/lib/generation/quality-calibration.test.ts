import { describe, expect, it } from "vitest";

import {
  calibrateQuestionBank,
  calibrateQuestionVersion,
} from "./quality-calibration";

describe("quality-calibration", () => {
  it("computes pValue, discrimination index, and flags negative discrimination or dominant distractors", () => {
    const summary = calibrateQuestionVersion({
      questionVersionId: "qv-bad-1",
      correctChoiceId: "c",
      reportCount: 2,
      attempts: [
        {
          learnerOverallAccuracy: 0.92,
          correct: false,
          selectedChoiceId: "a",
          elapsedMilliseconds: 35_000,
        },
        {
          learnerOverallAccuracy: 0.88,
          correct: false,
          selectedChoiceId: "a",
          elapsedMilliseconds: 40_000,
        },
        {
          learnerOverallAccuracy: 0.81,
          correct: false,
          selectedChoiceId: "a",
          elapsedMilliseconds: 45_000,
        },
        {
          learnerOverallAccuracy: 0.6,
          correct: true,
          selectedChoiceId: "c",
          elapsedMilliseconds: 50_000,
        },
        {
          learnerOverallAccuracy: 0.55,
          correct: false,
          selectedChoiceId: "a",
          elapsedMilliseconds: 55_000,
        },
        {
          learnerOverallAccuracy: 0.4,
          correct: true,
          selectedChoiceId: "c",
          elapsedMilliseconds: 60_000,
        },
        {
          learnerOverallAccuracy: 0.3,
          correct: true,
          selectedChoiceId: "c",
          elapsedMilliseconds: 65_000,
        },
        {
          learnerOverallAccuracy: 0.22,
          correct: true,
          selectedChoiceId: "c",
          elapsedMilliseconds: 70_000,
        },
      ],
    });

    expect(summary.pValue).toBe(0.5);
    expect(summary.discriminationIndex).toBeLessThan(0);
    expect(summary.medianElapsedMs).toBe(52_500);
    expect(summary.flags.map((flag) => flag.code)).toEqual(
      expect.arrayContaining(["NEGATIVE_DISCRIMINATION", "HIGH_REPORT_RATE"]),
    );
  });

  it("flags distractors chosen more often than the keyed answer and sorts critical items first", () => {
    const ranked = calibrateQuestionBank([
      {
        questionVersionId: "qv-healthy",
        correctChoiceId: "b",
        attempts: Array.from({ length: 8 }, (_, idx) => ({
          learnerOverallAccuracy: idx < 4 ? 0.85 : 0.35,
          correct: idx < 5,
          selectedChoiceId: idx < 5 ? "b" : "a",
          elapsedMilliseconds: 40_000,
        })),
      },
      {
        questionVersionId: "qv-miskeyed",
        correctChoiceId: "c",
        attempts: Array.from({ length: 6 }, (_, idx) => ({
          learnerOverallAccuracy: 0.6,
          correct: idx === 0,
          selectedChoiceId: idx === 0 ? "c" : "a",
          elapsedMilliseconds: 30_000,
        })),
      },
    ]);

    expect(ranked[0]?.questionVersionId).toBe("qv-miskeyed");
    expect(ranked[0]?.flags.map((flag) => flag.code)).toContain(
      "DISTRACTOR_OUTPERFORMS_KEY",
    );
    expect(ranked[1]?.flags).toEqual([]);
  });
});
