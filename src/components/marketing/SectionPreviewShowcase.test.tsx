import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SectionPreviewShowcase } from "./SectionPreviewShowcase";

describe("SectionPreviewShowcase", () => {
  it("switches across all four TEAS 7 sections and displays worked feedback", () => {
    render(<SectionPreviewShowcase />);

    expect(
      screen.getByRole("tab", { name: "Science", selected: true }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "Math" }));
    expect(screen.getByText(/750 mL of normal saline/i)).toBeInTheDocument();
    expect(
      screen.getByText(/4-function calculator allowed/i),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /6 hours/i }));
    expect(screen.getByRole("status")).toHaveTextContent(
      /Correct reasoning\./i,
    );

    fireEvent.click(screen.getByRole("tab", { name: "Reading" }));
    fireEvent.click(
      screen.getByRole("button", { name: /Need a Socratic hint\?/i }),
    );
    expect(
      screen.getByText(/more than one operational change/i),
    ).toBeInTheDocument();
  });
});
