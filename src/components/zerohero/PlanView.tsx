"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { CalendarDays, RefreshCw, Clock, CheckCircle2, BookOpen, Brain, Sparkles } from "lucide-react";

interface PlanItem {
  topicId: string;
  kind: string;
  minutes: number;
  done: boolean;
}

interface PlanResponse {
  plan: {
    id: string;
    date: string;
    items: PlanItem[];
  };
}

import { TOPIC_BY_ID, SUBJECT_BY_ID } from "@/lib/curriculum";

export function PlanView({ onOpenTopic }: { onOpenTopic: (id: string) => void }) {
  const [plan, setPlan] = useState<PlanResponse["plan"] | null>(null);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    fetch("/api/zh/plan")
      .then((r) => r.json())
      .then((d) => {
        setPlan(d.plan);
        setLoading(false);
      });
  };

  useEffect(() => {
    let cancelled = false;
    fetch("/api/zh/plan")
      .then((r) => r.json())
      .then((d) => {
        if (!cancelled) {
          setPlan(d.plan);
          setLoading(false);
        }
      });
    return () => { cancelled = true; };
  }, []);

  const toggle = async (i: number) => {
    if (!plan) return;
    const items = plan.items.map((it, idx) => (idx === i ? { ...it, done: !it.done } : it));
    setPlan({ ...plan, items });
    await fetch("/api/zh/plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date: plan.date, items }),
    });
  };

  const regenerate = async () => {
    await fetch("/api/zh/plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date: plan?.date, items: [] }),
    });
    load();
  };

  if (loading || !plan) {
    return (
      <div className="space-y-4">
        <div className="h-32 bg-slate-100 animate-pulse rounded-xl" />
        <div className="h-64 bg-slate-100 animate-pulse rounded-xl" />
      </div>
    );
  }

  const today = new Date(plan.date + "T00:00:00").toLocaleDateString("en-KE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const doneCount = plan.items.filter((i) => i.done).length;
  const totalMinutes = plan.items.reduce((s, i) => s + i.minutes, 0);
  const pct = plan.items.length ? Math.round((doneCount / plan.items.length) * 100) : 0;

  return (
    <div className="space-y-4">
      <Card className="bg-gradient-to-br from-indigo-500 to-purple-500 text-white border-0">
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs uppercase tracking-wider opacity-80">Today's Study Plan</div>
              <div className="text-2xl font-bold mt-1">{today}</div>
              <div className="text-sm opacity-90 mt-1">
                {plan.items.length} items · ~{totalMinutes} minutes total
              </div>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold">{pct}%</div>
              <div className="text-xs opacity-80">{doneCount}/{plan.items.length} done</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button variant="outline" size="sm" onClick={regenerate}>
          <RefreshCw className="size-4 mr-1" /> Regenerate plan
        </Button>
      </div>

      {plan.items.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center text-sm text-slate-600">
            No plan items yet. Master some topics and the plan will auto-fill with reviews
            and new lessons to conquer.
            <div className="mt-3">
              <Button variant="outline" onClick={regenerate}>Generate now</Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {plan.items.map((it, i) => {
            const topic = TOPIC_BY_ID[it.topicId];
            const subject = topic ? SUBJECT_BY_ID[topic.subjectId] : null;
            const icon = it.kind === "review"
              ? <RefreshCw className="size-4 text-amber-500" />
              : it.kind === "quiz"
              ? <Brain className="size-4 text-emerald-500" />
              : it.kind === "tutor"
              ? <Sparkles className="size-4 text-purple-500" />
              : <BookOpen className="size-4 text-blue-500" />;
            return (
              <Card key={i} className={it.done ? "opacity-60" : ""}>
                <CardContent className="p-3 flex items-center gap-3">
                  <Checkbox checked={it.done} onCheckedChange={() => toggle(i)} />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      {icon}
                      <div className="text-sm font-medium">
                        {topic ? `${topic.code} ${topic.title}` : it.topicId}
                      </div>
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {subject?.emoji} {subject?.name} · {it.kind}
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="text-[10px]">
                      <Clock className="size-3 mr-1" /> {it.minutes} min
                    </Badge>
                  </div>
                  {!it.done && (
                    <Button size="sm" variant="outline" onClick={() => onOpenTopic(it.topicId)}>
                      Start
                    </Button>
                  )}
                  {it.done && <CheckCircle2 className="size-5 text-emerald-500" />}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <Card className="bg-emerald-50 border-emerald-200">
        <CardContent className="p-4 text-sm text-slate-700">
          <strong className="text-emerald-700">Why a daily plan?</strong> Consistency beats intensity.
          A short, focused plan every day builds mastery faster than cramming. Each completed plan
          item feeds your streak and your SM-2 spaced-repetition schedule.
        </CardContent>
      </Card>
    </div>
  );
}
