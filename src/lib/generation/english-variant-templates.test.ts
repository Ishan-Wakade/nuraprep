import { describe, expect, it } from "vitest";

import { validateQuestionContent } from "@/lib/questions/validation";

import { generateEnglishVariants } from "./english-variant-templates";

describe("english-variant-templates", () => {
  it("generates at least 250 valid English inline-edit items covering all 9 English leaf skills", () => {
    const items = generateEnglishVariants();
    expect(items.length).toBeGreaterThanOrEqual(250);
    expect(new Set(items.map((item) => item.skillCode)).size).toBe(9);
    for (const item of items) {
      expect(item.content.stimulus?.type).toBe("inline_text_edit");
      expect(validateQuestionContent(item.content).valid, item.slug).toBe(true);
    }
  });
});
