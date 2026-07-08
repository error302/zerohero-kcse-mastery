// KCSE Chemistry — KLB Form 1-4
import type { SubjectSeed } from "./types";

const CHEM: SubjectSeed = {
  id: "chem", name: "Chemistry", emoji: "⚗️", color: "#10B981", order: 2,
  topics: [
    // FORM 1
    {
      id: "chem-f1-intro", subjectId: "chem", form: 1, code: "F1.1",
      title: "Introduction to Chemistry", summary: "Role of chemistry, laboratory apparatus, Bunsen burner, safety.",
      prerequisites: "", estMinutes: 30,
      lessons: [
        { heading: "What Chemistry Is & Lab Safety",
          body: `**Chemistry** is the study of the composition, structure, properties, and changes of matter. It underpins medicine, agriculture, industry, and the environment.\n\nCommon laboratory apparatus include the **beaker** (rough volumes), **flask** (Erlenmeyer — mixing), **pipette** (precise volumes), **burette** (titration), **crucible** (strong heating), **test tube** (reactions), **tripod stand** (support), **desiccator** (keep dry).\n\nThe **Bunsen burner** has two flame types:\n• **Luminous flame** — yellow, smoky, made when the air hole is closed; not used for heating.\n• **Non-luminous flame** — blue, steady, very hot, made when the air hole is open; used for heating.\n\n::diagram:bunsen-flame::\n\n**Safety rules:** wear goggles and lab coat; never taste chemicals; add acid to water (not water to acid); read labels; report breakages; tie long hair; never run.\n\n::video:PI4ddG7l4-Y:How to use a Bunsen burner safely (Khan Academy-style demo)::`,
          keyPoints: "Non-luminous (blue) flame is hottest\nAlways add acid to water\nWear goggles, never taste chemicals",
          examples: "If you need to heat a solid strongly, use a crucible over a non-luminous Bunsen flame.\nSpilled acid: neutralise with sodium hydrogen carbonate, then wipe."
        }
      ],
      questions: [
        { type: "mcq", stem: "Which flame is used for heating?",
          options: ["Luminous","Non-luminous","Both equally","Neither"], answerIndex: 1,
          explanation: "Non-luminous (blue) flame is hotter and steady — ideal for heating.", difficulty: "easy" },
        { type: "mcq", stem: "To dilute an acid, you should:",
          options: ["Add water to acid","Add acid to water","Mix in equal streams","Heat first then mix"], answerIndex: 1,
          explanation: "Adding water to acid can cause violent boiling and splash. Acid-to-water prevents this.", difficulty: "easy" },
        { type: "mcq", stem: "Apparatus used to measure exactly 25 cm³ of liquid?",
          options: ["Beaker","Conical flask","Pipette","Measuring cylinder"], answerIndex: 2,
          explanation: "A pipette delivers a single fixed precise volume (e.g. 25 cm³).", difficulty: "easy" },
        { type: "mcq", stem: "Air hole CLOSED on a Bunsen burner produces a...",
          options: ["Blue non-luminous flame","Yellow luminous flame","No flame","Very hot flame"], answerIndex: 1,
          explanation: "Closed hole = limited air = yellow luminous flame.", difficulty: "easy" }
      ]
    },
    {
      id: "chem-f1-matter", subjectId: "chem", form: 1, code: "F1.2",
      title: "Simple Classification of Matter", summary: "States of matter, elements, compounds, mixtures, separation methods.",
      prerequisites: "chem-f1-intro", estMinutes: 45,
      lessons: [
        { heading: "States, Elements, Compounds & Mixtures",
          body: `**Matter** is anything that has mass and occupies space. Three **states**: solid (fixed shape & volume), liquid (fixed volume, takes container shape), gas (no fixed shape or volume).\n\n**Element** — pure substance of one type of atom (e.g. Na, Cl).\n**Compound** — two or more elements chemically combined (e.g. NaCl, H₂O).\n**Mixture** — two or more substances not chemically combined (e.g. air, salt solution).\n\n**Separation methods:**\n• **Filtration** — insoluble solid from liquid (sand + water).\n• **Evaporation** — soluble solid from liquid (salt from water).\n• **Simple distillation** — liquid from solution (water from salt water).\n• **Fractional distillation** — miscible liquids with close bps (crude oil).\n• **Separating funnel** — immiscible liquids (oil + water).\n• **Chromatography** — dissolved substances (ink dyes).\n• **Sublimation** — subliming solid from mixture (iodine, ammonium chloride).\n• **Magnetic separation** — magnetic solid (iron filings from sulphur).\n\n::diagram:distillation::\n\nThe diagram above shows simple distillation: the solution is boiled in the round-bottom flask, vapour rises through the delivery tube into the condenser (cold water jacket), condenses back to liquid, and is collected as the distillate in the receiving flask. The thermometer monitors the boiling temperature to identify the substance.`,
          keyPoints: "Element ≠ Compound ≠ Mixture\nFiltration: insoluble solid\nDistillation: liquid from solution\nChromatography: separates dyes",
          examples: "Salt + sand → dissolve in water → filter (sand is residue) → evaporate filtrate to get salt.\nInk → chromatography → reveals the different dyes that make up the ink colour."
        }
      ],
      questions: [
        { type: "mcq", stem: "Which is a compound?",
          options: ["Air","Brass","Carbon dioxide","Salt solution"], answerIndex: 2,
          explanation: "CO₂ has C and O chemically combined. Air and brass are mixtures.", difficulty: "easy" },
        { type: "mcq", stem: "Best method to separate salt from water?",
          options: ["Filtration","Evaporation","Chromatography","Magnet"], answerIndex: 1,
          explanation: "Salt is soluble; evaporate the water to leave salt behind.", difficulty: "easy" },
        { type: "mcq", stem: "Separate oil from water?",
          options: ["Filter funnel","Separating funnel","Distillation","Chromatography"], answerIndex: 1,
          explanation: "Oil and water are immiscible — a separating funnel drains the lower layer.", difficulty: "medium" },
        { type: "mcq", stem: "Method to separate coloured dyes in ink?",
          options: ["Sublimation","Chromatography","Filtration","Magnet"], answerIndex: 1,
          explanation: "Chromatography separates dissolved substances by their differing speeds on a medium.", difficulty: "medium" },
        { type: "open", stem: "Describe how to separate a mixture of sand, salt, and iron filings.",
          answerText: "1. Use a magnet to remove iron filings. 2. Add water to dissolve the salt. 3. Filter to recover the sand as residue. 4. Evaporate the filtrate to recover the salt.",
          explanation: "Sequence based on each component's properties: magnetic, soluble, insoluble.", difficulty: "hard" }
      ]
    },
    {
      id: "chem-f1-acids", subjectId: "chem", form: 1, code: "F1.3",
      title: "Acids, Bases & Indicators", summary: "Properties of acids/bases, indicators, pH scale.",
      prerequisites: "chem-f1-matter", estMinutes: 35,
      lessons: [
        { heading: "Acids, Bases & Indicators",
          body: `**Acids** are substances that produce H⁺ ions in water. They taste sour, turn blue litmus red, and have pH < 7. Common acids: hydrochloric (HCl), sulphuric (H₂SO₄), nitric (HNO₃), ethanoic (CH₃COOH), citric (in lemons).\n\n**Bases** are substances that produce OH⁻ ions in water (alkalis are soluble bases). They feel soapy, turn red litmus blue, pH > 7. Common bases: sodium hydroxide (NaOH), potassium hydroxide (KOH), ammonia (NH₃), calcium hydroxide (limewater).\n\n**Indicators** change colour based on pH:\n• **Litmus** — red in acid, blue in base.\n• **Phenolphthalein** — colourless in acid, pink in base.\n• **Methyl orange** — red in acid, yellow in base.\n• **Universal indicator** — full rainbow of colours mapping to pH 0–14.\n\n**Neutralisation:** acid + base → salt + water. Example: HCl + NaOH → NaCl + H₂O.`,
          keyPoints: "Acid: pH < 7, sour, blue→red litmus\nBase: pH > 7, soapy, red→blue litmus\nNeutralisation gives salt + water",
          examples: "Lemon juice (citric acid) pH ≈ 2. Pure water pH = 7. Sodium hydroxide pH ≈ 14.\nH₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O."
        }
      ],
      questions: [
        { type: "mcq", stem: "pH of a neutral solution?",
          options: ["0","7","14","1"], answerIndex: 1,
          explanation: "Pure water and neutral solutions have pH = 7.", difficulty: "easy" },
        { type: "mcq", stem: "Colour of phenolphthalein in a base?",
          options: ["Colourless","Pink","Red","Yellow"], answerIndex: 1,
          explanation: "Phenolphthalein turns pink in basic solution.", difficulty: "easy" },
        { type: "mcq", stem: "Products of acid + base reaction?",
          options: ["Salt + hydrogen","Salt + water","Salt + carbon dioxide","Water + carbon dioxide"], answerIndex: 1,
          explanation: "Neutralisation: acid + base → salt + water.", difficulty: "easy" },
        { type: "mcq", stem: "Which is an alkaline (soluble) base?",
          options: ["CuO","NaOH","Fe₂O₃","SiO₂"], answerIndex: 1,
          explanation: "NaOH dissolves in water to give OH⁻ ions — an alkali.", difficulty: "medium" }
      ]
    },
    {
      id: "chem-f1-air", subjectId: "chem", form: 1, code: "F1.4",
      title: "Air & Combustion", summary: "Composition of air, oxygen, rusting, combustion.",
      prerequisites: "chem-f1-matter", estMinutes: 35,
      lessons: [
        { heading: "Air, Oxygen & Combustion",
          body: `**Composition of dry air by volume:** Nitrogen 78%, Oxygen 21%, Argon 0.9%, Carbon dioxide 0.04%, plus trace noble gases and water vapour (variable).\n\n**Oxygen** is prepared in the lab by catalytic decomposition of hydrogen peroxide: 2H₂O₂ →(MnO₂)→ 2H₂O + O₂. It is collected over water because it is only slightly soluble.\n\n**Combustion** is the rapid reaction of a substance with oxygen, releasing heat and light. **Rusting** is the slow oxidation of iron: needs both oxygen AND water.\n\nTo **prevent rusting**: paint, oil/grease, galvanise (coat with zinc), tin plate, use sacrificial metals, alloy with chromium (stainless steel).\n\n**Test for oxygen:** relights a glowing splint.`,
          keyPoints: "Air: 78% N₂, 21% O₂\nRust needs O₂ + H₂O\nOxygen relights glowing splint",
          examples: " Burning candle in inverted jar over water: water rises as O₂ is used up (~1/5 of jar volume).\nIron wool in test tube inverted over water: water rises ~21% confirming oxygen content of air."
        }
      ],
      questions: [
        { type: "mcq", stem: "% of oxygen in air?",
          options: ["21%","78%","0.04%","0.9%"], answerIndex: 0,
          explanation: "Oxygen is ~21% by volume of dry air.", difficulty: "easy" },
        { type: "mcq", stem: "Conditions needed for rusting?",
          options: ["Oxygen only","Water only","Oxygen + water","Sunlight"], answerIndex: 2,
          explanation: "Both oxygen and water must be present for iron to rust.", difficulty: "easy" },
        { type: "mcq", stem: "Test for oxygen gas?",
          options: ["Pop sound with lit splint","Relights glowing splint","Turns lime water milky","Turns litmus red"], answerIndex: 1,
          explanation: "Oxygen relights a glowing splint.", difficulty: "easy" },
        { type: "mcq", stem: "Catalyst used to decompose H₂O₂ to make O₂?",
          options: ["MnO₂","CuO","NaCl","CaCO₃"], answerIndex: 0,
          explanation: "Manganese(IV) oxide catalyses 2H₂O₂ → 2H₂O + O₂.", difficulty: "medium" }
      ]
    },
    {
      id: "chem-f1-water", subjectId: "chem", form: 1, code: "F1.5",
      title: "Water & Hydrogen", summary: "Water purity, reaction of metals with water, hydrogen preparation.",
      prerequisites: "chem-f1-acids", estMinutes: 35,
      lessons: [
        { heading: "Water, Hydrogen & Metal Reactivity",
          body: `**Pure water:** boils at exactly 100°C at sea level, freezes at 0°C, density 1 g/cm³. Impurities raise the boiling point and lower the freezing point.\n\n**Test for water:** anhydrous copper(II) sulphate turns from white to blue; anhydrous cobalt(II) chloride turns from blue to pink.\n\n**Reactivity series (most reactive first):** K, Na, Ca, Mg, Al, Zn, Fe, Sn, Pb, (H), Cu, Ag, Au. Metals above hydrogen react with acids to liberate H₂.\n\n**Reactions with water:** K, Na, Ca react with cold water; Mg reacts with steam; Zn, Fe react with steam only; Cu, Ag, Au do not react.\n\n**Hydrogen preparation:** Zn + 2HCl → ZnCl₂ + H₂. Collect over water (slightly soluble). **Test:** burns with a 'pop' sound.`,
          keyPoints: "Pure water boils at 100°C\nWhite CuSO₄ → blue with water\nK>Na>Ca>Mg>Al>Zn>Fe>(H)>Cu>Ag>Au\nHydrogen: 'pop' test",
          examples: "2Na + 2H₂O → 2NaOH + H₂ (violent fizzing).\nZn + H₂SO₄ → ZnSO₄ + H₂ (steady bubbles).\nMg + 2H₂O →(steam)→ Mg(OH)₂ + H₂."
        }
      ],
      questions: [
        { type: "mcq", stem: "Test for water using copper(II) sulphate?",
          options: ["Blue → white","White → blue","Pink → blue","No change"], answerIndex: 1,
          explanation: "Anhydrous CuSO₄ (white) turns blue when water is added.", difficulty: "easy" },
        { type: "mcq", stem: "Which metal reacts with cold water most vigorously?",
          options: ["Na","Zn","Fe","Cu"], answerIndex: 0,
          explanation: "Sodium is high in the reactivity series and reacts violently with cold water.", difficulty: "easy" },
        { type: "mcq", stem: "Test for hydrogen gas?",
          options: ["Relights glowing splint","'Pop' with lit splint","Turns lime water milky","Turns litmus red"], answerIndex: 1,
          explanation: "Hydrogen burns with a characteristic 'pop' sound.", difficulty: "easy" },
        { type: "mcq", stem: "Boiling point of pure water at sea level?",
          options: ["90°C","100°C","110°C","Depends on impurity"], answerIndex: 1,
          explanation: "Pure water boils at exactly 100°C at standard pressure.", difficulty: "easy" }
      ]
    },
    // FORM 2
    {
      id: "chem-f2-structure", subjectId: "chem", form: 2, code: "F2.1",
      title: "Structure of the Atom & PT", summary: "Atomic structure, isotopes, periodic table, periodic trends.",
      prerequisites: "chem-f1-matter", estMinutes: 50,
      lessons: [
        { heading: "Atomic Structure & Periodic Table",
          body: `An **atom** has three sub-atomic particles:\n• **Proton** — charge +1, mass 1, in nucleus.\n• **Neutron** — charge 0, mass 1, in nucleus.\n• **Electron** — charge −1, mass ~1/1836, in energy levels around nucleus.\n\n::diagram:atom:label=Sodium protons=11 neutrons=12 shells=2,8,1::\n\n**Atomic number (Z)** = number of protons. **Mass number (A)** = protons + neutrons.\n\n**Isotopes** are atoms of the same element (same Z) with different numbers of neutrons (different A). Example: ¹²C, ¹³C, ¹⁴C.\n\n**Electron arrangement:** fill K (2), then L (8), then M (8)… until 20, then finer rules. Magnesium (Z=12): 2.8.2.\n\nTry visualising oxygen: it has 8 protons, 8 neutrons, and electrons arranged 2.6.\n\n::diagram:atom:label=Oxygen protons=8 neutrons=8 shells=2,6::\n\n**Periodic Table:** rows = periods (numbered 1–7), columns = groups (I–VIII). Across a period: atomic radius decreases, ionisation energy increases. Down a group: atomic radius increases, reactivity of metals increases (Group I), reactivity of non-metals decreases (Group VII).\n\n**Group I (alkali metals):** Li, Na, K — very reactive, form +1 ions. **Group VII (halogens):** F, Cl, Br, I — form −1 ions. **Group VIII (noble gases):** He, Ne, Ar — inert (full outer shell).\n\n::video:MOTr94pZdwU:Atomic structure explained (Crash Course Chemistry)::`,
          keyPoints: "Protons = atomic number\nIsotopes: same Z, different A\nK(2) L(8) M(8)\nGroup I reactive, Group VII reactive, Group VIII inert",
          examples: "Na (Z=11): 11p, 11e, ~12n → 2.8.1. Forms Na⁺.\nCl (Z=17): 2.8.7. Forms Cl⁻.\n³⁵Cl and ³⁷Cl are isotopes of chlorine."
        }
      ],
      questions: [
        { type: "mcq", stem: "Atomic number = number of...",
          options: ["Neutrons","Protons","Protons + neutrons","Electrons + neutrons"], answerIndex: 1,
          explanation: "Atomic number is the number of protons in the nucleus.", difficulty: "easy" },
        { type: "mcq", stem: "Electron arrangement of aluminium (Z=13)?",
          options: ["2.8.3","2.8.1","2.8.8","3.8.2"], answerIndex: 0,
          explanation: "Fill K(2), L(8), then M(3).", difficulty: "easy" },
        { type: "mcq", stem: "Isotopes of an element have the same...",
          options: ["Mass number","Neutron count","Atomic number","Physical properties"], answerIndex: 2,
          explanation: "Isotopes share the same atomic number (protons) but differ in neutrons.", difficulty: "medium" },
        { type: "mcq", stem: "Most reactive Group I metal?",
          options: ["Li","Na","K","Cs"], answerIndex: 3,
          explanation: "Reactivity increases down Group I; Cs (Caesium) is most reactive of these.", difficulty: "medium" }
      ]
    },
    {
      id: "chem-f2-formulae", subjectId: "chem", form: 2, code: "F2.2",
      title: "Chemical Formulae & Bonding", summary: "Valency, writing formulae, ionic/covalent bonding.",
      prerequisites: "chem-f2-structure", estMinutes: 50,
      lessons: [
        { heading: "Formulae & Chemical Bonding",
          body: `**Valency** is the combining power of an element. Common valencies: H=1, O=2, N=3, C=4, Na=1, Mg=2, Al=3, Cl=1. For compounds, swap valencies (criss-cross) and simplify.\n\nExamples: Na(1) + Cl(1) → NaCl. Mg(2) + Cl(1) → MgCl₂. Al(3) + O(2) → Al₂O₃.\n\n**Ionic bonding** — transfer of electrons from metal to non-metal. Forms ions held by electrostatic attraction. Examples: NaCl, MgO, CaCl₂. **Properties:** high melting point, conduct when molten or in solution, crystalline solids.\n\n**Covalent bonding** — sharing of electrons between non-metals. Examples: H₂, O₂, H₂O, CH₄, CO₂. **Properties:** low melting point (usually), poor conductors, often gases/liquids at room temperature.\n\nSome compounds show both: ammonium chloride (NH₄⁺Cl⁻) has covalent N–H bonds inside NH₄⁺ but ionic bonding between NH₄⁺ and Cl⁻.\n\n**Dot-and-cross diagrams** show outer-shell electrons only; dots for one atom's electrons, crosses for the other's.`,
          keyPoints: "Criss-cross valencies, then simplify\nIonic: metal + non-metal, transfer\nCovalent: non-metals, share",
          examples: "Ca (2) + O (2) → CaO (after simplifying Ca₂O₂).\nH (1) + O (2) → H₂O.\nC (4) + O (2) → CO₂ (criss-cross gives C₂O₄ → simplify → CO₂)."
        }
      ],
      questions: [
        { type: "mcq", stem: "Formula of aluminium oxide (Al=3, O=2)?",
          options: ["AlO","Al₂O₃","Al₃O₂","AlO₃"], answerIndex: 1,
          explanation: "Criss-cross 3 and 2 → Al₂O₃.", difficulty: "easy" },
        { type: "mcq", stem: "Bonding in sodium chloride?",
          options: ["Covalent","Ionic","Metallic","Hydrogen"], answerIndex: 1,
          explanation: "Na (metal) + Cl (non-metal) → ionic bond.", difficulty: "easy" },
        { type: "mcq", stem: "Bonding in methane (CH₄)?",
          options: ["Ionic","Covalent","Metallic","Dative"], answerIndex: 1,
          explanation: "Both C and H are non-metals → covalent bonding by sharing electrons.", difficulty: "easy" },
        { type: "mcq", stem: "Which property fits ionic compounds?",
          options: ["Low melting point","Conduct electricity when solid","Conduct when molten or in solution","Are gases at room temperature"], answerIndex: 2,
          explanation: "Ions are free to move when molten/dissolved, allowing conduction.", difficulty: "medium" },
        { type: "open", stem: "Write the formula for calcium phosphate given Ca=2, PO₄=3.",
          answerText: "Criss-cross: Ca₃(PO₄)₂. The phosphate group needs parentheses because it has its own subscript.",
          explanation: "Treat polyatomic ions as a unit; use parentheses when more than one is needed.", difficulty: "hard" }
      ]
    },
    {
      id: "chem-f2-salts", subjectId: "chem", form: 2, code: "F2.3",
      title: "Salts & Stoichiometry Intro", summary: "Acid reactions, salt preparation, word/symbol equations.",
      prerequisites: "chem-f1-acids", estMinutes: 45,
      lessons: [
        { heading: "Salt Preparation & Equations",
          body: `A **salt** is formed when the H of an acid is replaced by a metal or ammonium ion. Common salts: NaCl, CuSO₄, KNO₃, CaCO₃.\n\n**Acid reactions:**\n• Acid + metal → salt + hydrogen (only for metals above H in reactivity series)\n• Acid + base → salt + water (neutralisation)\n• Acid + carbonate → salt + water + carbon dioxide\n• Acid + metal oxide → salt + water\n\n**Methods to prepare salts:**\n• **Soluble salts from acids + metals/metal oxides/carbonates** — add excess solid, filter, evaporate to crystallise.\n• **Soluble salts from alkalis** — titration: add acid to measured alkali with indicator, then evaporate.\n• **Insoluble salts** — precipitation (double decomposition): mix two soluble salts, filter, wash, dry.\n\n**Word equations** use names; **symbol equations** use formulas and must be balanced.\n\nBalancing: ensure same number of each atom on both sides by adjusting coefficients (never subscripts).`,
          keyPoints: "Acid + metal → salt + H₂\nAcid + carbonate → salt + H₂O + CO₂\nInsoluble salt = precipitation\nBalance by adjusting coefficients only",
          examples: "Zn + H₂SO₄ → ZnSO₄ + H₂.\nCaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂.\nAgNO₃(aq) + NaCl(aq) → AgCl(s)↓ + NaNO₃(aq)."
        }
      ],
      questions: [
        { type: "mcq", stem: "Products of acid + carbonate?",
          options: ["Salt + water","Salt + water + CO₂","Salt + hydrogen","Salt + oxygen"], answerIndex: 1,
          explanation: "Carbonates release CO₂ when reacted with acids.", difficulty: "easy" },
        { type: "mcq", stem: "Balance: Fe + O₂ → ?",
          options: ["FeO","Fe₂O₃","Fe₃O₄","FeO₂"], answerIndex: 2,
          explanation: "Iron reacts with oxygen to form magnetite Fe₃O₄ (3Fe + 2O₂ → Fe₃O₄).", difficulty: "medium" },
        { type: "mcq", stem: "Method to prepare an insoluble salt?",
          options: ["Titration","Evaporation","Precipitation","Sublimation"], answerIndex: 2,
          explanation: "Mix two soluble salts; the insoluble one precipitates out.", difficulty: "medium" },
        { type: "mcq", stem: "Balance: __H₂ + __O₂ → __H₂O",
          options: ["1,1,1","2,1,2","2,2,2","1,2,1"], answerIndex: 1,
          explanation: "2H₂ + O₂ → 2H₂O balances H (4=4) and O (2=2).", difficulty: "medium" }
      ]
    },
    // FORM 3
    {
      id: "chem-f3-mole", subjectId: "chem", form: 3, code: "F3.1",
      title: "The Mole Concept", summary: "Avogadro, molar mass, gas volumes, molar solutions.",
      prerequisites: "chem-f2-formulae", estMinutes: 60,
      lessons: [
        { heading: "Mole, Mass & Gas Volume",
          body: `The **mole** is the SI unit of amount of substance. **1 mole** contains **Avogadro's number** of particles: 6.022 × 10²³.\n\n**Molar mass (M)** = mass of 1 mole in grams. Numerically equal to the relative formula mass. Example: M(NaCl) = 23 + 35.5 = 58.5 g/mol.\n\n**Mole formula:** moles n = mass (g) / molar mass (g/mol).\n\n**Molar gas volume** at room temperature and pressure (rtp): 1 mole of any gas occupies 24 dm³. So moles of gas = volume (dm³) / 24.\n\n**Molar solution:** concentration (mol/dm³) = moles / volume (dm³). A 0.1 M solution has 0.1 mol per dm³.\n\n**Number of particles** = moles × Avogadro's number.\n\n**Water of crystallisation** — some salts contain water molecules in their crystal structure. CuSO₄·5H₂O has 5 waters per formula unit; molar mass = 159.5 + 5(18) = 249.5 g/mol.`,
          keyPoints: "1 mol = 6.022 × 10²³ particles\nn = mass / molar mass\n1 mol gas = 24 dm³ at rtp\nConcentration = mol / dm³",
          examples: "Moles in 36 g of water: 36 / 18 = 2 mol.\nVolume of 0.5 mol of O₂ at rtp: 0.5 × 24 = 12 dm³.\nMass of 0.25 mol NaOH: 0.25 × 40 = 10 g.\n0.1 mol of CuSO₄·5H₂O = 0.1 × 249.5 = 24.95 g."
        }
      ],
      questions: [
        { type: "mcq", stem: "How many particles in 1 mole?",
          options: ["6.022 × 10²²","6.022 × 10²³","6.022 × 10²⁴","3.0 × 10²³"], answerIndex: 1,
          explanation: "Avogadro's number: 6.022 × 10²³.", difficulty: "easy" },
        { type: "mcq", stem: "Moles in 36 g of water (M=18)?",
          options: ["0.5","1","2","18"], answerIndex: 2,
          explanation: "n = 36/18 = 2 mol.", difficulty: "easy" },
        { type: "mcq", stem: "Volume of 0.5 mol of gas at rtp?",
          options: ["6 dm³","12 dm³","24 dm³","48 dm³"], answerIndex: 1,
          explanation: "0.5 × 24 = 12 dm³.", difficulty: "medium" },
        { type: "mcq", stem: "Mass of 0.2 mol of NaOH (M=40)?",
          options: ["2 g","4 g","8 g","20 g"], answerIndex: 2,
          explanation: "0.2 × 40 = 8 g.", difficulty: "medium" },
        { type: "open", stem: "Find the mass of 0.25 mol of CuSO₄·5H₂O. (Cu=63.5, S=32, O=16, H=1)",
          answerText: "M(CuSO₄) = 63.5 + 32 + 64 = 159.5. M(5H₂O) = 5 × 18 = 90. Total M = 249.5 g/mol. Mass = 0.25 × 249.5 = 62.375 g.",
          explanation: "Include the water of crystallisation when computing molar mass.", difficulty: "hard" }
      ]
    },
    {
      id: "chem-f3-organic", subjectId: "chem", form: 3, code: "F3.2",
      title: "Organic Chemistry I — Alkanes & Alkenes", summary: "Hydrocarbons, alkanes, alkenes, alkanols, alkanoic acids.",
      prerequisites: "chem-f2-formulae", estMinutes: 60,
      lessons: [
        { heading: "Hydrocarbons & Functional Groups",
          body: `**Organic chemistry** studies carbon compounds. **Hydrocarbons** contain only C and H.\n\n**Alkanes** — single C–C bonds, **saturated**, general formula CₙH₂ₙ₊₂. Examples: CH₄ (methane), C₂H₆ (ethane), C₃H₈ (propane), C₄H₁₀ (butane). Unreactive; burn cleanly; undergo substitution with halogens in UV light.\n\n**Alkenes** — at least one C=C double bond, **unsaturated**, general formula CₙH₂ₙ. Examples: C₂H₄ (ethene), C₃H₆ (propene). Reactive; undergo addition reactions (with H₂, halogens, H₂O). Decolourise bromine water — test for unsaturation.\n\n**Alkanols (alcohols)** — general formula CₙH₂ₙ₊₁OH. Methanol CH₃OH, ethanol C₂H₅OH. Formed by fermentation of sugars with yeast.\n\n**Alkanoic acids (carboxylic acids)** — general formula CₙH₂ₙ₊₁COOH. Methanoic HCOOH, ethanoic CH₃COOH (vinegar).\n\n**Esters** — formed from alkanol + alkanoic acid (esterification, with conc. H₂SO₄). Sweet-smelling compounds in fruits and perfumes. CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O.\n\n**Homologous series:** members differ by CH₂; same functional group; similar chemical properties; gradual change in physical properties.`,
          keyPoints: "Alkane CₙH₂ₙ₊₂ (saturated)\nAlkene CₙH₂ₙ (unsaturated, C=C)\nAlkanol CₙH₂ₙ₊₁OH\nAlkanoic acid CₙH₂ₙ₊₁COOH\nBromine water decolourises with unsaturation",
          examples: "1 mol C₂H₆ contains 2 C and 6 H — ethane.\nPropene: CH₂=CH-CH₃.\nVinegar ≈ 5% ethanoic acid.\nEster from ethanoic acid + methanol = methyl ethanoate CH₃COOCH₃."
        }
      ],
      questions: [
        { type: "mcq", stem: "General formula of alkanes?",
          options: ["CₙH₂ₙ","CₙH₂ₙ₊₂","CₙH₂ₙ₊₁OH","CₙH₂ₙ₊₁COOH"], answerIndex: 1,
          explanation: "Alkanes are saturated: CₙH₂ₙ₊₂.", difficulty: "easy" },
        { type: "mcq", stem: "Which test distinguishes alkene from alkane?",
          options: ["Litmus","Bromine water decolourisation","Glowing splint","Lime water"], answerIndex: 1,
          explanation: "Alkenes decolourise bromine water (orange → colourless); alkanes don't.", difficulty: "easy" },
        { type: "mcq", stem: "Functional group of alkanols?",
          options: ["-COOH","-OH","C=C","-CHO"], answerIndex: 1,
          explanation: "Alcohols have the hydroxyl (-OH) functional group.", difficulty: "easy" },
        { type: "mcq", stem: "Products of esterification?",
          options: ["Acid + base","Ester + water","Salt + water","Alcohol + CO₂"], answerIndex: 1,
          explanation: "Alkanol + alkanoic acid → ester + water (catalysed by conc. H₂SO₄).", difficulty: "medium" },
        { type: "open", stem: "Write the equation for the addition of bromine to ethene.",
          answerText: "C₂H₄ + Br₂ → C₂H₄Br₂ (1,2-dibromoethane). The orange bromine colour disappears.",
          explanation: "Alkenes undergo addition across the double bond.", difficulty: "hard" }
      ]
    },
    {
      id: "chem-f3-acids2", subjectId: "chem", form: 3, code: "F3.3",
      title: "Acids, Bases & Salts (Advanced)", summary: "Strong/weak acids, pH calculations, salt hydrolysis.",
      prerequisites: "chem-f1-acids", estMinutes: 45,
      lessons: [
        { heading: "Strong vs Weak Acids & Salt Hydrolysis",
          body: `A **strong acid** ionises completely in water (HCl, HNO₃, H₂SO₄). A **weak acid** ionises partially (ethanoic acid CH₃COOH, citric acid, carbonic acid H₂CO₃).\n\nA **strong base** ionises completely (NaOH, KOH). A **weak base** ionises partially (NH₃, Ca(OH)₂ is borderline).\n\n**pH** = −log[H⁺]. At 25°C, [H⁺][OH⁻] = 10⁻¹⁴. So a solution with [H⁺] = 10⁻³ has pH 3.\n\n**Salt hydrolysis** — some salts make solutions acidic or basic:\n• Salt of strong acid + strong base → neutral (NaCl).\n• Salt of strong acid + weak base → acidic (NH₄Cl).\n• Salt of weak acid + strong base → basic (CH₃COONa).\n• Salt of weak acid + weak base → depends on Ka and Kb.\n\n**Buffer solutions** resist pH change; contain weak acid + its conjugate base (or weak base + conjugate acid).`,
          keyPoints: "Strong acid ionises fully; weak acid partially\npH = −log[H⁺]\nSalt of weak acid + strong base → basic",
          examples: "0.01 M HCl → [H⁺] = 10⁻² → pH = 2.\nNH₄Cl solution is acidic (NH₄⁺ hydrolyses).\nNaCH₃COO solution is basic (CH₃COO⁻ hydrolyses)."
        }
      ],
      questions: [
        { type: "mcq", stem: "Which is a WEAK acid?",
          options: ["HCl","HNO₃","CH₃COOH","H₂SO₄"], answerIndex: 2,
          explanation: "Ethanoic acid ionises only partially in water.", difficulty: "easy" },
        { type: "mcq", stem: "pH of 0.001 M HCl?",
          options: ["1","2","3","11"], answerIndex: 2,
          explanation: "[H⁺] = 10⁻³ → pH = −log(10⁻³) = 3.", difficulty: "medium" },
        { type: "mcq", stem: "Salt of weak acid + strong base gives:",
          options: ["Acidic solution","Neutral solution","Basic solution","No solution"], answerIndex: 2,
          explanation: "Anion hydrolyses to produce OH⁻ — basic solution.", difficulty: "medium" },
        { type: "mcq", stem: "Salt solution of NH₄Cl is:",
          options: ["Acidic","Basic","Neutral","Amphoteric"], answerIndex: 0,
          explanation: "NH₄⁺ hydrolyses to give H⁺ → acidic.", difficulty: "medium" }
      ]
    },
    {
      id: "chem-f3-energy", subjectId: "chem", form: 3, code: "F3.4",
      title: "Energy Changes & Rates", summary: "Exothermic/endothermic, bond energies, factors affecting rate.",
      prerequisites: "chem-f2-salts", estMinutes: 45,
      lessons: [
        { heading: "Energy & Reaction Rates",
          body: `**Exothermic reactions** release energy (ΔH negative); mixture warms up. Examples: combustion, neutralisation, rusting.\n\n**Endothermic reactions** absorb energy (ΔH positive); mixture cools. Examples: thermal decomposition of carbonates, photosynthesis, dissolving ammonium nitrate.\n\n**Activation energy (Ea)** is the minimum energy needed for a reaction to occur. Catalysts lower Ea, increasing the rate.\n\n**Bond energy method:** ΔH = Σ(bonds broken) − Σ(bonds formed). Breaking bonds is endothermic; forming bonds is exothermic.\n\n**Factors affecting rate of reaction:**\n• **Temperature** — higher = faster (particles move faster, more collisions).\n• **Concentration/pressure** — higher = faster (more particles per volume).\n• **Surface area** — powdered solids react faster than lumps.\n• **Catalyst** — speeds up without being used up.\n• **Light** — affects some reactions (e.g. photosynthesis, silver halides in photography).`,
          keyPoints: "Exothermic: ΔH < 0 (heat out)\nEndothermic: ΔH > 0 (heat in)\nRate ↑ with: temperature, concentration, surface area, catalyst",
          examples: "CH₄ + 2O₂ → CO₂ + 2H₂O is exothermic (burns).\nCaCO₃ →(heat)→ CaO + CO₂ is endothermic.\nPowdered marble reacts faster with acid than marble chips."
        }
      ],
      questions: [
        { type: "mcq", stem: "An exothermic reaction has ΔH that is...",
          options: ["Positive","Negative","Zero","Cannot tell"], answerIndex: 1,
          explanation: "Exothermic releases energy, so ΔH < 0.", difficulty: "easy" },
        { type: "mcq", stem: "Which increases rate of reaction?",
          options: ["Lowering temperature","Increasing concentration","Using larger lumps","Removing catalyst"], answerIndex: 1,
          explanation: "Higher concentration = more frequent collisions = faster rate.", difficulty: "easy" },
        { type: "mcq", stem: "Effect of a catalyst on activation energy?",
          options: ["Increases","Decreases","No effect","Removes it entirely"], answerIndex: 1,
          explanation: "Catalysts provide an alternative pathway with lower Ea.", difficulty: "medium" },
        { type: "mcq", stem: "Example of endothermic reaction?",
          options: ["Combustion","Neutralisation","Thermal decomposition of CaCO₃","Rusting"], answerIndex: 2,
          explanation: "Decomposing CaCO₃ absorbs heat — endothermic.", difficulty: "medium" }
      ]
    },
    // FORM 4
    {
      id: "chem-f4-electro", subjectId: "chem", form: 4, code: "F4.1",
      title: "Electrochemistry", summary: "Electrolytes, electrolysis, electrochemical cells, applications.",
      prerequisites: "chem-f2-formulae", estMinutes: 55,
      lessons: [
        { heading: "Electrolysis & Cells",
          body: `**Electrolyte** — substance that conducts electricity when molten or in solution (because ions are free to move). **Non-electrolyte** — does not conduct (e.g. sugar solution).\n\n**Electrolysis** — decomposition of electrolyte by electric current.\n• **Anode (+)** — attracts anions (negative ions), which lose electrons (oxidation).\n• **Cathode (−)** — attracts cations (positive ions), which gain electrons (reduction).\n\n::diagram:electrolysis-cell:electrolyte=Electrolyte_solution::\n\nIn the diagram: the battery pushes electrons through the external wire to the cathode (−). Cations in the electrolyte migrate to the cathode and gain electrons (reduction). Anions migrate to the anode (+) and lose electrons (oxidation). The electrons return to the battery through the external circuit. Bubbles of gas appear at both electrodes if gases are produced.\n\n**Preferential discharge** — at the anode, the LESS reactive halogen is discharged (Cl⁻ over OH⁻ unless dilute). At the cathode, the LESS reactive metal is discharged (Cu²⁺ over H⁺ over Na⁺).\n\n**Electrolysis of:**\n• Molten NaCl → Na (cathode) + Cl₂ (anode).\n• Dilute H₂SO₄ → H₂ (cathode) + O₂ (anode).\n• Conc. NaCl(aq) → H₂ + Cl₂ + NaOH (chlor-alkali process).\n• CuSO₄(aq) with Cu electrodes → copper transfers from anode to cathode (electrorefining).\n\n**Electroplating:** the object to be plated is the cathode; the plating metal is the anode; the electrolyte contains ions of the plating metal.\n\n**Simple cells (electrochemical):** two different metals in an electrolyte. The more reactive metal is the negative terminal. Voltage depends on the metals' separation in the reactivity series.\n\n::video:ucD8kBljQDE:Electrolysis explained (Crash Course Chemistry)::`,
          keyPoints: "Anode (+): oxidation, anions discharge\nCathode (−): reduction, cations discharge\nLess reactive ion discharged preferentially\nReactive metal = negative terminal of cell",
          examples: "Electrolysis of brine (conc. NaCl): H₂ at cathode, Cl₂ at anode, NaOH stays in solution.\nElectroplating a spoon with silver: spoon = cathode, silver = anode, AgNO₃ electrolyte.\nZn-Cu cell: Zn is negative (more reactive)."
        }
      ],
      questions: [
        { type: "mcq", stem: "At the anode during electrolysis, what happens?",
          options: ["Cations gain electrons","Anions lose electrons","No reaction","Water is split"], answerIndex: 1,
          explanation: "Anode is positive — attracts anions, which lose electrons (oxidation).", difficulty: "easy" },
        { type: "mcq", stem: "Electrolysis of molten NaCl gives at the cathode:",
          options: ["Na","Cl₂","O₂","H₂"], answerIndex: 0,
          explanation: "Na⁺ is reduced to Na metal at the cathode.", difficulty: "medium" },
        { type: "mcq", stem: "In electroplating with silver, the object to be plated is the...",
          options: ["Anode","Cathode","Either electrode","Salt bridge"], answerIndex: 1,
          explanation: "Metal ions deposit on the cathode.", difficulty: "medium" },
        { type: "mcq", stem: "In a Zn-Cu simple cell, which is the negative terminal?",
          options: ["Zn","Cu","Both equal","Neither"], answerIndex: 0,
          explanation: "Zinc is more reactive → it loses electrons → negative terminal.", difficulty: "medium" }
      ]
    },
    {
      id: "chem-f4-metals", subjectId: "chem", form: 4, code: "F4.2",
      title: "Metals & Extraction", summary: "Extraction of iron, aluminium; alloys; corrosion prevention.",
      prerequisites: "chem-f1-air", estMinutes: 50,
      lessons: [
        { heading: "Extraction of Metals",
          body: `**Occurrence:** metals are found as ores (minerals from which metals can be extracted profitably). Reactive metals (Na, K, Ca, Al) are extracted by **electrolysis** of molten ores. Moderately reactive metals (Zn, Fe, Pb) are extracted by **reduction** with carbon (coke). Unreactive metals (Au, Ag) are found native.\n\n**Extraction of iron (Blast furnace):**\n• Ore: haematite Fe₂O₃.\n• Coke burns: C + O₂ → CO₂; then CO₂ + C → 2CO (carbon monoxide).\n• Reduction: Fe₂O₃ + 3CO → 2Fe + 3CO₂.\n• Limestone (CaCO₃) decomposes: CaCO₃ → CaO + CO₂; CaO + SiO₂ → CaSiO₃ (slag). Slag floats on molten iron, protecting it from oxidation.\n\n**Extraction of aluminium:**\n• Ore: bauxite (Al₂O₃·nH₂O) → purified to alumina Al₂O₃.\n• Electrolysis of molten Al₂O₃ in cryolite (lowers m.p., saves energy).\n• Cathode: Al³⁺ + 3e⁻ → Al. Anode: 2O²⁻ → O₂ + 4e⁻ (anode burns away).\n\n**Alloys:** brass (Cu+Zn), bronze (Cu+Sn), steel (Fe+C), stainless steel (Fe+Cr+Ni). Alloys are harder and more corrosion-resistant than pure metals.\n\n**Rusting of iron:** Fe + O₂ + H₂O → hydrated Fe₂O₃·nH₂O. Prevent by painting, oiling, galvanising (Zn coating), tin plating, sacrificial protection (Mg bolted to ship hulls).`,
          keyPoints: "Reactive metals: electrolysis\nLess reactive: reduction with carbon\nGold/silver: native\nBlast furnace: ore + coke + limestone",
          examples: "Iron ore + coke + limestone → molten iron + slag.\nAluminium extraction uses huge electricity — explains why Al is more expensive than Fe.\nBrass is harder than pure copper because Zn atoms disrupt the Cu lattice."
        }
      ],
      questions: [
        { type: "mcq", stem: "Method for extracting reactive metals like aluminium?",
          options: ["Reduction with carbon","Electrolysis","Heating alone","Reaction with hydrogen"], answerIndex: 1,
          explanation: "Reactive metals form very stable compounds — only electrolysis can reduce them.", difficulty: "easy" },
        { type: "mcq", stem: "Reducing agent in the blast furnace?",
          options: ["CO₂","Carbon monoxide (CO)","Coke","Limestone"], answerIndex: 1,
          explanation: "CO reduces Fe₂O₃ to Fe.", difficulty: "medium" },
        { type: "mcq", stem: "Purpose of cryolite in Al extraction?",
          options: ["Ore source","Lowers m.p. of alumina, saves energy","Reacts with aluminium","Prevents corrosion"], answerIndex: 1,
          explanation: "Cryolite dissolves alumina and lowers the melting point — huge electricity savings.", difficulty: "medium" },
        { type: "mcq", stem: "Brass is an alloy of:",
          options: ["Cu + Sn","Cu + Zn","Fe + C","Cu + Ni"], answerIndex: 1,
          explanation: "Brass = copper + zinc.", difficulty: "easy" }
      ]
    },
    {
      id: "chem-f4-env", subjectId: "chem", form: 4, code: "F4.3",
      title: "Environmental Chemistry", summary: "Pollution, acid rain, ozone, greenhouse effect, water treatment.",
      prerequisites: "chem-f1-air", estMinutes: 40,
      lessons: [
        { heading: "Pollution, Acid Rain & Climate",
          body: `**Air pollutants:** CO (from incomplete combustion — poisonous), CO₂ (greenhouse gas), SO₂ and NOₓ (acid rain), CFCs (ozone depletion), particulates.\n\n**Acid rain** forms when SO₂ and NOₓ dissolve in atmospheric water: SO₂ + H₂O → H₂SO₃; further oxidised to H₂SO₄. Effects: kills aquatic life, damages buildings (limestone), leaches Al from soil, damages leaves.\n\n**Greenhouse effect:** CO₂, CH₄, water vapour, N₂O trap infrared radiation. Increased CO₂ from burning fossil fuels and deforestation raises global temperatures — climate change (rising sea levels, extreme weather).\n\n**Ozone depletion:** CFCs release Cl that destroys stratospheric ozone (O₃). Ozone layer filters harmful UV. Montreal Protocol phased out CFCs.\n\n**Water treatment:**\n1. **Screening** — remove large debris.\n2. **Coagulation/flocculation** — add alum (Al₂(SO₄)₃); dirt clumps into floc.\n3. **Sedimentation** — floc settles.\n4. **Filtration** — through sand beds.\n5. **Chlorination** — kills bacteria.\n6. **Fluoridation** (optional) — protects teeth.\n\n**Eutrophication** — excess nitrates/phosphates from fertilisers cause algal blooms; algae die; decomposers use up O₂; aquatic life dies.`,
          keyPoints: "Acid rain: SO₂ + NOₓ → H₂SO₄/HNO₃\nGreenhouse: CO₂, CH₄, N₂O trap heat\nCFCs deplete ozone layer\nWater treatment: screen → coagulate → settle → filter → chlorinate",
          examples: "CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂ (limestone buildings dissolve in acid rain).\nAlgal bloom in Lake Victoria is worsened by fertiliser run-off.\nBoil + filter + chlorinate = safe drinking water at home."
        }
      ],
      questions: [
        { type: "mcq", stem: "Main cause of acid rain?",
          options: ["CO₂","O₂","SO₂ and NOₓ","CFCs"], answerIndex: 2,
          explanation: "Sulphur dioxide and nitrogen oxides dissolve in water to form acids.", difficulty: "easy" },
        { type: "mcq", stem: "Which gas destroys the ozone layer?",
          options: ["CO₂","CFCs","CH₄","O₂"], answerIndex: 1,
          explanation: "CFCs release chlorine atoms that catalyse ozone destruction.", difficulty: "easy" },
        { type: "mcq", stem: "Last step in municipal water treatment?",
          options: ["Filtration","Chlorination","Screening","Coagulation"], answerIndex: 1,
          explanation: "Chlorine is added at the end to kill microbes.", difficulty: "medium" },
        { type: "mcq", stem: "Eutrophication is caused by excess:",
          options: ["Oxygen","Nitrates and phosphates","Carbon dioxide","Chlorine"], answerIndex: 1,
          explanation: "Fertiliser run-off feeds algal blooms, leading to oxygen depletion.", difficulty: "medium" }
      ]
    }
  ]
};

export default CHEM;
