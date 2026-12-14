import { describe, expect, it } from "vitest";

import {
  buildSpacedRepetitionQueue,
  type ReviewAttempt,
} from "./spaced-repetition";

const now = new Date("2026-12-14T12:00:00Z");

function attempt(
  questionId: string,
  daysAgo: number,
  overrides: Partial<ReviewAttempt> = {},
): ReviewAttempt {
  return {
    questionId,
    skillCode: "fractions",
    submittedAt: new Date(now.getTime() - daysAgo * 86_400_000),
    correct: true,
    confidence: null,
    ...overrides,
  };
}

describe("buildSpacedRepetitionQueue", () => {
  it("returns an empty queue with no past evidence", () => {
    expect(
      buildSpacedRepetitionQueue({ attempts: [attempt("future", -1)], now }),
    ).toEqual({ dueItems: [], dueQuestionIds: [], dueSkills: [] });
  });

  it("includes review at the exact due time", () => {
    const result = buildSpacedRepetitionQueue({
      attempts: [attempt("due", 1), attempt("too-soon", 0.99)],
      now,
    });

    expect(result.dueQuestionIds).toEqual(["due"]);
    expect(result.dueItems[0]).toMatchObject({
      box: 1,
      ease: 1,
      nextReviewAt: now,
    });
  });

  it("uses confidence and consecutive correct answers to extend the interval", () => {
    const result = buildSpacedRepetitionQueue({
      attempts: [
        attempt("low", 1, { confidence: 1 }),
        attempt("high", 1, { confidence: 5 }),
        attempt("streak", 1),
        attempt("streak", 4),
      ],
      now,
    });

    expect(result.dueQuestionIds).toEqual(["low"]);
    expect(result.dueItems[0].reason).toContain("low confidence");
  });

  it("resets a correct streak on a miss and schedules the miss immediately", () => {
    const attempts = [
      attempt("missed", 3),
      attempt("missed", 2),
      attempt("missed", 0, { correct: false, confidence: 5 }),
    ];

    expect(
      buildSpacedRepetitionQueue({ attempts, now }).dueItems[0],
    ).toMatchObject({
      box: 0,
      correctStreak: 0,
      recentlyMissed: true,
      nextReviewAt: now,
    });
  });

  it("prioritizes recent misses, deduplicates skills, and sorts ties consistently", () => {
    const attempts = [
      attempt("b", 1, { correct: false }),
      attempt("a", 1, { correct: false }),
      attempt("overdue", 8, { skillCode: "algebra" }),
      attempt("recovered", 0, { correct: true }),
      attempt("recovered", 1, { correct: false }),
    ];
    const result = buildSpacedRepetitionQueue({ attempts, now });

    expect(result.dueQuestionIds).toEqual(["a", "b", "overdue"]);
    expect(result.dueSkills).toEqual([
      { skillCode: "fractions", reason: "Missed within the last week." },
      { skillCode: "algebra", reason: "The scheduled review is due." },
    ]);
    expect(
      buildSpacedRepetitionQueue({ attempts: [...attempts].reverse(), now }),
    ).toEqual(result);
  });
});
