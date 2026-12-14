import {
  direct,
  withGuidance,
  type Exercise,
  type TutorGuidanceOverride,
} from "./exercise";

const morphologyRows: readonly (readonly [
  topic: string,
  word: string,
  partFocus: string,
  correct: string,
  w1: string,
  w2: string,
  w3: string,
  explanation: string,
])[] = [
  [
    "cardiology terms",
    "bradycardia",
    "the prefix brady-",
    "abnormally slow heart rate",
    "rapid heart rate",
    "heart muscle inflammation",
    "absent heartbeat",
    "The prefix brady- means slow, and -cardia refers to the heart.",
  ],
  [
    "cardiology terms",
    "tachycardia",
    "the prefix tachy-",
    "abnormally rapid heart rate",
    "slow heart rate",
    "heart valve narrowing",
    "low blood pressure",
    "The prefix tachy- means fast or rapid.",
  ],
  [
    "renal terms",
    "nephritis",
    "the root nephr- and suffix -itis",
    "inflammation of the kidney",
    "surgical removal of the liver",
    "enlargement of the spleen",
    "study of nerves",
    "Nephr- refers to the kidney and -itis means inflammation.",
  ],
  [
    "hematology terms",
    "leukocyte",
    "the root leuk/o and suffix -cyte",
    "white blood cell",
    "red blood cell",
    "blood clot fragment",
    "iron-binding protein",
    "Leuk/o means white and -cyte means cell.",
  ],
  [
    "hematology terms",
    "erythrocyte",
    "the root erythr/o and suffix -cyte",
    "red blood cell",
    "white blood cell",
    "bone marrow tumor",
    "clotting enzyme",
    "Erythr/o means red and -cyte means cell.",
  ],
  [
    "gastric terms",
    "gastroscopy",
    "the root gastr/o and suffix -scopy",
    "visual examination of the stomach",
    "surgical removal of the stomach",
    "stomach pain",
    "liver enlargement",
    "Gastr/o means stomach and -scopy means visual examination using a scope.",
  ],
  [
    "neurology terms",
    "neuropathy",
    "the root neur/o and suffix -pathy",
    "disease or disorder of nerves",
    "surgical repair of bone",
    "inflammation of joints",
    "measurement of brain waves",
    "Neur/o refers to nerves and -pathy denotes disease.",
  ],
  [
    "respiratory terms",
    "dyspnea",
    "the prefix dys- and root -pnea",
    "difficult or labored breathing",
    "normal quiet breathing",
    "excessive coughing",
    "rapid heartbeat",
    "Dys- means difficult or painful and -pnea refers to breathing.",
  ],
  [
    "blood glucose terms",
    "hyperglycemia",
    "the prefix hyper- and root glyc-",
    "abnormally high blood sugar",
    "low blood sugar",
    "high blood calcium",
    "excess water retention",
    "Hyper- means excessive/above normal, glyc- means sugar, and -emia means blood condition.",
  ],
  [
    "blood glucose terms",
    "hypoglycemia",
    "the prefix hypo- and root glyc-",
    "abnormally low blood sugar",
    "high blood sugar",
    "low blood oxygen",
    "high body temperature",
    "Hypo- means below normal/deficient.",
  ],
  [
    "dermatology terms",
    "subcutaneous",
    "the prefix sub- and root cutane-",
    "beneath the skin",
    "on the skin surface",
    "between ribs",
    "within a vein",
    "Sub- means under or beneath and cutane- means skin.",
  ],
  [
    "vascular terms",
    "intravenous",
    "the prefix intra- and root ven-",
    "within a vein",
    "outside an artery",
    "beneath a muscle",
    "around the heart",
    "Intra- means within and ven- refers to a vein.",
  ],
  [
    "bone terms",
    "osteomalacia",
    "the root oste/o and suffix -malacia",
    "abnormal softening of bone",
    "hardening of arteries",
    "joint inflammation",
    "bone fracture repair",
    "Oste/o means bone and -malacia means abnormal softening.",
  ],
  [
    "muscle terms",
    "myalgia",
    "the root my/o and suffix -algia",
    "muscle pain",
    "muscle enlargement",
    "joint stiffness",
    "nerve numbness",
    "My/o means muscle and -algia means pain.",
  ],
  [
    "hepatic terms",
    "hepatomegaly",
    "the root hepat/o and suffix -megaly",
    "enlargement of the liver",
    "inflammation of the pancreas",
    "liver cell loss",
    "gallbladder stone",
    "Hepat/o refers to the liver and -megaly means enlargement.",
  ],
  [
    "surgical terms",
    "appendectomy",
    "the suffix -ectomy",
    "surgical removal of the appendix",
    "visual inspection of the colon",
    "inflammation of the appendix",
    "incision into the chest",
    "The suffix -ectomy means surgical excision or removal.",
  ],
  [
    "cardiac terms",
    "pericardium",
    "the prefix peri- and root cardi-",
    "membrane surrounding the heart",
    "inner lining of the stomach",
    "muscle layer inside a vessel",
    "valve between atria",
    "Peri- means around and cardi- refers to the heart.",
  ],
  [
    "airway terms",
    "bronchitis",
    "the root bronch- and suffix -itis",
    "inflammation of the bronchial tubes",
    "collapse of an alveolus",
    "removal of a lung lobe",
    "narrowing of the trachea",
    "Bronch- refers to bronchi and -itis denotes inflammation.",
  ],
  [
    "immune terms",
    "pathogen",
    "the root path/o and suffix -gen",
    "agent that produces disease",
    "cell that destroys bacteria",
    "protein that clots blood",
    "test that measures immunity",
    "Path/o means disease and -gen means producing or generating.",
  ],
  [
    "chemical terms",
    "hydrophilic",
    "the root hydr/o and suffix -philic",
    "having an affinity for water",
    "repelling water",
    "producing hydrogen gas",
    "lacking water",
    "Hydr/o means water and -philic means loving/attracted to.",
  ],
  [
    "chemical terms",
    "hydrophobic",
    "the root hydr/o and suffix -phobic",
    "repelling or avoiding water",
    "dissolving rapidly in water",
    "absorbing moisture",
    "containing oxygen",
    "Phobic means fearing or repelling.",
  ],
  [
    "cell terms",
    "cytology",
    "the root cyt/o and suffix -logy",
    "study of cells",
    "splitting of a nucleus",
    "loss of tissue mass",
    "cell death",
    "Cyt/o means cell and -logy means study of.",
  ],
  [
    "temperature terms",
    "hypothermia",
    "the prefix hypo- and root therm-",
    "abnormally low body temperature",
    "excessive fever",
    "low blood pressure",
    "rapid heat production",
    "Hypo- means below normal and therm- means heat/temperature.",
  ],
  [
    "cellular terms",
    "autolysis",
    "the prefix auto- and suffix -lysis",
    "self-destruction or breakdown of a cell",
    "rapid cell division",
    "transport across a membrane",
    "clumping of red cells",
    "Auto- means self and -lysis means breakdown or rupture.",
  ],
  [
    "vascular terms",
    "vasoconstriction",
    "the root vas/o and constriction",
    "narrowing of blood vessels",
    "widening of airways",
    "rupture of capillaries",
    "clotting of plasma",
    "Vas/o refers to a vessel and constriction means narrowing.",
  ],
  [
    "timing terms",
    "postoperative",
    "the prefix post-",
    "occurring after surgery",
    "occurring before surgery",
    "occurring during anesthesia",
    "unrelated to surgery",
    "The prefix post- means after or following.",
  ],
  [
    "timing terms",
    "preoperative",
    "the prefix pre-",
    "occurring before surgery",
    "occurring after discharge",
    "replacing surgery",
    "between two operations",
    "The prefix pre- means before.",
  ],
  [
    "directional terms",
    "intercostal",
    "the prefix inter- and root cost-",
    "located between the ribs",
    "inside the skull",
    "above the collarbone",
    "below the diaphragm",
    "Inter- means between and cost- refers to the ribs.",
  ],
];

const morphologyGuidanceOverrides: Record<string, TutorGuidanceOverride> = {
  hypoglycemia: {
    question:
      "Which segment names the substance involved, and which segment names the change?",
  },
  pathogen: {
    question:
      "Which segment tells you what the term refers to, and which ending tells you what the agent does?",
  },
  hydrophilic: {
    question:
      "What substance does hydr/o name, and what kind of relationship does -philic describe?",
  },
  hydrophobic: {
    question: "What does hydr/o name, and what does the suffix -phobic mean?",
  },
  cytology: {
    question:
      "What does the root cyt/o name, and what kind of term does the suffix -logy usually form?",
  },
  hypothermia: {
    question:
      "What does hypo- indicate relative to a normal level, and what does therm- refer to?",
  },
  autolysis: {
    question:
      "What does auto- mean, and what process does the ending -lysis indicate?",
  },
  postoperative: {
    question:
      "What does the prefix post- tell you about timing, and relative to which event?",
  },
  preoperative: {
    question:
      "Which part of preoperative tells you when the event happens relative to the operation?",
    hint: "Find the prefix that marks timing, then match its meaning to the choices.",
  },
};

export function morphologyExercises(): Exercise[] {
  return morphologyRows.map(
    ([topic, word, partFocus, correct, w1, w2, w3, explanation], index) => {
      let prompt: string;
      let excerpt: string;
      if (index === 0) {
        prompt = `Which definition matches ${word} when you start with ${partFocus}?`;
        excerpt = `A ${topic.replace(/ terms$/, "")} student reviewing |${word}| notes its root and prefix.`;
      } else if (index === 1) {
        prompt = `Which definition matches ${word} when you consider ${partFocus}?`;
        excerpt = `A ${topic.replace(/ terms$/, "")} student reviewing |${word}| notes its root and prefix.`;
      } else if (index < 14) {
        prompt = `Based on its word parts, what does the term ${word} mean?`;
        excerpt = `A clinical glossary defines the term |${word}|.`;
      } else {
        prompt = `In ${topic}, ${morphologyStem(word, partFocus, index).replace(/^([A-Z])/, (m) => m.toLowerCase())}`;
        excerpt =
          word === "hydrophobic"
            ? `A chemistry reference defines the term |${word}|.`
            : `A clinical glossary defines the term |${word}|.`;
      }
      const promptText =
        word === "hydrophobic"
          ? "Based on its word parts, what does the term hydrophobic mean?"
          : prompt;
      const item = direct(
        "wordParts",
        `${promptText}\n\n${excerpt}`,
        correct,
        explanation,
        [w1, wrongMeanings[index][0]],
        [w2, wrongMeanings[index][1]],
        [w3, wrongMeanings[index][2]],
      );
      const override = morphologyGuidanceOverrides[word];
      return override ? withGuidance(item, override) : item;
    },
  );
}

function morphologyStem(
  word: string,
  partFocus: string,
  index: number,
): string {
  switch (index % 4) {
    case 0:
      return `Which definition belongs beside ${word} if you start with ${partFocus}?`;
    case 1:
      return `What does ${word} describe when you consider ${partFocus}?`;
    case 2:
      return `Which plain-language meaning of ${word} follows from ${partFocus}?`;
    default:
      return `How would you translate ${word} using ${partFocus}?`;
  }
}

const wrongMeanings = [
  [
    "Tachy- would signal a rapid rate.",
    "Inflammation is marked by -itis.",
    "Brady- denotes slowness rather than absence.",
  ],
  [
    "Brady- would indicate a slow rate.",
    "The prefix refers to speed rather than narrowing.",
    "A pressure term would require a different root.",
  ],
  [
    "Hepat- and -ectomy indicate the liver and surgical removal.",
    "The ending -megaly expresses enlargement.",
    "The root neur- and ending -logy concern the study of nerves.",
  ],
  [
    "Erythr/o refers to red.",
    "A platelet is a cell fragment, whereas -cyte names a cell.",
    "The word parts identify a cell rather than an iron-binding molecule.",
  ],
  [
    "Leuk/o refers to white.",
    "Erythr/o and -cyte give a color and cell type.",
    "Nothing in the word parts indicates clot formation or an enzyme.",
  ],
  [
    "Gastrectomy uses the suffix for surgical removal.",
    "Gastralgia uses the suffix for pain.",
    "Hepatomegaly uses the root for liver and the suffix for enlargement.",
  ],
  [
    "Oste/o would refer to bone, and -plasty would indicate repair.",
    "Arthritis has the root for joint and the suffix for inflammation.",
    "The suffix -pathy indicates a disorder rather than a measurement.",
  ],
  [
    "Eu- would specify normal breathing.",
    "The root -pnea denotes breathing, and dys- specifies difficulty.",
    "A heart rate term would contain a cardiac root.",
  ],
  [
    "Hypo- would indicate a level below normal.",
    "The root glyc- means sugar rather than calcium.",
    "The blood condition in this term concerns sugar rather than fluid retention.",
  ],
  [
    "Hyper- would indicate a level above normal.",
    "Glyc- identifies sugar, whereas an oxygen term uses ox-.",
    "A body temperature term uses therm- rather than glyc-.",
  ],
  [
    "Epi- would locate something on or upon the skin.",
    "Intercostal describes a position between ribs.",
    "Intravenous describes a location within a vein.",
  ],
  [
    "Ven- refers to veins, and intra- specifies within.",
    "A muscle location would use my/o.",
    "Pericardial describes something around the heart.",
  ],
  [
    "Arteriosclerosis uses a root for arteries and an ending for hardening.",
    "Arthritis refers to joint inflammation.",
    "Malacia denotes softening rather than repair.",
  ],
  [
    "My/o does refer to muscle, but -megaly means enlargement.",
    "My/o refers to muscle rather than joints.",
    "-Algia denotes pain rather than numbness.",
  ],
  [
    "Hepat/o refers to the liver, not the pancreas; inflammation of the pancreas would use the root pancreat/o.",
    "The suffix -megaly signals size increase rather than cell loss.",
    "A root for bile or the gallbladder would be needed.",
  ],
  [
    "The suffix -scopy marks visual examination.",
    "Appendicitis uses -itis to mark inflammation.",
    "A thoracic incision has the chest root and the suffix -otomy.",
  ],
  [
    "Endo- would indicate an inner layer, and gastr- would identify the stomach.",
    "Peri- means around rather than inside.",
    "Cardi- identifies the heart broadly and the term describes a surrounding structure.",
  ],
  [
    "The word parts identify bronchial inflammation rather than collapse of an alveolus.",
    "The suffix -ectomy would signal removal.",
    "The root trache- identifies the trachea and -stenosis means narrowing.",
  ],
  [
    "The ending -gen describes a producer, in this case of disease.",
    "The root path/o refers to disease rather than the clotting process.",
    "The word parts describe a cause of illness rather than a test.",
  ],
  [
    "The ending -phobic would indicate water repulsion.",
    "Hydr/o means water, and -philic indicates affinity.",
    "The ending describes affinity rather than a substance's water content.",
  ],
  [
    "The ending -philic would describe an affinity for water.",
    "Hydr/o indicates water, but -phobic suggests repulsion.",
    "The stem identifies water rather than oxygen content.",
  ],
  [
    "The suffix -logy names a field of study.",
    "Loss of tissue mass describes atrophy.",
    "A term for cell death would use a different ending, such as -necrosis.",
  ],
  [
    "Hyper- would indicate a temperature above normal.",
    "Therm- concerns temperature rather than blood pressure.",
    "Hypo- indicates a low level rather than rapid production.",
  ],
  [
    "Rapid division is a different process; cytokinesis (cyto- cell + -kinesis movement) names the splitting of cytoplasm, and the suffix -lysis does not mean division.",
    "The ending -lysis denotes breakdown rather than transport.",
    "Clumping and breakdown are distinct processes, and -lysis names breakdown.",
  ],
  [
    "Vas/o identifies vessels, and constriction is narrowing.",
    "Constriction names narrowing and supplies no idea of rupture.",
    "The term describes vessel width rather than the clotting of plasma.",
  ],
  [
    "Pre- would indicate before surgery.",
    "Intra- would indicate during a procedure.",
    "The retained root identifies the operation as the reference event.",
  ],
  [
    "Post- would place the event after surgery.",
    "The prefix expresses timing rather than substitution.",
    "Inter- would suggest a position between events.",
  ],
  [
    "Intra- would express within, and cran- would identify the skull.",
    "Cost- identifies ribs, and supra- would indicate above.",
    "The root indicates ribs, and sub- would indicate below.",
  ],
] as const;

export const morphologyExercisesExtension = [
  withGuidance(
    direct(
      "wordParts",
      "A movement glossary uses kinesia for motion. What does the prefix suggest about bradykinesia?\n\nMovement term |bradykinesia| in the glossary.",
      "slowness of movement",
      "Brady- means slow, so bradykinesia describes slow movement.",
      ["absence of movement", "A- would indicate absence."],
      ["excessive movement", "Hyper- would indicate an excess."],
      [
        "pain during movement",
        "The term does not use a part such as -algia to specify pain.",
      ],
    ),
    {
      question:
        "Which segment of bradykinesia names the motion, and which segment describes how fast it occurs?",
      hint: "Translate the prefix and the root separately, then combine the meanings.",
    },
  ),
  withGuidance(
    direct(
      "wordParts",
      "Which phrase translates the highlighted term if -pnea means breathing?\n\nRespiratory term |eupnea| in the glossary.",
      "normal breathing",
      "Eu- means normal or good, yielding normal breathing.",
      ["difficult breathing", "The prefix dys- indicates difficulty."],
      ["rapid breathing", "The prefix tachy- identifies a rapid rate."],
      ["absent breathing", "The prefix a- marks absence."],
    ),
    {
      question:
        "Which segment of eupnea names the function, and which segment describes its quality?",
      hint: "Translate the prefix first, then combine it with the root.",
    },
  ),
  direct(
    "suffix",
    "Which meaning does the suffix -otomy add to trachea in tracheotomy?\n\nSurgical term |tracheotomy| in the clinical glossary.",
    "an incision into the trachea",
    "-Otomy means cutting into a structure.",
    ["removal of the trachea", "-Ectomy means surgical removal."],
    ["visual examination of the trachea", "-Scopy denotes visual examination."],
    ["inflammation of the trachea", "-Itis denotes inflammation."],
  ),
  direct(
    "combineParts",
    "Which pair, listed in order as (creating a colon opening, removing part of the colon), matches these definitions?\n\nGlossary comparison of a |surgical opening| and a surgical removal involving the colon.",
    "colostomy and colectomy",
    "Colostomy creates an opening, and colectomy removes part or all of the colon.",
    [
      "colectomy and colostomy",
      "The suffixes identify removal and opening in the reverse order.",
    ],
    [
      "colotomy and colonoscopy",
      "The endings indicate incision and visual examination.",
    ],
    [
      "colonoscopy and colotomy",
      "The endings indicate visual examination and incision.",
    ],
  ),
  direct(
    "wordParts",
    "What does the ending in thrombocytopenia say about the platelet count?\n\nBlood count entry |thrombocytopenia| in the glossary.",
    "The platelet count is low.",
    "-Penia means a deficiency or abnormally low count, and thrombocytes are platelets.",
    [
      "The platelet count is high.",
      "The ending signals a deficiency rather than an excess.",
    ],
    [
      "The platelet count varies daily.",
      "Nothing in the suffix specifies fluctuations over time.",
    ],
    [
      "The platelet count is unknown.",
      "The word names a low count rather than a missing measurement.",
    ],
  ),
  direct(
    "combineParts",
    "Choose the two terms that mean around the kidney and within the kidney, respectively.\n\nLocation gloss for |around the kidney| followed by within the kidney.",
    "perirenal and intrarenal",
    "Peri- indicates around, intra- indicates within, and renal refers to the kidney.",
    [
      "intrarenal and perirenal",
      "These prefixes describe the two locations in reverse order.",
    ],
    [
      "perihepatic and intrahepatic",
      "The prefixes have the right order, but hepatic names the liver.",
    ],
    ["subrenal and interrenal", "Sub- means below and inter- means between."],
  ),
  direct(
    "wordParts",
    "Which definition shows how trans- works in transdermal?\n\nA term of location or direction, |transdermal|, appears in the glossary.",
    "passing through the skin",
    "Trans- means across or through, and dermal concerns the skin.",
    ["lying beneath the skin", "Sub- would express beneath."],
    [
      "located between skin layers",
      "Inter- describes a position between structures.",
    ],
    ["surrounding the skin", "Peri- describes a surrounding position."],
  ),
  direct(
    "combineParts",
    "Which term matches inflammation of both bone and its marrow?\n\nThe glossary pairs |oste/o and myel/o| with a suffix denoting inflammation.",
    "osteomyelitis",
    "Oste/o means bone, myel/o here means marrow, and -itis means inflammation.",
    [
      "osteomalacia",
      "Oste/o refers to bone, but -malacia indicates softening.",
    ],
    [
      "myelopathy",
      "Myelopathy usually refers to a spinal cord disorder and lacks the bone root.",
    ],
    [
      "osteoarthropathy",
      "Arthr/o indicates joints, and -pathy denotes a disorder generally.",
    ],
  ),
  direct(
    "wordParts",
    "Endocardium appears next to pericardium in a glossary of heart structures. Which phrase translates endocardium literally?\n\nThe term |endocardium| appears next to pericardium.",
    "the lining inside the heart",
    "Endo- means within, and cardi- refers to the heart.",
    [
      "the covering around the heart",
      "Peri- indicates a surrounding position.",
    ],
    [
      "the muscular layer of the heart",
      "My/o indicates muscle, as in myocardium.",
    ],
    [
      "the lining inside a lung",
      "Cardi- names the heart, whereas pneumon- refers to the lung.",
    ],
  ),
  direct(
    "suffix",
    "The root identifies a joint. Which meaning does the suffix give arthropathy?\n\nMusculoskeletal term |arthropathy| in the glossary.",
    "a joint disorder",
    "-Pathy denotes a disease or disorder.",
    ["a surgical joint repair", "-Plasty denotes surgical repair."],
    ["a joint incision", "-Otomy denotes an incision."],
    ["a visual joint examination", "-Scopy denotes examination with a scope."],
  ),
  direct(
    "wordParts",
    "What does the suffix -megaly tell the reader about the spleen in splenomegaly?\n\nAbdominal term |splenomegaly| in the glossary.",
    "The spleen is enlarged.",
    "-Megaly denotes enlargement.",
    ["The spleen is inflamed.", "-Itis marks inflammation."],
    ["The spleen is absent.", "A- would indicate absence."],
    [
      "The spleen is displaced.",
      "The suffix refers to size rather than position.",
    ],
  ),
  direct(
    "combineParts",
    "Which term is built from a prefix meaning below normal, the root for calcium, and a suffix for a blood condition?\n\nA laboratory report notes an abnormally |low calcium level in the blood|.",
    "hypocalcemia",
    "Hypo- means below normal, calc- refers to calcium, and -emia denotes a blood condition.",
    ["hypercalcemia", "Hyper- would indicate excess calcium."],
    ["hypoglycemia", "Glyc- indicates sugar rather than calcium."],
    ["hypokalemia", "Kal- refers to potassium rather than calcium."],
  ),
  direct(
    "wordParts",
    "What two meanings combine in pneumonectomy?\n\nProcedure term |pneumonectomy| in the glossary.",
    "surgical removal of a lung",
    "Pneumon- names a lung and -ectomy denotes removal.",
    ["surgical opening into a lung", "-Otomy would indicate incision."],
    ["examination of a lung", "-Scopy would indicate visual examination."],
    ["inflammation of a lung", "-Itis would indicate inflammation."],
  ),
  direct(
    "wordParts",
    "Translate hemolysis by combining the meanings of its root and suffix.\n\nLaboratory term |hemolysis| in the glossary.",
    "breakdown of red blood cells",
    "Hemo- refers to blood and -lysis refers to breaking down, yielding destruction of red blood cells.",
    [
      "formation of red blood cells",
      "The suffix indicates breakdown rather than formation.",
    ],
    ["excess of red blood cells", "The ending does not indicate excess cells."],
    [
      "clumping of red blood cells",
      "Clumping describes aggregation rather than breakdown.",
    ],
  ),
  direct(
    "suffix",
    "In scoliosis, the ending -osis identifies what kind of meaning?\n\nIn the word |scoliosis|, scoli- means crooked or bent.",
    "a condition or process",
    "-Osis denotes a condition or process, here referring to a curvature condition.",
    ["a surgical incision", "-Otomy is used for an incision."],
    ["a surgical removal", "-Ectomy is used for excision or removal."],
    ["a field of study", "-Logy means study of a subject."],
  ),
];
