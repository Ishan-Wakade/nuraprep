"use client";

import { useState, type ReactNode } from "react";

type PassageTextSize = "sm" | "base" | "lg";

const textSizeClasses: Record<PassageTextSize, string> = {
  sm: "text-sm leading-6",
  base: "text-base leading-7",
  lg: "text-lg leading-8",
};

const sizeOptions: {
  id: PassageTextSize;
  label: string;
  ariaLabel: string;
}[] = [
  { id: "sm", label: "A-", ariaLabel: "Small passage text" },
  { id: "base", label: "A", ariaLabel: "Default passage text" },
  { id: "lg", label: "A+", ariaLabel: "Large passage text" },
];

export function PassageReader({
  title,
  genre,
  children,
}: {
  title: string;
  genre?: string | null;
  children: ReactNode;
}) {
  const [textSize, setTextSize] = useState<PassageTextSize>("base");

  return (
    <article
      aria-label={title}
      className="mt-5 min-w-0 rounded-xl border border-[#d8ded9] bg-white p-3 wrap-anywhere sm:p-5"
    >
      <details open>
        <summary className="min-h-6 cursor-pointer font-bold text-[#15383a]">
          {title}
        </summary>
        <div className="mt-4 max-w-prose">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              {genre && (
                <span className="rounded-full bg-[#edf3ef] px-2 py-1 text-xs font-semibold text-[#405b5e]">
                  {genre}
                </span>
              )}
            </div>
            <div
              role="group"
              aria-label="Passage text size"
              className="inline-flex items-center gap-1 rounded-lg border border-[#d8ded9] bg-[#f7faf8] p-0.5"
            >
              <span className="px-1.5 text-[11px] font-semibold text-[#52676a]">
                Text size
              </span>
              {sizeOptions.map((option) => {
                const active = textSize === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-label={option.ariaLabel}
                    aria-pressed={active}
                    onClick={() => setTextSize(option.id)}
                    className={`rounded-md px-2 py-0.5 text-xs font-bold transition ${
                      active
                        ? "bg-[#116b65] text-white"
                        : "text-[#405b5e] hover:bg-[#edf3ef] hover:text-[#15383a]"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
          <div
            data-testid="passage-body"
            className={`space-y-4 text-[#15383a] ${textSizeClasses[textSize]}`}
          >
            {children}
          </div>
        </div>
      </details>
    </article>
  );
}
