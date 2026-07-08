// KCSE Biology — KLB Form 1-4
import type { SubjectSeed } from "./types";

const BIO: SubjectSeed = {
  id: "bio", name: "Biology", emoji: "🧬", color: "#F59E0B", order: 3,
  topics: [
    // FORM 1
    {
      id: "bio-f1-intro", subjectId: "bio", form: 1, code: "F1.1",
      title: "Introduction to Biology", summary: "Definition, branches, importance, characteristics of living things.",
      prerequisites: "", estMinutes: 30,
      lessons: [
        { heading: "Biology & Living Things",
          body: `**Biology** is the study of living organisms (Greek: *bios* = life, *logos* = study).\n\n**Branches:** botany (plants), zoology (animals), microbiology (microorganisms), ecology (organisms & environment), genetics (heredity), anatomy (structure), physiology (function), taxonomy (classification).\n\n**Importance:** medicine, agriculture, food science, biotechnology, conservation, forensics.\n\n**Characteristics of living organisms (MRSGREN):**\n• **M**ovement — change in position\n• **R**espiration — release energy from food\n• **S**ensitivity — respond to stimuli\n• **G**rowth — increase in size\n• **R**eproduction — produce offspring\n• **E**xcretion — remove waste\n• **N**utrition — take in food/energy\n\n**Collection and observation:** biologists use quadrats (plants), pitfall traps (crawling insects), sweep nets (flying insects), and microscopy (microbes, cells).`,
          keyPoints: "MRSGREN: Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion, Nutrition\nBranches: botany, zoology, microbiology, ecology, genetics",
          examples: "Plants move by growing toward light (phototropism) — sensitivity + movement.\nA human sweats to cool down — excretion + sensitivity.\nBacteria divide every 20 minutes — reproduction + growth."
        }
      ],
      questions: [
        { type: "mcq", stem: "Which is NOT a characteristic of living things?",
          options: ["Respiration","Photosynthesis","Reproduction","Excretion"], answerIndex: 1,
          explanation: "Photosynthesis is a process plants do; it's not one of the MRSGREN characteristics of all living things.", difficulty: "easy" },
        { type: "mcq", stem: "Branch of biology dealing with plants?",
          options: ["Zoology","Botany","Genetics","Ecology"], answerIndex: 1,
          explanation: "Botany = study of plants.", difficulty: "easy" },
        { type: "mcq", stem: "Removal of metabolic waste is called...",
          options: ["Egestion","Excretion","Secretion","Ingestion"], answerIndex: 1,
          explanation: "Excretion removes metabolic waste (e.g. urea in sweat, CO₂ in breath).", difficulty: "medium" },
        { type: "mcq", stem: "MRSGREN stands for:",
          options: ["Movement Respiration Sensitivity Growth Reproduction Excretion Nutrition","Matter Reactivity Sensitivity Growth Response Excretion Nutrition","Movement Reproduction Sensitivity Growth Respiration Excretion Nutrition","None"], answerIndex: 0,
          explanation: "MRSGREN = the seven life processes.", difficulty: "medium" }
      ]
    },
    {
      id: "bio-f1-classification", subjectId: "bio", form: 1, code: "F1.2",
      title: "Classification I", summary: "Kingdoms, binomial nomenclature, classes of vertebrates.",
      prerequisites: "bio-f1-intro", estMinutes: 35,
      lessons: [
        { heading: "Classification of Organisms",
          body: `**Taxonomy** is the science of classifying organisms. The hierarchy (from largest): Kingdom → Phylum → Class → Order → Family → Genus → Species. (Mnemonic: King Philip Came Over For Good Soup.)\n\n**Five kingdoms:** Monera (bacteria), Protocista (amoeba, paramecium), Fungi (mushrooms, yeast), Plantae (plants), Animalia (animals).\n\n**Binomial nomenclature** (Linnaean system): every species has a two-part Latin name — Genus species. Rules: Genus capitalised, species lowercase, both italicised (or underlined). Homo sapiens, Panthera leo.\n\n**Classes of vertebrates** (subphylum Vertebrata):\n• **Pisces** (fish) — gills, scales, cold-blooded.\n• **Amphibia** — moist skin, lay eggs in water (frog).\n• **Reptilia** — dry scaly skin, lay eggs on land (lizard, snake).\n• **Aves** (birds) — feathers, beak, warm-blooded, fly.\n• **Mammalia** — hair/fur, feed young with milk, warm-blooded.\n\n**Classes of plants:** Bryophyta (mosses), Pteridophyta (ferns), Spermatophyta: Gymnospermae (cone-bearing) and Angiospermae (flowering plants).`,
          keyPoints: "Hierarchy: Kingdom → Phylum → Class → Order → Family → Genus → Species\n5 kingdoms: Monera, Protocista, Fungi, Plantae, Animalia\nGenus capitalised, species lowercase, italic",
          examples: "Human: Animalia → Chordata → Mammalia → Primates → Hominidae → Homo → H. sapiens.\nMaize: Plantae → Spermatophyta → Angiospermae → Monocotyledonae.\nHouse cat: Felis catus."
        }
      ],
      questions: [
        { type: "mcq", stem: "Scientific name of human is correctly written as:",
          options: ["Homo Sapiens","homo sapiens","Homo sapiens","HOMO SAPIENS"], answerIndex: 2,
          explanation: "Genus capitalised, species lowercase, both italicised: Homo sapiens.", difficulty: "easy" },
        { type: "mcq", stem: "Kingdom containing bacteria?",
          options: ["Protocista","Monera","Fungi","Plantae"], answerIndex: 1,
          explanation: "Bacteria (prokaryotes) belong to kingdom Monera.", difficulty: "easy" },
        { type: "mcq", stem: "Vertebrate class with feathers and beak?",
          options: ["Mammalia","Reptilia","Aves","Amphibia"], answerIndex: 2,
          explanation: "Birds (Aves) have feathers, beaks, and are warm-blooded.", difficulty: "easy" },
        { type: "mcq", stem: "Most specific (smallest) taxonomic unit?",
          options: ["Kingdom","Genus","Species","Family"], answerIndex: 2,
          explanation: "Species is the most specific level — organisms that can interbreed.", difficulty: "easy" }
      ]
    },
    {
      id: "bio-f1-cell", subjectId: "bio", form: 1, code: "F1.3",
      title: "The Cell & Cell Organelles", summary: "Plant vs animal cells, organelles, microscopy.",
      prerequisites: "bio-f1-classification", estMinutes: 45,
      lessons: [
        { heading: "Cell Structure & Function",
          body: `The **cell** is the basic unit of life. **Plant** and **animal** cells share some organelles but differ in others.\n\n**Animal cell — labelled diagram:**\n\n::diagram:animal-cell::\n\n**Plant cell — labelled diagram (note the cell wall, chloroplasts, and large vacuole):**\n\n::diagram:plant-cell::\n\n**Common organelles:**\n• **Cell membrane** — controls what enters/exits the cell.\n• **Cytoplasm** — jelly where reactions occur.\n• **Nucleus** — contains DNA; controls cell activities.\n• **Mitochondria** — site of respiration (energy release).\n• **Endoplasmic reticulum** — transport of materials.\n• **Ribosomes** — protein synthesis.\n\n**Plant cell only:**\n• **Cell wall** (cellulose) — rigid support.\n• **Large permanent vacuole** — stores water, maintains turgor.\n• **Chloroplasts** — contain chlorophyll; site of photosynthesis.\n\n**Microscopy:** light microscope → up to ×1500 magnification; electron microscope → up to ×500,000.\n\nMagnification = image size / actual size. To convert measurements, 1 mm = 1000 μm.\n\n::video:URUJD5NEXC8:Plant vs animal cells (Amoeba Sisters)::`,
          keyPoints: "Plant cell has: cell wall, large vacuole, chloroplasts\nAnimal cell lacks these three\nMitochondria = respiration\nChloroplasts = photosynthesis",
          examples: "A cell measured as 4 mm in a photo at ×400 → actual = 4000/400 = 10 μm.\nRoot cells have no chloroplasts (no light).\nRed blood cells lose their nucleus to carry more oxygen."
        }
      ],
      questions: [
        { type: "mcq", stem: "Organelle found in plant cells but NOT in animal cells?",
          options: ["Nucleus","Mitochondrion","Chloroplast","Cell membrane"], answerIndex: 2,
          explanation: "Chloroplasts (with chlorophyll) are unique to plant cells.", difficulty: "easy" },
        { type: "mcq", stem: "Site of respiration?",
          options: ["Nucleus","Mitochondria","Ribosomes","Vacuole"], answerIndex: 1,
          explanation: "Mitochondria are the 'powerhouses' — site of aerobic respiration.", difficulty: "easy" },
        { type: "mcq", stem: "Cell wall is made of...",
          options: ["Chitin","Cellulose","Lipid","Protein"], answerIndex: 1,
          explanation: "Plant cell walls are made of cellulose — strong but permeable.", difficulty: "easy" },
        { type: "mcq", stem: "A cell appears 5 mm wide under ×500 magnification. Actual size?",
          options: ["10 μm","10 nm","1 μm","100 μm"], answerIndex: 0,
          explanation: "Actual = 5000 μm / 500 = 10 μm.", difficulty: "medium" }
      ]
    },
    {
      id: "bio-f1-nutrition", subjectId: "bio", form: 1, code: "F1.4",
      title: "Nutrition in Humans & Plants", summary: "Balanced diet, digestive system, photosynthesis.",
      prerequisites: "bio-f1-cell", estMinutes: 50,
      lessons: [
        { heading: "Nutrition — Humans & Plants",
          body: `**Nutrition** is the process of taking in food and using it. Two types: autotrophic (plants make their own food via photosynthesis) and heterotrophic (animals eat other organisms).\n\n**Balanced diet** includes: carbohydrates (energy), proteins (growth and repair), fats/oils (energy storage + insulation), vitamins (small amounts, e.g. C for immunity, D for bones), minerals (Ca for bones, Fe for haemoglobin, I for thyroid), water (solvent/transport), roughage/fibre (digestion).\n\n**Digestive system:** mouth → oesophagus → stomach → small intestine → large intestine → rectum → anus. Accessory organs: liver (bile), pancreas (enzymes), salivary glands.\n• Mouth: salivary amylase starts digesting starch.\n• Stomach: HCl + pepsin digest protein.\n• Small intestine: most digestion and absorption (villi increase surface area).\n• Large intestine: water absorption.\n\n**Photosynthesis equation:** 6CO₂ + 6H₂O →(light, chlorophyll)→ C₆H₁₂O₆ + 6O₂.\n\nThe diagram below shows how plants and animals depend on each other through photosynthesis and respiration:\n\n::diagram:photosynthesis-respiration::\n\n**Leaf structure:** cuticle, upper/lower epidermis, palisade mesophyll (most chloroplasts), spongy mesophyll (gas exchange), stomata (gas exchange; guard cells control opening).\n\n::diagram:leaf-cross-section::\n\nThe leaf is the perfect 'solar panel' — its flat shape maximises light capture; the palisade cells are packed with chloroplasts at the top to absorb maximum light; the spongy mesophyll has air spaces for gas exchange; stomata (mostly on the underside) let CO₂ in and O₂ out.\n\n::video:yc2-363MIQs:Photosynthesis (Crash Course Biology)::`,
          keyPoints: "Balanced diet: carbs, proteins, fats, vitamins, minerals, water, fibre\nStomach: HCl + pepsin for proteins\nPhotosynthesis: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
          examples: "Deficiency: scurvy = lack of vitamin C; rickets = lack of vitamin D; anaemia = lack of iron; goitre = lack of iodine.\nPalisade cells are packed at the top of the leaf to catch maximum sunlight."
        }
      ],
      questions: [
        { type: "mcq", stem: "Deficiency of vitamin C causes?",
          options: ["Scurvy","Rickets","Anaemia","Goitre"], answerIndex: 0,
          explanation: "Vitamin C is needed for collagen; without it gums bleed = scurvy.", difficulty: "easy" },
        { type: "mcq", stem: "Enzyme in saliva?",
          options: ["Pepsin","Amylase","Trypsin","Lipase"], answerIndex: 1,
          explanation: "Salivary amylase begins digesting starch into maltose.", difficulty: "easy" },
        { type: "mcq", stem: "Site of most nutrient absorption?",
          options: ["Stomach","Small intestine","Large intestine","Mouth"], answerIndex: 1,
          explanation: "Villi in the small intestine absorb digested nutrients into blood.", difficulty: "easy" },
        { type: "mcq", stem: "Balanced equation for photosynthesis?",
          options: ["6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂","CO₂ + H₂O → CH₂O + O₂","C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O","6O₂ + C₆H₁₂O₆ → 6CO₂ + 6H₂O"], answerIndex: 0,
          explanation: "Photosynthesis takes in CO₂ + H₂O, makes glucose + O₂.", difficulty: "medium" },
        { type: "mcq", stem: "Cells that control stomatal opening?",
          options: ["Epidermal","Palisade","Guard cells","Spongy mesophyll"], answerIndex: 2,
          explanation: "Guard cells swell/shrink to open/close the stomata.", difficulty: "medium" }
      ]
    },
    {
      id: "bio-f1-practical", subjectId: "bio", form: 1, code: "F1.5",
      title: "Cell Physiology — Osmosis & Diffusion", summary: "Diffusion, osmosis, active transport, turgidity.",
      prerequisites: "bio-f1-cell", estMinutes: 40,
      lessons: [
        { heading: "Diffusion, Osmosis & Active Transport",
          body: `**Diffusion** — movement of particles from a region of HIGH concentration to LOW concentration (down a concentration gradient), until evenly distributed. Passive (no energy needed). Examples: perfume in a room, O₂ diffusing into blood.\n\n**Osmosis** — movement of WATER molecules from a region of HIGH water potential (dilute solution) to LOW water potential (concentrated solution) through a partially permeable membrane. Special case of diffusion. Passive.\n\n**Active transport** — movement of particles from LOW concentration to HIGH concentration (against the gradient). Requires energy (ATP) from respiration. Example: root hair cells absorbing mineral ions from dilute soil water.\n\n**Effects on cells:**\n• In **hypotonic** solution (more water outside) — animal cells burst, plant cells become turgid (firm).\n• In **hypertonic** solution (less water outside) — animal cells shrink (crenate), plant cells become plasmolysed (membrane pulls away from wall).\n• In **isotonic** solution — no net water movement; cells stay normal.\n\nTurgidity supports non-woody plants; plasmolysis causes wilting.`,
          keyPoints: "Diffusion: high → low (passive)\nOsmosis: water high → low through membrane (passive)\nActive transport: low → high (needs ATP)\nPlant cells: turgid in hypotonic, plasmolysed in hypertonic",
          examples: "Red blood cell in distilled water → bursts (no cell wall).\nPlant cell in salt water → plasmolysed → plant wilts.\nRoot hair takes in nitrates from very dilute soil water by active transport."
        }
      ],
      questions: [
        { type: "mcq", stem: "Movement of water through a semi-permeable membrane?",
          options: ["Diffusion","Osmosis","Active transport","Pinocytosis"], answerIndex: 1,
          explanation: "Osmosis = water moving through a partially permeable membrane.", difficulty: "easy" },
        { type: "mcq", stem: "Active transport requires...",
          options: ["Sunlight","ATP energy","Carbon dioxide","A membrane"], answerIndex: 1,
          explanation: "Active transport moves substances against the gradient — needs ATP.", difficulty: "easy" },
        { type: "mcq", stem: "Red blood cell placed in distilled water will...",
          options: ["Shrink","Burst","Stay the same","Become turgid"], answerIndex: 1,
          explanation: "Water enters by osmosis; RBC has no wall, so it bursts (haemolysis).", difficulty: "medium" },
        { type: "mcq", stem: "A plant cell in concentrated salt solution becomes...",
          options: ["Turgid","Plasmolysed","Burst","No change"], answerIndex: 1,
          explanation: "Water leaves the cell; membrane pulls from wall — plasmolysis.", difficulty: "medium" }
      ]
    },
    // FORM 2
    {
      id: "bio-f2-transport", subjectId: "bio", form: 2, code: "F2.1",
      title: "Transport in Plants & Animals", summary: "Xylem, phloem; mammalian circulatory system; blood.",
      prerequisites: "bio-f1-practical", estMinutes: 50,
      lessons: [
        { heading: "Transport Systems",
          body: `**Transport in plants:**\n• **Xylem** — carries water + dissolved minerals UP from roots to leaves. Cells are dead, hollow, with lignified walls.\n• **Phloem** — carries manufactured food (sucrose, amino acids) UP and DOWN (translocation). Cells are living.\n• Water moves up by **transpiration pull** (evaporation from leaves creates suction).\n\n**Transport in mammals:**\n• **Heart** — 4 chambers (right & left atria, right & left ventricles). Right side pumps deoxygenated blood to lungs; left side pumps oxygenated blood to body. Left ventricle has thickest wall.\n\n::diagram:heart::\n\nStudy the diagram: blue arrows show deoxygenated blood entering the right side from the body and being pumped to the lungs; red arrows show oxygenated blood returning from the lungs to the left side and being pumped to the body. Note the left ventricle has a much thicker muscular wall — it must pump blood to the entire body, not just the lungs.\n\n• **Arteries** — carry blood AWAY from heart; thick muscular walls, high pressure.\n• **Veins** — carry blood TO heart; thin walls, valves prevent backflow, low pressure.\n• **Capillaries** — site of exchange with tissues; one cell thick.\n\n**Blood components:**\n• **Red blood cells** — carry O₂ (haemoglobin); biconcave, no nucleus.\n• **White blood cells** — fight infection (phagocytes eat microbes; lymphocytes make antibodies).\n• **Platelets** — clot blood.\n• **Plasma** — liquid part; carries dissolved nutrients, hormones, waste, CO₂.\n\n::video:CWFyxn0qDEU:The heart and circulation (Khan Academy)::`,
          keyPoints: "Xylem = water up; Phloem = food both ways\nArteries away, Veins toward heart\nRBC: O₂ (haemoglobin); WBC: immunity; Platelets: clot; Plasma: transport",
          examples: "Root pressure + transpiration pull move water 100 m up a tree.\nA cut in skin → platelets clot → scab forms.\nPulmonary artery carries deoxygenated blood (rare exception to 'arteries carry oxygenated')."
        }
      ],
      questions: [
        { type: "mcq", stem: "Xylem transports...",
          options: ["Food","Water and minerals","Hormones","Oxygen"], answerIndex: 1,
          explanation: "Xylem carries water and dissolved ions up the plant.", difficulty: "easy" },
        { type: "mcq", stem: "Vessel that carries blood AWAY from the heart?",
          options: ["Vein","Artery","Capillary","Venule"], answerIndex: 1,
          explanation: "Arteries carry blood away from the heart (thick walls, high pressure).", difficulty: "easy" },
        { type: "mcq", stem: "Blood cells responsible for clotting?",
          options: ["RBC","Lymphocytes","Platelets","Phagocytes"], answerIndex: 2,
          explanation: "Platelets clump and trigger clotting at wounds.", difficulty: "easy" },
        { type: "mcq", stem: "Left ventricle has the thickest wall because...",
          options: ["It pumps blood to the lungs only","It pumps blood to the whole body","It receives blood","It stores blood"], answerIndex: 1,
          explanation: "Pumping blood through the entire systemic circulation needs high pressure.", difficulty: "medium" }
      ]
    },
    {
      id: "bio-f2-respiration", subjectId: "bio", form: 2, code: "F2.2",
      title: "Respiration", summary: "Aerobic/anaerobic respiration, ATP, fermentation.",
      prerequisites: "bio-f1-cell", estMinutes: 40,
      lessons: [
        { heading: "Respiration & Energy Release",
          body: `**Respiration** is the chemical release of energy from food (mostly glucose) in living cells. The energy is stored as **ATP** (adenosine triphosphate) — the energy currency of cells.\n\n**Aerobic respiration** (with oxygen):\nC₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP (38 ATP per glucose).\n\n**Anaerobic respiration** (without oxygen):\n• In animals (e.g. muscle cells during intense exercise): glucose → lactic acid + ATP (2 ATP). Causes muscle fatigue / oxygen debt.\n• In yeast (fermentation): glucose → ethanol + CO₂ + ATP (2 ATP). Used in brewing and baking.\n• In some plants (waterlogged roots): glucose → ethanol + CO₂ + ATP.\n\n**Comparison:** aerobic releases more energy (38 vs 2 ATP) and produces harmless products (CO₂ + H₂O). Anaerobic releases less energy and produces toxic by-products (lactic acid, ethanol).\n\n**Site:** aerobic respiration occurs in the **mitochondria**. Anaerobic occurs in the cytoplasm.\n\n**Breathing vs respiration:** breathing is the physical act of moving air in/out of lungs; respiration is the chemical reaction in cells. They are not the same.`,
          keyPoints: "Aerobic: glucose + O₂ → CO₂ + H₂O + 38 ATP\nAnaerobic animals: glucose → lactic acid + 2 ATP\nAnaerobic yeast: glucose → ethanol + CO₂ + 2 ATP\nAerobic in mitochondria; anaerobic in cytoplasm",
          examples: "Sprinting → leg muscles use anaerobic respiration → lactic acid builds up.\nYeast in bread dough ferments sugar → CO₂ bubbles make dough rise.\nYeast in beer ferments sugar → ethanol."
        }
      ],
      questions: [
        { type: "mcq", stem: "Products of aerobic respiration?",
          options: ["CO₂ + H₂O + ATP","Ethanol + CO₂","Lactic acid + ATP","Glucose + O₂"], answerIndex: 0,
          explanation: "Aerobic: glucose + O₂ → CO₂ + H₂O + ATP.", difficulty: "easy" },
        { type: "mcq", stem: "Product of anaerobic respiration in muscles?",
          options: ["Ethanol","Lactic acid","CO₂","Water"], answerIndex: 1,
          explanation: "Animal muscle anaerobic respiration → lactic acid (causes fatigue).", difficulty: "easy" },
        { type: "mcq", stem: "Site of aerobic respiration?",
          options: ["Nucleus","Mitochondria","Ribosome","Cytoplasm only"], answerIndex: 1,
          explanation: "Mitochondria are the sites of aerobic respiration.", difficulty: "easy" },
        { type: "mcq", stem: "Yeast fermentation products?",
          options: ["Lactic acid + CO₂","Ethanol + CO₂","Ethanol + H₂O","CO₂ + H₂O"], answerIndex: 1,
          explanation: "Yeast anaerobic respiration: glucose → ethanol + CO₂.", difficulty: "medium" }
      ]
    },
    {
      id: "bio-f2-reproduction", subjectId: "bio", form: 2, code: "F2.3",
      title: "Reproduction in Plants & Animals", summary: "Flower structure, pollination, fertilisation; human reproduction.",
      prerequisites: "bio-f2-transport", estMinutes: 50,
      lessons: [
        { heading: "Plant & Animal Reproduction",
          body: `**Flower structure** (angiosperms):\n• **Sepals** — protect the bud.\n• **Petals** — attract pollinators (often brightly coloured).\n• **Stamen** (male): anther (makes pollen) + filament.\n• **Carpel/pistil** (female): stigma (catches pollen) + style + ovary (contains ovules).\n\n**Pollination** = transfer of pollen from anther to stigma.\n• **Self-pollination** — same flower or same plant.\n• **Cross-pollination** — different plants of same species. More variation, better offspring.\n\n**Agents of pollination:** wind (grasses — small dull flowers, no scent), insects (bright, scented, nectar).\n\n**Fertilisation in plants:** pollen grain lands on stigma → grows pollen tube down style → male nucleus fuses with ovule nucleus → forms zygote → becomes embryo. Ovary becomes fruit; ovule becomes seed.\n\n**Human reproduction:**\n• **Male:** testes (sperm + testosterone), sperm duct, prostate/seminal vesicle (fluid), penis.\n• **Female:** ovaries (eggs + oestrogen/progesterone), oviduct/fallopian tube (fertilisation site), uterus (implantation), vagina (birth canal + receives penis).\n• **Menstrual cycle** ~28 days: menstruation (days 1-5), ovulation (~day 14), thickening of uterus lining in between.\n• **Fertilisation** — in oviduct; sperm + egg → zygote → divides → implants in uterus wall.\n• **Placenta** — site of exchange between mother and fetus (food, O₂ in; CO₂, urea out). No direct blood mixing.`,
          keyPoints: "Stamen = male (anther + filament); Carpel = female (stigma + style + ovary)\nWind: small dull flowers; Insects: bright scented\nFertilisation: oviduct; Implantation: uterus\nPlacenta = exchange site, no blood mixing",
          examples: "Maize is wind-pollinated — anthers dangle outside the flower.\nBean flowers are insect-pollinated — large petals, scent, nectar.\nTwins: identical (one zygote splits); fraternal (two eggs fertilised by two sperm)."
        }
      ],
      questions: [
        { type: "mcq", stem: "Male part of a flower?",
          options: ["Carpel","Stamen","Petal","Sepal"], answerIndex: 1,
          explanation: "Stamen = anther + filament; produces pollen.", difficulty: "easy" },
        { type: "mcq", stem: "Site of fertilisation in humans?",
          options: ["Uterus","Ovary","Oviduct (fallopian tube)","Vagina"], answerIndex: 2,
          explanation: "Sperm meets egg in the oviduct; the zygote then moves to the uterus.", difficulty: "easy" },
        { type: "mcq", stem: "Wind-pollinated flowers are usually...",
          options: ["Large and brightly coloured","Small, dull, no scent","Strongly scented","Producing nectar"], answerIndex: 1,
          explanation: "Wind pollination doesn't need to attract insects — flowers are dull, no scent.", difficulty: "medium" },
        { type: "mcq", stem: "Function of the placenta?",
          options: ["Produces sperm","Exchange of materials between mother and fetus","Stores urine","Makes breast milk"], answerIndex: 1,
          explanation: "Placenta allows O₂/nutrients in, CO₂/waste out — without blood mixing.", difficulty: "easy" }
      ]
    },
    {
      id: "bio-f2-ecology", subjectId: "bio", form: 2, code: "F2.4",
      title: "Ecology I — Ecosystems", summary: "Food chains, energy flow, populations, adaptations.",
      prerequisites: "bio-f1-nutrition", estMinutes: 45,
      lessons: [
        { heading: "Ecosystems & Energy Flow",
          body: `**Ecology** is the study of organisms and their environment. An **ecosystem** = community + physical environment.\n\n**Levels:** population (one species in an area) → community (all populations) → ecosystem (community + environment) → biome (large ecosystem).\n\n**Food chain:** shows transfer of energy. Producer → primary consumer → secondary consumer → tertiary consumer → decomposer. Example: grass → grasshopper → frog → snake → hawk.\n\n::diagram:food-chain::\n\nNotice how only ~10% of the energy at each level passes to the next — that's why food chains are short and top predators are rare. A hawk needs many snakes, which need many frogs, which need many grasshoppers, which need lots of grass.\n\n**Food web** — interconnected food chains; more realistic.\n\n**Pyramid of energy:** only ~10% of energy passes to the next level (rest lost as heat/waste). This is why top predators are rare.\n\n**Pyramid of numbers:** can be inverted (e.g. one tree supporting many insects).\n\n**Trophic levels:** producers (autotrophs), primary consumers (herbivores), secondary consumers (carnivores/omnivores), tertiary consumers (top carnivores), decomposers (bacteria, fungi).\n\n**Adaptations:**\n• **Xerophytes** (dry areas) — thick cuticle, sunken stomata, deep roots, succulent leaves (acacia, aloe).\n• **Hydrophytes** (water) — floating leaves, air spaces, no strong roots (water lily).\n• **Halophytes** (salty) — salt-excreting glands (mangrove).\n\n**Factors affecting populations:** food, water, predators, disease, space, climate. Population change = births − deaths + immigration − emigration.\n\n::video:ZXyJ_B96rfE:Food chains & energy flow (Crash Course Biology)::`,
          keyPoints: "Food chain: producer → primary → secondary → tertiary consumer\n~10% energy passes to next level\nXerophytes: dry; Hydrophytes: water; Halophytes: salt",
          examples: "Grass → zebra → lion (3 trophic levels).\nAn owl pellet shows what the owl ate — food chain evidence.\nCactus spines are modified leaves — reduce water loss (xerophyte)."
        }
      ],
      questions: [
        { type: "mcq", stem: "Organisms that make their own food are called...",
          options: ["Consumers","Producers","Decomposers","Predators"], answerIndex: 1,
          explanation: "Producers (plants) make food by photosynthesis.", difficulty: "easy" },
        { type: "mcq", stem: "Percentage of energy passed to the next trophic level?",
          options: ["1%","10%","50%","90%"], answerIndex: 1,
          explanation: "About 10% passes up; the rest is lost as heat/waste.", difficulty: "medium" },
        { type: "mcq", stem: "Plant adapted to dry conditions is a...",
          options: ["Hydrophyte","Halophyte","Xerophyte","Mesophyte"], answerIndex: 2,
          explanation: "Xerophytes have adaptations like thick cuticle and sunken stomata.", difficulty: "medium" },
        { type: "mcq", stem: "Primary consumers are usually...",
          options: ["Carnivores","Herbivores","Omnivores","Decomposers"], answerIndex: 1,
          explanation: "Primary consumers eat producers (plants) — they're herbivores.", difficulty: "easy" }
      ]
    },
    // FORM 3
    {
      id: "bio-f3-genetics", subjectId: "bio", form: 3, code: "F3.1",
      title: "Genetics & Evolution", summary: "DNA, chromosomes, Mendelian genetics, evolution.",
      prerequisites: "bio-f2-reproduction", estMinutes: 60,
      lessons: [
        { heading: "Genetics, DNA & Inheritance",
          body: `**Genetics** is the study of heredity and variation. **DNA** (deoxyribonucleic acid) is the molecule of inheritance — a double helix made of nucleotides (sugar + phosphate + base: A, T, G, C). A pairs with T; G pairs with C.\n\n**Chromosomes** are DNA + protein. Humans have 46 chromosomes (23 pairs) in body cells; sex cells (gametes) have 23 (haploid). The 23rd pair determines sex: XX = female, XY = male.\n\n**Mendel's laws** (pea plants):\n• Each trait is controlled by two alleles (one from each parent).\n• **Dominant** allele masks **recessive**.\n• Alleles segregate during gamete formation (Law of Segregation).\n\n**Terminology:**\n• **Genotype** — genetic makeup (e.g. Tt).\n• **Phenotype** — physical appearance (e.g. tall).\n• **Homozygous** — both alleles same (TT or tt).\n• **Heterozygous** — alleles differ (Tt).\n\n**Monohybrid cross** (one trait): TT × tt → all Tt (tall). Tt × Tt → 3 tall : 1 short (genotype 1 TT : 2 Tt : 1 tt).\n\n**Sex determination:** mother always gives X; father gives X (daughter) or Y (son). So father determines sex of child.\n\n**Evolution** — change in inherited traits over generations. **Natural selection** (Darwin): organisms with beneficial variations survive and reproduce more. Examples: peppered moth (industrial melanism), antibiotic resistance in bacteria.\n\n**Evidence for evolution:** fossils, comparative anatomy (homologous structures), embryology, molecular biology (DNA similarities).`,
          keyPoints: "DNA double helix: A-T, G-C\nHumans: 46 chromosomes (23 pairs)\nHomozygous = same alleles; Heterozygous = different\nMonohybrid Tt × Tt → 3:1 phenotype, 1:2:1 genotype",
          examples: "Tt (tall, heterozygous) × Tt → 1 TT : 2 Tt : 1 tt → 3 tall : 1 short.\nXX mother + XY father → 50% XX (girl), 50% XY (boy).\nDarwin's finches evolved different beak shapes for different foods."
        }
      ],
      questions: [
        { type: "mcq", stem: "Number of chromosomes in a normal human body cell?",
          options: ["23","46","48","44"], answerIndex: 1,
          explanation: "Humans have 46 chromosomes (23 pairs) in body cells.", difficulty: "easy" },
        { type: "mcq", stem: "In DNA, adenine pairs with...",
          options: ["Guanine","Cytosine","Thymine","Uracil"], answerIndex: 2,
          explanation: "A-T and G-C are the complementary base pairs.", difficulty: "easy" },
        { type: "mcq", stem: "Tt × Tt cross gives phenotype ratio?",
          options: ["1:1","3:1","1:2:1","9:3:3:1"], answerIndex: 1,
          explanation: "Heterozygous cross: 3 dominant phenotype : 1 recessive.", difficulty: "medium" },
        { type: "mcq", stem: "An organism with two identical alleles is...",
          options: ["Heterozygous","Homozygous","Dominant","Recessive"], answerIndex: 1,
          explanation: "Homozygous = both alleles same (TT or tt).", difficulty: "easy" },
        { type: "mcq", stem: "Father determines sex of child because...",
          options: ["He has stronger chromosomes","He can give X or Y; mother always gives X","He has two Y chromosomes","He chooses the sperm"], answerIndex: 1,
          explanation: "Mother always contributes X; father contributes X (daughter) or Y (son).", difficulty: "medium" }
      ]
    },
    {
      id: "bio-f3-excretion", subjectId: "bio", form: 3, code: "F3.2",
      title: "Excretion & Homeostasis", summary: "Kidney, nephron, liver, skin; temperature/water regulation.",
      prerequisites: "bio-f2-transport", estMinutes: 50,
      lessons: [
        { heading: "Excretion & Homeostasis",
          body: `**Excretion** is the removal of metabolic waste (made inside the body). Distinct from **egestion** (removal of undigested food as faeces).\n\n**Excretory organs in mammals:**\n• **Lungs** — excrete CO₂ and water vapour.\n• **Kidneys** — excrete urea (nitrogenous waste), excess water, salts (as urine).\n• **Skin** — excretes water, urea, salts (sweat); also regulates temperature.\n• **Liver** — makes urea from excess amino acids (deamination); breaks down toxins.\n\n**Kidney structure:** outer cortex, inner medulla, renal pelvis. Functional unit = **nephron** (~1 million per kidney).\n\n::diagram:nephron::\n\nStudy the nephron diagram: blood enters the glomerulus (coiled capillary ball) at high pressure; small molecules are forced out into Bowman's capsule (ultrafiltration); the filtrate flows through the proximal convoluted tubule (where glucose, amino acids, most water and salts are reabsorbed), down the descending limb of the Loop of Henle (water leaves by osmosis), up the ascending limb (salt leaves), through the distal tubule (fine-tuning), and into the collecting duct (final water adjustment under ADH control). The result is concentrated urine.\n\n**Nephron steps:**\n1. **Ultrafiltration** in Bowman's capsule — small molecules (water, urea, glucose, salts) filter from blood; large molecules/proteins/blood cells stay.\n2. **Selective reabsorption** — glucose, most water, some salts reabsorbed in the proximal convoluted tubule.\n3. **Loop of Henle** — concentrates urine (water reabsorbed by osmosis).\n4. **Collecting duct** — final water adjustment (controlled by ADH hormone).\n\n**Homeostasis** — maintaining a constant internal environment.\n• **Temperature regulation:** sweating cools (evaporation); shivering warms (muscle contraction); blood vessels dilate/constrict.\n• **Water balance:** ADH (anti-diuretic hormone) from pituitary increases water reabsorption when dehydrated.\n• **Blood sugar:** insulin lowers, glucagon raises.\n\n**Kidney failure** treated by dialysis or transplant.\n\n::video:cc8sOXj5_sM:The nephron and kidney function (Khan Academy)::`,
          keyPoints: "Excretion ≠ Egestion\nLungs: CO₂; Kidneys: urea; Skin: sweat; Liver: makes urea\nNephron: ultrafilter → selectively reabsorb → concentrate\nADH increases water reabsorption",
          examples: "Dark yellow urine = concentrated (body conserving water).\nDiabetes: high blood sugar → glucose appears in urine.\nAfter heavy exercise, sweat cools the body and removes some urea."
        }
      ],
      questions: [
        { type: "mcq", stem: "Removal of urea is a process called...",
          options: ["Egestion","Ingestion","Excretion","Secretion"], answerIndex: 2,
          explanation: "Urea is metabolic waste from cells; its removal is excretion.", difficulty: "easy" },
        { type: "mcq", stem: "Functional unit of the kidney?",
          options: ["Alveolus","Neuron","Nephron","Villus"], answerIndex: 2,
          explanation: "Each kidney has ~1 million nephrons.", difficulty: "easy" },
        { type: "mcq", stem: "Hormone that controls water reabsorption?",
          options: ["Insulin","ADH","Adrenaline","Oestrogen"], answerIndex: 1,
          explanation: "ADH (anti-diuretic hormone) makes the collecting duct more permeable to water.", difficulty: "medium" },
        { type: "mcq", stem: "Site of ultrafiltration in the nephron?",
          options: ["Loop of Henle","Bowman's capsule","Collecting duct","Distal tubule"], answerIndex: 1,
          explanation: "Filtration happens in the Bowman's capsule.", difficulty: "medium" }
      ]
    },
    {
      id: "bio-f3-nervous", subjectId: "bio", form: 3, code: "F3.3",
      title: "Nervous System & Sense Organs", summary: "Neurons, reflexes, eye, ear; coordination.",
      prerequisites: "bio-f2-transport", estMinutes: 55,
      lessons: [
        { heading: "Nervous System & Coordination",
          body: `The **nervous system** has two parts:\n• **Central Nervous System (CNS)** — brain + spinal cord.\n• **Peripheral Nervous System (PNS)** — all other nerves.\n\n**Neuron** = nerve cell. Three types:\n• **Sensory neuron** — carries impulses from receptors to CNS.\n• **Motor neuron** — carries impulses from CNS to effectors (muscles/glands).\n• **Relay neuron** — links sensory and motor in CNS.\n\nA **reflex action** is a fast, automatic, protective response that does NOT involve the brain. Pathway = **reflex arc**: receptor → sensory neuron → relay neuron (in spinal cord) → motor neuron → effector. Example: pulling hand from a hot object.\n\n::diagram:reflex-arc::\n\nThe diagram shows what happens when you touch something hot: (1) receptors in the skin detect the heat; (2) the impulse travels along the sensory neuron to the spinal cord; (3) a relay neuron in the spinal cord passes it to a motor neuron (NO brain involvement = fast); (4) the motor neuron carries the impulse to the bicep muscle (effector); (5) the bicep contracts, pulling your hand away. The brain is informed AFTER the reflex has already happened — that's why you pull away before you feel the pain.\n\n**Synapse** — tiny gap between neurons; impulse crosses via neurotransmitters.\n\n**The eye:**\n• **Sclera** — tough outer coat.\n• **Cornea** — transparent front; refracts light.\n• **Iris** — coloured; controls pupil size (more light → smaller pupil).\n• **Lens** — focuses light on retina (accommodation: ciliary muscles change lens shape).\n• **Retina** — light-sensitive (rods = dim light, cones = colour).\n• **Optic nerve** — carries impulses to brain.\n\n**The ear:**\n• Outer ear (pinna, ear canal) — collects sound.\n• Ear drum (tympanic membrane) — vibrates.\n• Ossicles (hammer, anvil, stirrup) — amplify.\n• Cochlea — converts vibrations to nerve impulses.\n• Semi-circular canals — balance.\n\n::video:bDQpqauRTbc:The nervous system (Crash Course Biology)::`,
          keyPoints: "CNS = brain + spinal cord; PNS = other nerves\nReflex arc: receptor → sensory → relay → motor → effector\nEye: cornea refracts, lens focuses, retina detects\nEar: cochlea (hearing), semi-circular canals (balance)",
          examples: "Knee-jerk reflex is tested by tapping the tendon below the kneecap.\nIn bright light, iris muscles contract → pupil constricts.\nReading a book: ciliary muscles contract → lens becomes thicker → focuses on near object."
        }
      ],
      questions: [
        { type: "mcq", stem: "Reflex actions are...",
          options: ["Slow and voluntary","Fast and automatic","Controlled by the brain","Always learned"], answerIndex: 1,
          explanation: "Reflexes are fast, automatic, protective — bypass the brain.", difficulty: "easy" },
        { type: "mcq", stem: "Part of the eye that focuses light on the retina?",
          options: ["Cornea","Iris","Lens","Sclera"], answerIndex: 2,
          explanation: "The lens changes shape (accommodation) to focus light.", difficulty: "easy" },
        { type: "mcq", stem: "Cells in the retina for colour vision?",
          options: ["Rods","Cones","Iris","Cornea"], answerIndex: 1,
          explanation: "Cones detect colour; rods detect dim light (black/white).", difficulty: "medium" },
        { type: "mcq", stem: "Order of reflex arc?",
          options: ["Receptor → motor → relay → sensory → effector","Receptor → sensory → relay → motor → effector","Effector → motor → relay → sensory → receptor","Sensory → receptor → motor → relay → effector"], answerIndex: 1,
          explanation: "Receptor detects → sensory → relay (spinal cord) → motor → effector acts.", difficulty: "medium" }
      ]
    },
    // FORM 4
    {
      id: "bio-f4-evolution", subjectId: "bio", form: 4, code: "F4.1",
      title: "Evolution & Adaptation", summary: "Theories of evolution, natural selection, evidence, Lamarck vs Darwin.",
      prerequisites: "bio-f3-genetics", estMinutes: 45,
      lessons: [
        { heading: "Evolution & Natural Selection",
          body: `**Evolution** is the gradual change in organisms over generations. **Theory of Lamarck** (1809): inheritance of acquired characteristics — giraffes stretched their necks by reaching for leaves, then passed long necks to offspring. **Disproved**: acquired traits are not inherited.\n\n**Theory of Darwin** (1859, *On the Origin of Species*) — **natural selection**:\n1. Organisms produce more offspring than can survive.\n2. There is variation within a population.\n3. Those with favourable variations survive and reproduce (selection pressure).\n4. Favourable traits are passed on → frequency increases over generations.\n\n**Example — peppered moth (Biston betularia):**\n• Pre-industrial: light moths common (camouflaged on light trees); dark moths rare (eaten by birds).\n• Industrial revolution: trees darkened by soot → dark moths became common; light moths eaten.\n• Clean air laws → trees recovered → light moths common again.\n\n**Evidence for evolution:**\n• **Fossils** — show changes over time; older layers have simpler organisms.\n• **Comparative anatomy** — homologous structures (forelimbs of human, whale, bat have same bones) suggest common ancestor.\n• **Comparative embryology** — embryos of fish, chicken, human look similar.\n• **Molecular biology** — DNA and protein similarities. Humans share ~98% DNA with chimpanzees.\n\n**Speciation** — formation of new species. Often happens when populations are isolated (geographic, behavioural) and adapt to different conditions until they can no longer interbreed.`,
          keyPoints: "Lamarck: acquired traits (disproved)\nDarwin: natural selection\nVariation → selection → inheritance\nEvidence: fossils, anatomy, embryos, DNA",
          examples: "Antibiotic resistance: bacteria with resistance genes survive antibiotics, reproduce → resistance spreads.\nDarwin's finches: different beak shapes on different Galapagos islands for different foods.\nHuman and chimpanzee DNA is ~98% identical."
        }
      ],
      questions: [
        { type: "mcq", stem: "Lamarck's theory was disproved because...",
          options: ["Darwin was more famous","Acquired traits are not inherited","Fossils don't support it","Genetics was unknown"], answerIndex: 1,
          explanation: "Acquired traits (like a stretched neck) do not change DNA, so cannot be inherited.", difficulty: "medium" },
        { type: "mcq", stem: "Natural selection means...",
          options: ["Humans choose which organisms breed","Organisms with favourable variations survive and reproduce","All organisms evolve at the same rate","The strongest always survives"], answerIndex: 1,
          explanation: "Selection pressure favours individuals with beneficial heritable traits.", difficulty: "easy" },
        { type: "mcq", stem: "Best DNA evidence for evolution is that...",
          options: ["All organisms have DNA","Humans share ~98% DNA with chimps","DNA mutates","DNA is a double helix"], answerIndex: 1,
          explanation: "High DNA similarity suggests recent common ancestry.", difficulty: "medium" },
        { type: "mcq", stem: "Forelimbs of human, whale, bat having same bone arrangement is an example of...",
          options: ["Analogous structures","Homologous structures","Vestigial organs","Fossil evidence"], answerIndex: 1,
          explanation: "Homologous structures suggest a common ancestor with different functions.", difficulty: "medium" }
      ]
    },
    {
      id: "bio-f4-response", subjectId: "bio", form: 4, code: "F4.2",
      title: "Response & Support", summary: "Tropisms, hormones in plants, skeleton, muscles.",
      prerequisites: "bio-f3-nervous", estMinutes: 45,
      lessons: [
        { heading: "Plant Responses & Animal Support",
          body: `**Tropisms** — plant growth responses to stimuli. **Positive** = toward stimulus; **negative** = away.\n• **Phototropism** — response to light. Shoots grow toward light (positive); roots away (negative). Due to **auxin** hormone accumulating on the dark side, causing faster growth → bending toward light.\n• **Geotropism (gravitropism)** — response to gravity. Roots grow down (positive); shoots up (negative).\n• **Hydrotropism** — response to water. Roots grow toward water.\n• **Thigmotropism** — response to touch (climbing plants coil around supports).\n\n**Plant hormones:** auxins (growth), gibberellins (stem elongation, germination), cytokinins (cell division), ethylene (fruit ripening), abscisic acid (dormancy).\n\n**Animal skeleton:**\n• **Axial** — skull, vertebral column, rib cage, sternum.\n• **Appendicular** — limbs, pectoral & pelvic girdles.\n• **Joints** — where bones meet. Cartilage cushions; synovial fluid lubricates; ligaments connect bone to bone; tendons connect muscle to bone.\n\n**Muscles work in antagonistic pairs**: when one contracts, the other relaxes. Example: biceps (flexes arm) and triceps (extends arm).`,
          keyPoints: "Phototropism: shoot toward light (auxin on dark side)\nGeotropism: roots down, shoots up\nAxial vs Appendicular skeleton\nMuscles work in antagonistic pairs",
          examples: "A plant on a windowsill bends toward the light (positive phototropism).\nA root growing down through soil shows positive geotropism.\nBending the elbow: biceps contracts, triceps relaxes."
        }
      ],
      questions: [
        { type: "mcq", stem: "Growth response of a shoot toward light?",
          options: ["Positive phototropism","Negative phototropism","Positive geotropism","Negative geotropism"], answerIndex: 0,
          explanation: "Shoots grow toward light = positive phototropism.", difficulty: "easy" },
        { type: "mcq", stem: "Plant hormone that causes phototropism?",
          options: ["Ethylene","Auxin","Insulin","Adrenaline"], answerIndex: 1,
          explanation: "Auxin accumulates on the dark side, causing faster growth → bends toward light.", difficulty: "medium" },
        { type: "mcq", stem: "Connects muscle to bone?",
          options: ["Ligament","Tendon","Cartilage","Synovial fluid"], answerIndex: 1,
          explanation: "Tendons attach muscle to bone; ligaments attach bone to bone.", difficulty: "medium" },
        { type: "mcq", stem: "Biceps and triceps are an example of...",
          options: ["Synergistic muscles","Antagonistic muscles","Cardiac muscles","Smooth muscles"], answerIndex: 1,
          explanation: "When one contracts, the other relaxes — antagonistic pair.", difficulty: "easy" }
      ]
    },
    {
      id: "bio-f4-ecosystems", subjectId: "bio", form: 4, code: "F4.3",
      title: "Ecology II — Populations & Pollution", summary: "Population dynamics, pollution, conservation, food security.",
      prerequisites: "bio-f2-ecology", estMinutes: 50,
      lessons: [
        { heading: "Populations, Pollution & Conservation",
          body: `**Population dynamics** — population size changes due to: births, deaths, immigration (in), emigration (out). \n• **Factors increasing population:** high birth rate, immigration, abundant food, low predation, suitable climate.\n• **Factors decreasing:** high death rate, emigration, disease, predation, famine, harsh climate.\n\n**Pollution types:**\n• **Air pollution** — CO, CO₂, SO₂, NOₓ, CFCs, smoke. Causes respiratory diseases, acid rain, greenhouse effect.\n• **Water pollution** — sewage, fertilisers, industrial chemicals, oil spills. Causes eutrophication, disease, kills aquatic life.\n• **Soil pollution** — pesticides, herbicides, plastics, dumping.\n• **Noise pollution** — heavy traffic, machinery.\n• **Radioactive pollution** — nuclear waste.\n\n**Eutrophication process:** fertilisers run into water → algae grow rapidly (algal bloom) → algae die → bacteria decompose them, using up O₂ → fish and aquatic life die.\n\n::diagram:eutrophication::\n\nThe diagram shows the four stages: (1) fertiliser runs into the lake; (2) algae bloom on the surface, blocking sunlight; (3) submerged plants die and bacteria decompose them, using up dissolved oxygen; (4) fish and other aquatic life die from lack of oxygen. Lake Victoria has suffered severely from this process.\n\n**Conservation:**\n• **In-situ** — protect organisms in their natural habitat (national parks, reserves, e.g. Maasai Mara, Tsavo).\n• **Ex-situ** — protect outside natural habitat (zoos, botanical gardens, seed banks, captive breeding).\n\n**Why conserve?** — maintain biodiversity, preserve genetic variety, protect food chains, ethical reasons, future medicines, tourism revenue.\n\n**Food security** challenges in Kenya: erratic rainfall, soil erosion, pests (locusts, fall armyworm), post-harvest losses, climate change, population growth, limited mechanisation.\n\n::video:6lC5e2lJC8Y:Eutrophication and water pollution (Amoeba Sisters)::`,
          keyPoints: "Population change = (births + immigration) − (deaths + emigration)\nEutrophication: fertiliser → algae → die → O₂ depleted → fish die\nIn-situ: habitat protection; Ex-situ: zoos, gardens\nKenya food security: rainfall, pests, climate change",
          examples: "Lake Victoria has suffered eutrophication from fertiliser run-off.\nMaasai Mara is in-situ conservation — wildlife in its natural habitat.\nMt. Kenya forest reserve protects indigenous trees and water catchment."
        }
      ],
      questions: [
        { type: "mcq", stem: "First sign of eutrophication?",
          options: ["Fish die","Algal bloom","Water disappears","Bacteria die"], answerIndex: 1,
          explanation: "Excess nutrients trigger rapid algae growth = algal bloom.", difficulty: "easy" },
        { type: "mcq", stem: "Protecting organisms in their natural habitat is called...",
          options: ["Ex-situ conservation","In-situ conservation","Captive breeding","Botanic gardens"], answerIndex: 1,
          explanation: "In-situ = 'in place' = natural habitat (national parks, reserves).", difficulty: "easy" },
        { type: "mcq", stem: "Which is NOT a cause of water pollution?",
          options: ["Sewage","Fertiliser run-off","Oil spill","Solar radiation"], answerIndex: 3,
          explanation: "Solar radiation is natural and doesn't pollute water.", difficulty: "easy" },
        { type: "mcq", stem: "Population size INCREASES when:",
          options: ["Death rate exceeds birth rate","Emigration > immigration","Birth rate exceeds death rate","Predation increases"], answerIndex: 2,
          explanation: "More births than deaths → population grows.", difficulty: "medium" }
      ]
    }
  ]
};

export default BIO;
