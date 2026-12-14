import "server-only";

import { and, desc, eq, ilike, inArray, not, or, sql } from "drizzle-orm";
import { connection } from "next/server";

import { getDatabase } from "@/db/client";
import {
  generationRuns,
  generationTemplates,
  examSpecifications,
  improvementProposalDecisions,
  improvementProposalEvidence,
  improvementProposals,
  improvementTemplateImplementations,
  learnerProfiles,
  learnerQuestionReportEvents,
  learnerQuestionReports,
  questionPublications,
  questions,
  questionVersionSources,
  questionVersions,
  reviewDecisions,
  reviewerFeedback,
  skills,
  sourceArtifacts,
  validationRuns,
  validatorRules,
} from "@/db/schema";
import { requireReviewer, type ReviewerIdentity } from "@/lib/auth/reviewer";
import { getServerEnvironment } from "@/lib/env/server";
import {
  buildDeterministicQualitySample,
  selectDeterministicReviewSample,
} from "@/lib/questions/review-sampling";
import {
  evaluatePublicationGate,
  REQUIRED_PUBLICATION_VALIDATORS,
  REVIEWER_QUALITY_VALIDATORS,
} from "@/lib/questions/validation";
import {
  TEAS7_SECTION_BLUEPRINTS,
  type TeasExamSection,
} from "@/lib/taxonomy/teas7-sections";

export type ReviewQueueFilters = {
  section?: TeasExamSection;
  scope?: "CURRENT" | "HISTORY";
  query?: string;
  difficulty?: (typeof questionVersions.difficulty.enumValues)[number];
  questionType?: (typeof questionVersions.questionType.enumValues)[number];
  reviewStatus?:
    "UNREVIEWED" | (typeof reviewDecisions.decision.enumValues)[number];
  validationStatus?: "HUMAN_NEEDED";
  sampleMode?: "DETERMINISTIC_UNREVIEWED" | "DETERMINISTIC_QUALITY_SAMPLE";
  skillCode?: string;
};

export type FeedbackOverviewFilters = {
  query?: string;
  category?: (typeof reviewerFeedback.category.enumValues)[number];
  status?: (typeof reviewerFeedback.status.enumValues)[number];
  source?: "LEARNER" | "REVIEWER";
};

export function canUseLocalBankSync(reviewer: ReviewerIdentity) {
  if (reviewer.mode !== "development") return false;
  const hostname = new URL(getServerEnvironment().NEXT_PUBLIC_APP_URL).hostname;
  return ["localhost", "127.0.0.1", "[::1]"].includes(hostname);
}

export async function getReviewQueue(filters: ReviewQueueFilters) {
  await connection();
  const reviewer = await requireReviewer();
  const database = getDatabase();
  const includeSyntheticEvidence = getServerEnvironment().APP_ENV === "test";

  const rows = await database
    .select({
      versionId: questionVersions.id,
      questionId: questionVersions.questionId,
      version: questionVersions.version,
      slug: questions.internalSlug,
      lifecycle: questions.lifecycle,
      prompt: questionVersions.prompt,
      hasStimulus: sql<boolean>`${questionVersions.stimulus} IS NOT NULL`,
      questionType: questionVersions.questionType,
      difficulty: questionVersions.difficulty,
      section: skills.section,
      skillCode: skills.code,
      skillTitle: skills.title,
      generationTemplateKey: generationTemplates.templateKey,
      generationTemplateVersion: generationTemplates.version,
      generationProvider: generationRuns.provider,
      generationModel: generationRuns.model,
      generationPromptHash: generationRuns.promptHash,
      createdAt: questionVersions.createdAt,
    })
    .from(questionVersions)
    .innerJoin(questions, eq(questions.id, questionVersions.questionId))
    .innerJoin(skills, eq(skills.id, questionVersions.primarySkillId))
    .leftJoin(
      generationRuns,
      eq(generationRuns.id, questionVersions.generationRunId),
    )
    .leftJoin(
      generationTemplates,
      eq(generationTemplates.id, generationRuns.templateId),
    )
    .where(
      and(
        not(ilike(questions.internalSlug, "e2e-%")),
        filters.scope === "HISTORY"
          ? undefined
          : sql`${questionVersions.version} = (
              SELECT max(latest_version.version)
              FROM question_versions AS latest_version
              WHERE latest_version.question_id = ${questionVersions.questionId}
            )`,
        filters.query
          ? or(
              ilike(questionVersions.prompt, `%${filters.query}%`),
              ilike(questions.internalSlug, `%${filters.query}%`),
              ilike(skills.title, `%${filters.query}%`),
            )
          : undefined,
        filters.difficulty
          ? eq(questionVersions.difficulty, filters.difficulty)
          : undefined,
        filters.questionType
          ? eq(questionVersions.questionType, filters.questionType)
          : undefined,
        filters.section ? eq(skills.section, filters.section) : undefined,
        filters.skillCode ? eq(skills.code, filters.skillCode) : undefined,
      ),
    )
    .orderBy(desc(questionVersions.createdAt), desc(questionVersions.version))
    .limit(
      filters.sampleMode ? 5_000 : filters.scope === "HISTORY" ? 500 : 200,
    );

  const versionIds = rows.map((row) => row.versionId);
  const [
    decisionRows,
    validationRows,
    sourceRows,
    learnerReportRows,
    skillRows,
    coverageRows,
    verifiedSpecifications,
  ] = await Promise.all([
    versionIds.length
      ? database
          .select({
            questionVersionId: reviewDecisions.questionVersionId,
            decision: reviewDecisions.decision,
            decidedAt: reviewDecisions.decidedAt,
          })
          .from(reviewDecisions)
          .where(
            and(
              inArray(reviewDecisions.questionVersionId, versionIds),
              includeSyntheticEvidence
                ? undefined
                : eq(reviewDecisions.synthetic, false),
            ),
          )
          .orderBy(desc(reviewDecisions.decidedAt))
      : [],
    versionIds.length
      ? database
          .select({
            questionVersionId: validationRuns.questionVersionId,
            key: validatorRules.key,
            outcome: validationRuns.outcome,
            executedAt: validationRuns.executedAt,
          })
          .from(validationRuns)
          .innerJoin(
            validatorRules,
            eq(validatorRules.id, validationRuns.validatorRuleId),
          )
          .where(
            and(
              inArray(validationRuns.questionVersionId, versionIds),
              eq(validatorRules.active, true),
              includeSyntheticEvidence
                ? undefined
                : eq(validationRuns.synthetic, false),
            ),
          )
          .orderBy(desc(validationRuns.executedAt))
      : [],
    versionIds.length
      ? database
          .select({
            questionVersionId: questionVersionSources.questionVersionId,
          })
          .from(questionVersionSources)
          .where(inArray(questionVersionSources.questionVersionId, versionIds))
      : [],
    versionIds.length
      ? database
          .select({
            id: learnerQuestionReports.id,
            questionVersionId: learnerQuestionReports.questionVersionId,
          })
          .from(learnerQuestionReports)
          .where(inArray(learnerQuestionReports.questionVersionId, versionIds))
      : [],
    database
      .select({
        code: skills.code,
        title: skills.title,
        section: skills.section,
      })
      .from(skills)
      .where(
        and(
          eq(skills.active, true),
          filters.section ? eq(skills.section, filters.section) : undefined,
        ),
      )
      .orderBy(skills.title),
    database.execute<{
      skill_id: string;
      skill_code: string;
      skill_title: string;
      section: TeasExamSection;
      candidate_families: number;
      published_families: number;
      published_formats: string[];
    }>(sql`
      WITH leaf_skills AS (
        SELECT skill.id, skill.code, skill.title, skill.section
        FROM skills AS skill
        WHERE skill.active = true
          ${filters.section ? sql`AND skill.section = ${filters.section}` : sql``}
          AND NOT EXISTS (
            SELECT 1
            FROM skills AS child
            WHERE child.parent_skill_id = skill.id
              AND child.active = true
          )
      ), candidate_counts AS (
        SELECT version.primary_skill_id AS skill_id,
               count(DISTINCT version.question_id)::int AS candidate_families
        FROM question_versions AS version
        INNER JOIN questions AS question ON question.id = version.question_id
        INNER JOIN leaf_skills AS leaf
          ON leaf.id = version.primary_skill_id AND leaf.section = question.section
        WHERE question.internal_slug NOT LIKE 'e2e-%'
        GROUP BY version.primary_skill_id
      ), published_counts AS (
        SELECT version.primary_skill_id AS skill_id,
               count(DISTINCT publication.question_id)::int AS published_families,
               array_agg(DISTINCT version.question_type::text) AS published_formats
        FROM question_publications AS publication
        INNER JOIN question_versions AS version
          ON version.id = publication.question_version_id
        INNER JOIN questions AS question ON question.id = publication.question_id
        INNER JOIN leaf_skills AS leaf
          ON leaf.id = version.primary_skill_id AND leaf.section = question.section
        WHERE publication.retired_at IS NULL
          AND question.lifecycle = 'ACTIVE'
          AND publication.published_by <> 'e2e-fixture-reviewer'
          AND (
            SELECT genuine_decision.decision
            FROM review_decisions AS genuine_decision
            WHERE genuine_decision.question_version_id = publication.question_version_id
              AND genuine_decision.synthetic = false
            ORDER BY genuine_decision.decided_at DESC, genuine_decision.id DESC
            LIMIT 1
          ) = 'APPROVED'::review_decision
          AND question.internal_slug NOT LIKE 'e2e-%'
        GROUP BY version.primary_skill_id
      )
      SELECT leaf.id AS skill_id,
             leaf.code AS skill_code,
             leaf.title AS skill_title,
             leaf.section,
             coalesce(candidate.candidate_families, 0)::int AS candidate_families,
             coalesce(published.published_families, 0)::int AS published_families,
             coalesce(published.published_formats, ARRAY[]::text[]) AS published_formats
      FROM leaf_skills AS leaf
      LEFT JOIN candidate_counts AS candidate ON candidate.skill_id = leaf.id
      LEFT JOIN published_counts AS published ON published.skill_id = leaf.id
      ORDER BY coalesce(published.published_families, 0),
               coalesce(candidate.candidate_families, 0), leaf.title
    `),
    database
      .select({
        section: examSpecifications.section,
        totalQuestions: examSpecifications.totalQuestions,
      })
      .from(examSpecifications)
      .where(
        and(
          filters.section
            ? eq(examSpecifications.section, filters.section)
            : undefined,
          eq(
            examSpecifications.examName,
            TEAS7_SECTION_BLUEPRINTS.MATH.examName,
          ),
          eq(
            examSpecifications.examVersion,
            TEAS7_SECTION_BLUEPRINTS.MATH.examVersion,
          ),
          eq(examSpecifications.verificationStatus, "VERIFIED"),
        ),
      ),
  ]);

  const latestDecision = new Map<string, (typeof decisionRows)[number]>();
  for (const decision of decisionRows) {
    if (!latestDecision.has(decision.questionVersionId)) {
      latestDecision.set(decision.questionVersionId, decision);
    }
  }

  const latestValidationByVersion = new Map<string, Map<string, string>>();
  for (const validation of validationRows) {
    const byKey =
      latestValidationByVersion.get(validation.questionVersionId) ?? new Map();
    if (!byKey.has(validation.key))
      byKey.set(validation.key, validation.outcome);
    latestValidationByVersion.set(validation.questionVersionId, byKey);
  }

  const provenanceCount = new Map<string, number>();
  for (const source of sourceRows) {
    provenanceCount.set(
      source.questionVersionId,
      (provenanceCount.get(source.questionVersionId) ?? 0) + 1,
    );
  }

  const learnerReportCount = new Map<string, number>();
  for (const report of learnerReportRows) {
    learnerReportCount.set(
      report.questionVersionId,
      (learnerReportCount.get(report.questionVersionId) ?? 0) + 1,
    );
  }

  const filteredItems = rows
    .map((row) => {
      const decision =
        latestDecision.get(row.versionId)?.decision ?? "UNREVIEWED";
      const passingValidatorCount = [
        ...(latestValidationByVersion.get(row.versionId)?.values() ?? []),
      ].filter((outcome) => outcome === "PASS").length;
      const passingReviewerValidatorCount = REVIEWER_QUALITY_VALIDATORS.filter(
        (key) =>
          latestValidationByVersion.get(row.versionId)?.get(key) === "PASS",
      ).length;

      return {
        ...row,
        createdAt: row.createdAt.toISOString(),
        latestDecision: decision,
        passingValidatorCount,
        requiredValidatorCount: REQUIRED_PUBLICATION_VALIDATORS.length,
        passingReviewerValidatorCount,
        reviewerValidatorCount: REVIEWER_QUALITY_VALIDATORS.length,
        provenanceCount: provenanceCount.get(row.versionId) ?? 0,
        learnerReportCount: learnerReportCount.get(row.versionId) ?? 0,
      };
    })
    .filter(
      (row) =>
        (!filters.reviewStatus ||
          row.latestDecision === filters.reviewStatus) &&
        (!filters.validationStatus ||
          row.passingReviewerValidatorCount < row.reviewerValidatorCount),
    );
  const qualitySample =
    filters.sampleMode === "DETERMINISTIC_QUALITY_SAMPLE"
      ? buildDeterministicQualitySample(filteredItems)
      : null;
  const items = qualitySample
    ? qualitySample.items
    : filters.sampleMode === "DETERMINISTIC_UNREVIEWED"
      ? selectDeterministicReviewSample(filteredItems)
      : filteredItems;
  const verifiedTargets = new Map(
    verifiedSpecifications.map((specification) => [
      specification.section,
      specification.totalQuestions,
    ]),
  );
  const coverageSections = Object.values(TEAS7_SECTION_BLUEPRINTS)
    .filter(({ section }) => !filters.section || filters.section === section)
    .map(({ section, shortLabel, totalQuestions }) => {
      const rows = coverageRows.rows.filter((row) => row.section === section);
      return {
        section,
        label: shortLabel,
        publishedFamilies: rows.reduce(
          (total, row) => total + row.published_families,
          0,
        ),
        questionTarget: verifiedTargets.get(section) ?? totalQuestions,
        skillsWithoutPublishedItems: rows.filter(
          (row) => row.published_families === 0,
        ).length,
      };
    });
  const coverageSection = filters.section ?? "MATH";

  return {
    items,
    skills: skillRows,
    canSyncBank: reviewer.role === "ADMIN" || canUseLocalBankSync(reviewer),
    bankCoverage: {
      sections: coverageSections,
      rows: coverageRows.rows
        .filter((row) => row.section === coverageSection)
        .map((row) => ({
          skillId: row.skill_id,
          skillCode: row.skill_code,
          skillTitle: row.skill_title,
          candidateFamilies: row.candidate_families,
          publishedFamilies: row.published_families,
          publishedFormats: row.published_formats,
        })),
    },
    samplingReport: qualitySample
      ? {
          populationSize: qualitySample.populationSize,
          templateCount: qualitySample.templateCount,
          templateAnchorCount: qualitySample.templateAnchorCount,
          hashEligiblePopulationSize: qualitySample.hashEligiblePopulationSize,
          detectionSampleSize: qualitySample.detectionSampleSize,
          targetConfidence: qualitySample.targetConfidence,
          assumedDefectRate: qualitySample.assumedDefectRate,
          modeledDetectionProbability:
            qualitySample.modeledDetectionProbability,
          riskTemplateCount: qualitySample.riskTemplateCount,
          riskSupplementCount: qualitySample.riskSupplementCount,
          missingHashCount: qualitySample.missingHashCount,
          riskVersionIds: qualitySample.riskVersionIds,
        }
      : null,
    summary: {
      total: items.length,
      unreviewed: items.filter((item) => item.latestDecision === "UNREVIEWED")
        .length,
      needsRevision: items.filter(
        (item) => item.latestDecision === "NEEDS_REVISION",
      ).length,
      approved: items.filter((item) => item.latestDecision === "APPROVED")
        .length,
      humanChecksNeeded: items.filter(
        (item) =>
          item.passingReviewerValidatorCount < item.reviewerValidatorCount,
      ).length,
      learnerReports: items.reduce(
        (total, item) => total + item.learnerReportCount,
        0,
      ),
    },
  };
}

export async function getQuestionReviewDetail(versionId: string) {
  await connection();
  await requireReviewer();
  const database = getDatabase();
  const includeSyntheticEvidence = getServerEnvironment().APP_ENV === "test";

  const [question] = await database
    .select({
      versionId: questionVersions.id,
      questionId: questionVersions.questionId,
      version: questionVersions.version,
      slug: questions.internalSlug,
      lifecycle: questions.lifecycle,
      prompt: questionVersions.prompt,
      stimulus: questionVersions.stimulus,
      choices: questionVersions.choices,
      answerSpec: questionVersions.answerSpec,
      explanation: questionVersions.explanation,
      distractorRationales: questionVersions.distractorRationales,
      verificationSpec: questionVersions.verificationSpec,
      skillCode: skills.code,
      skillTitle: skills.title,
      primarySkillId: questionVersions.primarySkillId,
      learningObjective: questionVersions.learningObjective,
      difficulty: questionVersions.difficulty,
      difficultyRationale: questionVersions.difficultyRationale,
      estimatedSeconds: questionVersions.estimatedSeconds,
      calculatorPolicy: questionVersions.calculatorPolicy,
      commonMisconceptions: questionVersions.commonMisconceptions,
      misconceptionRules: questionVersions.misconceptionRules,
      tutorGuidance: questionVersions.tutorGuidance,
      questionType: questionVersions.questionType,
      authoringMode: questionVersions.authoringMode,
      authorId: questionVersions.authorId,
      generationRunId: questionVersions.generationRunId,
      generationProvider: generationRuns.provider,
      generationModel: generationRuns.model,
      generationPromptHash: generationRuns.promptHash,
      generationTemplateKey: generationTemplates.templateKey,
      generationTemplateVersion: generationTemplates.version,
      provenanceSummary: questionVersions.provenanceSummary,
      createdAt: questionVersions.createdAt,
    })
    .from(questionVersions)
    .innerJoin(questions, eq(questions.id, questionVersions.questionId))
    .innerJoin(skills, eq(skills.id, questionVersions.primarySkillId))
    .leftJoin(
      generationRuns,
      eq(generationRuns.id, questionVersions.generationRunId),
    )
    .leftJoin(
      generationTemplates,
      eq(generationTemplates.id, generationRuns.templateId),
    )
    .where(eq(questionVersions.id, versionId))
    .limit(1);

  if (!question) return undefined;

  const [
    sources,
    validations,
    decisions,
    feedback,
    versions,
    publications,
    learnerReports,
    approvedTemplates,
    regenerationRuns,
    activeReviewerValidatorRows,
    reviewNavigationRows,
  ] = await Promise.all([
    database
      .select({
        id: sourceArtifacts.id,
        title: sourceArtifacts.title,
        publisher: sourceArtifacts.publisher,
        canonicalUrl: sourceArtifacts.canonicalUrl,
        decision: sourceArtifacts.decision,
        allowModelInput: sourceArtifacts.allowModelInput,
        relationship: questionVersionSources.relationship,
        transformationNotes: questionVersionSources.transformationNotes,
      })
      .from(questionVersionSources)
      .innerJoin(
        sourceArtifacts,
        eq(sourceArtifacts.id, questionVersionSources.sourceArtifactId),
      )
      .where(eq(questionVersionSources.questionVersionId, versionId)),
    database
      .select({
        id: validationRuns.id,
        key: validatorRules.key,
        version: validatorRules.version,
        active: validatorRules.active,
        blocksPublication: validatorRules.blocksPublication,
        outcome: validationRuns.outcome,
        failureCode: validationRuns.failureCode,
        evidence: validationRuns.evidence,
        synthetic: validationRuns.synthetic,
        executedAt: validationRuns.executedAt,
      })
      .from(validationRuns)
      .innerJoin(
        validatorRules,
        eq(validatorRules.id, validationRuns.validatorRuleId),
      )
      .where(eq(validationRuns.questionVersionId, versionId))
      .orderBy(desc(validationRuns.executedAt)),
    database
      .select()
      .from(reviewDecisions)
      .where(eq(reviewDecisions.questionVersionId, versionId))
      .orderBy(desc(reviewDecisions.decidedAt)),
    database
      .select()
      .from(reviewerFeedback)
      .where(eq(reviewerFeedback.questionVersionId, versionId))
      .orderBy(desc(reviewerFeedback.createdAt)),
    database
      .select({
        id: questionVersions.id,
        version: questionVersions.version,
        createdAt: questionVersions.createdAt,
      })
      .from(questionVersions)
      .where(eq(questionVersions.questionId, question.questionId))
      .orderBy(desc(questionVersions.version)),
    database
      .select()
      .from(questionPublications)
      .where(eq(questionPublications.questionId, question.questionId))
      .orderBy(desc(questionPublications.publishedAt)),
    database
      .select({
        id: learnerQuestionReports.id,
        attemptId: learnerQuestionReports.attemptId,
        category: learnerQuestionReports.category,
        details: learnerQuestionReports.details,
        learnerName: learnerProfiles.displayName,
        createdAt: learnerQuestionReports.createdAt,
      })
      .from(learnerQuestionReports)
      .innerJoin(
        learnerProfiles,
        eq(learnerProfiles.id, learnerQuestionReports.learnerId),
      )
      .where(eq(learnerQuestionReports.questionVersionId, versionId))
      .orderBy(desc(learnerQuestionReports.createdAt)),
    database
      .select({
        id: generationTemplates.id,
        templateKey: generationTemplates.templateKey,
        version: generationTemplates.version,
        difficulty: generationTemplates.difficulty,
      })
      .from(generationTemplates)
      .where(
        and(
          eq(generationTemplates.status, "APPROVED"),
          eq(generationTemplates.targetSkillId, question.primarySkillId),
          eq(generationTemplates.questionType, question.questionType),
        ),
      )
      .orderBy(desc(generationTemplates.version)),
    database
      .select({
        id: generationRuns.id,
        requestKind: generationRuns.requestKind,
        status: generationRuns.status,
        provider: generationRuns.provider,
        model: generationRuns.model,
        maxCostMicros: generationRuns.maxCostMicros,
        failureCode: generationRuns.failureCode,
        cancelledBy: generationRuns.cancelledBy,
        cancellationReason: generationRuns.cancellationReason,
        startedAt: generationRuns.startedAt,
        completedAt: generationRuns.completedAt,
      })
      .from(generationRuns)
      .where(eq(generationRuns.sourceQuestionVersionId, versionId))
      .orderBy(desc(generationRuns.startedAt)),
    database
      .select({
        key: validatorRules.key,
        version: validatorRules.version,
        description: validatorRules.description,
      })
      .from(validatorRules)
      .where(
        and(
          eq(validatorRules.active, true),
          inArray(validatorRules.key, [...REVIEWER_QUALITY_VALIDATORS]),
        ),
      )
      .orderBy(validatorRules.key, desc(validatorRules.version)),
    database.execute<{
      version_id: string;
      version: number;
      slug: string;
      skill_title: string;
      latest_decision:
        "UNREVIEWED" | "APPROVED" | "NEEDS_REVISION" | "REJECTED";
      passing_reviewer_validators: number;
    }>(sql`
      WITH latest_versions AS (
        SELECT DISTINCT ON (version.question_id)
               version.id AS version_id,
               version.question_id,
               version.version,
               version.primary_skill_id
          FROM question_versions AS version
         ORDER BY version.question_id, version.version DESC, version.created_at DESC
      ), latest_decisions AS (
        SELECT DISTINCT ON (decision.question_version_id)
               decision.question_version_id,
               decision.decision
         FROM review_decisions AS decision
         WHERE ${includeSyntheticEvidence} OR decision.synthetic = false
         ORDER BY decision.question_version_id, decision.decided_at DESC, decision.id DESC
      ), latest_reviewer_runs AS (
        SELECT DISTINCT ON (run.question_version_id, rule.key)
               run.question_version_id,
               rule.key,
               run.outcome
          FROM validation_runs AS run
          INNER JOIN validator_rules AS rule ON rule.id = run.validator_rule_id
         WHERE rule.active = true
           AND (${includeSyntheticEvidence} OR run.synthetic = false)
           AND rule.key IN (
             'difficulty-calibration',
             'reading-level',
             'calculator-policy',
             'explanation-consistency',
             'accessibility',
             'topic-alignment',
             'originality'
           )
         ORDER BY run.question_version_id, rule.key, run.executed_at DESC, run.id DESC
      ), reviewer_passes AS (
        SELECT run.question_version_id,
               count(*) FILTER (WHERE run.outcome = 'PASS')::int AS passing_reviewer_validators
          FROM latest_reviewer_runs AS run
         GROUP BY run.question_version_id
      )
      SELECT latest.version_id,
             latest.version,
             question.internal_slug AS slug,
             skill.title AS skill_title,
             coalesce(decision.decision::text, 'UNREVIEWED') AS latest_decision,
             coalesce(reviewer.passing_reviewer_validators, 0)::int AS passing_reviewer_validators
        FROM latest_versions AS latest
        INNER JOIN questions AS question ON question.id = latest.question_id
        INNER JOIN skills AS skill ON skill.id = latest.primary_skill_id
        LEFT JOIN latest_decisions AS decision
          ON decision.question_version_id = latest.version_id
        LEFT JOIN reviewer_passes AS reviewer
          ON reviewer.question_version_id = latest.version_id
       WHERE question.section = 'MATH'
         AND question.internal_slug NOT LIKE 'e2e-%'
       ORDER BY CASE coalesce(decision.decision::text, 'UNREVIEWED')
                  WHEN 'UNREVIEWED' THEN 0
                  WHEN 'NEEDS_REVISION' THEN 1
                  WHEN 'REJECTED' THEN 2
                  ELSE 3
                END,
                skill.title,
                question.internal_slug
    `),
  ]);

  const latestActiveRuleByKey = new Map<
    string,
    (typeof activeReviewerValidatorRows)[number]
  >();
  for (const rule of activeReviewerValidatorRows) {
    if (!latestActiveRuleByKey.has(rule.key)) {
      latestActiveRuleByKey.set(rule.key, rule);
    }
  }
  const activeReviewerValidators = REVIEWER_QUALITY_VALIDATORS.flatMap(
    (key) => {
      const rule = latestActiveRuleByKey.get(key);
      return rule ? [rule] : [];
    },
  );

  const learnerReportEvents = learnerReports.length
    ? await database
        .select()
        .from(learnerQuestionReportEvents)
        .where(
          inArray(
            learnerQuestionReportEvents.reportId,
            learnerReports.map((report) => report.id),
          ),
        )
        .orderBy(
          desc(learnerQuestionReportEvents.createdAt),
          desc(learnerQuestionReportEvents.id),
        )
    : [];
  const eventsByReport = new Map<
    string,
    (typeof learnerReportEvents)[number][]
  >();
  for (const event of learnerReportEvents) {
    const events = eventsByReport.get(event.reportId) ?? [];
    events.push(event);
    eventsByReport.set(event.reportId, events);
  }

  const latestValidationByKey: Record<
    string,
    "PASS" | "FAIL" | "WARNING" | "ERROR"
  > = {};
  const publicationValidations = includeSyntheticEvidence
    ? validations
    : validations.filter((validation) => !validation.synthetic);
  const publicationDecisions = includeSyntheticEvidence
    ? decisions
    : decisions.filter((decision) => !decision.synthetic);
  for (const validation of publicationValidations) {
    if (validation.active && !(validation.key in latestValidationByKey)) {
      latestValidationByKey[validation.key] = validation.outcome;
    }
  }

  const publicationGate = evaluatePublicationGate({
    lifecycle: question.lifecycle,
    provenanceCount: sources.length,
    latestReviewDecision: publicationDecisions[0]?.decision,
    latestValidationByKey,
  });
  const publicationReadiness = evaluatePublicationGate({
    lifecycle: "ACTIVE",
    provenanceCount: sources.length,
    latestReviewDecision: publicationDecisions[0]?.decision,
    latestValidationByKey,
  });
  const serializedPublications = publications.map((item) => ({
    ...item,
    publishedAt: item.publishedAt.toISOString(),
    retiredAt: item.retiredAt?.toISOString() ?? null,
  }));
  const navigationItems = reviewNavigationRows.rows.map((item) => ({
    versionId: item.version_id,
    version: item.version,
    slug: item.slug,
    skillTitle: item.skill_title,
    latestDecision: item.latest_decision,
    passingReviewerValidators: item.passing_reviewer_validators,
  }));
  const nextUnreviewed = navigationItems.find(
    (item) =>
      item.versionId !== versionId && item.latestDecision === "UNREVIEWED",
  );
  const nextNeedsRevision = navigationItems.find(
    (item) =>
      item.versionId !== versionId && item.latestDecision === "NEEDS_REVISION",
  );
  const nextReviewerValidation = navigationItems.find(
    (item) =>
      item.versionId !== versionId &&
      item.passingReviewerValidators < REVIEWER_QUALITY_VALIDATORS.length,
  );

  return {
    ...question,
    createdAt: question.createdAt.toISOString(),
    sources,
    validations: validations.map((item) => ({
      ...item,
      executedAt: item.executedAt.toISOString(),
    })),
    decisions: decisions.map((item) => ({
      ...item,
      decidedAt: item.decidedAt.toISOString(),
    })),
    feedback: feedback.map((item) => ({
      ...item,
      createdAt: item.createdAt.toISOString(),
      updatedAt: item.updatedAt.toISOString(),
      resolvedAt: item.resolvedAt?.toISOString() ?? null,
    })),
    learnerReports: learnerReports.map((report) => {
      const events = eventsByReport.get(report.id) ?? [];
      return {
        ...report,
        createdAt: report.createdAt.toISOString(),
        currentStatus: events[0]?.status ?? ("OPEN" as const),
        events: events.map((event) => ({
          ...event,
          createdAt: event.createdAt.toISOString(),
        })),
      };
    }),
    versions: versions.map((item) => ({
      ...item,
      createdAt: item.createdAt.toISOString(),
    })),
    publications: serializedPublications,
    currentPublication:
      serializedPublications.find((item) => item.retiredAt === null) ?? null,
    approvedTemplates,
    activeReviewerValidators,
    regenerationRuns: regenerationRuns.map((run) => ({
      ...run,
      startedAt: run.startedAt.toISOString(),
      completedAt: run.completedAt?.toISOString() ?? null,
    })),
    publicationGate,
    publicationReadiness,
    reviewNavigation: {
      total: navigationItems.length,
      reviewed: navigationItems.filter(
        (item) => item.latestDecision !== "UNREVIEWED",
      ).length,
      unreviewed: navigationItems.filter(
        (item) => item.latestDecision === "UNREVIEWED",
      ).length,
      needsRevision: navigationItems.filter(
        (item) => item.latestDecision === "NEEDS_REVISION",
      ).length,
      humanValidationComplete: navigationItems.filter(
        (item) =>
          item.passingReviewerValidators === REVIEWER_QUALITY_VALIDATORS.length,
      ).length,
      currentIsLatest: versions[0]?.id === versionId,
      latestFamilyVersion: versions[0] ?? null,
      nextUnreviewed: nextUnreviewed ?? null,
      nextNeedsRevision: nextNeedsRevision ?? null,
      nextReviewerValidation: nextReviewerValidation ?? null,
    },
  };
}

export async function getFeedbackOverview(filters: FeedbackOverviewFilters) {
  await connection();
  await requireReviewer();
  const database = getDatabase();

  const [reviewerRows, learnerRows, proposalRows, templateRows] =
    await Promise.all([
      database
        .select({
          id: reviewerFeedback.id,
          questionVersionId: reviewerFeedback.questionVersionId,
          category: reviewerFeedback.category,
          details: reviewerFeedback.feedback,
          recurringIssueCode: reviewerFeedback.recurringIssueCode,
          status: reviewerFeedback.status,
          createdAt: reviewerFeedback.createdAt,
          slug: questions.internalSlug,
          prompt: questionVersions.prompt,
          skillTitle: skills.title,
        })
        .from(reviewerFeedback)
        .innerJoin(
          questionVersions,
          eq(questionVersions.id, reviewerFeedback.questionVersionId),
        )
        .innerJoin(questions, eq(questions.id, questionVersions.questionId))
        .innerJoin(skills, eq(skills.id, questionVersions.primarySkillId))
        .orderBy(desc(reviewerFeedback.createdAt))
        .limit(200),
      database
        .select({
          id: learnerQuestionReports.id,
          questionVersionId: learnerQuestionReports.questionVersionId,
          category: learnerQuestionReports.category,
          details: learnerQuestionReports.details,
          createdAt: learnerQuestionReports.createdAt,
          slug: questions.internalSlug,
          prompt: questionVersions.prompt,
          skillTitle: skills.title,
        })
        .from(learnerQuestionReports)
        .innerJoin(
          questionVersions,
          eq(questionVersions.id, learnerQuestionReports.questionVersionId),
        )
        .innerJoin(questions, eq(questions.id, questionVersions.questionId))
        .innerJoin(skills, eq(skills.id, questionVersions.primarySkillId))
        .orderBy(desc(learnerQuestionReports.createdAt))
        .limit(200),
      database
        .select({
          id: improvementProposals.id,
          patternKey: improvementProposals.patternKey,
          category: improvementProposals.category,
          target: improvementProposals.target,
          title: improvementProposals.title,
          problemSummary: improvementProposals.problemSummary,
          proposedChange: improvementProposals.proposedChange,
          regressionPlan: improvementProposals.regressionPlan,
          createdBy: improvementProposals.createdBy,
          createdAt: improvementProposals.createdAt,
        })
        .from(improvementProposals)
        .orderBy(desc(improvementProposals.createdAt))
        .limit(100),
      database
        .select({
          id: generationTemplates.id,
          templateKey: generationTemplates.templateKey,
          version: generationTemplates.version,
          status: generationTemplates.status,
          skillTitle: skills.title,
          questionType: generationTemplates.questionType,
          difficulty: generationTemplates.difficulty,
          instructions: generationTemplates.instructions,
          parameterConstraints: generationTemplates.parameterConstraints,
          prohibitedPatterns: generationTemplates.prohibitedPatterns,
          validatorContract: generationTemplates.validatorContract,
        })
        .from(generationTemplates)
        .innerJoin(skills, eq(skills.id, generationTemplates.targetSkillId))
        .orderBy(
          generationTemplates.templateKey,
          desc(generationTemplates.version),
        ),
    ]);

  const proposalIds = proposalRows.map((proposal) => proposal.id);
  const [
    proposalEvidenceRows,
    proposalDecisionRows,
    proposalImplementationRows,
  ] = proposalIds.length
    ? await Promise.all([
        database
          .select({
            id: improvementProposalEvidence.id,
            proposalId: improvementProposalEvidence.proposalId,
            evidenceKey: improvementProposalEvidence.evidenceKey,
            source: improvementProposalEvidence.sourceKind,
            questionVersionId: improvementProposalEvidence.questionVersionId,
            details: improvementProposalEvidence.detailsSnapshot,
          })
          .from(improvementProposalEvidence)
          .where(inArray(improvementProposalEvidence.proposalId, proposalIds))
          .orderBy(improvementProposalEvidence.evidenceKey)
          .limit(2_000),
        database
          .select({
            proposalId: improvementProposalDecisions.proposalId,
            decision: improvementProposalDecisions.decision,
            notes: improvementProposalDecisions.notes,
            decidedBy: improvementProposalDecisions.decidedBy,
            decidedAt: improvementProposalDecisions.decidedAt,
          })
          .from(improvementProposalDecisions)
          .where(inArray(improvementProposalDecisions.proposalId, proposalIds)),
        database
          .select({
            id: improvementTemplateImplementations.id,
            proposalId: improvementTemplateImplementations.proposalId,
            baseTemplateId: improvementTemplateImplementations.baseTemplateId,
            resultTemplateId:
              improvementTemplateImplementations.resultTemplateId,
            implementationSummary:
              improvementTemplateImplementations.implementationSummary,
            regressionEvidence:
              improvementTemplateImplementations.regressionEvidence,
            implementedBy: improvementTemplateImplementations.implementedBy,
            createdAt: improvementTemplateImplementations.createdAt,
          })
          .from(improvementTemplateImplementations)
          .where(
            inArray(improvementTemplateImplementations.proposalId, proposalIds),
          ),
      ])
    : [[], [], []];

  const learnerEvents = learnerRows.length
    ? await database
        .select({
          reportId: learnerQuestionReportEvents.reportId,
          status: learnerQuestionReportEvents.status,
          createdAt: learnerQuestionReportEvents.createdAt,
          id: learnerQuestionReportEvents.id,
        })
        .from(learnerQuestionReportEvents)
        .where(
          inArray(
            learnerQuestionReportEvents.reportId,
            learnerRows.map((row) => row.id),
          ),
        )
        .orderBy(
          desc(learnerQuestionReportEvents.createdAt),
          desc(learnerQuestionReportEvents.id),
        )
    : [];
  const latestLearnerStatus = new Map<
    string,
    (typeof learnerEvents)[number]["status"]
  >();
  for (const event of learnerEvents) {
    if (!latestLearnerStatus.has(event.reportId)) {
      latestLearnerStatus.set(event.reportId, event.status);
    }
  }

  const allItems = [
    ...reviewerRows.map((row) => ({ ...row, source: "REVIEWER" as const })),
    ...learnerRows.map((row) => ({
      ...row,
      source: "LEARNER" as const,
      status: latestLearnerStatus.get(row.id) ?? ("OPEN" as const),
      recurringIssueCode: null,
    })),
  ].sort((left, right) => right.createdAt.getTime() - left.createdAt.getTime());

  const normalizedQuery = filters.query?.toLocaleLowerCase("en-US");
  const items = allItems.filter(
    (item) =>
      (!filters.source || item.source === filters.source) &&
      (!filters.category || item.category === filters.category) &&
      (!filters.status || item.status === filters.status) &&
      (!normalizedQuery ||
        [
          item.details,
          item.recurringIssueCode,
          item.slug,
          item.prompt,
          item.skillTitle,
        ].some((value) =>
          value?.toLocaleLowerCase("en-US").includes(normalizedQuery),
        )),
  );

  const patterns = new Map<
    string,
    {
      key: string;
      category: (typeof items)[number]["category"];
      count: number;
      openCount: number;
      learnerCount: number;
      reviewerCount: number;
    }
  >();
  for (const item of items) {
    const key = item.recurringIssueCode || item.category;
    const pattern = patterns.get(key) ?? {
      key,
      category: item.category,
      count: 0,
      openCount: 0,
      learnerCount: 0,
      reviewerCount: 0,
    };
    pattern.count += 1;
    if (item.status === "OPEN") pattern.openCount += 1;
    if (item.source === "LEARNER") pattern.learnerCount += 1;
    else pattern.reviewerCount += 1;
    patterns.set(key, pattern);
  }

  const evidenceByProposal = new Map<
    string,
    Array<{
      id: string;
      source: "LEARNER" | "REVIEWER";
      questionVersionId: string;
      details: string;
    }>
  >();
  for (const evidence of proposalEvidenceRows) {
    if (!["LEARNER", "REVIEWER"].includes(evidence.source)) continue;
    const normalized = {
      id: evidence.id,
      source: evidence.source as "LEARNER" | "REVIEWER",
      questionVersionId: evidence.questionVersionId,
      details: evidence.details,
    };
    evidenceByProposal.set(evidence.proposalId, [
      ...(evidenceByProposal.get(evidence.proposalId) ?? []),
      normalized,
    ]);
  }
  const decisionByProposal = new Map(
    proposalDecisionRows.map((decision) => [
      decision.proposalId,
      {
        ...decision,
        decidedAt: decision.decidedAt.toISOString(),
      },
    ]),
  );
  const templateById = new Map(
    templateRows.map((template) => [template.id, template]),
  );
  const implementationByProposal = new Map(
    proposalImplementationRows.map((implementation) => {
      const base = templateById.get(implementation.baseTemplateId);
      const result = templateById.get(implementation.resultTemplateId);
      return [
        implementation.proposalId,
        {
          ...implementation,
          createdAt: implementation.createdAt.toISOString(),
          baseTemplateKey: base?.templateKey ?? "Unknown template",
          baseVersion: base?.version ?? null,
          resultTemplateKey: result?.templateKey ?? "Unknown template",
          resultVersion: result?.version ?? null,
          resultStatus: result?.status ?? null,
        },
      ];
    }),
  );
  const latestTemplates = [...templateRows]
    .filter(
      (template, index, rows) =>
        template.status !== "RETIRED" &&
        rows.findIndex(
          (candidate) => candidate.templateKey === template.templateKey,
        ) === index,
    )
    .sort((left, right) => left.templateKey.localeCompare(right.templateKey));

  return {
    items: items.map((item) => ({
      ...item,
      createdAt: item.createdAt.toISOString(),
    })),
    patterns: [...patterns.values()].sort(
      (left, right) =>
        right.count - left.count || left.key.localeCompare(right.key),
    ),
    proposals: proposalRows.map((proposal) => ({
      ...proposal,
      createdAt: proposal.createdAt.toISOString(),
      evidence: evidenceByProposal.get(proposal.id) ?? [],
      decision: decisionByProposal.get(proposal.id) ?? null,
      implementation: implementationByProposal.get(proposal.id) ?? null,
    })),
    templates: latestTemplates,
    summary: {
      total: items.length,
      open: items.filter((item) => item.status === "OPEN").length,
      learner: items.filter((item) => item.source === "LEARNER").length,
      reviewer: items.filter((item) => item.source === "REVIEWER").length,
    },
  };
}
