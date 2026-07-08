// Shared curriculum types

export interface LessonSeed {
  heading: string;
  body: string;
  keyPoints?: string;
  examples?: string;
  // Inline visual cue tokens rendered by the Markdown component:
  //   ::diagram:atom::         → inline SVG from diagrams.tsx
  //   ::diagram:plant-cell::   → plant cell SVG
  //   ::video:YouTubeID:Title:: → embedded YouTube thumbnail + link
  // Place these on their own line in the body.
  visuals?: string[];
}

export interface QuestionSeed {
  type: "mcq" | "open";
  stem: string;
  options?: string[];
  answerIndex?: number;
  answerText?: string;
  explanation: string;
  difficulty: "easy" | "medium" | "hard";
  examYear?: string;
  tags?: string;
}

export interface TopicSeed {
  id: string;
  subjectId: string;
  form: 1 | 2 | 3 | 4;
  code: string;
  title: string;
  summary: string;
  prerequisites: string; // comma-separated topic IDs
  estMinutes: number;
  masteryThreshold?: number;
  lessons: LessonSeed[];
  questions: QuestionSeed[];
}

export interface SubjectSeed {
  id: string;
  name: string;
  emoji: string;
  color: string;
  order: number;
  topics: TopicSeed[];
}
