import "server-only";

import { and, count, desc, eq, inArray, isNull, sql } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { connection } from "next/server";
import { z } from "zod";

import { visibleAttemptCondition, ensureLearnerProfile } from "@/data/practice";
import { getDatabase } from "@/db/client";
import {
  attempts,
  examSpecifications,
  learnerProfiles,
  practiceSessionItems,
  practiceSessions,
  questionPublications,
  questions,
  questionVersions,
  scoreEstimates,
  skills,
  studyPlanItems,
  studyPlans,
} from "@/db/schema";
import { requireLearner } from "@/lib/auth/learner";
import {
  TEAS7_SECTION_META,
  type PracticeSection,
} from "@/lib/practice/contracts";
import { learnerSafePublicationCondition } from "@/lib/questions/publication";
import {
  estimateCompositeTeasReadiness,
  estimateMathReadiness,
  SCORE_MODEL_VERSION,
  type ScoreAttemptEvidence,
} from "@/lib/score/estimator";
import { TEAS7_SECTION_BLUEPRINTS } from "@/lib/taxonomy/teas7-sections";

const domainSkills = alias(skills, "score_domain_skills");

export function scoreModelVersion(section: PracticeSection) {
  return section === "MATH"
    ? SCORE_MODEL_VERSION
    : `${SCORE_MODEL_VERSION}:${section}`;
}

export async function getScoreDashboardData(
  selectedEstimateId?: string,
  section?: PracticeSection,
) {
  await connection();
  const identity = await requireLearner();
  const learner = await ensureLearnerProfile(identity);
  const database = getDatabase();
  const [activity] = await database
    .select({
      attemptCount: count(),
      correctCount:
        sql<number>`count(*) filter (where ${attempts.correct})`.mapWith(
          Number,
        ),
    })
    .from(attempts)
    .innerJoin(
      practiceSessionItems,
      eq(practiceSessionItems.id, attempts.sessionItemId),
    )
    .innerJoin(
      practiceSessions,
      eq(practiceSessions.id, practiceSessionItems.sessionId),
    )
    .innerJoin(
      questionVersions,
      eq(questionVersions.id, practiceSessionItems.questionVersionId),
    )
    .innerJoin(skills, eq(skills.id, questionVersions.primarySkillId))
    .where(
      and(
        eq(practiceSessions.learnerId, learner.id),
        visibleAttemptCondition(),
        section ? eq(skills.section, section) : undefined,
      ),
    );
  const progress = activity ?? { attemptCount: 0, correctCount: 0 };

  const activeSection = section ?? "MATH";
  const sectionConditions = and(
    eq(scoreEstimates.learnerId, learner.id),
    eq(scoreEstimates.modelVersion, scoreModelVersion(activeSection)),
  );
  const parsedEstimateId = z.uuid().safeParse(selectedEstimateId);

  const [estimateRows, history, composite] = await Promise.all([
    database
      .select()
      .from(scoreEstimates)
      .where(
        and(
          sectionConditions,
          parsedEstimateId.success
            ? eq(scoreEstimates.id, parsedEstimateId.data)
            : undefined,
        ),
      )
      .orderBy(desc(scoreEstimates.createdAt))
      .limit(1),
    database
      .select({
        id: scoreEstimates.id,
        estimateBasisPoints: scoreEstimates.estimateBasisPoints,
        lowerBasisPoints: scoreEstimates.lowerBasisPoints,
        upperBasisPoints: scoreEstimates.upperBasisPoints,
        evidenceLevel: scoreEstimates.evidenceLevel,
        evidenceCount: scoreEstimates.evidenceCount,
        modelVersion: scoreEstimates.modelVersion,
        createdAt: scoreEstimates.createdAt,
      })
      .from(scoreEstimates)
      .where(sectionConditions)
      .orderBy(desc(scoreEstimates.createdAt))
      .limit(10),
    section ? null : calculateCompositeReadiness(learner.id),
  ]);
  const [estimate] = estimateRows;
  const dashboard = {
    identity,
    progress,
    composite,
    history: history.map((item) => ({
      ...item,
      createdAt: item.createdAt.toISOString(),
    })),
  };

  if (!estimate) {
    return { ...dashboard, estimate: null, plan: null };
  }

  const [plan] = await database
    .select()
    .from(studyPlans)
    .where(
      and(
        eq(studyPlans.learnerId, learner.id),
        eq(studyPlans.scoreEstimateId, estimate.id),
      ),
    )
    .limit(1);
  const items = plan
    ? await database
        .select({
          id: studyPlanItems.id,
          skillCode: skills.code,
          skillTitle: skills.title,
          priority: studyPlanItems.priority,
          status: studyPlanItems.status,
          targetMinutes: studyPlanItems.targetMinutes,
          rationale: studyPlanItems.rationale,
        })
        .from(studyPlanItems)
        .innerJoin(skills, eq(skills.id, studyPlanItems.skillId))
        .where(eq(studyPlanItems.studyPlanId, plan.id))
        .orderBy(studyPlanItems.priority)
    : [];

  return {
    ...dashboard,
    estimate: {
      ...estimate,
      createdAt: estimate.createdAt.toISOString(),
    },
    plan: plan
      ? {
          ...plan,
          createdAt: plan.createdAt.toISOString(),
          updatedAt: plan.updatedAt.toISOString(),
          items,
        }
      : null,
  };
}

async function calculateCompositeReadiness(learnerId: string) {
  const sectionResults = await Promise.all(
    TEAS7_SECTION_META.map(async ({ code: section }) => ({
      section,
      scoredWeight: TEAS7_SECTION_BLUEPRINTS[section].scoredQuestions,
      result: (await calculateLearnerScoreEstimate(learnerId, section)).result,
    })),
  );
  return estimateCompositeTeasReadiness({ sectionResults });
}

export async function calculateLearnerScoreEstimate(
  learnerId: string,
  section: PracticeSection = "MATH",
) {
  const database = getDatabase();
  const [specification] = await database
    .select({
      domainDistribution: examSpecifications.domainDistribution,
    })
    .from(examSpecifications)
    .where(
      and(
        eq(examSpecifications.section, section),
        eq(examSpecifications.verificationStatus, "VERIFIED"),
      ),
    )
    .orderBy(desc(examSpecifications.lastVerifiedAt))
    .limit(1);
  const domainDistribution =
    specification?.domainDistribution ??
    Object.fromEntries(
      TEAS7_SECTION_BLUEPRINTS[section].domains.map(
        ({ title, scoredQuestions }) => [title, scoredQuestions],
      ),
    );

  const [attemptRows, publishedSkillRows] = await Promise.all([
    database
      .select({
        sessionId: practiceSessions.id,
        questionId: questions.id,
        domainTitle: domainSkills.title,
        skillCode: skills.code,
        skillTitle: skills.title,
        difficulty: questionVersions.difficulty,
        correct: attempts.correct,
        mode: practiceSessions.mode,
        timingMode: practiceSessions.timingMode,
        sessionStatus: practiceSessions.status,
        sessionQuestionCount: practiceSessions.requestedQuestionCount,
        fullMock: sql<boolean>`coalesce(${practiceSessions.filters}->'fullMock' = 'true'::jsonb, false)`,
        elapsedMilliseconds: attempts.elapsedMilliseconds,
        estimatedSeconds: questionVersions.estimatedSeconds,
        submittedAt: attempts.submittedAt,
      })
      .from(attempts)
      .innerJoin(
        practiceSessionItems,
        eq(practiceSessionItems.id, attempts.sessionItemId),
      )
      .innerJoin(
        practiceSessions,
        eq(practiceSessions.id, practiceSessionItems.sessionId),
      )
      .innerJoin(
        learnerProfiles,
        eq(learnerProfiles.id, practiceSessions.learnerId),
      )
      .innerJoin(
        questionVersions,
        eq(questionVersions.id, practiceSessionItems.questionVersionId),
      )
      .innerJoin(questions, eq(questions.id, questionVersions.questionId))
      .innerJoin(skills, eq(skills.id, questionVersions.primarySkillId))
      .innerJoin(domainSkills, eq(domainSkills.id, skills.parentSkillId))
      .where(
        and(
          visibleAttemptCondition(),
          eq(learnerProfiles.id, learnerId),
          eq(questions.section, section),
        ),
      )
      .orderBy(desc(attempts.submittedAt)),
    database
      .select({
        skillId: skills.id,
        skillCode: skills.code,
        skillTitle: skills.title,
      })
      .from(questionPublications)
      .innerJoin(
        questionVersions,
        eq(questionVersions.id, questionPublications.questionVersionId),
      )
      .innerJoin(questions, eq(questions.id, questionPublications.questionId))
      .innerJoin(skills, eq(skills.id, questionVersions.primarySkillId))
      .where(
        and(
          isNull(questionPublications.retiredAt),
          eq(questions.lifecycle, "ACTIVE"),
          eq(questions.section, section),
          learnerSafePublicationCondition(),
        ),
      ),
  ]);
  const answeredBySession = new Map<string, number>();
  for (const attempt of attemptRows) {
    answeredBySession.set(
      attempt.sessionId,
      (answeredBySession.get(attempt.sessionId) ?? 0) + 1,
    );
  }
  const fullMockIds = [
    ...new Set(
      attemptRows
        .filter((attempt) => attempt.fullMock)
        .map((attempt) => attempt.sessionId),
    ),
  ];
  // Compare each section's answers against its assigned portion of a full mock.
  const fullMockSectionCounts = fullMockIds.length
    ? await database
        .select({
          sessionId: practiceSessionItems.sessionId,
          questionCount: count(),
        })
        .from(practiceSessionItems)
        .innerJoin(
          questionVersions,
          eq(questionVersions.id, practiceSessionItems.questionVersionId),
        )
        .innerJoin(questions, eq(questions.id, questionVersions.questionId))
        .where(
          and(
            inArray(practiceSessionItems.sessionId, fullMockIds),
            eq(questions.section, section),
          ),
        )
        .groupBy(practiceSessionItems.sessionId)
    : [];
  const fullMockSectionCountBySession = new Map(
    fullMockSectionCounts.map((row) => [row.sessionId, row.questionCount]),
  );
  const evidence: ScoreAttemptEvidence[] = attemptRows.map((attempt) => ({
    sessionId: attempt.sessionId,
    questionId: attempt.questionId,
    domainTitle: attempt.domainTitle,
    skillCode: attempt.skillCode,
    skillTitle: attempt.skillTitle,
    difficulty: attempt.difficulty,
    correct: attempt.correct,
    mode: attempt.mode,
    timingMode: attempt.timingMode,
    sessionCompleted: attempt.sessionStatus === "COMPLETED",
    sessionAnsweredCount: answeredBySession.get(attempt.sessionId) ?? 0,
    sessionQuestionCount:
      fullMockSectionCountBySession.get(attempt.sessionId) ??
      attempt.sessionQuestionCount,
    elapsedMilliseconds: attempt.elapsedMilliseconds,
    estimatedSeconds: attempt.estimatedSeconds,
    submittedAt: attempt.submittedAt,
  }));
  const uniqueSkills = [
    ...new Map(
      publishedSkillRows.map((skill) => [skill.skillCode, skill]),
    ).values(),
  ];
  const result = estimateMathReadiness({
    attempts: evidence,
    domainDistribution,
    availableSkills: uniqueSkills,
  });
  return {
    result: { ...result, features: { ...result.features, section } },
    skillIds: new Map(
      uniqueSkills.map((skill) => [skill.skillCode, skill.skillId]),
    ),
  };
}
