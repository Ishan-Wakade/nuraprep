"use client";

import Link from "next/link";
import { useState } from "react";

export type NavigatorPosition = {
  position: number;
  answered: boolean;
  correct: boolean | null;
  flagged: boolean;
};

type NavigatorFilter = "all" | "unanswered" | "flagged";

export function QuestionNavigator({
  sessionId,
  currentPosition,
  positions,
  hidesCorrectness,
}: {
  sessionId: string;
  currentPosition: number;
  positions: NavigatorPosition[];
  hidesCorrectness: boolean;
}) {
  const [filter, setFilter] = useState<NavigatorFilter>("all");

  const unansweredCount = positions.filter((pos) => !pos.answered).length;
  const flaggedCount = positions.filter((pos) => pos.flagged).length;

  const filteredPositions =
    filter === "unanswered"
      ? positions.filter((pos) => !pos.answered)
      : filter === "flagged"
        ? positions.filter((pos) => pos.flagged)
        : positions;

  const nextUnansweredAfterCurrent = positions.find(
    (pos) => !pos.answered && pos.position > currentPosition,
  );
  const firstUnansweredOverall = positions.find((pos) => !pos.answered);
  const nextUnanswered =
    nextUnansweredAfterCurrent ??
    (firstUnansweredOverall &&
    firstUnansweredOverall.position !== currentPosition
      ? firstUnansweredOverall
      : null);

  const hasPrev = currentPosition > 1;
  const hasNext = currentPosition < positions.length;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            aria-pressed={filter === "all"}
            onClick={() => setFilter("all")}
            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
              filter === "all"
                ? "border-[#116b65] bg-[#e8f2ee] text-[#116b65]"
                : "border-[#cfd8d1] bg-[#fffdf8] text-[#405b5e] hover:border-[#9fc9bd]"
            }`}
          >
            All ({positions.length})
          </button>
          <button
            type="button"
            aria-pressed={filter === "unanswered"}
            onClick={() => setFilter("unanswered")}
            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
              filter === "unanswered"
                ? "border-[#116b65] bg-[#e8f2ee] text-[#116b65]"
                : "border-[#cfd8d1] bg-[#fffdf8] text-[#405b5e] hover:border-[#9fc9bd]"
            }`}
          >
            Unanswered ({unansweredCount})
          </button>
          <button
            type="button"
            aria-pressed={filter === "flagged"}
            onClick={() => setFilter("flagged")}
            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
              filter === "flagged"
                ? "border-[#116b65] bg-[#e8f2ee] text-[#116b65]"
                : "border-[#cfd8d1] bg-[#fffdf8] text-[#405b5e] hover:border-[#9fc9bd]"
            }`}
          >
            Flagged ({flaggedCount})
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          {hasPrev && (
            <Link
              href={`/practice/${sessionId}?item=${currentPosition - 1}`}
              className="rounded-lg border border-[#cfd8d1] bg-[#fffdf8] px-2.5 py-1 text-[#15383a] transition hover:border-[#9fc9bd]"
            >
              ← Prev
            </Link>
          )}
          {hasNext && (
            <Link
              href={`/practice/${sessionId}?item=${currentPosition + 1}`}
              className="rounded-lg border border-[#cfd8d1] bg-[#fffdf8] px-2.5 py-1 text-[#15383a] transition hover:border-[#9fc9bd]"
            >
              Next →
            </Link>
          )}
          {nextUnanswered && (
            <Link
              href={`/practice/${sessionId}?item=${nextUnanswered.position}`}
              className="rounded-lg border border-[#116b65] bg-[#edf6f2] px-2.5 py-1 text-[#116b65] transition hover:bg-[#e1efe9]"
            >
              Next unanswered →
            </Link>
          )}
        </div>
      </div>

      <div
        role="navigation"
        aria-label="Question progress"
        className={`flex flex-wrap gap-2 ${
          positions.length > 25 ? "max-h-36 overflow-y-auto pr-1" : ""
        }`}
      >
        {filteredPositions.length === 0 ? (
          <p className="text-xs text-[#52676a]">
            {filter === "flagged"
              ? "No questions are marked for review yet."
              : filter === "unanswered"
                ? "All questions have been answered."
                : "No questions available."}
          </p>
        ) : (
          filteredPositions.map((pos) => {
            const result = hidesCorrectness ? null : pos.correct;
            const status =
              result === true
                ? "correct"
                : result === false
                  ? "incorrect"
                  : pos.answered
                    ? "answered"
                    : "unanswered";

            return (
              <Link
                key={pos.position}
                href={`/practice/${sessionId}?item=${pos.position}`}
                aria-current={
                  pos.position === currentPosition ? "step" : undefined
                }
                aria-label={`Question ${pos.position}, ${
                  pos.flagged ? "marked for review, " : ""
                }${status}`}
                className={`grid size-9 place-items-center rounded-lg border text-xs font-bold transition ${
                  pos.position === currentPosition
                    ? "border-[#116b65] bg-[#116b65] text-white"
                    : pos.flagged
                      ? "border-amber-400 bg-amber-50 text-amber-900"
                      : result === true
                        ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                        : result === false
                          ? "border-orange-300 bg-orange-50 text-orange-800"
                          : pos.answered
                            ? "border-[#85afa6] bg-[#e8f2ee] text-[#15383a]"
                            : "border-[#cfd8d1] bg-[#fffdf8] text-[#15383a] hover:border-[#9fc9bd]"
                }`}
              >
                {pos.position}
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
}
