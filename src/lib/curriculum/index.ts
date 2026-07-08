// Curriculum index — combines all subjects and exports helpers.
import type { SubjectSeed, TopicSeed } from "./types";
import MATH_SUBJECT from "./math";
import CHEM_SUBJECT from "./chem";
import BIO_SUBJECT from "./bio";
import IRE_SUBJECT from "./ire";
import HIST_SUBJECT from "./hist";

export const SUBJECTS: SubjectSeed[] = [
  MATH_SUBJECT, CHEM_SUBJECT, BIO_SUBJECT, IRE_SUBJECT, HIST_SUBJECT,
];

export const SUBJECT_BY_ID: Record<string, SubjectSeed> = Object.fromEntries(
  SUBJECTS.map((s) => [s.id, s])
);

export const ALL_TOPICS: TopicSeed[] = SUBJECTS.flatMap((s) => s.topics);

export const TOPIC_BY_ID: Record<string, TopicSeed> = Object.fromEntries(
  ALL_TOPICS.map((t) => [t.id, t])
);

export function getSubject(id: string) {
  return SUBJECT_BY_ID[id];
}
export function getTopic(id: string) {
  return TOPIC_BY_ID[id];
}

export function topicsForSubjectForm(subjectId: string, form: number) {
  return ALL_TOPICS.filter((t) => t.subjectId === subjectId && t.form === form);
}

export function prerequisiteTopicIds(topicId: string): string[] {
  const t = TOPIC_BY_ID[topicId];
  if (!t) return [];
  return t.prerequisites
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

// Sanity check at module load (developer aid)
if (process.env.NODE_ENV !== "production") {
  for (const t of ALL_TOPICS) {
    for (const p of prerequisiteTopicIds(t.id)) {
      if (!TOPIC_BY_ID[p]) {
        // eslint-disable-next-line no-console
        console.warn(`[curriculum] Topic ${t.id} has unknown prerequisite: ${p}`);
      }
    }
  }
}
