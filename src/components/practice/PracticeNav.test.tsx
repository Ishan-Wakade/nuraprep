import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

const { usePathnameMock } = vi.hoisted(() => ({
  usePathnameMock: vi.fn<() => string | null>(() => "/practice"),
}));

vi.mock("next/navigation", () => ({
  usePathname: usePathnameMock,
}));

import { PracticeNav } from "./PracticeNav";

afterEach(() => {
  cleanup();
});

describe("PracticeNav", () => {
  it("marks Practice active on /practice", () => {
    usePathnameMock.mockReturnValue("/practice");
    render(<PracticeNav />);

    const nav = screen.getByRole("navigation", { name: "Practice navigation" });
    expect(nav).toHaveClass("flex", "flex-wrap", "items-center", "gap-1.5");

    const practiceLink = screen.getByRole("link", { name: "Practice" });
    expect(practiceLink).toHaveAttribute("href", "/practice");
    expect(practiceLink).toHaveAttribute("aria-current", "page");
    expect(practiceLink).toHaveClass(
      "bg-[#e8f2ee]",
      "text-[#116b65]",
      "font-bold",
    );

    for (const label of ["Diagnostic", "Adaptive", "Timed Tests", "Progress"]) {
      const link = screen.getByRole("link", { name: label });
      expect(link).not.toHaveAttribute("aria-current", "page");
      expect(link).toHaveClass("text-[#405b5e]");
    }
  });

  it("marks Progress active on /practice/progress without marking Practice", () => {
    usePathnameMock.mockReturnValue("/practice/progress");
    render(<PracticeNav />);

    const progressLink = screen.getByRole("link", { name: "Progress" });
    expect(progressLink).toHaveAttribute("href", "/practice/progress");
    expect(progressLink).toHaveAttribute("aria-current", "page");
    expect(progressLink).toHaveClass(
      "bg-[#e8f2ee]",
      "text-[#116b65]",
      "font-bold",
    );

    const practiceLink = screen.getByRole("link", { name: "Practice" });
    expect(practiceLink).not.toHaveAttribute("aria-current", "page");
  });

  it("renders cleanly on /practice/[sessionId] without breaking or mis-highlighting sub-routes", () => {
    usePathnameMock.mockReturnValue(
      "/practice/00000000-0000-4000-8000-000000000001",
    );
    render(<PracticeNav />);

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(5);

    for (const link of links) {
      expect(link).not.toHaveAttribute("aria-current", "page");
    }
  });
});
