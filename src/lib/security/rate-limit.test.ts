import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  APPLICATION_RATE_LIMITS,
  consumeApplicationRateLimit,
} from "./rate-limit";

const query = vi.hoisted(() => vi.fn());
vi.mock("server-only", () => ({}));
vi.mock("@/db/client", () => ({ getDatabasePool: () => ({ query }) }));

const consume = () =>
  consumeApplicationRateLimit("learner", APPLICATION_RATE_LIMITS.accountExport);
const active = { count: 5, expires_at: new Date(60_001) };
const empty = { rows: [] };

describe("consumeApplicationRateLimit", () => {
  beforeEach(() => {
    query.mockReset();
    vi.useFakeTimers();
    vi.setSystemTime(0);
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it.each([true, false])(
    "uses a direct decision (allowed=%s) in one query",
    async (allowed) => {
      query.mockResolvedValueOnce({ rows: [{ ...active, allowed }] });
      await expect(consume()).resolves.toEqual({
        allowed,
        remaining: 0,
        retryAfterSeconds: allowed ? 0 : 61,
      });
      expect(query).toHaveBeenCalledTimes(1);
    },
  );

  it("denies a concurrent first insert on a fresh snapshot", async () => {
    query
      .mockResolvedValueOnce(empty)
      .mockResolvedValueOnce({ rows: [active] });
    await expect(consume()).resolves.toEqual({
      allowed: false,
      remaining: 0,
      retryAfterSeconds: 61,
    });
    expect(query).toHaveBeenNthCalledWith(
      2,
      "SELECT count, expires_at FROM application_rate_limits WHERE key = $1",
      [query.mock.calls[0][1][0]],
    );
    expect(query).toHaveBeenCalledTimes(2);
  });

  it.each([empty, { rows: [{ count: 5, expires_at: new Date(0) }] }])(
    "retries consumption for a missing or expired window",
    async (snapshot) => {
      query
        .mockResolvedValueOnce(empty)
        .mockResolvedValueOnce(snapshot)
        .mockResolvedValueOnce({
          rows: [{ ...active, count: 1, allowed: true }],
        });
      await expect(consume()).resolves.toEqual({
        allowed: true,
        remaining: 4,
        retryAfterSeconds: 0,
      });
      expect(query.mock.calls[2]).toEqual(query.mock.calls[0]);
    },
  );

  it("bounds retries when both snapshots are empty", async () => {
    query.mockResolvedValue(empty);
    await expect(consume()).rejects.toThrow(
      "Rate-limit decision could not be persisted.",
    );
    expect(query).toHaveBeenCalledTimes(4);
  });
});
