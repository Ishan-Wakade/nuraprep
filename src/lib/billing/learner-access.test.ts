// @vitest-environment node
import { drizzle } from "drizzle-orm/node-postgres";
import type { Pool } from "pg";
import { afterEach, describe, expect, it, vi } from "vitest";

import { getLearnerEntitlements } from "@/data/billing";
import { resolveLearnerIdentity } from "@/lib/auth/authorization";
import type { ServerEnvironment } from "@/lib/env/validation";

vi.mock("server-only", () => ({}));

const environment = {
  BILLING_ENABLED: true,
  APP_ENV: "production",
} as ServerEnvironment;
const learner = resolveLearnerIdentity(
  { id: "abc", name: "Learner", email: "learner@example.com" },
  false,
)!;

function reader() {
  const query = vi.fn();
  const database = drizzle({ client: { query } as unknown as Pool });
  return { database, query };
}

describe("server learner access", () => {
  afterEach(() => vi.useRealTimers());

  it("scopes active grants and UTC usage to the signed-in learner", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-04-02T00:00:00.001Z"));
    const submittedAt = new Date("2026-04-01T23:59:59.999Z");
    const { database, query } = reader();
    query
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({ rows: [["15"]] });
    const result = await getLearnerEntitlements(
      learner,
      environment,
      database,
      submittedAt,
    );
    expect(result.canPracticeMoreToday).toBe(false);
    expect(query.mock.calls[1]![0].text).toMatch(/"revoked_at" is null/i);
    expect(query.mock.calls[1]![1]).toEqual(
      expect.arrayContaining(["abc", "REVIEWER", "ADMIN"]),
    );
    expect(query.mock.calls[2]![1]).toEqual([
      learner.subject,
      "2026-04-01T00:00:00.000Z",
    ]);
  });

  it.each(["production", "development"] as const)(
    "checks development access in %s",
    async (APP_ENV) => {
      const { database, query } = reader();
      query.mockResolvedValueOnce({ rows: [["16"]] });
      const result = await getLearnerEntitlements(
        resolveLearnerIdentity(undefined, true)!,
        { ...environment, APP_ENV },
        database,
      );
      expect(result.isPro).toBe(APP_ENV !== "production");
    },
  );

  it("aborts when usage cannot be loaded", async () => {
    const { database, query } = reader();
    query
      .mockResolvedValueOnce({ rows: [] })
      .mockResolvedValueOnce({ rows: [] })
      .mockRejectedValueOnce(new Error("unavailable"));
    await expect(
      getLearnerEntitlements(learner, environment, database),
    ).rejects.toThrow();
  });
});
