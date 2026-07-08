// Top-level client app shell.
"use client";

import { useState, useCallback } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Sparkles, BookOpen, Brain, CalendarDays, Settings as SettingsIcon, Home, Award } from "lucide-react";
import { Dashboard } from "./Dashboard";
import { SubjectsView } from "./SubjectsView";
import { TutorView } from "./TutorView";
import { PlanView } from "./PlanView";
import { SettingsView } from "./SettingsView";
import { TopicView } from "./TopicView";
import { ExamsView } from "./ExamsView";

export type View =
  | { name: "dashboard" }
  | { name: "subjects" }
  | { name: "topic"; topicId: string }
  | { name: "tutor"; topicId?: string }
  | { name: "plan" }
  | { name: "exams" }
  | { name: "settings" };

export function ZeroHeroApp() {
  const [view, setView] = useState<View>({ name: "dashboard" });

  const activeTab =
    view.name === "dashboard" ? "dashboard"
    : view.name === "subjects" || view.name === "topic" ? "subjects"
    : view.name === "tutor" ? "tutor"
    : view.name === "plan" ? "plan"
    : view.name === "exams" ? "exams"
    : view.name === "settings" ? "settings"
    : "dashboard";

  const openTopic = useCallback((topicId: string) => {
    setView({ name: "topic", topicId });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-emerald-50 via-white to-amber-50">
      <header className="border-b bg-white/80 backdrop-blur sticky top-0 z-30">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => setView({ name: "dashboard" })}
            className="flex items-center gap-2 group"
          >
            <div className="size-9 rounded-lg bg-gradient-to-br from-emerald-500 to-amber-500 grid place-items-center text-white font-bold shadow-sm">
              Z
            </div>
            <div className="text-left">
              <div className="font-bold leading-tight text-slate-900">ZeroHero</div>
              <div className="text-[10px] uppercase tracking-wide text-slate-500">KCSE Mastery Tutor</div>
            </div>
          </button>
          <div className="text-xs text-slate-500 hidden sm:block">
            Math · Chem · Bio · IRE · History
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-4">
        <Tabs value={activeTab} onValueChange={(v) => {
          if (v === "dashboard") setView({ name: "dashboard" });
          else if (v === "subjects") setView({ name: "subjects" });
          else if (v === "tutor") setView({ name: "tutor" });
          else if (v === "plan") setView({ name: "plan" });
          else if (v === "exams") setView({ name: "exams" });
          else if (v === "settings") setView({ name: "settings" });
        }}>
          <TabsList className="grid w-full grid-cols-6 mb-4">
            <TabsTrigger value="dashboard" className="flex items-center gap-1">
              <Home className="size-4" /> <span className="hidden sm:inline">Home</span>
            </TabsTrigger>
            <TabsTrigger value="subjects" className="flex items-center gap-1">
              <BookOpen className="size-4" /> <span className="hidden sm:inline">Subjects</span>
            </TabsTrigger>
            <TabsTrigger value="tutor" className="flex items-center gap-1">
              <Sparkles className="size-4" /> <span className="hidden sm:inline">Tutor</span>
            </TabsTrigger>
            <TabsTrigger value="plan" className="flex items-center gap-1">
              <CalendarDays className="size-4" /> <span className="hidden sm:inline">Plan</span>
            </TabsTrigger>
            <TabsTrigger value="exams" className="flex items-center gap-1">
              <Award className="size-4" /> <span className="hidden sm:inline">Exams</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-1">
              <SettingsIcon className="size-4" /> <span className="hidden sm:inline">Settings</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="mt-0">
            <Dashboard onOpenTopic={openTopic} onNavigate={(v) => setView(v as View)} />
          </TabsContent>
          <TabsContent value="subjects" className="mt-0">
            {view.name === "topic" ? (
              <TopicView
                topicId={view.topicId}
                onBack={() => setView({ name: "subjects" })}
                onOpenTutor={(tid) => setView({ name: "tutor", topicId: tid })}
              />
            ) : (
              <SubjectsView onOpenTopic={openTopic} />
            )}
          </TabsContent>
          <TabsContent value="tutor" className="mt-0">
            <TutorView topicId={view.name === "tutor" ? view.topicId : undefined} />
          </TabsContent>
          <TabsContent value="plan" className="mt-0">
            <PlanView onOpenTopic={openTopic} />
          </TabsContent>
          <TabsContent value="exams" className="mt-0">
            <ExamsView />
          </TabsContent>
          <TabsContent value="settings" className="mt-0">
            <SettingsView />
          </TabsContent>
        </Tabs>
      </main>

      <footer className="mt-auto border-t bg-white/60 py-3 text-center text-xs text-slate-500">
        Built for KCSE mastery · Works offline · AI is optional · $0 by default · {73} topics · {342}+ questions · {20} predictor exams
      </footer>
    </div>
  );
}
