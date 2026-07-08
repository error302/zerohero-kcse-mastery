// KCSE Curriculum data — KLB-aligned, Form 1-4
// Subjects: Mathematics, Chemistry, Biology, IRE, History
// Each topic has: lessons (markdown), quiz bank, prerequisites, mastery threshold.
// This is the static "zero-cost" backbone of the app.

import type { SubjectSeed, TopicSeed } from "./types";

// ────────────────────────────────────────────────────────
// MATHEMATICS
// ────────────────────────────────────────────────────────
const MATH: TopicSeed[] = [
  // FORM 1
  {
    id: "math-f1-numbers", subjectId: "math", form: 1, code: "F1.1",
    title: "Numbers", summary: "Place value, whole numbers, factors, multiples, GCD, LCM.",
    prerequisites: "", estMinutes: 40,
    lessons: [
      { heading: "Place Value & Number Classification",
        body: `Numbers are classified as **natural numbers** (1, 2, 3, ...), **whole numbers** (0, 1, 2, ...), **integers** (..., -2, -1, 0, 1, 2, ...), **rational numbers** (p/q where q≠0), and **irrational numbers** (√2, π).\n\nEvery digit in a number has a **place value** determined by its position. In 45 382, the digit 5 represents 5 × 1000 = 5000. To read large numbers, group digits in threes from the right using commas or spaces: 4,538,200 or 4 538 200.\n\nOdd numbers (1, 3, 5, ...) and even numbers (0, 2, 4, ...) partition the naturals. Prime numbers (2, 3, 5, 7, 11, ...) have exactly two factors — 1 and themselves. The number 1 is **not** prime.`,
        keyPoints: "Place value grows ×10 each step left\nNatural ⊂ Whole ⊂ Integer ⊂ Rational\n1 is not prime; 2 is the only even prime",
        examples: "Q: Write 304 506 in words. A: Three hundred and four thousand, five hundred and six.\nQ: List primes under 20. A: 2, 3, 5, 7, 11, 13, 17, 19."
      },
      { heading: "Factors, Multiples, GCD & LCM",
        body: `A **factor** of N divides N exactly with no remainder. A **multiple** of N is N × any integer. The **Greatest Common Divisor (GCD)** of two numbers is the largest factor they share; the **Least Common Multiple (LCM)** is the smallest multiple they share.\n\n**Method 1 — Prime factorisation.** Express each number as a product of primes. GCD = product of the lowest powers of common primes; LCM = product of the highest powers of all primes present.\n\n**Method 2 — Euclidean algorithm.** To find GCD(a,b): divide a by b, take remainder r; replace (a,b) with (b,r); repeat until r=0. The last non-zero remainder is the GCD.`,
        keyPoints: "GCD × LCM = a × b\nEuclidean algorithm is fastest for large numbers",
        examples: "GCD(24, 36): 24=2³×3, 36=2²×3². GCD=2²×3=12. LCM=2³×3²=72.\nCheck: 12×72=864=24×36 ✓"
      }
    ],
    questions: [
      { type: "mcq", stem: "What is the place value of digit 7 in 87 432?",
        options: ["Hundreds","Thousands","Ten Thousands","Tens"], answerIndex: 1,
        explanation: "87 432 → 7 is in the thousands position: 7 × 1000 = 7000.", difficulty: "easy" },
      { type: "mcq", stem: "Which of the following is NOT a prime number?",
        options: ["2","9","13","29"], answerIndex: 1,
        explanation: "9 = 3 × 3, so it has factors other than 1 and itself.", difficulty: "easy" },
      { type: "mcq", stem: "Find the GCD of 24 and 36.",
        options: ["6","12","72","4"], answerIndex: 1,
        explanation: "24 = 2³×3, 36 = 2²×3². GCD takes lowest powers: 2²×3 = 12.", difficulty: "medium" },
      { type: "mcq", stem: "Find the LCM of 8 and 12.",
        options: ["4","24","48","96"], answerIndex: 1,
        explanation: "8=2³, 12=2²×3. LCM takes highest powers: 2³×3 = 24.", difficulty: "medium" },
      { type: "open", stem: "Using the Euclidean algorithm, find GCD(252, 198).",
        answerText: "252 = 198×1 + 54; 198 = 54×3 + 36; 54 = 36×1 + 18; 36 = 18×2 + 0. Last non-zero remainder = 18.",
        explanation: "Apply the algorithm step by step until the remainder is zero.", difficulty: "hard" }
    ]
  },
  {
    id: "math-f1-fractions", subjectId: "math", form: 1, code: "F1.2",
    title: "Fractions", summary: "Proper, improper, mixed numbers; operations; equivalent fractions.",
    prerequisites: "math-f1-numbers", estMinutes: 40,
    lessons: [
      { heading: "Types of Fractions & Operations",
        body: `A **fraction** expresses a part of a whole as a/b. **Proper** fractions have a<b (3/4); **improper** have a≥b (5/2); **mixed numbers** combine an integer and proper fraction (2 ½).\n\nTo add/subtract, find a common denominator (usually the LCM). To multiply, multiply numerators and denominators directly. To divide, multiply by the reciprocal of the divisor.\n\n**Equivalent fractions** are obtained by multiplying or dividing both numerator and denominator by the same non-zero number.`,
        keyPoints: "Always simplify to lowest terms\nMixed → improper: (whole × denom) + numer\nReciprocal of a/b is b/a",
        examples: "2/3 + 1/4 = 8/12 + 3/12 = 11/12.\n3/5 × 10/9 = 30/45 = 2/3.\n3/4 ÷ 2/5 = 3/4 × 5/2 = 15/8 = 1 7/8."
      }
    ],
    questions: [
      { type: "mcq", stem: "Simplify 2/3 + 1/4.",
        options: ["3/7","11/12","8/12","3/12"], answerIndex: 1,
        explanation: "LCM of 3 and 4 is 12. 2/3 = 8/12, 1/4 = 3/12. Sum = 11/12.", difficulty: "easy" },
      { type: "mcq", stem: "Convert 2 3/5 to an improper fraction.",
        options: ["10/5","13/5","11/5","6/5"], answerIndex: 1,
        explanation: "(2×5)+3 = 13, over 5 → 13/5.", difficulty: "easy" },
      { type: "mcq", stem: "Evaluate 3/4 ÷ 2/5.",
        options: ["6/20","15/8","8/15","5/6"], answerIndex: 1,
        explanation: "Multiply by reciprocal: 3/4 × 5/2 = 15/8 = 1 7/8.", difficulty: "medium" },
      { type: "open", stem: "A tank is 2/5 full. 30 litres are added and it becomes 3/4 full. Find the tank's capacity.",
        answerText: "Let capacity = C. Then 2C/5 + 30 = 3C/4. Multiply by 20: 8C + 600 = 15C → 7C = 600 → C = 600/7 ≈ 85.71 litres.",
        explanation: "Set up an equation from the before/after fractions.", difficulty: "hard" }
    ]
  },
  {
    id: "math-f1-decimals", subjectId: "math", form: 1, code: "F1.3",
    title: "Decimals & Percentages", summary: "Decimal operations, conversions, percentage of quantities, increases/decreases.",
    prerequisites: "math-f1-fractions", estMinutes: 35,
    lessons: [
      { heading: "Decimals, Percentages & Conversions",
        body: `A **decimal** is another way to write a fraction whose denominator is a power of 10. To convert fraction → decimal, divide numerator by denominator. To convert decimal → percentage, multiply by 100 (and add %).\n\n**Percentage change** = (new − original) / original × 100%. An increase from 200 to 250 is (50/200)×100 = 25% increase.\n\nWhen a quantity increases by r%, multiply by (1 + r/100). When it decreases by r%, multiply by (1 − r/100). Reverse a percentage increase by dividing by (1 + r/100), not subtracting r%.`,
        keyPoints: "Fraction → decimal: divide\nDecimal → %: ×100\n% increase factor: (1+r/100)",
        examples: "0.375 = 3/8. 0.45 = 45%. 25% of 80 = 20. A shirt costing Sh 800 after a 20% discount was originally Sh 1000 (800/0.8)."
      }
    ],
    questions: [
      { type: "mcq", stem: "Express 3/8 as a decimal.",
        options: ["0.375","0.385","0.625","0.833"], answerIndex: 0,
        explanation: "3 ÷ 8 = 0.375.", difficulty: "easy" },
      { type: "mcq", stem: "A price increases from Sh 400 to Sh 500. Percentage increase?",
        options: ["20%","25%","80%","125%"], answerIndex: 1,
        explanation: "(500-400)/400 × 100 = 25%.", difficulty: "medium" },
      { type: "mcq", stem: "After a 20% discount, a TV costs Sh 8 000. Original price?",
        options: ["Sh 9 600","Sh 10 000","Sh 9 800","Sh 12 000"], answerIndex: 1,
        explanation: "8000 = 0.8 × original → original = 10 000.", difficulty: "medium" },
      { type: "open", stem: "A salary rises by 15% to Sh 46 000. Find the original salary.",
        answerText: "New = 1.15 × original → original = 46000 / 1.15 = Sh 40 000.",
        explanation: "Divide the new value by (1 + r/100) to reverse a percentage increase.", difficulty: "hard" }
    ]
  },
  {
    id: "math-f1-algebra", subjectId: "math", form: 1, code: "F1.4",
    title: "Algebraic Expressions", summary: "Simplifying, expanding brackets, factorising, linear equations.",
    prerequisites: "math-f1-numbers", estMinutes: 45,
    lessons: [
      { heading: "Expressions, Equations & Factorising",
        body: `An **algebraic expression** combines letters and numbers with operations (+, −, ×, ÷). **Like terms** have the same variable raised to the same power and can be combined.\n\n**Expanding brackets:** a(b + c) = ab + ac. For (a+b)(c+d) use FOIL: First, Outer, Inner, Last.\n\n**Factorising** reverses expansion. Common methods: (1) HCF — pull out the common factor; (2) Difference of two squares: a² − b² = (a−b)(a+b); (3) Quadratic trinomials: x² + (p+q)x + pq = (x+p)(x+q).\n\nA **linear equation** has the form ax + b = 0. Solve by isolating x: subtract b, divide by a.`,
        keyPoints: "Combine only like terms\nFOIL: (a+b)(c+d) = ac + ad + bc + bd\nDifference of squares: a²−b² = (a+b)(a−b)",
        examples: "Simplify 3(2x − 4) − 2(x + 1) = 6x − 12 − 2x − 2 = 4x − 14.\nFactorise x² + 5x + 6 = (x+2)(x+3).\nSolve 2x + 7 = 15 → x = 4."
      }
    ],
    questions: [
      { type: "mcq", stem: "Expand 3(2x − 5).",
        options: ["6x − 5","6x − 15","5x − 15","6x + 15"], answerIndex: 1,
        explanation: "3 × 2x = 6x; 3 × (−5) = −15.", difficulty: "easy" },
      { type: "mcq", stem: "Factorise x² − 9.",
        options: ["(x−3)²","(x+3)(x−3)","(x−9)(x+1)","(x+3)²"], answerIndex: 1,
        explanation: "Difference of two squares: x² − 3² = (x+3)(x−3).", difficulty: "medium" },
      { type: "mcq", stem: "Solve 3x − 4 = 11.",
        options: ["x = 3","x = 5","x = 7","x = 15"], answerIndex: 1,
        explanation: "3x = 15 → x = 5.", difficulty: "easy" },
      { type: "mcq", stem: "Factorise x² + 7x + 12.",
        options: ["(x+3)(x+4)","(x+2)(x+6)","(x+1)(x+12)","(x−3)(x−4)"], answerIndex: 0,
        explanation: "Need two numbers that multiply to 12 and sum to 7: 3 and 4.", difficulty: "medium" },
      { type: "open", stem: "Solve 2(x − 3) = 5x + 6.",
        answerText: "2x − 6 = 5x + 6 → −3x = 12 → x = −4.",
        explanation: "Expand, collect x-terms on one side, constants on the other.", difficulty: "hard" }
    ]
  },
  {
    id: "math-f1-geometry", subjectId: "math", form: 1, code: "F1.5",
    title: "Geometry — Lines, Angles & Polygons", summary: "Angle properties, triangles, quadrilaterals, polygons.",
    prerequisites: "math-f1-numbers", estMinutes: 45,
    lessons: [
      { heading: "Angle Properties & Polygons",
        body: `**Angles on a straight line** sum to 180°. **Angles around a point** sum to 360°. **Vertically opposite angles** are equal. **Complementary** angles sum to 90°; **supplementary** to 180°.\n\n**Parallel lines cut by a transversal** produce: corresponding angles (equal), alternate angles (equal), co-interior angles (supplementary).\n\n**Triangle angle sum** = 180°. **Quadrilateral angle sum** = 360°. **n-sided polygon** interior angle sum = (n − 2) × 180°. Each interior angle of a regular n-gon = (n−2)×180° / n. Exterior angles always sum to 360°.`,
        keyPoints: "Triangle: 180°, Quadrilateral: 360°\nPolygon interior sum = (n−2)×180°\nExterior angles sum = 360°",
        examples: "Each interior angle of a regular hexagon (n=6) = (6−2)×180° / 6 = 120°.\nIf two angles of a triangle are 50° and 70°, the third = 180° − 120° = 60°."
      }
    ],
    questions: [
      { type: "mcq", stem: "Sum of interior angles of a hexagon (6 sides)?",
        options: ["360°","540°","720°","900°"], answerIndex: 2,
        explanation: "(6 − 2) × 180° = 720°.", difficulty: "easy" },
      { type: "mcq", stem: "Each interior angle of a regular pentagon?",
        options: ["72°","108°","120°","135°"], answerIndex: 1,
        explanation: "(5−2)×180° / 5 = 540°/5 = 108°.", difficulty: "medium" },
      { type: "mcq", stem: "Two angles of a triangle are 47° and 68°. Third angle?",
        options: ["65°","75°","85°","115°"], answerIndex: 0,
        explanation: "180° − (47° + 68°) = 65°.", difficulty: "easy" },
      { type: "mcq", stem: "Alternate angles between parallel lines are...",
        options: ["Supplementary","Equal","Complementary","Sum to 360°"], answerIndex: 1,
        explanation: "Alternate (Z-pattern) angles are equal.", difficulty: "easy" }
    ]
  },
  // FORM 2
  {
    id: "math-f2-indices", subjectId: "math", form: 2, code: "F2.1",
    title: "Indices & Logarithms", summary: "Laws of indices, fractional/negative indices, logarithms.",
    prerequisites: "math-f1-algebra", estMinutes: 45,
    lessons: [
      { heading: "Laws of Indices & Logarithms",
        body: `**Laws of indices:** aᵐ × aⁿ = aᵐ⁺ⁿ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ; a⁰ = 1; a⁻ⁿ = 1/aⁿ; a^(1/n) = ⁿ√a; a^(m/n) = (ⁿ√a)ᵐ.\n\nA **logarithm** answers the question "to what power must the base be raised to get this number?". logₐ b = c means aᶜ = b. Common logs use base 10 (written log). Natural logs use base e (written ln).\n\n**Laws of logarithms:** log(MN) = log M + log N; log(M/N) = log M − log N; log(Mⁿ) = n log M; logₐ a = 1; logₐ 1 = 0.`,
        keyPoints: "a⁻ⁿ = 1/aⁿ\na^(m/n) = (ⁿ√a)ᵐ\nlog(MN) = log M + log N",
        examples: "Simplify 2³ × 2⁵ = 2⁸ = 256.\nEvaluate log₂ 32 = 5 (since 2⁵ = 32).\nlog 1000 = 3 (since 10³ = 1000)."
      }
    ],
    questions: [
      { type: "mcq", stem: "Simplify a³ × a⁵.",
        options: ["a⁸","a¹⁵","a²","2a³"], answerIndex: 0,
        explanation: "Add exponents when multiplying: a³⁺⁵ = a⁸.", difficulty: "easy" },
      { type: "mcq", stem: "Evaluate 16^(3/4).",
        options: ["8","12","24","64"], answerIndex: 0,
        explanation: "16^(1/4) = 2; then 2³ = 8.", difficulty: "medium" },
      { type: "mcq", stem: "log₂ 64 = ?",
        options: ["5","6","7","8"], answerIndex: 1,
        explanation: "2⁶ = 64, so log₂ 64 = 6.", difficulty: "medium" },
      { type: "mcq", stem: "Express log( xy / z ) using log x, log y, log z.",
        options: ["log x + log y − log z","log x × log y ÷ log z","log x + log y + log z","log x − log y − log z"],
        answerIndex: 0, explanation: "log(xy) = log x + log y; then subtract log z.", difficulty: "medium" },
      { type: "open", stem: "Solve 3^(2x−1) = 27.",
        answerText: "27 = 3³, so 2x − 1 = 3 → 2x = 4 → x = 2.",
        explanation: "Express both sides with the same base, then equate exponents.", difficulty: "hard" }
    ]
  },
  {
    id: "math-f2-equations", subjectId: "math", form: 2, code: "F2.2",
    title: "Equations & Simultaneous", summary: "Linear, simultaneous (substitution/elimination), quadratic intro.",
    prerequisites: "math-f1-algebra", estMinutes: 45,
    lessons: [
      { heading: "Simultaneous Equations & Quadratics",
        body: `**Simultaneous linear equations** are solved by:\n• **Substitution** — express one variable in terms of the other, substitute into the second equation.\n• **Elimination** — multiply one or both equations to align coefficients, then add/subtract to remove a variable.\n\nA **quadratic equation** has form ax² + bx + c = 0 (a ≠ 0). Solve by:\n• **Factorisation** — write ax² + bx + c = (px + r)(qx + s).\n• **Quadratic formula** — x = [−b ± √(b² − 4ac)] / 2a. The discriminant Δ = b² − 4ac tells you: Δ > 0 → two real roots; Δ = 0 → one repeated root; Δ < 0 → no real roots.\n• **Completing the square** — rewrite ax² + bx + c as a(x + b/2a)² + (c − b²/4a).`,
        keyPoints: "Discriminant Δ = b² − 4ac\nElimination: align coefficients, then add/subtract\nFactorise first; formula always works",
        examples: "Solve {2x + y = 7, x − y = 2}. Adding: 3x = 9 → x = 3, y = 1.\nSolve x² − 5x + 6 = 0 → (x−2)(x−3) = 0 → x = 2 or 3.\nDiscriminant of x² + 2x + 5: 4 − 20 = −16 (no real roots)."
      }
    ],
    questions: [
      { type: "mcq", stem: "Solve x² − 5x + 6 = 0.",
        options: ["x=1 or 6","x=2 or 3","x=−2 or −3","x=5 or 1"], answerIndex: 1,
        explanation: "(x−2)(x−3)=0 → x=2 or x=3.", difficulty: "easy" },
      { type: "mcq", stem: "Discriminant of 2x² + 3x + 5?",
        options: ["31","−31","49","−49"], answerIndex: 1,
        explanation: "b² − 4ac = 9 − 40 = −31.", difficulty: "medium" },
      { type: "mcq", stem: "Solve {x + y = 6, x − y = 2}.",
        options: ["x=4, y=2","x=3, y=3","x=5, y=1","x=2, y=4"], answerIndex: 0,
        explanation: "Add equations: 2x = 8 → x = 4; then y = 2.", difficulty: "easy" },
      { type: "open", stem: "Solve 3x² − 7x + 2 = 0 using the quadratic formula.",
        answerText: "x = [7 ± √(49 − 24)] / 6 = [7 ± 5]/6 → x = 2 or x = 1/3.",
        explanation: "Apply x = [−b ± √(b² − 4ac)] / 2a with a=3, b=−7, c=2.", difficulty: "hard" }
    ]
  },
  {
    id: "math-f2-trig", subjectId: "math", form: 2, code: "F2.3",
    title: "Trigonometry", summary: "Sine, cosine, tangent; right-angled triangles; angles of elevation.",
    prerequisites: "math-f1-geometry", estMinutes: 50,
    lessons: [
      { heading: "Trig Ratios & Right Triangles",
        body: `In a right-angled triangle, for an angle θ:\n• **sin θ** = opposite / hypotenuse\n• **cos θ** = adjacent / hypotenuse\n• **tan θ** = opposite / adjacent\n\nMemorise SOH-CAH-TOA. The **Pythagorean theorem** states a² + b² = c² for the hypotenuse c.\n\nStandard values: sin 30° = ½, cos 30° = √3/2, tan 45° = 1, sin 60° = √3/2, cos 60° = ½.\n\n**Angle of elevation** is measured upward from horizontal; **angle of depression** downward from horizontal. Both create right-angled triangles to solve with trig ratios.`,
        keyPoints: "SOH-CAH-TOA\na² + b² = c²\nelevation up, depression down",
        examples: "A ladder 5 m leans against a wall with its base 3 m from the wall. Height reached = √(25 − 9) = 4 m.\nAngle of elevation to a 10 m tree from 20 m away: tan θ = 10/20 → θ ≈ 26.57°."
      }
    ],
    questions: [
      { type: "mcq", stem: "In SOH-CAH-TOA, sin θ = ?",
        options: ["adj/hyp","opp/hyp","opp/adj","hyp/opp"], answerIndex: 1,
        explanation: "sin = opposite / hypotenuse.", difficulty: "easy" },
      { type: "mcq", stem: "Find x if cos 60° = x/10.",
        options: ["5","8.66","10","20"], answerIndex: 0,
        explanation: "cos 60° = 0.5 → x = 0.5 × 10 = 5.", difficulty: "easy" },
      { type: "mcq", stem: "Hypotenuse of a right triangle with legs 6 and 8?",
        options: ["10","12","14","100"], answerIndex: 0,
        explanation: "√(36 + 64) = √100 = 10.", difficulty: "easy" },
      { type: "mcq", stem: "tan 45° = ?",
        options: ["0","0.5","1","√3"], answerIndex: 2,
        explanation: "tan 45° = opposite/adjacent in a 45-45-90 triangle = 1.", difficulty: "easy" }
    ]
  },
  {
    id: "math-f2-statistics", subjectId: "math", form: 2, code: "F2.4",
    title: "Statistics — Mean, Median, Mode", summary: "Measures of central tendency; frequency tables; bar charts.",
    prerequisites: "math-f1-numbers", estMinutes: 35,
    lessons: [
      { heading: "Measures of Central Tendency",
        body: `**Mean** = sum of values ÷ number of values. For a frequency table, mean = Σ(fx) / Σf.\n\n**Median** is the middle value when data is ordered. For n values: if n is odd, median = value at position (n+1)/2; if n is even, median = average of the two middle values.\n\n**Mode** is the most frequently occurring value. A dataset can be unimodal (one mode), bimodal (two modes), or have no mode.\n\n**Range** = highest − lowest; measures spread.\n\nFor grouped data, use the midpoint of each class as x in Σ(fx).`,
        keyPoints: "Mean = Σx / n; with frequencies = Σfx / Σf\nMedian = middle of ordered data\nMode = most frequent",
        examples: "Data: 4, 7, 7, 8, 9. Mean = 35/5 = 7. Median = 7. Mode = 7.\nFrequency table: x={2,4,6}, f={3,2,5}. Mean = (6+8+30)/10 = 4.4."
      }
    ],
    questions: [
      { type: "mcq", stem: "Mean of 4, 7, 7, 8, 9?",
        options: ["7","7.5","8","35"], answerIndex: 0,
        explanation: "(4+7+7+8+9)/5 = 35/5 = 7.", difficulty: "easy" },
      { type: "mcq", stem: "Median of 3, 5, 8, 9, 12?",
        options: ["5","8","9","7"], answerIndex: 1,
        explanation: "Middle of 5 ordered values = 3rd = 8.", difficulty: "easy" },
      { type: "mcq", stem: "Mode of 2, 3, 3, 4, 5, 5, 5, 6?",
        options: ["3","4","5","No mode"], answerIndex: 2,
        explanation: "5 appears most often (3 times).", difficulty: "easy" },
      { type: "open", stem: "Find mean from frequency table: x={5,10,15}, f={4,6,2}.",
        answerText: "Σfx = 5×4 + 10×6 + 15×2 = 20 + 60 + 30 = 110. Σf = 12. Mean = 110/12 ≈ 9.17.",
        explanation: "Multiply each x by its frequency, sum, then divide by total frequency.", difficulty: "medium" }
    ]
  },
  // FORM 3
  {
    id: "math-f3-formulae", subjectId: "math", form: 3, code: "F3.1",
    title: "Formulae & Variations", summary: "Changing subject of formula; direct, inverse, joint variation.",
    prerequisites: "math-f2-equations", estMinutes: 40,
    lessons: [
      { heading: "Rearranging Formulae & Variation",
        body: `To change the subject of a formula, treat it as an equation and isolate the new subject using inverse operations — what is added is subtracted, what is multiplied is divided, what is squared is square-rooted.\n\n**Direct variation:** y ∝ x means y = kx (k constant). Doubling x doubles y.\n\n**Inverse variation:** y ∝ 1/x means y = k/x. Doubling x halves y.\n\n**Joint variation:** y ∝ xz means y = kxz. **Partial variation:** y = a + bx combines a fixed part with a varying part.\n\nTo find k, substitute known values. Then rewrite the relation and predict y for any x.`,
        keyPoints: "y = kx (direct); y = k/x (inverse)\nFind k from one known pair\nThen substitute new x",
        examples: "If y ∝ x and y = 15 when x = 5, then k = 3, so y = 3x. When x = 8, y = 24.\nIf p ∝ 1/q and p = 4 when q = 6, k = 24; so p = 24/q. When q = 8, p = 3."
      }
    ],
    questions: [
      { type: "mcq", stem: "Make x the subject of y = 3x + 7.",
        options: ["x = (y−7)/3","x = y/3 − 7","x = 3y + 7","x = (y+7)/3"], answerIndex: 0,
        explanation: "Subtract 7, divide by 3.", difficulty: "easy" },
      { type: "mcq", stem: "If y ∝ x, y = 12 when x = 4. Find y when x = 9.",
        options: ["18","27","36","48"], answerIndex: 1,
        explanation: "k = 3; y = 3×9 = 27.", difficulty: "medium" },
      { type: "mcq", stem: "If p ∝ 1/q and p = 6 when q = 5, find p when q = 15.",
        options: ["2","3","9","18"], answerIndex: 0,
        explanation: "k = 30; p = 30/15 = 2.", difficulty: "medium" },
      { type: "open", stem: "Make t the subject of v = u + at.",
        answerText: "v − u = at → t = (v − u)/a.",
        explanation: "Subtract u, then divide by a.", difficulty: "medium" }
    ]
  },
  {
    id: "math-f3-quadratics", subjectId: "math", form: 3, code: "F3.2",
    title: "Quadratic Expressions & Graphs", summary: "Completing the square, quadratic graphs, maxima/minima.",
    prerequisites: "math-f2-equations", estMinutes: 50,
    lessons: [
      { heading: "Quadratic Graphs & Vertex",
        body: `The graph of y = ax² + bx + c is a **parabola**. If a > 0 it opens upward (has a minimum); if a < 0 it opens downward (has a maximum).\n\nThe **vertex** is at x = −b/(2a), y = f(−b/2a). The axis of symmetry is the vertical line x = −b/(2a).\n\n**Completing the square:** ax² + bx + c = a(x + b/2a)² + (c − b²/4a). The vertex form is y = a(x − h)² + k where (h,k) is the vertex.\n\nThe roots (x-intercepts) are the solutions of ax² + bx + c = 0, found by factorising or the quadratic formula.`,
        keyPoints: "Vertex at x = −b/(2a)\na>0: min; a<0: max\nAxis of symmetry: x = −b/2a",
        examples: "y = x² − 4x + 3. Vertex at x = 4/2 = 2, y = 4 − 8 + 3 = −1. So minimum at (2, −1).\nRoots: (x−1)(x−3) = 0 → x = 1, 3."
      }
    ],
    questions: [
      { type: "mcq", stem: "Vertex x-coordinate of y = x² − 6x + 5?",
        options: ["−3","3","5","6"], answerIndex: 1,
        explanation: "x = −b/(2a) = 6/2 = 3.", difficulty: "easy" },
      { type: "mcq", stem: "y = 2x² + 4x − 1 opens...",
        options: ["Upward (minimum)","Downward (maximum)","Sideways","Linear"], answerIndex: 0,
        explanation: "a = 2 > 0, so parabola opens upward.", difficulty: "easy" },
      { type: "mcq", stem: "Roots of y = x² − 5x + 6?",
        options: ["x=1,6","x=2,3","x=−2,−3","x=5,1"], answerIndex: 1,
        explanation: "(x−2)(x−3)=0 → x=2 or 3.", difficulty: "medium" },
      { type: "open", stem: "Find the minimum value of y = x² + 4x + 7.",
        answerText: "Complete the square: (x+2)² + 3. Minimum at x = −2, y = 3.",
        explanation: "Vertex form reveals the minimum as the constant term.", difficulty: "hard" }
    ]
  },
  {
    id: "math-f3-circles", subjectId: "math", form: 3, code: "F3.3",
    title: "Circle Theorems", summary: "Angle at centre, angle in semicircle, cyclic quadrilaterals, tangents.",
    prerequisites: "math-f1-geometry", estMinutes: 45,
    lessons: [
      { heading: "Circle Theorems",
        body: `**Theorem 1:** Angle at the centre is twice the angle at the circumference subtended by the same arc.\n\n**Theorem 2:** Angle in a semicircle = 90°.\n\n**Theorem 3:** Angles in the same segment are equal.\n\n**Theorem 4 (Cyclic quadrilateral):** Opposite angles sum to 180°. Exterior angle = interior opposite angle.\n\n**Theorem 5 (Tangent):** A tangent is perpendicular to the radius at the point of contact. Two tangents from an external point are equal in length.\n\n**Theorem 6 (Alternate segment):** The angle between a tangent and a chord equals the angle in the alternate segment.\n\n**Theorem 7:** A radius perpendicular to a chord bisects the chord.`,
        keyPoints: "Centre angle = 2 × circumference angle\nSemicircle = 90°\nCyclic quad: opposite angles sum to 180°\nTangent ⊥ radius",
        examples: "If angle at centre = 80°, angle at circumference (same arc) = 40°.\nA cyclic quadrilateral has angles 70°, 110°, 110°, 70° — opposite pairs sum to 180°."
      }
    ],
    questions: [
      { type: "mcq", stem: "Angle at centre = 100°. Angle at circumference (same arc)?",
        options: ["50°","100°","200°","25°"], answerIndex: 0,
        explanation: "Centre angle is twice the circumference angle: 100°/2 = 50°.", difficulty: "easy" },
      { type: "mcq", stem: "Angle in a semicircle = ?",
        options: ["45°","60°","90°","180°"], answerIndex: 2,
        explanation: "Angle subtended by the diameter at the circumference is always 90°.", difficulty: "easy" },
      { type: "mcq", stem: "A cyclic quadrilateral has one angle 75°. Opposite angle = ?",
        options: ["75°","105°","115°","85°"], answerIndex: 1,
        explanation: "Opposite angles of a cyclic quad sum to 180°: 180 − 75 = 105°.", difficulty: "medium" },
      { type: "mcq", stem: "Angle between tangent and radius at point of contact?",
        options: ["45°","60°","90°","180°"], answerIndex: 2,
        explanation: "Tangent is perpendicular to the radius at the point of contact.", difficulty: "easy" }
    ]
  },
  {
    id: "math-f3-commercial", subjectId: "math", form: 3, code: "F3.4",
    title: "Commercial Arithmetic", summary: "Simple/compound interest, hire purchase, depreciation, exchange rates.",
    prerequisites: "math-f1-decimals", estMinutes: 40,
    lessons: [
      { heading: "Interest, HP & Depreciation",
        body: `**Simple interest:** I = P × R × T / 100. Total = P + I.\n\n**Compound interest:** A = P(1 + r/100)ⁿ, where n = number of periods. CI = A − P.\n\n**Hire purchase (HP):** Deposit + instalments. Total HP = deposit + (instalment × number of months). The difference between HP price and cash price is the interest/extra charge.\n\n**Depreciation:** Value after n years = P × (1 − r/100)ⁿ.\n\n**Exchange rates:** Convert by multiplying (if going from foreign to local) or dividing (local to foreign). Always check which direction.`,
        keyPoints: "Simple: I = PRT/100\nCompound: A = P(1 + r/100)ⁿ\nDepreciation: P(1 − r/100)ⁿ",
        examples: "Sh 10 000 at 12% p.a. simple interest for 3 years: I = 10000×12×3/100 = Sh 3 600.\nCompound: A = 10000(1.12)³ = Sh 14 049.28.\nHP: Sh 2 000 deposit + 12 × Sh 500 = Sh 8 000 total."
      }
    ],
    questions: [
      { type: "mcq", stem: "Simple interest on Sh 8 000 at 10% for 2 years?",
        options: ["Sh 800","Sh 1 600","Sh 9 600","Sh 800"], answerIndex: 1,
        explanation: "I = 8000 × 10 × 2 / 100 = Sh 1 600.", difficulty: "easy" },
      { type: "mcq", stem: "Compound amount on Sh 5 000 at 10% for 2 years?",
        options: ["Sh 6 000","Sh 6 050","Sh 5 500","Sh 6 100"], answerIndex: 1,
        explanation: "5000 × (1.1)² = 5000 × 1.21 = Sh 6 050.", difficulty: "medium" },
      { type: "mcq", stem: "HP: deposit Sh 1 500 + 12 instalments of Sh 400. Total HP?",
        options: ["Sh 4 800","Sh 6 300","Sh 5 300","Sh 3 300"], answerIndex: 1,
        explanation: "1500 + (12 × 400) = 1500 + 4800 = Sh 6 300.", difficulty: "easy" },
      { type: "open", stem: "A car worth Sh 800 000 depreciates at 15% p.a. Value after 2 years?",
        answerText: "V = 800 000 × (1 − 0.15)² = 800 000 × 0.7225 = Sh 578 000.",
        explanation: "Use V = P(1 − r/100)ⁿ with r=15, n=2.", difficulty: "hard" }
    ]
  },
  // FORM 4
  {
    id: "math-f4-vectors", subjectId: "math", form: 4, code: "F4.1",
    title: "Vectors & Matrices", summary: "Vector addition, magnitude, position vectors; matrix operations.",
    prerequisites: "math-f3-formulae", estMinutes: 50,
    lessons: [
      { heading: "Vectors & Matrices",
        body: `A **vector** has magnitude and direction. Written as (x, y) or column matrix. **Magnitude** = √(x² + y²). **Addition** is component-wise. **Scalar multiplication** multiplies each component.\n\nA **position vector** of point P (relative to origin O) is OP.\n\nThe **midpoint** of AB is (a + b)/2. The vector from A to B is AB = b − a.\n\nA **matrix** is a rectangular array of numbers. **Matrix addition** requires same dimensions. **Multiplication** requires the inner dimensions to match (m×n times n×p = m×p).\n\nThe **determinant** of a 2×2 matrix [[a,b],[c,d]] is ad − bc. A matrix with det = 0 has no inverse.`,
        keyPoints: "Magnitude = √(x² + y²)\nAB = b − a; midpoint = (a+b)/2\nDet [[a,b],[c,d]] = ad − bc",
        examples: "Vector (3, 4) has magnitude √(9+16) = 5.\nIf A = (1, 2), B = (5, 6): AB = (4, 4); midpoint = (3, 4).\nDet [[2,3],[4,5]] = 10 − 12 = −2."
      }
    ],
    questions: [
      { type: "mcq", stem: "Magnitude of vector (6, 8)?",
        options: ["10","14","100","48"], answerIndex: 0,
        explanation: "√(36 + 64) = √100 = 10.", difficulty: "easy" },
      { type: "mcq", stem: "Det of [[3, 1],[5, 2]]?",
        options: ["1","6","11","−1"], answerIndex: 0,
        explanation: "3×2 − 1×5 = 6 − 5 = 1.", difficulty: "easy" },
      { type: "mcq", stem: "If A = (2, 1), B = (6, 5). Vector AB?",
        options: ["(4, 4)","(8, 6)","(−4, −4)","(4, 6)"], answerIndex: 0,
        explanation: "AB = B − A = (6−2, 5−1) = (4, 4).", difficulty: "medium" },
      { type: "mcq", stem: "Can matrices [[1,2]] and [[1],[2]] be multiplied?",
        options: ["Yes → 1×1","Yes → 2×2","No — shape mismatch","Only if same size"], answerIndex: 0,
        explanation: "1×2 times 2×1 = 1×1 result.", difficulty: "medium" }
    ]
  },
  {
    id: "math-f4-probability", subjectId: "math", form: 4, code: "F4.2",
    title: "Probability", summary: "Single events, combined events, tree diagrams, mutually exclusive/independent.",
    prerequisites: "math-f1-fractions", estMinutes: 45,
    lessons: [
      { heading: "Probability Rules & Trees",
        body: `**Probability** of event E = (favourable outcomes) / (total outcomes), with values from 0 to 1.\n\n**Mutually exclusive events** cannot both happen: P(A or B) = P(A) + P(B).\n\n**Independent events** do not affect each other: P(A and B) = P(A) × P(B).\n\n**P(not A)** = 1 − P(A).\n\nFor **combined events**, use a **tree diagram** — each branch shows probabilities, multiply along a path, add across paths to find total probability.\n\n**With replacement:** probabilities stay the same each draw. **Without replacement:** adjust the denominator after each draw.`,
        keyPoints: "P(A or B) = P(A) + P(B) [mutually exclusive]\nP(A and B) = P(A) × P(B) [independent]\nP(not A) = 1 − P(A)",
        examples: "P(rolling a 5) = 1/6. P(even) = 3/6 = ½.\nDraw 2 cards with replacement, both aces: (4/52)² = 1/169.\nP(rain or shine, mutually exclusive) = 0.7 + 0.3 = 1."
      }
    ],
    questions: [
      { type: "mcq", stem: "P(even number) when rolling a die?",
        options: ["1/6","1/3","1/2","2/3"], answerIndex: 2,
        explanation: "Even numbers: 2, 4, 6 → 3/6 = ½.", difficulty: "easy" },
      { type: "mcq", stem: "P(not A) if P(A) = 0.3?",
        options: ["0.3","0.6","0.7","1.3"], answerIndex: 2,
        explanation: "1 − 0.3 = 0.7.", difficulty: "easy" },
      { type: "mcq", stem: "Two coins flipped. P(both heads)?",
        options: ["1/4","1/2","1/8","3/4"], answerIndex: 0,
        explanation: "Independent: ½ × ½ = ¼.", difficulty: "easy" },
      { type: "mcq", stem: "P(A or B), mutually exclusive, P(A)=0.4, P(B)=0.35?",
        options: ["0.14","0.75","0.85","0.65"], answerIndex: 1,
        explanation: "Mutually exclusive → add: 0.4 + 0.35 = 0.75.", difficulty: "medium" }
    ]
  },
  {
    id: "math-f4-diff", subjectId: "math", form: 4, code: "F4.3",
    title: "Differentiation", summary: "Limits, derivative from first principles, rules, applications.",
    prerequisites: "math-f3-quadratics", estMinutes: 60,
    lessons: [
      { heading: "Differentiation — Rules & Applications",
        body: `The **derivative** dy/dx measures the rate of change of y with respect to x. Geometrically, it is the **gradient of the tangent** to the curve y = f(x) at a point.\n\n**From first principles:** f'(x) = lim[h→0] [f(x+h) − f(x)] / h.\n\n**Standard rules:**\n• d/dx (xⁿ) = nxⁿ⁻¹\n• d/dx (constant) = 0\n• d/dx (cf) = c × f'(x)\n• Sum/difference: differentiate term by term.\n• Product: (uv)' = u'v + uv'\n• Quotient: (u/v)' = (u'v − uv')/v²\n\n**Applications:**\n• Gradient of curve at a point.\n• **Stationary points:** set dy/dx = 0. Use second derivative d²y/dx² — positive means minimum, negative means maximum.\n• **Velocity** is derivative of displacement; **acceleration** is derivative of velocity.`,
        keyPoints: "d/dx(xⁿ) = nxⁿ⁻¹\nStationary points: dy/dx = 0\nf''>0 min, f''<0 max",
        examples: "y = 3x² + 5x − 2 → dy/dx = 6x + 5. At x = 1, gradient = 11.\ny = x³ − 3x² + 4 → dy/dx = 3x² − 6x = 0 → x = 0 or 2.\ny = x⁴ → dy/dx = 4x³."
      }
    ],
    questions: [
      { type: "mcq", stem: "Differentiate y = 4x³.",
        options: ["12x²","4x²","12x³","x³"], answerIndex: 0,
        explanation: "d/dx(4x³) = 4 × 3x² = 12x².", difficulty: "easy" },
      { type: "mcq", stem: "Gradient of y = x² + 3x at x = 2?",
        options: ["5","6","7","10"], answerIndex: 2,
        explanation: "dy/dx = 2x + 3 → 4 + 3 = 7 at x = 2.", difficulty: "medium" },
      { type: "mcq", stem: "Stationary point(s) of y = x² − 4x + 5?",
        options: ["x=1","x=2","x=4","x=−2"], answerIndex: 1,
        explanation: "dy/dx = 2x − 4 = 0 → x = 2.", difficulty: "medium" },
      { type: "open", stem: "Differentiate y = (2x + 1)(x − 3) using the product rule.",
        answerText: "u = 2x+1, u' = 2; v = x−3, v' = 1. y' = u'v + uv' = 2(x−3) + (2x+1)(1) = 2x − 6 + 2x + 1 = 4x − 5. (Verify by expanding: y = 2x² − 5x − 3 → y' = 4x − 5.)",
        explanation: "Apply (uv)' = u'v + uv' or expand first.", difficulty: "hard" }
    ]
  }
];

export const MATH_SUBJECT: SubjectSeed = {
  id: "math", name: "Mathematics", emoji: "🔢", color: "#0EA5E9", order: 1,
  topics: MATH
};

export default MATH_SUBJECT;
