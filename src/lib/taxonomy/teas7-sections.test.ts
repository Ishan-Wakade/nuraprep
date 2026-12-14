import { describe, expect, it } from "vitest";

import {
  FULL_TEAS7_DURATION_MINUTES,
  FULL_TEAS7_MOCK_BLUEPRINT,
  FULL_TEAS7_TOTAL_QUESTIONS,
  TEAS7_SECTION_BLUEPRINTS,
} from "./teas7-sections";

describe("teas7-sections", () => {
  it("matches the official TEAS Version 7 section order, totals, and calculator rule", () => {
    expect(FULL_TEAS7_MOCK_BLUEPRINT.map((spec) => spec.section)).toEqual([
      "READING",
      "MATH",
      "SCIENCE",
      "ENGLISH_LANGUAGE_USAGE",
    ]);
    expect(FULL_TEAS7_TOTAL_QUESTIONS).toBe(170);
    expect(FULL_TEAS7_DURATION_MINUTES).toBe(209);
    expect(TEAS7_SECTION_BLUEPRINTS.MATH.calculatorAllowed).toBe(true);
    expect(TEAS7_SECTION_BLUEPRINTS.READING.calculatorAllowed).toBe(false);
    expect(TEAS7_SECTION_BLUEPRINTS.SCIENCE.calculatorAllowed).toBe(false);
    expect(
      TEAS7_SECTION_BLUEPRINTS.ENGLISH_LANGUAGE_USAGE.calculatorAllowed,
    ).toBe(false);
  });

  it("keeps domain scored totals, specification IDs, and skill codes unique and consistent", () => {
    const allIds = new Set<string>();
    const allCodes = new Set<string>();

    for (const spec of FULL_TEAS7_MOCK_BLUEPRINT) {
      expect(spec.scoredQuestions + spec.unscoredQuestions).toBe(
        spec.totalQuestions,
      );
      expect(
        spec.domains.reduce((sum, domain) => sum + domain.scoredQuestions, 0),
      ).toBe(spec.scoredQuestions);
      expect(allIds.has(spec.specificationId)).toBe(false);
      allIds.add(spec.specificationId);

      const domainIds = new Set<string>();
      for (const domain of spec.domains) {
        expect(allIds.has(domain.id)).toBe(false);
        expect(allCodes.has(domain.code)).toBe(false);
        allIds.add(domain.id);
        allCodes.add(domain.code);
        domainIds.add(domain.id);
      }

      for (const skill of spec.skills) {
        expect(domainIds.has(skill.parentSkillId)).toBe(true);
        expect(allIds.has(skill.id)).toBe(false);
        expect(allCodes.has(skill.code)).toBe(false);
        allIds.add(skill.id);
        allCodes.add(skill.code);
      }
    }
  });
});
