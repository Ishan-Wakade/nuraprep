import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { pushMock } = vi.hoisted(() => ({
  pushMock: vi.fn<(href: string) => void>(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: pushMock }),
}));

import { SessionKeyboardNav } from "./SessionKeyboardNav";

beforeEach(() => {
  pushMock.mockReset();
});

afterEach(() => {
  cleanup();
});

describe("SessionKeyboardNav", () => {
  it("advances with Enter or ArrowRight only when answered", () => {
    const { rerender } = render(
      <SessionKeyboardNav
        isAnswered={false}
        prevHref="/practice/s1?item=1"
        nextHref="/practice/s1?item=3"
      />,
    );

    fireEvent.keyDown(window, { key: "Enter" });
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(pushMock).not.toHaveBeenCalled();

    rerender(
      <SessionKeyboardNav
        isAnswered={true}
        prevHref="/practice/s1?item=1"
        nextHref="/practice/s1?item=3"
      />,
    );

    const enterEvent = new KeyboardEvent("keydown", {
      key: "Enter",
      cancelable: true,
    });
    window.dispatchEvent(enterEvent);
    expect(enterEvent.defaultPrevented).toBe(true);
    expect(pushMock).toHaveBeenCalledWith("/practice/s1?item=3");

    pushMock.mockReset();

    const rightEvent = new KeyboardEvent("keydown", {
      key: "ArrowRight",
      cancelable: true,
    });
    window.dispatchEvent(rightEvent);
    expect(rightEvent.defaultPrevented).toBe(true);
    expect(pushMock).toHaveBeenCalledWith("/practice/s1?item=3");
  });

  it("navigates to prevHref on ArrowLeft regardless of answered state", () => {
    render(
      <SessionKeyboardNav
        isAnswered={false}
        prevHref="/practice/s1?item=1"
        nextHref="/practice/s1?item=3"
      />,
    );

    const leftEvent = new KeyboardEvent("keydown", {
      key: "ArrowLeft",
      cancelable: true,
    });
    window.dispatchEvent(leftEvent);
    expect(leftEvent.defaultPrevented).toBe(true);
    expect(pushMock).toHaveBeenCalledWith("/practice/s1?item=1");
  });

  it("does nothing when target href is null or modifier keys are pressed", () => {
    render(
      <SessionKeyboardNav isAnswered={true} prevHref={null} nextHref={null} />,
    );

    fireEvent.keyDown(window, { key: "Enter" });
    fireEvent.keyDown(window, { key: "ArrowRight" });
    fireEvent.keyDown(window, { key: "ArrowLeft" });
    expect(pushMock).not.toHaveBeenCalled();

    const { unmount } = render(
      <SessionKeyboardNav
        isAnswered={true}
        prevHref="/practice/s1?item=1"
        nextHref="/practice/s1?item=3"
      />,
    );

    fireEvent.keyDown(window, { key: "ArrowRight", metaKey: true });
    fireEvent.keyDown(window, { key: "ArrowRight", ctrlKey: true });
    fireEvent.keyDown(window, { key: "ArrowRight", altKey: true });
    fireEvent.keyDown(window, { key: "ArrowRight", shiftKey: true });
    expect(pushMock).not.toHaveBeenCalled();
    unmount();
  });

  it("ignores keydown events inside inputs, buttons, links, contenteditable, and the TEAS calculator", () => {
    const { container } = render(
      <div>
        <SessionKeyboardNav
          isAnswered={true}
          prevHref="/practice/s1?item=1"
          nextHref="/practice/s1?item=3"
        />
        <input aria-label="Numeric answer" />
        <textarea aria-label="Notes" />
        <select aria-label="Confidence">
          <option value="1">1</option>
        </select>
        <button type="button">Action</button>
        <a href="#section">Back</a>
        <div role="button" tabIndex={0}>
          <span>Nested role button</span>
        </div>
        <div contentEditable suppressContentEditableWarning>
          Editable
        </div>
        <div data-teas-calculator="true">
          <div data-testid="calc-child">Calc</div>
        </div>
      </div>,
    );

    const input = container.querySelector("input")!;
    const textarea = container.querySelector("textarea")!;
    const select = container.querySelector("select")!;
    const button = container.querySelector("button")!;
    const link = container.querySelector("a")!;
    const roleButtonSpan = container.querySelector('[role="button"] span')!;
    const editable = container.querySelector('[contenteditable="true"]')!;
    const calcChild = container.querySelector('[data-testid="calc-child"]')!;

    for (const el of [
      input,
      textarea,
      select,
      button,
      link,
      roleButtonSpan,
      editable,
      calcChild,
    ]) {
      fireEvent.keyDown(el, { key: "Enter" });
      fireEvent.keyDown(el, { key: "ArrowRight" });
      fireEvent.keyDown(el, { key: "ArrowLeft" });
    }

    expect(pushMock).not.toHaveBeenCalled();
  });
});
