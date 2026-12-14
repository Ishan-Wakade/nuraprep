import { describe, expect, it, vi } from "vitest";

import type { GenerationEnvelope } from "@/lib/generation/provider";

import { GeminiFreeProvider } from "./gemini-free";
import { GroqFreeProvider } from "./groq-free";
import { OllamaLocalProvider } from "./ollama-local";
import {
  FallbackQuestionGenerationProvider,
  resolveFreeProviderChain,
} from "./registry";

function sampleEnvelope(
  sourceQuestionTextProvided: boolean = false,
): GenerationEnvelope {
  return {
    execution: {
      runId: "run-1",
      idempotencyKey: "idem-1",
      maxCostMicros: 0,
    },
    template: {
      key: "science.molarity.v1",
      version: 1,
      instructions: "Generate an original molarity calculation item.",
      parameterConstraints: { difficulty: "DEVELOPING" },
      prohibitedPatterns: ["copied wording"],
      validatorContract: { required: ["answer-contract"] },
    },
    request: {
      sourceQuestionVersionId: "11111111-1111-4111-8111-111111111111",
      templateId: "22222222-2222-4222-8222-222222222222",
      requestKind: "FULL_REVISION",
      reviewerInstruction: "Create a clean quantitative chemistry question.",
      maxCostMicros: 0,
      noSourceTextAttestation: "on",
    },
    internalQuestionVersion: {
      content: {
        questionType: "NUMERIC",
        prompt: "Original internal seed prompt.",
        answerSpec: {
          type: "numeric",
          value: 2,
          tolerance: 0,
          toleranceMode: "absolute",
          acceptedUnits: [],
          unitRequired: false,
        },
        explanation: "Divide moles by liters.",
        distractorRationales: {},
      },
      verificationSpec: null,
      learningObjective: "Calculate solution molarity.",
      difficulty: "DEVELOPING",
      difficultyRationale: "Two-step ratio.",
      estimatedSeconds: 60,
      calculatorPolicy: "NOT_NEEDED",
      commonMisconceptions: [],
      misconceptionRules: [],
      tutorGuidance: null,
    },
    abstractCoverageObservations: ["Molarity from solute moles and volume"],
    sourceQuestionTextProvided: sourceQuestionTextProvided as false,
  };
}

describe("free generation providers", () => {
  it("sends Gemini API key in header instead of URL and reports zero cost", async () => {
    const fetchMock = vi.fn<typeof fetch>(async (url, init) => {
      expect(String(url)).not.toContain("secret-gemini-key");
      expect((init?.headers as Record<string, string>)["x-goog-api-key"]).toBe(
        "secret-gemini-key",
      );
      return new Response(
        JSON.stringify({
          candidates: [
            { content: { parts: [{ text: JSON.stringify({ ok: true }) }] } },
          ],
          usageMetadata: { promptTokenCount: 120, candidatesTokenCount: 80 },
        }),
        { status: 200, headers: { "x-request-id": "gem-req-1" } },
      );
    });

    const provider = new GeminiFreeProvider({
      apiKey: "secret-gemini-key",
      fetchImpl: fetchMock,
      baseDelayMs: 0,
    });
    const envelope = sampleEnvelope();
    expect(await provider.estimateMaximumCostMicros(envelope)).toBe(0);
    const result = await provider.generate(envelope);
    expect(result.candidate).toEqual({ ok: true });
    expect(result.usage).toEqual({
      inputTokens: 120,
      outputTokens: 80,
      estimatedCostMicros: 0,
    });
    expect(result.providerRequestId).toBe("gem-req-1");
  });

  it("retries transient 429 errors on Groq and parses fenced JSON", async () => {
    let attempts = 0;
    const fetchMock = vi.fn<typeof fetch>(async () => {
      attempts += 1;
      if (attempts === 1) {
        return new Response("rate limited", { status: 429 });
      }
      return new Response(
        JSON.stringify({
          id: "groq-1",
          choices: [{ message: { content: '```json\n{"answer": 4}\n```' } }],
          usage: { prompt_tokens: 50, completion_tokens: 20 },
        }),
        { status: 200 },
      );
    });

    const provider = new GroqFreeProvider({
      apiKey: "groq-key",
      fetchImpl: fetchMock,
      baseDelayMs: 0,
    });
    const result = await provider.generate(sampleEnvelope());
    expect(attempts).toBe(2);
    expect(result.candidate).toEqual({ answer: 4 });
    expect(result.usage.estimatedCostMicros).toBe(0);
  });

  it("rejects non-loopback HTTP Ollama URLs and refuses source question text", async () => {
    expect(
      () => new OllamaLocalProvider({ baseUrl: "http://example.com:11434" }),
    ).toThrow("OLLAMA_NON_LOOPBACK_HTTP_FORBIDDEN");

    const ollama = new OllamaLocalProvider({
      fetchImpl: vi.fn<typeof fetch>(
        async () =>
          new Response(JSON.stringify({ message: { content: "{}" } })),
      ),
    });
    await expect(
      ollama.estimateMaximumCostMicros(sampleEnvelope(true)),
    ).rejects.toThrow("SOURCE_TEXT_PROHIBITED");
  });

  it("orders free auto chain Gemini -> Groq -> Ollama and falls back on error", async () => {
    const fetchMock = vi.fn<typeof fetch>(async (url) => {
      const target = String(url);
      if (target.includes("googleapis.com")) {
        return new Response("quota exhausted", { status: 400 });
      }
      return new Response(
        JSON.stringify({
          choices: [{ message: { content: '{"via":"groq"}' } }],
        }),
        { status: 200 },
      );
    });

    const chain = resolveFreeProviderChain(
      "auto",
      {
        GEMINI_API_KEY: "gem-1",
        GROQ_API_KEY: "groq-1",
        OLLAMA_ENABLED: "true",
      },
      fetchMock,
    );
    expect(chain.map((entry) => entry.provider)).toEqual([
      "google-gemini-free",
      "groq-free",
      "ollama-local",
    ]);

    const fallback = new FallbackQuestionGenerationProvider(chain);
    const result = await fallback.generate(sampleEnvelope());
    expect(result.candidate).toEqual({ via: "groq" });
  });
});
