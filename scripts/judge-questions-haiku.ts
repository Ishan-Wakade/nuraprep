import { spawn } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { z } from "zod";

import {
  generateMultiSectionCorpus,
  type CorpusQuestion,
} from "@/lib/generation/multi-section-corpus";

const CLAUDE_BIN =
  process.env.CLAUDE_BIN || "/Users/ishanwakade/.local/bin/claude";
const MODEL = process.env.HAIKU_JUDGE_MODEL || "claude-haiku-5-5";
const DEFAULT_OUT =
  "/Users/ishanwakade/.gemini/antigravity/brain/157d37f7-3b27-46ec-8b1c-232ef354cd35/scratch/haiku-judge-report.json";

const verdictItemSchema = z.object({
  slug: z.string().min(1),
  answerAccurate: z.boolean(),
  singleUnambiguousKey: z.boolean(),
  naturalTeasQuality: z.boolean(),
  explanationAndRationalesValid: z.boolean(),
  tutorGuidanceSafe: z.boolean(),
  verdict: z.enum(["PASS", "FIX_REQUIRED"]),
  issue: z.string().default(""),
  suggestedFix: z.string().default(""),
});

const batchResponseSchema = z.object({
  results: z.array(verdictItemSchema),
});

export type HaikuJudgeItemResult = z.infer<typeof verdictItemSchema> & {
  section: CorpusQuestion["section"];
  skillCode: string;
  difficulty: CorpusQuestion["difficulty"];
};

type CliOptions = {
  sections: Set<CorpusQuestion["section"]>;
  slugs: Set<string> | null;
  batchSize: number;
  concurrency: number;
  limit: number | null;
  outPath: string;
};

function parseArgs(argv: string[]): CliOptions {
  let sections = new Set<CorpusQuestion["section"]>([
    "READING",
    "SCIENCE",
    "ENGLISH_LANGUAGE_USAGE",
  ]);
  let slugs: Set<string> | null = null;
  let batchSize = 14;
  let concurrency = 5;
  let limit: number | null = null;
  let outPath = DEFAULT_OUT;

  for (const arg of argv) {
    if (arg.startsWith("--section=")) {
      const raw = arg.slice("--section=".length).trim().toUpperCase();
      if (raw === "ALL") {
        sections = new Set([
          "READING",
          "MATH",
          "SCIENCE",
          "ENGLISH_LANGUAGE_USAGE",
        ]);
      } else {
        sections = new Set(
          raw
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean) as CorpusQuestion["section"][],
        );
      }
    } else if (arg.startsWith("--slugs=")) {
      const items = arg
        .slice("--slugs=".length)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      slugs = new Set(items);
    } else if (arg.startsWith("--slugs-file=")) {
      // Loaded synchronously below via async pre-step if needed; handled in main.
    } else if (arg.startsWith("--batch-size=")) {
      batchSize = Math.max(1, Number.parseInt(arg.slice(13), 10) || 14);
    } else if (arg.startsWith("--concurrency=")) {
      concurrency = Math.max(1, Number.parseInt(arg.slice(14), 10) || 5);
    } else if (arg.startsWith("--limit=")) {
      const parsed = Number.parseInt(arg.slice(8), 10);
      if (Number.isFinite(parsed) && parsed > 0) limit = parsed;
    } else if (arg.startsWith("--out=")) {
      outPath = resolve(arg.slice(6));
    }
  }

  return { sections, slugs, batchSize, concurrency, limit, outPath };
}

function summarizeStimulus(q: CorpusQuestion) {
  const s = q.content.stimulus;
  if (!s) return null;
  if (s.type === "passage") {
    return {
      type: s.type,
      title: s.title,
      genre: s.genre,
      paragraphs: s.paragraphs.map((p) => ({
        id: p.id,
        label: p.label,
        text: p.text,
      })),
      highlightedSpans: s.highlightedSpans,
    };
  }
  return s;
}

function formatQuestionForJudge(q: CorpusQuestion) {
  const { content } = q;
  let keyedAnswer: unknown = content.answerSpec;
  if (content.answerSpec.type === "single_choice" && content.choices) {
    const choice = content.choices.find(
      (c) => c.id === (content.answerSpec as { choiceId: string }).choiceId,
    );
    keyedAnswer = {
      type: "single_choice",
      choiceId: (content.answerSpec as { choiceId: string }).choiceId,
      choiceText: choice?.content ?? null,
    };
  }
  return {
    slug: q.slug,
    section: q.section,
    skillCode: q.skillCode,
    difficulty: q.difficulty,
    questionType: content.questionType,
    prompt: content.prompt,
    stimulus: summarizeStimulus(q),
    choices: content.choices ?? null,
    keyedAnswer,
    explanation: content.explanation,
    distractorRationales: content.distractorRationales,
    tutorGuidance: q.tutorGuidance ?? null,
  };
}

function buildJudgePrompt(batch: CorpusQuestion[]) {
  const payload = batch.map(formatQuestionForJudge);
  return [
    "You are an uncompromising TEAS 7 subject-matter expert and psychometric item reviewer.",
    "Carefully solve and audit EVERY question in the JSON array below.",
    "",
    "Strict grading rubric for each item:",
    "1. answerAccurate (boolean): Blindly solve the item first from the prompt, stimulus, and choices. Is the keyedAnswer 100% factually, scientifically, mathematically, textually, or grammatically accurate?",
    "2. singleUnambiguousKey (boolean): Is there strictly ONE unambiguously best/correct option, with NO distractor that is also defensibly correct under standard TEAS 7 conventions?",
    "3. naturalTeasQuality (boolean): Is the stem natural TEAS 7 exam prose (no robotic suffixes like '(Context: ...)', no spelling giveaways, no extreme length asymmetry making the answer obvious)?",
    "4. explanationAndRationalesValid (boolean): Is the explanation accurate and does distractorRationales accurately explain every wrong option without contradicting the key?",
    "5. tutorGuidanceSafe (boolean): If tutorGuidance is present, do its Socratic question and hint guide thinking without naming or spoiling the exact answer choice?",
    "",
    "Set verdict to 'PASS' ONLY when ALL FIVE booleans are true. If ANY boolean is false, set verdict to 'FIX_REQUIRED' and provide a crisp, concrete `issue` and `suggestedFix`.",
    "Be strict on factual errors, ambiguous distractors, unverified passage claims, grammar mistakes, or spoiled hints — do NOT invent nitpicks on genuinely solid items.",
    "",
    "Return ONLY valid JSON matching this exact shape (no prose, no markdown outside JSON if avoidable):",
    '{"results":[{"slug":"...","answerAccurate":true,"singleUnambiguousKey":true,"naturalTeasQuality":true,"explanationAndRationalesValid":true,"tutorGuidanceSafe":true,"verdict":"PASS","issue":"","suggestedFix":""}]}',
    "",
    `Items (${payload.length}):`,
    JSON.stringify(payload),
  ].join("\n");
}

function extractJsonObject(text: string): unknown {
  const trimmed = text.trim();
  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenceMatch ? fenceMatch[1].trim() : trimmed;
  try {
    return JSON.parse(candidate);
  } catch {
    const start = candidate.indexOf("{");
    const end = candidate.lastIndexOf("}");
    if (start >= 0 && end > start) {
      return JSON.parse(candidate.slice(start, end + 1));
    }
    throw new Error("Could not parse JSON from Haiku response.");
  }
}

async function runClaudeHaiku(prompt: string): Promise<string> {
  return new Promise((resolvePromise, reject) => {
    const child = spawn(
      CLAUDE_BIN,
      ["--print", "--tools", "", "--model", MODEL, "--output-format", "json"],
      { stdio: ["pipe", "pipe", "pipe"] },
    );

    let stdout = "";
    let stderr = "";
    const timer = setTimeout(() => {
      child.kill("SIGKILL");
      reject(new Error("Claude Haiku judge timed out after 180s."));
    }, 180_000);

    child.stdout.on("data", (chunk) => {
      stdout += String(chunk);
    });
    child.stderr.on("data", (chunk) => {
      stderr += String(chunk);
    });
    child.on("error", (err) => {
      clearTimeout(timer);
      reject(err);
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      if (code !== 0) {
        reject(
          new Error(
            `Claude exited with code ${code}: ${stderr.slice(0, 400) || stdout.slice(0, 400)}`,
          ),
        );
        return;
      }
      resolvePromise(stdout);
    });

    child.stdin.write(prompt);
    child.stdin.end();
  });
}

async function judgeBatch(
  batch: CorpusQuestion[],
  attempt = 1,
): Promise<HaikuJudgeItemResult[]> {
  try {
    const rawEnvelope = await runClaudeHaiku(buildJudgePrompt(batch));
    const envelope = JSON.parse(rawEnvelope) as {
      is_error?: boolean;
      result?: string;
    };
    if (envelope.is_error || typeof envelope.result !== "string") {
      throw new Error(`Claude envelope error: ${rawEnvelope.slice(0, 300)}`);
    }
    const parsed = batchResponseSchema.parse(
      extractJsonObject(envelope.result),
    );
    const bySlug = new Map(parsed.results.map((r) => [r.slug, r]));
    const missing = batch.filter((q) => !bySlug.has(q.slug));
    if (missing.length > 0) {
      throw new Error(
        `Missing ${missing.length} slugs in Haiku response: ${missing
          .slice(0, 3)
          .map((q) => q.slug)
          .join(", ")}`,
      );
    }
    return batch.map((q) => {
      const r = bySlug.get(q.slug)!;
      const allPass =
        r.answerAccurate &&
        r.singleUnambiguousKey &&
        r.naturalTeasQuality &&
        r.explanationAndRationalesValid &&
        r.tutorGuidanceSafe;
      return {
        ...r,
        verdict: allPass && r.verdict === "PASS" ? "PASS" : "FIX_REQUIRED",
        section: q.section,
        skillCode: q.skillCode,
        difficulty: q.difficulty,
      };
    });
  } catch (error) {
    if (attempt < 3) {
      return judgeBatch(batch, attempt + 1);
    }
    if (batch.length > 1) {
      const mid = Math.ceil(batch.length / 2);
      const left = await judgeBatch(batch.slice(0, mid), 1);
      const right = await judgeBatch(batch.slice(mid), 1);
      return [...left, ...right];
    }
    throw error;
  }
}

async function main() {
  const args = process.argv.slice(2);
  const options = parseArgs(args);
  const slugsFileArg = args.find((a) => a.startsWith("--slugs-file="));
  if (slugsFileArg) {
    const fileText = await readFile(
      resolve(slugsFileArg.slice("--slugs-file=".length)),
      "utf8",
    );
    const parsed = fileText
      .split(/\r?\n|,/)
      .map((s) => s.trim())
      .filter(Boolean);
    options.slugs = new Set(parsed);
  }

  const all = generateMultiSectionCorpus();
  let targets = all.filter((q) => options.sections.has(q.section));
  if (options.slugs) {
    targets = targets.filter((q) => options.slugs!.has(q.slug));
  }
  if (options.limit) {
    targets = targets.slice(0, options.limit);
  }

  if (targets.length === 0) {
    throw new Error("No questions matched the specified filters.");
  }

  const batches: CorpusQuestion[][] = [];
  for (let i = 0; i < targets.length; i += options.batchSize) {
    batches.push(targets.slice(i, i + options.batchSize));
  }

  console.error(
    `Judging ${targets.length} questions across ${batches.length} batches (model=${MODEL}, concurrency=${options.concurrency})...`,
  );

  const results: HaikuJudgeItemResult[] = [];
  let cursor = 0;
  let completedBatches = 0;

  async function worker() {
    while (true) {
      const index = cursor++;
      if (index >= batches.length) break;
      const batch = batches[index];
      const batchResults = await judgeBatch(batch);
      results.push(...batchResults);
      completedBatches++;
      const flaggedSoFar = results.filter(
        (r) => r.verdict === "FIX_REQUIRED",
      ).length;
      console.error(
        `[${completedBatches}/${batches.length}] judged ${results.length}/${targets.length} (flagged: ${flaggedSoFar})`,
      );
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(options.concurrency, batches.length) }, () =>
      worker(),
    ),
  );

  const flagged = results.filter((r) => r.verdict === "FIX_REQUIRED");
  const passed = results.length - flagged.length;
  const bySection = Object.fromEntries(
    [...new Set(results.map((r) => r.section))].map((section) => {
      const rows = results.filter((r) => r.section === section);
      const fixCount = rows.filter((r) => r.verdict === "FIX_REQUIRED").length;
      return [
        section,
        {
          total: rows.length,
          passed: rows.length - fixCount,
          flagged: fixCount,
        },
      ];
    }),
  );

  const report = {
    generatedAt: new Date().toISOString(),
    model: MODEL,
    totalJudged: results.length,
    passed,
    flaggedCount: flagged.length,
    passRate: Number(((passed / results.length) * 100).toFixed(2)),
    bySection,
    flagged,
  };

  await mkdir(dirname(options.outPath), { recursive: true });
  await writeFile(options.outPath, JSON.stringify(report, null, 2));

  console.log(
    JSON.stringify(
      {
        reportPath: options.outPath,
        model: report.model,
        totalJudged: report.totalJudged,
        passed: report.passed,
        flaggedCount: report.flaggedCount,
        passRate: report.passRate,
        bySection: report.bySection,
      },
      null,
      2,
    ),
  );
}

void main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
