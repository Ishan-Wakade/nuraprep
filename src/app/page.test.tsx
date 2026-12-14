import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Home from "./page";

describe("Home", () => {
  it("renders the product message and independent-project disclosure", () => {
    const { container } = render(<Home />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /prepare for all four sections of the teas 7/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /build your skills with adaptive practice, reviewed questions, and explanations that help you learn from each answer/i,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/not affiliated with or endorsed by ATI/i),
    ).toBeInTheDocument();
    expect(
      container.querySelector(".hero-actions a[href*='github.com']"),
    ).not.toBeInTheDocument();
    expect(
      container.querySelector(".roadmap-card a[href*='github.com']"),
    ).toHaveAttribute("href", "https://github.com/Ishan-Wakade/nuraprep");
    expect(
      screen.getByRole("link", { name: /open practice/i }),
    ).toHaveAttribute("href", "/practice");
    expect(screen.getByRole("link", { name: "Privacy" })).toHaveAttribute(
      "href",
      "/privacy",
    );
    expect(screen.getByRole("link", { name: "Terms" })).toHaveAttribute(
      "href",
      "/terms",
    );
    expect(screen.getByRole("link", { name: "Security" })).toHaveAttribute(
      "href",
      "https://github.com/Ishan-Wakade/nuraprep/blob/main/SECURITY.md",
    );
    expect(screen.queryByText(/one section, done carefully/i)).toBeNull();
    expect(
      screen.getByText(
        /math practice is available now\. practice for reading, science, and english & language usage opens as reviewed questions are published/i,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/honest score predictions using evidence/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/questions reviewed with traceable evidence/i),
    ).toBeInTheDocument();
    expect(screen.queryByText(/a focused diagnostic separates/i)).toBeNull();
    expect(
      screen.queryByText(/the public roadmap shows what is implemented/i),
    ).toBeNull();
  });
});
