import { and, eq, inArray, isNull, max, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import type { PoolClient } from "pg";

import reviewedBank from "@/content/reviewed-math-bank.json";
import {
  questionPublications,
  questions,
  questionVersions,
  questionVersionSources,
  reviewDecisions,
  skills,
  sourceArtifacts,
  validationRuns,
  validatorRules,
} from "@/db/schema";
import {
  auditMultiSectionCorpus,
  generateMultiSectionCorpus,
  type CorpusQuestion,
} from "@/lib/generation/multi-section-corpus";
import { validateMathVerification } from "@/lib/questions/validation";
import { ensureAllSectionsTaxonomy } from "@/lib/taxonomy/sync-sections";
import { TEAS7_SECTION_BLUEPRINTS } from "@/lib/taxonomy/teas7-sections";

const actor = "owner-authorized-all-sections-v1";
const author = "nuraprep-deterministic-templates-v1";
const answerRule = "answer-contract";
const mathRule = "mathematical-correctness";

/** Audit and publish inside the caller's read-committed database transaction. */
export async function publishAllSectionsCorpus(
  client: PoolClient,
  options: { verifyMathBaseline?: boolean } = {},
) {
  const items = generateMultiSectionCorpus();
  const report = auditMultiSectionCorpus(items);
  if (!report.valid) throw new Error(JSON.stringify(report));

  await client.query(
    "SELECT pg_advisory_xact_lock(hashtextextended('nuraprep-all-sections-v1',0))",
  );
  const db = drizzle(client);
  await ensureAllSectionsTaxonomy(db);
  if (options.verifyMathBaseline) await verifyMathBaseline(client);

  const corpus = items.filter((item) => item.section !== "MATH");
  const existing = await db
    .select({
      id: questions.id,
      slug: questions.internalSlug,
      section: questions.section,
      lifecycle: questions.lifecycle,
    })
    .from(questions)
    .where(
      inArray(
        questions.internalSlug,
        corpus.map((item) => item.slug),
      ),
    )
    .orderBy(questions.id)
    .for("update");
  const existingIds = existing.map((item) => item.id);
  const current = await db
    .select({
      id: questionPublications.id,
      questionId: questionPublications.questionId,
      questionVersionId: questionPublications.questionVersionId,
      publishedBy: questionPublications.publishedBy,
    })
    .from(questionPublications)
    .where(
      and(
        inArray(questionPublications.questionId, existingIds),
        isNull(questionPublications.retiredAt),
      ),
    )
    .for("update");
  const latest = await db
    .select({
      id: questionVersions.questionId,
      number: max(questionVersions.version),
    })
    .from(questionVersions)
    .where(inArray(questionVersions.questionId, existingIds))
    .groupBy(questionVersions.questionId);

  const bySlug = new Map(existing.map((item) => [item.slug, item]));
  const currentById = new Map(current.map((item) => [item.questionId, item]));
  const latestById = new Map(latest.map((item) => [item.id, item.number]));
  const changes: {
    item: CorpusQuestion;
    questionId: string;
    version: number;
    retirementId?: string;
  }[] = [];

  for (const item of corpus) {
    const prior = bySlug.get(item.slug);
    if (!prior) {
      changes.push({ item, questionId: item.questionId, version: 1 });
      continue;
    }
    const active = currentById.get(prior.id);
    if (
      prior.section !== item.section ||
      prior.lifecycle !== "ACTIVE" ||
      !active
    ) {
      throw new Error(`Cannot replace the existing question ${item.slug}.`);
    }
    if (active.questionVersionId === item.versionId) continue;
    if (!/^owner-authorized-all-sections-.+$/.test(active.publishedBy)) {
      throw new Error(
        `Cannot replace a manually published version of ${item.slug}.`,
      );
    }
    const previousVersion = latestById.get(prior.id);
    if (previousVersion == null)
      throw new Error(`Missing version for ${item.slug}.`);
    changes.push({
      item,
      questionId: prior.id,
      version: previousVersion + 1,
      retirementId: active.id,
    });
  }

  const additions = changes.filter((change) => !change.retirementId);
  const retirementIds = changes.flatMap((change) =>
    change.retirementId ? [change.retirementId] : [],
  );
  const result = {
    created: additions.length,
    upgraded: retirementIds.length,
    skipped: corpus.length - changes.length,
    sections: report.sections,
  };
  if (changes.length === 0) return result;

  const sources = await db
    .select({ id: sourceArtifacts.id, url: sourceArtifacts.canonicalUrl })
    .from(sourceArtifacts)
    .where(
      and(
        inArray(sourceArtifacts.canonicalUrl, [
          ...new Set(
            changes.map(
              ({ item }) => TEAS7_SECTION_BLUEPRINTS[item.section].sourceUrl,
            ),
          ),
        ]),
        inArray(sourceArtifacts.decision, [
          "COVERAGE_ANALYSIS",
          "LICENSED_STORAGE",
        ]),
        eq(sourceArtifacts.allowMetadata, true),
        eq(sourceArtifacts.allowCoverageAnalysis, true),
      ),
    );
  const sourceByUrl = new Map(sources.map((source) => [source.url, source.id]));
  const activeSkills = await db
    .select({ id: skills.id, code: skills.code, section: skills.section })
    .from(skills)
    .where(
      and(
        inArray(skills.code, [
          ...new Set(changes.map(({ item }) => item.skillCode)),
        ]),
        eq(skills.active, true),
      ),
    );
  const skillByCode = new Map(activeSkills.map((skill) => [skill.code, skill]));
  const rules = await db
    .select({ id: validatorRules.id, key: validatorRules.key })
    .from(validatorRules)
    .where(
      and(
        inArray(validatorRules.key, [answerRule, mathRule]),
        eq(validatorRules.active, true),
      ),
    );
  const ruleByKey = new Map(rules.map((rule) => [rule.key, rule.id]));
  const answerRuleId = ruleByKey.get(answerRule);
  const mathRuleId = ruleByKey.get(mathRule);
  if (!answerRuleId || !mathRuleId)
    throw new Error("Missing active publication validators.");

  const versions: (typeof questionVersions.$inferInsert)[] = [];
  const sourceLinks: (typeof questionVersionSources.$inferInsert)[] = [];
  const validations: (typeof validationRuns.$inferInsert)[] = [];
  for (const { item, questionId, version } of changes) {
    const { content, versionId, verificationSpec } = item;
    const skill = skillByCode.get(item.skillCode);
    if (skill?.section !== item.section)
      throw new Error(`Missing active skill ${item.skillCode}.`);
    const sourceId = sourceByUrl.get(
      TEAS7_SECTION_BLUEPRINTS[item.section].sourceUrl,
    );
    if (!sourceId)
      throw new Error(`Missing governed TEAS 7 outline for ${item.section}.`);

    versions.push({
      id: versionId,
      questionId,
      version,
      ...content,
      verificationSpec,
      primarySkillId: skill.id,
      learningObjective: item.learningObjective,
      difficulty: item.difficulty,
      difficultyRationale: item.difficultyRationale,
      estimatedSeconds: item.estimatedSeconds,
      calculatorPolicy: item.calculatorPolicy,
      commonMisconceptions: item.commonMisconceptions,
      misconceptionRules: item.misconceptionRules,
      tutorGuidance: item.tutorGuidance,
      authoringMode: "GENERATED",
      authorId: author,
      provenanceSummary: item.provenanceSummary,
    });
    sourceLinks.push({
      questionVersionId: versionId,
      sourceArtifactId: sourceId,
      relationship: "SPECIFICATION",
      transformationNotes:
        "Public outline used for skill alignment only. Items use original in-house material.",
    });
    const math = verificationSpec
      ? validateMathVerification(content, verificationSpec)
      : null;
    if (math && !math.valid)
      throw new Error(`Invalid calculation ${item.slug}.`);
    validations.push(
      {
        questionVersionId: versionId,
        validatorRuleId: answerRuleId,
        outcome: "PASS",
        evidence: {
          method: "validateQuestionContent + validateMisconceptionRules",
          issues: [],
        },
      },
      {
        questionVersionId: versionId,
        validatorRuleId: mathRuleId,
        outcome: "PASS",
        evidence: math?.evidence ?? {
          applicable: false,
          reason: "No mathematical answer to verify",
        },
      },
    );
  }

  if (additions.length) {
    await db.insert(questions).values(
      additions.map(({ item, questionId }) => ({
        id: questionId,
        internalSlug: item.slug,
        section: item.section,
        lifecycle: "ACTIVE" as const,
      })),
    );
  }
  if (retirementIds.length) {
    await db
      .update(questionPublications)
      .set({
        retiredAt: sql`greatest(now(), ${questionPublications.publishedAt})`,
        retiredBy: actor,
        retirementReason: "Superseded by an updated owner-authorized release.",
      })
      .where(inArray(questionPublications.id, retirementIds));
  }

  await db.insert(questionVersions).values(versions);
  await db.insert(questionVersionSources).values(sourceLinks);
  await db.insert(validationRuns).values(validations);
  await db.insert(reviewDecisions).values(
    changes.map(({ item }) => ({
      questionVersionId: item.versionId,
      reviewerId: actor,
      decision: "APPROVED" as const,
      rubricScores: {},
      notes:
        "Owner authorization confirmed by release operator. Automated contract checks only. No independent educator review or empirical calibration claimed.",
    })),
  );
  await db.insert(questionPublications).values(
    changes.map(({ item, questionId }) => ({
      questionId,
      questionVersionId: item.versionId,
      publishedBy: actor,
    })),
  );
  return result;
}

// Math staging assigns its own IDs. Identify the release by its reviewed
// slugs and original generation batches, allowing later expansions to coexist.
async function verifyMathBaseline(client: PoolClient) {
  const baseline = await client.query<{ reviewed: number; generated: number }>(
    `
    SELECT count(*) FILTER (WHERE q.internal_slug=ANY($1::varchar[]))::int AS reviewed,
           count(DISTINCT r.random_seed) FILTER (WHERE r.request_payload->>'batchSeed'
             ~ '^mvp-release(-supplement)?-v1:')::int AS generated
      FROM question_publications p JOIN questions q ON q.id=p.question_id
      JOIN question_versions v ON v.id=p.question_version_id
      LEFT JOIN generation_runs r ON r.id=v.generation_run_id
     WHERE p.retired_at IS NULL AND q.lifecycle='ACTIVE' AND q.section='MATH'`,
    [reviewedBank.questions.map((q) => q.slug)],
  );
  const { reviewed, generated } = baseline.rows[0];
  if (reviewed !== 38 || generated !== 432)
    throw new Error(
      `Expected the existing Math MVP (38 reviewed + 432 generated), found ${reviewed} + ${generated}. No Math records will be created or changed.`,
    );
}
