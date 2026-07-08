"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ChevronDown, ChevronRight, Lock, CheckCircle2, Circle, Loader2 } from "lucide-react";
import { SUBJECTS } from "@/lib/curriculum";

interface TopicSummary {
  id: string;
  form: number;
  code: string;
  title: string;
  summary: string;
  estMinutes: number;
  prerequisites: string[];
  lessonCount: number;
  questionCount: number;
  mastery: {
    status: "locked" | "available" | "learning" | "mastered";
    masteryPct: number;
    bestScorePct: number;
    attemptsCount: number;
    unlocked: boolean;
  } | null;
}

interface SubjectSummary {
  id: string;
  name: string;
  emoji: string;
  color: string;
  order: number;
  topics: TopicSummary[];
}

export function SubjectsView({ onOpenTopic }: { onOpenTopic: (id: string) => void }) {
  const [subjects, setSubjects] = useState<SubjectSummary[]>([]);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/zh/curriculum")
      .then((r) => r.json())
      .then((d) => {
        setSubjects(d.subjects);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="grid md:grid-cols-2 gap-4">
        {SUBJECTS.map((s) => (
          <div key={s.id} className="h-32 rounded-xl bg-slate-100 animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold">Your KCSE Subjects</h2>
        <p className="text-sm text-slate-600 mt-1">
          Form 1–4 · KLB-aligned · Prerequisite-gated to guarantee mastery before advancing.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {subjects.map((s) => {
          const mastered = s.topics.filter((t) => t.mastery?.status === "mastered").length;
          const total = s.topics.length;
          const pct = total ? Math.round((mastered / total) * 100) : 0;
          const isOpen = expanded[s.id] ?? false;
          return (
            <Card key={s.id} className="overflow-hidden">
              <CardHeader
                className="cursor-pointer"
                onClick={() => setExpanded({ ...expanded, [s.id]: !isOpen })}
                style={{ background: `${s.color}15` }}
              >
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <span className="text-2xl">{s.emoji}</span>
                    <span>{s.name}</span>
                  </span>
                  {isOpen ? <ChevronDown className="size-5" /> : <ChevronRight className="size-5" />}
                </CardTitle>
                <div className="mt-2">
                  <div className="flex items-center justify-between text-xs text-slate-600 mb-1">
                    <span>{mastered}/{total} topics mastered</span>
                    <span>{pct}%</span>
                  </div>
                  <Progress value={pct} style={{ background: `${s.color}25` }} />
                </div>
              </CardHeader>
              {isOpen && (
                <CardContent className="p-3 space-y-1.5 max-h-[480px] overflow-y-auto">
                  {[1, 2, 3, 4].map((form) => {
                    const formTopics = s.topics.filter((t) => t.form === form);
                    if (formTopics.length === 0) return null;
                    return (
                      <div key={form} className="mb-3">
                        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                          Form {form}
                        </div>
                        <div className="space-y-1">
                          {formTopics.map((t) => (
                            <TopicRow key={t.id} topic={t} subjectColor={s.color} onOpen={onOpenTopic} />
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function TopicRow({
  topic,
  subjectColor,
  onOpen,
}: {
  topic: TopicSummary;
  subjectColor: string;
  onOpen: (id: string) => void;
}) {
  const m = topic.mastery;
  const locked = m?.unlocked === false;
  const mastered = m?.status === "mastered";
  const learning = m?.status === "learning";

  return (
    <button
      disabled={locked}
      onClick={() => onOpen(topic.id)}
      className={`w-full text-left rounded-lg border p-2.5 flex items-start gap-2 transition ${
        locked
          ? "opacity-60 bg-slate-50 cursor-not-allowed"
          : "hover:border-emerald-400 hover:bg-emerald-50/50"
      }`}
    >
      <div className="mt-0.5">
        {locked ? (
          <Lock className="size-4 text-slate-400" />
        ) : mastered ? (
          <CheckCircle2 className="size-4 text-emerald-500" />
        ) : learning ? (
          <Loader2 className="size-4 text-amber-500" />
        ) : (
          <Circle className="size-4 text-slate-300" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <div className="text-sm font-medium truncate">
            <span className="text-slate-400 mr-1.5">{topic.code}</span>
            {topic.title}
          </div>
          {m && (
            <Badge
              variant="outline"
              className={`text-[10px] flex-shrink-0 ${
                mastered
                  ? "border-emerald-300 text-emerald-700 bg-emerald-50"
                  : learning
                  ? "border-amber-300 text-amber-700 bg-amber-50"
                  : "border-slate-300 text-slate-600"
              }`}
            >
              {m.masteryPct}%
            </Badge>
          )}
        </div>
        {locked && (
          <div className="text-[10px] text-slate-500 mt-0.5">
            Master prerequisite(s) to unlock
          </div>
        )}
        {!locked && m && m.bestScorePct > 0 && (
          <div className="text-[10px] text-slate-500 mt-0.5">
            Best {m.bestScorePct}% · {m.attemptsCount} attempt{m.attemptsCount === 1 ? "" : "s"}
          </div>
        )}
      </div>
    </button>
  );
}
