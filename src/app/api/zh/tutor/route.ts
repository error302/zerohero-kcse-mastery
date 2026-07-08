// POST /api/zh/tutor
// Body: { question, topicId, history: [{role, content}] }
// Returns: { reply }
import { NextRequest, NextResponse } from "next/server";
import { tutorReply, type ChatMsg } from "@/lib/ai/tutor";
import { getOrCreateStudent } from "@/lib/zh/db";
import { db } from "@/lib/db";
import { addStudyMinutes } from "@/lib/zh/db";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { question, topicId, history = [] } = body as {
    question: string;
    topicId: string | null;
    history?: ChatMsg[];
  };

  const student = await getOrCreateStudent();
  const settings = student.settings ?? { enabled: false, aiBaseUrl: "", aiApiKey: "", aiModel: "" };

  const reply = await tutorReply(question, topicId, history, {
    enabled: settings.aiEnabled,
    baseUrl: settings.aiBaseUrl,
    apiKey: settings.aiApiKey,
    model: settings.aiModel,
  });

  // Log the study session
  await addStudyMinutes(student.id, 3, "tutor", topicId ?? undefined);

  return NextResponse.json({ reply });
}
