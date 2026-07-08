// One-time seeder: populate Subject, Topic, Lesson, Question tables from
// the static curriculum data so Prisma relations work cleanly.
//
// Run: bun run scripts/seed-curriculum.ts
import { db } from "../src/lib/db";
import { SUBJECTS } from "../src/lib/curriculum";

async function main() {
  console.log(`Seeding ${SUBJECTS.length} subjects...`);

  for (const s of SUBJECTS) {
    await db.subject.upsert({
      where: { id: s.id },
      create: {
        id: s.id,
        name: s.name,
        emoji: s.emoji,
        color: s.color,
        order: s.order,
      },
      update: {
        name: s.name,
        emoji: s.emoji,
        color: s.color,
        order: s.order,
      },
    });

    for (const t of s.topics) {
      await db.topic.upsert({
        where: { id: t.id },
        create: {
          id: t.id,
          subjectId: s.id,
          form: t.form,
          code: t.code,
          title: t.title,
          summary: t.summary,
          prerequisites: t.prerequisites,
          masteryThreshold: t.masteryThreshold ?? 80,
          estMinutes: t.estMinutes,
          order: 0,
        },
        update: {
          subjectId: s.id,
          form: t.form,
          code: t.code,
          title: t.title,
          summary: t.summary,
          prerequisites: t.prerequisites,
          masteryThreshold: t.masteryThreshold ?? 80,
          estMinutes: t.estMinutes,
        },
      });

      await db.lesson.deleteMany({ where: { topicId: t.id } });
      await db.question.deleteMany({ where: { topicId: t.id } });

      for (const [i, lesson] of t.lessons.entries()) {
        await db.lesson.create({
          data: {
            topicId: t.id,
            order: i,
            heading: lesson.heading,
            body: lesson.body,
            keyPoints: lesson.keyPoints ?? "",
            examples: lesson.examples ?? "",
          },
        });
      }

      for (const q of t.questions) {
        await db.question.create({
          data: {
            topicId: t.id,
            type: q.type,
            stem: q.stem,
            options: q.options ? JSON.stringify(q.options) : "",
            answerIndex: q.answerIndex ?? null,
            answerText: q.answerText ?? null,
            explanation: q.explanation,
            difficulty: q.difficulty,
            examYear: q.examYear ?? null,
            tags: q.tags ?? "",
          },
        });
      }
    }
    console.log(`  ✓ ${s.name} — ${s.topics.length} topics`);
  }

  const subjectCount = await db.subject.count();
  const topicCount = await db.topic.count();
  const lessonCount = await db.lesson.count();
  const questionCount = await db.question.count();
  console.log(
    `\nDone. Subjects: ${subjectCount}, Topics: ${topicCount}, Lessons: ${lessonCount}, Questions: ${questionCount}`
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
