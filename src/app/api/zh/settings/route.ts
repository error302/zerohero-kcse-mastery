// GET  /api/zh/settings → current AI/settings
// POST /api/zh/settings → update AI/settings
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getOrCreateStudent } from "@/lib/zh/db";

export async function GET() {
  const student = await getOrCreateStudent();
  return NextResponse.json({ settings: student.settings });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const student = await getOrCreateStudent();
  const updated = await db.settings.upsert({
    where: { studentId: student.id },
    create: {
      studentId: student.id,
      aiEnabled: body.aiEnabled ?? false,
      aiBaseUrl: body.aiBaseUrl ?? "",
      aiApiKey: body.aiApiKey ?? "",
      aiModel: body.aiModel ?? "",
      dailyMinutes: body.dailyMinutes ?? 60,
      theme: body.theme ?? "system",
    },
    update: {
      aiEnabled: body.aiEnabled ?? false,
      aiBaseUrl: body.aiBaseUrl ?? "",
      aiApiKey: body.aiApiKey ?? "",
      aiModel: body.aiModel ?? "",
      dailyMinutes: body.dailyMinutes ?? 60,
      theme: body.theme ?? "system",
    },
  });
  return NextResponse.json({ settings: updated });
}
