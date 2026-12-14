import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { getPracticeSessionSummary } from "@/data/practice";
import { TEAS7_SECTION_META } from "@/lib/practice/contracts";

export const metadata: Metadata = {
  title: "Practice results",
};

export default async function PracticeSummaryPage({
  params,
  searchParams,
}: {
  params: Promise<{ sessionId: string }>;
  searchParams: Promise<{ expired?: string }>;
}) {
  const { sessionId } = await params;
  const { expired } = await searchParams;
  const data = await getPracticeSessionSummary(sessionId);
  if (!data) notFound();

  const { session } = data;
  const isDiagnostic = session.mode === "DIAGNOSTIC";
  const isPracticeTest = session.mode === "PRACTICE_TEST";
  if (isPracticeTest && session.status === "IN_PROGRESS") {
    redirect(`/practice/${session.id}`);
  }

  const sectionLabel = TEAS7_SECTION_META.find(
    (section) => section.code === data.sections[0]?.section,
  )?.label;
  const testLabel = session.filters.fullMock
    ? "Full 4-Section TEAS Mock results"
    : sectionLabel
      ? `Timed ${sectionLabel} test results`
      : "Timed test results";
  const accuracy = session.answeredCount
    ? Math.round((session.correctCount / session.answeredCount) * 100)
    : 0;
  const displayedSkills = data.diagnostic
    ? data.diagnostic.signals.map((skill) => ({
        ...skill,
        signalText: signalLabel(skill.signal),
      }))
    : data.skillBreakdown.map((skill) => ({ ...skill, signalText: null }));
  const weakestSkill =
    !isDiagnostic && session.status === "COMPLETED"
      ? findWeakestSkill(data.skillBreakdown)
      : null;
  const answeredItemsCount = data.items.filter((item) => item.answered).length;
  const correctItemsCount = data.items.filter(
    (item) => item.answered && item.correct === true,
  ).length;
  const missedItemsCount = data.items.filter(
    (item) => item.answered && item.correct === false,
  ).length;
  const unansweredItemsCount = data.items.length - answeredItemsCount;

  return (
    <div className="mx-auto max-w-4xl">
      <Link
        href="/practice"
        className="inline-flex items-center gap-1 text-sm font-bold text-[#116b65] hover:underline"
      >
        ← Practice home
      </Link>
      <div className="mt-6 rounded-3xl bg-[#15383a] p-6 text-white shadow-sm sm:p-9">
        <p className="text-xs font-bold tracking-[0.14em] text-[#acd7cc] uppercase">
          {isDiagnostic
            ? "Diagnostic results"
            : isPracticeTest
              ? testLabel
              : "Session summary"}
        </p>
        <div className="mt-4 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
          <div className="min-w-0">
            <h1 className="font-serif text-4xl sm:text-5xl">
              {session.correctCount} of {session.answeredCount} correct
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#d1e2dd]">
              {isDiagnostic
                ? "This is an early signal from one sampled item per available skill. It is not proof of mastery, an official ATI score, or a validated TEAS prediction."
                : isPracticeTest
                  ? "Accuracy uses answered questions only; unanswered questions remain unscored. This independent simulation is not an official ATI score or a validated TEAS prediction."
                  : "This is practice accuracy on a small internal question set. It is not an official ATI score or a validated TEAS prediction."}
            </p>
          </div>
          <div className="grid h-28 w-28 place-items-center rounded-full border-8 border-[#4e8c83] bg-[#fffdf8] text-[#15383a]">
            <strong className="font-serif text-3xl tabular-nums">
              {accuracy}%
            </strong>
          </div>
        </div>
      </div>

      {expired && (
        <div className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
          The session reached its internal pacing target. Unanswered questions
          were not scored as incorrect.
        </div>
      )}

      {isDiagnostic &&
        session.status === "COMPLETED" &&
        data.diagnostic?.startingPoint && (
          <section className="mt-6 rounded-2xl border border-[#9fc9bd] bg-[#e8f2ee] p-6 shadow-sm">
            <p className="text-xs font-bold tracking-[0.12em] text-[#116b65] uppercase">
              Personalized starting point
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#15383a]">
              {data.diagnostic.startingPoint.skillTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#405b5e]">
              {data.diagnostic.startingPoint.explanation}
            </p>
            <Link
              href={`/practice?skill=${encodeURIComponent(data.diagnostic.startingPoint.skillCode)}`}
              className="mt-5 inline-flex rounded-xl bg-[#116b65] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0b4c49]"
            >
              Practice this skill
            </Link>
          </section>
        )}

      {(isPracticeTest || data.sections.length > 1) && (
        <section className="mt-6 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm sm:p-6">
          <h2 className="font-serif text-2xl">By section</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {data.sections.map(({ section, total, answered, correct }) => (
              <li
                key={section}
                className="min-w-0 rounded-xl border border-[#d6ddd7] bg-[#edf3ef] p-4"
              >
                <h3 className="font-bold text-[#15383a]">
                  {
                    TEAS7_SECTION_META.find((entry) => entry.code === section)
                      ?.label
                  }
                </h3>
                <p className="mt-2 text-sm text-[#405b5e] tabular-nums">
                  {answered} of {total} answered
                </p>
                <p className="text-sm text-[#405b5e] tabular-nums">
                  {answered
                    ? `${correct} of ${answered} correct`
                    : "No answers to score"}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {isPracticeTest && data.pacing && (
        <section className="mt-6 rounded-2xl border border-[#d6ddd7] bg-[#edf3ef] p-6 shadow-sm">
          <p className="text-xs font-bold tracking-[0.12em] text-[#116b65] uppercase">
            Pacing analytics
          </p>
          <h2 className="mt-2 font-serif text-3xl">How the time was used</h2>
          <dl className="mt-5 grid gap-4 sm:grid-cols-3">
            <Metric
              label="Average saved answer time"
              value={formatDuration(data.pacing.averageAnswerMilliseconds)}
            />
            <Metric
              label="Over internal item target"
              value={`${data.pacing.overTargetCount} questions`}
            />
            <Metric
              label="Wall-clock test time"
              value={formatDuration(data.pacing.wallClockMilliseconds)}
            />
          </dl>
          <p className="mt-4 text-xs leading-5 text-[#405b5e]">
            Item targets are internal reviewer estimates, not official ATI
            pacing requirements.
          </p>
        </section>
      )}

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <section className="min-w-0 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-6 shadow-sm">
          <h2 className="font-serif text-2xl">
            {isDiagnostic ? "Starting signals" : "By skill"}
          </h2>
          <ul className="mt-4 space-y-4">
            {displayedSkills.map((skill) => {
              const percent = skill.answered
                ? Math.round((skill.correct / skill.answered) * 100)
                : 0;
              return (
                <li key={skill.skillCode}>
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <strong className="min-w-0 wrap-break-word text-[#15383a]">
                      {skill.skillTitle}
                    </strong>
                    <span className="shrink-0 font-semibold text-[#405b5e] tabular-nums">
                      {skill.correct}/{skill.answered}
                    </span>
                  </div>
                  {skill.signalText && (
                    <p className="mt-1 text-xs font-semibold text-[#47615f]">
                      {skill.signalText}
                    </p>
                  )}
                  <div
                    aria-hidden="true"
                    className="mt-2 h-2 overflow-hidden rounded-full bg-[#e5ebe6]"
                  >
                    <div
                      className="h-full rounded-full bg-[#116b65]"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="min-w-0 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-6 shadow-sm">
          <h2 className="font-serif text-2xl">Session evidence</h2>
          <dl className="mt-4 space-y-4 text-sm">
            <Metric
              label="Questions answered"
              value={`${session.answeredCount} of ${session.actualQuestionCount}`}
            />
            <Metric
              label="Saved answer time"
              value={formatDuration(data.totalElapsedMilliseconds)}
            />
            <Metric label="Mode" value={label(session.timingMode)} />
            <Metric label="Session type" value={label(session.mode)} />
            <Metric label="Status" value={label(session.status)} />
          </dl>
        </section>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/practice" className="button button-primary">
          {isDiagnostic ? "Choose focused practice" : "Build another session"}
        </Link>
        {weakestSkill && (
          <Link
            href={`/practice?skill=${encodeURIComponent(weakestSkill.skillCode)}`}
            className="rounded-xl border border-[#9fc9bd] bg-[#e8f2ee] px-6 py-3 text-sm font-bold text-[#0b4c49] transition hover:bg-[#d9eee8]"
          >
            Practice {weakestSkill.skillTitle} →
          </Link>
        )}
        {isPracticeTest && session.status === "COMPLETED" && (
          <Link
            href={`/practice/${session.id}?item=1`}
            className="rounded-xl border border-[#bdcbc4] bg-[#fffdf8] px-6 py-3 text-sm font-bold text-[#15383a] transition hover:bg-[#edf3ef]"
          >
            Review test answers
          </Link>
        )}
        {session.answeredCount < session.actualQuestionCount &&
          session.status === "IN_PROGRESS" && (
            <Link
              href={`/practice/${session.id}`}
              className="rounded-xl border border-[#bdcbc4] bg-[#fffdf8] px-6 py-3 text-sm font-bold text-[#15383a] transition hover:bg-[#edf3ef]"
            >
              Continue this session
            </Link>
          )}
      </div>

      {data.items.length > 0 && (
        <section
          aria-labelledby="question-review-heading"
          className="mt-8 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm sm:p-6"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-bold tracking-[0.12em] text-[#116b65] uppercase">
                Item breakdown
              </p>
              <h2
                id="question-review-heading"
                className="mt-1 font-serif text-2xl text-[#15383a]"
              >
                Question-by-question review
              </h2>
            </div>
            <p className="text-xs font-semibold text-[#405b5e] tabular-nums">
              {correctItemsCount} correct · {missedItemsCount} missed
              {unansweredItemsCount > 0
                ? ` · ${unansweredItemsCount} unanswered`
                : ""}
            </p>
          </div>
          <ol className="mt-5 divide-y divide-[#e2e6e2]">
            {data.items.map((item) => {
              const statusBadge = item.answered
                ? item.correct
                  ? {
                      text: "✓ Correct",
                      className: "bg-emerald-100 text-emerald-900",
                    }
                  : {
                      text: "✗ Missed",
                      className: "bg-orange-100 text-orange-950",
                    }
                : {
                    text: "— Unanswered",
                    className: "bg-[#edf3ef] text-[#405b5e]",
                  };

              return (
                <li
                  key={item.position}
                  className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-[#15383a] tabular-nums">
                        # {item.position}
                      </span>
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${statusBadge.className}`}
                      >
                        {statusBadge.text}
                      </span>
                      <span className="inline-flex max-w-full items-center rounded-full border border-[#d6ddd7] bg-[#edf3ef] px-2.5 py-0.5 text-xs font-semibold wrap-break-word text-[#405b5e]">
                        {item.skillTitle}
                      </span>
                      {item.answered && (
                        <span className="text-xs font-medium text-[#47615f] tabular-nums">
                          {formatDuration(item.elapsedMilliseconds)}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-6 wrap-break-word text-[#405b5e]">
                      {truncatePrompt(item.prompt)}
                    </p>
                  </div>
                  <div className="shrink-0">
                    <Link
                      href={`/practice/${session.id}?item=${item.position}`}
                      aria-label={`Review question ${item.position}`}
                      className="inline-flex items-center rounded-lg border border-[#bdcbc4] bg-[#fffdf8] px-3.5 py-2 text-xs font-bold text-[#116b65] transition hover:bg-[#edf3ef]"
                    >
                      Review →
                    </Link>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      )}
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#e2e6e2] pb-3 last:border-0">
      <dt className="text-[#405b5e]">{label}</dt>
      <dd className="font-bold text-[#15383a] tabular-nums">{value}</dd>
    </div>
  );
}

function findWeakestSkill(
  skills: Array<{
    skillCode: string;
    skillTitle: string;
    answered: number;
    correct: number;
  }>,
) {
  const candidates = skills.filter(
    (skill) => skill.answered > 0 && skill.correct < skill.answered,
  );
  if (candidates.length === 0) return null;

  return candidates.reduce((weakest, current) => {
    const weakestAccuracy = weakest.correct / weakest.answered;
    const currentAccuracy = current.correct / current.answered;
    if (currentAccuracy < weakestAccuracy) return current;
    if (currentAccuracy > weakestAccuracy) return weakest;

    const weakestMisses = weakest.answered - weakest.correct;
    const currentMisses = current.answered - current.correct;
    return currentMisses > weakestMisses ? current : weakest;
  });
}

function truncatePrompt(prompt: string, maxLength = 140) {
  const normalized = prompt.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) return normalized;
  return `${normalized.slice(0, maxLength - 1).trimEnd()}…`;
}

function formatDuration(milliseconds: number) {
  const totalSeconds = Math.round(milliseconds / 1_000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return minutes ? `${minutes}m ${seconds}s` : `${seconds}s`;
}

function label(value: string) {
  return value.toLocaleLowerCase("en-US").replaceAll("_", " ");
}

function signalLabel(
  signal: "START_HERE" | "REINFORCE" | "BUILD_ON" | "INCOMPLETE",
) {
  return {
    START_HERE: "Start here · confirm with focused practice",
    REINFORCE: "Reinforce · correct with low confidence",
    BUILD_ON: "Build on · encouraging early evidence",
    INCOMPLETE: "Incomplete · no saved answer",
  }[signal];
}
