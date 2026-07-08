// AI Tutor module — OPTIONAL, OpenAI-compatible. Zero-cost by default.
//
// Supports any provider whose API follows the OpenAI /v1/chat/completions shape:
//   • NVIDIA NIM (integrate.api.nvidia.com/v1)
//   • Groq (api.groq.com/openai/v1) — has free tier
//   • OpenRouter (openrouter.ai/api/v1) — has free models
//   • Local Ollama via OpenAI-compat shim (localhost:11434/v1)
//   • Z.ai (chatglm.cn) — via z-ai-web-dev-sdk
//   • OpenAI proper
//
// If aiEnabled = false OR no key set, falls back to the static Socratic hints engine.

import ZAI from "z-ai-web-dev-sdk";
import { getTopic } from "@/lib/curriculum";

export interface AiConfig {
  enabled: boolean;
  baseUrl: string; // empty = use z-ai-web-dev-sdk
  apiKey: string;
  model: string;
}

export interface ChatMsg {
  role: "system" | "user" | "assistant";
  content: string;
}

// ─────────────────────────────────────────────────────────
// STATIC SOCRATIC HINTS ENGINE — zero-cost fallback
// ─────────────────────────────────────────────────────────
//
// Recognises common question patterns in Math, Chem, Bio, IRE, History
// and returns a Socratic-style hint instead of the answer.

const SOCRATIC_PATTERNS: Array<{
  match: RegExp;
  hint: string;
}> = [
  // Math
  {
    match: /^(how do i|how to|find|solve|simplify|evaluate|expand|factor)/i,
    hint: "Let's break this down together. (1) What kind of problem is it — arithmetic, algebra, geometry? (2) What rule or formula applies? (3) What does the question ask you to find? (4) Try the first step, then we'll check.",
  },
  {
    match: /\b(derivative|differentiate|differential|gradient)\b/i,
    hint: "For differentiation: recall the power rule — d/dx(xⁿ) = n·xⁿ⁻¹. What is n in your expression? Differentiate each term separately. Then, if asked for the gradient at a point, substitute x.",
  },
  {
    match: /\b(quadratic|equation.*x²|x\^2)\b/i,
    hint: "Quadratic equation? Try these in order: (1) factorise into (x+a)(x+b)=0; (2) if no easy factorisation, use x = [−b ± √(b²−4ac)] / 2a. The discriminant Δ=b²−4ac tells you: Δ>0 two roots, Δ=0 one root, Δ<0 no real root.",
  },
  {
    match: /\b(fraction|simplif.*fraction|add.*fraction|divide.*fraction)\b/i,
    hint: "Fractions: to add/subtract, find a common denominator (usually the LCM). To multiply, multiply tops and bottoms. To divide, multiply by the reciprocal. Always simplify the final answer.",
  },
  // Chem
  {
    match: /\b(mole|molar|avogadro|concentration)\b/i,
    hint: "Mole concept: n = mass ÷ molar mass. At rtp, 1 mole of any gas = 24 dm³. Concentration (mol/dm³) = moles ÷ volume (dm³). Identify which quantity you have and which you need.",
  },
  {
    match: /\b(balance|balancing.*equation)\b/i,
    hint: "Balancing equations: count atoms of each element on both sides. Adjust COEFFICIENTS only (never subscripts). Start with the element that appears in the fewest places. Balance O and H last if they appear in water.",
  },
  {
    match: /\b(acid|base|ph|neutralis)\b/i,
    hint: "Acid-base: acid has pH<7 (turns blue litmus red), base has pH>7 (turns red litmus blue). Neutralisation: acid + base → salt + water. Strong acid ionises fully; weak acid partially.",
  },
  // Bio
  {
    match: /\b(photosynthesis|respiration|glucose|atp)\b/i,
    hint: "Photosynthesis: 6CO₂ + 6H₂O →(light, chlorophyll)→ C₆H₁₂O₆ + 6O₂. Respiration (aerobic): C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 38 ATP. Which direction is your problem going?",
  },
  {
    match: /\b(cell|mitochondr|chloroplast|nucleus|organelle)\b/i,
    hint: "Cell biology: identify the organelle's function. Mitochondria → respiration. Chloroplasts → photosynthesis (plants only). Nucleus → DNA, control. Cell wall (cellulose, plants only). Ribosomes → protein synthesis.",
  },
  {
    match: /\b(genetics|punnett|genotype|phenotype|homozyg|heterozyg|alleles)\b/i,
    hint: "Genetics: write parents' genotypes. Cross alleles in a Punnett square. Heterozygous × heterozygous (Tt × Tt) → 3:1 phenotype, 1:2:1 genotype. Dominant allele masks recessive.",
  },
  // IRE
  {
    match: /\b(qur'?an|quran|surah|revelat)\b/i,
    hint: "Qur'an: 114 surahs revealed over 23 years. Makkan (focus on aqidah), Madinan (focus on laws). Compiled under Abu Bakr; standardised under Uthman. What specific aspect do you need?",
  },
  {
    match: /\b(tawheed|shirk|oneness of allah)\b/i,
    hint: "Tawheed has three categories: Rububiyyah (Lordship), Asma wa Sifat (Names & Attributes), Uluhiyyah (Worship). Shirk is its opposite — associating partners with Allah. Which category is your question about?",
  },
  {
    match: /\b(wudu|ablution|ghusl|salah|prayer)\b/i,
    hint: "Purification: wudu (9 steps) for daily salah; ghusl after intimacy/menstruation; tayammum when no water. Make sure you know the nullifiers of wudu before proceeding.",
  },
  // History
  {
    match: /\b(scramble|colonis|colonial|berlin)\b/i,
    hint: "Scramble for Africa: causes = economic, strategic, nationalism. Berlin Conference 1884-85 set the 'effective occupation' rule. Kenya became a British protectorate in 1895, Crown Colony in 1920.",
  },
  {
    match: /\b(mau mau|independence|1963|kenyatta|dedan kimathi)\b/i,
    hint: "Mau Mau (1952-1960) = Kenya Land and Freedom Army. Causes: land loss, taxation, kipande, racial discrimination. Key leaders: Dedan Kimathi, Waruhiu Itote (General China). Kapenguria Six arrested 1952. Independence: 12 December 1963.",
  },
  {
    match: /\b(constitution|devolution|47 counties|2010)\b/i,
    hint: "Constitution of Kenya 2010: supreme law. Three arms (Executive, Legislature, Judiciary). 47 devolved counties. Bill of Rights. Presidency max 2 terms of 5 years. Promulgated 27 August 2010.",
  },
];

export function socraticHint(question: string): string {
  const q = question.trim();
  for (const p of SOCRATIC_PATTERNS) {
    if (p.match.test(q)) return p.hint;
  }
  // Generic Socratic fallback
  return `Let's work through this step by step. First, identify: (1) which topic in your KCSE syllabus does this belong to? (2) What have you already tried? (3) What is the key concept or formula the question is testing? (4) Where exactly are you stuck? Once you share these, I can give you a precise hint.`;
}

// ─────────────────────────────────────────────────────────
// ACTIVE AI CALL — used only when enabled + configured
// ─────────────────────────────────────────────────────────

const SYSTEM_PROMPT = `You are "ZeroHero Tutor", a Socratic KCSE (Kenya Certificate of Secondary Education) tutor for a Kenyan secondary student.
Your role:
- Help the student ACHIEVE MASTERY in Math, Chemistry, Biology, IRE, and History.
- Use the Socratic method: ask guiding questions, give hints, never just dump the answer.
- Be bilingual: respond in English by default; switch to Kiswahili if the student writes in Kiswahili.
- Be KLB-textbook aligned.
- Be encouraging, patient, and concise (max ~150 words per reply).
- If the student is wrong, point out the specific step where they went wrong, then guide.
- If they ask for the answer directly, give it only AFTER they've attempted it, then explain WHY.
- Use clear formatting: short paragraphs, bold for key terms, math in plain notation.
- Reference the topic the student is studying when relevant.
You must NEVER produce content unrelated to KCSE studies.`;

/**
 * Generate a tutor reply. Falls back to socraticHint when AI is disabled.
 */
export async function tutorReply(
  question: string,
  topicId: string | null,
  history: ChatMsg[],
  config: AiConfig
): Promise<string> {
  // STATIC FALLBACK
  if (!config.enabled) {
    return socraticHint(question);
  }

  const topic = topicId ? getTopic(topicId) : null;
  const topicContext = topic
    ? `Current topic: ${topic.code} ${topic.title} (${topic.summary}).`
    : "";

  // z-ai-web-dev-sdk path (default when no baseUrl set)
  if (!config.baseUrl) {
    try {
      const zai = await ZAI.create();
      const messages = [
        { role: "system", content: `${SYSTEM_PROMPT}\n\n${topicContext}` },
        ...history.slice(-6),
        { role: "user", content: question },
      ];
      const res = await zai.chat.completions.create({
        model: config.model || "glm-4-flash",
        messages,
        temperature: 0.6,
        max_tokens: 400,
      });
      const text = res.choices?.[0]?.message?.content;
      if (text && text.trim()) return text.trim();
      return socraticHint(question);
    } catch {
      return socraticHint(question);
    }
  }

  // OpenAI-compatible custom endpoint (NVIDIA NIM, Groq, OpenRouter, Ollama, etc.)
  try {
    const url = config.baseUrl.replace(/\/$/, "") + "/chat/completions";
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify({
        model: config.model,
        messages: [
          { role: "system", content: `${SYSTEM_PROMPT}\n\n${topicContext}` },
          ...history.slice(-6),
          { role: "user", content: question },
        ],
        temperature: 0.6,
        max_tokens: 400,
      }),
    });
    if (!res.ok) {
      // eslint-disable-next-line no-console
      console.warn("[ai] provider error", res.status, await res.text().catch(() => ""));
      return socraticHint(question) + "\n\n_(AI provider returned an error — using built-in Socratic hints.)_";
    }
    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content;
    if (text && text.trim()) return text.trim();
    return socraticHint(question);
  } catch (e) {
    // eslint-disable-next-line no-console
    console.warn("[ai] provider fetch failed", e);
    return socraticHint(question) + "\n\n_(AI unavailable — using built-in Socratic hints.)_";
  }
}
