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
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#587073]">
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

          <Link
            href={`/practice/diagnostic${suffix}`}
            className="mt-7 grid gap-4 rounded-2xl border border-[#9fc9bd] bg-[#e8f2ee] p-5 shadow-sm transition hover:border-[#4f9185] sm:grid-cols-[1fr_auto] sm:items-center sm:p-6"
          >
            <span>
              <span className="text-xs font-bold tracking-[0.12em] text-[#116b65] uppercase">
                New learner
              </span>
              <strong className="mt-2 block font-serif text-2xl">
                Take the diagnostic
              </strong>
              <span className="mt-2 block text-sm leading-6 text-[#47615f]">
                Sample the current skill coverage and get a conservative
                starting recommendation.
              </span>
            </span>
            <span className="text-sm font-bold text-[#116b65]">
              Start check-in →
            </span>
          </Link>

          <Link
            href={`/practice/adaptive${suffix}`}
            className="mt-4 grid gap-4 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm transition hover:border-[#85afa6] sm:grid-cols-[1fr_auto] sm:items-center sm:p-6"
          >
            <span>
              <span className="text-xs font-bold tracking-[0.12em] text-[#116b65] uppercase">
                Returning learner
              </span>
              <strong className="mt-2 block font-serif text-2xl">
                Continue with adaptive practice
              </strong>
              <span className="mt-2 block text-sm leading-6 text-[#47615f]">
                Build an inspectable session from your saved performance,
                confidence, misconceptions, and review timing.
              </span>
            </span>
            <span className="text-sm font-bold text-[#116b65]">
              View priorities →
            </span>
          </Link>

          <Link
            href={`/practice/test${suffix}`}
            className="mt-4 grid gap-4 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm transition hover:border-[#85afa6] sm:grid-cols-[1fr_auto] sm:items-center sm:p-6"
          >
            <span>
              <span className="text-xs font-bold tracking-[0.12em] text-[#116b65] uppercase">
                Exam rehearsal
              </span>
              <strong className="mt-2 block font-serif text-2xl">
                Take a timed section or full mock
              </strong>
              <span className="mt-2 block text-sm leading-6 text-[#47615f]">
                Check the reviewed bank against each section’s blueprint before
                starting.
              </span>
            </span>
            <span className="text-sm font-bold text-[#116b65]">
              Check readiness →
            </span>
          </Link>

          <Link
            href={`/practice/progress${suffix}`}
            className="mt-4 grid gap-4 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm transition hover:border-[#85afa6] sm:grid-cols-[1fr_auto] sm:items-center sm:p-6"
          >
            <span>
              <span className="text-xs font-bold tracking-[0.12em] text-[#116b65] uppercase">
                Progress and planning
              </span>
              <strong className="mt-2 block font-serif text-2xl">
                Estimate readiness and build a study plan
              </strong>
              <span className="mt-2 block text-sm leading-6 text-[#47615f]">
                Save a versioned internal estimate with uncertainty, then edit
                the recommended weekly priorities.
              </span>
            </span>
            <span className="text-sm font-bold text-[#116b65]">
              View progress →
            </span>
          </Link>

          <div className="mt-8 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm sm:p-7">
            {entitlements.canPracticeMoreToday ? (
              <PracticeSetupForm
                key={section ?? "all"}
                section={section}
                skills={data.availability}
                totalAvailable={data.totalAvailable}
                defaultSkillCode={defaultSkillCode}
              />
            ) : (
              <p className="text-sm leading-6">
                You’ve reached your daily Free practice limit. You can still
                take the diagnostic.
              </p>
            )}
          </div>
        </section>

        <aside className="min-w-0 space-y-5">
          <section className="rounded-2xl border border-[#9fc9bd] bg-[#e8f2ee] p-5">
            <h2 className="font-serif text-2xl">
              Review Due &amp; Missed Skills
            </h2>
            <p className="mt-2 text-sm">
              {queue.dueQuestionIds.length} questions due from completed
              sessions across {queue.dueSkills.length} skills.
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {queue.dueSkills.slice(0, 3).map((item) => (
                <li key={item.skillCode}>
                  <strong>
                    {data.availability.find(
                      (skill) => skill.skillCode === item.skillCode,
                    )?.skillTitle ?? item.skillCode}
                  </strong>{" "}
                  {item.reason}
                </li>
              ))}
            </ul>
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
            <h2 className="text-sm font-bold">Recent sessions</h2>
            {data.recentSessions.length ? (
              <ul className="mt-3 space-y-3">
                {data.recentSessions.map((session) => (
                  <li key={session.id}>
                    <Link
                      href={
                        session.status === "COMPLETED"
                          ? `/practice/${session.id}/summary`
                          : `/practice/${session.id}`
                      }
                      className="block rounded-lg border border-[#e1e5e1] p-3 text-xs hover:border-[#85afa6]"
                    >
                      <strong>{label(session.status)}</strong>
                      <span className="mt-1 block text-[#52676a]">
                        {label(session.mode)} · {session.requestedQuestionCount}{" "}
                        requested · {label(session.timingMode)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-xs leading-5 text-[#52676a]">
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
