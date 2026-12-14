import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { inArray } from "drizzle-orm";
import type { PoolClient } from "pg";

import {
  examSpecifications,
  skillPrerequisites,
  skills,
  sourceArtifacts,
} from "@/db/schema";
import { TEAS7_SECTION_BLUEPRINTS } from "@/lib/taxonomy/teas7-sections";

const specs = [
  TEAS7_SECTION_BLUEPRINTS.READING,
  TEAS7_SECTION_BLUEPRINTS.SCIENCE,
  TEAS7_SECTION_BLUEPRINTS.ENGLISH_LANGUAGE_USAGE,
];
const owner = "Assessment Technologies Institute, LLC";
const verifiedAt = new Date("2026-09-05T00:00:00Z");
const verifiedBy = "engineering-source-review";

type TaxonomyTransaction = Pick<NodePgDatabase, "insert" | "select">;

/** Populate the public-outline taxonomy using the caller's transaction. */
export async function ensureAllSectionsTaxonomy(
  client: PoolClient | TaxonomyTransaction,
) {
  const db = "insert" in client ? client : drizzle(client);
  // The three sections share the same outline. Preserve any existing rights decision.
  await db
    .insert(sourceArtifacts)
    .values({
      id: "12000000-0000-4000-8000-000000000002",
      canonicalUrl: TEAS7_SECTION_BLUEPRINTS.READING.sourceUrl,
      publisher: owner,
      title: "ATI TEAS Version 7 content outline",
      artifactType: "OFFICIAL_CONTENT_OUTLINE",
      accessedAt: verifiedAt,
      accessClass: "PUBLIC",
      decision: "COVERAGE_ANALYSIS",
      allowMetadata: true,
      allowCoverageAnalysis: true,
      decisionRationale:
        "Use only high-level public objectives for taxonomy alignment; do not reproduce or retain source questions.",
      reviewedBy: verifiedBy,
    })
    .onConflictDoNothing();

  await db
    .insert(examSpecifications)
    .values(
      specs.map((spec) => ({
        id: spec.specificationId,
        owner,
        examName: spec.examName,
        examVersion: spec.examVersion,
        section: spec.section,
        sourceUrl: spec.sourceUrl,
        lastVerifiedAt: verifiedAt,
        verifiedBy,
        verificationStatus: "VERIFIED" as const,
        totalQuestions: spec.totalQuestions,
        scoredQuestions: spec.scoredQuestions,
        unscoredQuestions: spec.unscoredQuestions,
        durationMinutes: spec.durationMinutes,
        domainDistribution: Object.fromEntries(
          spec.domains.map((domain) => [domain.title, domain.scoredQuestions]),
        ),
        notes: spec.notes,
      })),
    )
    .onConflictDoNothing();

  const domains = specs.flatMap((spec) =>
    spec.domains.map((domain) => ({
      id: domain.id,
      code: domain.code,
      section: spec.section,
      title: domain.title,
      learningObjective: `Master ${domain.title.toLocaleLowerCase("en-US")} objectives for TEAS ${spec.label}.`,
      alignmentNotes:
        "Internal domain mapped to the public TEAS Version 7 content outline.",
    })),
  );
  await db
    .insert(skills)
    .values(domains)
    .onConflictDoNothing({ target: skills.code });
  const domainIds = await resolveSkillIds(db, domains);

  const leaves = specs.flatMap((spec) =>
    spec.skills.map((skill) => ({
      ...skill,
      section: spec.section,
      parentSkillId: domainIds.get(skill.parentSkillId)!,
      alignmentNotes:
        "Internal taxonomy label; alignment requires documented review against public objectives.",
    })),
  );
  await db
    .insert(skills)
    .values(leaves)
    .onConflictDoNothing({ target: skills.code });
  const leafIds = await resolveSkillIds(db, leaves);
  const prerequisites = specs.flatMap((spec) =>
    spec.prerequisites.map((edge) => ({
      ...edge,
      skillId: leafIds.get(edge.skillId)!,
      prerequisiteSkillId: leafIds.get(edge.prerequisiteSkillId)!,
    })),
  );
  if (prerequisites.length) {
    await db
      .insert(skillPrerequisites)
      .values(prerequisites)
      .onConflictDoNothing();
  }
}

async function resolveSkillIds(
  db: TaxonomyTransaction,
  blueprint: {
    id: string;
    code: string;
    section: (typeof specs)[number]["section"];
  }[],
) {
  const stored = await db
    .select({ id: skills.id, code: skills.code, section: skills.section })
    .from(skills)
    .where(
      inArray(
        skills.code,
        blueprint.map((skill) => skill.code),
      ),
    );
  const byCode = new Map(stored.map((skill) => [skill.code, skill]));
  return new Map(
    blueprint.map((skill) => {
      const row = byCode.get(skill.code);
      if (!row || row.section !== skill.section) {
        throw new Error(`Taxonomy conflict for ${skill.code}.`);
      }
      return [skill.id, row.id] as const;
    }),
  );
}
