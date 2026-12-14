import type {
  GenerationEnvelope,
  GenerationProviderResult,
  QuestionGenerationProvider,
} from "@/lib/generation/provider";

import { GeminiFreeProvider } from "./gemini-free";
import { GroqFreeProvider } from "./groq-free";
import { OllamaLocalProvider } from "./ollama-local";
import type { TextPromptClient } from "./shared";

export type FreeProviderPreference = "auto" | "gemini" | "groq" | "ollama";

export type FreeProviderEnvironment = {
  GEMINI_API_KEY?: string;
  GEMINI_MODEL?: string;
  GROQ_API_KEY?: string;
  GROQ_MODEL?: string;
  OLLAMA_BASE_URL?: string;
  OLLAMA_MODEL?: string;
  OLLAMA_ENABLED?: string;
};

export type FreeProviderEntry = QuestionGenerationProvider & TextPromptClient;

export function resolveFreeProviderChain(
  preference: FreeProviderPreference = "auto",
  env:
    FreeProviderEnvironment | Record<string, string | undefined> = process.env,
  fetchImpl?: typeof fetch,
): FreeProviderEntry[] {
  const geminiKey = env.GEMINI_API_KEY?.trim();
  const groqKey = env.GROQ_API_KEY?.trim();
  const ollamaEnabled =
    preference === "ollama" ||
    env.OLLAMA_ENABLED === "true" ||
    Boolean(env.OLLAMA_BASE_URL?.trim()) ||
    Boolean(env.OLLAMA_MODEL?.trim());

  const chain: FreeProviderEntry[] = [];

  if (preference === "gemini" || preference === "auto") {
    if (geminiKey) {
      chain.push(
        new GeminiFreeProvider({
          apiKey: geminiKey,
          model: env.GEMINI_MODEL,
          fetchImpl,
        }),
      );
    } else if (preference === "gemini") {
      throw new Error("GEMINI_API_KEY_NOT_CONFIGURED");
    }
  }

  if (preference === "groq" || preference === "auto") {
    if (groqKey) {
      chain.push(
        new GroqFreeProvider({
          apiKey: groqKey,
          model: env.GROQ_MODEL,
          fetchImpl,
        }),
      );
    } else if (preference === "groq") {
      throw new Error("GROQ_API_KEY_NOT_CONFIGURED");
    }
  }

  if (preference === "ollama" || (preference === "auto" && ollamaEnabled)) {
    chain.push(
      new OllamaLocalProvider({
        baseUrl: env.OLLAMA_BASE_URL,
        model: env.OLLAMA_MODEL,
        fetchImpl,
      }),
    );
  }

  if (chain.length === 0) {
    // Allow local Ollama as explicit final fallback in auto mode.
    chain.push(
      new OllamaLocalProvider({
        baseUrl: env.OLLAMA_BASE_URL,
        model: env.OLLAMA_MODEL,
        fetchImpl,
      }),
    );
  }

  return chain;
}

export class FallbackQuestionGenerationProvider implements QuestionGenerationProvider {
  readonly provider: string;
  readonly model: string;

  constructor(private readonly chain: FreeProviderEntry[]) {
    if (chain.length === 0) {
      throw new Error("PROVIDER_CHAIN_EMPTY");
    }
    this.provider = chain[0]!.provider;
    this.model = chain[0]!.model;
  }

  async estimateMaximumCostMicros(
    envelope: GenerationEnvelope,
  ): Promise<number> {
    const estimates = await Promise.all(
      this.chain.map((entry) => entry.estimateMaximumCostMicros(envelope)),
    );
    return Math.max(...estimates);
  }

  async generate(
    envelope: GenerationEnvelope,
  ): Promise<GenerationProviderResult> {
    let lastError: unknown;
    for (const entry of this.chain) {
      try {
        return await entry.generate(envelope);
      } catch (error) {
        lastError = error;
      }
    }
    throw lastError instanceof Error
      ? lastError
      : new Error("ALL_PROVIDERS_FAILED");
  }
}
