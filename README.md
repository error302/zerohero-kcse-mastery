# ZeroHero KCSE — Mastery Tutor

**Lowest-cost KCSE mastery tutor for Kenyan secondary students.** Runs entirely offline at $0 cost. AI tutor is optional and pluggable.

Built as an upgrade of [error302/zerohero](https://github.com/error302/zerohero), with patterns borrowed from [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) (structured workflows + verification gates) and [msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents) (specialised AI personas — Socratic Tutor + Curriculum Designer + Knowledge Steward).

## ✨ Features

### Mastery-assurance architecture
- **Prerequisite-gated learning** — a topic stays locked until its prerequisites are mastered (≥80%). Student can't attempt Mole Concept without first mastering Chemical Formulae.
- **SM-2 spaced repetition** algorithm tracks ease factor, interval, repetitions, and next-review date per topic per student.
- **80% mastery threshold** to mark a topic "mastered" and unlock dependents.
- **E→A grade contract** dashboard showing current grade vs target grade with KCSE points.
- **Daily streaks + 2-minute daily challenge** for consistency.
- **Auto-generated daily study plan** mixes due-for-review topics with new available topics.
- **Mastery weighting**: 60% best score + 25% recency + 15% repetitions.

### Subjects (5, Form 1-4, KLB-aligned)
- **Mathematics** — 16 topics (Numbers → Differentiation)
- **Chemistry** — 15 topics (Intro → Environmental Chemistry)
- **Biology** — 15 topics (Intro → Ecology II)
- **IRE** (Islamic Religious Education) — 14 topics (Qur'an → Devotional Acts)
- **History & Government** — 13 topics (Intro → Government of Kenya)
- **Total: 73 topics, 74 lessons, 342+ quiz questions, 20 predictor exams**

### Visual aids for Chemistry & Biology
13 inline SVG diagrams (fully offline, no external images):
- **Chemistry:** Atom (Bohr model, configurable), Bunsen flame, Distillation apparatus, Electrolysis cell
- **Biology:** Animal cell, Plant cell, Leaf cross-section, Human heart (4 chambers), Nephron, Food chain, Reflex arc, Photosynthesis-respiration cycle, Eutrophication process

Selected lessons also include curated YouTube video links (Khan Academy, Amoeba Sisters, Crash Course) that open in a new tab when online.

### Predictor exams
20 end-of-year exams (5 subjects × 4 forms), 12-20 questions each:
- Real timer with auto-submit at zero
- Question navigator grid
- Submit confirmation dialog
- **Per-topic breakdown** showing exactly which topics to revise
- Full question-by-question review with model answers and explanations
- KCSE grade + points awarded (E to A, 1 to 12 points)
- Pass threshold: 80% to confirm year-level mastery

### AI Tutor (optional, $0 by default)
The app works fully offline with a built-in **static Socratic hints engine** (rule-based pattern matching for Math/Chem/Bio/IRE/History questions). AI is **OPTIONAL** — Settings panel supports any OpenAI-compatible API key:
- **Z.ai** (built-in via `z-ai-web-dev-sdk`, free)
- **Groq** (free tier, very fast)
- **OpenRouter** (free Llama 3.2 models)
- **NVIDIA NIM** (trial credits, then pay)
- **Local Ollama** (free, runs on laptop, no internet)
- **OpenAI** (paid)

If AI is disabled or fails, automatic fallback to static Socratic hints. API key stored locally only — never shared.

## 🚀 Quick Start

```bash
# Install dependencies
bun install

# Set up the database
bun run db:push

# Seed the curriculum (one-time)
bun run scripts/seed-curriculum.ts
bun run scripts/seed-mastery.ts

# Run the dev server
bun run dev
# Open http://localhost:3000
```

### Tech stack
- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS** + shadcn/ui (New York style)
- **Prisma** ORM + SQLite (local file, no external DB)
- **z-ai-web-dev-sdk** for built-in AI fallback
- No external services required — runs 100% on a laptop

## 📁 Project Structure

```
.
├── prisma/
│   └── schema.prisma              # Student, Subject, Topic, Lesson, Question, Mastery, QuizAttempt, StudySession, Plan, Streak, Settings
├── scripts/
│   ├── seed-curriculum.ts         # One-time curriculum seeder
│   └── seed-mastery.ts            # One-time mastery record seeder
├── src/
│   ├── app/
│   │   ├── api/zh/                # REST API: student, curriculum, topics, quiz/submit, tutor, plan, settings, daily, exams
│   │   ├── layout.tsx
│   │   └── page.tsx               # Main app shell
│   ├── components/
│   │   └── zerohero/
│   │       ├── ZeroHeroApp.tsx    # Top-level tabs (Home, Subjects, Tutor, Plan, Exams, Settings)
│   │       ├── Dashboard.tsx
│   │       ├── SubjectsView.tsx
│   │       ├── TopicView.tsx      # Lesson reader + quiz runner
│   │       ├── TutorView.tsx
│   │       ├── PlanView.tsx
│   │       ├── ExamsView.tsx      # Predictor exam system
│   │       ├── SettingsView.tsx
│   │       ├── Markdown.tsx       # Markdown + diagram/video token renderer
│   │       └── diagrams.tsx       # 13 inline SVG diagrams
│   └── lib/
│       ├── curriculum/
│       │   ├── types.ts
│       │   ├── math.ts            # Mathematics curriculum data
│       │   ├── chem.ts            # Chemistry curriculum data
│       │   ├── bio.ts             # Biology curriculum data
│       │   ├── ire.ts             # IRE curriculum data
│       │   ├── hist.ts            # History curriculum data
│       │   ├── exams.ts           # 20 predictor exams
│       │   └── index.ts
│       ├── mastery/
│       │   └── engine.ts          # SM-2 + mastery scoring + grade mapping
│       ├── ai/
│       │   └── tutor.ts           # Static Socratic + OpenAI-compatible routing
│       └── zh/
│           └── db.ts              # Student/mastery/streak helpers
└── package.json
```

## 🎯 Mastery Methodology

The app implements three evidence-based learning strategies:

1. **Prerequisite chaining** — every topic declares its prerequisites. A topic is locked until ALL prerequisites are mastered (≥80%). This prevents the "E grade trap" where a Form 3 student fails Mole Concept because they never mastered Form 2 Chemical Formulae.

2. **Spaced repetition (SM-2)** — after each quiz, the SM-2 algorithm computes when to next review the topic based on:
   - Quality of response (0-5, derived from quiz score)
   - Ease factor (starts at 2.5, adjusts based on performance)
   - Repetition count
   - Interval in days
   
   Topics due for review appear in the daily plan automatically.

3. **Active recall + immediate feedback** — every quiz grades server-side, shows the correct answer with explanation, and updates the mastery score. The review screen shows model answers for open questions.

## 💰 Cost Strategy

| Component | Cost |
|-----------|------|
| Static curriculum (73 topics, 342+ questions) | $0 |
| SVG diagrams (13 inline) | $0 |
| SM-2 spaced repetition engine | $0 |
| Static Socratic hints engine | $0 |
| All data stored locally (SQLite) | $0 |
| **Optional:** External AI tutor (Groq free tier / OpenRouter free models / local Ollama) | $0 |
| **Optional:** Paid AI providers (OpenAI, NVIDIA NIM after trial) | Pay-per-token |

**Default configuration = $0 forever.** The student can use the app for the entire KCSE cycle without paying anything.

## 📝 Curriculum Coverage

### Mathematics (16 topics)
- **Form 1:** Numbers, Fractions, Decimals & Percentages, Algebraic Expressions, Geometry
- **Form 2:** Indices & Logarithms, Equations & Simultaneous, Trigonometry, Statistics
- **Form 3:** Formulae & Variations, Quadratic Expressions & Graphs, Circle Theorems, Commercial Arithmetic
- **Form 4:** Vectors & Matrices, Probability, Differentiation

### Chemistry (15 topics)
- **Form 1:** Introduction, Matter Classification, Acids/Bases/Indicators, Air & Combustion, Water & Hydrogen
- **Form 2:** Atomic Structure, Formulae & Bonding, Salts & Stoichiometry
- **Form 3:** Mole Concept, Organic Chemistry I, Acids/Bases Advanced, Energy & Rates
- **Form 4:** Electrochemistry, Metals & Extraction, Environmental Chemistry

### Biology (15 topics)
- **Form 1:** Introduction, Classification, Cell, Nutrition, Cell Physiology
- **Form 2:** Transport, Respiration, Reproduction, Ecology I
- **Form 3:** Genetics, Excretion & Homeostasis, Nervous System
- **Form 4:** Evolution, Response & Support, Ecology II

### IRE (14 topics)
- **Form 1:** Qur'an, Tawheed, Pillars of Islam, Prophets, Seerah of Muhammad ﷺ
- **Form 2:** Fiqh (Taharah & Salah), Akhlaq, Family Life
- **Form 3:** Sources of Shariah, East African Islamic History, Muamalat
- **Form 4:** Contemporary Issues, Islamic Thought & Reform, Devotional Acts

### History & Government (13 topics)
- **Form 1:** Introduction, Peopling of Kenya, Social/Economic Organisation, Political Organisation
- **Form 2:** Coastal Trade, Spread of Religion, Scramble for Africa
- **Form 3:** African Resistance, Colonial Administration, World Wars
- **Form 4:** Mau Mau, Independent Kenya, Government of Kenya

## 🤝 Acknowledgements

- [error302/zerohero](https://github.com/error302/zerohero) — original KCSE prep app, foundation for the prerequisite-gated learning system
- [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) — structured workflow patterns (spec → plan → build → verify → review → ship) and verification-gate discipline
- [msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents) — specialised AI persona patterns (Socratic tutor, curriculum designer, knowledge steward)
- KLB (Kenya Literature Bureau) textbooks — curriculum alignment reference

## 📜 License

MIT — use freely for Kenyan students and KCSE preparation.

---

**Built with ❤️ to help Kenyan students achieve A grades in KCSE.**

*"Education is the most powerful weapon which you can use to change the world." — Nelson Mandela*
