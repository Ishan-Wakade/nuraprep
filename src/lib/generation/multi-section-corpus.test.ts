import { describe, expect, it } from "vitest";

import reviewed from "@/content/reviewed-math-bank.json";
import {
  validateMisconceptionRules,
  validateQuestionContent,
} from "@/lib/questions/validation";
import { TEAS7_SECTION_BLUEPRINTS } from "@/lib/taxonomy/teas7-sections";
import {
  auditMultiSectionCorpus,
  generateMultiSectionCorpus,
} from "./multi-section-corpus";

describe("governed TEAS 7 corpus", () => {
  const bank = generateMultiSectionCorpus();

  it("contains the unchanged reviewed Math foundation and all 42 blueprint skills", () => {
    expect(bank.length).toBeGreaterThanOrEqual(1650);
    const math = bank.filter((q) => q.section === "MATH");
    expect(math).toHaveLength(470);
    expect(math.slice(0, 38).map((q) => q.content)).toEqual(
      reviewed.questions.map((q) => q.content),
    );
    expect(
      bank.filter((q) => q.section === "SCIENCE").length,
    ).toBeGreaterThanOrEqual(450);
    expect(
      bank.filter((q) => q.section === "READING").length,
    ).toBeGreaterThanOrEqual(350);
    expect(
      bank.filter((q) => q.section === "ENGLISH_LANGUAGE_USAGE").length,
    ).toBeGreaterThanOrEqual(380);
    for (const q of bank.filter((item) => item.section !== "MATH")) {
      expect(q.tutorGuidance, q.slug).not.toBeNull();
    }
    for (const spec of Object.values(TEAS7_SECTION_BLUEPRINTS)) {
      expect(
        new Set(
          bank
            .filter((q) => q.section === spec.section)
            .map((q) => q.skillCode),
        ),
      ).toEqual(new Set(spec.skills.map((s) => s.code)));
    }
    expect(new Set(bank.map((q) => q.skillCode)).size).toBe(42);
  });

  it("reproduces stable IDs and rejects duplicate identities and normalized prompts", () => {
    const identities = bank.map(({ questionId, versionId, slug }) => [
      questionId,
      versionId,
      slug,
    ]);
    expect(
      generateMultiSectionCorpus().map(({ questionId, versionId, slug }) => [
        questionId,
        versionId,
        slug,
      ]),
    ).toEqual(identities);
    for (const i of [0, 1, 2])
      expect(new Set(identities.map((ids) => ids[i])).size).toBe(bank.length);
    expect(
      new Set(
        bank.map((q) =>
          q.content.prompt
            .normalize("NFKC")
            .toLowerCase()
            .trim()
            .replace(/\s+/g, " "),
        ),
      ).size,
    ).toBe(bank.length);
    const first = bank[0];
    const copy = {
      ...first,
      content: {
        ...first.content,
        prompt: "  " + first.content.prompt.toUpperCase() + "  ",
      },
    };
    const { errors } = auditMultiSectionCorpus([first, copy]);
    for (const error of [
      "duplicate UUID",
      "duplicate slug",
      "duplicate prompt",
    ])
      expect(errors.some((message) => message.includes(error))).toBe(true);
  });

  it("passes every content, misconception and calculation check", () => {
    const report = auditMultiSectionCorpus(bank);
    expect(report.errors).toEqual([]);
    expect(report.valid).toBe(true);
    for (const q of bank) {
      expect(validateQuestionContent(q.content).valid, q.slug).toBe(true);
      expect(
        validateMisconceptionRules(
          q.content,
          q.commonMisconceptions,
          q.misconceptionRules,
        ),
        q.slug,
      ).toEqual([]);
      if (q.section !== "MATH")
        expect(["NOT_ALLOWED", "NOT_NEEDED"]).toContain(q.calculatorPolicy);
      if (q.content.questionType === "NUMERIC") {
        expect(q.content.choices).toBeUndefined();
        expect(q.content.distractorRationales).toEqual({});
      }
    }
  });
});
