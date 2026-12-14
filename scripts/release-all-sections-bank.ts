import { config } from "dotenv";
import { Pool, type PoolClient } from "pg";

import reviewedBank from "@/content/reviewed-math-bank.json";
import {
  auditMultiSectionCorpus,
  generateMultiSectionCorpus,
  type CorpusQuestion,
} from "@/lib/generation/multi-section-corpus";
import { validateMathVerification } from "@/lib/questions/validation";
import { TEAS7_SECTION_BLUEPRINTS } from "@/lib/taxonomy/teas7-sections";

const actor = "owner-authorized-all-sections-v1";
const confirmation = "--confirm-owner-authorized-release";

async function main() {
  if (!process.argv.includes(confirmation))
    throw new Error(
      `No database changes made. Pass ${confirmation} only with owner approval for this exact bank.`,
    );
  config({ path: ".env.local", quiet: true });
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required.");
  const items = generateMultiSectionCorpus();
  const report = auditMultiSectionCorpus(items);
  if (!report.valid) throw new Error(JSON.stringify(report));
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  try {
    const client = await pool.connect();
    try {
      await client.query("BEGIN ISOLATION LEVEL SERIALIZABLE");
      await client.query(
        "SELECT pg_advisory_xact_lock(hashtextextended('nuraprep-all-sections-v1',0))",
      );
      await verifyMathBaseline(client);
      const source = await client.query<{ id: string }>(
        `SELECT id FROM source_artifacts WHERE canonical_url=$1
        AND decision IN ('COVERAGE_ANALYSIS','LICENSED_STORAGE') AND allow_metadata`,
        [TEAS7_SECTION_BLUEPRINTS.READING.sourceUrl],
      );
      if (!source.rowCount)
        throw new Error(
          "Missing governed TEAS 7 outline. Seed the database first.",
        );
      let created = 0;
      for (const item of items) {
        if (item.section === "MATH") continue;
        if (await publish(client, item, source.rows[0].id)) created++;
      }
      await client.query("COMMIT");
      console.log(
        JSON.stringify(
          { created, mathUnchanged: true, sections: report.sections },
          null,
          2,
        ),
      );
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  } finally {
    await pool.end();
  }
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

async function publish(
  client: PoolClient,
  q: CorpusQuestion,
  sourceId: string,
) {
  const { content: c, questionId, versionId } = q;
  const existing = await client.query(
    `SELECT 1 FROM questions q
    JOIN question_publications p ON p.question_id=q.id
    WHERE q.id=$1 AND q.internal_slug=$2 AND q.section=$3 AND q.lifecycle='ACTIVE'
      AND p.question_version_id=$4 AND p.retired_at IS NULL AND p.published_by=$5`,
    [questionId, q.slug, q.section, versionId, actor],
  );
  if (existing.rowCount) return false;
  // A different version, retraction or slug collision must abort the entire
  // transaction. Never overwrite historical decisions or reactivate an item.
  await client.query(
    "INSERT INTO questions(id,internal_slug,section,lifecycle) VALUES ($1,$2,$3,'ACTIVE')",
    [questionId, q.slug, q.section],
  );
  const version = await client.query(
    `INSERT INTO question_versions
    (id,question_id,version,question_type,prompt,stimulus,choices,answer_spec,explanation,
     distractor_rationales,verification_spec,primary_skill_id,learning_objective,difficulty,
     difficulty_rationale,estimated_seconds,calculator_policy,common_misconceptions,
     misconception_rules,tutor_guidance,authoring_mode,author_id,provenance_summary)
    SELECT $1,$2,1,$3,$4,$5,$6,$7,$8,$9,$10,s.id,$11,$12,$13,$14,$15,$16,$17,$18,
           'GENERATED',$19,$20 FROM skills s WHERE s.code=$21 AND s.section=$22 AND s.active`,
    [
      versionId,
      questionId,
      c.questionType,
      c.prompt,
      c.stimulus,
      c.choices ? JSON.stringify(c.choices) : null,
      c.answerSpec,
      c.explanation,
      c.distractorRationales,
      q.verificationSpec ?? null,
      q.learningObjective,
      q.difficulty,
      q.difficultyRationale,
      q.estimatedSeconds,
      q.calculatorPolicy,
      JSON.stringify(q.commonMisconceptions),
      JSON.stringify(q.misconceptionRules),
      q.tutorGuidance,
      "nuraprep-deterministic-templates-v1",
      q.provenanceSummary,
      q.skillCode,
      q.section,
    ],
  );
  if (version.rowCount !== 1)
    throw new Error("Missing active skill " + q.skillCode);
  await client.query(
    `INSERT INTO question_version_sources
    (question_version_id,source_artifact_id,relationship,transformation_notes)
    VALUES ($1,$2,'SPECIFICATION','Public outline used for skill alignment only. Items use original in-house material.')`,
    [versionId, sourceId],
  );
  const math = q.verificationSpec
    ? validateMathVerification(c, q.verificationSpec)
    : null;
  if (math && !math.valid) throw new Error("Invalid calculation " + q.slug);
  // The shared publication gate requires both keys. Explicitly distinguish
  // questions with no calculation from independently evaluated expressions.
  for (const [key, evidence] of [
    [
      "answer-contract",
      {
        method: "validateQuestionContent + validateMisconceptionRules",
        issues: [],
      },
    ],
    [
      "mathematical-correctness",
      math?.evidence ?? {
        applicable: false,
        reason: "No mathematical answer to verify",
      },
    ],
  ] as const) {
    const validation = await client.query(
      `INSERT INTO validation_runs(question_version_id,validator_rule_id,outcome,evidence)
      SELECT $1,id,'PASS',$2 FROM validator_rules WHERE key=$3 AND active ORDER BY version DESC LIMIT 1`,
      [versionId, evidence, key],
    );
    if (!validation.rowCount)
      throw new Error("Missing active validator " + key);
  }
  await client.query(
    `INSERT INTO review_decisions(question_version_id,reviewer_id,decision,rubric_scores,notes)
    VALUES ($1,$2,'APPROVED','{}','Owner authorization confirmed by release operator. Automated contract checks only. No independent educator review or empirical calibration claimed.')`,
    [versionId, actor],
  );
  await client.query(
    `INSERT INTO question_publications(question_id,question_version_id,published_by)
    VALUES ($1,$2,$3)`,
    [questionId, versionId, actor],
  );
  return true;
}

void main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
