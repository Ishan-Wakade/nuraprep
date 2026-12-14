import type {
  MathVerificationSpec,
  QuestionContent,
  QuestionStimulus,
  TutorGuidance,
} from "@/lib/questions/contracts";

export const skills = {
  circulatory: "SCIENCE.CARDIOVASCULAR_RESPIRATORY",
  digestive: "SCIENCE.DIGESTIVE_RENAL",
  nervous: "SCIENCE.NERVOUS_ENDOCRINE",
  immune: "SCIENCE.IMMUNE_MUSCULOSKELETAL",
  cell: "SCIENCE.CELL_BIOLOGY",
  genetics: "SCIENCE.GENETICS_HEREDITY",
  macro: "SCIENCE.MICROBIOLOGY_MACROMOLECULES",
  atomic: "SCIENCE.ATOMIC_PERIODIC",
  reaction: "SCIENCE.REACTIONS_STOICHIOMETRY",
  solution: "SCIENCE.SOLUTIONS_PH",
  design: "SCIENCE.EXPERIMENTAL_DESIGN",
  data: "SCIENCE.SCIENTIFIC_DATA",
} as const;

export type Skill = keyof typeof skills;
type Figure = Extract<QuestionStimulus, { type: "diagram_figure" }>;
export type ScienceVariant = {
  slug: string;
  skillCode: (typeof skills)[Skill];
  content: QuestionContent;
  verificationSpec?: MathVerificationSpec;
};

export function figure(
  kind: Figure["kind"],
  title: string,
  accessibleDescription: string,
  labels: string[],
  facts?: [key: string, value: string][],
): Figure {
  return {
    type: "diagram_figure",
    kind,
    title,
    accessibleDescription,
    labels: labels.map((label, index) => ({
      id: `label-${index + 1}`,
      text: label,
    })),
    ...(facts && { rows: facts.map(([key, value]) => ({ key, value })) }),
  };
}

export function table(
  caption: string,
  columns: string[],
  rows: (string | number)[][],
): QuestionStimulus {
  return {
    type: "table",
    caption,
    columns,
    rows: rows.map((row) => row.map(String)),
  };
}

type Alternative = [text: string, reason: string];
const levels = {
  F: ["FOUNDATIONAL", 45],
  D: ["DEVELOPING", 55],
  P: ["PROFICIENT", 70],
  A: ["ADVANCED", 90],
} as const;
export type Level = keyof typeof levels;
export type Coaching = [
  level: Level,
  question: string,
  hint: string,
  reflection: string,
];
export type Item = [
  skill: Skill,
  key: string,
  level: Level,
  prompt: string,
  answer: string,
  explanation: string,
  first: Alternative,
  second: Alternative,
  third: Alternative,
  question: string,
  hint: string,
  reflection: string,
  stimulus?: QuestionStimulus,
];

const topics = {
  circulatory: "blood flow and gas exchange",
  digestive: "digestion and renal function",
  nervous: "neural and hormonal regulation",
  immune: "body defenses and tissue function",
  cell: "cell structure and division",
  genetics: "gene expression and inheritance",
  macro: "microbes and biological molecules",
  atomic: "atomic structure and bonding",
  reaction: "chemical reactions",
  solution: "solution properties",
  design: "experimental design",
  data: "scientific measurement",
} as const;

export function teach(
  item: ScienceVariant,
  [level, question, hint, reflection]: Coaching,
) {
  const [difficulty, estimatedSeconds] = levels[level];
  const skill = (Object.keys(skills) as Skill[]).find(
    (k) => skills[k] === item.skillCode,
  )!;
  const topic = topics[skill];
  const rationale =
    item.content.questionType === "NUMERIC"
      ? {
          F: "One familiar relationship gives the result in a single arithmetic step.",
          D: "The learner must select the appropriate relationship and apply it to the given quantities.",
          P: "The learner must connect the underlying model to a calculation involving multiple steps.",
          A: "The learner must reconcile several constraints before computing the requested quantity.",
        }
      : {
          F: `The learner recalls one core fact about ${topic} from a direct description.`,
          D: `The learner applies a familiar principle of ${topic} to a specific observation.`,
          P: `The learner connects clues about ${topic} to distinguish competing explanations or predictions.`,
          A: `The learner integrates multiple relationships in ${topic} to infer the outcome under changed conditions.`,
        };
  const tutorGuidance: TutorGuidance = {
    steps: [
      { id: "socratic-check", kind: "SOCRATIC_QUESTION", content: question },
      { id: "mechanism-hint", kind: "HINT", content: hint },
    ],
    reflectionPrompt: reflection,
  };
  return {
    ...item,
    difficulty,
    estimatedSeconds,
    difficultyRationale: rationale[level],
    tutorGuidance,
  };
}
export function buildChoiceScience(
  slug: string,
  skillCode: (typeof skills)[Skill],
  prompt: string,
  correct: string,
  explanation: string,
  distractors: readonly [
    readonly [string, string],
    readonly [string, string],
    readonly [string, string],
  ],
  rotation: number,
  stimulus?: QuestionStimulus,
): ScienceVariant {
  const slots: Array<{ content: string; rationale: string | null }> = [
    { content: correct, rationale: null },
    ...distractors.map(([content, rationale]) => ({ content, rationale })),
  ];
  const offset = rotation % 4;
  const rotated = slots.map((_, i) => slots[(i + offset) % 4]!);
  const ids = ["a", "b", "c", "d"] as const;
  const choices = rotated.map((entry, i) => ({
    id: ids[i]!,
    content: entry.content,
  }));
  const correctIndex = rotated.findIndex((entry) => entry.rationale === null);
  const distractorRationales: Record<string, string> = {};
  rotated.forEach((entry, i) => {
    if (entry.rationale !== null)
      distractorRationales[ids[i]!] = entry.rationale;
  });
  return {
    slug,
    skillCode,
    content: {
      questionType: "SINGLE_CHOICE",
      prompt,
      ...(stimulus ? { stimulus } : {}),
      choices,
      answerSpec: { type: "single_choice", choiceId: ids[correctIndex]! },
      explanation,
      distractorRationales,
    },
  };
}
