import { z } from "zod";

import type {
  LearnerAnswer,
  MisconceptionRule,
  QuestionChoice,
  QuestionContent,
  QuestionStimulus,
} from "@/lib/questions/contracts";
import {
  evaluateAnswer,
  validateMisconceptionRules,
  validateQuestionContent,
  type ValidationIssue,
} from "@/lib/questions/validation";

import {
  parseJsonFromModelOutput,
  type TextPromptClient,
} from "./providers/shared";

export type BlindSolveInput = {
  questionType: QuestionContent["questionType"];
  prompt: string;
  stimulus?: QuestionStimulus;
  choices?: QuestionChoice[];
};

export interface BlindSolver {
  readonly id: string;
  solve(item: BlindSolveInput): Promise<LearnerAnswer>;
}

export type BlindSolverPassResult = {
  solverId: string;
  status: "MATCHED" | "MISMATCHED" | "ERROR";
  submittedAnswer?: LearnerAnswer;
  reason?: string;
};

export type BlindVerificationReport = {
  status: "PASSED" | "REJECTED";
  contentValid: boolean;
  misconceptionsValid: boolean;
  validationIssues: ValidationIssue[];
  solverCount: number;
  agreementCount: number;
  solverResults: BlindSolverPassResult[];
  rejectionReasons: string[];
};

const blindSolverOutputSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("single_choice"), choiceId: z.string().min(1) }),
  z.object({
    type: z.literal("multiple_select"),
    choiceIds: z.array(z.string().min(1)).min(1),
  }),
  z.object({
    type: z.literal("numeric"),
    value: z.union([z.string().min(1), z.number().finite()]),
    unit: z.string().optional(),
  }),
  z.object({
    type: z.literal("ordered_response"),
    itemIds: z.array(z.string().min(1)).min(2),
  }),
]);

/**
 * Strips answer keys, explanations, distractor rationales, verification specs,
 * and misconception rules so blind solvers never leak key hints.
 */
export function stripAnswerKeyForBlindSolve(
  content: Pick<
    QuestionContent,
    "questionType" | "prompt" | "stimulus" | "choices"
  >,
): BlindSolveInput {
  return {
    questionType: content.questionType,
    prompt: content.prompt,
    ...(content.stimulus ? { stimulus: content.stimulus } : {}),
    ...(content.choices ? { choices: content.choices } : {}),
  };
}

export function createProviderBlindSolver(
  client: TextPromptClient,
  solverId = `${client.provider}:${client.model}`,
): BlindSolver {
  return {
    id: solverId,
    async solve(item: BlindSolveInput): Promise<LearnerAnswer> {
      const systemPrompt = [
        "Solve the ATI TEAS practice question independently without any external hints.",
        "Return ONLY JSON matching the requested response format:",
        'single_choice -> {"type":"single_choice","choiceId":"..."}',
        'multiple_select -> {"type":"multiple_select","choiceIds":["..."]}',
        'numeric -> {"type":"numeric","value":"...","unit":"optional"}',
        'ordered_response -> {"type":"ordered_response","itemIds":["..."]}',
      ].join(" ");
      const completion = await client.completeJson({
        systemPrompt,
        userPrompt: JSON.stringify(item),
      });
      const parsedJson = parseJsonFromModelOutput(completion.text);
      const parsed = blindSolverOutputSchema.parse(parsedJson);
      if (parsed.type === "numeric") {
        return {
          type: "numeric",
          value: String(parsed.value),
          ...(parsed.unit ? { unit: parsed.unit } : {}),
        };
      }
      return parsed;
    },
  };
}

export async function verifyCandidateBlind({
  content,
  commonMisconceptions = [],
  misconceptionRules = [],
  solvers,
  minimumSolvers = 2,
}: {
  content: QuestionContent;
  commonMisconceptions?: string[];
  misconceptionRules?: MisconceptionRule[];
  solvers: BlindSolver[];
  minimumSolvers?: number;
}): Promise<BlindVerificationReport> {
  const contentValidation = validateQuestionContent(content);
  const misconceptionIssues = contentValidation.valid
    ? validateMisconceptionRules(
        contentValidation.content,
        commonMisconceptions,
        misconceptionRules,
      )
    : [];
  const validationIssues = [
    ...contentValidation.issues,
    ...misconceptionIssues,
  ];
  const contentValid = contentValidation.valid;
  const misconceptionsValid = misconceptionIssues.length === 0;

  if (!contentValid || !misconceptionsValid) {
    return {
      status: "REJECTED",
      contentValid,
      misconceptionsValid,
      validationIssues,
      solverCount: 0,
      agreementCount: 0,
      solverResults: [],
      rejectionReasons: [
        ...(!contentValid ? ["CONTENT_VALIDATION_FAILED"] : []),
        ...(!misconceptionsValid ? ["MISCONCEPTION_VALIDATION_FAILED"] : []),
      ],
    };
  }

  if (solvers.length < minimumSolvers) {
    return {
      status: "REJECTED",
      contentValid: true,
      misconceptionsValid: true,
      validationIssues,
      solverCount: solvers.length,
      agreementCount: 0,
      solverResults: [],
      rejectionReasons: [
        `INSUFFICIENT_BLIND_SOLVERS:required_${minimumSolvers}_got_${solvers.length}`,
      ],
    };
  }

  const blindInput = stripAnswerKeyForBlindSolve(contentValidation.content);
  const solverResults: BlindSolverPassResult[] = [];
  const rejectionReasons: string[] = [];

  for (const solver of solvers) {
    try {
      const answer = await solver.solve(blindInput);
      const evaluation = evaluateAnswer(
        contentValidation.content.answerSpec,
        answer,
      );
      if (evaluation.correct) {
        solverResults.push({
          solverId: solver.id,
          status: "MATCHED",
          submittedAnswer: answer,
        });
      } else {
        solverResults.push({
          solverId: solver.id,
          status: "MISMATCHED",
          submittedAnswer: answer,
          reason: evaluation.reason ?? "ANSWER_KEY_DISAGREEMENT",
        });
        rejectionReasons.push(
          `SOLVER_DISAGREEMENT:${solver.id}:${evaluation.reason ?? "MISMATCH"}`,
        );
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "BLIND_SOLVER_ERROR";
      solverResults.push({
        solverId: solver.id,
        status: "ERROR",
        reason: message,
      });
      rejectionReasons.push(`SOLVER_ERROR:${solver.id}:${message}`);
    }
  }

  const agreementCount = solverResults.filter(
    (result) => result.status === "MATCHED",
  ).length;
  const status =
    agreementCount === solvers.length && rejectionReasons.length === 0
      ? "PASSED"
      : "REJECTED";

  return {
    status,
    contentValid: true,
    misconceptionsValid: true,
    validationIssues,
    solverCount: solvers.length,
    agreementCount,
    solverResults,
    rejectionReasons,
  };
}
