import { describe, expect, it } from "vitest";

import {
  timedTestCounts,
  learnerQuestionReportSchema,
  practiceSessionFiltersSchema,
} from "./contracts";

describe("practiceSessionFiltersSchema", () => {
  it("validates section choices and keeps full mocks separate", () => {
    for (const section of [
      "MATH",
      "READING",
      "SCIENCE",
      "ENGLISH_LANGUAGE_USAGE",
    ]) {
      expect(practiceSessionFiltersSchema.parse({ section }).section).toBe(
        section,
      );
    }
    expect(
      practiceSessionFiltersSchema.safeParse({ section: "OTHER" }).success,
    ).toBe(false);
    expect(
      practiceSessionFiltersSchema.safeParse({
        section: "SCIENCE",
        fullMock: true,
      }).success,
    ).toBe(false);
  });
  it("stores full mock totals separately from the legacy section count", () => {
    expect(timedTestCounts()).toEqual({
      questionCount: 170,
      requestedQuestionCount: 50,
    });
    expect(timedTestCounts("MATH")).toEqual({
      questionCount: 38,
      requestedQuestionCount: 38,
    });
    const mock = { fullMock: true, timingMode: "TIMED", questionCount: 170 };
    expect(practiceSessionFiltersSchema.parse(mock)).toMatchObject(mock);
    expect(
      practiceSessionFiltersSchema.safeParse({ ...mock, questionCount: 50 })
        .success,
    ).toBe(false);
    expect(
      practiceSessionFiltersSchema.safeParse({ ...mock, section: "MATH" })
        .success,
    ).toBe(false);
  });
  it("applies conservative defaults", () => {
    expect(practiceSessionFiltersSchema.parse({})).toEqual({
      questionCount: 5,
      timingMode: "UNTIMED",
      newOnly: false,
      missedOnly: false,
    });
  });

  it("rejects contradictory history filters", () => {
    const result = practiceSessionFiltersSchema.safeParse({
      newOnly: true,
      missedOnly: true,
    });

    expect(result.success).toBe(false);
  });

  it("bounds the requested session size", () => {
    expect(
      practiceSessionFiltersSchema.safeParse({ questionCount: 21 }).success,
    ).toBe(false);
  });
});

describe("learnerQuestionReportSchema", () => {
  const validReport = {
    questionVersionId: "14000000-0000-4000-8000-000000000001",
    attemptId: "15000000-0000-4000-8000-000000000001",
    category: "AMBIGUITY",
    details: "Two phrases could reasonably imply different operations.",
  };

  it("accepts a version-linked report with actionable detail", () => {
    expect(learnerQuestionReportSchema.parse(validReport)).toEqual(validReport);
  });

  it("rejects categories and comments outside the learner contract", () => {
    expect(
      learnerQuestionReportSchema.safeParse({
        ...validReport,
        category: "ORIGINALITY",
        details: "Too short",
      }).success,
    ).toBe(false);
  });
});
