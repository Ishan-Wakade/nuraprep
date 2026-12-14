import { drizzle } from "drizzle-orm/node-postgres";
import type { Pool } from "pg";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { TEAS7_SECTION_BLUEPRINTS } from "@/lib/taxonomy/teas7-sections";

import { calculateLearnerScoreEstimate, getScoreDashboardData } from "./score";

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
vi.mock("@/lib/questions/publication", () => ({
  learnerSafePublicationCondition: vi.fn(),
}));
vi.mock("@/data/practice", () => ({
  ensureLearnerProfile: vi.fn().mockResolvedValue({ id: "learner-id" }),
  visibleAttemptCondition: vi.fn(),
}));
vi.mock("@/db/client", () => ({
  getDatabase: () => drizzle({ client: { query } as unknown as Pool }),
}));

beforeEach(() => {
  query.mockReset().mockResolvedValue({ rows: [] });
});

describe("section readiness", () => {
  it("uses the bundled blueprint for every unseeded section in the live composite", async () => {
    const { composite } = await getScoreDashboardData();

    expect(composite).toMatchObject({
      compositeEstimate: 0.5,
      evidenceLevel: "LOW",
      sections: [
        { section: "READING", weight: 39 / 150, evidenceCount: 0 },
        { section: "MATH", weight: 34 / 150, evidenceCount: 0 },
        { section: "SCIENCE", weight: 44 / 150, evidenceCount: 0 },
        {
          section: "ENGLISH_LANGUAGE_USAGE",
          weight: 33 / 150,
          evidenceCount: 0,
        },
      ],
    });
  });

  it("queries each section's specific saved model for snapshots and history", async () => {
    const snapshotId = "00000000-0000-4000-8000-000000000001";
    await getScoreDashboardData(snapshotId, "SCIENCE");

    const estimateQueries = query.mock.calls.filter(([statement]) =>
      statement.text.includes('from "score_estimates"'),
    );
    expect(estimateQueries).toHaveLength(2);
    for (const [statement, params] of estimateQueries) {
      expect(statement.text).toContain('"score_estimates"."model_version" =');
      expect(params).toContain("score-baseline-v1:SCIENCE");
      expect(params).toContain("learner-id");
    }
    expect(estimateQueries[0]?.[1]).toContain(snapshotId);

    query.mockClear();
    await getScoreDashboardData(snapshotId, "MATH");
    expect(
      query.mock.calls
        .filter(([statement]) =>
          statement.text.includes('from "score_estimates"'),
        )
        .map(([, params]) => params[1]),
    ).toEqual(["score-baseline-v1", "score-baseline-v1"]);
  });

  it("uses section counts for full mock evidence and published skills for the plan", async () => {
    const blueprint = TEAS7_SECTION_BLUEPRINTS.READING;
    const domain = blueprint.domains[0]!;
    const skill = blueprint.skills.find(
      (leaf) => leaf.parentSkillId === domain.id,
    )!;
    query.mockImplementation(async ({ text }) => {
      if (text.includes('from "attempts"')) {
        return {
          rows: [
            [
              "mock-session",
              "question",
              domain.title,
              skill.code,
              skill.title,
              "PROFICIENT",
              true,
              "PRACTICE_TEST",
              "TIMED",
              "COMPLETED",
              170,
              true,
              15_000,
              35,
              new Date(),
            ],
          ],
        };
      }
      if (text.includes('from "question_publications"')) {
        return { rows: [[skill.id, skill.code, skill.title]] };
      }
      if (text.includes('from "practice_session_items"')) {
        return { rows: [["mock-session", 1]] };
      }
      return { rows: [] };
    });

    const { result, skillIds } = await calculateLearnerScoreEstimate(
      "learner-id",
      "READING",
    );

    expect(result.features).toMatchObject({
      section: "READING",
      uniqueQuestionCount: 1,
      completedPracticeTestCount: 1,
    });
    expect(result.studyPlan[0]?.skillCode).toBe(skill.code);
    expect(skillIds.get(skill.code)).toBe(skill.id);
    for (const [, params] of query.mock.calls) {
      expect(params).toContain("READING");
    }
  });
});
