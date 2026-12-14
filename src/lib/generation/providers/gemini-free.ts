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

export type GeminiFreeOptions = {
  apiKey: string;
  model?: string;
  fetchImpl?: typeof fetch;
  baseDelayMs?: number;
};

export class GeminiFreeProvider
  implements QuestionGenerationProvider, TextPromptClient
{
  readonly provider = "google-gemini-free";
  readonly model: string;
  private readonly apiKey: string;
  private readonly fetchImpl?: typeof fetch;
  private readonly baseDelayMs?: number;

  constructor(options: GeminiFreeOptions) {
    const trimmedKey = options.apiKey.trim();
    if (!trimmedKey) {
      throw new Error("GEMINI_API_KEY_REQUIRED");
    }
    this.apiKey = trimmedKey;
    this.model = options.model?.trim() || "gemini-2.5-flash";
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
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(this.model)}:generateContent`;
    const { json, headers } = await fetchJsonWithRetry(
      endpoint,
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
          // Pass API key via header so URLs/logs never contain credentials.
          "x-goog-api-key": this.apiKey,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: request.systemPrompt }] },
          contents: [{ role: "user", parts: [{ text: request.userPrompt }] }],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.2,
          },
        }),
        signal: request.signal,
      },
      { fetchImpl: this.fetchImpl, baseDelayMs: this.baseDelayMs },
    );

    const candidates = json.candidates;
    const first = Array.isArray(candidates) ? candidates[0] : undefined;
    const content =
      typeof first === "object" && first !== null
        ? (first as { content?: { parts?: Array<{ text?: unknown }> } }).content
        : undefined;
    const text = content?.parts?.[0]?.text;
    if (typeof text !== "string" || !text.trim()) {
      throw new Error("GEMINI_EMPTY_RESPONSE");
    }

    const usage =
      typeof json.usageMetadata === "object" && json.usageMetadata !== null
        ? (json.usageMetadata as {
            promptTokenCount?: number;
            candidatesTokenCount?: number;
          })
        : undefined;

    return {
      text,
      inputTokens: usage?.promptTokenCount ?? 0,
      outputTokens: usage?.candidatesTokenCount ?? 0,
      requestId: headers.get("x-request-id") ?? undefined,
    };
  }
}
