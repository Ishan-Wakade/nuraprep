export type TeasExamSection =
  "READING" | "MATH" | "SCIENCE" | "ENGLISH_LANGUAGE_USAGE";

export type TeasSectionDomainBlueprint = {
  id: string;
  code: string;
  title: string;
  scoredQuestions: number;
};

export type TeasSectionSkillBlueprint = {
  id: string;
  code: string;
  title: string;
  parentSkillId: string;
  learningObjective: string;
};

export type TeasSectionPrerequisiteBlueprint = {
  skillId: string;
  prerequisiteSkillId: string;
  strength: number;
  rationale: string;
};

export type TeasSectionSpecificationBlueprint = {
  specificationId: string;
  section: TeasExamSection;
  label: string;
  shortLabel: string;
  examName: string;
  examVersion: string;
  sourceUrl: string;
  totalQuestions: number;
  scoredQuestions: number;
  unscoredQuestions: number;
  durationMinutes: number;
  calculatorAllowed: boolean;
  notes: string;
  domains: TeasSectionDomainBlueprint[];
  skills: TeasSectionSkillBlueprint[];
  prerequisites: TeasSectionPrerequisiteBlueprint[];
};

export const TEAS7_READING_SPEC: TeasSectionSpecificationBlueprint = {
  specificationId: "10000000-0000-4000-8000-000000000002",
  section: "READING",
  label: "Reading",
  shortLabel: "Reading",
  examName: "ATI TEAS",
  examVersion: "7",
  sourceUrl:
    "https://www.atitesting.com/docs/default-source/teas-resources/ati_teas7_content_outline.pdf",
  totalQuestions: 45,
  scoredQuestions: 39,
  unscoredQuestions: 6,
  durationMinutes: 55,
  calculatorAllowed: false,
  notes:
    "Public TEAS Version 7 Reading outline: 39 scored items across three domains plus 6 unscored pretest items in 55 minutes.",
  domains: [
    {
      id: "11000000-0000-4000-8000-000000000101",
      code: "READING.KEY_IDEAS_DETAILS",
      title: "Key Ideas and Details",
      scoredQuestions: 15,
    },
    {
      id: "11000000-0000-4000-8000-000000000102",
      code: "READING.CRAFT_STRUCTURE",
      title: "Craft and Structure",
      scoredQuestions: 9,
    },
    {
      id: "11000000-0000-4000-8000-000000000103",
      code: "READING.INTEGRATION_KNOWLEDGE",
      title: "Integration of Knowledge and Ideas",
      scoredQuestions: 15,
    },
  ],
  skills: [
    {
      id: "11000000-0000-4000-8000-000000000110",
      code: "READING.MAIN_IDEA",
      title: "Main idea and topic sentences",
      parentSkillId: "11000000-0000-4000-8000-000000000101",
      learningObjective:
        "Identify the central idea, topic, and overarching thesis of an informational or narrative passage.",
    },
    {
      id: "11000000-0000-4000-8000-000000000111",
      code: "READING.SUPPORTING_DETAILS",
      title: "Supporting details and textual evidence",
      parentSkillId: "11000000-0000-4000-8000-000000000101",
      learningObjective:
        "Locate explicit facts and evidence within a passage that substantiate a claim.",
    },
    {
      id: "11000000-0000-4000-8000-000000000112",
      code: "READING.SEQUENCE_SUMMARY",
      title: "Logical sequence and concise summary",
      parentSkillId: "11000000-0000-4000-8000-000000000101",
      learningObjective:
        "Order procedural steps chronologically and select accurate, unbiased summaries.",
    },
    {
      id: "11000000-0000-4000-8000-000000000113",
      code: "READING.TEXT_STRUCTURE",
      title: "Text structure and organizational patterns",
      parentSkillId: "11000000-0000-4000-8000-000000000102",
      learningObjective:
        "Analyze how cause-effect, compare-contrast, and problem-solution structures organize meaning.",
    },
    {
      id: "11000000-0000-4000-8000-000000000114",
      code: "READING.TONE_PURPOSE",
      title: "Author purpose, tone, and point of view",
      parentSkillId: "11000000-0000-4000-8000-000000000102",
      learningObjective:
        "Distinguish informative, persuasive, and analytical intent as well as fact from opinion.",
    },
    {
      id: "11000000-0000-4000-8000-000000000115",
      code: "READING.VOCAB_CONTEXT",
      title: "Meaning of words and phrases in context",
      parentSkillId: "11000000-0000-4000-8000-000000000102",
      learningObjective:
        "Determine domain-specific and figurative word meanings from surrounding textual clues.",
    },
    {
      id: "11000000-0000-4000-8000-000000000116",
      code: "READING.INFERENCE_CONCLUSIONS",
      title: "Inferences and logical conclusions",
      parentSkillId: "11000000-0000-4000-8000-000000000103",
      learningObjective:
        "Draw sound inferences grounded strictly in passage evidence without unwarranted leaps.",
    },
    {
      id: "11000000-0000-4000-8000-000000000117",
      code: "READING.EVALUATING_ARGUMENTS",
      title: "Evaluating claims, evidence, and counterarguments",
      parentSkillId: "11000000-0000-4000-8000-000000000103",
      learningObjective:
        "Assess the sufficiency, relevance, and reliability of evidence supporting an author's claim.",
    },
    {
      id: "11000000-0000-4000-8000-000000000118",
      code: "READING.MULTIPLE_SOURCES",
      title: "Synthesizing across passages and visual aids",
      parentSkillId: "11000000-0000-4000-8000-000000000103",
      learningObjective:
        "Integrate information across text, charts, headings, and source notes.",
    },
  ],
  prerequisites: [
    {
      skillId: "11000000-0000-4000-8000-000000000116",
      prerequisiteSkillId: "11000000-0000-4000-8000-000000000111",
      strength: 3,
      rationale:
        "Internal learning hypothesis: locating explicit supporting details precedes sound inference.",
    },
    {
      skillId: "11000000-0000-4000-8000-000000000117",
      prerequisiteSkillId: "11000000-0000-4000-8000-000000000110",
      strength: 2,
      rationale:
        "Internal learning hypothesis: identifying central claims supports evaluating evidence.",
    },
  ],
};

export const TEAS7_MATH_SPEC: TeasSectionSpecificationBlueprint = {
  specificationId: "10000000-0000-4000-8000-000000000001",
  section: "MATH",
  label: "Mathematics",
  shortLabel: "Math",
  examName: "ATI TEAS",
  examVersion: "7",
  sourceUrl:
    "https://www.atitesting.com/docs/default-source/teas-resources/ati_teas7_content_outline.pdf",
  totalQuestions: 38,
  scoredQuestions: 34,
  unscoredQuestions: 4,
  durationMinutes: 57,
  calculatorAllowed: true,
  notes:
    "Public TEAS Version 7 Math outline: 34 scored items across Numbers and Algebra (18) and Measurement and Data (16) plus 4 unscored pretest items in 57 minutes.",
  domains: [
    {
      id: "11000000-0000-4000-8000-000000000001",
      code: "MATH.NUMBERS_ALGEBRA",
      title: "Numbers and Algebra",
      scoredQuestions: 18,
    },
    {
      id: "11000000-0000-4000-8000-000000000002",
      code: "MATH.MEASUREMENT_DATA",
      title: "Measurement and Data",
      scoredQuestions: 16,
    },
  ],
  skills: [
    {
      id: "11000000-0000-4000-8000-000000000010",
      code: "MATH.ARITHMETIC",
      title: "Arithmetic",
      parentSkillId: "11000000-0000-4000-8000-000000000001",
      learningObjective:
        "Apply arithmetic concepts to solve TEAS-aligned math problems.",
    },
    {
      id: "11000000-0000-4000-8000-000000000011",
      code: "MATH.FRACTIONS_DECIMALS_PERCENT",
      title: "Fractions, decimals, and percentages",
      parentSkillId: "11000000-0000-4000-8000-000000000001",
      learningObjective:
        "Apply fractions, decimals, and percentages concepts to solve TEAS-aligned math problems.",
    },
    {
      id: "11000000-0000-4000-8000-000000000012",
      code: "MATH.RATIOS_PROPORTIONS",
      title: "Ratios and proportions",
      parentSkillId: "11000000-0000-4000-8000-000000000001",
      learningObjective:
        "Apply ratios and proportions concepts to solve TEAS-aligned math problems.",
    },
    {
      id: "11000000-0000-4000-8000-000000000013",
      code: "MATH.UNIT_CONVERSIONS",
      title: "Unit conversions",
      parentSkillId: "11000000-0000-4000-8000-000000000001",
      learningObjective:
        "Apply unit conversions concepts to solve TEAS-aligned math problems.",
    },
    {
      id: "11000000-0000-4000-8000-000000000014",
      code: "MATH.ALGEBRAIC_EXPRESSIONS",
      title: "Algebraic expressions",
      parentSkillId: "11000000-0000-4000-8000-000000000001",
      learningObjective:
        "Apply algebraic expressions concepts to solve TEAS-aligned math problems.",
    },
    {
      id: "11000000-0000-4000-8000-000000000015",
      code: "MATH.LINEAR_EQUATIONS",
      title: "Linear equations",
      parentSkillId: "11000000-0000-4000-8000-000000000001",
      learningObjective:
        "Apply linear equations concepts to solve TEAS-aligned math problems.",
    },
    {
      id: "11000000-0000-4000-8000-000000000016",
      code: "MATH.INEQUALITIES",
      title: "Inequalities",
      parentSkillId: "11000000-0000-4000-8000-000000000001",
      learningObjective:
        "Apply inequalities concepts to solve TEAS-aligned math problems.",
    },
    {
      id: "11000000-0000-4000-8000-000000000017",
      code: "MATH.WORD_PROBLEMS",
      title: "Word problems",
      parentSkillId: "11000000-0000-4000-8000-000000000001",
      learningObjective:
        "Apply word problems concepts to solve TEAS-aligned math problems.",
    },
    {
      id: "11000000-0000-4000-8000-000000000020",
      code: "MATH.MEASUREMENT",
      title: "Measurement",
      parentSkillId: "11000000-0000-4000-8000-000000000002",
      learningObjective:
        "Apply measurement concepts to solve TEAS-aligned math problems.",
    },
    {
      id: "11000000-0000-4000-8000-000000000021",
      code: "MATH.GEOMETRY",
      title: "Geometry",
      parentSkillId: "11000000-0000-4000-8000-000000000002",
      learningObjective:
        "Apply geometry concepts to solve TEAS-aligned math problems.",
    },
    {
      id: "11000000-0000-4000-8000-000000000022",
      code: "MATH.DATA_INTERPRETATION",
      title: "Data interpretation",
      parentSkillId: "11000000-0000-4000-8000-000000000002",
      learningObjective:
        "Apply data interpretation concepts to solve TEAS-aligned math problems.",
    },
    {
      id: "11000000-0000-4000-8000-000000000023",
      code: "MATH.PROBABILITY_STATISTICS",
      title: "Basic probability and statistics",
      parentSkillId: "11000000-0000-4000-8000-000000000002",
      learningObjective:
        "Apply basic probability and statistics concepts to solve TEAS-aligned math problems.",
    },
  ],
  prerequisites: [],
};

export const TEAS7_SCIENCE_SPEC: TeasSectionSpecificationBlueprint = {
  specificationId: "10000000-0000-4000-8000-000000000003",
  section: "SCIENCE",
  label: "Science",
  shortLabel: "Science",
  examName: "ATI TEAS",
  examVersion: "7",
  sourceUrl:
    "https://www.atitesting.com/docs/default-source/teas-resources/ati_teas7_content_outline.pdf",
  totalQuestions: 50,
  scoredQuestions: 44,
  unscoredQuestions: 6,
  durationMinutes: 60,
  calculatorAllowed: false,
  notes:
    "Public TEAS Version 7 Science outline: 44 scored items across Anatomy & Physiology (18), Biology (9), Chemistry (8), and Scientific Reasoning (9) plus 6 unscored pretest items in 60 minutes.",
  domains: [
    {
      id: "11000000-0000-4000-8000-000000000201",
      code: "SCIENCE.ANATOMY_PHYSIOLOGY",
      title: "Human Anatomy and Physiology",
      scoredQuestions: 18,
    },
    {
      id: "11000000-0000-4000-8000-000000000202",
      code: "SCIENCE.BIOLOGY",
      title: "Biology",
      scoredQuestions: 9,
    },
    {
      id: "11000000-0000-4000-8000-000000000203",
      code: "SCIENCE.CHEMISTRY",
      title: "Chemistry",
      scoredQuestions: 8,
    },
    {
      id: "11000000-0000-4000-8000-000000000204",
      code: "SCIENCE.SCIENTIFIC_REASONING",
      title: "Scientific Reasoning",
      scoredQuestions: 9,
    },
  ],
  skills: [
    {
      id: "11000000-0000-4000-8000-000000000210",
      code: "SCIENCE.CARDIOVASCULAR_RESPIRATORY",
      title: "Cardiovascular and respiratory systems",
      parentSkillId: "11000000-0000-4000-8000-000000000201",
      learningObjective:
        "Explain blood flow, gas exchange, cardiac conduction, and respiratory regulation.",
    },
    {
      id: "11000000-0000-4000-8000-000000000211",
      code: "SCIENCE.DIGESTIVE_RENAL",
      title: "Digestive, urinary, and fluid balance systems",
      parentSkillId: "11000000-0000-4000-8000-000000000201",
      learningObjective:
        "Trace enzymatic digestion, nutrient absorption, and nephron filtration.",
    },
    {
      id: "11000000-0000-4000-8000-000000000212",
      code: "SCIENCE.NERVOUS_ENDOCRINE",
      title: "Nervous and endocrine regulation",
      parentSkillId: "11000000-0000-4000-8000-000000000201",
      learningObjective:
        "Connect action potentials, autonomic pathways, and hormone feedback loops.",
    },
    {
      id: "11000000-0000-4000-8000-000000000213",
      code: "SCIENCE.IMMUNE_MUSCULOSKELETAL",
      title: "Immune, integumentary, and musculoskeletal systems",
      parentSkillId: "11000000-0000-4000-8000-000000000201",
      learningObjective:
        "Contrast innate/adaptive immunity, barrier defenses, and skeletal muscle contraction.",
    },
    {
      id: "11000000-0000-4000-8000-000000000214",
      code: "SCIENCE.CELL_BIOLOGY",
      title: "Cell structure, organelles, and division",
      parentSkillId: "11000000-0000-4000-8000-000000000202",
      learningObjective:
        "Relate organelle functions, membrane transport, mitosis, and meiosis.",
    },
    {
      id: "11000000-0000-4000-8000-000000000215",
      code: "SCIENCE.GENETICS_HEREDITY",
      title: "DNA, gene expression, and Mendelian genetics",
      parentSkillId: "11000000-0000-4000-8000-000000000202",
      learningObjective:
        "Predict inheritance ratios, transcription/translation outcomes, and DNA base pairing.",
    },
    {
      id: "11000000-0000-4000-8000-000000000216",
      code: "SCIENCE.MICROBIOLOGY_MACROMOLECULES",
      title: "Biological macromolecules and microorganisms",
      parentSkillId: "11000000-0000-4000-8000-000000000202",
      learningObjective:
        "Classify carbohydrates, lipids, proteins, nucleic acids, and microbial pathogens.",
    },
    {
      id: "11000000-0000-4000-8000-000000000217",
      code: "SCIENCE.ATOMIC_PERIODIC",
      title: "Atomic structure, periodic trends, and bonding",
      parentSkillId: "11000000-0000-4000-8000-000000000203",
      learningObjective:
        "Determine subatomic counts, valence trends, and ionic vs. covalent bonding.",
    },
    {
      id: "11000000-0000-4000-8000-000000000218",
      code: "SCIENCE.REACTIONS_STOICHIOMETRY",
      title: "Chemical reactions, states, and stoichiometry",
      parentSkillId: "11000000-0000-4000-8000-000000000203",
      learningObjective:
        "Balance reactions, interpret phase transitions, and compute mole or mass ratios.",
    },
    {
      id: "11000000-0000-4000-8000-000000000219",
      code: "SCIENCE.SOLUTIONS_PH",
      title: "Solutions, concentration, and acids/bases",
      parentSkillId: "11000000-0000-4000-8000-000000000203",
      learningObjective:
        "Solve molarity, dilution, density, and pH/pOH relationships.",
    },
    {
      id: "11000000-0000-4000-8000-000000000220",
      code: "SCIENCE.EXPERIMENTAL_DESIGN",
      title: "Scientific method and experimental controls",
      parentSkillId: "11000000-0000-4000-8000-000000000204",
      learningObjective:
        "Identify independent, dependent, and controlled variables plus testable hypotheses.",
    },
    {
      id: "11000000-0000-4000-8000-000000000221",
      code: "SCIENCE.SCIENTIFIC_DATA",
      title: "Metric measurement and experimental data analysis",
      parentSkillId: "11000000-0000-4000-8000-000000000204",
      learningObjective:
        "Interpret empirical tables, unit conversions, magnification, and cause-effect evidence.",
    },
  ],
  prerequisites: [
    {
      skillId: "11000000-0000-4000-8000-000000000219",
      prerequisiteSkillId: "11000000-0000-4000-8000-000000000217",
      strength: 2,
      rationale:
        "Internal learning hypothesis: atomic and ionic concepts support acid-base and solution reasoning.",
    },
    {
      skillId: "11000000-0000-4000-8000-000000000215",
      prerequisiteSkillId: "11000000-0000-4000-8000-000000000214",
      strength: 2,
      rationale:
        "Internal learning hypothesis: cell division mechanics support Mendelian inheritance predictions.",
    },
  ],
};

export const TEAS7_ENGLISH_SPEC: TeasSectionSpecificationBlueprint = {
  specificationId: "10000000-0000-4000-8000-000000000004",
  section: "ENGLISH_LANGUAGE_USAGE",
  label: "English & Language Usage",
  shortLabel: "English",
  examName: "ATI TEAS",
  examVersion: "7",
  sourceUrl:
    "https://www.atitesting.com/docs/default-source/teas-resources/ati_teas7_content_outline.pdf",
  totalQuestions: 37,
  scoredQuestions: 33,
  unscoredQuestions: 4,
  durationMinutes: 37,
  calculatorAllowed: false,
  notes:
    "Public TEAS Version 7 English & Language Usage outline: 33 scored items across three domains plus 4 unscored pretest items in 37 minutes.",
  domains: [
    {
      id: "11000000-0000-4000-8000-000000000301",
      code: "ENGLISH.CONVENTIONS",
      title: "Conventions of Standard English",
      scoredQuestions: 12,
    },
    {
      id: "11000000-0000-4000-8000-000000000302",
      code: "ENGLISH.KNOWLEDGE_OF_LANGUAGE",
      title: "Knowledge of Language",
      scoredQuestions: 11,
    },
    {
      id: "11000000-0000-4000-8000-000000000303",
      code: "ENGLISH.VOCABULARY_ACQUISITION",
      title: "Using Language and Vocabulary to Express Ideas in Writing",
      scoredQuestions: 10,
    },
  ],
  skills: [
    {
      id: "11000000-0000-4000-8000-000000000310",
      code: "ENGLISH.SPELLING_MECHANICS",
      title: "Spelling, homophones, and capitalization",
      parentSkillId: "11000000-0000-4000-8000-000000000301",
      learningObjective:
        "Apply standard spelling rules, commonly confused words, and capitalization conventions.",
    },
    {
      id: "11000000-0000-4000-8000-000000000311",
      code: "ENGLISH.PUNCTUATION_CLAUSES",
      title: "Punctuation and clause boundaries",
      parentSkillId: "11000000-0000-4000-8000-000000000301",
      learningObjective:
        "Use commas, semicolons, colons, and apostrophes to join or separate clauses accurately.",
    },
    {
      id: "11000000-0000-4000-8000-000000000312",
      code: "ENGLISH.AGREEMENT_GRAMMAR",
      title: "Subject-verb and pronoun-antecedent agreement",
      parentSkillId: "11000000-0000-4000-8000-000000000301",
      learningObjective:
        "Ensure grammatical agreement across compound subjects, collective nouns, and pronouns.",
    },
    {
      id: "11000000-0000-4000-8000-000000000313",
      code: "ENGLISH.SENTENCE_STRUCTURE",
      title: "Sentence structure, modifiers, and parallelism",
      parentSkillId: "11000000-0000-4000-8000-000000000302",
      learningObjective:
        "Eliminate fragments, run-ons, misplaced modifiers, and faulty parallel structure.",
    },
    {
      id: "11000000-0000-4000-8000-000000000314",
      code: "ENGLISH.CLARITY_TONE",
      title: "Clarity, conciseness, and formal register",
      parentSkillId: "11000000-0000-4000-8000-000000000302",
      learningObjective:
        "Select precise, formal phrasing appropriate to clinical and academic writing.",
    },
    {
      id: "11000000-0000-4000-8000-000000000315",
      code: "ENGLISH.WRITING_PROCESS",
      title: "Organization, transitions, and paragraph revision",
      parentSkillId: "11000000-0000-4000-8000-000000000302",
      learningObjective:
        "Improve paragraph coherence with logical transitions and audience-aware revisions.",
    },
    {
      id: "11000000-0000-4000-8000-000000000316",
      code: "ENGLISH.CONTEXT_VOCABULARY",
      title: "Context clues and word choice",
      parentSkillId: "11000000-0000-4000-8000-000000000303",
      learningObjective:
        "Determine accurate academic and clinical vocabulary from sentence context.",
    },
    {
      id: "11000000-0000-4000-8000-000000000317",
      code: "ENGLISH.MORPHOLOGY_ROOTS",
      title: "Prefixes, suffixes, and Greek/Latin roots",
      parentSkillId: "11000000-0000-4000-8000-000000000303",
      learningObjective:
        "Analyze word parts and medical terminology roots to infer meaning.",
    },
    {
      id: "11000000-0000-4000-8000-000000000318",
      code: "ENGLISH.PRECISION_STYLE",
      title: "Parts of speech and syntactic precision",
      parentSkillId: "11000000-0000-4000-8000-000000000303",
      learningObjective:
        "Use accurate verb tenses, comparative forms, and grammatical word classes.",
    },
  ],
  prerequisites: [
    {
      skillId: "11000000-0000-4000-8000-000000000313",
      prerequisiteSkillId: "11000000-0000-4000-8000-000000000311",
      strength: 2,
      rationale:
        "Internal learning hypothesis: clause boundary recognition prevents run-ons and fragments.",
    },
  ],
};

export const TEAS7_SECTION_BLUEPRINTS: Record<
  TeasExamSection,
  TeasSectionSpecificationBlueprint
> = {
  READING: TEAS7_READING_SPEC,
  MATH: TEAS7_MATH_SPEC,
  SCIENCE: TEAS7_SCIENCE_SPEC,
  ENGLISH_LANGUAGE_USAGE: TEAS7_ENGLISH_SPEC,
};

export const FULL_TEAS7_MOCK_BLUEPRINT = [
  TEAS7_READING_SPEC,
  TEAS7_MATH_SPEC,
  TEAS7_SCIENCE_SPEC,
  TEAS7_ENGLISH_SPEC,
] as const;

export const FULL_TEAS7_TOTAL_QUESTIONS = FULL_TEAS7_MOCK_BLUEPRINT.reduce(
  (sum, spec) => sum + spec.totalQuestions,
  0,
);

export const FULL_TEAS7_DURATION_MINUTES = FULL_TEAS7_MOCK_BLUEPRINT.reduce(
  (sum, spec) => sum + spec.durationMinutes,
  0,
);
