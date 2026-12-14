import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("../actions", () => ({
  submitPracticeAnswer: vi.fn(async () => ({ status: "idle", message: "" })),
}));

import { AnswerForm } from "./answer-form";

afterEach(() => {
  cleanup();
});

describe("AnswerForm", () => {
  it("crosses out and restores distractors independently of answer selection", () => {
    render(
      <AnswerForm
        sessionId="00000000-0000-4000-8000-000000000001"
        sessionItemId="00000000-0000-4000-8000-000000000002"
        questionType="SINGLE_CHOICE"
        choices={[
          { id: "a", content: "Mitochondria" },
          { id: "b", content: "Ribosome" },
        ]}
        unitRequired={false}
      />,
    );

    const eliminateBtn = screen.getByRole("button", {
      name: "Cross out option A",
    });
    expect(eliminateBtn).toHaveAttribute("aria-pressed", "false");
    expect(eliminateBtn.closest("label")).toBeNull();
    fireEvent.click(eliminateBtn);

    const restoreBtn = screen.getByRole("button", {
      name: "Restore option A",
    });
    expect(restoreBtn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Mitochondria")).toHaveClass("line-through");

    const radioA = screen.getByRole("radio", { name: /Mitochondria/ });
    expect(radioA).not.toBeDisabled();
    fireEvent.click(restoreBtn);
    expect(screen.getByText("Mitochondria")).not.toHaveClass("line-through");
  });

  it("applies selected card ring classes and sibling layout for choices", () => {
    render(
      <AnswerForm
        sessionId="00000000-0000-4000-8000-000000000001"
        sessionItemId="00000000-0000-4000-8000-000000000002"
        questionType="MULTIPLE_SELECT"
        choices={[
          { id: "a", content: "Option one" },
          { id: "b", content: "Option two" },
        ]}
        unitRequired={false}
      />,
    );

    const checkboxA = screen.getByRole("checkbox", { name: /Option one/ });
    const labelA = checkboxA.closest("label");
    const cardA = labelA?.parentElement;
    expect(cardA).toHaveClass(
      "has-checked:border-[#116b65]",
      "has-checked:bg-[#edf6f2]",
      "has-checked:ring-1",
      "has-checked:ring-[#116b65]",
      "hover:border-[#9fc9bd]",
    );
  });
});
