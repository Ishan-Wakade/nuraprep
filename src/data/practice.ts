import "server-only";

import { and, asc, desc, eq, isNull, ne, or, sql } from "drizzle-orm";
import { connection } from "next/server";
import { cache } from "react";

import { getDatabase } from "@/db/client";
import {
  attempts,
  learnerProfiles,
  practiceItemReviewEvents,
  practiceSessionItems,
  practiceSessions,
  questionPublications,
  questions,
  questionVersions,
  skills,
  tutorInteractions,
} from "@/db/schema";
import { requireLearner, type LearnerIdentity } from "@/lib/auth/learner";
import { getAnswerChoiceDisplayLabel } from "@/lib/questions/display";
import { learnerSafePublicationCondition } from "@/lib/questions/publication";
import {
  TEAS7_SECTION_META,
  type PracticeSection,
} from "@/lib/practice/contracts";
import { buildSpacedRepetitionQueue } from "@/lib/practice/spaced-repetition";
import { summarizeDiagnostic } from "@/lib/practice/diagnostic";

export async function ensureLearnerProfile(identity: LearnerIdentity) {
  const database = getDatabase();
  const [existing] = await database
    .select()
    .from(learnerProfiles)
    .where(eq(learnerProfiles.authSubject, identity.subject))
    .limit(1);

  if (
    existing &&
    existing.authUserId === identity.authUserId &&
    existing.displayName === identity.displayName &&
    existing.email === identity.email
  ) {
    return existing;
  }

  const [profile] = await database
    .insert(learnerProfiles)
    .values({
      authUserId: identity.authUserId,
      authSubject: identity.subject,
      displayName: identity.displayName,
      email: identity.email,
    })
    .onConflictDoUpdate({
      target: learnerProfiles.authSubject,
      set: {
        authUserId: identity.authUserId,
        displayName: identity.displayName,
        email: identity.email,
        updatedAt: new Date(),
      },
    })
    .returning();

  if (!profile) throw new Error("Failed to resolve the learner profile.");
  return profile;
}

// Keep live test results out of progress, recommendations and history filters.
export function visibleAttemptCondition() {
  return or(
    ne(practiceSessions.mode, "PRACTICE_TEST"),
    eq(practiceSessions.status, "COMPLETED"),
  );
}

function publishedBank(section?: PracticeSection) {
  return and(
    isNull(questionPublications.retiredAt),
    eq(questions.lifecycle, "ACTIVE"),
    learnerSafePublicationCondition(),
    section ? eq(skills.section, section) : undefined,
  );
}

export const publishedSectionCounts = cache(async () => {
  return getDatabase()
    .select({ section: skills.section, count: sql<number>`count(*)::int` })
    .from(questionPublications)
    .innerJoin(
      questionVersions,
      eq(questionVersions.id, questionPublications.questionVersionId),
    )
    .innerJoin(questions, eq(questions.id, questionPublications.questionId))
    .innerJoin(skills, eq(skills.id, questionVersions.primarySkillId))
    .where(publishedBank())
    .groupBy(skills.section);
});

export async function getReviewQueue(
  subject: string,
  section?: PracticeSection,
) {
  const db = getDatabase();
  // Match historical versions to the currently published question and skill.
  const bank = db
    .select({ questionId: questions.id, skillCode: skills.code })
    .from(questionPublications)
    .innerJoin(
      questionVersions,
      eq(questionVersions.id, questionPublications.questionVersionId),
    )
    .innerJoin(questions, eq(questions.id, questionPublications.questionId))
    .innerJoin(skills, eq(skills.id, questionVersions.primarySkillId))
    .where(publishedBank(section))
    .as("bank");
  const history = await db
    .select({
      questionId: bank.questionId,
      skillCode: bank.skillCode,
      submittedAt: attempts.submittedAt,
      confidence: attempts.confidence,
      correct: attempts.correct,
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
    .innerJoin(bank, eq(bank.questionId, questionVersions.questionId))
    .where(
      and(
        eq(learnerProfiles.authSubject, subject),
        eq(practiceSessions.status, "COMPLETED"),
      ),
    );
  return buildSpacedRepetitionQueue({ attempts: history, now: new Date() });
}

export async function getPracticeSetupData(section?: PracticeSection) {
  await connection();
  const identity = await requireLearner();
  const database = getDatabase();

  const [availability, recentSessions] = await Promise.all([
    database
      .select({
        skillCode: skills.code,
        section: skills.section,
        skillTitle: skills.title,
        availableCount: sql<number>`count(*)::int`,
      })
      .from(questionPublications)
      .innerJoin(
        questionVersions,
        eq(questionVersions.id, questionPublications.questionVersionId),
      )
      .innerJoin(questions, eq(questions.id, questionPublications.questionId))
      .innerJoin(skills, eq(skills.id, questionVersions.primarySkillId))
      .where(publishedBank(section))
      .groupBy(skills.section, skills.code, skills.title)
      .orderBy(asc(skills.title)),
    database
      .select({
        id: practiceSessions.id,
        mode: practiceSessions.mode,
        status: practiceSessions.status,
        timingMode: practiceSessions.timingMode,
        requestedQuestionCount: sql<number>`coalesce((${practiceSessions.filters}->>'questionCount')::int, ${practiceSessions.requestedQuestionCount})`,
        answeredCount: sql<number>`(
          select count(*)::int
          from practice_session_items psi
          inner join attempts a on a.session_item_id = psi.id
          where psi.session_id = ${practiceSessions.id}
        )`,
        startedAt: practiceSessions.startedAt,
        endedAt: practiceSessions.endedAt,
      })
      .from(practiceSessions)
      .innerJoin(
        learnerProfiles,
        eq(learnerProfiles.id, practiceSessions.learnerId),
      )
      .where(eq(learnerProfiles.authSubject, identity.subject))
      .orderBy(desc(practiceSessions.startedAt))
      .limit(5),
  ]);

  return {
    identity,
    availability,
    totalAvailable: availability.reduce(
      (total, item) => total + item.availableCount,
      0,
    ),
    recentSessions: recentSessions.map((session) => ({
      ...session,
      startedAt: session.startedAt.toISOString(),
      endedAt: session.endedAt?.toISOString() ?? null,
    })),
  };
}

export async function getPracticeSessionView(
  sessionId: string,
  requestedPosition?: number,
) {
  await connection();
  const identity = await requireLearner();
  const database = getDatabase();

  const [session] = await database
    .select({
      id: practiceSessions.id,
      mode: practiceSessions.mode,
      status: practiceSessions.status,
      timingMode: practiceSessions.timingMode,
      filters: practiceSessions.filters,
      timeLimitSeconds: practiceSessions.timeLimitSeconds,
      startedAt: practiceSessions.startedAt,
      endedAt: practiceSessions.endedAt,
      learnerName: learnerProfiles.displayName,
    })
    .from(practiceSessions)
    .innerJoin(
      learnerProfiles,
      eq(learnerProfiles.id, practiceSessions.learnerId),
    )
    .where(
      and(
        eq(practiceSessions.id, sessionId),
        eq(learnerProfiles.authSubject, identity.subject),
      ),
    )
    .limit(1);
  if (!session) return undefined;

  const [positionRows, reviewEvents] = await Promise.all([
    database
      .select({
        itemId: practiceSessionItems.id,
        position: practiceSessionItems.position,
        attemptId: attempts.id,
        correct: attempts.correct,
      })
      .from(practiceSessionItems)
      .leftJoin(attempts, eq(attempts.sessionItemId, practiceSessionItems.id))
      .where(eq(practiceSessionItems.sessionId, session.id))
      .orderBy(asc(practiceSessionItems.position)),
    database
      .select({
        sessionItemId: practiceItemReviewEvents.sessionItemId,
        flagged: practiceItemReviewEvents.flagged,
        createdAt: practiceItemReviewEvents.createdAt,
      })
      .from(practiceItemReviewEvents)
      .innerJoin(
        practiceSessionItems,
        eq(practiceSessionItems.id, practiceItemReviewEvents.sessionItemId),
      )
      .where(eq(practiceSessionItems.sessionId, session.id))
      .orderBy(desc(practiceItemReviewEvents.createdAt)),
  ]);

  const firstUnanswered = positionRows.find((row) => !row.attemptId)?.position;
  const position =
    requestedPosition &&
    positionRows.some((row) => row.position === requestedPosition)
      ? requestedPosition
      : (firstUnanswered ?? positionRows.at(-1)?.position ?? 1);
  const selectedRow = positionRows.find((row) => row.position === position);
  if (!selectedRow) return undefined;

  const latestFlagByItem = new Map<string, boolean>();
  for (const event of reviewEvents) {
    if (!latestFlagByItem.has(event.sessionItemId)) {
      latestFlagByItem.set(event.sessionItemId, event.flagged);
    }
  }

  const [[selected], revealedTutorInteractions] = await Promise.all([
    database
      .select({
        itemId: practiceSessionItems.id,
        position: practiceSessionItems.position,
        selectionReason: practiceSessionItems.selectionReason,
        versionId: questionVersions.id,
        questionType: questionVersions.questionType,
        prompt: questionVersions.prompt,
        stimulus: questionVersions.stimulus,
        choices: questionVersions.choices,
        answerSpec: questionVersions.answerSpec,
        explanation: questionVersions.explanation,
        distractorRationales: questionVersions.distractorRationales,
        learningObjective: questionVersions.learningObjective,
        difficulty: questionVersions.difficulty,
        estimatedSeconds: questionVersions.estimatedSeconds,
        section: questions.section,
        calculatorPolicy: questionVersions.calculatorPolicy,
        skillCode: skills.code,
        skillTitle: skills.title,
        tutorGuidance: questionVersions.tutorGuidance,
        attemptId: attempts.id,
        answerPayload: attempts.answerPayload,
        correct: attempts.correct,
        evaluationReason: attempts.evaluationReason,
        elapsedMilliseconds: attempts.elapsedMilliseconds,
        confidence: attempts.confidence,
        misconceptionAttributions: attempts.misconceptionAttributions,
        submittedAt: attempts.submittedAt,
      })
      .from(practiceSessionItems)
      .innerJoin(
        questionVersions,
        eq(questionVersions.id, practiceSessionItems.questionVersionId),
      )
      .innerJoin(questions, eq(questions.id, questionVersions.questionId))
      .innerJoin(skills, eq(skills.id, questionVersions.primarySkillId))
      .leftJoin(attempts, eq(attempts.sessionItemId, practiceSessionItems.id))
      .where(eq(practiceSessionItems.id, selectedRow.itemId))
      .limit(1),
    database
      .select({
        stepIndex: tutorInteractions.stepIndex,
        stepId: tutorInteractions.stepId,
      })
      .from(tutorInteractions)
      .where(eq(tutorInteractions.sessionItemId, selectedRow.itemId))
      .orderBy(asc(tutorInteractions.stepIndex)),
  ]);
  if (!selected) return undefined;

  const revealedTutorSteps = selected.tutorGuidance
    ? revealedTutorInteractions.flatMap((interaction) => {
        const step = selected.tutorGuidance?.steps[interaction.stepIndex - 1];
        return step?.id === interaction.stepId ? [step] : [];
      })
    : [];

  const answeredCount = positionRows.filter((row) => row.attemptId).length;
  const feedback =
    selected.attemptId &&
    (session.mode !== "PRACTICE_TEST" || session.status !== "IN_PROGRESS")
      ? {
          attemptId: selected.attemptId,
          correct: selected.correct ?? false,
          answerPayload: selected.answerPayload,
          evaluationReason: selected.evaluationReason,
          explanation: selected.explanation,
          distractorRationales: selected.distractorRationales,
          correctAnswer: formatCorrectAnswer(
            selected.answerSpec,
            selected.choices ?? [],
          ),
          elapsedMilliseconds: selected.elapsedMilliseconds ?? 0,
          confidence: selected.confidence,
          misconceptionAttributions: selected.misconceptionAttributions ?? [],
          submittedAt: selected.submittedAt?.toISOString() ?? null,
        }
      : null;

  return {
    session: {
      ...session,
      startedAt: session.startedAt.toISOString(),
      endedAt: session.endedAt?.toISOString() ?? null,
      actualQuestionCount: positionRows.length,
      answeredCount,
      correctCount: positionRows.filter((row) => row.correct).length,
    },
    item: {
      itemId: selected.itemId,
      position: selected.position,
      versionId: selected.versionId,
      questionType: selected.questionType,
      prompt: selected.prompt,
      stimulus: selected.stimulus,
      choices: selected.choices,
      learningObjective: selected.learningObjective,
      difficulty: selected.difficulty,
      estimatedSeconds: selected.estimatedSeconds,
      section: selected.section,
      calculatorPolicy: selected.calculatorPolicy,
      skillCode: selected.skillCode,
      skillTitle: selected.skillTitle,
      unitRequired:
        selected.answerSpec.type === "numeric" &&
        selected.answerSpec.unitRequired,
      selectionReason: selected.selectionReason,
      answered: Boolean(selected.attemptId),
      flagged: latestFlagByItem.get(selected.itemId) ?? false,
      tutor: selected.tutorGuidance
        ? {
            revealedSteps: revealedTutorSteps,
            remainingSteps: Math.max(
              0,
              selected.tutorGuidance.steps.length - revealedTutorSteps.length,
            ),
            reflectionPrompt: selected.attemptId
              ? selected.tutorGuidance.reflectionPrompt
              : null,
          }
        : null,
      feedback,
    },
    positions: positionRows.map((row) => ({
      position: row.position,
      answered: Boolean(row.attemptId),
      correct: row.attemptId ? Boolean(row.correct) : null,
      flagged: latestFlagByItem.get(row.itemId) ?? false,
    })),
  };
}

export async function getPracticeSessionSummary(sessionId: string) {
  await connection();
  const identity = await requireLearner();
  const database = getDatabase();

  const [session] = await database
    .select({
      id: practiceSessions.id,
      mode: practiceSessions.mode,
      status: practiceSessions.status,
      timingMode: practiceSessions.timingMode,
      filters: practiceSessions.filters,
      timeLimitSeconds: practiceSessions.timeLimitSeconds,
      startedAt: practiceSessions.startedAt,
      endedAt: practiceSessions.endedAt,
      learnerName: learnerProfiles.displayName,
    })
    .from(practiceSessions)
    .innerJoin(
      learnerProfiles,
      eq(learnerProfiles.id, practiceSessions.learnerId),
    )
    .where(
      and(
        eq(practiceSessions.id, sessionId),
        eq(learnerProfiles.authSubject, identity.subject),
      ),
    )
    .limit(1);
  if (!session) return undefined;

  const skillRows = await database
    .select({
      position: practiceSessionItems.position,
      prompt: questionVersions.prompt,
      section: questions.section,
      skillCode: skills.code,
      skillTitle: skills.title,
      attemptId: attempts.id,
      correct: attempts.correct,
      elapsedMilliseconds: attempts.elapsedMilliseconds,
      confidence: attempts.confidence,
      estimatedSeconds: questionVersions.estimatedSeconds,
    })
    .from(practiceSessionItems)
    .innerJoin(
      questionVersions,
      eq(questionVersions.id, practiceSessionItems.questionVersionId),
    )
    .innerJoin(questions, eq(questions.id, questionVersions.questionId))
    .innerJoin(skills, eq(skills.id, questionVersions.primarySkillId))
    .leftJoin(attempts, eq(attempts.sessionItemId, practiceSessionItems.id))
    .where(eq(practiceSessionItems.sessionId, session.id))
    .orderBy(asc(practiceSessionItems.position));

  const sessionSummary = {
    ...session,
    startedAt: session.startedAt.toISOString(),
    endedAt: session.endedAt?.toISOString() ?? null,
    actualQuestionCount: skillRows.length,
    answeredCount: skillRows.filter((row) => row.attemptId !== null).length,
    correctCount: skillRows.filter((row) => row.correct).length,
  };

  const skillsByCode = new Map<
    string,
    { skillCode: string; skillTitle: string; answered: number; correct: number }
  >();
  for (const row of skillRows) {
    const summary = skillsByCode.get(row.skillCode) ?? {
      skillCode: row.skillCode,
      skillTitle: row.skillTitle,
      answered: 0,
      correct: 0,
    };
    if (row.correct !== null) {
      summary.answered += 1;
      if (row.correct) summary.correct += 1;
    }
    skillsByCode.set(row.skillCode, summary);
  }

  const diagnostic =
    sessionSummary.mode === "DIAGNOSTIC"
      ? summarizeDiagnostic(
          [...skillsByCode.values()].map((skill) => {
            const matchingRows = skillRows.filter(
              (row) => row.skillCode === skill.skillCode,
            );
            const answeredRows = matchingRows.filter(
              (row) => row.correct !== null,
            );
            const confidenceValues = answeredRows.flatMap((row) =>
              row.confidence === null ? [] : [row.confidence],
            );

            return {
              ...skill,
              averageConfidence: confidenceValues.length
                ? confidenceValues.reduce((total, value) => total + value, 0) /
                  confidenceValues.length
                : null,
              elapsedMilliseconds: matchingRows.reduce(
                (total, row) => total + (row.elapsedMilliseconds ?? 0),
                0,
              ),
            };
          }),
        )
      : null;
  const answeredRows = skillRows.filter(
    (row) => row.elapsedMilliseconds !== null,
  );
  const totalElapsedMilliseconds = answeredRows.reduce(
    (total, row) => total + (row.elapsedMilliseconds ?? 0),
    0,
  );
  const pacing =
    sessionSummary.mode === "PRACTICE_TEST"
      ? {
          averageAnswerMilliseconds: answeredRows.length
            ? Math.round(totalElapsedMilliseconds / answeredRows.length)
            : 0,
          overTargetCount: answeredRows.filter(
            (row) =>
              (row.elapsedMilliseconds ?? 0) > row.estimatedSeconds * 1_000,
          ).length,
          targetMilliseconds: skillRows.reduce(
            (total, row) => total + row.estimatedSeconds * 1_000,
            0,
          ),
          wallClockMilliseconds: Math.max(
            0,
            new Date(
              sessionSummary.endedAt ?? new Date().toISOString(),
            ).getTime() - new Date(sessionSummary.startedAt).getTime(),
          ),
        }
      : null;

  return {
    session: sessionSummary,
    sections: TEAS7_SECTION_META.flatMap(({ code: section }) => {
      const items = skillRows.filter((row) => row.section === section);
      return items.length
        ? [
            {
              section,
              total: items.length,
              answered: items.filter((row) => row.correct !== null).length,
              correct: items.filter((row) => row.correct).length,
            },
          ]
        : [];
    }),
    totalElapsedMilliseconds,
    skillBreakdown: [...skillsByCode.values()],
    items: skillRows.map((row) => ({
      position: row.position,
      section: row.section,
      skillCode: row.skillCode,
      skillTitle: row.skillTitle,
      prompt: row.prompt,
      answered: row.attemptId !== null,
      correct: row.attemptId !== null ? Boolean(row.correct) : null,
      elapsedMilliseconds: row.elapsedMilliseconds ?? 0,
    })),
    diagnostic,
    pacing,
  };
}

function formatCorrectAnswer(
  answerSpec: typeof questionVersions.$inferSelect.answerSpec,
  choices: NonNullable<typeof questionVersions.$inferSelect.choices>,
) {
  if (answerSpec.type === "numeric") {
    return `${answerSpec.value}${answerSpec.unit ? ` ${answerSpec.unit}` : ""}`;
  }
  if (answerSpec.type === "single_choice") {
    return formatChoice(answerSpec.choiceId, choices);
  }
  if (answerSpec.type === "multiple_select") {
    return answerSpec.choiceIds
      .map((choiceId) => formatChoice(choiceId, choices))
      .join("; ");
  }
  return answerSpec.itemIds
    .map(
      (choiceId, index) => `${index + 1}. ${formatChoice(choiceId, choices)}`,
    )
    .join("; ");
}

function formatChoice(
  choiceId: string,
  choices: NonNullable<typeof questionVersions.$inferSelect.choices>,
) {
  const index = choices.findIndex((item) => item.id === choiceId);
  const choice = index >= 0 ? choices[index] : undefined;
  const letter =
    index >= 0
      ? getAnswerChoiceDisplayLabel(index)
      : choiceId.toLocaleUpperCase("en-US");
  return `${letter}. ${choice?.content ?? "Unknown choice"}`;
}
