export type ItemCalibrationAttempt = {
  learnerOverallAccuracy: number;
  correct: boolean;
  selectedChoiceId?: string | null;
  elapsedMilliseconds: number;
};

export type QualityFlagCode =
  | "NEGATIVE_DISCRIMINATION"
  | "DISTRACTOR_OUTPERFORMS_KEY"
  | "TOO_EASY"
  | "TOO_HARD"
  | "HIGH_REPORT_RATE";

export type QualityFlag = {
  code: QualityFlagCode;
  severity: "warning" | "critical";
  message: string;
};

export type QuestionCalibrationSummary = {
  questionVersionId: string;
  attemptCount: number;
  pValue: number | null;
  discriminationIndex: number | null;
  medianElapsedMs: number | null;
  distractorSelectionRates: Record<string, number>;
  reportRate: number;
  flags: QualityFlag[];
};

const MIN_ATTEMPTS_FOR_P_VALUE = 5;
const MIN_ATTEMPTS_FOR_DISCRIMINATION = 8;

export function calibrateQuestionVersion({
  questionVersionId,
  attempts,
  reportCount = 0,
  correctChoiceId,
}: {
  questionVersionId: string;
  attempts: ItemCalibrationAttempt[];
  reportCount?: number;
  correctChoiceId?: string;
}): QuestionCalibrationSummary {
  const attemptCount = attempts.length;
  const reportRate = attemptCount > 0 ? reportCount / attemptCount : 0;

  if (attemptCount === 0) {
    return {
      questionVersionId,
      attemptCount: 0,
      pValue: null,
      discriminationIndex: null,
      medianElapsedMs: null,
      distractorSelectionRates: {},
      reportRate: 0,
      flags:
        reportCount >= 2
          ? [
              {
                code: "HIGH_REPORT_RATE",
                severity: "critical",
                message: `${reportCount} learner reports filed with zero recorded attempts.`,
              },
            ]
          : [],
    };
  }

  const correctCount = attempts.filter((attempt) => attempt.correct).length;
  const pValue = correctCount / attemptCount;

  const sortedTimes = attempts
    .map((attempt) => attempt.elapsedMilliseconds)
    .sort((left, right) => left - right);
  const middle = Math.floor(sortedTimes.length / 2);
  const medianElapsedMs =
    sortedTimes.length % 2 === 1
      ? sortedTimes[middle]!
      : Math.round((sortedTimes[middle - 1]! + sortedTimes[middle]!) / 2);

  const choiceCounts = new Map<string, number>();
  for (const attempt of attempts) {
    if (!attempt.selectedChoiceId) continue;
    choiceCounts.set(
      attempt.selectedChoiceId,
      (choiceCounts.get(attempt.selectedChoiceId) ?? 0) + 1,
    );
  }
  const distractorSelectionRates: Record<string, number> = {};
  for (const [choiceId, count] of choiceCounts) {
    if (choiceId === correctChoiceId) continue;
    distractorSelectionRates[choiceId] = count / attemptCount;
  }

  let discriminationIndex: number | null = null;
  if (attemptCount >= MIN_ATTEMPTS_FOR_DISCRIMINATION) {
    const byAbility = [...attempts].sort(
      (left, right) =>
        right.learnerOverallAccuracy - left.learnerOverallAccuracy,
    );
    const groupSize = Math.max(2, Math.floor(attemptCount * 0.27));
    const upper = byAbility.slice(0, groupSize);
    const lower = byAbility.slice(-groupSize);
    const upperRate =
      upper.filter((item) => item.correct).length / upper.length;
    const lowerRate =
      lower.filter((item) => item.correct).length / lower.length;
    discriminationIndex = Number((upperRate - lowerRate).toFixed(4));
  }

  const flags: QualityFlag[] = [];

  if (discriminationIndex !== null && discriminationIndex < 0) {
    flags.push({
      code: "NEGATIVE_DISCRIMINATION",
      severity: "critical",
      message: `Higher-scoring learners underperformed lower-scoring learners (D=${discriminationIndex.toFixed(2)}). Check for an ambiguous stem or miskeyed answer.`,
    });
  }

  for (const [choiceId, rate] of Object.entries(distractorSelectionRates)) {
    if (attemptCount >= MIN_ATTEMPTS_FOR_P_VALUE && rate > pValue) {
      flags.push({
        code: "DISTRACTOR_OUTPERFORMS_KEY",
        severity: "critical",
        message: `Distractor "${choiceId}" was chosen ${(rate * 100).toFixed(1)}% vs keyed answer ${(pValue * 100).toFixed(1)}%.`,
      });
    }
  }

  if (attemptCount >= MIN_ATTEMPTS_FOR_P_VALUE && pValue > 0.95) {
    flags.push({
      code: "TOO_EASY",
      severity: "warning",
      message: `Item difficulty p=${pValue.toFixed(2)} exceeds 0.95.`,
    });
  } else if (attemptCount >= MIN_ATTEMPTS_FOR_P_VALUE && pValue < 0.2) {
    flags.push({
      code: "TOO_HARD",
      severity: "warning",
      message: `Item difficulty p=${pValue.toFixed(2)} is below 0.20.`,
    });
  }

  if (reportCount >= 2 && reportRate >= 0.05) {
    flags.push({
      code: "HIGH_REPORT_RATE",
      severity: "critical",
      message: `${reportCount} reports across ${attemptCount} attempts (${(reportRate * 100).toFixed(1)}%).`,
    });
  }

  return {
    questionVersionId,
    attemptCount,
    pValue: Number(pValue.toFixed(4)),
    discriminationIndex,
    medianElapsedMs,
    distractorSelectionRates,
    reportRate: Number(reportRate.toFixed(4)),
    flags,
  };
}

export function calibrateQuestionBank(
  items: Parameters<typeof calibrateQuestionVersion>[0][],
): QuestionCalibrationSummary[] {
  return items
    .map(calibrateQuestionVersion)
    .sort(
      (left, right) =>
        right.flags.filter((flag) => flag.severity === "critical").length -
          left.flags.filter((flag) => flag.severity === "critical").length ||
        right.flags.length - left.flags.length ||
        left.questionVersionId.localeCompare(right.questionVersionId),
    );
}
