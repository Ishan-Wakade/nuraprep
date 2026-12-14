import "server-only";

import { and, desc, eq, inArray, isNull } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { connection } from "next/server";

import { getDatabase } from "@/db/client";
import {
  examSpecifications,
  questionPublications,
  questions,
  questionVersions,
  skills,
} from "@/db/schema";
import { requireLearner } from "@/lib/auth/learner";
import {
  TEAS7_SECTION_META,
  type PracticeSection,
} from "@/lib/practice/contracts";
import {
  assemblePracticeTest,
  PRACTICE_TEST_ASSEMBLER_VERSION,
  type PracticeTestCandidate,
  type PracticeTestSpecification,
} from "@/lib/practice/practice-test";
import { learnerSafePublicationCondition } from "@/lib/questions/publication";

const domainSkills = alias(skills, "domain_skills");

export async function getPracticeTestSetupData() {
  await connection();
  await requireLearner();
  return {
    sections: await assembleSections(TEAS7_SECTION_META, "readiness-preview"),
    assemblerVersion: PRACTICE_TEST_ASSEMBLER_VERSION,
  };
}

export async function buildPracticeTest(
  seed: string,
  section: PracticeSection | "FULL" = "MATH",
) {
  const requested = TEAS7_SECTION_META.filter(
    (meta) => section === "FULL" || meta.code === section,
  );
  const sections = await assembleSections(requested, seed);
  if (section !== "FULL") {
    const test = sections[0]?.test;
    return test ? { ...test, sections } : undefined;
  }

  const available = sections.flatMap(({ test }) => (test ? [test] : []));
  const ready = sections.every(({ test }) => test?.assembly.ready);
  const specification = available.reduce<PracticeTestSpecification>(
    (total, test) => ({
      totalQuestions: total.totalQuestions + test.specification.totalQuestions,
      scoredQuestions:
        total.scoredQuestions + test.specification.scoredQuestions,
      unscoredQuestions:
        total.unscoredQuestions + test.specification.unscoredQuestions,
      durationMinutes:
        total.durationMinutes + test.specification.durationMinutes,
      domainDistribution: {
        ...total.domainDistribution,
        ...test.domainDistribution,
      },
    }),
    {
      totalQuestions: 0,
      scoredQuestions: 0,
      unscoredQuestions: 0,
      durationMinutes: 0,
      domainDistribution: {},
    },
  );
  const selections = ready
    ? available
        .flatMap(({ assembly }) => assembly.selections)
        .map((selection, index) => ({ ...selection, position: index + 1 }))
    : [];
  return {
    sections,
    specification,
    assembly: {
      ready,
      readiness: available.flatMap(({ label, assembly }) =>
        assembly.readiness.map((domain) => ({
          ...domain,
          domainTitle: `${label} · ${domain.domainTitle}`,
        })),
      ),
      targetDistribution: Object.fromEntries(
        available.flatMap(({ label, assembly }) =>
          Object.entries(qualifyDomains(label, assembly.targetDistribution)),
        ),
      ),
      selections,
      uniqueCandidateCount: available.reduce(
        (total, { assembly }) => total + assembly.uniqueCandidateCount,
        0,
      ),
    },
  };
}

function qualifyDomains(label: string, distribution: Record<string, number>) {
  return Object.fromEntries(
    Object.entries(distribution).map(([domain, count]) => [
      `${label} · ${domain}`,
      count,
    ]),
  );
}

async function assembleSections(
  requested: ReadonlyArray<(typeof TEAS7_SECTION_META)[number]>,
  seed: string,
) {
  const database = getDatabase();
  const sectionCodes = requested.map(({ code }) => code);
  const specifications = await database
    .select({
      section: examSpecifications.section,
      sourceUrl: examSpecifications.sourceUrl,
      totalQuestions: examSpecifications.totalQuestions,
      scoredQuestions: examSpecifications.scoredQuestions,
      unscoredQuestions: examSpecifications.unscoredQuestions,
      durationMinutes: examSpecifications.durationMinutes,
      domainDistribution: examSpecifications.domainDistribution,
    })
    .from(examSpecifications)
    .where(
      and(
        inArray(examSpecifications.section, sectionCodes),
        eq(examSpecifications.examName, "ATI TEAS"),
        eq(examSpecifications.examVersion, "7"),
        eq(examSpecifications.verificationStatus, "VERIFIED"),
      ),
    )
    .orderBy(desc(examSpecifications.lastVerifiedAt), examSpecifications.id);

  const candidateRows = specifications.length
    ? await database
        .select({
          section: skills.section,
          questionId: questions.id,
          questionVersionId: questionVersions.id,
          domainTitle: domainSkills.title,
          difficulty: questionVersions.difficulty,
          questionType: questionVersions.questionType,
        })
        .from(questionPublications)
        .innerJoin(
          questionVersions,
          eq(questionVersions.id, questionPublications.questionVersionId),
        )
        .innerJoin(questions, eq(questions.id, questionPublications.questionId))
        .innerJoin(skills, eq(skills.id, questionVersions.primarySkillId))
        .innerJoin(
          domainSkills,
          and(
            eq(domainSkills.id, skills.parentSkillId),
            eq(domainSkills.section, skills.section),
          ),
        )
        .where(
          and(
            inArray(
              skills.section,
              specifications.map(({ section }) => section),
            ),
            eq(questions.section, skills.section),
            isNull(questionPublications.retiredAt),
            eq(questions.lifecycle, "ACTIVE"),
            learnerSafePublicationCondition(),
          ),
        )
    : [];

  return requested.map(
    ({ code: section, label, blueprintQuestions, blueprintMinutes }) => {
      const specification = specifications.find(
        (spec) => spec.section === section,
      );
      if (
        !specification ||
        specification.totalQuestions !== blueprintQuestions ||
        specification.durationMinutes !== blueprintMinutes ||
        specification.scoredQuestions + specification.unscoredQuestions !==
          blueprintQuestions ||
        Object.values(specification.domainDistribution).reduce(
          (sum, count) => sum + count,
          0,
        ) !== specification.scoredQuestions
      )
        return { section, label, test: undefined };

      const candidates: PracticeTestCandidate[] = candidateRows.filter(
        (candidate) => candidate.section === section,
      );
      const assembly = assemblePracticeTest({
        specification,
        candidates,
        seed,
      });
      return {
        section,
        label,
        test: {
          label,
          specification,
          assembly,
          domainDistribution: qualifyDomains(
            label,
            specification.domainDistribution,
          ),
        },
      };
    },
  );
}
