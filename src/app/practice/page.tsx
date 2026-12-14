import type { Metadata } from "next";
import Link from "next/link";

import { EntitlementBanner } from "@/components/billing/EntitlementBanner";
import { getLearnerEntitlements } from "@/data/billing";
import { SectionTabs } from "@/components/practice/SectionTabs";
import { parseSection, TEAS7_SECTION_META } from "@/lib/practice/contracts";
import {
  getPracticeSetupData,
  getReviewQueue,
  publishedSectionCounts,
} from "@/data/practice";
import { requireLearner } from "@/lib/auth/learner";
import { getServerEnvironment } from "@/lib/env/server";

import { PracticeSetupForm, ReviewStartForm } from "./practice-setup-form";

export const metadata: Metadata = {
  title: "Topic practice",
};

export default async function PracticeSetupPage({
  searchParams,
}: {
  searchParams: Promise<{ skill?: string; section?: string }>;
}) {
  const [{ skill, section: rawSection }, identity] = await Promise.all([
    searchParams,
    requireLearner(),
  ]);
  const section = parseSection(rawSection);
  const [data, queue, entitlements, sectionCounts] = await Promise.all([
    getPracticeSetupData(section),
    getReviewQueue(identity.subject, section),
    getLearnerEntitlements(identity, getServerEnvironment()),
    publishedSectionCounts(),
  ]);
  const sectionLabel =
    TEAS7_SECTION_META.find((meta) => meta.code === section)?.label ??
    (data.availability.every((item) => item.section === "MATH")
      ? "Math"
      : "practice");
  const suffix = section ? `?section=${section}` : "";
  const defaultSkillCode = data.availability.some(
    (item) => item.skillCode === skill,
  )
    ? skill
    : undefined;
  const resumeSession = data.recentSessions.find(
    (session) => session.status === "IN_PROGRESS",
  );
  const resumeTotal = Math.max(1, resumeSession?.requestedQuestionCount ?? 1);
  const resumePercent = resumeSession
    ? Math.min(
        100,
        Math.round((resumeSession.answeredCount / resumeTotal) * 100),
      )
    : 0;

  return (
    <div>
      <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_300px]">
        <section className="min-w-0">
          <p className="text-xs font-bold tracking-[0.14em] text-[#116b65] uppercase">
            Topic practice
          </p>
          <h1 className="mt-3 max-w-2xl font-serif text-4xl tracking-[-0.035em] sm:text-5xl">
            Build a focused {sectionLabel} session.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#405b5e]">
            Choose what to work on and how you want to pace it. Only explicitly
            published question versions can enter a learner session.
          </p>

          <SectionTabs
            path="/practice"
            section={section}
            counts={sectionCounts}
          />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-[#d6ddd7] bg-[#fffdf8] p-3.5 shadow-sm">
              <span className="block text-[11px] font-bold tracking-wide text-[#405b5e] uppercase">
                Published items
              </span>
              <strong className="mt-1 block font-serif text-2xl text-[#15383a]">
                {data.totalAvailable}
              </strong>
            </div>
            <div className="rounded-xl border border-[#d6ddd7] bg-[#fffdf8] p-3.5 shadow-sm">
              <span className="block text-[11px] font-bold tracking-wide text-[#405b5e] uppercase">
                Covered skills
              </span>
              <strong className="mt-1 block font-serif text-2xl text-[#15383a]">
                {data.availability.length}
              </strong>
            </div>
            <div className="col-span-2 rounded-xl border border-[#d6ddd7] bg-[#fffdf8] p-3.5 shadow-sm sm:col-span-1">
              <span className="block text-[11px] font-bold tracking-wide text-[#405b5e] uppercase">
                Due for review
              </span>
              <strong className="mt-1 block font-serif text-2xl text-[#116b65]">
                {queue.dueQuestionIds.length}
              </strong>
            </div>
          </div>
          <EntitlementBanner entitlements={entitlements} />

          {resumeSession ? (
            <section
              aria-labelledby="resume-session-heading"
              className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#7fb5aa] bg-[#e8f2ee] p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#9fc9bd] bg-[#fffdf8] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#116b65] uppercase">
                    {modeLabel(resumeSession.mode)} ·{" "}
                    {label(resumeSession.timingMode)}
                  </span>
                  <span className="text-xs font-semibold text-[#405b5e]">
                    {resumeSession.answeredCount} of{" "}
                    {resumeSession.requestedQuestionCount} answered
                  </span>
                </div>
                <h2
                  id="resume-session-heading"
                  className="mt-2 font-serif text-2xl text-[#15383a]"
                >
                  Continue where you left off
                </h2>
                <div
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-[#cde2db]"
                >
                  <div
                    className="h-full rounded-full bg-[#116b65]"
                    style={{ width: `${resumePercent}%` }}
                  />
                </div>
              </div>
              <Link
                href={`/practice/${resumeSession.id}`}
                className="inline-flex shrink-0 items-center justify-center rounded-xl bg-[#116b65] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#0b4c49]"
              >
                Resume session →
              </Link>
            </section>
          ) : null}

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Link
              href={`/practice/diagnostic${suffix}`}
              className="flex flex-col justify-between gap-3 rounded-2xl border border-[#9fc9bd] bg-[#e8f2ee] p-5 shadow-sm transition hover:border-[#4f9185]"
            >
              <div>
                <span className="text-xs font-bold tracking-[0.12em] text-[#116b65] uppercase">
                  New learner
                </span>
                <strong className="mt-1.5 block font-serif text-xl text-[#15383a]">
                  Take the diagnostic
                </strong>
                <span className="mt-1.5 block text-sm leading-6 text-[#47615f]">
                  Sample the current skill coverage and get a conservative
                  starting recommendation.
                </span>
              </div>
              <span className="text-sm font-bold text-[#116b65]">
                Start check-in →
              </span>
            </Link>

            <Link
              href={`/practice/adaptive${suffix}`}
              className="flex flex-col justify-between gap-3 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm transition hover:border-[#85afa6]"
            >
              <div>
                <span className="text-xs font-bold tracking-[0.12em] text-[#116b65] uppercase">
                  Returning learner
                </span>
                <strong className="mt-1.5 block font-serif text-xl text-[#15383a]">
                  Continue with adaptive practice
                </strong>
                <span className="mt-1.5 block text-sm leading-6 text-[#47615f]">
                  Build an inspectable session from your saved performance,
                  confidence, and review timing.
                </span>
              </div>
              <span className="text-sm font-bold text-[#116b65]">
                View priorities →
              </span>
            </Link>

            <Link
              href={`/practice/test${suffix}`}
              className="flex flex-col justify-between gap-3 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm transition hover:border-[#85afa6]"
            >
              <div>
                <span className="text-xs font-bold tracking-[0.12em] text-[#116b65] uppercase">
                  Exam rehearsal
                </span>
                <strong className="mt-1.5 block font-serif text-xl text-[#15383a]">
                  Take a timed section or full mock
                </strong>
                <span className="mt-1.5 block text-sm leading-6 text-[#47615f]">
                  Check the reviewed bank against each section’s blueprint
                  before starting.
                </span>
              </div>
              <span className="text-sm font-bold text-[#116b65]">
                Check readiness →
              </span>
            </Link>

            <Link
              href={`/practice/progress${suffix}`}
              className="flex flex-col justify-between gap-3 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm transition hover:border-[#85afa6]"
            >
              <div>
                <span className="text-xs font-bold tracking-[0.12em] text-[#116b65] uppercase">
                  Progress and planning
                </span>
                <strong className="mt-1.5 block font-serif text-xl text-[#15383a]">
                  Estimate readiness and build a study plan
                </strong>
                <span className="mt-1.5 block text-sm leading-6 text-[#47615f]">
                  Save a versioned internal estimate with uncertainty, then edit
                  your weekly priorities.
                </span>
              </div>
              <span className="text-sm font-bold text-[#116b65]">
                View progress →
              </span>
            </Link>
          </div>

          <div className="mt-6 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm sm:p-7">
            <div className="mb-5 border-b border-[#e8ece8] pb-4">
              <h2 className="font-serif text-2xl text-[#15383a]">
                Custom practice builder
              </h2>
              <p className="mt-1 text-sm text-[#47615f]">
                Pick a quick-start preset or customize your topic, difficulty,
                question format, and pacing.
              </p>
            </div>
            {entitlements.canPracticeMoreToday ? (
              <PracticeSetupForm
                key={section ?? "all"}
                section={section}
                skills={data.availability}
                totalAvailable={data.totalAvailable}
                defaultSkillCode={defaultSkillCode}
              />
            ) : (
              <p className="text-sm leading-6 text-[#405b5e]">
                You’ve reached your daily Free practice limit. You can still
                take the diagnostic.
              </p>
            )}
          </div>
        </section>

        <aside className="min-w-0 space-y-5">
          <section className="rounded-2xl border border-[#9fc9bd] bg-[#e8f2ee] p-5 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-serif text-2xl text-[#15383a]">
                Review Due &amp; Missed Skills
              </h2>
              <span className="shrink-0 rounded-full border border-[#9fc9bd] bg-[#fffdf8] px-2.5 py-1 text-xs font-bold text-[#116b65]">
                {queue.dueQuestionIds.length} due
              </span>
            </div>
            <p className="mt-2 text-sm leading-6 text-[#405b5e]">
              {queue.dueQuestionIds.length} questions due from completed
              sessions across {queue.dueSkills.length} skills.
            </p>
            {queue.dueSkills.length > 0 ? (
              <ul className="mt-3 space-y-2 text-sm">
                {queue.dueSkills.slice(0, 3).map((item) => (
                  <li
                    key={item.skillCode}
                    className="rounded-xl border border-[#c3dad2] bg-[#fffdf8]/90 px-3 py-2.5 text-xs leading-5 text-[#405b5e]"
                  >
                    <strong className="block text-sm text-[#15383a]">
                      {data.availability.find(
                        (skillItem) => skillItem.skillCode === item.skillCode,
                      )?.skillTitle ?? item.skillCode}
                    </strong>
                    <span>{item.reason}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {entitlements.canPracticeMoreToday &&
              queue.dueQuestionIds.length > 0 && (
                <ReviewStartForm section={section} />
              )}
          </section>

          <section className="rounded-2xl bg-[#15383a] p-5 text-white shadow-sm">
            <p className="text-[11px] font-bold tracking-[0.12em] text-[#acd7cc] uppercase">
              {data.identity.mode === "authenticated"
                ? "Signed in securely"
                : "Local development access"}
            </p>
            <h2 className="mt-2 font-serif text-2xl">
              {data.identity.displayName}
            </h2>
            <p className="mt-3 text-xs leading-5 text-[#d3e4df]">
              {data.identity.mode === "authenticated"
                ? "Your saved progress is scoped to this account. NuraPrep never stores your Google password."
                : "This temporary identity is automatically unavailable in production."}
            </p>
          </section>

          <section className="rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm">
            <h2 className="text-sm font-bold text-[#15383a]">
              Recent sessions
            </h2>
            {data.recentSessions.length ? (
              <ul className="mt-3 space-y-2.5">
                {data.recentSessions.map((session) => {
                  const isCompleted = session.status === "COMPLETED";
                  const isInProgress = session.status === "IN_PROGRESS";
                  const statusText = isInProgress
                    ? "In progress"
                    : isCompleted
                      ? "Completed"
                      : label(session.status);
                  const badgeClass = isInProgress
                    ? "bg-[#fef3c7] text-[#78350f]"
                    : isCompleted
                      ? "bg-[#e8f2ee] text-[#116b65]"
                      : "bg-[#edf3ef] text-[#405b5e]";

                  return (
                    <li key={session.id}>
                      <Link
                        href={
                          isCompleted
                            ? `/practice/${session.id}/summary`
                            : `/practice/${session.id}`
                        }
                        className="block rounded-xl border border-[#e1e5e1] bg-[#fcfbf7] p-3 text-xs transition hover:border-[#85afa6] hover:bg-white"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${badgeClass}`}
                          >
                            {statusText}
                          </span>
                          <span className="font-semibold text-[#405b5e]">
                            {session.answeredCount}/
                            {session.requestedQuestionCount}
                          </span>
                        </div>
                        <span className="mt-2 block font-semibold text-[#15383a]">
                          {modeLabel(session.mode)}
                        </span>
                        <span className="mt-0.5 block text-[#47615f]">
                          {label(session.timingMode)} ·{" "}
                          {session.requestedQuestionCount} questions
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-3 text-xs leading-5 text-[#47615f]">
                Your completed and in-progress sessions will appear here.
              </p>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}

function label(value: string) {
  return value.toLocaleLowerCase("en-US").replaceAll("_", " ");
}

function modeLabel(mode: string) {
  switch (mode) {
    case "TOPIC_PRACTICE":
      return "Topic practice";
    case "DIAGNOSTIC":
      return "Diagnostic";
    case "ADAPTIVE":
      return "Adaptive practice";
    case "PRACTICE_TEST":
      return "Timed test";
    default:
      return label(mode);
  }
}
