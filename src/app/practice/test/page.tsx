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
    <div className="mx-auto max-w-5xl">
      <Link href="/practice" className="text-sm font-bold text-[#116b65]">
        ← Practice home
      </Link>
      <p className="mt-7 text-xs font-bold tracking-[0.14em] text-[#116b65] uppercase">
        Timed {label} simulation
      </p>
      <h1 className="mt-3 max-w-3xl font-serif text-4xl tracking-[-0.035em] sm:text-5xl">
        Rehearse the complete {label} section.
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-7 text-[#587073]">
        Independent TEAS 7 simulations use reviewed NuraPrep questions and a
        verified public blueprint. They are unofficial and contain no ATI
        questions.
      </p>

      <EntitlementBanner entitlements={entitlements} />
      <SectionTabs path="/practice/test" section={section} />

      <section
        aria-labelledby="section-readiness"
        className="mt-8 rounded-2xl bg-[#15383a] p-6 text-white shadow-sm sm:p-8"
      >
        <div className="grid gap-7 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.12em] text-[#acd7cc] uppercase">
              Blueprint readiness
            </p>
            <h2 id="section-readiness" className="mt-2 font-serif text-3xl">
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
            <PracticeTestStartForm
              key={section}
              section={section}
              label={`Start timed ${label} test`}
              ready={Boolean(test?.assembly.ready)}
            />
          )}
        </div>
      </section>

      {test && (
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {test.assembly.readiness.map((domain) => (
            <section
              key={domain.domainTitle}
              className="rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                <h2 className="font-serif text-2xl">{domain.domainTitle}</h2>
                <span
                  className={`rounded-full px-3 py-1.5 text-xs font-bold ${domain.deficit ? "bg-amber-100 text-amber-900" : "bg-emerald-100 text-emerald-900"}`}
                >
                  {domain.deficit ? `${domain.deficit} short` : "Ready"}
                </span>
              </div>
              <dl className="mt-5 space-y-3 text-sm">
                <Metric label="Blueprint target" value={domain.required} />
                <Metric label="Available families" value={domain.available} />
              </dl>
            </section>
          ))}
        </div>
      )}

      <section
        aria-labelledby="full-mock"
        className="mt-6 rounded-2xl bg-[#15383a] p-6 text-white shadow-sm sm:p-8"
      >
        <h2 id="full-mock" className="font-serif text-3xl">
          Full 4-Section TEAS Mock
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-[#d1e2dd]">
          The {blueprint.questions}-question, {blueprint.minutes}-minute mock
          unlocks when each section meets its verified blueprint. The sections
          share one timer and run in the order shown below.
        </p>
        <ol className="mt-5 mb-6 list-decimal space-y-2 pl-5 text-sm">
          {data.sections.map(({ section, label, test }) => {
            const missing = test?.assembly.readiness
              .filter((domain) => domain.deficit > 0)
              .reduce((total, domain) => total + domain.deficit, 0);
            return (
              <li key={section}>
                <strong>{label}</strong>
                <span className="ml-2 text-[#d1e2dd]">
                  {!test
                    ? "Verified blueprint pending"
                    : test.assembly.ready
                      ? "Ready"
                      : missing
                        ? `${missing} more reviewed questions needed`
                        : "More reviewed coverage needed"}
                </span>
              </li>
            );
          })}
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

      <section className="mt-6 rounded-2xl border border-[#d6ddd7] bg-[#edf3ef] p-6">
        <h2 className="font-serif text-2xl">How the test is assembled</h2>
        <ul className="mt-4 space-y-3 text-sm leading-6 text-[#47615f]">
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
            Assembler version <code>{data.assemblerVersion}</code>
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
    <div className="flex items-center justify-between gap-4 border-b border-[#e2e6e2] pb-3 last:border-0">
      <dt className="text-[#52676a]">{label}</dt>
      <dd className="font-bold">{value}</dd>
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
