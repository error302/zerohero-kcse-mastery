// GET /api/zh/topics/[topicId] → full topic with lessons + questions (without answers)
import { NextRequest, NextResponse } from "next/server";
import { getTopic, prerequisiteTopicIds, TOPIC_BY_ID } from "@/lib/curriculum";
import { getOrCreateStudent, getAllMastery } from "@/lib/zh/db";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ topicId: string }> }
) {
  const { topicId } = await params;
  const topic = getTopic(topicId);
  if (!topic) return NextResponse.json({ error: "Topic not found" }, { status: 404 });

  const student = await getOrCreateStudent();
  const mastery = await getAllMastery(student.id);
  const m = mastery[topicId];
  const prereqs = prerequisiteTopicIds(topicId)
    .map((pid) => {
      const t = TOPIC_BY_ID[pid];
      return t
        ? { id: t.id, title: t.title, code: t.code, masteryPct: mastery[pid]?.masteryPct ?? 0 }
        : null;
    })
    .filter(Boolean);

  const questions = topic.questions.map((q, i) => ({
    idx: i,
    type: q.type,
    stem: q.stem,
    options: q.options,
    difficulty: q.difficulty,
    examYear: q.examYear,
    tags: q.tags,
  }));

  return NextResponse.json({
    topic: {
      id: topic.id,
      subjectId: topic.subjectId,
      form: topic.form,
      code: topic.code,
      title: topic.title,
      summary: topic.summary,
      estMinutes: topic.estMinutes,
      masteryThreshold: topic.masteryThreshold ?? 80,
      prerequisites: prereqs,
    },
    lessons: topic.lessons,
    questions,
    mastery: m
      ? {
          status: m.status,
          masteryPct: m.masteryPct,
          bestScorePct: m.bestScorePct,
          attemptsCount: m.attemptsCount,
          unlocked: m.unlocked,
          nextReviewAt: m.nextReviewAt,
          repetitions: m.repetitions,
        }
      : null,
  });
}
