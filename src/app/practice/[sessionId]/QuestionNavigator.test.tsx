import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { QuestionNavigator, type NavigatorPosition } from "./QuestionNavigator";

afterEach(() => {
  cleanup();
});

const SAMPLE_POSITIONS: NavigatorPosition[] = [
  { position: 1, answered: true, correct: false, flagged: true },
  { position: 2, answered: true, correct: true, flagged: false },
  { position: 3, answered: false, correct: null, flagged: false },
  { position: 4, answered: false, correct: null, flagged: true },
];

describe("QuestionNavigator", () => {
  it("renders all question links by default with exact aria-labels and zero h2 headings", () => {
    const { container } = render(
      <QuestionNavigator
        sessionId="sess-1"
        currentPosition={2}
        positions={SAMPLE_POSITIONS}
        hidesCorrectness={false}
      />,
    );

    expect(container.querySelectorAll("h2")).toHaveLength(0);
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();

    const nav = screen.getByRole("navigation", { name: "Question progress" });
    expect(nav).not.toHaveClass("max-h-36");

    const q1 = screen.getByRole("link", {
      name: "Question 1, marked for review, incorrect",
    });
    expect(q1).toHaveAttribute("href", "/practice/sess-1?item=1");
    expect(q1).not.toHaveAttribute("aria-current", "step");

    const q2 = screen.getByRole("link", { name: "Question 2, correct" });
    expect(q2).toHaveAttribute("aria-current", "step");

    expect(
      screen.getByRole("link", { name: "Question 3, unanswered" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", {
        name: "Question 4, marked for review, unanswered",
      }),
    ).toBeInTheDocument();
  });

  it("hides correctness in aria-label when hidesCorrectness is true", () => {
    render(
      <QuestionNavigator
        sessionId="sess-1"
        currentPosition={1}
        positions={SAMPLE_POSITIONS}
        hidesCorrectness={true}
      />,
    );

    expect(
      screen.getByRole("link", {
        name: "Question 1, marked for review, answered",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Question 2, answered" }),
    ).toBeInTheDocument();
  });

  it("filters between All, Unanswered, and Flagged, and handles empty filters cleanly", () => {
    render(
      <QuestionNavigator
        sessionId="sess-1"
        currentPosition={1}
        positions={[
          { position: 1, answered: true, correct: true, flagged: false },
          { position: 2, answered: false, correct: null, flagged: false },
        ]}
        hidesCorrectness={false}
      />,
    );

    const allBtn = screen.getByRole("button", { name: "All (2)" });
    const unansweredBtn = screen.getByRole("button", {
      name: "Unanswered (1)",
    });
    const flaggedBtn = screen.getByRole("button", { name: "Flagged (0)" });

    expect(allBtn).toHaveAttribute("aria-pressed", "true");
    expect(unansweredBtn).toHaveAttribute("aria-pressed", "false");
    expect(flaggedBtn).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(unansweredBtn);
    expect(unansweredBtn).toHaveAttribute("aria-pressed", "true");
    expect(allBtn).toHaveAttribute("aria-pressed", "false");
    expect(
      screen.queryByRole("link", { name: "Question 1, correct" }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Question 2, unanswered" }),
    ).toBeInTheDocument();

    fireEvent.click(flaggedBtn);
    expect(flaggedBtn).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByText("No questions are marked for review yet."),
    ).toBeInTheDocument();
  });

  it("renders ← Prev, Next →, and Next unanswered → links appropriately", () => {
    const { rerender } = render(
      <QuestionNavigator
        sessionId="sess-1"
        currentPosition={1}
        positions={SAMPLE_POSITIONS}
        hidesCorrectness={false}
      />,
    );

    expect(
      screen.queryByRole("link", { name: "← Prev" }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Next →" })).toHaveAttribute(
      "href",
      "/practice/sess-1?item=2",
    );
    expect(
      screen.getByRole("link", { name: "Next unanswered →" }),
    ).toHaveAttribute("href", "/practice/sess-1?item=3");

    rerender(
      <QuestionNavigator
        sessionId="sess-1"
        currentPosition={4}
        positions={[
          { position: 1, answered: false, correct: null, flagged: false },
          { position: 2, answered: true, correct: true, flagged: false },
          { position: 3, answered: true, correct: true, flagged: false },
          { position: 4, answered: false, correct: null, flagged: false },
        ]}
        hidesCorrectness={false}
      />,
    );

    expect(screen.getByRole("link", { name: "← Prev" })).toHaveAttribute(
      "href",
      "/practice/sess-1?item=3",
    );
    expect(
      screen.queryByRole("link", { name: "Next →" }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Next unanswered →" }),
    ).toHaveAttribute("href", "/practice/sess-1?item=1");
  });

  it("applies bounded scroll container when more than 25 positions exist", () => {
    const manyPositions: NavigatorPosition[] = Array.from(
      { length: 30 },
      (_, index) => ({
        position: index + 1,
        answered: false,
        correct: null,
        flagged: false,
      }),
    );

    render(
      <QuestionNavigator
        sessionId="sess-30"
        currentPosition={1}
        positions={manyPositions}
        hidesCorrectness={true}
      />,
    );

    const nav = screen.getByRole("navigation", { name: "Question progress" });
    expect(nav).toHaveClass("max-h-36", "overflow-y-auto", "pr-1");
  });
});
