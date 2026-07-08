"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Save, Zap, Eye, EyeOff, ExternalLink, Sparkles, User, Target } from "lucide-react";

interface StudentProfile {
  id: string;
  name: string;
  targetGrade: string;
  currentForm: number;
  examDate: string | null;
}

interface SettingsData {
  aiEnabled: boolean;
  aiBaseUrl: string;
  aiApiKey: string;
  aiModel: string;
  dailyMinutes: number;
  theme: string;
}

const PROVIDER_PRESETS = [
  {
    name: "Z.ai (built-in, free)",
    baseUrl: "",
    model: "glm-4-flash",
    desc: "Zero cost · no API key needed · just toggle on",
    keyRequired: false,
    docs: "https://chat.z.ai",
  },
  {
    name: "Groq (free tier, very fast)",
    baseUrl: "https://api.groq.com/openai/v1",
    model: "llama-3.3-70b-versatile",
    desc: "Free tier · get a key at console.groq.com",
    keyRequired: true,
    docs: "https://console.groq.com",
  },
  {
    name: "OpenRouter (free models)",
    baseUrl: "https://openrouter.ai/api/v1",
    model: "meta-llama/llama-3.2-3b-instruct:free",
    desc: "Has free Llama 3.2 models · key at openrouter.ai",
    keyRequired: true,
    docs: "https://openrouter.ai",
  },
  {
    name: "NVIDIA NIM (trial credits)",
    baseUrl: "https://integrate.api.nvidia.com/v1",
    model: "nvidia/llama-3.1-nemotron-70b-instruct",
    desc: "Trial credits then pay · key at build.nvidia.com",
    keyRequired: true,
    docs: "https://build.nvidia.com",
  },
  {
    name: "Local Ollama (free, your laptop)",
    baseUrl: "http://localhost:11434/v1",
    model: "llama3.2",
    desc: "Runs locally · no internet · needs Ollama installed",
    keyRequired: false,
    docs: "https://ollama.com",
  },
  {
    name: "OpenAI (paid)",
    baseUrl: "https://api.openai.com/v1",
    model: "gpt-4o-mini",
    desc: "Reliable but pay-per-token · key at platform.openai.com",
    keyRequired: true,
    docs: "https://platform.openai.com",
  },
];

export function SettingsView() {
  const { toast } = useToast();
  const [student, setStudent] = useState<StudentProfile | null>(null);
  const [settings, setSettings] = useState<SettingsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [showKey, setShowKey] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingAi, setSavingAi] = useState(false);

  useEffect(() => {
    fetch("/api/zh/student")
      .then((r) => r.json())
      .then((d) => {
        setStudent(d.student);
        if (d.settings) setSettings(d.settings);
        setLoading(false);
      });
  }, []);

  if (loading || !student || !settings) {
    return (
      <div className="space-y-4">
        <div className="h-32 bg-slate-100 animate-pulse rounded-xl" />
        <div className="h-64 bg-slate-100 animate-pulse rounded-xl" />
      </div>
    );
  }

  const saveProfile = async () => {
    setSavingProfile(true);
    await fetch("/api/zh/student", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(student),
    });
    setSavingProfile(false);
    toast({ title: "Profile saved", description: "Your student profile was updated." });
  };

  const saveAi = async () => {
    setSavingAi(true);
    await fetch("/api/zh/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    setSavingAi(false);
    toast({
      title: settings.aiEnabled ? "AI enabled" : "AI disabled",
      description: settings.aiEnabled
        ? `Using ${settings.model || "default model"}`
        : "Using built-in Socratic hints engine (zero cost).",
    });
  };

  const applyPreset = (preset: typeof PROVIDER_PRESETS[number]) => {
    setSettings({
      ...settings,
      aiBaseUrl: preset.baseUrl,
      aiModel: preset.model,
      aiApiKey: preset.keyRequired ? settings.aiApiKey : "",
    });
  };

  return (
    <div className="space-y-4">
      {/* Profile */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <User className="size-4 text-emerald-500" /> Student profile
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={student.name}
              onChange={(e) => setStudent({ ...student, name: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="form">Current form</Label>
              <select
                id="form"
                value={student.currentForm}
                onChange={(e) => setStudent({ ...student, currentForm: Number(e.target.value) })}
                className="w-full rounded-md border p-2 text-sm"
              >
                <option value={1}>Form 1</option>
                <option value={2}>Form 2</option>
                <option value={3}>Form 3</option>
                <option value={4}>Form 4</option>
              </select>
            </div>
            <div>
              <Label htmlFor="grade">Target grade</Label>
              <select
                id="grade"
                value={student.targetGrade}
                onChange={(e) => setStudent({ ...student, targetGrade: e.target.value })}
                className="w-full rounded-md border p-2 text-sm"
              >
                {["A", "A-", "B+", "B", "B-", "C+", "C", "C-", "D+", "D", "D-", "E"].map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <Label htmlFor="exam" className="flex items-center gap-1">
              <Target className="size-3" /> KCSE exam start date
            </Label>
            <Input
              id="exam"
              type="date"
              value={student.examDate ?? ""}
              onChange={(e) => setStudent({ ...student, examDate: e.target.value || null })}
            />
            <p className="text-xs text-slate-500 mt-1">
              Used to compute "days to KCSE" on your dashboard.
            </p>
          </div>
          <Button onClick={saveProfile} disabled={savingProfile}>
            <Save className="size-4 mr-1" /> {savingProfile ? "Saving..." : "Save profile"}
          </Button>
        </CardContent>
      </Card>

      {/* AI Tutor */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Sparkles className="size-4 text-purple-500" /> AI Tutor (optional)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-md bg-emerald-50 border border-emerald-200 p-3 text-xs text-slate-700">
            <strong className="text-emerald-700">Zero-cost by default.</strong> The app works fully
            offline with a built-in Socratic hints engine. AI is OPTIONAL — only enable if you have
            a key from a provider below. Even free tiers (Groq, OpenRouter, Z.ai, local Ollama) cost
            nothing.
          </div>

          <div className="flex items-center justify-between rounded-lg border p-3">
            <div>
              <div className="font-medium text-sm">Enable AI tutor</div>
              <div className="text-xs text-slate-500">
                {settings.aiEnabled
                  ? "Active — using external AI model."
                  : "Off — using built-in static Socratic hints."}
              </div>
            </div>
            <Switch
              checked={settings.aiEnabled}
              onCheckedChange={(c) => setSettings({ ...settings, aiEnabled: c })}
            />
          </div>

          {/* Provider presets */}
          <div>
            <Label>Quick presets</Label>
            <div className="grid sm:grid-cols-2 gap-2 mt-2">
              {PROVIDER_PRESETS.map((p) => (
                <button
                  key={p.name}
                  onClick={() => applyPreset(p)}
                  className="text-left rounded-md border p-2.5 hover:border-emerald-400 hover:bg-emerald-50/30 transition"
                >
                  <div className="text-sm font-medium">{p.name}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{p.desc}</div>
                  {p.keyRequired && (
                    <Badge variant="outline" className="mt-1 text-[10px]">Needs API key</Badge>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div>
            <Label htmlFor="baseUrl">API base URL</Label>
            <Input
              id="baseUrl"
              value={settings.aiBaseUrl}
              onChange={(e) => setSettings({ ...settings, aiBaseUrl: e.target.value })}
              placeholder="https://api.groq.com/openai/v1  (empty = built-in Z.ai)"
            />
            <p className="text-xs text-slate-500 mt-1">
              Leave empty to use Z.ai's built-in SDK (no key needed).
            </p>
          </div>

          <div>
            <Label htmlFor="apiKey">API key</Label>
            <div className="flex gap-2">
              <Input
                id="apiKey"
                type={showKey ? "text" : "password"}
                value={settings.aiApiKey}
                onChange={(e) => setSettings({ ...settings, aiApiKey: e.target.value })}
                placeholder="sk-..."
              />
              <Button type="button" variant="outline" size="icon" onClick={() => setShowKey(!showKey)}>
                {showKey ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </Button>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Stored locally in this browser/laptop only. Never shared.
            </p>
          </div>

          <div>
            <Label htmlFor="model">Model</Label>
            <Input
              id="model"
              value={settings.aiModel}
              onChange={(e) => setSettings({ ...settings, aiModel: e.target.value })}
              placeholder="e.g. llama-3.3-70b-versatile"
            />
          </div>

          <div>
            <Label htmlFor="daily">Daily study goal (minutes)</Label>
            <Input
              id="daily"
              type="number"
              value={settings.dailyMinutes}
              onChange={(e) => setSettings({ ...settings, dailyMinutes: Number(e.target.value) })}
            />
          </div>

          <Button onClick={saveAi} disabled={savingAi}>
            <Zap className="size-4 mr-1" /> {savingAi ? "Saving..." : "Save AI settings"}
          </Button>
        </CardContent>
      </Card>

      {/* About */}
      <Card>
        <CardContent className="p-4 text-xs text-slate-600 space-y-1">
          <div className="font-semibold text-slate-800">About ZeroHero</div>
          <p>
            Lowest-cost KCSE mastery tutor for Kenyan students. Built around the KLB syllabus,
            prerequisite-gated learning (master Form 1 before Form 2), spaced repetition (SM-2),
            and the E→A grade contract.
          </p>
          <p className="mt-2">
            Subjects covered: Mathematics, Chemistry, Biology, IRE, History & Government — Form 1 to 4.
          </p>
          <p className="mt-2 text-slate-500">
            Inspired by agent-skills (structured workflows + verification gates) and agency-agents
            (specialised AI personas — here: Socratic tutor + curriculum designer + knowledge steward).
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
