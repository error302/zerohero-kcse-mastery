// GET  /api/zh/exams/[examId]      → exam metadata + questions (no answers)
// POST /api/zh/exams/[examId]/submit → grade the exam, return results + per-topic breakdown
import { NextRequest, NextResponse } from "next/server";
import { getExamById } from "@/lib/curriculum/exams";
import { getOrCreateStudent, addStudyMinutes } from "@/lib/zh/db";
import { db } from "@/lib/db";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ examId: string }> }
) {
  const { examId } = await params;
  const exam = getExamById(examId);
  if (!exam) return NextResponse.json({ error: "Exam not found" }, { status: 404 });

  // Strip answers
  const questions = exam.questions.map((q, i) => ({
    idx: i,
    topicId: q.topicId,
    topicTitle: q.topicTitle,
    type: q.type,
    stem: q.stem,
    options: q.options,
    difficulty: q.difficulty,
  }));

  return NextResponse.json({
    exam: {
      id: exam.id,
      subjectId: exam.subjectId,
      subjectName: exam.subjectName,
      form: exam.form,
      title: exam.title,
      description: exam.description,
      durationMinutes: exam.durationMinutes,
      passThreshold: exam.passThreshold,
    },
    questions,
  });
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ examId: string }> }
) {
  const { examId } = await params;
  const exam = getExamById(examId);
  if (!exam) return NextResponse.json({ error: "Exam not found" }, { status: 404 });

  const body = await req.json();
  const { responses = [] } = body as {
    responses: Array<{ idx: number; picked?: number; correct?: boolean }>;
  };

  // Grade
  const review = exam.questions.map((q, i) => {
    const r = responses[i];
    let correct = false;
    if (q.type === "mcq") {
      correct = r?.picked === q.answerIndex;
    } else {
      correct = !!r?.correct;
    }
    return {
      idx: i,
      topicId: q.topicId,
      topicTitle: q.topicTitle,
      stem: q.stem,
      type: q.type,
      options: q.options,
      correctIndex: q.answerIndex,
      answerText: q.answerText,
      explanation: q.explanation,
      difficulty: q.difficulty,
      picked: r?.picked,
      correct,
    };
  });

  const total = review.length;
  const correctCount = review.filter((r) => r.correct).length;
  const scorePct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  // Per-topic breakdown
  const byTopic: Record<string, { topicId: string; topicTitle: string; correct: number; total: number }> = {};
  for (const r of review) {
    const key = r.topicId;
    if (!byTopic[key]) byTopic[key] = { topicId: key, topicTitle: r.topicTitle, correct: 0, total: 0 };
    byTopic[key].total += 1;
    if (r.correct) byTopic[key].correct += 1;
  }
  const topicBreakdown = Object.values(byTopic).map((b) => ({
    ...b,
    pct: Math.round((b.correct / b.total) * 100),
  }));

  const passed = scorePct >= exam.passThreshold;
  const grade = scoreToGrade(scorePct);
  const points = gradeToPoints(grade);

  // Persist as a study session so the streak counts it
  const student = await getOrCreateStudent();
  await addStudyMinutes(student.id, exam.durationMinutes, "exam", undefined, exam.subjectId);

  // Also persist as a single QuizAttempt on the first topic of the exam (for stats)
  // — not ideal per-topic, but at least the attempt count grows.
  if (exam.questions.length > 0) {
    const firstTopicId = exam.questions[0].topicId;
    await db.quizAttempt.create({
      data: {
        studentId: student.id,
        topicId: firstTopicId,
        responses: JSON.stringify(review.map((r) => ({ qId: r.topicId, picked: r.picked, correct: r.correct }))),
        scorePct,
        total,
        correct: correctCount,
        mode: "exam",
      },
    });
  }

  return NextResponse.json({
    result: {
      scorePct,
      total,
      correct: correctCount,
      passed,
      grade,
      points,
      passThreshold: exam.passThreshold,
    },
    topicBreakdown,
    review,
  });
}

function scoreToGrade(pct: number): string {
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

function gradeToPoints(grade: string): number {
  const map: Record<string, number> = {
    A: 12, "A-": 11, "B+": 10, B: 9, "B-": 8,
    "C+": 7, C: 6, "C-": 5, "D+": 4, D: 3, "D-": 2, E: 1,
  };
  return map[grade] ?? 1;
}
