import { drizzle } from "drizzle-orm/node-postgres";
import type { Pool } from "pg";
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  BILLING_PLAN,
  FREE_DAILY_QUESTION_LIMIT,
} from "@/lib/billing/contracts";
import { parseServerEnvironment } from "@/lib/env/validation";

import { getBillingOverview, getLearnerEntitlements } from "./billing";

const { query } = vi.hoisted(() => ({
  query: vi.fn<
    (
      statement: { text: string },
      params: unknown[],
    ) => Promise<{
      rows: unknown[][];
    }>
  >(),
}));

vi.mock("server-only", () => ({}));
vi.mock("next/server", () => ({ connection: vi.fn() }));
vi.mock("@/lib/auth/learner", () => ({
  requireLearner: vi.fn().mockResolvedValue({ subject: "learner" }),
}));
vi.mock("@/db/client", () => ({
  getDatabase: () => drizzle({ client: { query } as unknown as Pool }),
}));

const baseEnv = {
  APP_ENV: "test",
  NEXT_PUBLIC_APP_URL: "http://localhost:3100",
  DATABASE_URL: "postgresql://nuraprep:nuraprep@localhost:5432/nuraprep",
  DIRECT_URL: "postgresql://nuraprep:nuraprep@localhost:5432/nuraprep",
  BETTER_AUTH_SECRET: "ci-only-auth-secret-with-at-least-32-characters",
};

const disabledBillingEnv = parseServerEnvironment({
  ...baseEnv,
  BILLING_ENABLED: "false",
});

const enabledBillingEnv = parseServerEnvironment({
  ...baseEnv,
  BILLING_ENABLED: "true",
  STRIPE_MODE: "test",
  STRIPE_SECRET_KEY: "sk_test_123",
  STRIPE_WEBHOOK_SECRET: "whsec_123",
  STRIPE_PRICE_ID: "price_123",
  STRIPE_PREMIUM_PRODUCT_ID: "prod_premium_math",
});

const authenticatedLearner = {
  subject: "auth-user:user-1",
  displayName: "Ada Lovelace",
  authUserId: "user-1",
  email: "ada@example.com",
  mode: "authenticated" as const,
};

beforeEach(() => {
  query.mockReset().mockResolvedValue({ rows: [] });
});

describe("getBillingOverview", () => {
  it("returns disabled fast-path with zero queries when BILLING_ENABLED is false", async () => {
    const overview = await getBillingOverview("user-1", disabledBillingEnv);

    expect(overview).toEqual({
      enabled: false,
      plan: BILLING_PLAN.FREE,
      subscriptionStatus: null,
      cancelAtPeriodEnd: false,
      currentPeriodEnd: null,
      hasCustomer: false,
      canStartCheckout: false,
      canManageBilling: false,
    });
    expect(query).not.toHaveBeenCalled();
  });

  it("executes a single LEFT JOIN query between billing_customers and billing_subscriptions when enabled", async () => {
    const periodEnd = new Date("2026-03-01T00:00:00.000Z");
    query.mockResolvedValueOnce({
      rows: [["bc-1", "prod_premium_math", "ACTIVE", false, periodEnd]],
    });

    const overview = await getBillingOverview("user-1", enabledBillingEnv);

    expect(query).toHaveBeenCalledTimes(1);
    const [statement, params] = query.mock.calls[0]!;
    expect(statement.text).toContain('from "billing_customers"');
    expect(statement.text).toContain('left join "billing_subscriptions"');
    expect(params).toEqual(["user-1"]);

    expect(overview).toEqual({
      enabled: true,
      plan: BILLING_PLAN.PREMIUM_MATH,
      subscriptionStatus: "ACTIVE",
      cancelAtPeriodEnd: false,
      currentPeriodEnd: periodEnd,
      hasCustomer: true,
      canStartCheckout: false,
      canManageBilling: true,
    });
  });

  it("returns FREE overview when LEFT JOIN finds a customer with no active matching subscription", async () => {
    const periodEnd = new Date("2026-01-15T00:00:00.000Z");
    query.mockResolvedValueOnce({
      rows: [["bc-1", "prod_premium_math", "CANCELED", false, periodEnd]],
    });

    const overview = await getBillingOverview("user-1", enabledBillingEnv);

    expect(query).toHaveBeenCalledTimes(1);
    expect(overview).toEqual({
      enabled: true,
      plan: BILLING_PLAN.FREE,
      subscriptionStatus: "CANCELED",
      cancelAtPeriodEnd: false,
      currentPeriodEnd: periodEnd,
      hasCustomer: true,
      canStartCheckout: true,
      canManageBilling: true,
    });
  });
});

describe("getLearnerEntitlements", () => {
  it("returns disabled fast-path with zero queries when BILLING_ENABLED is false", async () => {
    const entitlements = await getLearnerEntitlements(
      authenticatedLearner,
      disabledBillingEnv,
    );

    expect(entitlements).toEqual({
      billingEnabled: false,
      plan: BILLING_PLAN.FREE,
      isPro: true,
      dailyQuestionLimit: null,
      dailyQuestionsUsed: 0,
      dailyQuestionsRemaining: null,
      canPracticeMoreToday: true,
      canStartTimedPracticeTest: true,
      canUseAdaptiveStudyPlan: true,
      canAccessDiagnostic: true,
    });
    expect(query).not.toHaveBeenCalled();
  });

  it("queries billing overview, role grants, and daily attempts usage cleanly when enabled", async () => {
    const asOf = new Date("2026-02-15T18:30:00.000Z");

    query.mockImplementation(async ({ text }) => {
      if (text.includes('from "billing_customers"')) {
        return { rows: [] };
      }
      if (text.includes('from "auth_role_grants"')) {
        return { rows: [] };
      }
      if (text.includes('from "attempts"')) {
        return { rows: [[4]] };
      }
      return { rows: [] };
    });

    const entitlements = await getLearnerEntitlements(
      authenticatedLearner,
      enabledBillingEnv,
      undefined,
      asOf,
    );

    expect(query).toHaveBeenCalledTimes(3);
    const attemptsQuery = query.mock.calls.find(([statement]) =>
      statement.text.includes('from "attempts"'),
    );
    expect(attemptsQuery).toBeDefined();
    expect(attemptsQuery?.[1]).toEqual([
      authenticatedLearner.subject,
      "2026-02-15T00:00:00.000Z",
    ]);

    expect(entitlements).toEqual({
      billingEnabled: true,
      plan: BILLING_PLAN.FREE,
      isPro: false,
      dailyQuestionLimit: FREE_DAILY_QUESTION_LIMIT,
      dailyQuestionsUsed: 4,
      dailyQuestionsRemaining: FREE_DAILY_QUESTION_LIMIT - 4,
      canPracticeMoreToday: true,
      canStartTimedPracticeTest: false,
      canUseAdaptiveStudyPlan: false,
      canAccessDiagnostic: true,
    });
  });

  it("grants Pro entitlements when learner has an active subscription or privileged role grant", async () => {
    query.mockImplementation(async ({ text }) => {
      if (text.includes('from "billing_customers"')) {
        return {
          rows: [["bc-1", "prod_premium_math", "TRIALING", false, null]],
        };
      }
      if (text.includes('from "auth_role_grants"')) {
        return { rows: [["grant-1"]] };
      }
      if (text.includes('from "attempts"')) {
        return { rows: [[20]] };
      }
      return { rows: [] };
    });

    const entitlements = await getLearnerEntitlements(
      authenticatedLearner,
      enabledBillingEnv,
    );

    expect(entitlements).toEqual({
      billingEnabled: true,
      plan: BILLING_PLAN.PREMIUM_MATH,
      isPro: true,
      dailyQuestionLimit: null,
      dailyQuestionsUsed: 20,
      dailyQuestionsRemaining: null,
      canPracticeMoreToday: true,
      canStartTimedPracticeTest: true,
      canUseAdaptiveStudyPlan: true,
      canAccessDiagnostic: true,
    });
  });
});
