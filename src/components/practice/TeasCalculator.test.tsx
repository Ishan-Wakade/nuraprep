import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { TeasCalculator, formatCalculatorNumber } from "./TeasCalculator";

describe("TeasCalculator", () => {
  it("formats floating point math without binary rounding drift", () => {
    expect(formatCalculatorNumber(0.1 + 0.2)).toBe("0.3");
    expect(formatCalculatorNumber(-0)).toBe("0");
    expect(formatCalculatorNumber(Number.NaN)).toBe("Error");
  });

  it("opens on click and computes chained arithmetic and square roots", () => {
    render(<TeasCalculator />);

    expect(
      screen.queryByRole("region", { name: "Four-function TEAS calculator" }),
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /teas calculator/i }));
    expect(
      screen.getByRole("region", { name: "Four-function TEAS calculator" }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "2" }));
    fireEvent.click(screen.getByRole("button", { name: "5" }));
    fireEvent.click(screen.getByRole("button", { name: "Multiply" }));
    fireEvent.click(screen.getByRole("button", { name: "4" }));
    fireEvent.click(screen.getByRole("button", { name: "Equals" }));
    expect(screen.getByTestId("calculator-display")).toHaveTextContent("100");

    fireEvent.click(screen.getByRole("button", { name: "Square root" }));
    expect(screen.getByTestId("calculator-display")).toHaveTextContent("10");

    fireEvent.click(screen.getByRole("button", { name: "Divide" }));
    fireEvent.click(screen.getByRole("button", { name: "0" }));
    fireEvent.click(screen.getByRole("button", { name: "Equals" }));
    expect(screen.getByTestId("calculator-display")).toHaveTextContent("Error");
  });
});
