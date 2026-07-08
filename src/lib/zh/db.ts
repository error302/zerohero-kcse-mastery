// Shared DB helpers — single student, single device, single row.
// No auth needed. Onboard creates a Student + Settings on first run.

import { db } from "@/lib/db";
import { ALL_TOPICS, prerequisiteTopicIds } from "@/lib/curriculum";
import { applyReview, initialMasteryState, isTopicUnlocked, type MasteryState } from "@/lib/mastery/engine";

export async function getOrCreateStudent() {
  let student = await db.student.findFirst({
    include: { settings: true, streaks: true },
  });
  if (!student) {
    student = await db.student.create({
      data: {
        name: "Student",
        targetGrade: "A",
        currentForm: 3,
        settings: { create: {} },
      },
      include: { settings: true, streaks: true },
    });
    // Seed mastery records for ALL topics as "available" (no prerequisites lockstep yet)
    await seedInitialMastery(student.id);
  }
  return student;
}

export async function seedInitialMastery(studentId: string) {
  const existing = await db.masteryRecord.count({ where: { studentId } });
  if (existing >= ALL_TOPICS.length) return;

  for (const t of ALL_TOPICS) {
    const prereqs = prerequisiteTopicIds(t.id);
    const unlocked = prereqs.length === 0;
    await db.masteryRecord.upsert({
      where: { studentId_topicId: { studentId, topicId: t.id } },
      create: {
        studentId,
        topicId: t.id,
        unlocked,
        status: unlocked ? "available" : "locked",
      },
      update: {},
    });
  }
}

export async function getAllMastery(studentId: string): Promise<Record<string, MasteryState>> {
  const rows = await db.masteryRecord.findMany({ where: { studentId } });
  const map: Record<string, MasteryState> = {};
  for (const r of rows) {
    map[r.topicId] = {
      easeFactor: r.easeFactor,
      intervalDays: r.intervalDays,
      repetitions: r.repetitions,
      nextReviewAt: r.nextReviewAt,
      lastReviewAt: r.lastReviewAt,
      masteryPct: r.masteryPct,
      bestScorePct: r.bestScorePct,
      attemptsCount: r.attemptsCount,
      status: r.status as MasteryState["status"],
      unlocked: r.unlocked,
    };
  }
  return map;
}

/** Re-evaluate which topics should be unlocked based on prerequisite mastery. */
export async function refreshUnlocks(studentId: string) {
  const mastery = await getAllMastery(studentId);
  for (const t of ALL_TOPICS) {
    const prereqs = prerequisiteTopicIds(t.id);
    const shouldUnlock = isTopicUnlocked(prereqs, mastery);
    const existing = await db.masteryRecord.findUnique({
      where: { studentId_topicId: { studentId, topicId: t.id } },
    });
    if (!existing) continue;
    const newStatus = !shouldUnlock
      ? "locked"
      : existing.status === "locked"
      ? "available"
      : existing.status;
    if (existing.unlocked !== shouldUnlock || existing.status !== newStatus) {
      await db.masteryRecord.update({
        where: { id: existing.id },
        data: { unlocked: shouldUnlock, status: newStatus },
      });
      mastery[t.id] = { ...mastery[t.id]!, unlocked: shouldUnlock, status: newStatus as MasteryState["status"] };
    }
  }
  return mastery;
}

export async function recordQuizAttempt(
  studentId: string,
  topicId: string,
  responses: Array<{ qId?: string; picked?: number; correct?: boolean; timeMs?: number }>,
  mode: "practice" | "exam" | "daily",
  now: Date = new Date()
) {
  const total = responses.length;
  const correct = responses.filter((r) => r.correct).length;
  const scorePct = total > 0 ? Math.round((correct / total) * 100) : 0;

  const prev = await db.masteryRecord.findUnique({
    where: { studentId_topicId: { studentId, topicId } },
  });
  if (!prev) throw new Error("No mastery record for topic");

  const prevMastery: MasteryState = {
    easeFactor: prev.easeFactor,
    intervalDays: prev.intervalDays,
    repetitions: prev.repetitions,
    nextReviewAt: prev.nextReviewAt,
    lastReviewAt: prev.lastReviewAt,
    masteryPct: prev.masteryPct,
    bestScorePct: prev.bestScorePct,
    attemptsCount: prev.attemptsCount,
    status: prev.status as MasteryState["status"],
    unlocked: prev.unlocked,
  };
  const next = applyReview(prevMastery, scorePct, now);

  await db.masteryRecord.update({
    where: { id: prev.id },
    data: {
      easeFactor: next.easeFactor,
      intervalDays: next.intervalDays,
      repetitions: next.repetitions,
      nextReviewAt: next.nextReviewAt,
      lastReviewAt: next.lastReviewAt,
      masteryPct: next.masteryPct,
      bestScorePct: next.bestScorePct,
      attemptsCount: next.attemptsCount,
      status: next.status,
    },
  });

  await db.quizAttempt.create({
    data: {
      studentId,
      topicId,
      responses: JSON.stringify(responses),
      scorePct,
      total,
      correct,
      mode,
    },
  });

  const dateStr = now.toISOString().slice(0, 10);
  await db.streak.upsert({
    where: { studentId_date: { studentId, date: dateStr } },
    create: { studentId, date: dateStr, minutes: 0 },
    update: {},
  });

  await refreshUnlocks(studentId);

  return {
    scorePct,
    total,
    correct,
    newStatus: next.status,
    masteryPct: next.masteryPct,
    bestScorePct: next.bestScorePct,
  };
}

export async function addStudyMinutes(
  studentId: string,
  minutes: number,
  kind: string,
  topicId?: string,
  subjectId?: string
) {
  await db.studySession.create({
    data: { studentId, minutes, kind, topicId, subjectId },
  });
  const dateStr = new Date().toISOString().slice(0, 10);
  await db.streak.upsert({
    where: { studentId_date: { studentId, date: dateStr } },
    create: { studentId, date: dateStr, minutes },
    update: { minutes: { increment: minutes } },
  });
}

export async function computeStreak(
  studentId: string
): Promise<{ current: number; longest: number; totalDays: number; todayMinutes: number }> {
  const rows = await db.streak.findMany({
    where: { studentId },
    orderBy: { date: "asc" },
  });
  if (rows.length === 0) return { current: 0, longest: 0, totalDays: 0, todayMinutes: 0 };

  const today = new Date();
  const todayStr = today.toISOString().slice(0, 10);
  let current = 0;
  const cursor = new Date(today);
  if (!rows.find((r) => r.date === todayStr)) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (true) {
    const ds = cursor.toISOString().slice(0, 10);
    if (rows.find((r) => r.date === ds)) {
      current += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else break;
  }

  let longest = 0;
  let run = 0;
  let prevDate: Date | null = null;
  for (const r of rows) {
    const d = new Date(r.date + "T00:00:00Z");
    if (prevDate) {
      const diffDays = Math.round((d.getTime() - prevDate.getTime()) / 86_400_000);
      if (diffDays === 1) run += 1;
      else run = 1;
    } else {
      run = 1;
    }
    if (run > longest) longest = run;
    prevDate = d;
  }

  const todayRow = rows.find((r) => r.date === todayStr);
  return {
    current,
    longest: Math.max(longest, current),
    totalDays: rows.length,
    todayMinutes: todayRow?.minutes ?? 0,
  };
}
