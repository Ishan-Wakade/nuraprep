import { createHash, randomUUID } from "node:crypto";

import { config } from "dotenv";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

import {
  generationRuns,
  generationTemplates,
  questions,
  questionVersions,
  skills,
} from "../src/db/schema";
import {
  createProviderBlindSolver,
  verifyCandidateBlind,
  type BlindSolver,
} from "../src/lib/generation/blind-verifier";
import {
  generatedCandidateSchema,
  type GeneratedCandidate,
} from "../src/lib/generation/contracts";
import { parseJsonFromModelOutput } from "../src/lib/generation/providers/shared";
import {
  resolveFreeProviderChain,
  type FreeProviderEntry,
  type FreeProviderPreference,
} from "../src/lib/generation/providers/registry";
import {
  validateMisconceptionRules,
  validateQuestionContent,
} from "../src/lib/questions/validation";
import {
  TEAS7_SECTION_BLUEPRINTS,
  type TeasExamSection,
} from "../src/lib/taxonomy/teas7-sections";

config({ path: ".env.local", quiet: true });

type CliOptions = {
  section: TeasExamSection;
  skillCode?: string;
  count: number;
  provider: FreeProviderPreference;
  verifyBlind: boolean;
  dryRun: boolean;
  stageDrafts: boolean;
  confirmStageDrafts: boolean;
};

function parseArgs(argv: string[]): CliOptions {
  let section: TeasExamSection = "SCIENCE";
  let skillCode: string | undefined;
  let count = 2;
  let provider: FreeProviderPreference = "auto";
  let verifyBlind = false;
  let dryRun = false;
  let stageDrafts = false;
  let confirmStageDrafts = false;

  for (const arg of argv) {
    if (arg.startsWith("--section=")) {
      const value = arg.slice("--section=".length).toUpperCase();
      if (
        value === "MATH" ||
        value === "READING" ||
        value === "SCIENCE" ||
        value === "ENGLISH_LANGUAGE_USAGE"
      ) {
        section = value;
      } else {
        throw new Error(`Unsupported section: ${value}`);
      }
    } else if (arg.startsWith("--skill=")) {
      skillCode = arg.slice("--skill=".length).trim();
    } else if (arg.startsWith("--count=")) {
      const parsed = Number.parseInt(arg.slice("--count=".length), 10);
      if (!Number.isSafeInteger(parsed) || parsed < 1 || parsed > 25) {
        throw new Error("--count must be an integer between 1 and 25.");
      }
      count = parsed;
    } else if (arg.startsWith("--provider=")) {
      const value = arg.slice("--provider=".length);
      if (
        value === "auto" ||
        value === "gemini" ||
        value === "groq" ||
        value === "ollama"
      ) {
        provider = value;
      } else {
        throw new Error(`Unsupported provider: ${value}`);
      }
    } else if (arg === "--verify-blind") {
      verifyBlind = true;
    } else if (arg === "--dry-run") {
      dryRun = true;
    } else if (arg === "--stage-drafts") {
      stageDrafts = true;
    } else if (arg === "--confirm-stage-drafts") {
      confirmStageDrafts = true;
    }
  }

  return {
    section,
    skillCode,
    count,
    provider,
    verifyBlind,
    dryRun: dryRun || !stageDrafts,
    stageDrafts,
    confirmStageDrafts,
  };
}

async function generateSingleItem({
  providerChain,
  section,
  skillCode,
  skillTitle,
  learningObjective,
  calculatorAllowed,
}: {
  providerChain: FreeProviderEntry[];
  section: TeasExamSection;
  skillCode: string;
  skillTitle: string;
  learningObjective: string;
  calculatorAllowed: boolean;
}): Promise<{
  candidate: GeneratedCandidate;
  provider: string;
  model: string;
}> {
  const systemPrompt = [
    "Author ONE original ATI TEAS Version 7 practice question in NuraPrep GeneratedCandidate JSON format.",
    "Do NOT copy or imitate third-party questions.",
    "Include content (questionType, prompt, optional stimulus, choices, answerSpec, explanation, distractorRationales),",
    "verificationSpec (or null? wait: supply valid numeric_result or choice_equivalence or data_result verificationSpec if Math, else a simple placeholder? Wait: NuraPrep schemas validate MathVerificationSpec — for non-Math single_choice use a valid numeric_result expression [1, 1, 'add'] or supply exact content).",
    "Return ONLY valid JSON.",
  ].join(" ");

  const userPrompt = JSON.stringify({
    section,
    skillCode,
    skillTitle,
    learningObjective,
    calculatorPolicy: calculatorAllowed ? "ALLOWED" : "NOT_ALLOWED",
    preferredQuestionType: "SINGLE_CHOICE",
    stimulusGuidance:
      section === "READING"
        ? "Include a short original 2-paragraph passage stimulus with highlightedSpans whose quote appears verbatim."
        : section === "ENGLISH_LANGUAGE_USAGE"
          ? "Include an inline_text_edit stimulus with contextBefore, underlinedSpan, and contextAfter."
          : section === "SCIENCE"
            ? "Include a diagram_figure or table stimulus when helpful."
            : "Include clear numeric or tabular reasoning.",
    sourceQuestionTextProvided: false,
  });

  let lastError: unknown;
  for (const client of providerChain) {
    try {
      const completion = await client.completeJson({
        systemPrompt,
        userPrompt,
      });
      const raw = parseJsonFromModelOutput(completion.text);
      const parsed = generatedCandidateSchema.safeParse(raw);
      if (!parsed.success) {
        throw new Error(
          `CANDIDATE_SCHEMA_INVALID:${parsed.error.issues[0]?.message ?? "unknown"}`,
        );
      }
      return {
        candidate: parsed.data,
        provider: client.provider,
        model: client.model,
      };
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error
    ? lastError
    : new Error("ALL_FREE_PROVIDERS_FAILED");
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const blueprint = TEAS7_SECTION_BLUEPRINTS[options.section];
  const targetSkills = options.skillCode
    ? blueprint.skills.filter((skill) => skill.code === options.skillCode)
    : blueprint.skills;

  if (targetSkills.length === 0) {
    throw new Error(
      `No matching leaf skill in ${options.section} for ${options.skillCode}`,
    );
  }

  const providerChain = resolveFreeProviderChain(options.provider);
  const solvers: BlindSolver[] = options.verifyBlind
    ? providerChain.map((entry) => createProviderBlindSolver(entry))
    : [];

  const accepted: Array<{
    skillCode: string;
    provider: string;
    model: string;
    candidate: GeneratedCandidate;
    blindAgreementCount: number;
    blindSolverCount: number;
  }> = [];
  const rejected: Array<{ skillCode: string; reasons: string[] }> = [];

  for (let index = 0; index < options.count; index += 1) {
    const skill = targetSkills[index % targetSkills.length]!;
    try {
      const generated = await generateSingleItem({
        providerChain,
        section: options.section,
        skillCode: skill.code,
        skillTitle: skill.title,
        learningObjective: skill.learningObjective,
        calculatorAllowed: blueprint.calculatorAllowed,
      });

      const contentCheck = validateQuestionContent(generated.candidate.content);
      const misconceptionIssues = contentCheck.valid
        ? validateMisconceptionRules(
            contentCheck.content,
            generated.candidate.commonMisconceptions,
            generated.candidate.misconceptionRules,
          )
        : [];
      if (!contentCheck.valid || misconceptionIssues.length > 0) {
        rejected.push({
          skillCode: skill.code,
          reasons: [
            ...contentCheck.issues.map((issue) => issue.code),
            ...misconceptionIssues.map((issue) => issue.code),
          ],
        });
        continue;
      }

      if (options.verifyBlind) {
        const blindReport = await verifyCandidateBlind({
          content: contentCheck.content,
          commonMisconceptions: generated.candidate.commonMisconceptions,
          misconceptionRules: generated.candidate.misconceptionRules,
          solvers,
          minimumSolvers: Math.min(2, Math.max(1, solvers.length)),
        });
        if (blindReport.status !== "PASSED") {
          rejected.push({
            skillCode: skill.code,
            reasons: blindReport.rejectionReasons,
          });
          continue;
        }
        accepted.push({
          skillCode: skill.code,
          provider: generated.provider,
          model: generated.model,
          candidate: generated.candidate,
          blindAgreementCount: blindReport.agreementCount,
          blindSolverCount: blindReport.solverCount,
        });
      } else {
        accepted.push({
          skillCode: skill.code,
          provider: generated.provider,
          model: generated.model,
          candidate: generated.candidate,
          blindAgreementCount: 0,
          blindSolverCount: 0,
        });
      }
    } catch (error) {
      rejected.push({
        skillCode: skill.code,
        reasons: [error instanceof Error ? error.message : "GENERATION_FAILED"],
      });
    }
  }

  let stagedCount = 0;
  if (options.stageDrafts && !options.dryRun) {
    if (!options.confirmStageDrafts) {
      throw new Error(
        "Pass --confirm-stage-drafts alongside --stage-drafts to write DRAFT rows.",
      );
    }
    const databaseUrl = process.env.DATABASE_URL;
    if (!databaseUrl) {
      throw new Error("DATABASE_URL is required when staging drafts.");
    }
    const pool = new Pool({ connectionString: databaseUrl });
    try {
      const db = drizzle(pool);
      for (const item of accepted) {
        const [skillRow] = await db
          .select({ id: skills.id })
          .from(skills)
          .where(eq(skills.code, item.skillCode))
          .limit(1);
        if (!skillRow) continue;

        const templateId = randomUUID();
        const runId = randomUUID();
        const questionId = randomUUID();
        const versionId = randomUUID();
        const instructions = `Generate ${options.section} item for ${item.skillCode}`;

        await db.transaction(async (tx) => {
          await tx.insert(generationTemplates).values({
            id: templateId,
            templateKey: `free-cli.${item.skillCode.toLocaleLowerCase("en-US")}`,
            version: 1,
            status: "DRAFT",
            targetSkillId: skillRow.id,
            questionType: item.candidate.content.questionType,
            difficulty: item.candidate.difficulty,
            instructions,
            parameterConstraints: { sourceQuestionTextProvided: false },
            prohibitedPatterns: ["copied wording"],
            validatorContract: { required: ["answer-contract"] },
            authoredBy: "free-cli-generator",
          });

          await tx.insert(generationRuns).values({
            id: runId,
            idempotencyKey: createHash("sha256")
              .update(`${item.skillCode}:${versionId}`)
              .digest("hex"),
            templateId,
            requestKind: "NEW_QUESTION",
            requestedBy: "free-cli-generator",
            provider: item.provider,
            model: item.model,
            promptHash: createHash("sha256").update(instructions).digest("hex"),
            parameters: {
              sourceQuestionTextProvided: false,
              blindAgreementCount: item.blindAgreementCount,
              blindSolverCount: item.blindSolverCount,
            },
            requestPayload: {
              section: options.section,
              skillCode: item.skillCode,
              sourceQuestionTextProvided: false,
            },
            randomSeed: versionId,
            status: "SUCCEEDED",
            maxCostMicros: 0,
            completedAt: new Date(),
          });

          await tx.insert(questions).values({
            id: questionId,
            internalSlug: `gen-${item.skillCode.toLocaleLowerCase("en-US").replaceAll(".", "-")}-${versionId.slice(0, 8)}`,
            section: options.section,
            lifecycle: "DRAFT",
          });

          await tx.insert(questionVersions).values({
            id: versionId,
            questionId,
            version: 1,
            questionType: item.candidate.content.questionType,
            prompt: item.candidate.content.prompt,
            stimulus: item.candidate.content.stimulus,
            choices: item.candidate.content.choices,
            answerSpec: item.candidate.content.answerSpec,
            explanation: item.candidate.content.explanation,
            distractorRationales: item.candidate.content.distractorRationales,
            verificationSpec: item.candidate.verificationSpec,
            primarySkillId: skillRow.id,
            learningObjective: item.candidate.learningObjective,
            difficulty: item.candidate.difficulty,
            difficultyRationale: item.candidate.difficultyRationale,
            estimatedSeconds: item.candidate.estimatedSeconds,
            calculatorPolicy: item.candidate.calculatorPolicy,
            commonMisconceptions: item.candidate.commonMisconceptions,
            misconceptionRules: item.candidate.misconceptionRules,
            tutorGuidance: item.candidate.tutorGuidance ?? undefined,
            authoringMode: "GENERATED",
            generationRunId: runId,
            provenanceSummary: `Zero-cost draft generated via ${item.provider}/${item.model} (blind agreement ${item.blindAgreementCount}/${item.blindSolverCount}). Pending human review before publication.`,
          });
        });
        stagedCount += 1;
      }
    } finally {
      await pool.end();
    }
  }

  console.log(
    JSON.stringify(
      {
        section: options.section,
        requested: options.count,
        accepted: accepted.length,
        rejected: rejected.length,
        stagedDrafts: stagedCount,
        dryRun: options.dryRun,
        rejectedReasons: rejected,
      },
      null,
      2,
    ),
  );
}

void main();
