"use client";

import { useEffect, useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Send, Sparkles, AlertCircle } from "lucide-react";
import { Markdown } from "./Markdown";
import { SUBJECTS } from "@/lib/curriculum";

interface Msg {
  role: "user" | "assistant";
  content: string;
}

export function TutorView({ topicId }: { topicId?: string }) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  // User-selected topic override; falls back to the prop-supplied topicId.
  const [overrideTopic, setOverrideTopic] = useState<string | null>(null);
  const selectedTopic = overrideTopic ?? topicId ?? null;
  const [aiEnabled, setAiEnabled] = useState(false);
  const [aiModel, setAiModel] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/zh/settings").then((r) => r.json()).then((d) => {
      setAiEnabled(d.settings?.aiEnabled ?? false);
      setAiModel(d.settings?.aiModel ?? "");
    });
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, sending]);

  const send = async () => {
    if (!input.trim() || sending) return;
    const q = input.trim();
    setInput("");
    const newMsgs: Msg[] = [...messages, { role: "user", content: q }];
    setMessages(newMsgs);
    setSending(true);

    try {
      const res = await fetch("/api/zh/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: q,
          topicId: selectedTopic,
          history: newMsgs.slice(-6).map((m) => ({
            role: m.role === "user" ? "user" : "assistant",
            content: m.content,
          })),
        }),
      });
      const data = await res.json();
      setMessages([...newMsgs, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages([...newMsgs, {
        role: "assistant",
        content: "Hmm, something went wrong. Please try again.",
      }]);
    }
    setSending(false);
  };

  const allTopics = SUBJECTS.flatMap((s) =>
    s.topics.map((t) => ({ id: t.id, label: `${s.emoji} ${t.code} ${t.title}`, subjectName: s.name }))
  );
  const currentTopic = allTopics.find((t) => t.id === selectedTopic);

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Sparkles className="size-5 text-emerald-500" /> ZeroHero Tutor
            </span>
            <Badge variant={aiEnabled ? "default" : "secondary"} className={aiEnabled ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100" : ""}>
              {aiEnabled ? `AI ON${aiModel ? ` · ${aiModel.split("/").pop()}` : ""}` : "Static Socratic (zero cost)"}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-xs text-slate-600 mb-2">Topic context (optional):</div>
          <select
            value={selectedTopic ?? ""}
            onChange={(e) => setOverrideTopic(e.target.value || null)}
            className="w-full rounded-md border border-slate-300 p-2 text-sm"
          >
            <option value="">No specific topic (general)</option>
            {SUBJECTS.map((s) => (
              <optgroup key={s.id} label={`${s.emoji} ${s.name}`}>
                {s.topics.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.code} {t.title}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          {currentTopic && (
            <div className="text-xs text-slate-500 mt-1">Tutor will focus on: {currentTopic.label}</div>
          )}

          {!aiEnabled && (
            <div className="mt-3 rounded-md bg-amber-50 border border-amber-200 p-3 text-xs flex items-start gap-2">
              <AlertCircle className="size-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                Using built-in Socratic hints engine (free, offline). For richer AI responses, add a
                free API key in <strong>Settings</strong> — works with Groq, OpenRouter, NVIDIA NIM,
                local Ollama, or Z.ai. Optional, never required.
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="flex flex-col h-[480px]">
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.length === 0 && (
            <div className="text-center text-sm text-slate-500 mt-12">
              <Sparkles className="size-8 mx-auto mb-2 text-emerald-400" />
              Ask me anything about your KCSE topics.<br />
              I'll guide you with hints, not just answers — that's how mastery sticks.
            </div>
          )}
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`rounded-2xl px-3 py-2 max-w-[85%] text-sm ${
                  m.role === "user"
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-100 text-slate-800"
                }`}
              >
                <Markdown text={m.content} />
              </div>
            </div>
          ))}
          {sending && (
            <div className="flex justify-start">
              <div className="bg-slate-100 rounded-2xl px-3 py-2 text-sm text-slate-500">
                <Sparkles className="size-4 animate-pulse inline mr-1" /> Thinking...
              </div>
            </div>
          )}
        </div>
        <div className="border-t p-3 flex gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            placeholder="Ask a question... (e.g. 'How do I balance this equation?')"
            className="flex-1 rounded-md border p-2 text-sm resize-none min-h-[40px] max-h-[120px]"
            rows={1}
          />
          <Button onClick={send} disabled={sending || !input.trim()} size="icon">
            <Send className="size-4" />
          </Button>
        </div>
      </Card>

      <Card>
        <CardContent className="p-3 text-xs text-slate-600">
          <strong>Suggested questions:</strong>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {[
              "Explain the mole concept simply.",
              "How do I factorise x² + 5x + 6?",
              "What caused the Scramble for Africa?",
              "Why is the Qur'an considered a miracle?",
              "Difference between mitosis and meiosis?",
            ].map((s) => (
              <button
                key={s}
                onClick={() => setInput(s)}
                className="rounded-full border border-slate-300 px-2.5 py-1 text-xs hover:bg-slate-50"
              >
                {s}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
