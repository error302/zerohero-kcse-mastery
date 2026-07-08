// GET  /api/zh/student  → current student + streak + overall mastery summary
// POST /api/zh/student  → create/update student profile
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getOrCreateStudent, getAllMastery, computeStreak } from "@/lib/zh/db";
import { computeOverallMastery, masteryToGrade, gradeToPoints } from "@/lib/mastery/engine";

export async function GET() {
  const student = await getOrCreateStudent();
  const mastery = await getAllMastery(student.id);
  const summary = computeOverallMastery(mastery);
  const streak = await computeStreak(student.id);
  const grade = masteryToGrade(summary.overallPct);
  const points = gradeToPoints(grade);

  return NextResponse.json({
    student: {
      id: student.id,
      name: student.name,
      targetGrade: student.targetGrade,
      currentForm: student.currentForm,
      examDate: student.examDate,
    },
    settings: student.settings,
    mastery: summary,
    streak,
    grade,
    points,
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const student = await getOrCreateStudent();
  const updated = await db.student.update({
    where: { id: student.id },
    data: {
      name: body.name ?? student.name,
      targetGrade: body.targetGrade ?? student.targetGrade,
      currentForm: body.currentForm ?? student.currentForm,
      examDate: body.examDate ?? student.examDate,
    },
  });
  return NextResponse.json({ student: updated });
}
