"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Flame, Trophy, Target, TrendingUp, Zap, ArrowRight } from "lucide-react";
import type { View } from "./ZeroHeroApp";

interface DashData {
  student: { id: string; name: string; targetGrade: string; currentForm: number; examDate: string | null };
  settings: { aiEnabled: boolean } | null;
  mastery: { mastered: number; learning: number; available: number; locked: number; overallPct: number };
  streak: { current: number; longest: number; totalDays: number; todayMinutes: number };
  grade: string;
  points: number;
}

interface DailyQ {
  question: {
    topicId: string;
    topicTitle: string;
    subjectId: string;
    idx: number;
    type: "mcq" | "open";
    stem: string;
    options?: string[];
    difficulty: string;
  } | null;
}

export function Dashboard({
  onOpenTopic,
  onNavigate,
}: {
  onOpenTopic: (id: string) => void;
  onNavigate: (v: View | string) => void;
}) {
  const [data, setData] = useState<DashData | null>(null);
  const [daily, setDaily] = useState<DailyQ["question"] | null>(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const [dRes, qRes] = await Promise.all([
      fetch("/api/zh/student").then((r) => r.json()),
      fetch("/api/zh/daily").then((r) => r.json()),
    ]);
    setData(dRes);
    setDaily(qRes.question);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  if (loading || !data) {
    return (
      <div className="space-y-4">
        <div className="h-32 rounded-xl bg-slate-100 animate-pulse" />
        <div className="grid md:grid-cols-2 gap-4">
          <div className="h-48 rounded-xl bg-slate-100 animate-pulse" />
          <div className="h-48 rounded-xl bg-slate-100 animate-pulse" />
        </div>
      </div>
    );
  }

  const { student, mastery, streak, grade, points, settings } = data;
  const totalTopics = mastery.mastered + mastery.learning + mastery.available + mastery.locked;
  const daysToExam = student.examDate
    ? Math.max(0, Math.ceil((new Date(student.examDate).getTime() - Date.now()) / 86_400_000))
    : null;

  return (
    <div className="space-y-4">
      {/* Hero — E→A contract */}
      <Card className="overflow-hidden border-0 bg-gradient-to-br from-emerald-500 via-emerald-600 to-amber-500 text-white">
        <CardContent className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-wider opacity-80">E → A Contract</div>
              <div className="text-3xl font-bold mt-1">
                Hi {student.name}, you're at grade{" "}
                <span className="bg-white text-emerald-700 rounded-md px-2 py-0.5">{grade}</span>{" "}
                → heading to{" "}
                <span className="bg-white text-amber-600 rounded-md px-2 py-0.5">{student.targetGrade}</span>
              </div>
              <div className="text-sm opacity-90 mt-2">
                {mastery.overallPct}% of the curriculum mastered · {points} KCSE points ·{" "}
                {totalTopics - mastery.mastered} topics still to conquer
              </div>
            </div>
            <div className="text-right">
              <div className="text-5xl font-bold">{mastery.overallPct}%</div>
              <div className="text-xs opacity-80">Mastery progress</div>
              <Progress value={mastery.overallPct} className="mt-2 w-40 bg-white/30" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Top stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard
          icon={<Flame className="size-5 text-orange-500" />}
          label="Current streak"
          value={`${streak.current} day${streak.current === 1 ? "" : "s"}`}
          sub={`Longest ${streak.longest} · Today ${streak.todayMinutes} min`}
        />
        <StatCard
          icon={<Trophy className="size-5 text-amber-500" />}
          label="Mastered topics"
          value={`${mastery.mastered}/${totalTopics}`}
          sub={`${mastery.learning} in progress`}
        />
        <StatCard
          icon={<Zap className="size-5 text-yellow-500" />}
          label="Available to study"
          value={`${mastery.available}`}
          sub={`${mastery.locked} locked (master prereqs first)`}
        />
        <StatCard
          icon={<Target className="size-5 text-emerald-500" />}
          label={daysToExam !== null ? "Days to KCSE" : "Set your KCSE date"}
          value={daysToExam !== null ? `${daysToExam}` : "—"}
          sub={student.examDate ? new Date(student.examDate).toLocaleDateString() : "Tap settings →"}
          onClick={daysToExam === null ? () => onNavigate("settings") : undefined}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Daily challenge */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Zap className="size-4 text-yellow-500" /> 2-Minute Daily Challenge
            </CardTitle>
          </CardHeader>
          <CardContent>
            {daily ? (
              <DailyChallenge
                q={daily}
                onDone={() => {
                  onOpenTopic(daily.topicId);
                }}
              />
            ) : (
              <p className="text-sm text-slate-600">No new daily challenges — keep practising your current topics!</p>
            )}
          </CardContent>
        </Card>

        {/* AI Tutor card */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="size-4 text-emerald-500" /> Your AI Tutor
            </CardTitle>
          </CardHeader>
          <CardContent>
            {settings?.aiEnabled ? (
              <p className="text-sm text-slate-700">
                AI is <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">ON</Badge> — get
                Socratic guidance in English or Kiswahili on any topic you're stuck on.
              </p>
            ) : (
              <p className="text-sm text-slate-700">
                AI is <Badge variant="secondary">OFF (zero cost)</Badge> — you're using the built-in Socratic
                hints engine. Want a smarter tutor? Plug in a free Groq or OpenRouter key in Settings — entirely
                optional.
              </p>
            )}
            <Button
              className="mt-3 w-full"
              variant="outline"
              onClick={() => onNavigate({ name: "tutor" })}
            >
              Ask the tutor <ArrowRight className="ml-2 size-4" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick actions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Quick actions</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Button variant="outline" onClick={() => onNavigate("subjects")}>Browse subjects</Button>
          <Button variant="outline" onClick={() => onNavigate("plan")}>Today's study plan</Button>
          <Button variant="outline" onClick={() => onNavigate("tutor")}>Ask tutor</Button>
          <Button variant="outline" onClick={() => onNavigate("settings")}>Settings</Button>
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  sub,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub?: string;
  onClick?: () => void;
}) {
  return (
    <Card
      className={onClick ? "cursor-pointer hover:border-emerald-300 transition" : ""}
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="text-xs text-slate-500">{label}</div>
          {icon}
        </div>
        <div className="text-2xl font-bold mt-1">{value}</div>
        {sub && <div className="text-[11px] text-slate-400 mt-1">{sub}</div>}
      </CardContent>
    </Card>
  );
}

function DailyChallenge({ q, onDone }: { q: NonNullable<DailyQ["question"]>; onDone: () => void }) {
  return (
    <div className="space-y-3">
      <div className="text-xs text-slate-500">{q.topicTitle} · {q.difficulty}</div>
      <div className="font-medium">{q.stem}</div>
      <Button size="sm" onClick={onDone}>
        Open topic & answer <ArrowRight className="ml-1 size-3" />
      </Button>
    </div>
  );
}
