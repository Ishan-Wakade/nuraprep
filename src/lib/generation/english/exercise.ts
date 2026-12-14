import type { QuestionContent } from "@/lib/questions/contracts";
import type { SectionDraft } from "../multi-section-corpus";
import { strategies, type Strategy } from "./strategies";

export type Clause = readonly [topic: string, first: string, second: string];

type Distractors = readonly [
  readonly [choice: string, whyWrong: string],
  readonly [choice: string, whyWrong: string],
  readonly [choice: string, whyWrong: string],
];

export type TutorGuidanceOverride = {
  question?: string;
  hint?: string;
  reflectionPrompt?: string;
};

export type Exercise = {
  prompt: string;
  answer: string;
  explanation: string;
  distractors: Distractors;
  stimulus?: QuestionContent["stimulus"];
  strategy?: Strategy;
  tutorGuidanceOverride?: TutorGuidanceOverride;
};

export function withGuidance(
  item: Exercise,
  tutorGuidanceOverride: TutorGuidanceOverride,
): Exercise {
  return { ...item, tutorGuidanceOverride };
}

export function exercise(
  topic: string,
  task: string,
  markedText: string,
  answer: string,
  explanation: string,
  distractors: Distractors,
): Exercise {
  const [contextBefore, underlinedSpan, contextAfter] = markedText.split("|");
  if (!underlinedSpan?.trim() || contextAfter === undefined) {
    throw new Error(`Malformed English exercise for ${topic}`);
  }
  const anchor = topic.replace(/ \d+$/, "");
  return {
    prompt: `In ${anchor}, ${task[0].toLowerCase()}${task.slice(1)}`,
    answer,
    explanation,
    distractors,
    stimulus: inlineText(contextBefore, underlinedSpan, contextAfter),
  };
}

export function direct(
  strategy: Strategy,
  prompt: string,
  answer: string,
  explanation: string,
  ...distractors: Distractors
): Exercise {
  const [stem, excerpt] = prompt.split("\n\n", 2);
  const markedExcerpt =
    excerpt ?? prompt.match(/[“"]([^”"]+)[”"]/)?.[1] ?? stem;
  const [before, span, after] = markedExcerpt.split("|");
  return {
    prompt: stem,
    answer,
    explanation,
    distractors,
    strategy,
    stimulus:
      span === undefined
        ? inlineText("", before, "")
        : inlineText(before, span, after ?? ""),
  };
}

function inlineText(
  contextBefore: string,
  underlinedSpan: string,
  contextAfter: string,
): QuestionContent["stimulus"] {
  const before = contextBefore + (underlinedSpan.match(/^\s+/)?.[0] ?? "");
  const after = (underlinedSpan.match(/\s+$/)?.[0] ?? "") + contextAfter;
  const quote = !before.trim() || !after.trim();
  return {
    type: "inline_text_edit",
    contextBefore: quote ? `“${before}` : before,
    underlinedSpan: underlinedSpan.trim(),
    contextAfter: quote ? `${after}”` : after,
  };
}

export function toEnglishVariant(
  skill: string,
  index: number,
  item: Exercise,
): SectionDraft {
  const slug = `english-${skill.toLowerCase().replaceAll("_", "-")}-${String(index + 1).padStart(3, "0")}`;
  const options = [
    { content: item.answer, rationale: null },
    ...item.distractors.map(([content, rationale]) => ({ content, rationale })),
  ];
  const ids = ["a", "b", "c", "d"] as const;
  const offset = index % ids.length;
  const choices = ids.map((id, slot) => ({
    id,
    content: options[(slot + offset) % ids.length].content,
  }));
  const distractorRationales = Object.fromEntries(
    item.distractors.map(([, rationale], distractor) => [
      ids[(distractor + 1 + ids.length - offset) % ids.length],
      rationale,
    ]),
  );
  const { difficulty, difficultyRationale, estimatedSeconds, tutorGuidance } =
    strategies[item.strategy ?? defaultStrategy(skill, item.prompt)];
  const resolvedTutorGuidance = item.tutorGuidanceOverride
    ? {
        steps: [
          {
            id: "socratic-check" as const,
            kind: "SOCRATIC_QUESTION" as const,
            content:
              item.tutorGuidanceOverride.question ??
              tutorGuidance.steps[0].content,
          },
          {
            id: "strategy-hint" as const,
            kind: "HINT" as const,
            content:
              item.tutorGuidanceOverride.hint ?? tutorGuidance.steps[1].content,
          },
        ],
        reflectionPrompt:
          item.tutorGuidanceOverride.reflectionPrompt ??
          tutorGuidance.reflectionPrompt,
      }
    : tutorGuidance;

  return {
    slug,
    skillCode: `ENGLISH.${skill}`,
    difficulty,
    difficultyRationale,
    estimatedSeconds,
    tutorGuidance: resolvedTutorGuidance,
    content: {
      questionType: "SINGLE_CHOICE",
      prompt: item.prompt,
      stimulus: item.stimulus,
      choices,
      answerSpec: {
        type: "single_choice",
        choiceId: ids[(ids.length - offset) % ids.length],
      },
      explanation: item.explanation,
      distractorRationales,
    },
  };
}

function defaultStrategy(skill: string, prompt: string): Strategy {
  switch (skill) {
    case "SPELLING_MECHANICS":
      return "spelling";
    case "PUNCTUATION_CLAUSES":
      if (prompt.includes("introduce the list")) return "colon";
      if (prompt.includes("jointly own")) return "apostrophe";
      if (prompt.includes("introductory")) return "intro";
      return "clause";
    case "AGREEMENT_GRAMMAR":
      return prompt.includes("serial identification")
        ? "antecedent"
        : "subject";
    case "SENTENCE_STRUCTURE":
      if (prompt.includes("parallel")) return "parallel";
      if (prompt.includes("opening action")) return "modifier";
      if (prompt.includes("fragments")) return "fragmentClause";
      return "transition";
    case "CLARITY_TONE":
      return "register";
    case "WRITING_PROCESS":
      return "transition";
    case "CONTEXT_VOCABULARY":
      return "context";
    case "MORPHOLOGY_ROOTS":
      return "wordParts";
    case "PRECISION_STYLE":
      if (/comparison|saline|remaining|slides/.test(prompt))
        return "comparison";
      if (
        /since|training log|recovery note|supply setup|shift note/.test(prompt)
      )
        return "time";
      if (/medication check|nursing log|chart entry|chemistry lab/.test(prompt))
        return "adverb";
      return "usage";
    default:
      throw new Error(`Missing English strategy for ${skill}`);
  }
}
