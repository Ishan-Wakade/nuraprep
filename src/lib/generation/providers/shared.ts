import type {
  GenerationEnvelope,
  GenerationProviderResult,
} from "@/lib/generation/provider";

export type PromptRequest = {
  systemPrompt: string;
  userPrompt: string;
  signal?: AbortSignal;
};

export type PromptCompletion = {
  text: string;
  inputTokens?: number;
  outputTokens?: number;
  requestId?: string;
};

export interface TextPromptClient {
  readonly provider: string;
  readonly model: string;
  completeJson(request: PromptRequest): Promise<PromptCompletion>;
}

const DEFAULT_TIMEOUT_MS = 45_000;
const RETRYABLE_STATUSES = new Set([429, 500, 502, 503, 504]);

export function assertSafeEnvelope(envelope: GenerationEnvelope): void {
  if (envelope.sourceQuestionTextProvided !== false) {
    throw new Error("SOURCE_TEXT_PROHIBITED");
  }
}

export function buildGenerationPrompts(
  envelope: GenerationEnvelope,
): PromptRequest {
  assertSafeEnvelope(envelope);
  const systemPrompt = [
    "You are authoring an original ATI TEAS practice question candidate for NuraPrep.",
    "Return ONLY valid JSON matching NuraPrep's GeneratedCandidate schema.",
    "Never copy, paraphrase, or imitate third-party test items.",
    "Provide complete explanations and distinct distractor rationales for every incorrect option.",
  ].join(" ");

  const userPrompt = JSON.stringify({
    requestKind: envelope.request.requestKind,
    reviewerInstruction: envelope.request.reviewerInstruction,
    template: {
      key: envelope.template.key,
      version: envelope.template.version,
      instructions: envelope.template.instructions,
      parameterConstraints: envelope.template.parameterConstraints,
      prohibitedPatterns: envelope.template.prohibitedPatterns,
      validatorContract: envelope.template.validatorContract,
    },
    internalQuestionVersion: envelope.internalQuestionVersion,
    abstractCoverageObservations: envelope.abstractCoverageObservations,
    sourceQuestionTextProvided: false,
  });

  return { systemPrompt, userPrompt };
}

export function parseJsonFromModelOutput(
  rawText: string,
): Record<string, unknown> {
  const trimmed = rawText.trim();
  const unfenced = trimmed
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "")
    .trim();

  let parsed: unknown;
  try {
    parsed = JSON.parse(unfenced);
  } catch {
    throw new Error("PROVIDER_NON_JSON_RESPONSE");
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new Error("PROVIDER_INVALID_JSON_OBJECT");
  }
  return parsed as Record<string, unknown>;
}

export async function generateCandidateWithClient(
  client: TextPromptClient,
  envelope: GenerationEnvelope,
): Promise<GenerationProviderResult> {
  const prompts = buildGenerationPrompts(envelope);
  const completion = await client.completeJson(prompts);
  const candidate = parseJsonFromModelOutput(completion.text);
  return {
    candidate,
    usage: {
      inputTokens: Math.max(0, Math.trunc(completion.inputTokens ?? 0)),
      outputTokens: Math.max(0, Math.trunc(completion.outputTokens ?? 0)),
      estimatedCostMicros: 0,
    },
    providerRequestId: completion.requestId,
  };
}

export async function fetchJsonWithRetry(
  url: string,
  init: RequestInit,
  options?: {
    fetchImpl?: typeof fetch;
    maxRetries?: number;
    timeoutMs?: number;
    baseDelayMs?: number;
  },
): Promise<{ json: Record<string, unknown>; headers: Headers }> {
  const fetchImpl = options?.fetchImpl ?? fetch;
  const maxRetries = options?.maxRetries ?? 2;
  const timeoutMs = options?.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const baseDelayMs = options?.baseDelayMs ?? 300;

  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetchImpl(url, {
        ...init,
        signal: init.signal ?? controller.signal,
      });

      if (RETRYABLE_STATUSES.has(response.status) && attempt < maxRetries) {
        await delay(baseDelayMs * 2 ** attempt);
        continue;
      }

      if (!response.ok) {
        throw new Error(`PROVIDER_HTTP_${response.status}`);
      }

      const data: unknown = await response.json();
      if (typeof data !== "object" || data === null || Array.isArray(data)) {
        throw new Error("PROVIDER_INVALID_RESPONSE_BODY");
      }
      return {
        json: data as Record<string, unknown>,
        headers: response.headers,
      };
    } catch (error) {
      lastError = error;
      if (attempt >= maxRetries) break;
      if (
        error instanceof Error &&
        error.message.startsWith("PROVIDER_HTTP_")
      ) {
        const status = Number.parseInt(error.message.slice(14), 10);
        if (!RETRYABLE_STATUSES.has(status)) break;
      }
      await delay(baseDelayMs * 2 ** attempt);
    } finally {
      clearTimeout(timeoutId);
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error("PROVIDER_REQUEST_FAILED");
}

function delay(ms: number) {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });
}
