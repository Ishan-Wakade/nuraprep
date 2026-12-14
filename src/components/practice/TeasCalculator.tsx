"use client";

import { useEffect, useState } from "react";

type Operator = "+" | "-" | "*" | "/";

type CalculatorState = {
  display: string;
  storedValue: number | null;
  pendingOperator: Operator | null;
  resetDisplayOnDigit: boolean;
  expression: string;
  error: boolean;
};

const initialState: CalculatorState = {
  display: "0",
  storedValue: null,
  pendingOperator: null,
  resetDisplayOnDigit: false,
  expression: "",
  error: false,
};

const MAX_DISPLAY_DIGITS = 14;

export function formatCalculatorNumber(value: number): string {
  if (!Number.isFinite(value)) return "Error";
  if (Object.is(value, -0) || value === 0) return "0";
  const rounded = Number(value.toPrecision(12));
  const text = String(rounded);
  if (text.length <= MAX_DISPLAY_DIGITS) return text;
  return rounded.toExponential(6);
}

export function applyBinaryOperation(
  left: number,
  operator: Operator,
  right: number,
): number {
  if (operator === "+") return left + right;
  if (operator === "-") return left - right;
  if (operator === "*") return left * right;
  if (right === 0) return Number.NaN;
  return left / right;
}

const operatorSymbols: Record<Operator, string> = {
  "+": "+",
  "-": "−",
  "*": "×",
  "/": "÷",
};

export function TeasCalculator() {
  const [open, setOpen] = useState(false);
  const [calc, setCalc] = useState<CalculatorState>(initialState);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      const target = event.target instanceof Element ? event.target : null;
      if (!target?.closest('[data-teas-calculator="true"]')) return;
      if (event.key >= "0" && event.key <= "9") {
        event.preventDefault();
        pressDigit(event.key);
      } else if (event.key === ".") {
        event.preventDefault();
        pressDecimal();
      } else if (
        event.key === "+" ||
        event.key === "-" ||
        event.key === "*" ||
        event.key === "/"
      ) {
        event.preventDefault();
        pressOperator(event.key);
      } else if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        pressEquals();
      } else if (event.key === "Backspace") {
        event.preventDefault();
        pressBackspace();
      }
    }
    function onMouseDown(event: MouseEvent) {
      const target = event.target instanceof Element ? event.target : null;
      if (!target?.closest('[data-teas-calculator="true"]')) {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onMouseDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onMouseDown);
    };
  }, [open]);

  function pressDigit(digit: string) {
    setCalc((current) => {
      if (current.error) {
        return {
          ...initialState,
          display: digit,
        };
      }
      if (current.resetDisplayOnDigit || current.display === "0") {
        return {
          ...current,
          display: digit,
          resetDisplayOnDigit: false,
        };
      }
      if (current.display.replace("-", "").length >= MAX_DISPLAY_DIGITS) {
        return current;
      }
      return {
        ...current,
        display: current.display + digit,
      };
    });
  }

  function pressDecimal() {
    setCalc((current) => {
      if (current.error) {
        return { ...initialState, display: "0." };
      }
      if (current.resetDisplayOnDigit) {
        return { ...current, display: "0.", resetDisplayOnDigit: false };
      }
      if (current.display.includes(".")) return current;
      return { ...current, display: current.display + "." };
    });
  }

  function pressBackspace() {
    setCalc((current) => {
      if (current.error || current.resetDisplayOnDigit) {
        return {
          ...current,
          display: "0",
          error: false,
          resetDisplayOnDigit: false,
        };
      }
      if (
        current.display.length <= 1 ||
        (current.display.length === 2 && current.display.startsWith("-"))
      ) {
        return { ...current, display: "0" };
      }
      return { ...current, display: current.display.slice(0, -1) };
    });
  }

  function pressToggleSign() {
    setCalc((current) => {
      if (current.error || current.display === "0") return current;
      return {
        ...current,
        display: current.display.startsWith("-")
          ? current.display.slice(1)
          : `-${current.display}`,
      };
    });
  }

  function pressPercent() {
    setCalc((current) => {
      if (current.error) return current;
      const value = Number(current.display);
      if (!Number.isFinite(value)) return current;
      const result = formatCalculatorNumber(value / 100);
      return {
        ...current,
        display: result,
        resetDisplayOnDigit: true,
        error: result === "Error",
      };
    });
  }

  function pressSqrt() {
    setCalc((current) => {
      if (current.error) return current;
      const value = Number(current.display);
      if (!Number.isFinite(value) || value < 0) {
        return {
          ...initialState,
          display: "Error",
          error: true,
          expression: `√(${current.display})`,
        };
      }
      const result = formatCalculatorNumber(Math.sqrt(value));
      return {
        ...current,
        display: result,
        expression: `√(${current.display})`,
        resetDisplayOnDigit: true,
        error: result === "Error",
      };
    });
  }

  function pressOperator(nextOp: Operator) {
    setCalc((current) => {
      if (current.error) return current;
      const currentValue = Number(current.display);
      if (
        current.storedValue !== null &&
        current.pendingOperator &&
        !current.resetDisplayOnDigit
      ) {
        const computed = applyBinaryOperation(
          current.storedValue,
          current.pendingOperator,
          currentValue,
        );
        const formatted = formatCalculatorNumber(computed);
        if (formatted === "Error") {
          return {
            ...initialState,
            display: "Error",
            expression: `${current.storedValue} ${operatorSymbols[current.pendingOperator]} ${current.display}`,
            error: true,
          };
        }
        return {
          display: formatted,
          storedValue: computed,
          pendingOperator: nextOp,
          resetDisplayOnDigit: true,
          expression: `${formatted} ${operatorSymbols[nextOp]}`,
          error: false,
        };
      }

      return {
        ...current,
        storedValue: currentValue,
        pendingOperator: nextOp,
        resetDisplayOnDigit: true,
        expression: `${formatCalculatorNumber(currentValue)} ${operatorSymbols[nextOp]}`,
      };
    });
  }

  function pressEquals() {
    setCalc((current) => {
      if (
        current.error ||
        current.storedValue === null ||
        !current.pendingOperator
      ) {
        return current;
      }
      const right = Number(current.display);
      const computed = applyBinaryOperation(
        current.storedValue,
        current.pendingOperator,
        right,
      );
      const formatted = formatCalculatorNumber(computed);
      return {
        display: formatted,
        storedValue: null,
        pendingOperator: null,
        resetDisplayOnDigit: true,
        expression: `${formatCalculatorNumber(current.storedValue)} ${operatorSymbols[current.pendingOperator]} ${formatCalculatorNumber(right)} =`,
        error: formatted === "Error",
      };
    });
  }

  function clearEntry() {
    setCalc((current) => ({
      ...current,
      display: "0",
      error: false,
      resetDisplayOnDigit: false,
    }));
  }

  function clearAll() {
    setCalc(initialState);
  }

  const keyClass =
    "min-h-10 rounded-lg border border-[#cad5ce] bg-white px-2 py-2 text-sm font-bold text-[#15383a] transition hover:bg-[#edf3ef] active:bg-[#dce9e3]";
  const opClass =
    "min-h-10 rounded-lg border border-[#9fc9bd] bg-[#e8f2ee] px-2 py-2 text-sm font-bold text-[#116b65] transition hover:bg-[#d7ebe4]";

  return (
    <div data-teas-calculator="true" className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="teas-four-function-calculator"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex items-center gap-2 rounded-lg border border-[#9fc9bd] bg-[#e8f2ee] px-3 py-1.5 text-xs font-bold text-[#116b65] transition hover:border-[#116b65] hover:bg-[#dcebe6]"
      >
        <span aria-hidden="true">🧮</span>
        <span>{open ? "Hide calculator" : "TEAS calculator"}</span>
      </button>

      {open && (
        <section
          id="teas-four-function-calculator"
          aria-label="Four-function TEAS calculator"
          className="mt-3 w-full max-w-[296px] rounded-2xl border border-[#b9d4cb] bg-[#f7faf8] p-4 shadow-md sm:absolute sm:right-0 sm:top-full sm:z-30 sm:mt-2 sm:w-[296px] sm:shadow-xl"
        >
          <div className="mb-2 flex items-center justify-between text-[11px] font-bold tracking-wide text-[#405b5e] uppercase">
            <span>4-Function Calculator</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close calculator"
              className="rounded px-2 py-0.5 text-[#116b65] hover:bg-[#e8f2ee]"
            >
              Close
            </button>
          </div>

          <div className="rounded-xl border border-[#cfd8d1] bg-[#15383a] px-3 py-2.5 text-right text-white">
            <p className="min-h-4 truncate text-[11px] text-[#acd7cc]">
              {calc.expression || "Math section allowed"}
            </p>
            <p
              aria-live="polite"
              data-testid="calculator-display"
              className="mt-0.5 truncate font-mono text-2xl font-bold tracking-tight"
            >
              {calc.display}
            </p>
          </div>

          <div className="mt-3 grid grid-cols-4 gap-1.5">
            <button type="button" onClick={clearAll} className={opClass}>
              AC
            </button>
            <button type="button" onClick={clearEntry} className={opClass}>
              CE
            </button>
            <button
              type="button"
              onClick={pressSqrt}
              aria-label="Square root"
              className={opClass}
            >
              √
            </button>
            <button
              type="button"
              onClick={() => pressOperator("/")}
              aria-label="Divide"
              className={opClass}
            >
              ÷
            </button>

            {["7", "8", "9"].map((digit) => (
              <button
                key={digit}
                type="button"
                onClick={() => pressDigit(digit)}
                className={keyClass}
              >
                {digit}
              </button>
            ))}
            <button
              type="button"
              onClick={() => pressOperator("*")}
              aria-label="Multiply"
              className={opClass}
            >
              ×
            </button>

            {["4", "5", "6"].map((digit) => (
              <button
                key={digit}
                type="button"
                onClick={() => pressDigit(digit)}
                className={keyClass}
              >
                {digit}
              </button>
            ))}
            <button
              type="button"
              onClick={() => pressOperator("-")}
              aria-label="Subtract"
              className={opClass}
            >
              −
            </button>

            {["1", "2", "3"].map((digit) => (
              <button
                key={digit}
                type="button"
                onClick={() => pressDigit(digit)}
                className={keyClass}
              >
                {digit}
              </button>
            ))}
            <button
              type="button"
              onClick={() => pressOperator("+")}
              aria-label="Add"
              className={opClass}
            >
              +
            </button>

            <button
              type="button"
              onClick={pressToggleSign}
              aria-label="Toggle sign"
              className={keyClass}
            >
              ±
            </button>
            <button
              type="button"
              onClick={() => pressDigit("0")}
              className={keyClass}
            >
              0
            </button>
            <button type="button" onClick={pressDecimal} className={keyClass}>
              .
            </button>
            <button
              type="button"
              onClick={pressEquals}
              aria-label="Equals"
              className="min-h-10 rounded-lg bg-[#116b65] px-2 py-2 text-sm font-bold text-white transition hover:bg-[#0d544f]"
            >
              =
            </button>

            <button
              type="button"
              onClick={pressPercent}
              aria-label="Percent"
              className={`${opClass} col-span-2`}
            >
              %
            </button>
            <button
              type="button"
              onClick={pressBackspace}
              aria-label="Backspace"
              className={`${opClass} col-span-2`}
            >
              ⌫ Backspace
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
