import { describe, expect, it } from "vitest";

import {
  validateMathVerification,
  validateQuestionContent,
} from "@/lib/questions/validation";

import { generateScienceVariants } from "./science-variant-templates";

describe("science-variant-templates", () => {
  it("generates at least 260 valid Science items covering all 12 Science leaf skills", () => {
    const items = generateScienceVariants();
    expect(items.length).toBeGreaterThanOrEqual(260);
    expect(new Set(items.map((item) => item.skillCode)).size).toBe(12);
    for (const item of items) {
      expect(validateQuestionContent(item.content).valid, item.slug).toBe(true);
      if (item.verificationSpec) {
        expect(
          validateMathVerification(item.content, item.verificationSpec).valid,
          item.slug,
        ).toBe(true);
      }
    }
  });
});
