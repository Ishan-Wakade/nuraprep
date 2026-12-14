import type { SectionDraft } from "./multi-section-corpus";
import { clinical } from "./reading/clinical";
import { essays } from "./reading/essays";
import { explainers } from "./reading/explainers";
import { history } from "./reading/history";
import { reports } from "./reading/reports";
import { strategies } from "./reading/strategies";
import type { Book } from "./reading/types";

type Skill = keyof typeof strategies;
export type ReadingVariant = SectionDraft & { skillCode: `READING.${Skill}` };

const levels = {
  FOUNDATIONAL: [75, "A direct textual clue helps the reader"],
  DEVELOPING: [85, "The reader must interpret a paraphrase to"],
  PROFICIENT: [95, "The reader must connect separate clues to"],
  ADVANCED: [110, "The reader must weigh competing interpretations to"],
} as const;

function buildPassage({
  slug,
  title,
  genre,
  paragraphs: text,
  questions,
}: Book): ReadingVariant[] {
  const paragraphs = text.map((text, i) => ({
    id: `p${i + 1}`,
    label: String(i + 1),
    text,
  }));
  return (Object.keys(strategies) as Skill[]).map((skill): ReadingVariant => {
    const [
      difficulty,
      prompt,
      correct,
      explanation,
      first,
      second,
      third,
      quote,
    ] = questions[skill];
    const [seconds, reason] = levels[difficulty];
    const [task, check, hint, reflectionPrompt] = strategies[skill];
    const target = quote && paragraphs.find((p) => p.text.includes(quote));
    if (quote && !target)
      throw new Error(`${slug}: missing excerpt "${quote}"`);
    const itemSlug = `reading-${slug}-${skill.toLowerCase().replaceAll("_", "-")}`;
    // Keep the key stable when other passages are added or reordered.
    const position =
      Array.from(itemSlug).reduce(
        (hash, c) => Math.imul(hash ^ c.charCodeAt(0), 16777619),
        2166136261,
      ) >>> 0;
    const options: [string, string | null][] = [first, second, third];
    options.splice(position >>> 30, 0, [correct, null]);
    const ids = ["a", "b", "c", "d"];
    const distractorRationales: Record<string, string> = {};
    const choices = options.map(([content, why], i) => {
      if (why) distractorRationales[ids[i]] = why;
      return { id: ids[i], content };
    });
    return {
      slug: itemSlug,
      skillCode: `READING.${skill}`,
      difficulty,
      difficultyRationale: `${reason} ${task}.`,
      estimatedSeconds: seconds,
      tutorGuidance: {
        steps: [
          { id: "socratic-check", kind: "SOCRATIC_QUESTION", content: check },
          { id: "strategy-hint", kind: "HINT", content: hint },
        ],
        reflectionPrompt,
      },
      content: {
        questionType: "SINGLE_CHOICE",
        prompt,
        choices,
        explanation,
        distractorRationales,
        answerSpec: { type: "single_choice", choiceId: ids[position >>> 30] },
        stimulus: {
          type: "passage",
          title,
          genre,
          paragraphs,
          ...(target && quote
            ? { highlightedSpans: [{ paragraphId: target.id, quote }] }
            : {}),
        },
      },
    };
  });
}

export function generateReadingVariants(): ReadingVariant[] {
  return [
    ...clinical,
    ...reports,
    ...explainers,
    ...essays,
    ...history,
  ].flatMap(buildPassage);
}
