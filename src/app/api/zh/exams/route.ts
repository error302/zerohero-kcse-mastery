// GET /api/zh/exams               → list all predictor exams
// GET /api/zh/exams?subjectId=math → list exams for one subject
import { NextRequest, NextResponse } from "next/server";
import { PREDICTOR_EXAMS } from "@/lib/curriculum/exams";

export async function GET(req: NextRequest) {
  const subjectId = req.nextUrl.searchParams.get("subjectId");
  const exams = subjectId
    ? PREDICTOR_EXAMS.filter((e) => e.subjectId === subjectId)
    : PREDICTOR_EXAMS;
  // Don't ship answers — only metadata
  return NextResponse.json({
    exams: exams.map((e) => ({
      id: e.id,
      subjectId: e.subjectId,
      subjectName: e.subjectName,
      form: e.form,
      title: e.title,
      description: e.description,
      durationMinutes: e.durationMinutes,
      passThreshold: e.passThreshold,
      questionCount: e.questions.length,
    })),
  });
}
