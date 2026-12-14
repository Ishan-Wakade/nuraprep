import {
  BILLING_PLAN,
  FREE_DAILY_QUESTION_LIMIT,
  type BillingPlan,
  type LearnerEntitlements,
} from "@/lib/billing/contracts";

export const ENTITLEMENT_DAILY_LIMIT_REACHED =
  "ENTITLEMENT_DAILY_LIMIT_REACHED";
export const ENTITLEMENT_PRO_REQUIRED = "ENTITLEMENT_PRO_REQUIRED";

export function dailyLimitMessage(): string {
  return `You've reached the Free limit of ${FREE_DAILY_QUESTION_LIMIT} practice questions per day. It resets at midnight UTC. Visit /account to upgrade to Pro for unlimited practice.`;
}

export function proRequiredMessage(): string {
  return "This feature is available with Pro. Visit /account to compare plans.";
}

export function resolveLearnerEntitlements({
  billingEnabled,
  plan,
  isPrivilegedRole,
  dailyQuestionsUsed,
}: {
  billingEnabled: boolean;
  plan: BillingPlan;
  isPrivilegedRole: boolean;
  dailyQuestionsUsed: number;
}): LearnerEntitlements {
  const isPro =
    !billingEnabled || plan === BILLING_PLAN.PREMIUM_MATH || isPrivilegedRole;

  return {
    billingEnabled,
    plan,
    isPro,
    dailyQuestionLimit: isPro ? null : FREE_DAILY_QUESTION_LIMIT,
    dailyQuestionsUsed,
    dailyQuestionsRemaining: isPro
      ? null
      : Math.max(0, FREE_DAILY_QUESTION_LIMIT - dailyQuestionsUsed),
    canPracticeMoreToday:
      isPro || dailyQuestionsUsed < FREE_DAILY_QUESTION_LIMIT,
    canStartTimedPracticeTest: isPro,
    canUseAdaptiveStudyPlan: isPro,
    canAccessDiagnostic: true,
  };
}
