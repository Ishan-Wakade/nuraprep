import type {
  GenerationEnvelope,
  GenerationProviderResult,
  QuestionGenerationProvider,
} from "@/lib/generation/provider";

import {
  assertSafeEnvelope,
  fetchJsonWithRetry,
  generateCandidateWithClient,
  type PromptCompletion,
  type PromptRequest,
  type TextPromptClient,
} from "./shared";

export type GroqFreeOptions = {
  apiKey: string;
  model?: string;
  fetchImpl?: typeof fetch;
  baseDelayMs?: number;
};

export class GroqFreeProvider
  implements QuestionGenerationProvider, TextPromptClient
{
  readonly provider = "groq-free";
  readonly model: string;
  private readonly apiKey: string;
  private readonly fetchImpl?: typeof fetch;
  private readonly baseDelayMs?: number;

  constructor(options: GroqFreeOptions) {
    const trimmedKey = options.apiKey.trim();
    if (!trimmedKey) {
      throw new Error("GROQ_API_KEY_REQUIRED");
    }
    this.apiKey = trimmedKey;
    this.model = options.model?.trim() || "llama-3.3-70b-versatile";
    this.fetchImpl = options.fetchImpl;
    this.baseDelayMs = options.baseDelayMs;
  }

  async estimateMaximumCostMicros(
    envelope: GenerationEnvelope,
  ): Promise<number> {
    assertSafeEnvelope(envelope);
    return 0;
  }

  async generate(
    envelope: GenerationEnvelope,
  ): Promise<GenerationProviderResult> {
    return generateCandidateWithClient(this, envelope);
  }

  async completeJson(request: PromptRequest): Promise<PromptCompletion> {
    const { json } = await fetchJsonWithRetry(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: this.model,
          temperature: 0.2,
          response_format: { type: "json_object" },
          messages: [
            { role: "system", content: request.systemPrompt },
            { role: "user", content: request.userPrompt },
          ],
        }),
        signal: request.signal,
      },
      { fetchImpl: this.fetchImpl, baseDelayMs: this.baseDelayMs },
    );

    const choices = json.choices;
    const first = Array.isArray(choices) ? choices[0] : undefined;
    const message =
      typeof first === "object" && first !== null
        ? (first as { message?: { content?: unknown } }).message
        : undefined;
    const text = message?.content;
    if (typeof text !== "string" || !text.trim()) {
      throw new Error("GROQ_EMPTY_RESPONSE");
    }

    const usage =
      typeof json.usage === "object" && json.usage !== null
        ? (json.usage as {
            prompt_tokens?: number;
            completion_tokens?: number;
          })
        : undefined;

    return {
      text,
      inputTokens: usage?.prompt_tokens ?? 0,
      outputTokens: usage?.completion_tokens ?? 0,
      requestId: typeof json.id === "string" ? json.id : undefined,
    };
  }
}
