// GET /api/zh/daily → 2-minute daily challenge (1 random question from a due/available topic)
import { NextResponse } from "next/server";
import { ALL_TOPICS } from "@/lib/curriculum";
import { getOrCreateStudent, getAllMastery } from "@/lib/zh/db";

export async function GET() {
  const student = await getOrCreateStudent();
  const mastery = await getAllMastery(student.id);
  const now = new Date();

  // Prefer topics due for review; otherwise unlocked available topics
  const due = ALL_TOPICS.filter((t) => {
    const m = mastery[t.id];
    return m && m.unlocked && m.status === "mastered" && m.nextReviewAt <= now;
  });
  const available = ALL_TOPICS.filter((t) => {
    const m = mastery[t.id];
    return m && m.unlocked && m.attemptsCount === 0;
  });
  const learning = ALL_TOPICS.filter((t) => {
    const m = mastery[t.id];
    return m && m.unlocked && m.status === "learning";
  });

  const pool = due.length ? due : (learning.length ? learning : available);
  if (pool.length === 0) {
    return NextResponse.json({ question: null });
  }

  // Deterministic per-day pick
  const dayIndex = Math.floor(now.getTime() / 86_400_000);
  const topic = pool[dayIndex % pool.length];
  const qIndex = dayIndex % topic.questions.length;
  const q = topic.questions[qIndex];

  // Don't ship the answer
  return NextResponse.json({
    question: {
      topicId: topic.id,
      topicTitle: topic.title,
      subjectId: topic.subjectId,
      idx: qIndex,
      type: q.type,
      stem: q.stem,
      options: q.options,
      difficulty: q.difficulty,
    },
  });
}
