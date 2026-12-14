import { drizzle } from "drizzle-orm/node-postgres";
import type { Pool } from "pg";
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  ensureLearnerProfile,
  getPracticeSessionSummary,
  getPracticeSessionView,
} from "./practice";

const { query, requireLearner } = vi.hoisted(() => ({
  query: vi.fn<
    (
      statement: { text: string },
      params: unknown[],
    ) => Promise<{
      rows: unknown[][];
    }>
  >(),
  requireLearner: vi.fn(),
}));

vi.mock("server-only", () => ({}));
vi.mock("next/server", () => ({ connection: vi.fn() }));
vi.mock("@/lib/auth/learner", () => ({
  requireLearner,
}));
vi.mock("@/lib/questions/publication", () => ({
  learnerSafePublicationCondition: vi.fn(),
}));
vi.mock("@/db/client", () => ({
  getDatabase: () => drizzle({ client: { query } as unknown as Pool }),
}));

const learnerIdentity = {
  subject: "auth-user:user-1",
  displayName: "Ada Lovelace",
  authUserId: "user-1",
  email: "ada@example.com",
  mode: "authenticated" as const,
};

beforeEach(() => {
  query.mockReset().mockResolvedValue({ rows: [] });
  requireLearner.mockReset().mockResolvedValue(learnerIdentity);
});

describe("ensureLearnerProfile", () => {
  it("skips upsert when existing learner_profiles row already matches identity", async () => {
    const createdAt = new Date("2026-01-01T00:00:00.000Z");
    const updatedAt = new Date("2026-01-02T00:00:00.000Z");

    query.mockResolvedValueOnce({
      rows: [
        [
          "learner-1",
          learnerIdentity.authUserId,
          learnerIdentity.subject,
          learnerIdentity.displayName,
          learnerIdentity.email,
          createdAt,
          updatedAt,
        ],
      ],
    });

    const profile = await ensureLearnerProfile(learnerIdentity);

    expect(profile).toEqual({
      id: "learner-1",
      authUserId: "user-1",
      authSubject: "auth-user:user-1",
      displayName: "Ada Lovelace",
      email: "ada@example.com",
      createdAt,
      updatedAt,
    });
    expect(query).toHaveBeenCalledTimes(1);
    expect(query.mock.calls[0]?.[0].text).toContain('from "learner_profiles"');
    expect(query.mock.calls[0]?.[0].text).not.toContain("insert into");
  });

  it("issues INSERT ON CONFLICT DO UPDATE when displayName changes", async () => {
    const createdAt = new Date("2026-01-01T00:00:00.000Z");
    const updatedAt = new Date("2026-01-03T00:00:00.000Z");

    query
      .mockResolvedValueOnce({
        rows: [
          [
            "learner-1",
            learnerIdentity.authUserId,
            learnerIdentity.subject,
            "Old Name",
            learnerIdentity.email,
            createdAt,
            createdAt,
          ],
        ],
      })
      .mockResolvedValueOnce({
        rows: [
          [
            "learner-1",
            learnerIdentity.authUserId,
            learnerIdentity.subject,
            learnerIdentity.displayName,
            learnerIdentity.email,
            createdAt,
            updatedAt,
          ],
        ],
      });

    const profile = await ensureLearnerProfile(learnerIdentity);

    expect(profile.displayName).toBe("Ada Lovelace");
    expect(query).toHaveBeenCalledTimes(2);
    expect(query.mock.calls[1]?.[0].text).toContain(
      'insert into "learner_profiles"',
    );
    expect(query.mock.calls[1]?.[0].text).toContain("on conflict");
    expect(query.mock.calls[1]?.[0].text).toContain("do update set");
    expect(query.mock.calls[1]?.[1]).toContain("Ada Lovelace");
  });

  it("issues INSERT ON CONFLICT DO UPDATE when row is absent", async () => {
    const now = new Date("2026-01-04T00:00:00.000Z");

    query.mockResolvedValueOnce({ rows: [] }).mockResolvedValueOnce({
      rows: [
        [
          "learner-2",
          learnerIdentity.authUserId,
          learnerIdentity.subject,
          learnerIdentity.displayName,
          learnerIdentity.email,
          now,
          now,
        ],
      ],
    });

    const profile = await ensureLearnerProfile(learnerIdentity);

    expect(profile.id).toBe("learner-2");
    expect(query).toHaveBeenCalledTimes(2);
    expect(query.mock.calls[1]?.[0].text).toContain(
      'insert into "learner_profiles"',
    );
    expect(query.mock.calls[1]?.[0].text).toContain("do update set");
  });
});

describe("getPracticeSessionView", () => {
  it("loads a lightweight position strip, fetches full question_versions once by item id, and computes positions & feedback", async () => {
    const startedAt = new Date("2026-02-01T10:00:00.000Z");
    const submittedAt = new Date("2026-02-01T10:01:00.000Z");

    query.mockImplementation(async ({ text }) => {
      if (text.includes('from "practice_sessions"')) {
        return {
          rows: [
            [
              "session-1",
              "PRACTICE",
              "IN_PROGRESS",
              "UNTIMED",
              { section: "MATH", questionCount: 2 },
              null,
              startedAt,
              null,
              "Ada Lovelace",
            ],
          ],
        };
      }
      if (
        text.includes('from "practice_session_items"') &&
        !text.includes('join "question_versions"')
      ) {
        return {
          rows: [
            ["item-1", 1, "attempt-1", false],
            ["item-2", 2, null, null],
          ],
        };
      }
      if (text.includes('from "practice_item_review_events"')) {
        return {
          rows: [
            ["item-1", true, new Date("2026-02-01T10:02:00.000Z")],
            ["item-1", false, new Date("2026-02-01T10:00:30.000Z")],
          ],
        };
      }
      if (
        text.includes('from "practice_session_items"') &&
        text.includes('join "question_versions"')
      ) {
        return {
          rows: [
            [
              "item-1",
              1,
              "SKILL_TARGET",
              "qv-1",
              "SINGLE_CHOICE",
              "What is 2 + 2?",
              null,
              [
                { id: "a", content: "3" },
                { id: "b", content: "4" },
              ],
              { type: "single_choice", choiceId: "b" },
              "2 + 2 equals 4.",
              { a: "3 is 2 + 1." },
              "Add single-digit integers.",
              "FOUNDATIONAL",
              45,
              "MATH",
              "BASIC_FOUR_FUNCTION",
              "M.1.1",
              "Arithmetic Operations",
              {
                steps: [
                  {
                    id: "step-1",
                    title: "Count up",
                    prompt: "Start at 2.",
                    hint: "Add 2 more.",
                  },
                ],
                reflectionPrompt: "Double check addition.",
              },
              "attempt-1",
              { type: "single_choice", choiceId: "a" },
              false,
              "Incorrect option selected.",
              12_500,
              2,
              [],
              submittedAt,
            ],
          ],
        };
      }
      if (text.includes('from "tutor_interactions"')) {
        return { rows: [[1, "step-1"]] };
      }
      return { rows: [] };
    });

    const view = await getPracticeSessionView("session-1", 1);

    expect(view).toBeDefined();

    const stripQueries = query.mock.calls.filter(
      ([statement]) =>
        statement.text.includes('from "practice_session_items"') &&
        !statement.text.includes('join "question_versions"'),
    );
    expect(stripQueries).toHaveLength(1);
    expect(stripQueries[0]?.[0].text).not.toContain('"prompt"');
    expect(stripQueries[0]?.[0].text).not.toContain('"stimulus"');
    expect(stripQueries[0]?.[0].text).not.toContain('"choices"');

    const fullVersionQueries = query.mock.calls.filter(([statement]) =>
      statement.text.includes('join "question_versions"'),
    );
    expect(fullVersionQueries).toHaveLength(1);
    expect(fullVersionQueries[0]?.[0].text).toContain(
      '"practice_session_items"."id" =',
    );
    expect(fullVersionQueries[0]?.[1]).toEqual(["item-1", 1]);

    expect(view?.positions).toEqual([
      { position: 1, answered: true, correct: false, flagged: true },
      { position: 2, answered: false, correct: null, flagged: false },
    ]);
    expect(view?.item.flagged).toBe(true);
    expect(view?.item.tutor?.revealedSteps).toHaveLength(1);
    expect(view?.item.feedback).toEqual({
      attemptId: "attempt-1",
      correct: false,
      answerPayload: { type: "single_choice", choiceId: "a" },
      evaluationReason: "Incorrect option selected.",
      explanation: "2 + 2 equals 4.",
      distractorRationales: { a: "3 is 2 + 1." },
      correctAnswer: "B. 4",
      elapsedMilliseconds: 12_500,
      confidence: 2,
      misconceptionAttributions: [],
      submittedAt: submittedAt.toISOString(),
    });
  });
});

describe("getPracticeSessionSummary", () => {
  it("queries only practice_sessions and practice_session_items and returns lightweight items and skillBreakdown", async () => {
    const startedAt = new Date("2026-02-01T10:00:00.000Z");
    const endedAt = new Date("2026-02-01T10:05:00.000Z");

    query.mockImplementation(async ({ text }) => {
      if (text.includes('from "practice_sessions"')) {
        return {
          rows: [
            [
              "session-2",
              "PRACTICE_TEST",
              "COMPLETED",
              "TIMED",
              { section: "SCIENCE", questionCount: 2 },
              1_800,
              startedAt,
              endedAt,
              "Ada Lovelace",
            ],
          ],
        };
      }
      if (text.includes('from "practice_session_items"')) {
        return {
          rows: [
            [
              1,
              "Which organelle produces ATP?",
              "SCIENCE",
              "S.1.1",
              "Cell Structure",
              "attempt-1",
              true,
              30_000,
              3,
              60,
            ],
            [
              2,
              "Which vessel carries oxygenated blood from the lungs?",
              "SCIENCE",
              "S.1.2",
              "Cardiovascular System",
              "attempt-2",
              false,
              75_000,
              1,
              60,
            ],
          ],
        };
      }
      return { rows: [] };
    });

    const summary = await getPracticeSessionSummary("session-2");

    expect(summary).toBeDefined();
    expect(query).toHaveBeenCalledTimes(2);
    expect(query.mock.calls[0]?.[0].text).toContain('from "practice_sessions"');
    expect(query.mock.calls[1]?.[0].text).toContain(
      'from "practice_session_items"',
    );
    for (const [statement] of query.mock.calls) {
      expect(statement.text).not.toContain("tutor_interactions");
      expect(statement.text).not.toContain("practice_item_review_events");
    }

    expect(summary?.items).toEqual([
      {
        position: 1,
        section: "SCIENCE",
        skillCode: "S.1.1",
        skillTitle: "Cell Structure",
        prompt: "Which organelle produces ATP?",
        answered: true,
        correct: true,
        elapsedMilliseconds: 30_000,
      },
      {
        position: 2,
        section: "SCIENCE",
        skillCode: "S.1.2",
        skillTitle: "Cardiovascular System",
        prompt: "Which vessel carries oxygenated blood from the lungs?",
        answered: true,
        correct: false,
        elapsedMilliseconds: 75_000,
      },
    ]);
    expect(summary?.skillBreakdown).toEqual([
      {
        skillCode: "S.1.1",
        skillTitle: "Cell Structure",
        answered: 1,
        correct: 1,
      },
      {
        skillCode: "S.1.2",
        skillTitle: "Cardiovascular System",
        answered: 1,
        correct: 0,
      },
    ]);
  });
});
