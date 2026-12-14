import { describe, expect, it } from "vitest";

import { validateQuestionContent } from "@/lib/questions/validation";

import { generateReadingVariants } from "./reading-variant-templates";

describe("reading-variant-templates", () => {
  it("generates at least 220 valid Reading passage items covering all 9 Reading leaf skills", () => {
    const items = generateReadingVariants();
    expect(items.length).toBeGreaterThanOrEqual(220);
    expect(new Set(items.map((item) => item.skillCode)).size).toBe(9);
    for (const item of items) {
      expect(item.content.stimulus?.type).toBe("passage");
      expect(validateQuestionContent(item.content).valid, item.slug).toBe(true);
    }
  });
});
