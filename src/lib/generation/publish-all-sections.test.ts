import type { PoolClient } from "pg";
import { describe, expect, it, vi } from "vitest";

import { generateMultiSectionCorpus } from "@/lib/generation/multi-section-corpus";
import { publishAllSectionsCorpus } from "@/lib/generation/publish-all-sections";
import { TEAS7_SECTION_BLUEPRINTS } from "@/lib/taxonomy/teas7-sections";

// Replay one deterministic release across all database scenarios.
vi.mock(import("./multi-section-corpus"), async (importOriginal) => {
  const original = await importOriginal();
  const release = original.generateMultiSectionCorpus();
  return { ...original, generateMultiSectionCorpus: () => release };
});

const corpus = generateMultiSectionCorpus().filter(
  (item) => item.section !== "MATH",
);
const [existing, updated] = corpus;
const sections = Object.values(TEAS7_SECTION_BLUEPRINTS).filter(
  (spec) => spec.section !== "MATH",
);
const taxonomy = sections.flatMap((spec) =>
  [...spec.domains, ...spec.skills].map((skill) => ({
    ...skill,
    section: spec.section,
  })),
);
const sourceId = "12000000-0000-4000-8000-000000000002";
const oldVersionId = "1b000000-0000-4000-8000-000000000001";
const retiredPublicationId = "1c000000-0000-4000-8000-000000000001";

function fakeDatabase({
  stored = [existing, updated],
  upgrade = true,
  publishedBy = "owner-authorized-all-sections-v0",
} = {}) {
  const query = vi.fn(
    async (statement: string | { text: string }, params?: unknown[]) => {
      const sql = typeof statement === "string" ? statement : statement.text;
      if (sql.includes(' from "skills"')) {
        return {
          rows: taxonomy
            .filter((skill) => params?.includes(skill.code))
            .map((skill) => [skill.id, skill.code, skill.section]),
        };
      }
      if (sql.includes(' from "questions"')) {
        return {
          rows: stored.map((item) => [
            item.questionId,
            item.slug,
            item.section,
            "ACTIVE",
          ]),
        };
      }
      if (sql.includes(' from "question_publications"')) {
        return {
          rows: stored.map((item) => {
            const earlier = upgrade && item === updated;
            return [
              earlier ? retiredPublicationId : item.questionId,
              item.questionId,
              earlier ? oldVersionId : item.versionId,
              publishedBy,
            ];
          }),
        };
      }
      if (sql.includes(' from "question_versions"')) {
        return { rows: stored.map((item) => [item.questionId, 3]) };
      }
      if (sql.includes(' from "source_artifacts"')) {
        return {
          rows: [[sourceId, TEAS7_SECTION_BLUEPRINTS.READING.sourceUrl]],
        };
      }
      if (sql.includes(' from "validator_rules"')) {
        return {
          rows: [
            ["15000000-0000-4000-8000-000000000001", "answer-contract"],
            [
              "15000000-0000-4000-8000-000000000002",
              "mathematical-correctness",
            ],
          ],
        };
      }
      return { rows: [] };
    },
  );
  const find = (prefix: string) =>
    query.mock.calls.find(([statement]) =>
      (typeof statement === "string" ? statement : statement.text).startsWith(
        prefix,
      ),
    );
  return { query, client: { query } as unknown as PoolClient, find };
}

describe("publishAllSectionsCorpus", () => {
  it("seeds non-Math taxonomy and appends a replacement while skipping the active matching version", async () => {
    const db = fakeDatabase();

    const result = await publishAllSectionsCorpus(db.client);

    expect(result).toMatchObject({
      created: corpus.length - 2,
      upgraded: 1,
      skipped: 1,
    });
    expect(db.find('insert into "exam_specifications"')?.[1]).toEqual(
      expect.arrayContaining(sections.map((spec) => spec.specificationId)),
    );
    expect(db.find('insert into "exam_specifications"')?.[1]).not.toContain(
      "MATH",
    );
    expect(db.find('insert into "questions"')?.[1]).not.toContain("MATH");
    expect(db.find('insert into "questions"')?.[1]).not.toContain(
      updated.questionId,
    );
    expect(db.find('update "question_publications"')?.[1]).toEqual([
      "owner-authorized-all-sections-v1",
      "Superseded by an updated owner-authorized release.",
      retiredPublicationId,
    ]);
    const versionParams = db.find('insert into "question_versions"')?.[1];
    expect(versionParams?.slice(0, 3)).toEqual([
      updated.versionId,
      updated.questionId,
      4,
    ]);
    expect(versionParams).not.toContain(existing.versionId);
    expect(db.find('update "question_versions"')).toBeUndefined();
    expect(db.find('insert into "question_version_sources"')?.[1]).toContain(
      sourceId,
    );
    expect(db.find('insert into "validation_runs"')?.[1]).toContain("PASS");
    expect(db.find('insert into "review_decisions"')?.[1]).toContain(
      "APPROVED",
    );
    expect(db.find('insert into "question_publications"')?.[1]).toContain(
      updated.versionId,
    );
  });

  it("skips every active matching version on a repeat run", async () => {
    const db = fakeDatabase({ stored: corpus, upgrade: false });

    const result = await publishAllSectionsCorpus(db.client);

    expect(result).toMatchObject({
      created: 0,
      upgraded: 0,
      skipped: corpus.length,
    });
    expect(db.find('insert into "question_versions"')).toBeUndefined();
    expect(db.find('update "question_publications"')).toBeUndefined();
  });

  it("refuses to replace a manually published version", async () => {
    const db = fakeDatabase({ publishedBy: "manual-reviewer" });

    await expect(publishAllSectionsCorpus(db.client)).rejects.toThrow(
      "manually published",
    );
    expect(db.find('insert into "question_versions"')).toBeUndefined();
    expect(db.find('update "question_publications"')).toBeUndefined();
  });
});
