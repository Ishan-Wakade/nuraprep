import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { QuestionStimulus } from "./question-stimulus";

afterEach(cleanup);

describe("QuestionStimulus", () => {
  it("renders a semantic data table", () => {
    render(
      <QuestionStimulus
        stimulus={{
          type: "table",
          caption: "Clinic appointments",
          columns: ["Day", "Appointments"],
          rows: [
            ["Monday", "12"],
            ["Tuesday", "15"],
          ],
        }}
      />,
    );

    expect(
      screen.getByRole("table", { name: "Clinic appointments" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("columnheader", { name: "Day" })).toHaveAttribute(
      "scope",
      "col",
    );
  });

  it("renders a responsive SVG bar graph and an exact table alternative", () => {
    const { container } = render(
      <QuestionStimulus
        stimulus={{
          type: "graph",
          accessibleDescription:
            "A bar graph shows 12 visits on Monday and 18 on Tuesday.",
          data: {
            kind: "bar",
            title: "Visits by day",
            xAxisLabel: "Day",
            yAxisLabel: "Visits",
            bars: [
              { label: "Monday", value: 12 },
              { label: "Tuesday", value: 18 },
            ],
          },
        }}
      />,
    );

    expect(
      screen.getByRole("img", {
        name: "A bar graph shows 12 visits on Monday and 18 on Tuesday.",
      }),
    ).toBeInTheDocument();
    expect(container.querySelectorAll("svg rect")).toHaveLength(2);
    expect(screen.getByText("20")).toBeInTheDocument();
    expect(screen.queryByText("12.5")).not.toBeInTheDocument();
    expect(screen.getByText("View graph data as a table")).toBeInTheDocument();
    const tableAlternative = screen
      .getByText("View graph data as a table")
      .closest("details");
    expect(tableAlternative).not.toBeNull();
    expect(
      within(tableAlternative as HTMLElement).getByRole("cell", {
        name: "Tuesday",
      }),
    ).toBeInTheDocument();
  });

  it("renders a labeled, collapsible passage with paragraph-specific highlights", () => {
    const literalMarkup = '<img src="x" onerror="alert(1)">';
    render(
      <QuestionStimulus
        stimulus={{
          type: "passage",
          title: "A garden for everyone",
          genre: "Informational",
          paragraphs: [
            {
              id: "p1",
              label: "Opening",
              text: `The garden opened. ${literalMarkup}`,
            },
            { id: "p2", text: "The garden closed." },
          ],
          highlightedSpans: [
            { paragraphId: "p1", quote: "garden" },
            { paragraphId: "p1", quote: literalMarkup },
            { paragraphId: "p2", quote: "absent quote" },
          ],
          authorNote: "Adapted for the local newsletter.",
        }}
      />,
    );

    const passage = screen.getByRole("article", {
      name: "A garden for everyone",
    });
    expect(passage.querySelector("details")).toHaveAttribute("open");
    expect(passage.querySelector("summary")).toHaveTextContent(
      "A garden for everyone",
    );
    expect(within(passage).getByText("Informational")).toBeInTheDocument();
    expect(within(passage).getByText("Opening").closest("p")).toHaveTextContent(
      `The garden opened. ${literalMarkup}`,
    );
    expect(within(passage).getByText("2.").closest("p")).toHaveTextContent(
      "The garden closed.",
    );
    expect(
      Array.from(passage.querySelectorAll("mark"), (mark) => mark.textContent),
    ).toEqual(["garden", literalMarkup]);
    expect(passage.querySelector("img")).toBeNull();
    expect(
      within(passage).getByText(/adapted for the local newsletter/i),
    ).toBeInTheDocument();
  });

  it("toggles passage text size between small, default, and large", () => {
    render(
      <QuestionStimulus
        stimulus={{
          type: "passage",
          title: "Cellular respiration",
          genre: "Science",
          paragraphs: [{ id: "p1", text: "Cells convert glucose into ATP." }],
        }}
      />,
    );

    const body = screen.getByTestId("passage-body");
    const smallBtn = screen.getByRole("button", { name: "Small passage text" });
    const defaultBtn = screen.getByRole("button", {
      name: "Default passage text",
    });
    const largeBtn = screen.getByRole("button", { name: "Large passage text" });

    expect(defaultBtn).toHaveAttribute("aria-pressed", "true");
    expect(body).toHaveClass("text-base", "leading-7");

    fireEvent.click(smallBtn);
    expect(smallBtn).toHaveAttribute("aria-pressed", "true");
    expect(defaultBtn).toHaveAttribute("aria-pressed", "false");
    expect(body).toHaveClass("text-sm", "leading-6");

    fireEvent.click(largeBtn);
    expect(largeBtn).toHaveAttribute("aria-pressed", "true");
    expect(smallBtn).toHaveAttribute("aria-pressed", "false");
    expect(body).toHaveClass("text-lg", "leading-8");

    fireEvent.click(defaultBtn);
    expect(defaultBtn).toHaveAttribute("aria-pressed", "true");
    expect(body).toHaveClass("text-base", "leading-7");
  });

  it("renders a named diagram figure with a description, callouts and row headers", () => {
    render(
      <QuestionStimulus
        stimulus={{
          type: "diagram_figure",
          title: "A plant cell",
          kind: "anatomy",
          accessibleDescription:
            "Two labels point to structures in a plant cell.",
          labels: [
            { id: "a", text: "Cell wall", detail: "The outer rigid layer." },
            { id: "b", text: "Nucleus" },
          ],
          rows: [{ key: "Specimen", value: "Onion" }],
        }}
      />,
    );

    const figure = screen.getByRole("figure", { name: "A plant cell" });
    expect(figure).toHaveAccessibleDescription(
      "Two labels point to structures in a plant cell.",
    );
    expect(within(figure).getByText("Anatomy")).toBeInTheDocument();
    expect(within(figure).getAllByRole("listitem")).toHaveLength(2);
    expect(
      within(figure).getByText("Cell wall").closest("li"),
    ).toHaveTextContent("The outer rigid layer.");
    const table = within(figure).getByRole("table", {
      name: "A plant cell data",
    });
    expect(
      within(table).getByRole("rowheader", { name: "Specimen" }),
    ).toHaveAttribute("scope", "row");
    expect(
      within(table).getByRole("cell", { name: "Onion" }),
    ).toBeInTheDocument();
  });

  it("renders the sentence excerpt in order with an underlined edit and an assistive hint", () => {
    render(
      <QuestionStimulus
        stimulus={{
          type: "inline_text_edit",
          sentenceLabel: "Sentence 3",
          contextBefore: "The students ",
          underlinedSpan: "was reading",
          contextAfter: " quietly.",
        }}
      />,
    );

    const excerpt = screen.getByRole("region", { name: "Sentence excerpt" });
    expect(within(excerpt).getByText("Sentence 3")).toBeInTheDocument();
    const edit = within(excerpt).getByText("was reading");
    expect(edit.tagName).toBe("MARK");
    expect(edit).toHaveClass("underline");
    expect(edit.closest("p")).toHaveTextContent(
      "The students was reading (underlined portion) quietly.",
    );
    expect(within(excerpt).getByText("(underlined portion)")).toHaveClass(
      "sr-only",
    );
  });
});
