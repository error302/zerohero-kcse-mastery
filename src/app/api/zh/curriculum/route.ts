// GET /api/zh/curriculum → all subjects + topics with mastery state merged in.
import { NextResponse } from "next/server";
import { SUBJECTS, prerequisiteTopicIds } from "@/lib/curriculum";
import { getOrCreateStudent, getAllMastery } from "@/lib/zh/db";

export async function GET() {
  const student = await getOrCreateStudent();
  const mastery = await getAllMastery(student.id);

  const subjects = SUBJECTS.map((s) => ({
    id: s.id,
    name: s.name,
    emoji: s.emoji,
    color: s.color,
    order: s.order,
    topics: s.topics.map((t) => {
      const m = mastery[t.id];
      const prereqs = prerequisiteTopicIds(t.id);
      return {
        id: t.id,
        form: t.form,
        code: t.code,
        title: t.title,
        summary: t.summary,
        estMinutes: t.estMinutes,
        prerequisites: prereqs,
        mastery: m
          ? {
              status: m.status,
              masteryPct: m.masteryPct,
              bestScorePct: m.bestScorePct,
              attemptsCount: m.attemptsCount,
              unlocked: m.unlocked,
              nextReviewAt: m.nextReviewAt,
              repetitions: m.repetitions,
              intervalDays: m.intervalDays,
            }
          : null,
        lessonCount: t.lessons.length,
        questionCount: t.questions.length,
      };
    }),
  }));

  return NextResponse.json({ subjects });
}
