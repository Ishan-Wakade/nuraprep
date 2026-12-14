import type { Metadata } from "next";
import Link from "next/link";

import { EntitlementBanner } from "@/components/billing/EntitlementBanner";
import { SectionTabs } from "@/components/practice/SectionTabs";
import { ReadinessTrend } from "@/components/readiness-trend";
import { getLearnerEntitlements } from "@/data/billing";
import { publishedSectionCounts } from "@/data/practice";
import { getScoreDashboardData } from "@/data/score";
import { requireLearner } from "@/lib/auth/learner";
import { getServerEnvironment } from "@/lib/env/server";
import {
  parseSection,
  TEAS7_SECTION_META,
  type PracticeSection,
} from "@/lib/practice/contracts";
import type { CompositeTeasReadinessResult } from "@/lib/score/estimator";

import {
  GenerateEstimateButton,
  StudyPlanItemForm,
  StudyPlanPreferencesForm,
} from "./score-controls";

export const metadata: Metadata = {
  title: "Progress and study plan",
};

export default async function ProgressPage({
  searchParams,
}: {
  searchParams: Promise<{ estimate?: string; section?: string | string[] }>;
}) {
  const [{ estimate: selectedEstimateId, section: selectedSection }, identity] =
    await Promise.all([searchParams, requireLearner()]);
  const section = parseSection(selectedSection);
  const activeSection = section ?? "MATH";
  const sectionLabel = getSectionLabel(activeSection);
  const [data, entitlements, sectionCounts] = await Promise.all([
    getScoreDashboardData(selectedEstimateId, section),
    getLearnerEntitlements(identity, getServerEnvironment()),
    publishedSectionCounts(),
  ]);
  const canEditPlan = entitlements.canUseAdaptiveStudyPlan;
  const activityAccuracy =
    data.progress.attemptCount > 0
      ? Math.round(
          (data.progress.correctCount / data.progress.attemptCount) * 100,
        )
      : null;

  return (
    <div className="mx-auto max-w-5xl">
      <Link
        href="/practice"
        className="inline-flex items-center gap-1 text-sm font-bold text-[#116b65] hover:underline"
      >
        ← Practice home
      </Link>
      <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-bold tracking-[0.14em] text-[#116b65] uppercase">
            Progress and planning
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl tracking-[-0.035em] sm:text-5xl">
            Turn practice evidence into a next step.
          </h1>
        </div>
        {data.estimate && canEditPlan && (
          <div className="shrink-0">
            <GenerateEstimateButton section={activeSection} compact />
          </div>
        )}
      </div>

      <EntitlementBanner entitlements={entitlements} />
      <SectionTabs
        path="/practice/progress"
        section={section}
        counts={sectionCounts}
      />

      {data.composite && (
        <CompositeReadinessCard
          composite={data.composite}
          selectedSection={section}
        />
      )}

      <section className="mt-8 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h2 className="font-serif text-2xl text-[#15383a]">
              {section
                ? `${sectionLabel} practice activity`
                : "Practice activity across all sections"}
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#405b5e]">
              {data.progress.attemptCount > 0
                ? `${data.progress.correctCount} correct out of ${data.progress.attemptCount} saved attempts (${activityAccuracy}% accuracy).`
                : "No attempts recorded yet."}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href={section ? `/practice?section=${section}` : "/practice"}
              className="rounded-xl border border-[#bdcbc4] bg-[#edf3ef] px-4 py-2.5 text-xs font-bold text-[#0b4c49] transition hover:bg-[#d9eee8]"
            >
              {section
                ? `Practice ${sectionLabel} →`
                : "Explore topic practice →"}
            </Link>
            <Link
              href={`/practice/adaptive?section=${activeSection}`}
              className="rounded-xl border border-[#d6ddd7] bg-[#fffdf8] px-4 py-2.5 text-xs font-bold text-[#15383a] transition hover:bg-[#edf3ef]"
            >
              Adaptive practice →
            </Link>
          </div>
        </div>
      </section>

      {!canEditPlan && (
        <p className="mt-4 text-sm leading-6 text-[#405b5e]">
          New score estimates and study plan edits are included with Pro. Any
          saved estimates and plans remain available to view.
        </p>
      )}

      {!data.estimate && (
        <section className="mt-8 rounded-3xl border border-[#d6ddd7] bg-[#fffdf8] p-7 shadow-sm sm:p-10">
          <p className="text-xs font-bold tracking-[0.12em] text-[#116b65] uppercase">
            No saved {sectionLabel} estimate
          </p>
          <h2 className="mt-2 font-serif text-3xl text-[#15383a]">
            {canEditPlan ? "Create an honest baseline." : "Score history"}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#405b5e]">
            NuraPrep will use your most recent attempt per unique question over
            the last 180 days. With little or no evidence, the result starts
            near a neutral prior and shows a deliberately wide interval.
          </p>
          <div className="mt-6 flex flex-wrap items-start gap-3">
            {canEditPlan && <GenerateEstimateButton section={activeSection} />}
            <Link
              href={section ? `/practice?section=${section}` : "/practice"}
              className="rounded-xl border border-[#bdcbc4] bg-[#edf3ef] px-5 py-3 text-sm font-bold text-[#0b4c49] transition hover:bg-[#d9eee8]"
            >
              Explore topic practice →
            </Link>
          </div>
        </section>
      )}
      {data.estimate && (
        <EstimateView
          data={data}
          canEditPlan={canEditPlan}
          section={activeSection}
        />
      )}
    </div>
  );
}

function CompositeReadinessCard({
  composite,
  selectedSection,
}: {
  composite: CompositeTeasReadinessResult;
  selectedSection?: PracticeSection;
}) {
  return (
    <section
      aria-labelledby="composite-heading"
      className="mt-8 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm sm:p-7"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2
          id="composite-heading"
          className="font-serif text-3xl text-[#15383a]"
        >
          Composite TEAS 7 readiness
        </h2>
        <span className="rounded-full bg-[#edf3ef] px-3 py-1 text-xs font-bold text-[#405b5e]">
          {label(composite.evidenceLevel)} evidence
        </span>
      </div>
      <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <strong className="font-serif text-4xl text-[#15383a] tabular-nums">
          {formatPercent(composite.compositeEstimate)}
        </strong>
        <span className="text-sm font-medium text-[#47615f]">
          Weighted across 4 TEAS 7 sections
        </span>
      </div>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-[#405b5e]">
        NuraPrep weights each section by the number of scored questions in the
        TEAS 7 blueprint. Sections without eligible attempts use a 50% starting
        value. This estimate is for practice planning. ATI provides the official
        score.
      </p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {composite.sections.map((section) => {
          const isSelected = selectedSection === section.section;
          const masteryPercent = clampPercent(section.estimate);
          return (
            <li
              key={section.section}
              className={`flex min-w-0 flex-col justify-between rounded-xl border p-4 transition ${
                isSelected
                  ? "border-[#116b65] bg-[#e8f2ee]"
                  : "border-[#d6ddd7] bg-[#edf3ef]"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="min-w-0 font-semibold">
                  <Link
                    href={progressSectionUrl(section.section)}
                    aria-current={isSelected ? "page" : undefined}
                    className="text-[#0b4c49] underline decoration-[#116b65]/60 underline-offset-4 hover:decoration-[#0b4c49]"
                  >
                    {getSectionLabel(section.section)}{" "}
                    <span aria-hidden="true" className="whitespace-nowrap">
                      →
                    </span>
                  </Link>
                </h3>
                <span className="shrink-0 text-xs font-semibold text-[#47615f] tabular-nums">
                  {formatPercent(section.weight)}
                </span>
              </div>
              <div className="mt-3">
                <p className="text-2xl font-bold text-[#15383a] tabular-nums">
                  {formatPercent(section.estimate)}
                </p>
                <div
                  aria-hidden="true"
                  className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#d3ded8]"
                >
                  <div
                    className="h-full rounded-full bg-[#116b65]"
                    style={{ width: `${masteryPercent}%` }}
                  />
                </div>
                <p className="mt-2.5 text-xs leading-5 text-[#405b5e]">
                  {section.evidenceCount > 0
                    ? `${label(section.evidenceLevel)} evidence · ${section.evidenceCount} unique questions`
                    : "No eligible attempts yet"}
                </p>
                <p className="mt-0.5 text-xs text-[#47615f]">
                  {formatPercent(section.weight)} of composite
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function EstimateView({
  data,
  canEditPlan,
  section,
}: {
  data: Awaited<ReturnType<typeof getScoreDashboardData>> & {
    estimate: NonNullable<
      Awaited<ReturnType<typeof getScoreDashboardData>>["estimate"]
    >;
  };
  canEditPlan: boolean;
  section: PracticeSection;
}) {
  const { estimate, plan } = data;
  const features = estimate.featureSnapshot;
  const sectionLabel = getSectionLabel(section);
  return (
    <>
      <section className="mt-8 rounded-3xl bg-[#15383a] p-7 text-white shadow-sm sm:p-10">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div className="min-w-0">
            <h2 className="text-xs font-bold tracking-[0.12em] text-[#acd7cc] uppercase">
              NuraPrep {sectionLabel} readiness estimate
            </h2>
            <p className="mt-3 font-serif text-5xl tabular-nums">
              {formatBasisPoints(estimate.estimateBasisPoints)}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#d1e2dd]">
              Internal uncertainty interval:{" "}
              {formatBasisPoints(estimate.lowerBasisPoints)}–
              {formatBasisPoints(estimate.upperBasisPoints)}. NuraPrep uses the
              reviewed {sectionLabel} blueprint to estimate readiness for study
              planning. ATI provides the official score.
            </p>
          </div>
          <div className="rounded-2xl border border-[#4e7975] bg-[#214a4b] p-4 text-sm">
            <span className="block text-xs text-[#acd7cc]">Evidence depth</span>
            <strong className="mt-1 block text-xl">
              {label(estimate.evidenceLevel)}
            </strong>
            <span className="mt-2 block text-xs text-[#d1e2dd] tabular-nums">
              {estimate.evidenceCount} unique questions
            </span>
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        <Metric
          label="Timed evidence"
          value={`${features.timed.questionCount} questions`}
          detail={formatOptionalPercent(features.timed.accuracy)}
        />
        <Metric
          label="Untimed evidence"
          value={`${features.untimed.questionCount} questions`}
          detail={formatOptionalPercent(features.untimed.accuracy)}
        />
        <Metric
          label="Within item target"
          value={formatOptionalPercent(features.timed.withinTargetRate)}
          detail="Timed answers only"
        />
      </div>

      <section className="mt-6 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-6 shadow-sm">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-bold tracking-[0.12em] text-[#116b65] uppercase">
              Blueprint-weighted evidence
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#15383a]">
              By {sectionLabel} domain
            </h2>
          </div>
          <span className="min-w-0 wrap-anywhere text-xs font-semibold text-[#47615f]">
            {estimate.modelVersion}
          </span>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {features.domains.map((domain) => {
            const masteryPercent = clampPercent(domain.estimate);
            return (
              <article
                key={domain.domainTitle}
                className="min-w-0 rounded-xl border border-[#d6ddd7] bg-[#edf3ef] p-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="min-w-0 font-serif text-2xl text-[#15383a]">
                    {domain.domainTitle}
                  </h3>
                  <strong className="shrink-0 text-lg text-[#15383a] tabular-nums">
                    {formatPercent(domain.estimate)}
                  </strong>
                </div>
                <div
                  aria-hidden="true"
                  className="mt-3 h-2 overflow-hidden rounded-full bg-[#d3ded8]"
                >
                  <div
                    className="h-full rounded-full bg-[#116b65]"
                    style={{ width: `${masteryPercent}%` }}
                  />
                </div>
                <p className="mt-3 text-xs leading-5 text-[#405b5e]">
                  Interval {formatPercent(domain.lowerBound)}–
                  {formatPercent(domain.upperBound)} ·{" "}
                  {domain.uniqueQuestionCount} unique questions ·{" "}
                  {formatPercent(domain.blueprintWeight)} of the scored public
                  blueprint
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-6 shadow-sm">
        <p className="text-xs font-bold tracking-[0.12em] text-[#116b65] uppercase">
          {canEditPlan ? "Editable weekly plan" : "Saved weekly plan"}
        </p>
        <h2 className="mt-2 font-serif text-3xl text-[#15383a]">
          Focus the next study block
        </h2>
        {plan?.items.length ? (
          <ol className="mt-5 grid gap-4">
            {plan.items.map((item) => (
              <li
                key={item.id}
                className="min-w-0 rounded-xl border border-[#d9e0da] bg-[#fcfbf7] p-5"
              >
                <p className="text-xs font-bold text-[#116b65]">
                  Priority {item.priority}
                </p>
                <h3 className="mt-1 font-serif text-2xl text-[#15383a]">
                  {item.skillTitle}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#405b5e]">
                  {item.rationale}
                </p>
                {canEditPlan ? (
                  <StudyPlanItemForm item={item} />
                ) : (
                  <p className="mt-2 text-sm text-[#405b5e]">
                    {label(item.status)} · {item.targetMinutes} minutes
                  </p>
                )}
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-4 text-sm leading-6 text-[#405b5e]">
            No published skill is available for a focused plan yet. Complete
            reviewed practice after the content bank is published, then refresh
            the estimate.
          </p>
        )}
        {plan && canEditPlan && (
          <StudyPlanPreferencesForm
            planId={plan.id}
            weeklyMinutes={plan.weeklyMinutes}
            learnerNotes={plan.learnerNotes}
          />
        )}
        {plan && !canEditPlan && (
          <div className="mt-5 text-sm leading-6 text-[#405b5e]">
            <p>Weekly goal of {plan.weeklyMinutes} minutes</p>
            {plan.learnerNotes && (
              <p className="mt-2 wrap-break-word whitespace-pre-wrap">
                {plan.learnerNotes}
              </p>
            )}
          </div>
        )}
      </section>

      <section className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-6">
        <h2 className="font-serif text-2xl text-amber-950">
          How to read this estimate
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-amber-950">
          {estimate.caveats.map((caveat) => (
            <li key={caveat}>{caveat}</li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-amber-900">
          Generated {formatDate(estimate.createdAt)} ·{" "}
          {features.rawAttemptCount} raw attempts reduced to{" "}
          {features.uniqueQuestionCount} latest unique families · effective
          evidence {features.effectiveEvidence.toFixed(1)}
        </p>
      </section>

      {section === "MATH" ? (
        <ReadinessTrend
          history={data.history}
          selectedEstimateId={estimate.id}
        />
      ) : (
        <SectionEstimateHistory
          history={data.history}
          section={section}
          selectedEstimateId={estimate.id}
        />
      )}
    </>
  );
}

function SectionEstimateHistory({
  history,
  section,
  selectedEstimateId,
}: {
  history: Awaited<ReturnType<typeof getScoreDashboardData>>["history"];
  section: PracticeSection;
  selectedEstimateId: string;
}) {
  if (history.length < 2) return null;

  return (
    <section className="mt-6 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-6 shadow-sm">
      <h2 className="font-serif text-3xl text-[#15383a]">
        Saved estimate history
      </h2>
      <ul className="mt-4 divide-y divide-[#d6ddd7]">
        {history.map((item) => (
          <li
            key={item.id}
            className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-3 text-sm"
          >
            <Link
              href={progressSectionUrl(section, item.id)}
              aria-current={item.id === selectedEstimateId ? "page" : undefined}
              className="font-semibold text-[#0b4c49] underline underline-offset-4"
            >
              {formatDate(item.createdAt)}
            </Link>
            <span className="text-[#405b5e] tabular-nums">
              {formatBasisPoints(item.estimateBasisPoints)} ·{" "}
              {label(item.evidenceLevel)} evidence
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function progressSectionUrl(section: PracticeSection, estimateId?: string) {
  const params = new URLSearchParams({ section });
  if (estimateId) params.set("estimate", estimateId);
  return `/practice/progress?${params}`;
}

function getSectionLabel(section: PracticeSection) {
  return TEAS7_SECTION_META.find((item) => item.code === section)!.label;
}

function Metric({
  label: metricLabel,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="min-w-0 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm">
      <span className="text-xs font-semibold text-[#47615f]">
        {metricLabel}
      </span>
      <strong className="mt-1 block text-xl text-[#15383a] tabular-nums">
        {value}
      </strong>
      <span className="mt-2 block text-xs text-[#405b5e]">{detail}</span>
    </div>
  );
}

function clampPercent(value: number) {
  return Math.min(100, Math.max(0, Math.round(value * 100)));
}

function formatBasisPoints(value: number) {
  return `${(value / 100).toFixed(1)}%`;
}

function formatPercent(value: number) {
  return `${Math.round(value * 100)}%`;
}

function formatOptionalPercent(value: number | null) {
  return value === null ? "Not available" : formatPercent(value);
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

function label(value: string) {
  return value
    .toLowerCase()
    .replaceAll("_", " ")
    .replace(/^./, (letter) => letter.toUpperCase());
}
