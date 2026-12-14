import { describe, expect, it } from "vitest";

import {
  BILLING_PLAN,
  FREE_DAILY_QUESTION_LIMIT,
  grantsPremiumMathAccess,
} from "@/lib/billing/contracts";
import {
  dailyLimitMessage,
  proRequiredMessage,
  resolveLearnerEntitlements,
} from "@/lib/practice/entitlements";

const freeLearner = {
  billingEnabled: true,
  plan: BILLING_PLAN.FREE,
  isPrivilegedRole: false,
  dailyQuestionsUsed: 0,
};

const unrestricted = {
  isPro: true,
  dailyQuestionLimit: null,
  dailyQuestionsRemaining: null,
  canPracticeMoreToday: true,
  canStartTimedPracticeTest: true,
  canUseAdaptiveStudyPlan: true,
  canAccessDiagnostic: true,
};

describe("resolveLearnerEntitlements", () => {
  it("allows all practice features when billing is disabled", () => {
    expect(
      resolveLearnerEntitlements({
        ...freeLearner,
        billingEnabled: false,
        dailyQuestionsUsed: 20,
      }),
    ).toEqual({
      ...unrestricted,
      billingEnabled: false,
      plan: BILLING_PLAN.FREE,
      dailyQuestionsUsed: 20,
    });
  });

  it.each([
    { used: 0, remaining: 15, canPractice: true },
    { used: 1, remaining: 14, canPractice: true },
    { used: 14, remaining: 1, canPractice: true },
    { used: 15, remaining: 0, canPractice: false },
    { used: 16, remaining: 0, canPractice: false },
    { used: 100, remaining: 0, canPractice: false },
  ])(
    "applies the Free plan after $used questions",
    ({ used, remaining, canPractice }) => {
      expect(
        resolveLearnerEntitlements({
          ...freeLearner,
          dailyQuestionsUsed: used,
        }),
      ).toEqual({
        billingEnabled: true,
        plan: BILLING_PLAN.FREE,
        isPro: false,
        dailyQuestionLimit: 15,
        dailyQuestionsUsed: used,
        dailyQuestionsRemaining: remaining,
        canPracticeMoreToday: canPractice,
        canStartTimedPracticeTest: false,
        canUseAdaptiveStudyPlan: false,
        canAccessDiagnostic: true,
      });
    },
  );

  it.each(["ACTIVE", "TRIALING"] as const)(
    "allows all practice features for a matching %s subscription",
    (status) => {
      const plan = grantsPremiumMathAccess(
        { productId: "prod_nuraprep", status },
        "prod_nuraprep",
      )
        ? BILLING_PLAN.PREMIUM_MATH
        : BILLING_PLAN.FREE;

      expect(
        resolveLearnerEntitlements({
          ...freeLearner,
          plan,
          dailyQuestionsUsed: FREE_DAILY_QUESTION_LIMIT,
        }),
      ).toEqual({
        ...unrestricted,
        billingEnabled: true,
        plan: BILLING_PLAN.PREMIUM_MATH,
        dailyQuestionsUsed: FREE_DAILY_QUESTION_LIMIT,
      });
    },
  );

  it("keeps Free limits for a past-due subscription", () => {
    const plan = grantsPremiumMathAccess(
      { productId: "prod_nuraprep", status: "PAST_DUE" },
      "prod_nuraprep",
    )
      ? BILLING_PLAN.PREMIUM_MATH
      : BILLING_PLAN.FREE;

    expect(
      resolveLearnerEntitlements({
        ...freeLearner,
        plan,
        dailyQuestionsUsed: FREE_DAILY_QUESTION_LIMIT,
      }),
    ).toMatchObject({
      plan: BILLING_PLAN.FREE,
      isPro: false,
      canPracticeMoreToday: false,
      canStartTimedPracticeTest: false,
      canUseAdaptiveStudyPlan: false,
      canAccessDiagnostic: true,
    });
  });

  it("allows all practice features for a privileged reviewer or admin", () => {
    expect(
      resolveLearnerEntitlements({
        ...freeLearner,
        isPrivilegedRole: true,
        dailyQuestionsUsed: 20,
      }),
    ).toEqual({
      ...unrestricted,
      billingEnabled: true,
      plan: BILLING_PLAN.FREE,
      dailyQuestionsUsed: 20,
    });
  });
});

describe("entitlement messages", () => {
  it("explains the Free limit, when it resets, and where to upgrade", () => {
    expect(dailyLimitMessage()).toContain("15 practice questions");
    expect(dailyLimitMessage()).toContain("midnight UTC");
    expect(dailyLimitMessage()).toContain("/account");
  });

  it("explains where to find Pro", () => {
    expect(proRequiredMessage()).toContain("Pro");
    expect(proRequiredMessage()).toContain("/account");
  });
});
