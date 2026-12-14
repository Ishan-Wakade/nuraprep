import type { Metadata } from "next";
import Link from "next/link";

import { EntitlementBanner } from "@/components/billing/EntitlementBanner";
import { SectionPracticeStartForm } from "@/components/practice/SectionPracticeStartForm";
import { SectionTabs } from "@/components/practice/SectionTabs";
import { getLearnerEntitlements } from "@/data/billing";
import { getPracticeSetupData } from "@/data/practice";
import { requireLearner } from "@/lib/auth/learner";
import { getServerEnvironment } from "@/lib/env/server";
import { parseSection, TEAS7_SECTION_META } from "@/lib/practice/contracts";

import { DiagnosticStartForm } from "./diagnostic-start-form";

export const metadata: Metadata = {
  title: "TEAS diagnostic",
};

export default async function DiagnosticStartPage({
  searchParams,
}: {
  searchParams: Promise<{ section?: string | string[] }>;
}) {
  const section = parseSection((await searchParams).section);
  const [data, entitlements] = await Promise.all([
    getPracticeSetupData(section),
    getLearnerEntitlements(await requireLearner(), getServerEnvironment()),
  ]);

  const groupedAvailability = TEAS7_SECTION_META.map((meta) => {
    const skills = data.availability.filter(
      (item) => item.section === meta.code,
    );
    return {
      code: meta.code,
      label: meta.label,
      skills,
      questionCount: skills.reduce((sum, item) => sum + item.availableCount, 0),
    };
  }).filter((group) => group.skills.length > 0);

  return (
    <div className="mx-auto max-w-4xl min-w-0">
      <Link
        href="/practice"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#116b65] hover:underline"
      >
        ← Practice home
      </Link>
      <p className="mt-6 text-xs font-bold tracking-[0.14em] text-[#116b65] uppercase">
        TEAS diagnostic
      </p>
      <h1 className="mt-2.5 max-w-3xl font-serif text-4xl leading-[1.08] tracking-[-0.035em] text-[#15383a] sm:text-5xl">
        Find a defensible starting point.
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-[#405b5e]">
        This short check samples one current published question per available
        skill, up to six. Use the results to choose what to practice next.
        NuraPrep results are independent of ATI scoring.
      </p>

      <EntitlementBanner entitlements={entitlements} />
      <SectionTabs path="/practice/diagnostic" section={section} />

      <section className="mt-8 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm sm:p-7">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start">
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-serif text-2xl text-[#15383a]">
                Current coverage
              </h2>
              <span className="rounded-full border border-[#c9ddd6] bg-[#e8f2ee] px-3 py-1 text-xs font-semibold text-[#405b5e]">
                {data.availability.length} published skills ·{" "}
                {data.totalAvailable} published questions
              </span>
            </div>

            {groupedAvailability.length > 0 ? (
              <div className="mt-5 space-y-4">
                {groupedAvailability.map((group) => (
                  <div
                    key={group.code}
                    className="rounded-xl border border-[#e3e8e3] bg-[#faf8f2] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xs font-bold tracking-[0.1em] text-[#116b65] uppercase">
                        {group.label}
                      </h3>
                      <span className="text-xs font-semibold text-[#47615f]">
                        {group.skills.length}{" "}
                        {group.skills.length === 1 ? "skill" : "skills"} ·{" "}
                        {group.questionCount} questions
                      </span>
                    </div>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <li
                          key={skill.skillCode}
                          className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#c9ddd6] bg-[#e8f2ee] px-3 py-1.5 text-xs font-semibold text-[#15383a]"
                        >
                          <span className="break-words">
                            {skill.skillTitle}
                          </span>
                          <span className="shrink-0 rounded-full bg-[#fffdf8] px-1.5 py-0.5 text-[11px] font-bold text-[#405b5e]">
                            {skill.availableCount}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm leading-6 text-[#47615f]">
                No published skills are available in this view yet.
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-[#b9d9cd] bg-[#edf3ef] p-5">
            <p className="text-xs font-bold tracking-[0.1em] text-[#116b65] uppercase">
              Check-in launch
            </p>
            <p className="mt-2 text-sm leading-6 text-[#405b5e]">
              Up to 6 untimed questions sampled across distinct skills so your
              next focus area is grounded in evidence.
            </p>
            <div className="mt-4">
              {section ? (
                <SectionPracticeStartForm
                  key={section}
                  mode="diagnostic"
                  section={section}
                  availableCount={data.availability.length}
                />
              ) : (
                <DiagnosticStartForm skillCount={data.availability.length} />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-[#d6ddd7] bg-[#edf3ef] p-5 sm:p-7">
        <h2 className="font-serif text-2xl text-[#15383a]">
          How to interpret it
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          <li className="rounded-xl border border-[#d6ddd7] bg-[#fffdf8] p-4 text-sm leading-6 text-[#405b5e]">
            <strong className="block text-xs font-bold tracking-[0.08em] text-[#116b65] uppercase">
              1. Unassisted signal
            </strong>
            <span className="mt-1.5 block">
              Answer without looking up a method so the signal is useful.
            </span>
          </li>
          <li className="rounded-xl border border-[#d6ddd7] bg-[#fffdf8] p-4 text-sm leading-6 text-[#405b5e]">
            <strong className="block text-xs font-bold tracking-[0.08em] text-[#116b65] uppercase">
              2. Optional confidence
            </strong>
            <span className="mt-1.5 block">
              Confidence is optional and stored as context, not as correctness.
            </span>
          </li>
          <li className="rounded-xl border border-[#d6ddd7] bg-[#fffdf8] p-4 text-sm leading-6 text-[#405b5e]">
            <strong className="block text-xs font-bold tracking-[0.08em] text-[#116b65] uppercase">
              3. Starting hypothesis
            </strong>
            <span className="mt-1.5 block">
              One item cannot establish mastery; weak areas are starting
              hypotheses for practice.
            </span>
          </li>
        </ul>
      </section>
    </div>
  );
}
