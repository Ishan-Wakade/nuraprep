import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("../actions", () => ({
  submitPracticeAnswer: vi.fn(async () => ({ status: "idle", message: "" })),
}));

import { AnswerForm } from "./answer-form";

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
});
