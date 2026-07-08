// GET  /api/zh/plan?date=YYYY-MM-DD → today's study plan (auto-generates if missing)
// POST /api/zh/plan                  → { date, items: [...] }
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getOrCreateStudent, getAllMastery } from "@/lib/zh/db";
import { ALL_TOPICS } from "@/lib/curriculum";

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

// Auto-generate a plan: pick top 3 due-for-review + 2 new available topics
async function autoPlan(studentId: string, date: string) {
  const mastery = await getAllMastery(studentId);
  const now = new Date();
  const due = ALL_TOPICS.filter((t) => {
    const m = mastery[t.id];
    if (!m || !m.unlocked) return false;
    if (m.status === "mastered") return m.nextReviewAt <= now;
    return false; // mastered & due for review
  }).slice(0, 3);

  const available = ALL_TOPICS.filter((t) => {
    const m = mastery[t.id];
    return m && m.unlocked && m.attemptsCount === 0;
  }).slice(0, 2);

  const items = [
    ...due.map((t) => ({ topicId: t.id, kind: "review", minutes: 20, done: false })),
    ...available.map((t) => ({ topicId: t.id, kind: "lesson", minutes: 30, done: false })),
  ];

  return items;
}

export async function GET(req: NextRequest) {
  const date = req.nextUrl.searchParams.get("date") ?? todayStr();
  const student = await getOrCreateStudent();
  let plan = await db.studyPlan.findUnique({
    where: { studentId_date: { studentId: student.id, date } },
  });
  if (!plan) {
    const items = await autoPlan(student.id, date);
    plan = await db.studyPlan.create({
      data: { studentId: student.id, date, items: JSON.stringify(items) },
    });
  }
  return NextResponse.json({ plan: { ...plan, items: JSON.parse(plan.items) } });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { date = todayStr(), items } = body as {
    date?: string;
    items?: Array<{ topicId: string; kind: string; minutes: number; done: boolean }>;
  };
  const student = await getOrCreateStudent();
  const plan = await db.studyPlan.upsert({
    where: { studentId_date: { studentId: student.id, date } },
    create: { studentId: student.id, date, items: JSON.stringify(items ?? []) },
    update: { items: JSON.stringify(items ?? []) },
  });
  return NextResponse.json({ plan: { ...plan, items: JSON.parse(plan.items) } });
}
