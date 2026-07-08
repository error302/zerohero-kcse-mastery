// POST /api/zh/quiz/submit
import { NextRequest, NextResponse } from "next/server";
import { getTopic } from "@/lib/curriculum";
import { getOrCreateStudent, recordQuizAttempt, addStudyMinutes } from "@/lib/zh/db";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { topicId, mode = "practice", responses = [] } = body as {
    topicId: string;
    mode?: "practice" | "exam" | "daily";
    responses: Array<{ idx: number; picked?: number; correct?: boolean; timeMs?: number }>;
  };

  const topic = getTopic(topicId);
  if (!topic) return NextResponse.json({ error: "Topic not found" }, { status: 404 });

  const student = await getOrCreateStudent();

  const graded = responses.map((r) => {
    const q = topic.questions[r.idx];
    if (!q) return { ...r, correct: false };
    let correct = false;
    if (q.type === "mcq") {
      correct = r.picked === q.answerIndex;
    } else {
      correct = !!r.correct;
    }
    return { qId: q.stem.slice(0, 24), picked: r.picked, correct, timeMs: r.timeMs };
  });

  const result = await recordQuizAttempt(student.id, topicId, graded, mode);
  await addStudyMinutes(
    student.id,
    Math.max(5, graded.length * 2),
    "quiz",
    topicId,
    topic.subjectId
  );

  const review = graded.map((g, i) => {
    const q = topic.questions[i];
    return {
      idx: i,
      stem: q.stem,
      type: q.type,
      options: q.options,
      correctIndex: q.answerIndex,
      answerText: q.answerText,
      explanation: q.explanation,
      picked: g.picked,
      correct: g.correct,
    };
  });

  return NextResponse.json({ result, review });
}
