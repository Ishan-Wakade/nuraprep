export type ReviewAttempt = {
  questionId: string;
  skillCode: string;
  submittedAt: Date;
  correct: boolean;
  confidence: number | null;
};

const DAY_MS = 86_400_000;
const BOX_INTERVALS_DAYS = [0, 1, 3, 7, 14, 30] as const;
const RECENT_MISS_DAYS = 7;

export function buildSpacedRepetitionQueue({
  attempts,
  now,
}: {
  attempts: readonly ReviewAttempt[];
  now: Date;
}) {
  const nowMs = now.getTime();
  const history = new Map<string, ReviewAttempt[]>();
  for (const attempt of attempts) {
    if (!(attempt.submittedAt.getTime() <= nowMs)) continue;
    const previous = history.get(attempt.questionId);
    if (previous) previous.push(attempt);
    else history.set(attempt.questionId, [attempt]);
  }

  const dueItems = [...history.entries()]
    .map(([questionId, questionAttempts]) => {
      questionAttempts.sort(
        (a, b) =>
          b.submittedAt.getTime() - a.submittedAt.getTime() ||
          // At the same timestamp, use the more conservative evidence first.
          Number(a.correct) - Number(b.correct) ||
          (a.confidence ?? 3) - (b.confidence ?? 3) ||
          compareIds(a.skillCode, b.skillCode),
      );
      const latest = questionAttempts[0];
      let correctStreak = 0;
      let confidenceTotal = 0;
      for (const attempt of questionAttempts) {
        if (!attempt.correct) break;
        correctStreak += 1;
        confidenceTotal += attempt.confidence ?? 3;
      }

      const box = Math.min(correctStreak, BOX_INTERVALS_DAYS.length - 1);
      const ease = correctStreak
        ? 0.5 + confidenceTotal / correctStreak / 6
        : 0;
      const intervalDays = BOX_INTERVALS_DAYS[box] * ease;
      const lastAttemptMs = latest.submittedAt.getTime();
      const nextReviewAt = new Date(lastAttemptMs + intervalDays * DAY_MS);
      const recentlyMissed =
        !latest.correct && nowMs - lastAttemptMs <= RECENT_MISS_DAYS * DAY_MS;
      const reason = recentlyMissed
        ? "Missed within the last week."
        : !latest.correct
          ? "The last answer was incorrect."
          : latest.confidence !== null && latest.confidence <= 2
            ? "Review is due after a correct answer with low confidence."
            : "The scheduled review is due.";

      return {
        questionId,
        skillCode: latest.skillCode,
        correctStreak,
        box,
        ease,
        nextReviewAt,
        recentlyMissed,
        reason,
      };
    })
    .filter((item) => item.nextReviewAt.getTime() <= nowMs)
    .sort(
      (a, b) =>
        Number(b.recentlyMissed) - Number(a.recentlyMissed) ||
        a.nextReviewAt.getTime() - b.nextReviewAt.getTime() ||
        compareIds(a.questionId, b.questionId),
    );

  const skills = new Map<string, { skillCode: string; reason: string }>();
  for (const { skillCode, reason } of dueItems) {
    if (!skills.has(skillCode)) skills.set(skillCode, { skillCode, reason });
  }

  return {
    dueItems,
    dueQuestionIds: dueItems.map(({ questionId }) => questionId),
    dueSkills: [...skills.values()],
  };
}

function compareIds(a: string, b: string) {
  if (a === b) return 0;
  return a < b ? -1 : 1;
}
