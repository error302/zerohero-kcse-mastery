// Mastery engine — SM-2 spaced repetition, prerequisite gating, E→A contract.
//
// SM-2 reference: https://www.supermemo.com/en/blog/application-of-a-computer-to-improve-the-results-obtained-in-working-with-the-supermemo-method
//
// Quality of response q (0..5):
//   5 - perfect response
//   4 - correct after hesitation
//   3 - correct with serious effort
//   2 - incorrect but easy to recall
//   1 - incorrect, but correct answer seemed familiar
//   0 - complete blackout
//
// We translate quiz score% into q for the SM-2 update.

export interface MasteryState {
  easeFactor: number;     // >= 1.3
  intervalDays: number;
  repetitions: number;
  nextReviewAt: Date;
  lastReviewAt: Date | null;
  masteryPct: number;     // 0..100 weighted blend
  bestScorePct: number;
  attemptsCount: number;
  status: "locked" | "available" | "learning" | "mastered";
  unlocked: boolean;
}

export const MASTERY_THRESHOLD = 80; // % to mark topic "mastered" and unlock dependents
export const DEFAULT_EASE = 2.5;
export const MIN_EASE = 1.3;

/** Map a quiz score (0-100) to an SM-2 quality grade (0-5). */
export function scoreToQuality(scorePct: number): number {
  if (scorePct >= 90) return 5;
  if (scorePct >= 80) return 4;
  if (scorePct >= 65) return 3;
  if (scorePct >= 50) return 2;
  if (scorePct >= 30) return 1;
  return 0;
}

/**
 * Apply the SM-2 algorithm to a single review.
 * Returns the new mastery state. Pure function — caller persists.
 */
export function applyReview(
  prev: MasteryState,
  scorePct: number,
  now: Date = new Date()
): MasteryState {
  const q = scoreToQuality(scorePct);
  let { easeFactor, intervalDays, repetitions } = prev;
  const bestScorePct = Math.max(prev.bestScorePct, scorePct);
  const attemptsCount = prev.attemptsCount + 1;

  if (q >= 3) {
    if (repetitions === 0) {
      intervalDays = 1;
    } else if (repetitions === 1) {
      intervalDays = 6;
    } else {
      intervalDays = Math.round(intervalDays * easeFactor);
    }
    repetitions += 1;
  } else {
    // Failed — reset
    repetitions = 0;
    intervalDays = 0;
  }

  easeFactor = easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  if (easeFactor < MIN_EASE) easeFactor = MIN_EASE;

  const nextReviewAt = new Date(now);
  nextReviewAt.setDate(nextReviewAt.getDate() + intervalDays);

  // Weighted mastery percentage:
  //  - 60% from best score (cap 100)
  //  - 25% from recency (full if just reviewed; fades over 14 days)
  //  - 15% from reps (max 5 reps → full)
  const recencyDays = (now.getTime() - (prev.lastReviewAt?.getTime() ?? now.getTime())) / 86_400_000;
  const recencyPct = Math.max(0, 100 - (recencyDays / 14) * 100);
  const repsPct = Math.min(100, (repetitions / 5) * 100);
  const masteryPct = Math.round(
    0.6 * bestScorePct + 0.25 * recencyPct + 0.15 * repsPct
  );

  const mastered = bestScorePct >= MASTERY_THRESHOLD && masteryPct >= MASTERY_THRESHOLD;
  const status: MasteryState["status"] = mastered
    ? "mastered"
    : attemptsCount > 0
    ? "learning"
    : prev.status;

  return {
    easeFactor,
    intervalDays,
    repetitions,
    nextReviewAt,
    lastReviewAt: now,
    masteryPct,
    bestScorePct,
    attemptsCount,
    status,
    unlocked: prev.unlocked,
  };
}

/** Initial state for a brand-new topic. */
export function initialMasteryState(unlocked = true): MasteryState {
  return {
    easeFactor: DEFAULT_EASE,
    intervalDays: 0,
    repetitions: 0,
    nextReviewAt: new Date(),
    lastReviewAt: null,
    masteryPct: 0,
    bestScorePct: 0,
    attemptsCount: 0,
    status: unlocked ? "available" : "locked",
    unlocked,
  };
}

/**
 * Decide whether a topic should be unlocked given current mastery of its prerequisites.
 * Rule: ALL prerequisites must be "mastered" (bestScorePct >= MASTERY_THRESHOLD).
 * Topics with no prerequisites are always unlocked.
 */
export function isTopicUnlocked(
  prerequisites: string[],
  masteryByTopic: Record<string, MasteryState>
): boolean {
  if (prerequisites.length === 0) return true;
  return prerequisites.every((p) => {
    const m = masteryByTopic[p];
    return !!m && m.bestScorePct >= MASTERY_THRESHOLD;
  });
}

/** Compute the E→A grade contract — what % of the curriculum is mastered. */
export function computeOverallMastery(masteryByTopic: Record<string, MasteryState>): {
  mastered: number;
  learning: number;
  available: number;
  locked: number;
  overallPct: number;
} {
  const states = Object.values(masteryByTopic);
  const mastered = states.filter((s) => s.status === "mastered").length;
  const learning = states.filter((s) => s.status === "learning").length;
  const available = states.filter((s) => s.status === "available").length;
  const locked = states.filter((s) => s.status === "locked").length;
  const overallPct = states.length
    ? Math.round((mastered / states.length) * 100)
    : 0;
  return { mastered, learning, available, locked, overallPct };
}

/** Convert a mastery % (0-100) into a Kenyan KCSE-style grade (E..A). */
export function masteryToGrade(pct: number): string {
  if (pct >= 80) return "A";
  if (pct >= 75) return "A-";
  if (pct >= 70) return "B+";
  if (pct >= 65) return "B";
  if (pct >= 60) return "B-";
  if (pct >= 55) return "C+";
  if (pct >= 50) return "C";
  if (pct >= 45) return "C-";
  if (pct >= 40) return "D+";
  if (pct >= 35) return "D";
  if (pct >= 30) return "D-";
  return "E";
}

/** Grade → points (KCSE 12-point scale). */
export function gradeToPoints(grade: string): number {
  const map: Record<string, number> = {
    A: 12, "A-": 11, "B+": 10, B: 9, "B-": 8,
    "C+": 7, C: 6, "C-": 5, "D+": 4, D: 3, "D-": 2, E: 1,
  };
  return map[grade] ?? 1;
}
