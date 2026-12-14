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

export type OllamaLocalOptions = {
  baseUrl?: string;
  model?: string;
  fetchImpl?: typeof fetch;
  baseDelayMs?: number;
};

const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "::1"]);

export class OllamaLocalProvider
  implements QuestionGenerationProvider, TextPromptClient
{
  readonly provider = "ollama-local";
  readonly model: string;
  private readonly baseUrl: string;
  private readonly fetchImpl?: typeof fetch;
  private readonly baseDelayMs?: number;

  constructor(options: OllamaLocalOptions = {}) {
    const rawUrl = options.baseUrl?.trim() || "http://127.0.0.1:11434";
    const parsed = new URL(rawUrl);
    if (
      parsed.protocol === "http:" &&
      !LOOPBACK_HOSTS.has(parsed.hostname.toLocaleLowerCase("en-US"))
    ) {
      throw new Error("OLLAMA_NON_LOOPBACK_HTTP_FORBIDDEN");
    }
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      throw new Error("OLLAMA_INVALID_PROTOCOL");
    }
    this.baseUrl = rawUrl.replace(/\/+$/, "");
    this.model = options.model?.trim() || "qwen2.5:14b";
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
      `${this.baseUrl}/api/chat`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          model: this.model,
          stream: false,
          format: "json",
          options: { temperature: 0.2 },
          messages: [
            { role: "system", content: request.systemPrompt },
            { role: "user", content: request.userPrompt },
          ],
        }),
        signal: request.signal,
      },
      {
        fetchImpl: this.fetchImpl,
        maxRetries: 1,
        baseDelayMs: this.baseDelayMs,
      },
    );

    const message =
      typeof json.message === "object" && json.message !== null
        ? (json.message as { content?: unknown })
        : undefined;
    const text = message?.content;
    if (typeof text !== "string" || !text.trim()) {
      throw new Error("OLLAMA_EMPTY_RESPONSE");
    }

    return {
      text,
      inputTokens:
        typeof json.prompt_eval_count === "number" ? json.prompt_eval_count : 0,
      outputTokens: typeof json.eval_count === "number" ? json.eval_count : 0,
    };
  }
}
