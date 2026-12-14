import { z } from "zod";

export const LEARNER_REPORT_CATEGORIES = [
  "MATHEMATICAL_ERROR",
  "AMBIGUITY",
  "DISTRACTOR_QUALITY",
  "EXPLANATION_QUALITY",
  "ACCESSIBILITY",
  "FORMATTING",
  "OTHER",
] as const;

export const learnerQuestionReportSchema = z.object({
  questionVersionId: z.uuid(),
  attemptId: z.uuid(),
  category: z.enum(LEARNER_REPORT_CATEGORIES),
  details: z.string().trim().min(10).max(5_000),
});

export const practiceSectionSchema = z.enum([
  "MATH",
  "READING",
  "SCIENCE",
  "ENGLISH_LANGUAGE_USAGE",
]);
export type PracticeSection = z.infer<typeof practiceSectionSchema>;
export function parseSection(value: unknown) {
  return practiceSectionSchema.safeParse(value).data;
}

// Mock order and timing: https://help.atitesting.com/what-is-the-time-limit-for-the-ati-teas-version-7/
export const TEAS7_SECTION_META = [
  {
    code: "READING",
    label: "Reading",
    shortLabel: "Reading",
    calculatorAllowed: false,
    blueprintQuestions: 45,
    blueprintMinutes: 55,
  },
  {
    code: "MATH",
    label: "Math",
    shortLabel: "Math",
    calculatorAllowed: true,
    blueprintQuestions: 38,
    blueprintMinutes: 57,
  },
  {
    code: "SCIENCE",
    label: "Science",
    shortLabel: "Science",
    calculatorAllowed: false,
    blueprintQuestions: 50,
    blueprintMinutes: 60,
  },
  {
    code: "ENGLISH_LANGUAGE_USAGE",
    label: "English & Language Usage",
    shortLabel: "English",
    calculatorAllowed: false,
    blueprintQuestions: 37,
    blueprintMinutes: 37,
  },
] as const;

export function timedTestCounts(section?: PracticeSection) {
  const counts = TEAS7_SECTION_META.filter(
    (meta) => !section || meta.code === section,
  ).map((meta) => meta.blueprintQuestions);
  return {
    // The legacy requested_question_count column accepts 1–50. For a full
    // mock it records the largest section. filters.questionCount holds the total.
    requestedQuestionCount: Math.max(...counts),
    questionCount: counts.reduce<number>((sum, count) => sum + count, 0),
  };
}

export const practiceSessionFiltersSchema = z
  .object({
    section: practiceSectionSchema.optional(),
    fullMock: z.boolean().optional(),
    reviewDue: z.boolean().optional(),
    skillCode: z.string().trim().min(1).max(120).optional(),
    difficulty: z
      .enum(["FOUNDATIONAL", "DEVELOPING", "PROFICIENT", "ADVANCED"])
      .optional(),
    questionType: z
      .enum(["SINGLE_CHOICE", "MULTIPLE_SELECT", "NUMERIC", "ORDERED_RESPONSE"])
      .optional(),
    questionCount: z.coerce.number().int().min(1).default(5),
    timingMode: z.enum(["UNTIMED", "TIMED"]).default("UNTIMED"),
    newOnly: z.boolean().default(false),
    missedOnly: z.boolean().default(false),
  })
  .refine(
    (filters) =>
      filters.fullMock
        ? filters.timingMode === "TIMED" &&
          filters.questionCount === timedTestCounts().questionCount
        : filters.questionCount <= 20 ||
          (filters.timingMode === "TIMED" &&
            filters.questionCount ===
              timedTestCounts(filters.section ?? "MATH").questionCount),
    {
      path: ["questionCount"],
      message: "Choose up to 20 practice questions or a complete timed test.",
    },
  )
  .refine((filters) => !(filters.fullMock && filters.section), {
    message: "Choose one section or the full mock.",
  })
  .refine((filters) => !(filters.newOnly && filters.missedOnly), {
    message: "New-only and missed-only filters cannot be combined.",
    path: ["newOnly"],
  });

export type PracticeSessionFilters = z.infer<
  typeof practiceSessionFiltersSchema
>;
