// Seed initial mastery records for an existing student.
// Run after seed-curriculum.ts whenever a new student is created.
//
// Run: bun run scripts/seed-mastery.ts
import { db } from "../src/lib/db";
import { ALL_TOPICS, prerequisiteTopicIds } from "../src/lib/curriculum";

async function main() {
  let student = await db.student.findFirst();
  if (!student) {
    student = await db.student.create({
      data: { name: "Student", targetGrade: "A", currentForm: 3, settings: { create: {} } },
    });
  }

  console.log(`Seeding mastery for student ${student.id}...`);
  let created = 0;
  for (const t of ALL_TOPICS) {
    const prereqs = prerequisiteTopicIds(t.id);
    const unlocked = prereqs.length === 0;
    const rec = await db.masteryRecord.upsert({
      where: { studentId_topicId: { studentId: student.id, topicId: t.id } },
      create: {
        studentId: student.id,
        topicId: t.id,
        unlocked,
        status: unlocked ? "available" : "locked",
      },
      update: {},
    });
    if (rec) created++;
  }
  console.log(`Done. ${created} mastery records for student ${student.id}.`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await db.$disconnect(); });
