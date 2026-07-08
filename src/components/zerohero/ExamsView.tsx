"use client";

import { useEffect, useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  ArrowLeft, Clock, Trophy, AlertCircle, CheckCircle2, XCircle,
  ChevronRight, Award, RotateCcw, ListChecks,
} from "lucide-react";
import { Markdown } from "./Markdown";

interface ExamMeta {
  id: string;
  subjectId: string;
  subjectName: string;
  form: number;
  title: string;
  description: string;
  durationMinutes: number;
  passThreshold: number;
  questionCount: number;
}

interface ExamQuestion {
  idx: number;
  topicId: string;
  topicTitle: string;
  type: "mcq" | "open";
  stem: string;
  options?: string[];
  difficulty: string;
}

interface ExamDetail {
  exam: Omit<ExamMeta, "questionCount">;
  questions: ExamQuestion[];
}

interface ExamResult {
  scorePct: number;
  total: number;
  correct: number;
  passed: boolean;
  grade: string;
  points: number;
  passThreshold: number;
}

interface ReviewItem {
  idx: number;
  topicId: string;
  topicTitle: string;
  stem: string;
  type: "mcq" | "open";
  options?: string[];
  correctIndex?: number;
  answerText?: string;
  explanation: string;
  difficulty: string;
  picked?: number;
  correct: boolean;
}

interface TopicBreakdown {
  topicId: string;
  topicTitle: string;
  correct: number;
  total: number;
  pct: number;
}

type Phase = "list" | "intro" | "taking" | "result";

export function ExamsView({ subjectId }: { subjectId?: string }) {
  const [phase, setPhase] = useState<Phase>("list");
  const [exams, setExams] = useState<ExamMeta[]>([]);
  const [activeExamId, setActiveExamId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const loadExams = async () => {
    setLoading(true);
    const url = subjectId ? `/api/zh/exams?subjectId=${subjectId}` : "/api/zh/exams";
    const res = await fetch(url);
    const d = await res.json();
    setExams(d.exams);
    setLoading(false);
  };

  useEffect(() => {
    let cancelled = false;
    const url = subjectId ? `/api/zh/exams?subjectId=${subjectId}` : "/api/zh/exams";
    fetch(url)
      .then((r) => r.json())
      .then((d) => {
        if (!cancelled) {
          setExams(d.exams);
          setLoading(false);
        }
      });
    return () => { cancelled = true; };
  }, [subjectId]);

  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-24 bg-slate-100 animate-pulse rounded-xl" />
        ))}
      </div>
    );
  }

  if (phase === "list") {
    return (
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Award className="size-5 text-amber-500" /> Predictor Exams
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            End-of-year predictor exams for each form. Pass with 80%+ to confirm year-level mastery.
            Timed like real KCSE — treat these seriously.
          </p>
        </div>

        {exams.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center text-sm text-slate-600">
              No predictor exams available yet.
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 gap-3">
            {exams.map((e) => (
              <Card
                key={e.id}
                className="cursor-pointer hover:border-amber-400 hover:bg-amber-50/30 transition"
                onClick={() => {
                  setActiveExamId(e.id);
                  setPhase("intro");
                }}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-slate-500">Form {e.form} · {e.subjectName}</div>
                      <div className="font-semibold mt-0.5">{e.title}</div>
                      <div className="text-xs text-slate-600 mt-1">{e.description}</div>
                    </div>
                    <ChevronRight className="size-5 text-slate-400 flex-shrink-0" />
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3 text-[10px]">
                    <Badge variant="outline" className="flex items-center gap-1">
                      <ListChecks className="size-3" /> {e.questionCount} Qs
                    </Badge>
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Clock className="size-3" /> {e.durationMinutes} min
                    </Badge>
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Trophy className="size-3" /> Pass: {e.passThreshold}%
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (phase === "intro" && activeExamId) {
    return (
      <ExamIntro
        examId={activeExamId}
        onStart={() => setPhase("taking")}
        onBack={() => {
          setActiveExamId(null);
          setPhase("list");
        }}
      />
    );
  }

  if (phase === "taking" && activeExamId) {
    return (
      <ExamRunner
        examId={activeExamId}
        onFinish={() => setPhase("result")}
        onBack={() => {
          setActiveExamId(null);
          setPhase("list");
        }}
      />
    );
  }

  if (phase === "result" && activeExamId) {
    return (
      <ExamResultView
        examId={activeExamId}
        onRetake={() => setPhase("intro")}
        onBackToList={() => {
          setActiveExamId(null);
          setPhase("list");
        }}
      />
    );
  }

  return null;
}

function ExamIntro({
  examId,
  onStart,
  onBack,
}: {
  examId: string;
  onStart: () => void;
  onBack: () => void;
}) {
  const [detail, setDetail] = useState<ExamDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/zh/exams/${examId}`)
      .then((r) => r.json())
      .then((d) => {
        setDetail(d);
        setLoading(false);
      });
  }, [examId]);

  if (loading || !detail) {
    return (
      <div className="space-y-4">
        <div className="h-32 bg-slate-100 animate-pulse rounded-xl" />
        <div className="h-48 bg-slate-100 animate-pulse rounded-xl" />
      </div>
    );
  }

  const { exam, questions } = detail;
  const topicCount = new Set(questions.map((q) => q.topicId)).size;

  return (
    <div className="space-y-4">
      <Button variant="ghost" size="sm" onClick={onBack}>
        <ArrowLeft className="size-4 mr-1" /> Back to exams
      </Button>

      <Card className="border-0 bg-gradient-to-br from-amber-500 to-red-500 text-white">
        <CardContent className="p-6">
          <div className="text-xs uppercase tracking-wider opacity-80">
            Form {exam.form} · {exam.subjectName}
          </div>
          <h2 className="text-2xl font-bold mt-1">{exam.title}</h2>
          <p className="text-sm opacity-90 mt-2">{exam.description}</p>
          <div className="grid grid-cols-3 gap-3 mt-4">
            <div>
              <div className="text-3xl font-bold">{questions.length}</div>
              <div className="text-xs opacity-80">Questions</div>
            </div>
            <div>
              <div className="text-3xl font-bold">{exam.durationMinutes}</div>
              <div className="text-xs opacity-80">Minutes</div>
            </div>
            <div>
              <div className="text-3xl font-bold">{exam.passThreshold}%</div>
              <div className="text-xs opacity-80">To pass</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-amber-300 bg-amber-50">
        <CardContent className="p-4 space-y-2 text-sm">
          <div className="flex items-center gap-2 font-semibold text-amber-800">
            <AlertCircle className="size-4" /> Before you start
          </div>
          <ul className="list-disc pl-5 space-y-1 text-slate-700">
            <li>The timer starts when you click "Start exam" — it cannot be paused.</li>
            <li>Answer ALL questions; you can review and change answers before submitting.</li>
            <li>For open questions, write your answer on paper then self-grade honestly — honesty = real mastery.</li>
            <li>You need <strong>{exam.passThreshold}%</strong> to pass. Score 80%+ to confirm Form {exam.form} mastery.</li>
            <li>Topics covered: {topicCount} different topics from across Form {exam.form}.</li>
            <li>After submitting, you'll see a per-topic breakdown showing where to focus revision.</li>
          </ul>
        </CardContent>
      </Card>

      <Button size="lg" className="w-full" onClick={onStart}>
        Start exam — {exam.durationMinutes} min timer begins
      </Button>
    </div>
  );
}

function ExamRunner({
  examId,
  onFinish,
  onBack,
}: {
  examId: string;
  onFinish: () => void;
  onBack: () => void;
}) {
  const [detail, setDetail] = useState<ExamDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState<Record<number, number | boolean>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const submitRef = useRef<(autoSubmit?: boolean) => Promise<void>>(async () => {});

  useEffect(() => {
    fetch(`/api/zh/exams/${examId}`)
      .then((r) => r.json())
      .then((d) => {
        setDetail(d);
        setTimeLeft(d.exam.durationMinutes * 60);
        setLoading(false);
      });
  }, [examId]);

  const handleSubmit = async (autoSubmit = false) => {
    if (submitting) return;
    setSubmitting(true);
    if (timerRef.current) clearInterval(timerRef.current);
    const responses = detail!.questions.map((q) => ({
      idx: q.idx,
      picked: typeof answers[q.idx] === "number" ? (answers[q.idx] as number) : undefined,
      correct: q.type === "open" ? !!answers[q.idx] : undefined,
    }));
    const res = await fetch(`/api/zh/exams/${examId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ responses }),
    });
    const data = await res.json();
    sessionStorage.setItem(`exam-${examId}-result`, JSON.stringify(data));
    onFinish();
  };

  // Keep the ref current so the timer interval can call it
  useEffect(() => {
    submitRef.current = handleSubmit;
  });

  useEffect(() => {
    if (timeLeft <= 0 || !detail) return;
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          // Auto-submit via ref
          submitRef.current(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [detail]);

  if (loading || !detail) {
    return (
      <div className="space-y-4">
        <div className="h-20 bg-slate-100 animate-pulse rounded-xl" />
        <div className="h-96 bg-slate-100 animate-pulse rounded-xl" />
      </div>
    );
  }

  const { exam, questions } = detail;
  const answeredCount = Object.keys(answers).filter((k) => {
    const v = answers[Number(k)];
    return v !== undefined && v !== null;
  }).length;
  const allAnswered = answeredCount === questions.length;
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const timeLow = timeLeft < 300; // less than 5 min

  const q = questions[currentIdx];

  return (
    <div className="space-y-4">
      {/* Timer + progress header */}
      <Card className={`sticky top-16 z-20 ${timeLow ? "border-red-400 bg-red-50" : ""}`}>
        <CardContent className="p-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Clock className={`size-5 ${timeLow ? "text-red-500 animate-pulse" : "text-slate-500"}`} />
            <div>
              <div className={`text-2xl font-mono font-bold ${timeLow ? "text-red-600" : ""}`}>
                {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
              </div>
              <div className="text-[10px] text-slate-500">{answeredCount}/{questions.length} answered</div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowSubmitConfirm(true)}
              disabled={submitting}
            >
              Submit exam
            </Button>
          </div>
        </CardContent>
        <Progress value={(answeredCount / questions.length) * 100} className="h-1 rounded-none" />
      </Card>

      {/* Question */}
      <Card>
        <CardContent className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="text-xs text-slate-500">
              Question {currentIdx + 1} of {questions.length} · {q.topicTitle} · {q.difficulty}
            </div>
            <Badge variant="outline" className="text-[10px]">
              {q.type === "mcq" ? "Multiple choice" : "Open"}
            </Badge>
          </div>
          <div className="font-medium text-base mb-4">{q.stem}</div>
          {q.type === "mcq" && q.options && (
            <div className="grid gap-2">
              {q.options.map((opt, oi) => (
                <label
                  key={oi}
                  className={`flex items-center gap-2 rounded-lg border p-3 cursor-pointer transition ${
                    answers[q.idx] === oi
                      ? "border-amber-500 bg-amber-50"
                      : "hover:border-slate-400"
                  }`}
                >
                  <input
                    type="radio"
                    name={`q-${q.idx}`}
                    checked={answers[q.idx] === oi}
                    onChange={() => setAnswers({ ...answers, [q.idx]: oi })}
                    className="accent-amber-600"
                  />
                  <span className="text-sm">{String.fromCharCode(65 + oi)}. {opt}</span>
                </label>
              ))}
            </div>
          )}
          {q.type === "open" && (
            <div className="space-y-3">
              <textarea
                value={typeof answers[q.idx] === "string" ? (answers[q.idx] as string) : ""}
                onChange={(e) => setAnswers({ ...answers, [q.idx]: e.target.value })}
                placeholder="Work out your answer on paper, then self-grade below..."
                className="w-full rounded-md border p-3 text-sm min-h-[120px]"
              />
              <div className="flex items-center gap-3 text-sm">
                <span className="text-slate-600 font-medium">Self-grade:</span>
                <label className={`flex items-center gap-1 px-3 py-1.5 rounded-md border cursor-pointer ${
                  answers[q.idx] === true ? "border-emerald-500 bg-emerald-50" : "border-slate-300"
                }`}>
                  <input
                    type="radio"
                    name={`open-${q.idx}`}
                    checked={answers[q.idx] === true}
                    onChange={() => setAnswers({ ...answers, [q.idx]: true })}
                    className="accent-emerald-600"
                  />
                  <CheckCircle2 className="size-4 text-emerald-500" /> Got it right
                </label>
                <label className={`flex items-center gap-1 px-3 py-1.5 rounded-md border cursor-pointer ${
                  answers[q.idx] === false ? "border-red-500 bg-red-50" : "border-slate-300"
                }`}>
                  <input
                    type="radio"
                    name={`open-${q.idx}`}
                    checked={answers[q.idx] === false}
                    onChange={() => setAnswers({ ...answers, [q.idx]: false })}
                    className="accent-red-600"
                  />
                  <XCircle className="size-4 text-red-500" /> Need more practice
                </label>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between gap-3">
        <Button
          variant="outline"
          onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
          disabled={currentIdx === 0}
        >
          Previous
        </Button>
        <div className="text-xs text-slate-500">
          {currentIdx + 1} / {questions.length}
        </div>
        {currentIdx < questions.length - 1 ? (
          <Button onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}>
            Next
          </Button>
        ) : (
          <Button onClick={() => setShowSubmitConfirm(true)} disabled={submitting}>
            Submit exam
          </Button>
        )}
      </div>

      {/* Question grid for quick navigation */}
      <Card>
        <CardContent className="p-3">
          <div className="text-[10px] uppercase tracking-wider text-slate-500 mb-2">Question navigator</div>
          <div className="grid grid-cols-8 sm:grid-cols-10 gap-1.5">
            {questions.map((qq, i) => {
              const isAnswered = answers[qq.idx] !== undefined && answers[qq.idx] !== null && answers[qq.idx] !== "";
              const isCurrent = i === currentIdx;
              return (
                <button
                  key={qq.idx}
                  onClick={() => setCurrentIdx(i)}
                  className={`size-8 rounded text-xs font-medium transition ${
                    isCurrent
                      ? "ring-2 ring-amber-500"
                      : isAnswered
                      ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                      : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Submit confirm dialog */}
      {showSubmitConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 grid place-items-center p-4">
          <Card className="max-w-md w-full">
            <CardContent className="p-5">
              <h3 className="font-bold text-lg">Submit exam?</h3>
              <p className="text-sm text-slate-600 mt-2">
                You've answered <strong>{answeredCount}</strong> of <strong>{questions.length}</strong> questions.
                {!allAnswered && (
                  <span className="text-amber-600 block mt-1">
                    ⚠️ {questions.length - answeredCount} unanswered — these will be marked wrong.
                  </span>
                )}
              </p>
              <div className="flex gap-2 mt-4">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowSubmitConfirm(false)}
                >
                  Keep working
                </Button>
                <Button
                  className="flex-1"
                  onClick={() => {
                    setShowSubmitConfirm(false);
                    handleSubmit();
                  }}
                  disabled={submitting}
                >
                  {submitting ? "Submitting..." : "Submit now"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

function ExamResultView({
  examId,
  onRetake,
  onBackToList,
}: {
  examId: string;
  onRetake: () => void;
  onBackToList: () => void;
}) {
  // Read the saved result from sessionStorage synchronously on first render.
  // The ExamRunner stored it there when the user submitted.
  const [savedData] = useState(() => {
    if (typeof window === "undefined") return null;
    const raw = sessionStorage.getItem(`exam-${examId}-result`);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as {
        result: ExamResult;
        review: ReviewItem[];
        topicBreakdown: TopicBreakdown[];
      };
    } catch {
      return null;
    }
  });

  // If no saved result, redirect back to the list (after first render)
  useEffect(() => {
    if (!savedData) onBackToList();
  }, [savedData, onBackToList]);

  if (!savedData) {
    return (
      <div className="space-y-4">
        <div className="h-32 bg-slate-100 animate-pulse rounded-xl" />
      </div>
    );
  }

  const { result, review, topicBreakdown: breakdown } = savedData;

  const passed = result.passed;

  return (
    <div className="space-y-4">
      <Button variant="ghost" size="sm" onClick={onBackToList}>
        <ArrowLeft className="size-4 mr-1" /> Back to exams list
      </Button>

      {/* Result hero */}
      <Card className={`${passed ? "border-emerald-400 bg-gradient-to-br from-emerald-500 to-teal-500" : "border-amber-400 bg-gradient-to-br from-amber-500 to-red-500"} border-0 text-white`}>
        <CardContent className="p-6 text-center">
          <div className="text-xs uppercase tracking-wider opacity-80">
            {passed ? "PASSED — MASTERY CONFIRMED" : "KEEP PRACTISING"}
          </div>
          <div className="text-6xl font-bold mt-2">{result.scorePct}%</div>
          <div className="text-sm opacity-90 mt-1">
            {result.correct} / {result.total} correct · Grade{" "}
            <span className="bg-white/30 px-2 py-0.5 rounded font-bold">{result.grade}</span>{" "}
            · {result.points} KCSE points
          </div>
          <div className="text-sm mt-3">
            {passed
              ? "Excellent! You've demonstrated Form-level mastery. Move on to the next form or start revising for the next exam."
              : `You needed ${result.passThreshold}% to pass. Review the topics below with red scores, then retake the exam.`}
          </div>
        </CardContent>
      </Card>

      {/* Topic breakdown */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <ListChecks className="size-4 text-slate-500" /> Per-topic breakdown
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {[...breakdown].sort((a, b) => a.pct - b.pct).map((b) => (
            <div key={b.topicId} className="flex items-center gap-3">
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{b.topicTitle}</div>
                <Progress
                  value={b.pct}
                  className={`h-2 ${b.pct >= 80 ? "bg-emerald-100" : b.pct >= 50 ? "bg-amber-100" : "bg-red-100"}`}
                />
              </div>
              <Badge
                variant="outline"
                className={`text-[10px] flex-shrink-0 ${
                  b.pct >= 80
                    ? "border-emerald-300 text-emerald-700 bg-emerald-50"
                    : b.pct >= 50
                    ? "border-amber-300 text-amber-700 bg-amber-50"
                    : "border-red-300 text-red-700 bg-red-50"
                }`}
              >
                {b.correct}/{b.total} · {b.pct}%
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Question-by-question review */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Question review</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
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
                    <div className="text-[10px] text-slate-500 mb-1">
                      Q{i + 1} · {r.topicTitle} · {r.difficulty}
                    </div>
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
                        <Markdown text={r.answerText} className="mt-1" />
                      </div>
                    )}
                    <div className="mt-2 rounded-md bg-blue-50 p-2 text-sm">
                      <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                        Why
                      </span>
                      <Markdown text={r.explanation} className="mt-1" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      <div className="flex gap-2">
        <Button variant="outline" className="flex-1" onClick={onBackToList}>
          Back to exams
        </Button>
        <Button className="flex-1" onClick={onRetake}>
          <RotateCcw className="size-4 mr-1" /> Retake exam
        </Button>
      </div>
    </div>
  );
}
