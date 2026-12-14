import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { TeasCalculator } from "@/components/practice/TeasCalculator";
import { QuestionStimulus } from "@/components/question-stimulus";
import { getPracticeSessionView } from "@/data/practice";
import { TEAS7_SECTION_META } from "@/lib/practice/contracts";
import type { LearnerAnswer } from "@/lib/questions/contracts";
import { getAnswerChoiceDisplayLabel } from "@/lib/questions/display";

import { AnswerForm } from "./answer-form";
import { PracticeTestControls } from "./practice-test-controls";
import { ProblemReportForm } from "./problem-report-form";
import { QuestionNavigator } from "./QuestionNavigator";
import { SessionKeyboardNav } from "./SessionKeyboardNav";
import { SessionTimer } from "./session-timer";
import { TutorPanel } from "./tutor-panel";

export const metadata: Metadata = {
  title: "Practice session",
};

export default async function PracticeSessionPage({
  params,
  searchParams,
}: {
  params: Promise<{ sessionId: string }>;
  searchParams: Promise<{ item?: string }>;
}) {
  const { sessionId } = await params;
  const { item } = await searchParams;
  const parsedPosition = Number.parseInt(item ?? "", 10);
  const view = await getPracticeSessionView(
    sessionId,
    Number.isFinite(parsedPosition) ? parsedPosition : undefined,
  );
  if (!view) notFound();

  const { session, item: question } = view;
  const sectionLabel =
    TEAS7_SECTION_META.find((section) => section.code === question.section)
      ?.label ?? label(question.section);
  const isPracticeTest = session.mode === "PRACTICE_TEST";
  const isFullMock = isPracticeTest && session.filters.fullMock === true;
  const hidesCorrectness = isPracticeTest && session.status === "IN_PROGRESS";
  const isLast = question.position === session.actualQuestionCount;
  const isPassageSplit = question.stimulus?.type === "passage";
  const completionPercent = Math.min(
    100,
    Math.round(
      (session.answeredCount / Math.max(1, session.actualQuestionCount)) * 100,
    ),
  );
  const sessionLabel =
    session.mode === "DIAGNOSTIC"
      ? `${sectionLabel} diagnostic`
      : session.mode === "ADAPTIVE"
        ? "Adaptive practice"
        : isFullMock
          ? "Full 4-Section TEAS Mock"
          : isPracticeTest
            ? `Timed ${sectionLabel} test`
            : "Topic practice";

  const prevHref =
    question.position > 1
      ? `/practice/${session.id}?item=${question.position - 1}`
      : null;
  const nextHref = isLast
    ? `/practice/${session.id}/summary`
    : `/practice/${session.id}?item=${question.position + 1}`;

  return (
    <div className="mx-auto max-w-5xl">
      <SessionKeyboardNav
        isAnswered={Boolean(question.feedback)}
        prevHref={prevHref}
        nextHref={nextHref}
      />
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link href="/practice" className="text-sm font-bold text-[#116b65]">
            ← Practice home
          </Link>
          <p className="mt-5 text-xs font-bold tracking-[0.12em] text-[#405b5e] uppercase">
            {sessionLabel} · {question.skillTitle} ·{" "}
            {label(question.difficulty)}
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl">
            Question {question.position} of {session.actualQuestionCount}
          </h1>
        </div>
        <SessionTimer
          startedAt={session.startedAt}
          timeLimitSeconds={session.timeLimitSeconds}
          sessionId={session.id}
          expireOnZero={session.mode === "PRACTICE_TEST"}
        />
      </div>

      <div className="mt-6 rounded-xl border border-[#d6ddd7] bg-[#fffdf8] p-4 shadow-xs">
        <QuestionNavigator
          sessionId={session.id}
          currentPosition={question.position}
          positions={view.positions}
          hidesCorrectness={hidesCorrectness}
        />
      </div>

      <div className="mt-4 rounded-xl border border-[#d6ddd7] bg-[#fffdf8] px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#405b5e]">
          <span>
            Session progress: {session.answeredCount} of{" "}
            {session.actualQuestionCount} answered ({completionPercent}%)
          </span>
          <span>
            {question.section === "MATH"
              ? "Math rule: 4-function calculator enabled"
              : `${sectionLabel} rule: no calculator allowed`}
          </span>
        </div>
        <div
          role="progressbar"
          aria-label="Session completion"
          aria-valuenow={completionPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-2 h-2 overflow-hidden rounded-full bg-[#e6ece7]"
        >
          <div
            className="h-full rounded-full bg-[#116b65] transition-all"
            style={{ width: `${completionPercent}%` }}
          />
        </div>
      </div>

      {session.mode === "PRACTICE_TEST" && session.status === "IN_PROGRESS" && (
        <PracticeTestControls
          sessionId={session.id}
          sessionItemId={question.itemId}
          flagged={question.flagged}
          answeredCount={session.answeredCount}
          questionCount={session.actualQuestionCount}
        />
      )}

      <section className="mt-6 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex flex-wrap gap-2 text-[11px] font-bold tracking-wide uppercase">
            <Badge>{sectionLabel}</Badge>
            <Badge>{question.skillTitle}</Badge>
            <Badge>{label(question.questionType)}</Badge>
            {question.section === "MATH" && (
              <Badge>Calculator {label(question.calculatorPolicy)}</Badge>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs text-[#405b5e]">
              Internal target: {question.estimatedSeconds} sec
            </span>
            {question.section === "MATH" && <TeasCalculator />}
          </div>
        </div>

        <div
          className={
            isPassageSplit
              ? "mt-6 lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-start lg:gap-8"
              : ""
          }
        >
          {isPassageSplit && (
            <div className="min-w-0 lg:sticky lg:top-6 lg:max-h-[calc(100vh-4rem)] lg:overflow-y-auto">
              <QuestionStimulus stimulus={question.stimulus} />
            </div>
          )}

          <div className="min-w-0">
            <h2
              className={`${isPassageSplit ? "" : "mt-6 "}max-w-3xl text-xl font-semibold leading-8 sm:text-2xl sm:leading-9`}
            >
              {question.prompt}
            </h2>
            {!isPassageSplit && (
              <QuestionStimulus stimulus={question.stimulus} />
            )}

            {session.mode === "ADAPTIVE" && (
              <details
                open
                className="mt-5 rounded-xl border border-[#d6ddd7] bg-[#edf3ef] p-4 text-xs leading-5 text-[#52676a]"
              >
                <summary className="cursor-pointer font-bold text-[#116b65]">
                  Why this question?
                </summary>
                <p className="mt-2">{question.selectionReason}</p>
              </details>
            )}

            {question.feedback ? (
              <Feedback
                feedback={question.feedback}
                choices={question.choices ?? []}
                skillTitle={question.skillTitle}
                learningObjective={question.learningObjective}
                questionVersionId={question.versionId}
                reflectionPrompt={question.tutor?.reflectionPrompt ?? null}
              />
            ) : session.mode === "PRACTICE_TEST" && question.answered ? (
              <div className="mt-7 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-6 text-emerald-950">
                Answer saved. Correctness and explanations stay hidden until the
                test is submitted.
              </div>
            ) : session.status === "IN_PROGRESS" ? (
              <>
                {question.tutor && session.mode !== "PRACTICE_TEST" && (
                  <TutorPanel
                    sessionId={session.id}
                    sessionItemId={question.itemId}
                    revealedSteps={question.tutor.revealedSteps}
                    remainingSteps={question.tutor.remainingSteps}
                  />
                )}
                <AnswerForm
                  sessionId={session.id}
                  sessionItemId={question.itemId}
                  questionType={question.questionType}
                  choices={question.choices ?? null}
                  unitRequired={question.unitRequired}
                  submitLabel={
                    session.mode === "PRACTICE_TEST"
                      ? "Save answer and continue"
                      : "Check answer"
                  }
                />
              </>
            ) : (
              <div className="mt-7 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
                This session has ended. Review the session summary for your
                saved results.
              </div>
            )}
          </div>
        </div>
      </section>

      {question.feedback && (
        <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
          <span className="hidden text-xs text-[#405b5e] sm:inline">
            Press <kbd className="font-mono font-bold">Enter</kbd> or{" "}
            <kbd className="font-mono font-bold">→</kbd>
          </span>
          <Link
            href={nextHref}
            className="rounded-xl bg-[#15383a] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#116b65]"
          >
            {isLast ? "View session summary" : "Continue to next question →"}
          </Link>
        </div>
      )}
    </div>
  );
}

function Feedback({
  feedback,
  choices,
  skillTitle,
  learningObjective,
  questionVersionId,
  reflectionPrompt,
}: {
  feedback: NonNullable<
    Awaited<ReturnType<typeof getPracticeSessionView>>
  >["item"]["feedback"];
  choices: { id: string; content: string }[];
  skillTitle: string;
  learningObjective: string;
  questionVersionId: string;
  reflectionPrompt: string | null;
}) {
  if (!feedback) return null;
  const learnerAnswerLabel = formatLearnerAnswer(
    feedback.answerPayload,
    choices,
  );

  return (
    <div className="mt-7 space-y-5 border-t border-[#dce2dd] pt-7">
      <div
        className={`rounded-xl border p-5 ${feedback.correct ? "border-emerald-300 bg-emerald-50" : "border-orange-300 bg-orange-50"}`}
      >
        <p className="text-xs font-bold tracking-[0.12em] uppercase">
          {feedback.correct ? "Correct" : "Not quite yet"}
        </p>
        <h3 className="mt-2 font-serif text-2xl">
          {feedback.correct
            ? "Your reasoning landed on the right result."
            : `Correct answer: ${feedback.correctAnswer}`}
        </h3>
        {learnerAnswerLabel && (
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            <div className="min-w-0 rounded-lg border border-[#d6ddd7] bg-white/90 px-3.5 py-2.5 text-xs">
              <span className="block font-bold tracking-wide text-[#405b5e] uppercase">
                Your answer
              </span>
              <span className="mt-1 block font-semibold wrap-break-word text-[#15383a]">
                {learnerAnswerLabel}
              </span>
            </div>
            <div className="min-w-0 rounded-lg border border-emerald-200 bg-white/90 px-3.5 py-2.5 text-xs">
              <span className="block font-bold tracking-wide text-emerald-900 uppercase">
                Correct answer
              </span>
              <span className="mt-1 block font-semibold wrap-break-word text-[#15383a]">
                {feedback.correctAnswer}
              </span>
            </div>
          </div>
        )}
        {feedback.evaluationReason && (
          <p className="mt-2 text-sm">
            Input note: {label(feedback.evaluationReason)}
          </p>
        )}
      </div>

      <div>
        <h3 className="text-sm font-bold">Worked solution</h3>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-[#405b5e]">
          {feedback.explanation}
        </p>
      </div>

      {!feedback.correct && feedback.misconceptionAttributions.length > 0 && (
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
          <h3 className="text-sm font-bold text-blue-950">
            Reasoning pattern to revisit
          </h3>
          <ul className="mt-2 space-y-2 text-sm leading-6 text-blue-950">
            {feedback.misconceptionAttributions.map((attribution) => (
              <li key={attribution.id}>{attribution.learnerMessage}</li>
            ))}
          </ul>
        </div>
      )}

      {Object.keys(feedback.distractorRationales).length > 0 && (
        <div>
          <h3 className="text-sm font-bold">Why the other choices miss</h3>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {Object.entries(feedback.distractorRationales).map(
              ([choiceId, rationale]) => (
                <li
                  key={choiceId}
                  className="rounded-xl border border-[#dce2dd] bg-white p-4 text-sm leading-6"
                >
                  <strong className="text-[#116b65]">
                    {formatChoiceDisplay(choiceId, choices, "")}
                  </strong>
                  <span className="mt-1 block text-[#52676a]">{rationale}</span>
                </li>
              ),
            )}
          </ul>
        </div>
      )}

      <div className="rounded-xl bg-[#e8f2ee] p-4 text-sm">
        <strong>Skill: {skillTitle}</strong>
        <p className="mt-1 leading-6 text-[#47615f]">{learningObjective}</p>
      </div>

      {reflectionPrompt && (
        <div className="rounded-xl border border-[#b9d4cb] bg-white p-4 text-sm">
          <strong>Related follow-up</strong>
          <p className="mt-1 leading-6 text-[#47615f]">{reflectionPrompt}</p>
        </div>
      )}

      <ProblemReportForm
        questionVersionId={questionVersionId}
        attemptId={feedback.attemptId}
      />
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="max-w-full rounded-full bg-[#e7efeb] px-2.5 py-1 break-words text-[#47615f]">
      {children}
    </span>
  );
}

function label(value: string) {
  return value.toLocaleLowerCase("en-US").replaceAll("_", " ");
}

function formatChoiceDisplay(
  choiceId: string,
  choices: { id: string; content: string }[],
  fallbackContent = "Selected option",
) {
  const index = choices.findIndex((item) => item.id === choiceId);
  const choice = index >= 0 ? choices[index] : undefined;
  const letter =
    index >= 0
      ? getAnswerChoiceDisplayLabel(index)
      : choiceId.toLocaleUpperCase("en-US");
  const content = choice?.content ?? fallbackContent;
  return content ? `${letter}. ${content}` : `${letter}.`;
}

function formatLearnerAnswer(
  answer: LearnerAnswer | null | undefined,
  choices: { id: string; content: string }[],
): string | null {
  if (!answer) return null;
  if (answer.type === "numeric") {
    return `${answer.value}${answer.unit ? ` ${answer.unit}` : ""}`;
  }
  if (answer.type === "single_choice") {
    return formatChoiceDisplay(answer.choiceId, choices);
  }
  if (answer.type === "multiple_select") {
    return answer.choiceIds
      .map((choiceId) => formatChoiceDisplay(choiceId, choices))
      .join("; ");
  }
  return answer.itemIds
    .map(
      (itemId, index) =>
        `${index + 1}. ${formatChoiceDisplay(itemId, choices)}`,
    )
    .join("; ");
}
