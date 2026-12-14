import { describe, expect, it } from "vitest";

import { stimulusSchema } from "./contracts";

const graph = {
  type: "graph" as const,
  accessibleDescription: "A bar graph compares four categories.",
  data: {
    kind: "bar" as const,
    title: "Visits by day",
    xAxisLabel: "Category",
    yAxisLabel: "Count",
    bars: [
      { label: "A", value: 4 },
      { label: "B", value: 9 },
    ],
  },
};

describe("question stimulus contract", () => {
  it("accepts bounded, structured bar-graph data", () => {
    expect(stimulusSchema.safeParse(graph).success).toBe(true);
  });

  it("rejects duplicate bar labels and unstructured graph payloads", () => {
    expect(
      stimulusSchema.safeParse({
        ...graph,
        data: {
          ...graph.data,
          bars: [
            { label: "Same", value: 4 },
            { label: "same", value: 9 },
          ],
        },
      }).success,
    ).toBe(false);
    expect(
      stimulusSchema.safeParse({
        type: "graph",
        accessibleDescription: "An unspecified graph.",
        data: { arbitrary: true },
      }).success,
    ).toBe(false);
  });

  it("accepts passage, diagram_figure, and inline_text_edit stimuli", () => {
    expect(
      stimulusSchema.safeParse({
        type: "passage",
        title: "Clinical Hand Hygiene",
        genre: "Informational",
        paragraphs: [{ id: "p1", label: "1", text: "Wash hands before care." }],
        highlightedSpans: [{ paragraphId: "p1", quote: "Wash hands" }],
      }).success,
    ).toBe(true);

    expect(
      stimulusSchema.safeParse({
        type: "diagram_figure",
        title: "Cardiac Valves",
        kind: "anatomy",
        accessibleDescription:
          "Four heart valves directing one-way blood flow.",
        labels: [
          {
            id: "v1",
            text: "Mitral valve",
            detail: "Left atrium to ventricle",
          },
        ],
      }).success,
    ).toBe(true);

    expect(
      stimulusSchema.safeParse({
        type: "inline_text_edit",
        contextBefore: "Each of the nurses ",
        underlinedSpan: "were assigned",
        contextAfter: " to a ward.",
      }).success,
    ).toBe(true);
  });
});
