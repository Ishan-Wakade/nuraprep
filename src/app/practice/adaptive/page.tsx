import type { Metadata } from "next";
import Link from "next/link";

import { EntitlementBanner } from "@/components/billing/EntitlementBanner";
import { SectionPracticeStartForm } from "@/components/practice/SectionPracticeStartForm";
import { SectionTabs } from "@/components/practice/SectionTabs";
import { getAdaptiveSetupData } from "@/data/adaptive";
import { getLearnerEntitlements } from "@/data/billing";
import { requireLearner } from "@/lib/auth/learner";
import { getServerEnvironment } from "@/lib/env/server";
import { parseSection, type PracticeSection } from "@/lib/practice/contracts";

import { AdaptiveStartForm } from "./adaptive-start-form";

export const metadata: Metadata = {
  title: "Adaptive TEAS practice",
};

export default async function AdaptivePracticePage({
  searchParams,
}: {
  searchParams: Promise<{ section?: string | string[] }>;
}) {
  const section = parseSection((await searchParams).section);
  const entitlements = await getLearnerEntitlements(
    await requireLearner(),
    getServerEnvironment(),
  );
  const data = entitlements.canUseAdaptiveStudyPlan
    ? await getAdaptiveSetupData(section)
    : null;

  return (
    <div className="mx-auto max-w-5xl min-w-0">
      <Link
        href="/practice"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#116b65] hover:underline"
      >
        ← Practice home
      </Link>
      <p className="mt-6 text-xs font-bold tracking-[0.14em] text-[#116b65] uppercase">
        Adaptive TEAS practice
      </p>
      <h1 className="mt-2.5 max-w-3xl font-serif text-4xl leading-[1.08] tracking-[-0.035em] text-[#15383a] sm:text-5xl">
        Practice where the evidence points.
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-7 text-[#405b5e]">
        The current baseline is deterministic and inspectable. It weighs
        correctness, recency, confidence, misconceptions, prerequisite gaps,
        spaced review, response-format exposure, and recent repetition. These
        are internal learning estimates, not ATI score predictions.
      </p>

      <EntitlementBanner entitlements={entitlements} />
      <SectionTabs path="/practice/adaptive" section={section} />

      {data ? (
        data.availableQuestionCount > 0 && (
          <AdaptivePracticeDetails data={data} section={section} />
        )
      ) : (
        <p className="mt-8 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 text-sm leading-6 text-[#405b5e] shadow-sm">
          Adaptive practice and personalized study plans are included with Pro.
        </p>
      )}
    </div>
  );
}

function AdaptivePracticeDetails({
  data,
  section,
}: {
  data: Awaited<ReturnType<typeof getAdaptiveSetupData>>;
  section?: PracticeSection;
}) {
  return (
    <>
      <section className="mt-8 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm sm:p-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <h2 className="font-serif text-2xl text-[#15383a]">
              Build the next session
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#405b5e]">
              {data.availableQuestionCount} current published questions ·{" "}
              {data.totalAttemptCount} saved attempts informing this plan
            </p>
          </div>
          <div className="min-w-0">
            {section ? (
              <SectionPracticeStartForm
                key={section}
                mode="adaptive"
                section={section}
                availableCount={data.availableQuestionCount}
              />
            ) : (
              <AdaptiveStartForm
                availableQuestionCount={data.availableQuestionCount}
              />
            )}
          </div>
        </div>
      </section>

      {data.totalAttemptCount === 0 && (
        <div className="mt-5 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-950">
          There is no learner history yet. The first session prioritizes unseen
          coverage and uncertainty. For a broader starting signal, take the{" "}
          <Link
            href={
              section
                ? `/practice/diagnostic?section=${section}`
                : "/practice/diagnostic"
            }
            className="font-bold underline"
          >
            diagnostic
          </Link>
          .
        </div>
      )}

      <section className="mt-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-bold tracking-[0.12em] text-[#116b65] uppercase">
              Inspectable priorities
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#15383a]">
              Why skills rank here
            </h2>
          </div>
          <span className="rounded-full border border-[#d6ddd7] bg-[#fffdf8] px-3 py-1 text-xs font-semibold text-[#47615f]">
            {data.modelVersion}
          </span>
        </div>

        <ol className="mt-5 grid gap-4 md:grid-cols-2">
          {data.priorities.map((priority, index) => {
            const masteryWidth = Math.max(
              0,
              Math.min(100, priority.masteryPercent),
            );
            return (
              <li
                key={priority.skillCode}
                className="min-w-0 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold tracking-[0.04em] text-[#116b65]">
                      Priority {index + 1}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl leading-tight text-[#15383a] break-words">
                      {priority.skillTitle}
                    </h3>
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-3 py-1 text-xs font-bold ${
                      priority.reviewDue
                        ? "border-amber-300 bg-amber-100 text-amber-950"
                        : "border-[#b9d9cd] bg-[#e8f2ee] text-[#15383a]"
                    }`}
                  >
                    {priority.reviewDue ? "Review due" : "Scheduled"}
                  </span>
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#405b5e]">
                    <span>Mastery estimate</span>
                    <span className="font-bold text-[#15383a] tabular-nums">
                      {priority.masteryPercent}%
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={`${priority.skillTitle} mastery estimate`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={priority.masteryPercent}
                    className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#e2ebe6]"
                  >
                    <div
                      className="h-full rounded-full bg-[#116b65]"
                      style={{ width: `${masteryWidth}%` }}
                    />
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <Metric
                    label="Internal estimate"
                    value={`${priority.masteryPercent}%`}
                  />
                  <Metric
                    label="Uncertainty"
                    value={`${priority.uncertaintyPercent}%`}
                  />
                  <Metric
                    label="Evidence"
                    value={`${priority.attemptCount} attempts`}
                  />
                  <Metric
                    label="Next level"
                    value={label(priority.targetDifficulty)}
                  />
                </div>
                <p className="mt-4 border-t border-[#e7ebe6] pt-3 text-xs leading-5 text-[#47615f]">
                  Priority score {priority.priority.toFixed(3)} · prerequisite
                  gap {priority.prerequisiteGap.toFixed(3)} ·{" "}
                  {priority.nextReviewAt
                    ? `next review ${formatDate(priority.nextReviewAt)}`
                    : "new skill"}
                </p>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}

function Metric({
  label: metricLabel,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="min-w-0 rounded-xl bg-[#edf3ef] p-3">
      <span className="block text-xs font-medium text-[#47615f]">
        {metricLabel}
      </span>
      <strong className="mt-1 block text-sm font-bold text-[#15383a] break-words">
        {value}
      </strong>
    </div>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(new Date(value));
}

function label(value: string) {
  return value.toLocaleLowerCase("en-US").replaceAll("_", " ");
}
