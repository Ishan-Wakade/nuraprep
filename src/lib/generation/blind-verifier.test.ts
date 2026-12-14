import { describe, expect, it, vi } from "vitest";

import type { QuestionContent } from "@/lib/questions/contracts";

import {
  createProviderBlindSolver,
  stripAnswerKeyForBlindSolve,
  verifyCandidateBlind,
  type BlindSolver,
} from "./blind-verifier";
import type { TextPromptClient } from "./providers/shared";

const sampleQuestion: QuestionContent = {
  questionType: "SINGLE_CHOICE",
  prompt: "A solution has a pH of 3. What is its pOH at 25°C?",
  choices: [
    { id: "a", content: "3" },
    { id: "b", content: "7" },
    { id: "c", content: "11" },
    { id: "d", content: "14" },
  ],
  answerSpec: { type: "single_choice", choiceId: "c" },
  explanation: "At 25°C, pH + pOH = 14, so pOH = 14 - 3 = 11.",
  distractorRationales: {
    a: "Repeats pH without subtracting from 14.",
    b: "Assumes a neutral pOH instead of calculating 14 - pH.",
    d: "Uses the total Kw scale constant rather than 14 - 3.",
  },
};

describe("blind-verifier", () => {
  it("strips answer key, explanation, and distractor rationales before solving", () => {
    const stripped = stripAnswerKeyForBlindSolve(sampleQuestion);
    expect(stripped).toEqual({
      questionType: "SINGLE_CHOICE",
      prompt: sampleQuestion.prompt,
      choices: sampleQuestion.choices,
    });
    expect("answerSpec" in stripped).toBe(false);
    expect("explanation" in stripped).toBe(false);
    expect("distractorRationales" in stripped).toBe(false);
  });

  it("passes only when validators pass and all blind solvers agree", async () => {
    const solverA: BlindSolver = {
      id: "solver-a",
      solve: vi.fn(async () => ({
        type: "single_choice" as const,
        choiceId: "c",
      })),
    };
    const solverB = createProviderBlindSolver({
      provider: "groq-free",
      model: "llama-3.3-70b-versatile",
      completeJson: async ({ userPrompt }) => {
        expect(userPrompt).not.toContain("pH + pOH = 14");
        return {
          text: JSON.stringify({ type: "single_choice", choiceId: "c" }),
        };
      },
    } satisfies TextPromptClient);

    const report = await verifyCandidateBlind({
      content: sampleQuestion,
      solvers: [solverA, solverB],
    });
    expect(report.status).toBe("PASSED");
    expect(report.agreementCount).toBe(2);
    expect(report.rejectionReasons).toEqual([]);
  });

  it("rejects candidates when solvers disagree or solver count is insufficient", async () => {
    const agreeing: BlindSolver = {
      id: "agree",
      solve: async () => ({ type: "single_choice", choiceId: "c" }),
    };
    const disagreeing: BlindSolver = {
      id: "disagree",
      solve: async () => ({ type: "single_choice", choiceId: "a" }),
    };

    const mismatchReport = await verifyCandidateBlind({
      content: sampleQuestion,
      solvers: [agreeing, disagreeing],
    });
    expect(mismatchReport.status).toBe("REJECTED");
    expect(mismatchReport.agreementCount).toBe(1);
    expect(mismatchReport.rejectionReasons[0]).toContain(
      "SOLVER_DISAGREEMENT:disagree",
    );

    const tooFewSolvers = await verifyCandidateBlind({
      content: sampleQuestion,
      solvers: [agreeing],
    });
    expect(tooFewSolvers.status).toBe("REJECTED");
    expect(tooFewSolvers.rejectionReasons[0]).toContain(
      "INSUFFICIENT_BLIND_SOLVERS",
    );
  });
});
