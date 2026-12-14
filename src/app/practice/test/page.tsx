import type { Metadata } from "next";
import Link from "next/link";

import { EntitlementBanner } from "@/components/billing/EntitlementBanner";
import { SectionTabs } from "@/components/practice/SectionTabs";
import { getLearnerEntitlements } from "@/data/billing";
import { getPracticeTestSetupData } from "@/data/practice-test";
import { requireLearner } from "@/lib/auth/learner";
import { getServerEnvironment } from "@/lib/env/server";
import {
  parseSection,
  TEAS7_SECTION_META,
  type PracticeSection,
} from "@/lib/practice/contracts";

import { PracticeTestStartForm } from "./practice-test-start-form";

type Props = {
  searchParams: Promise<{ section?: string | string[] }>;
};

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const section = parseSection((await searchParams).section) ?? "MATH";
  return { title: `Timed ${sectionLabel(section)} simulation` };
}

export default async function PracticeTestStartPage({ searchParams }: Props) {
  const section = parseSection((await searchParams).section) ?? "MATH";
  const [data, identity] = await Promise.all([
    getPracticeTestSetupData(),
    requireLearner(),
  ]);
  const entitlements = await getLearnerEntitlements(
    identity,
    getServerEnvironment(),
  );
  const selected = data.sections.find((entry) => entry.section === section);
  const label = sectionLabel(section);
  const test = selected?.test;
  const sourceUrl = test ? httpsUrl(test.specification.sourceUrl) : undefined;
  const fullReady = data.sections.every((entry) => entry.test?.assembly.ready);
  const blueprint = TEAS7_SECTION_META.reduce(
    (total, entry) => {
      const specification = data.sections.find(
        ({ section }) => section === entry.code,
      )?.test?.specification;
      return {
        questions:
          total.questions +
          (specification?.totalQuestions ?? entry.blueprintQuestions),
        minutes:
          total.minutes +
          (specification?.durationMinutes ?? entry.blueprintMinutes),
      };
    },
    { questions: 0, minutes: 0 },
  );

  return (
    <div className="mx-auto max-w-5xl min-w-0">
      <Link
        href="/practice"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#116b65] hover:underline"
      >
        ← Practice home
      </Link>
      <p className="mt-6 text-xs font-bold tracking-[0.14em] text-[#116b65] uppercase">
        Timed {label} simulation
      </p>
      <h1 className="mt-2.5 max-w-3xl font-serif text-4xl leading-[1.08] tracking-[-0.035em] text-[#15383a] sm:text-5xl">
        Rehearse the complete {label} section.
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-7 text-[#405b5e]">
        Independent TEAS 7 simulations use reviewed NuraPrep questions and a
        verified public blueprint. They are unofficial and contain no ATI
        questions.
      </p>

      <EntitlementBanner entitlements={entitlements} />
      <SectionTabs path="/practice/test" section={section} />

      <section
        aria-labelledby="section-readiness"
        className="mt-8 rounded-2xl bg-[#15383a] p-5 text-white shadow-sm sm:p-8"
      >
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="text-xs font-bold tracking-[0.12em] text-[#acd7cc] uppercase">
                Blueprint readiness
              </p>
              {test && (
                <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-[#e6f3ef]">
                  {test.specification.totalQuestions} questions ·{" "}
                  {test.specification.durationMinutes} min
                </span>
              )}
            </div>
            <h2 id="section-readiness" className="mt-2.5 font-serif text-3xl">
              {test?.assembly.ready
                ? "Reviewed bank ready"
                : "More reviewed coverage needed"}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#d1e2dd]">
              {test
                ? `${test.specification.totalQuestions} questions in ${test.specification.durationMinutes} minutes. ${test.assembly.uniqueCandidateCount} unique current question families are available.`
                : "This timed section needs a verified exam specification and reviewed question coverage."}
            </p>
          </div>
          {entitlements.canStartTimedPracticeTest && (
            <div className="shrink-0">
              <PracticeTestStartForm
                key={section}
                section={section}
                label={`Start timed ${label} test`}
                ready={Boolean(test?.assembly.ready)}
              />
            </div>
          )}
        </div>
      </section>

      {test && (
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {test.assembly.readiness.map((domain) => {
            const coveragePercent = Math.min(
              100,
              Math.round(
                (domain.available / Math.max(1, domain.required)) * 100,
              ),
            );
            return (
              <section
                key={domain.domainTitle}
                className="min-w-0 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h2 className="font-serif text-2xl leading-tight text-[#15383a]">
                    {domain.domainTitle}
                  </h2>
                  <span
                    className={`shrink-0 rounded-full border px-3 py-1 text-xs font-bold ${
                      domain.deficit
                        ? "border-amber-300 bg-amber-100 text-amber-950"
                        : "border-emerald-300 bg-emerald-100 text-emerald-950"
                    }`}
                  >
                    {domain.deficit ? `${domain.deficit} short` : "Ready"}
                  </span>
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#405b5e]">
                    <span>Blueprint coverage</span>
                    <span className="font-bold text-[#15383a] tabular-nums">
                      {coveragePercent}%
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={`${domain.domainTitle} blueprint coverage`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={coveragePercent}
                    className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#e2ebe6]"
                  >
                    <div
                      className={`h-full rounded-full ${
                        domain.deficit ? "bg-amber-600" : "bg-[#116b65]"
                      }`}
                      style={{ width: `${coveragePercent}%` }}
                    />
                  </div>
                </div>

                <dl className="mt-5 space-y-3 text-sm">
                  <Metric label="Blueprint target" value={domain.required} />
                  <Metric label="Available families" value={domain.available} />
                </dl>
              </section>
            );
          })}
        </div>
      )}

      <section
        aria-labelledby="full-mock"
        className="mt-6 rounded-2xl bg-[#15383a] p-5 text-white shadow-sm sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold tracking-[0.12em] text-[#acd7cc] uppercase">
              Complete exam rehearsal
            </p>
            <h2 id="full-mock" className="mt-2 font-serif text-3xl">
              Full 4-Section TEAS Mock
            </h2>
          </div>
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-[#e6f3ef]">
            {blueprint.questions} questions · {blueprint.minutes} min
          </span>
        </div>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-[#d1e2dd]">
          The {blueprint.questions}-question, {blueprint.minutes}-minute mock
          unlocks when each section meets its verified blueprint. The sections
          share one timer and run in the order shown below.
        </p>

        <ol className="mt-5 mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {data.sections.map(
            ({ section: code, label: stepLabel, test: sectionTest }, index) => {
              const meta = TEAS7_SECTION_META.find(
                (entry) => entry.code === code,
              );
              const missing = sectionTest?.assembly.readiness
                .filter((domain) => domain.deficit > 0)
                .reduce((total, domain) => total + domain.deficit, 0);
              const ready = Boolean(sectionTest?.assembly.ready);
              const statusText = !sectionTest
                ? "Verified blueprint pending"
                : ready
                  ? "Ready"
                  : missing
                    ? `${missing} more reviewed questions needed`
                    : "More reviewed coverage needed";

              return (
                <li
                  key={code}
                  className="min-w-0 rounded-xl border border-white/15 bg-white/[0.07] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold tracking-[0.08em] text-[#acd7cc] uppercase">
                      Step {index + 1}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                        ready
                          ? "bg-emerald-200/20 text-[#b9f0d8]"
                          : "bg-amber-200/20 text-[#fde6b8]"
                      }`}
                    >
                      {ready ? "Ready" : "Pending"}
                    </span>
                  </div>
                  <strong className="mt-2 block text-base font-bold text-white">
                    {stepLabel}
                  </strong>
                  {meta && (
                    <p className="mt-1 text-xs text-[#cde0da]">
                      {sectionTest?.specification.totalQuestions ??
                        meta.blueprintQuestions}{" "}
                      questions ·{" "}
                      {sectionTest?.specification.durationMinutes ??
                        meta.blueprintMinutes}{" "}
                      min
                    </p>
                  )}
                  <p className="mt-2 text-xs leading-5 text-[#d1e2dd]">
                    {statusText}
                  </p>
                </li>
              );
            },
          )}
        </ol>

        {entitlements.canStartTimedPracticeTest ? (
          <PracticeTestStartForm
            ready={fullReady}
            label="Start full TEAS mock"
          />
        ) : (
          <p className="text-sm font-semibold text-[#d1e2dd]">
            Timed tests are included with Pro.
          </p>
        )}
      </section>

      <section className="mt-6 rounded-2xl border border-[#d6ddd7] bg-[#edf3ef] p-5 sm:p-7">
        <h2 className="font-serif text-2xl text-[#15383a]">
          How the test is assembled
        </h2>
        <ul className="mt-4 space-y-3 text-sm leading-6 text-[#405b5e]">
          <li>
            Question counts, timing, and scored domain targets come from the
            verified public blueprint.
          </li>
          <li>
            NuraPrep allocates unscored slots proportionally across domains as
            an internal approximation.
          </li>
          <li>
            Each question family appears at most once. Difficulty and response
            formats vary across the reviewed bank.
          </li>
          <li>
            Assembler version{" "}
            <code className="rounded bg-[#fffdf8] px-1.5 py-0.5 text-xs font-semibold text-[#15383a]">
              {data.assemblerVersion}
            </code>
          </li>
        </ul>
        {sourceUrl && (
          <a
            href={sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex text-sm font-bold text-[#116b65] underline"
          >
            View the public ATI exam details
          </a>
        )}
      </section>

      {(!test?.assembly.ready || !fullReady) &&
        entitlements.canStartTimedPracticeTest && (
          <p className="mt-5 text-sm leading-6 text-amber-950">
            To unlock more tests, an owner can publish reviewed questions
            through the{" "}
            <Link href="/review" className="font-bold underline">
              review queue
            </Link>
            .
          </p>
        )}
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#e2e6e2] pb-3 last:border-0 last:pb-0">
      <dt className="text-[#47615f]">{label}</dt>
      <dd className="font-bold text-[#15383a] tabular-nums">{value}</dd>
    </div>
  );
}

function sectionLabel(section: PracticeSection) {
  return (
    TEAS7_SECTION_META.find(({ code }) => code === section)?.label ?? "TEAS"
  );
}

function httpsUrl(value: string) {
  const url = URL.parse(value);
  return url?.protocol === "https:" ? url.href : undefined;
}
