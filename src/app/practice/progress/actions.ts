"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { ensureLearnerProfile } from "@/data/practice";
import { calculateLearnerScoreEstimate, scoreModelVersion } from "@/data/score";
import { getDatabase } from "@/db/client";
import {
  learnerProfiles,
  scoreEstimates,
  studyPlanItems,
  studyPlans,
} from "@/db/schema";
import { getLearnerEntitlements } from "@/data/billing";
import { getServerEnvironment } from "@/lib/env/server";
import { proRequiredMessage } from "@/lib/practice/entitlements";
import { requireLearner } from "@/lib/auth/learner";
import { parseSection } from "@/lib/practice/contracts";
import { STUDY_PLAN_MODEL_VERSION } from "@/lib/score/estimator";
import {
  APPLICATION_RATE_LIMITS,
  consumeApplicationRateLimit,
  rateLimitMessage,
} from "@/lib/security/rate-limit";

export type ScoreActionState = {
  status: "idle" | "success" | "error";
  message: string;
};

export async function generateScoreEstimate(
  _previousState: ScoreActionState,
  formData: FormData,
): Promise<ScoreActionState> {
  void _previousState;
  const identity = await requireLearner();
  const entitlements = await getLearnerEntitlements(
    identity,
    getServerEnvironment(),
  );
  if (!entitlements.canUseAdaptiveStudyPlan) {
    return { status: "error", message: proRequiredMessage() };
  }
  const requestedSection = formData.get("section");
  const section = parseSection(requestedSection ?? "MATH");
  if (!section) {
    return { status: "error", message: "Choose a valid TEAS section." };
  }
  const rateLimit = await consumeApplicationRateLimit(
    identity.subject,
    APPLICATION_RATE_LIMITS.scoreEstimate,
  );
  if (!rateLimit.allowed) {
    return { status: "error", message: rateLimitMessage(rateLimit) };
  }
  const learner = await ensureLearnerProfile(identity);
  const { result, skillIds } = await calculateLearnerScoreEstimate(
    learner.id,
    section,
  );
  const database = getDatabase();

  const estimateId = await database.transaction(async (transaction) => {
    const [estimate] = await transaction
      .insert(scoreEstimates)
      .values({
        learnerId: learner.id,
        modelVersion: scoreModelVersion(section),
        estimateBasisPoints: toBasisPoints(result.estimate),
        lowerBasisPoints: toBasisPoints(result.lowerBound),
        upperBasisPoints: toBasisPoints(result.upperBound),
        evidenceLevel: result.evidenceLevel,
        evidenceCount: result.evidenceCount,
        effectiveEvidenceMilli: Math.round(result.effectiveEvidence * 1_000),
        featureSnapshot: result.features,
        caveats: result.caveats,
      })
      .returning({ id: scoreEstimates.id });
    if (!estimate) throw new Error("Failed to save the score estimate.");

    const [plan] = await transaction
      .insert(studyPlans)
      .values({
        learnerId: learner.id,
        scoreEstimateId: estimate.id,
        modelVersion: STUDY_PLAN_MODEL_VERSION,
        weeklyMinutes: Math.max(
          30,
          result.studyPlan.reduce(
            (total, item) => total + item.targetMinutes,
            0,
          ),
        ),
      })
      .returning({ id: studyPlans.id });
    if (!plan) throw new Error("Failed to save the study plan.");

    const planItems = result.studyPlan.flatMap((item) => {
      const skillId = skillIds.get(item.skillCode);
      return skillId
        ? [
            {
              studyPlanId: plan.id,
              skillId,
              priority: item.priority,
              targetMinutes: item.targetMinutes,
              rationale: item.rationale,
            },
          ]
        : [];
    });
    if (planItems.length) {
      await transaction.insert(studyPlanItems).values(planItems);
    }
    return estimate.id;
  });

  revalidatePath("/practice/progress");
  redirect(`/practice/progress?estimate=${estimateId}&section=${section}`);
}

const itemUpdateSchema = z.object({
  itemId: z.uuid(),
  status: z.enum(["PLANNED", "IN_PROGRESS", "COMPLETED", "SKIPPED"]),
  targetMinutes: z.coerce.number().int().min(10).max(600),
});

export async function updateStudyPlanItem(
  _previousState: ScoreActionState,
  formData: FormData,
): Promise<ScoreActionState> {
  void _previousState;
  const identity = await requireLearner();
  const entitlements = await getLearnerEntitlements(
    identity,
    getServerEnvironment(),
  );
  if (!entitlements.canUseAdaptiveStudyPlan) {
    return { status: "error", message: proRequiredMessage() };
  }
  const parsed = itemUpdateSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { status: "error", message: "Choose a valid plan status and time." };
  }
  const database = getDatabase();
  const [owned] = await database
    .select({ id: studyPlanItems.id })
    .from(studyPlanItems)
    .innerJoin(studyPlans, eq(studyPlans.id, studyPlanItems.studyPlanId))
    .innerJoin(learnerProfiles, eq(learnerProfiles.id, studyPlans.learnerId))
    .where(
      and(
        eq(studyPlanItems.id, parsed.data.itemId),
        eq(learnerProfiles.authSubject, identity.subject),
      ),
    )
    .limit(1);
  if (!owned) return { status: "error", message: "Study-plan item not found." };

  await database
    .update(studyPlanItems)
    .set({
      status: parsed.data.status,
      targetMinutes: parsed.data.targetMinutes,
      updatedAt: new Date(),
    })
    .where(eq(studyPlanItems.id, owned.id));
  revalidatePath("/practice/progress");
  return { status: "success", message: "Study-plan item updated." };
}

const planUpdateSchema = z.object({
  planId: z.uuid(),
  weeklyMinutes: z.coerce.number().int().min(30).max(1_200),
  learnerNotes: z.string().trim().max(2_000),
});

export async function updateStudyPlan(
  _previousState: ScoreActionState,
  formData: FormData,
): Promise<ScoreActionState> {
  void _previousState;
  const identity = await requireLearner();
  const entitlements = await getLearnerEntitlements(
    identity,
    getServerEnvironment(),
  );
  if (!entitlements.canUseAdaptiveStudyPlan) {
    return { status: "error", message: proRequiredMessage() };
  }
  const parsed = planUpdateSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { status: "error", message: "Enter valid plan preferences." };
  }
  const database = getDatabase();
  const [owned] = await database
    .select({ id: studyPlans.id })
    .from(studyPlans)
    .innerJoin(learnerProfiles, eq(learnerProfiles.id, studyPlans.learnerId))
    .where(
      and(
        eq(studyPlans.id, parsed.data.planId),
        eq(learnerProfiles.authSubject, identity.subject),
      ),
    )
    .limit(1);
  if (!owned) return { status: "error", message: "Study plan not found." };

  await database
    .update(studyPlans)
    .set({
      weeklyMinutes: parsed.data.weeklyMinutes,
      learnerNotes: parsed.data.learnerNotes || null,
      updatedAt: new Date(),
    })
    .where(eq(studyPlans.id, owned.id));
  revalidatePath("/practice/progress");
  return { status: "success", message: "Study-plan preferences updated." };
}

function toBasisPoints(value: number) {
  return Math.max(0, Math.min(10_000, Math.round(value * 10_000)));
}
