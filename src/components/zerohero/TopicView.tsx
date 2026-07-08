"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, BookOpen, Brain, CheckCircle2, XCircle, Lock, Sparkles } from "lucide-react";
import { Markdown } from "./Markdown";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

interface TopicPayload {
  topic: {
    id: string;
    subjectId: string;
    form: number;
    code: string;
    title: string;
    summary: string;
    estMinutes: number;
    masteryThreshold: number;
    prerequisites: Array<{ id: string; title: string; code: string; masteryPct: number }>;
  };
  lessons: Array<{ heading: string; body: string; keyPoints?: string; examples?: string }>;
  questions: Array<{
    idx: number;
    type: "mcq" | "open";
    stem: string;
    options?: string[];
    difficulty: string;
    examYear?: string;
  }>;
  mastery: {
    status: "locked" | "available" | "learning" | "mastered";
    masteryPct: number;
    bestScorePct: number;
    attemptsCount: number;
    unlocked: boolean;
    nextReviewAt: string;
    repetitions: number;
  } | null;
}

interface QuizResult {
  scorePct: number;
  total: number;
  correct: number;
  newStatus: string;
  masteryPct: number;
  bestScorePct: number;
}

interface ReviewItem {
  idx: number;
  stem: string;
  type: "mcq" | "open";
  options?: string[];
  correctIndex?: number;
  answerText?: string;
  explanation: string;
  picked?: number;
  correct: boolean;
}

export function TopicView({
  topicId,
  onBack,
  onOpenTutor,
}: {
  topicId: string;
  onBack: () => void;
  onOpenTutor: (topicId: string) => void;
}) {
  const [data, setData] = useState<TopicPayload | null>(null);
  const [tab, setTab] = useState<"lesson" | "quiz">("lesson");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/zh/topics/${topicId}`)
      .then((r) => r.json())
      .then((d) => {
        if (cancelled) return;
        setData(d);
        setLoading(false);
      });
    return () => { cancelled = true; };
  }, [topicId]);

  if (loading || !data) {
    return (
      <div className="space-y-4">
        <div className="h-10 w-32 bg-slate-100 animate-pulse rounded" />
        <div className="h-32 bg-slate-100 animate-pulse rounded-xl" />
        <div className="h-64 bg-slate-100 animate-pulse rounded-xl" />
      </div>
    );
  }

  const { topic, lessons, questions, mastery } = data;
  const locked = mastery?.unlocked === false;
  const mastered = mastery?.status === "mastered";

  return (
    <div className="space-y-4">
      <Button variant="ghost" size="sm" onClick={onBack} className="mb-1">
        <ArrowLeft className="size-4 mr-1" /> Back to subjects
      </Button>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-xs uppercase tracking-wider text-slate-500">
                Form {topic.form} · {topic.code}
              </div>
              <CardTitle className="text-2xl mt-1">{topic.title}</CardTitle>
              <p className="text-sm text-slate-600 mt-1">{topic.summary}</p>
            </div>
            <div className="flex flex-col items-end gap-1">
              {mastered && <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">✓ Mastered</Badge>}
              {mastery && mastery.status === "learning" && (
                <Badge variant="outline" className="border-amber-300 text-amber-700 bg-amber-50">
                  Learning · {mastery.masteryPct}%
                </Badge>
              )}
              {locked && (
                <Badge variant="outline" className="border-slate-400 text-slate-600">
                  <Lock className="size-3 mr-1" /> Locked
                </Badge>
              )}
              <div className="text-[11px] text-slate-500">{topic.estMinutes} min</div>
            </div>
          </div>

          {mastery && (
            <div className="mt-3">
              <div className="flex items-center justify-between text-xs text-slate-600 mb-1">
                <span>Mastery: {mastery.masteryPct}% (best {mastery.bestScorePct}%)</span>
                <span>Need {topic.masteryThreshold}% to unlock dependents</span>
              </div>
              <Progress value={mastery.masteryPct} />
            </div>
          )}

          {topic.prerequisites.length > 0 && (
            <div className="mt-3 text-xs">
              <span className="text-slate-500">Prerequisites: </span>
              {topic.prerequisites.map((p) => (
                <Badge
                  key={p.id}
                  variant="outline"
                  className={`mr-1 ${
                    p.masteryPct >= 80
                      ? "border-emerald-300 text-emerald-700"
                      : "border-amber-300 text-amber-700"
                  }`}
                >
                  {p.code} {p.title} · {p.masteryPct}%
                </Badge>
              ))}
            </div>
          )}
        </CardHeader>
      </Card>

      {locked && (
        <Card className="border-amber-300 bg-amber-50">
          <CardContent className="p-4 flex items-center gap-3">
            <Lock className="size-5 text-amber-600" />
            <div className="text-sm">
              <strong>Foundation needed.</strong> You can preview this lesson, but to make real
              progress, master the prerequisite topic(s) above first. Your future self will thank you.
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs value={tab} onValueChange={(v) => setTab(v as "lesson" | "quiz")}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="lesson">
            <BookOpen className="size-4 mr-1" /> Lesson ({lessons.length})
          </TabsTrigger>
          <TabsTrigger value="quiz">
            <Brain className="size-4 mr-1" /> Quiz ({questions.length})
          </TabsTrigger>
        </TabsList>
        <TabsContent value="lesson" className="mt-3">
          <LessonReader lessons={lessons} onOpenTutor={() => onOpenTutor(topic.id)} />
        </TabsContent>
        <TabsContent value="quiz" className="mt-3">
          <QuizRunner
            topicId={topic.id}
            questions={questions}
            onResult={(_r) => {
              // Refresh topic data
              fetch(`/api/zh/topics/${topicId}`)
                .then((r) => r.json())
                .then((d) => setData(d));
            }}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function LessonReader({
  lessons,
  onOpenTutor,
}: {
  lessons: TopicPayload["lessons"];
  onOpenTutor: () => void;
}) {
  return (
    <div className="space-y-4">
      {lessons.map((lesson, i) => (
        <Card key={i}>
          <CardHeader>
            <CardTitle className="text-lg">{lesson.heading}</CardTitle>
          </CardHeader>
          <CardContent>
            <Markdown text={lesson.body} />
            {lesson.keyPoints && (
              <div className="mt-4 rounded-lg bg-emerald-50 border border-emerald-200 p-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-emerald-700 mb-1">
                  Key points
                </div>
                <Markdown text={lesson.keyPoints} className="text-sm" />
              </div>
            )}
            {lesson.examples && (
              <div className="mt-3 rounded-lg bg-amber-50 border border-amber-200 p-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-amber-700 mb-1">
                  Examples
                </div>
                <Markdown text={lesson.examples} className="text-sm" />
              </div>
            )}
          </CardContent>
        </Card>
      ))}
      <Card className="border-emerald-300 bg-emerald-50">
        <CardContent className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm">
            <Sparkles className="size-4 text-emerald-600" />
            <span>Stuck on this lesson? Ask the Socratic tutor for guidance.</span>
          </div>
          <Button size="sm" variant="outline" onClick={onOpenTutor}>
            Ask tutor
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

function QuizRunner({
  topicId,
  questions,
  onResult,
}: {
  topicId: string;
  questions: TopicPayload["questions"];
  onResult: (r: QuizResult) => void;
}) {
  const [answers, setAnswers] = useState<Record<number, number | boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [review, setReview] = useState<ReviewItem[]>([]);

  const handleSubmit = async () => {
    setSubmitting(true);
    const responses = questions.map((q) => ({
      idx: q.idx,
      picked: typeof answers[q.idx] === "number" ? (answers[q.idx] as number) : undefined,
      correct: q.type === "open" ? !!answers[q.idx] : undefined,
    }));
    const res = await fetch("/api/zh/quiz/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topicId, mode: "practice", responses }),
    });
    const data = await res.json();
    setResult(data.result);
    setReview(data.review);
    setSubmitted(true);
    setSubmitting(false);
    onResult(data.result);
  };

  const reset = () => {
    setAnswers({});
    setSubmitted(false);
    setResult(null);
    setReview([]);
  };

  if (questions.length === 0) {
    return <p className="text-sm text-slate-600">No quiz questions for this topic yet.</p>;
  }

  return (
    <div className="space-y-4">
      {!submitted && (
        <>
          <div className="space-y-3">
            {questions.map((q, i) => (
              <Card key={q.idx}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-xs text-slate-500">
                      Q{i + 1} · {q.difficulty} · {q.type === "open" ? "Open" : "Multiple choice"}
                      {q.examYear && ` · ${q.examYear}`}
                    </div>
                  </div>
                  <div className="font-medium mb-3">{q.stem}</div>
                  {q.type === "mcq" && q.options && (
                    <div className="grid gap-2">
                      {q.options.map((opt, oi) => (
                        <label
                          key={oi}
                          className={`flex items-center gap-2 rounded-lg border p-2.5 cursor-pointer transition ${
                            answers[q.idx] === oi
                              ? "border-emerald-500 bg-emerald-50"
                              : "hover:border-slate-400"
                          }`}
                        >
                          <input
                            type="radio"
                            name={`q-${q.idx}`}
                            checked={answers[q.idx] === oi}
                            onChange={() => setAnswers({ ...answers, [q.idx]: oi })}
                            className="accent-emerald-600"
                          />
                          <span className="text-sm">{String.fromCharCode(65 + oi)}. {opt}</span>
                        </label>
                      ))}
                    </div>
                  )}
                  {q.type === "open" && (
                    <div className="space-y-2">
                      <textarea
                        value={typeof answers[q.idx] === "string" ? (answers[q.idx] as string) : ""}
                        onChange={(e) => setAnswers({ ...answers, [q.idx]: e.target.value })}
                        placeholder="Work out your answer here..."
                        className="w-full rounded-md border p-2 text-sm min-h-[80px]"
                      />
                      <div className="flex items-center gap-3 text-xs">
                        <span className="text-slate-600">Self-grade (be honest — mastery needs truth):</span>
                        <label className="flex items-center gap-1">
                          <input
                            type="radio"
                            name={`open-${q.idx}`}
                            checked={answers[q.idx] === true}
                            onChange={() => setAnswers({ ...answers, [q.idx]: true })}
                            className="accent-emerald-600"
                          />
                          Got it ✓
                        </label>
                        <label className="flex items-center gap-1">
                          <input
                            type="radio"
                            name={`open-${q.idx}`}
                            checked={answers[q.idx] === false}
                            onChange={() => setAnswers({ ...answers, [q.idx]: false })}
                            className="accent-red-600"
                          />
                          Need help ✗
                        </label>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
          <Button onClick={handleSubmit} disabled={submitting} className="w-full">
            {submitting ? "Submitting..." : "Submit answers"}
          </Button>
        </>
      )}

      {submitted && result && (
        <>
          <Card className={`${result.scorePct >= 80 ? "border-emerald-400 bg-emerald-50" : "border-amber-300 bg-amber-50"}`}>
            <CardContent className="p-5 text-center">
              <div className="text-5xl font-bold">
                {result.scorePct}%
              </div>
              <div className="text-sm text-slate-600 mt-1">
                {result.correct} of {result.total} correct
              </div>
              <div className="text-sm mt-3">
                {result.scorePct >= 80 ? (
                  <span className="text-emerald-700 font-medium">
                    ✓ Mastery achieved! This topic is now marked as MASTERED.
                  </span>
                ) : result.scorePct >= 50 ? (
                  <span className="text-amber-700 font-medium">
                    Good attempt. Revisit the lesson, then try again. (Need 80% for mastery)
                  </span>
                ) : (
                  <span className="text-red-600 font-medium">
                    Let's study the lesson again, then retry. You've got this!
                  </span>
                )}
              </div>
              <div className="text-xs text-slate-500 mt-2">
                Mastery now {result.masteryPct}% · Best ever {result.bestScorePct}%
              </div>
            </CardContent>
          </Card>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Review</h3>
            {review.map((r, i) => (
              <Card key={i} className={r.correct ? "border-emerald-200" : "border-red-200"}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-2">
                    {r.correct ? (
                      <CheckCircle2 className="size-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                    ) : (
                      <XCircle className="size-5 text-red-500 mt-0.5 flex-shrink-0" />
                    )}
                    <div className="flex-1">
                      <div className="font-medium text-sm">{r.stem}</div>
                      {r.type === "mcq" && r.options && (
                        <div className="mt-2 space-y-1 text-sm">
                          {r.options.map((opt, oi) => (
                            <div
                              key={oi}
                              className={`flex items-center gap-2 ${
                                oi === r.correctIndex
                                  ? "text-emerald-700 font-medium"
                                  : oi === r.picked
                                  ? "text-red-600"
                                  : "text-slate-600"
                              }`}
                            >
                              <span className="font-mono">{String.fromCharCode(65 + oi)}.</span> {opt}
                              {oi === r.correctIndex && <span className="text-xs">(correct)</span>}
                              {oi === r.picked && oi !== r.correctIndex && <span className="text-xs">(your answer)</span>}
                            </div>
                          ))}
                        </div>
                      )}
                      {r.type === "open" && r.answerText && (
                        <div className="mt-2 rounded-md bg-slate-50 p-2 text-sm">
                          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                            Model answer
                          </span>
                          <div className="mt-1">{r.answerText}</div>
                        </div>
                      )}
                      <div className="mt-2 rounded-md bg-blue-50 p-2 text-sm">
                        <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                          Why
                        </span>
                        <div className="mt-1 text-slate-700">{r.explanation}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Button onClick={reset} variant="outline" className="w-full">
            Try again
          </Button>
        </>
      )}
    </div>
  );
}
