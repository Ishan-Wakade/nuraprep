import type {
  MathVerificationSpec,
  QuestionContent,
  QuestionStimulus,
  RpnExpression,
} from "@/lib/questions/contracts";

const skills = {
  circulatory: "SCIENCE.CARDIOVASCULAR_RESPIRATORY",
  digestive: "SCIENCE.DIGESTIVE_RENAL",
  nervous: "SCIENCE.NERVOUS_ENDOCRINE",
  immune: "SCIENCE.IMMUNE_MUSCULOSKELETAL",
  cell: "SCIENCE.CELL_BIOLOGY",
  genetics: "SCIENCE.GENETICS_HEREDITY",
  macro: "SCIENCE.MICROBIOLOGY_MACROMOLECULES",
  atomic: "SCIENCE.ATOMIC_PERIODIC",
  reaction: "SCIENCE.REACTIONS_STOICHIOMETRY",
  solution: "SCIENCE.SOLUTIONS_PH",
  design: "SCIENCE.EXPERIMENTAL_DESIGN",
  data: "SCIENCE.SCIENTIFIC_DATA",
} as const;

type Skill = keyof typeof skills;
type Figure = Extract<QuestionStimulus, { type: "diagram_figure" }>;
type ScienceVariant = {
  slug: string;
  skillCode: (typeof skills)[Skill];
  content: QuestionContent;
  verificationSpec?: MathVerificationSpec;
};

function figure(
  kind: Figure["kind"],
  title: string,
  accessibleDescription: string,
  labels: string[],
  facts?: [key: string, value: string][],
): Figure {
  return {
    type: "diagram_figure",
    kind,
    title,
    accessibleDescription,
    labels: labels.map((label, index) => ({
      id: `label-${index + 1}`,
      text: label,
    })),
    ...(facts && { rows: facts.map(([key, value]) => ({ key, value })) }),
  };
}

function table(
  caption: string,
  columns: string[],
  rows: (string | number)[][],
): QuestionStimulus {
  return {
    type: "table",
    caption,
    columns,
    rows: rows.map((row) => row.map(String)),
  };
}

type Concept = [
  key: string,
  skill: Skill,
  prompt: string,
  answer: string,
  explanation: string,
  distractors: [[string, string], [string, string], [string, string]],
  stimulus?: QuestionStimulus,
];

const concepts: Concept[] = [
  [
    "pulmonary-loop",
    "circulatory",
    "In the partial blood-flow diagram, which vessel carries blood through the gap between the right ventricle and the lungs?",
    "Pulmonary artery",
    "The right ventricle ejects blood through the pulmonary trunk into the pulmonary arteries, which carry blood to the lungs.",
    [
      [
        "Pulmonary vein",
        "Pulmonary veins return blood from the lungs to the left atrium.",
      ],
      [
        "Aorta",
        "The aorta receives blood from the left ventricle for systemic circulation.",
      ],
      [
        "Superior vena cava",
        "The superior vena cava returns systemic blood to the right atrium.",
      ],
    ],
    figure(
      "anatomy",
      "Pulmonary circuit",
      "The arrow starts at the right ventricle, passes through an unnamed vessel, and ends at lung capillaries.",
      ["Right ventricle", "Unnamed vessel", "Lung capillaries"],
    ),
  ],
  [
    "alveolar-gradient",
    "circulatory",
    "Alveolar air has a higher oxygen partial pressure than the venous blood entering adjacent lung capillaries. How does oxygen cross into the blood?",
    "By diffusion down its partial-pressure gradient",
    "Oxygen moves across the thin alveolar and capillary walls from higher to lower oxygen partial pressure.",
    [
      [
        "By ATP-driven pumping across the airway",
        "Gas exchange across the alveolar membrane is passive.",
      ],
      [
        "With the outward flow of carbon dioxide",
        "Each gas diffuses according to its own partial-pressure gradient.",
      ],
      [
        "By osmosis through water channels",
        "Osmosis describes movement of water.",
      ],
    ],
  ],
  [
    "heart-pacemaker",
    "circulatory",
    "An animation traces an electrical impulse from the upper right atrium through the atrial walls toward the atrioventricular junction. Which structure normally starts this impulse?",
    "Sinoatrial node",
    "The sinoatrial node in the right atrium normally initiates each heartbeat.",
    [
      [
        "Atrioventricular node",
        "The atrioventricular node receives and delays the impulse before it passes to the ventricles.",
      ],
      [
        "Bundle branches",
        "Bundle branches carry the impulse within the ventricles.",
      ],
      [
        "Mitral valve",
        "The mitral valve directs blood flow between the left atrium and left ventricle.",
      ],
    ],
  ],
  [
    "inspiration-pressure",
    "circulatory",
    "At the start of a quiet inhalation, the diaphragm contracts and moves downward. What immediate change draws air into the lungs?",
    "Pressure inside the lungs falls below atmospheric pressure.",
    "The expanded thoracic cavity increases lung volume. Air flows inward when lung pressure drops below atmospheric pressure.",
    [
      [
        "Pressure inside the lungs rises above atmospheric pressure.",
        "Higher lung pressure drives air out during exhalation.",
      ],
      [
        "Oxygen binds to hemoglobin in the upper airways.",
        "Hemoglobin binds oxygen in capillary blood after ventilation brings air to the alveoli.",
      ],
      [
        "Pleural fluid is pumped into the alveoli.",
        "Pleural fluid lies outside the lungs and lubricates movement of the pleural surfaces.",
      ],
    ],
  ],
  [
    "ventilation-carbon-dioxide",
    "circulatory",
    "In a physiology model, carbon dioxide in the blood rises while oxygen remains steady. Which response helps return carbon dioxide toward its original level?",
    "Increased ventilation",
    "A rise in carbon dioxide increases the respiratory drive. Breathing faster or more deeply can remove more carbon dioxide.",
    [
      [
        "Decreased ventilation",
        "Slower or shallower breathing tends to retain carbon dioxide.",
      ],
      [
        "Closure of all lung capillaries",
        "Gas exchange requires blood to pass through the lung capillaries.",
      ],
      [
        "Reversal of flow through the aorta",
        "The response relies on breathing and the normal direction of circulation.",
      ],
    ],
  ],
  [
    "villi-exchange",
    "digestive",
    "The intestinal model compares a flat lining with one covered in villi. How do villi improve nutrient absorption?",
    "They increase the surface area in contact with intestinal contents.",
    "Villi project from the small intestinal wall, creating a larger surface where digested nutrients can be absorbed.",
    [
      [
        "They reduce contact with digested material.",
        "The projections increase contact between the epithelium and intestinal contents.",
      ],
      [
        "They replace stomach acid in protein digestion.",
        "Villi primarily support absorption in the small intestine.",
      ],
      [
        "They block capillaries from taking up sugars.",
        "Capillaries within villi receive absorbed sugars.",
      ],
    ],
    figure(
      "anatomy",
      "Intestinal lining profiles",
      "The flat profile is a straight line. The other profile has repeated fingerlike projections containing capillaries.",
      ["Flat profile", "Villus", "Capillary"],
    ),
  ],
  [
    "bile-droplets",
    "digestive",
    "A classroom drawing shows one large fat globule before bile enters the small intestine and many small droplets afterward. How does the change help a digestive enzyme?",
    "It gives lipase more fat surface to act on.",
    "Bile disperses large globules into smaller droplets. Lipase can act at more of the fat-water interface.",
    [
      [
        "It supplies pepsin for cleaving fats.",
        "Pepsin digests proteins in the stomach.",
      ],
      [
        "It joins absorbed fatty acids into a starch molecule.",
        "Starch is a carbohydrate made of glucose units.",
      ],
      [
        "It moves fat digestion into the colon.",
        "Most fat digestion occurs in the small intestine.",
      ],
    ],
  ],
  [
    "nephron-filtration",
    "digestive",
    "In a nephron model, which component of healthy blood is small enough to enter the filtrate at the glomerulus?",
    "Glucose",
    "Glucose readily enters the filtrate and is normally reabsorbed later along the nephron.",
    [
      [
        "Red blood cells",
        "The filtration barrier retains red blood cells in the circulation.",
      ],
      ["Platelets", "The barrier retains platelets in the circulation."],
      [
        "Most plasma albumin",
        "The barrier restricts large plasma proteins such as albumin.",
      ],
    ],
    figure(
      "anatomy",
      "Glomerular filtration",
      "A capillary tuft sits inside a cup-shaped capsule. Arrows point from glomerular blood across the filter toward the capsule.",
      ["Capillary tuft", "Filtration barrier", "Capsule"],
    ),
  ],
  [
    "collecting-duct-water",
    "digestive",
    "A model collecting duct becomes more permeable to water while the surrounding kidney tissue remains more concentrated than the fluid inside. What happens to the amount of water remaining in the duct?",
    "It decreases.",
    "Water moves by osmosis into the more concentrated surrounding tissue, leaving less water in the duct.",
    [
      [
        "It increases.",
        "The stated osmotic gradient favors water movement out of the duct.",
      ],
      [
        "It stays unchanged because only sodium can cross.",
        "The prompt specifies that the duct membrane has become more permeable to water.",
      ],
      [
        "It stays unchanged because water requires ATP to cross.",
        "Osmosis is passive.",
      ],
    ],
  ],
  [
    "pancreatic-bicarbonate",
    "digestive",
    "When acidic stomach contents reach the duodenum, which pancreatic secretion helps raise their pH?",
    "Bicarbonate",
    "Bicarbonate consumes hydrogen ions and helps neutralize incoming stomach acid.",
    [
      ["Hydrochloric acid", "Hydrochloric acid would lower pH further."],
      ["Pepsin", "Pepsin is a stomach enzyme that cleaves proteins."],
      ["Glycogen", "Glycogen stores glucose and does not neutralize the acid."],
    ],
  ],
  [
    "neuron-depolarization",
    "nervous",
    "The neuron model highlights the rising phase of an action potential. Which ion movement causes the rapid depolarization at that point?",
    "Sodium ions enter the neuron.",
    "Opening voltage-gated sodium channels allows positively charged sodium ions to enter, making the inside less negative.",
    [
      [
        "Potassium ions leave the neuron.",
        "Potassium efflux mainly contributes to repolarization.",
      ],
      [
        "Chloride ions enter through inhibitory channels.",
        "Chloride entry generally opposes depolarization.",
      ],
      [
        "The sodium-potassium pump pauses.",
        "Rapid depolarization results from sodium channel opening.",
      ],
    ],
    figure(
      "anatomy",
      "Action potential stages",
      "A membrane-voltage trace rises sharply from baseline, falls, then passes briefly below baseline.",
      ["Baseline", "Highlighted rising phase", "Falling phase"],
    ),
  ],
  [
    "autonomic-rest",
    "nervous",
    "After a startle passes, a person's heart rate settles back toward its resting level. Which autonomic activity directly slows the sinoatrial node?",
    "Increased parasympathetic input",
    "Parasympathetic input carried by the vagus nerve slows pacemaker firing.",
    [
      [
        "Increased sympathetic input",
        "Sympathetic input generally increases the heart rate.",
      ],
      [
        "Somatic motor signaling to the quadriceps",
        "Somatic motor neurons innervate skeletal muscle.",
      ],
      [
        "Sensory signaling from the retina",
        "The retina supplies visual input and does not directly slow the pacemaker.",
      ],
    ],
  ],
  [
    "thyroid-feedback",
    "nervous",
    "In a feedback model, circulating thyroid hormone rises above its usual level. How does a working negative-feedback loop change pituitary output?",
    "The pituitary releases less thyroid-stimulating hormone.",
    "Higher thyroid hormone levels reduce thyroid-stimulating hormone release, reducing the stimulus to the thyroid.",
    [
      [
        "The pituitary releases more thyroid-stimulating hormone.",
        "Increasing the stimulus would reinforce the rise.",
      ],
      [
        "The pituitary starts releasing thyroid hormone itself.",
        "The thyroid gland produces circulating thyroid hormone.",
      ],
      [
        "The pituitary replaces thyroid-stimulating hormone with insulin.",
        "Insulin is released by beta cells in the pancreas.",
      ],
    ],
  ],
  [
    "synapse-release",
    "nervous",
    "A nerve impulse reaches a chemical synapse. What normally bridges the gap between the transmitting cell and its target?",
    "A neurotransmitter released into the synaptic cleft",
    "Neurotransmitter molecules cross the cleft and bind receptors on the receiving cell.",
    [
      [
        "A continuous strand of cytoplasm",
        "Separate cell membranes border a chemical synaptic cleft.",
      ],
      [
        "A red blood cell carrying the impulse",
        "Nerve signals cross chemical synapses without red blood cells.",
      ],
      [
        "A strand of DNA leaving the presynaptic nucleus",
        "Chemical synapses transmit signals using released neurotransmitters.",
      ],
    ],
  ],
  [
    "myelin-gaps",
    "nervous",
    "A drawing marks bare gaps along a myelinated axon. At which locations is the action potential regenerated as it travels along the axon?",
    "At the nodes of Ranvier",
    "Voltage-gated ion channels concentrated at nodes regenerate the impulse between insulated segments.",
    [
      [
        "Only at the axon terminals",
        "The impulse must be regenerated along the axon to reach the terminals.",
      ],
      [
        "Evenly under every layer of myelin",
        "The insulation enables passive current spread between nodes.",
      ],
      [
        "At the tips of neighboring dendrites",
        "Conduction along this axon occurs in its own membrane.",
      ],
    ],
  ],
  [
    "skin-barrier",
    "immune",
    "An epithelial diagram contrasts intact skin with a shallow break. Which innate defense is immediately reduced at the break?",
    "A continuous physical barrier",
    "An unbroken outer skin layer helps keep microorganisms out. A break creates an opening.",
    [
      [
        "Antibody memory against a previous antigen",
        "Antibody memory belongs to the adaptive immune system.",
      ],
      [
        "Oxygen delivery by hemoglobin",
        "Oxygen transport is a circulatory function.",
      ],
      [
        "Tendon attachment to bone",
        "A skin break does not explain the loss of a tendon attachment.",
      ],
    ],
  ],
  [
    "tendon-versus-ligament",
    "immune",
    "During elbow flexion in the diagram, the biceps pulls on the radius through a cordlike structure. What type of structure is labeled X?",
    "Tendon",
    "A tendon transmits force from muscle to bone.",
    [
      ["Ligament", "Ligaments generally connect bone to bone at joints."],
      [
        "Articular cartilage",
        "Articular cartilage covers and cushions the surfaces of bones at joints.",
      ],
      [
        "Sensory nerve",
        "A sensory nerve carries information rather than transmitting a muscle's pulling force.",
      ],
    ],
    figure(
      "anatomy",
      "Elbow flexion model",
      "The label X follows a cord from the lower end of the biceps muscle to the radius just below the elbow.",
      ["Biceps", "X", "Radius"],
    ),
  ],
  [
    "sarcomere-filaments",
    "immune",
    "When a sarcomere shortens, the thin and thick filaments overlap more. What happens to the lengths of the filaments themselves?",
    "They stay essentially the same.",
    "Cross-bridge cycling slides actin past myosin, changing overlap and shortening the sarcomere.",
    [
      [
        "Both shorten in direct proportion to the sarcomere.",
        "Sarcomere shortening reflects sliding between the filaments.",
      ],
      [
        "The thin filament length doubles.",
        "Contraction does not require adding actin subunits to lengthen the filament.",
      ],
      [
        "The thick filaments dissolve.",
        "Myosin filaments remain assembled and pull on thin filaments during contraction.",
      ],
    ],
  ],
  [
    "immune-memory",
    "immune",
    "A teaching graph shows a faster antibody response after a second encounter with the same antigen. Which cells account for this difference?",
    "Memory B cells",
    "Memory B cells formed during the first encounter can respond rapidly and give rise to antibody-secreting cells on re-exposure.",
    [
      ["Red blood cells", "Red blood cells transport respiratory gases."],
      ["Skeletal muscle fibers", "Skeletal muscle cells generate movement."],
      [
        "Keratinized surface cells",
        "Keratinized skin cells form a physical barrier without antigen-specific memory.",
      ],
    ],
  ],
  [
    "repair-platelets",
    "immune",
    "A diagram shows a small break in a blood vessel. Which cell fragments adhere at the site and help form the initial plug?",
    "Platelets",
    "Platelets adhere and aggregate at vessel injury sites during early clot formation.",
    [
      [
        "Red blood cells",
        "Red cells can become trapped in a clot, but platelets form the initial plug.",
      ],
      ["Motor neurons", "Motor neurons carry signals to muscles."],
      [
        "Memory B cells",
        "Memory B cells mediate a rapid response to previously encountered antigens.",
      ],
    ],
  ],
  [
    "protein-export",
    "cell",
    "A cell tracking study shows a labeled secretory protein leaving the rough endoplasmic reticulum. Which organelle does it typically enter for further processing and sorting?",
    "Golgi apparatus",
    "Vesicles carry proteins from the endoplasmic reticulum to the Golgi apparatus for processing and sorting.",
    [
      [
        "Mitochondrion",
        "Mitochondria support ATP production and do not sort secretory proteins.",
      ],
      [
        "Nucleolus",
        "The nucleolus participates in assembling ribosomal subunits.",
      ],
      ["Centrosome", "The centrosome organizes microtubules."],
    ],
    figure(
      "biology_process",
      "Intracellular vesicle route",
      "An arrow from the rough endoplasmic reticulum points to a stack of membrane-bound sacs before a final arrow reaches the membrane.",
      ["Rough endoplasmic reticulum", "Unlabeled stack", "Plasma membrane"],
    ),
  ],
  [
    "membrane-pump",
    "cell",
    "A membrane protein moves an ion from a lower concentration to a higher concentration and splits ATP in the process. Which transport mechanism is shown?",
    "Primary active transport",
    "The pump directly uses energy from ATP to move the ion against its concentration gradient.",
    [
      [
        "Simple diffusion",
        "Simple diffusion moves particles down a gradient without a transport protein.",
      ],
      [
        "Facilitated diffusion",
        "Facilitated diffusion uses a protein but proceeds down the relevant gradient.",
      ],
      ["Osmosis", "Osmosis is the passive movement of water."],
    ],
  ],
  [
    "meiosis-homologs",
    "cell",
    "In the division figure, homologous chromosomes separate, but the sister chromatids of each chromosome stay together. Which stage is represented?",
    "Anaphase I of meiosis",
    "Homologous chromosomes move to opposite poles in meiosis I. Sister chromatids separate in meiosis II.",
    [
      ["Anaphase of mitosis", "Mitosis separates sister chromatids."],
      ["Anaphase II of meiosis", "Anaphase II separates sister chromatids."],
      [
        "Metaphase I of meiosis",
        "Homologous pairs align at the equator during metaphase I.",
      ],
    ],
    figure(
      "biology_process",
      "Chromosome movement",
      "Two still-duplicated chromosomes move apart. Each moving chromosome has both sister chromatids attached.",
      [
        "Left-moving chromosome",
        "Right-moving homolog",
        "Paired sister chromatids",
      ],
    ),
  ],
  [
    "red-cell-osmosis",
    "cell",
    "A red blood cell is placed in a solution with fewer dissolved nonpenetrating solute particles per liter than its cytoplasm. What is the initial net movement of water?",
    "Into the cell",
    "Water initially moves toward the higher concentration of nonpenetrating solute, which is inside the cell.",
    [
      [
        "Out of the cell",
        "Net outward water movement occurs when the outside has a higher concentration of nonpenetrating solute.",
      ],
      [
        "Along the wall of the container only",
        "Water crosses the cell membrane in response to the osmotic gradient.",
      ],
      [
        "No movement in either direction",
        "Water can move in both directions. The gradient makes the initial net movement inward.",
      ],
    ],
  ],
  [
    "lysosome-cargo",
    "cell",
    "An aging organelle is enclosed by a membrane and delivered to a compartment filled with acid-active digestive enzymes. Which compartment receives it?",
    "Lysosome",
    "Lysosomes contain enzymes that digest cellular components in an acidic environment.",
    [
      [
        "Ribosome",
        "Ribosomes assemble proteins from messenger RNA instructions.",
      ],
      ["Nucleolus", "The nucleolus forms ribosomal subunits."],
      [
        "Centriolar barrel",
        "Centrioles help organize the microtubule network and lack an acidic digestive interior.",
      ],
    ],
  ],
  [
    "transcription-product",
    "genetics",
    "A gene-expression diagram shows a DNA segment serving as a template for a new single-stranded molecule. Which molecule directly carries the coding message from this step to a ribosome after processing?",
    "Messenger RNA",
    "Transcription produces an RNA copy. Processed messenger RNA delivers the coding sequence to ribosomes for translation.",
    [
      [
        "Transfer RNA",
        "Transfer RNAs carry amino acids and read codons during translation.",
      ],
      [
        "A second double-stranded DNA molecule",
        "A DNA copy results from replication.",
      ],
      ["A polypeptide", "Ribosomes build polypeptides during translation."],
    ],
    figure(
      "biology_process",
      "From gene to product",
      "The DNA strand points to an unlabeled transcript. The transcript leads to a ribosome where a chain of amino acids forms.",
      ["DNA template", "Transcript", "Ribosome", "Amino acid chain"],
    ),
  ],
  [
    "a-to-u",
    "genetics",
    "During transcription of a DNA template, which RNA base is added opposite a template adenine?",
    "Uracil",
    "RNA uses uracil as the complementary base for adenine.",
    [
      ["Thymine", "Thymine pairs with adenine in double-stranded DNA."],
      ["Cytosine", "Cytosine pairs with guanine."],
      ["Guanine", "Guanine pairs with cytosine."],
    ],
  ],
  [
    "heterozygote-alleles",
    "genetics",
    "A diploid pea plant has genotype Tt for one gene. What does the genotype indicate about its two alleles at that locus?",
    "The alleles are different.",
    "A heterozygote carries two different alleles of the same gene, represented here by T and t.",
    [
      [
        "Both alleles are dominant.",
        "The lowercase t represents the recessive allele in this notation.",
      ],
      [
        "Both alleles are recessive.",
        "The uppercase T represents the dominant allele in this notation.",
      ],
      [
        "The letters describe two unrelated genes.",
        "The shared letter identifies two alleles of the same gene.",
      ],
    ],
  ],
  [
    "enzyme-unit",
    "macro",
    "A molecular model shows amino acids joined in a chain and folded around a pocket that binds a substrate. Which class of macromolecule is shown?",
    "Protein",
    "A chain of amino acids forms a polypeptide. Many enzymes are folded proteins whose shape creates a binding site.",
    [
      ["Carbohydrate", "Polysaccharides are chains of monosaccharides."],
      ["Nucleic acid", "DNA and RNA are polymers of nucleotides."],
      [
        "Neutral lipid",
        "Triglycerides consist of a glycerol backbone linked to three fatty acids.",
      ],
    ],
    figure(
      "biology_process",
      "Folded molecular chain",
      "Individual amino acids form a chain. The folded chain has a pocket large enough to fit the substrate.",
      ["Amino acid", "Folded chain", "Substrate pocket"],
    ),
  ],
  [
    "plant-storage",
    "macro",
    "A cell diagram marks granules of a plant's carbohydrate storage polymer. Which substance should the label name?",
    "Starch",
    "Plants store glucose in starch granules.",
    [
      [
        "Cellulose",
        "Cellulose provides structural support in plant cell walls.",
      ],
      [
        "Glycogen",
        "Animals and fungi use glycogen as their main glucose storage polymer.",
      ],
      ["Phospholipid", "Phospholipids are major components of membranes."],
    ],
  ],
  [
    "phospholipid-orientation",
    "macro",
    "Which arrangement of phospholipids is expected at the center of a membrane bilayer between two watery environments?",
    "Hydrophobic tails point toward one another.",
    "The tails face away from water, while the hydrophilic heads face the watery environments.",
    [
      [
        "Hydrophilic heads point inward away from water.",
        "Hydrophilic heads interact with water at both surfaces.",
      ],
      [
        "Every tail points toward extracellular fluid.",
        "This would expose hydrophobic tails to water.",
      ],
      [
        "Pairs of phospholipids form a DNA ladder.",
        "Nucleotides form a DNA ladder. Phospholipids assemble into a bilayer.",
      ],
    ],
  ],
  [
    "chitin-wall",
    "macro",
    "In a comparison chart of cell walls, which organism belongs in the row for a eukaryote whose wall includes chitin?",
    "A yeast cell",
    "Yeasts are fungi, and chitin is a component of fungal cell walls.",
    [
      ["A human cheek cell", "Human cells lack cell walls."],
      [
        "A grass leaf cell",
        "Plant walls are primarily composed of cellulose along with other polysaccharides.",
      ],
      [
        "A typical bacterial cell",
        "Typical bacterial cell walls contain peptidoglycan.",
      ],
    ],
  ],
  [
    "ribose-category",
    "macro",
    "A student models a nucleotide with phosphate, a base, and ribose. To which class does the ribose component belong?",
    "Carbohydrates",
    "Ribose is a five-carbon monosaccharide that forms part of RNA nucleotides.",
    [
      ["Proteins", "Proteins consist of one or more chains of amino acids."],
      [
        "Lipids",
        "Ribose is a sugar and lacks the long hydrophobic regions typical of many lipids.",
      ],
      [
        "Nucleic acids",
        "RNA contains ribose, but the individual ribose component is a monosaccharide.",
      ],
    ],
  ],
  [
    "bacterial-nucleoid",
    "macro",
    "A schematic shows circular DNA concentrated in a cell region without a nuclear membrane. What type of cell fits this feature?",
    "Bacterial cell",
    "A bacterial chromosome occupies a nucleoid region rather than a membrane-enclosed nucleus.",
    [
      [
        "Fungal cell",
        "Fungi are eukaryotes, with nuclear DNA enclosed in a nucleus.",
      ],
      ["Plant guard cell", "Guard cells are eukaryotic and contain nuclei."],
      [
        "Human skin cell with an intact nucleus",
        "Human nuclear chromosomes are enclosed in a membrane-bound nucleus.",
      ],
    ],
  ],
  [
    "saturated-chain",
    "macro",
    "Two fatty acid models differ in the carbon bonds along their chains. Which feature identifies the fully saturated fatty acid?",
    "The carbon chain contains no carbon–carbon double bonds.",
    "A saturated fatty acid has only single bonds between the carbon atoms in its chain.",
    [
      [
        "The chain contains a cis carbon–carbon double bond.",
        "A double bond makes a fatty acid unsaturated.",
      ],
      [
        "The chain has a nucleotide base attached to every carbon.",
        "Nucleotide bases are not part of a fatty acid chain.",
      ],
      [
        "The carboxyl group is replaced by a peptide bond.",
        "A carboxyl group is an identifying feature of a free fatty acid.",
      ],
    ],
  ],
  [
    "proton-identity",
    "atomic",
    "Which subatomic particle uniquely determines the atomic number and elemental identity of an atom?",
    "Proton",
    "The atomic number equals the number of protons in the nucleus and defines the element.",
    [
      [
        "Neutron",
        "Changing neutron count produces isotopes of the same element.",
      ],
      [
        "Valence electron",
        "Atoms can gain or lose electrons to form ions without changing element.",
      ],
      [
        "Alpha particle",
        "An alpha particle is a helium nucleus emitted during decay, not a single atomic subatomic count.",
      ],
    ],
  ],
  [
    "ionic-bond",
    "atomic",
    "Sodium transfers one valence electron to chlorine to form sodium chloride. What type of chemical bond holds the resulting ions together?",
    "Ionic bond",
    "Electrostatic attraction between oppositely charged ions formed by electron transfer is an ionic bond.",
    [
      [
        "Nonpolar covalent bond",
        "Nonpolar covalent bonds share electrons equally between atoms.",
      ],
      [
        "Hydrogen bond",
        "Hydrogen bonds are weaker intermolecular attractions involving partially positive hydrogen.",
      ],
      [
        "Peptide bond",
        "Peptide bonds link amino acids covalently in proteins.",
      ],
    ],
  ],
  [
    "isotope-mass",
    "atomic",
    "Carbon-12 and Carbon-14 are neutral isotopes of carbon. How do their nuclei differ?",
    "Carbon-14 has two more neutrons than Carbon-12.",
    "Isotopes of an element share the same proton count (6 for carbon) and differ in neutron count.",
    [
      [
        "Carbon-14 has two more protons than Carbon-12.",
        "Changing protons changes the element from carbon to oxygen.",
      ],
      [
        "Carbon-14 has two fewer electrons than Carbon-12.",
        "Both neutral atoms have 6 electrons.",
      ],
      [
        "Carbon-14 has no neutrons in its nucleus.",
        "Carbon-14 contains 8 neutrons (14 - 6).",
      ],
    ],
  ],
  [
    "valence-group",
    "atomic",
    "Neutral elements in the same vertical group of the periodic table generally share similar chemical reactivity because they have the same number of:",
    "Valence electrons",
    "Elements in the same main group share the same valence electron count, governing bonding behavior.",
    [
      ["Electron shells", "Moving down a group adds electron shells."],
      ["Neutrons", "Neutron counts increase down a group."],
      ["Total protons", "Atomic number increases down each group."],
    ],
  ],
  [
    "covalent-sharing",
    "atomic",
    "Two oxygen atoms share pairs of valence electrons to form an O2 molecule. What bond type joins them?",
    "Covalent bond",
    "Sharing electron pairs between nonmetal atoms forms a covalent bond.",
    [
      [
        "Ionic bond",
        "Ionic bonds involve complete electron transfer between ions.",
      ],
      [
        "Metallic bond",
        "Metallic bonds occur among delocalized electrons in metal lattices.",
      ],
      [
        "Hydrogen bond",
        "Hydrogen bonds occur between polar molecules rather than joining two neutral O atoms into O2.",
      ],
    ],
  ],
  [
    "catalyst-activation",
    "reaction",
    "An enzyme speeds up a biochemical reaction inside a cell without being permanently consumed. How does it increase the reaction rate?",
    "It lowers the activation energy barrier.",
    "Catalysts provide an alternative pathway with lower activation energy while leaving overall enthalpy unchanged.",
    [
      [
        "It raises the temperature of the cytoplasm.",
        "Enzymes accelerate reactions at physiological temperature without heating the cell.",
      ],
      [
        "It increases the energy of the products.",
        "Catalysts do not alter the thermodynamic energy levels of reactants or products.",
      ],
      [
        "It is converted irreversibly into product.",
        "Catalysts are regenerated unchanged at the end of each catalytic cycle.",
      ],
    ],
  ],
  [
    "sublimation-phase",
    "reaction",
    "Solid carbon dioxide (dry ice) transitions directly into carbon dioxide gas at atmospheric pressure without forming a liquid. What is this phase change called?",
    "Sublimation",
    "Direct transition from solid to gas is sublimation.",
    [
      ["Condensation", "Condensation is the change from gas to liquid."],
      [
        "Deposition",
        "Deposition is the reverse change from gas directly to solid.",
      ],
      ["Vaporization", "Vaporization transitions from liquid to gas."],
    ],
  ],
  [
    "exothermic-curve",
    "reaction",
    "In a reaction energy diagram, the chemical products have lower potential energy than the reactants. How is this reaction classified?",
    "Exothermic",
    "When products are lower in energy than reactants, net energy is released to the surroundings (exothermic).",
    [
      [
        "Endothermic",
        "Endothermic reactions absorb net energy, leaving products higher than reactants.",
      ],
      [
        "Isobaric equilibrium",
        "Energy difference does not indicate constant-pressure equilibrium.",
      ],
      [
        "Spontaneous freezing only",
        "Potential energy release occurs in exothermic chemical reactions, not only freezing.",
      ],
    ],
  ],
  [
    "conservation-mass",
    "reaction",
    "When methane burns completely in a sealed rigid vessel with excess oxygen, how does the total mass inside the vessel after combustion compare to the starting mass?",
    "It remains equal.",
    "By the law of conservation of mass, atoms rearrange without changing total mass in a sealed system.",
    [
      [
        "It decreases as gas forms.",
        "Gases still have mass and remain trapped inside the sealed vessel.",
      ],
      [
        "It doubles because heat is released.",
        "Releasing heat does not double chemical mass.",
      ],
      [
        "It drops to zero once flame extinguishes.",
        "Reactant atoms remain present in CO2 and H2O products.",
      ],
    ],
  ],
  [
    "equilibrium-shift",
    "reaction",
    "In a reversible aqueous reaction A + B ⇌ C + D at equilibrium, adding extra reactant A initially shifts the reaction in which direction?",
    "Toward products C and D",
    "By Le Chatelier's principle, adding reactant drives the forward reaction to consume excess A and restore equilibrium.",
    [
      [
        "Toward reactants A and B",
        "Adding A increases forward collisions, shifting away from A.",
      ],
      [
        "Neither direction changes.",
        "Perturbing concentration shifts the equilibrium position.",
      ],
      [
        "Both C and D precipitate immediately.",
        "Adding A shifts equilibrium forward without requiring precipitation.",
      ],
    ],
  ],
  [
    "buffer-role",
    "solution",
    "How does a chemical buffer system help maintain stable blood pH when small amounts of acid enter the bloodstream?",
    "Its weak base component binds excess hydrogen ions.",
    "A conjugate weak acid/base pair neutralizes added H+ or OH- to resist large swings in pH.",
    [
      [
        "It raises temperature until acid boils off.",
        "Buffers act chemically by proton transfer, not boiling.",
      ],
      [
        "It converts all water into strong hydrochloric acid.",
        "Producing strong acid would sharply lower blood pH.",
      ],
      [
        "It prevents carbon dioxide from dissolving in plasma.",
        "Bicarbonate buffering actively equilibrates with dissolved CO2.",
      ],
    ],
  ],
  [
    "polar-solvent",
    "solution",
    "Why does table salt (NaCl) dissolve readily in liquid water but poorly in nonpolar cooking oil?",
    "Polar water molecules stabilize separated Na+ and Cl- ions through ion-dipole interactions.",
    "Water's partial charges attract cations and anions, overcoming lattice energy; nonpolar oil lacks these electrostatic attractions.",
    [
      [
        "Water is completely nonpolar.",
        "Water has a bent geometry and polar O-H bonds.",
      ],
      [
        "Oil reacts with NaCl to form insoluble metal.",
        "Oil simply fails to solvate the ions.",
      ],
      [
        "NaCl is a nonpolar gas at room temperature.",
        "NaCl is an ionic crystalline solid.",
      ],
    ],
  ],
  [
    "saturated-solubility",
    "solution",
    "A beaker contains an aqueous sugar solution with undissolved sugar crystals resting stably at the bottom at 25°C. How is the liquid phase described?",
    "Saturated",
    "At equilibrium with undissolved solute at a fixed temperature, the solution holds the maximum dissolved solute and is saturated.",
    [
      [
        "Unsaturated",
        "An unsaturated solution would dissolve additional crystals.",
      ],
      [
        "Pure solvent",
        "The liquid already holds dissolved sugar up to its solubility limit.",
      ],
      [
        "Dehydrated crystal",
        "The liquid phase is an aqueous solution, not a dry crystal.",
      ],
    ],
  ],
  [
    "electrolyte-conduction",
    "solution",
    "An aqueous KCl solution conducts electricity well, whereas an aqueous sucrose solution does not. Why?",
    "KCl dissociates into mobile K+ and Cl- ions, while sucrose dissolves as neutral molecules.",
    "Electrical conduction in water requires freely moving charged ions.",
    [
      [
        "Sucrose forms twice as many ions as KCl.",
        "Sucrose is molecular and does not ionize in water.",
      ],
      [
        "KCl molecules remain uncharged solids in water.",
        "Ionic KCl dissociates into solvated ions.",
      ],
      ["Pure water blocks all ion movement.", "Water enables ion mobility."],
    ],
  ],
  [
    "colligative-boiling",
    "solution",
    "Adding nonvolatile table salt to pure water produces which effect on the water's boiling point at 1 atm?",
    "The boiling point increases.",
    "Dissolved solute particles lower solvent vapor pressure, requiring a higher temperature to reach 1 atm (boiling-point elevation).",
    [
      [
        "The boiling point decreases.",
        "Boiling point rises while freezing point decreases.",
      ],
      [
        "The boiling point stays exactly 100.0°C.",
        "Colligative properties shift phase-transition temperatures.",
      ],
      ["Water freezes at 100°C.", "Solute depresses freezing point below 0°C."],
    ],
  ],
  [
    "control-group",
    "design",
    "A study tests whether a new soil additive speeds tomato germination. Group A receives water plus additive; Group B receives the same volume of plain water under identical light and temperature. What role does Group B serve?",
    "Negative control group",
    "Comparing against an untreated baseline isolates the effect of the additive from watering, light, and temperature.",
    [
      [
        "Dependent variable",
        "Germination speed is the measured dependent variable.",
      ],
      [
        "Confounding bias",
        "Matching light, water volume, and temperature minimizes confounding.",
      ],
      [
        "Hypothesis statement",
        "Group B is an experimental group, not a verbal hypothesis.",
      ],
    ],
  ],
  [
    "independent-variable",
    "design",
    "Researchers expose identical bacterial cultures to 20°C, 30°C, or 40°C and measure optical density every hour. Which factor is the independent variable?",
    "Incubation temperature",
    "The experimenter intentionally varies incubation temperature to observe its effect on growth.",
    [
      [
        "Optical density",
        "Optical density is the measured dependent variable.",
      ],
      [
        "Hourly measurement interval",
        "Measuring every hour is a standardized protocol control.",
      ],
      [
        "Culture flask volume",
        "Keeping flask volume constant is a controlled variable.",
      ],
    ],
  ],
  [
    "sample-size-reliability",
    "design",
    "Why does testing a blood-pressure cuff across 200 diverse volunteers produce stronger evidence than testing it on 3 volunteers?",
    "A larger sample reduces the impact of random individual variation.",
    "More independent observations tighten confidence around the true performance and lower sampling error.",
    [
      [
        "A larger sample guarantees zero measurement error.",
        "Calibration and observer technique still matter.",
      ],
      [
        "A larger sample changes the patient's true blood pressure.",
        "Sampling does not alter baseline physiology.",
      ],
      [
        "Testing 3 volunteers always proves causation.",
        "Small samples have high sampling variability.",
      ],
    ],
  ],
  [
    "double-blind",
    "design",
    "In a clinical trial comparing an active tablet and an identical placebo, neither participants nor outcome assessors know group assignments until data analysis ends. What bias does this prevent?",
    "Expectation and observer bias",
    "Blinding both participants and evaluators keeps expectations from distorting symptom reports or scoring.",
    [
      [
        "Instrument calibration drift",
        "Hardware calibration requires physical standards, not blinding.",
      ],
      [
        "Genetic mutation",
        "Blinding affects measurement and behavior, not DNA sequences.",
      ],
      [
        "Atmospheric pressure shifts",
        "Environmental controls manage pressure.",
      ],
    ],
  ],
  [
    "correlation-causation",
    "design",
    "A city survey finds that neighborhoods with higher ice-cream sales also report more sunburns in July. What is the soundest scientific conclusion?",
    "A third variable such as hot sunny weather likely drives both trends.",
    "Observational correlation alone does not prove one variable causes the other when a shared seasonal factor explains both.",
    [
      [
        "Eating ice cream directly causes sunburn.",
        "There is no plausible mechanism for ice cream causing UV burns.",
      ],
      [
        "Sunburns chemically produce ice cream.",
        "Reverse causation is equally unsupported.",
      ],
      [
        "The survey proves randomized trials are invalid.",
        "It simply shows why observational correlation needs careful confounding analysis.",
      ],
    ],
  ],
  [
    "unit-si-mass",
    "data",
    "Which SI base unit is standard in chemistry and physiology labs for reporting mass?",
    "Kilogram (or gram in bench-scale work)",
    "Mass is measured in kilograms (SI base unit) and commonly scaled in grams or milligrams on laboratory balances.",
    [
      ["Newton", "The newton measures force or weight, not mass."],
      ["Liter", "The liter measures volume."],
      ["Kelvin", "The kelvin measures thermodynamic temperature."],
    ],
  ],
  [
    "meniscus-reading",
    "data",
    "When measuring 25 mL of clear aqueous saline in a glass graduated cylinder, where should the observer align their eye and read the scale?",
    "At eye level with the bottom of the curved meniscus",
    "Aqueous solutions wet glass to form a concave meniscus whose lowest center point marks the calibrated volume.",
    [
      [
        "From above the top rim of the cylinder",
        "Reading from an angle introduces parallax error.",
      ],
      [
        "At the highest edge touching the glass wall",
        "Graduated cylinders are calibrated to the bottom of a concave meniscus.",
      ],
      [
        "After tilting the cylinder 45 degrees",
        "The cylinder must rest on a level surface.",
      ],
    ],
  ],
  [
    "precision-vs-accuracy",
    "data",
    "An analytical balance repeatedly reads 10.42 g, 10.41 g, and 10.42 g for a certified 10.00 g calibration weight. How should these measurements be described?",
    "High precision, low accuracy",
    "The readings cluster tightly together (high precision) yet miss the true 10.00 g reference value (low accuracy).",
    [
      [
        "High accuracy, low precision",
        "High accuracy would cluster near 10.00 g.",
      ],
      [
        "Both high accuracy and high precision",
        "A 0.42 g systematic offset reflects poor accuracy.",
      ],
      [
        "Neither accurate nor precise",
        "A 0.01 g spread shows tight repeatability.",
      ],
    ],
  ],
  [
    "error-bars-overlap",
    "data",
    "In an experiment comparing two enzyme buffers, Buffer A averages 42 units/min (±1) and Buffer B averages 43 units/min (±6). Which buffer shows more consistent trial-to-trial measurements?",
    "Buffer A",
    "Buffer A's much smaller spread (±1 vs ±6) indicates higher measurement consistency across replicates.",
    [
      ["Buffer B", "Buffer B has six times larger variability across trials."],
      [
        "Both are equally consistent.",
        "Their dispersion intervals differ substantially.",
      ],
      [
        "Neither buffer produced any activity.",
        "Both averages are above 40 units/min.",
      ],
    ],
  ],
  [
    "extrapolation-caution",
    "data",
    "A linear calibration curve accurately models dye absorbance between concentrations of 1 mg/L and 10 mg/L. Why is predicting absorbance at 250 mg/L risky?",
    "Extrapolating far outside the measured range may violate linearity.",
    "At very high concentrations, Beer-Lambert linearity often fails due to saturation or instrument limits.",
    [
      [
        "Linear graphs never allow interpolation inside 1–10 mg/L.",
        "Interpolation inside the measured range is supported.",
      ],
      [
        "Absorbance always becomes negative above 10 mg/L.",
        "Absorbance plateaus or curves rather than becoming negative.",
      ],
      [
        "Calibration curves work only for gases.",
        "Absorbance spectroscopy routinely measures liquid solutions.",
      ],
    ],
  ],
];

function buildChoiceScience(
  slug: string,
  skillCode: (typeof skills)[Skill],
  prompt: string,
  correct: string,
  explanation: string,
  distractors: readonly [
    readonly [string, string],
    readonly [string, string],
    readonly [string, string],
  ],
  rotation: number,
  stimulus?: QuestionStimulus,
): ScienceVariant {
  const slots: Array<{ content: string; rationale: string | null }> = [
    { content: correct, rationale: null },
    ...distractors.map(([content, rationale]) => ({ content, rationale })),
  ];
  const offset = rotation % 4;
  const rotated = slots.map((_, i) => slots[(i + offset) % 4]!);
  const ids = ["a", "b", "c", "d"] as const;
  const choices = rotated.map((entry, i) => ({
    id: ids[i]!,
    content: entry.content,
  }));
  const correctIndex = rotated.findIndex((entry) => entry.rationale === null);
  const distractorRationales: Record<string, string> = {};
  rotated.forEach((entry, i) => {
    if (entry.rationale !== null)
      distractorRationales[ids[i]!] = entry.rationale;
  });
  return {
    slug,
    skillCode,
    content: {
      questionType: "SINGLE_CHOICE",
      prompt,
      ...(stimulus ? { stimulus } : {}),
      choices,
      answerSpec: { type: "single_choice", choiceId: ids[correctIndex]! },
      explanation,
      distractorRationales,
    },
  };
}

function buildNumericScience({
  slug,
  skillCode,
  prompt,
  value,
  tolerance = 0,
  unit,
  acceptedUnits = [],
  unitRequired = false,
  explanation,
  expression,
  stimulus,
}: {
  slug: string;
  skillCode: (typeof skills)[Skill];
  prompt: string;
  value: number;
  tolerance?: number;
  unit?: string;
  acceptedUnits?: string[];
  unitRequired?: boolean;
  explanation: string;
  expression: RpnExpression;
  stimulus?: QuestionStimulus;
}): ScienceVariant {
  return {
    slug,
    skillCode,
    content: {
      questionType: "NUMERIC",
      prompt,
      ...(stimulus ? { stimulus } : {}),
      answerSpec: {
        type: "numeric",
        value,
        tolerance,
        toleranceMode: "absolute",
        ...(unit ? { unit } : {}),
        acceptedUnits,
        unitRequired,
      },
      explanation,
      distractorRationales: {},
    },
    verificationSpec: {
      kind: "numeric_result",
      expression,
      tolerance,
    },
  };
}

function quantitativeScienceVariants(): ScienceVariant[] {
  const items: ScienceVariant[] = [];

  // 1. Atomic structure (30 unique numeric items: neutrons & electrons in atoms/ions)
  const elements: ReadonlyArray<
    readonly [
      name: string,
      symbol: string,
      z: number,
      mass: number,
      charge: number,
    ]
  > = [
    ["Carbon-12", "C", 6, 12, 0],
    ["Carbon-13", "C", 6, 13, 0],
    ["Carbon-14", "C", 6, 14, 0],
    ["Nitrogen-14", "N", 7, 14, 0],
    ["Nitrogen-15", "N", 7, 15, 0],
    ["Oxygen-16", "O", 8, 16, 0],
    ["Oxygen-18", "O", 8, 18, 0],
    ["Fluorine-19", "F", 9, 19, 0],
    ["Sodium-23", "Na", 11, 23, 0],
    ["Magnesium-24", "Mg", 12, 24, 0],
    ["Aluminum-27", "Al", 13, 27, 0],
    ["Silicon-28", "Si", 14, 28, 0],
    ["Phosphorus-31", "P", 15, 31, 0],
    ["Sulfur-32", "S", 16, 32, 0],
    ["Chlorine-35", "Cl", 17, 35, 0],
    ["Chlorine-37", "Cl", 17, 37, 0],
    ["Potassium-39", "K", 19, 39, 0],
    ["Calcium-40", "Ca", 20, 40, 0],
    ["Iron-56", "Fe", 26, 56, 0],
    ["Copper-63", "Cu", 29, 63, 0],
  ];
  elements.forEach(([name, symbol, z, mass], idx) => {
    const neutrons = mass - z;
    items.push(
      buildNumericScience({
        slug: `science-atomic-neutrons-${idx + 1}`,
        skillCode: skills.atomic,
        prompt: `A neutral ${name} (${symbol}) atom has atomic number ${z} and mass number ${mass}. How many neutrons are in its nucleus?`,
        value: neutrons,
        explanation: `Neutrons = mass number - atomic number = ${mass} - ${z} = ${neutrons}.`,
        expression: [mass, z, "subtract"],
      }),
    );
  });

  const ions: ReadonlyArray<
    readonly [name: string, symbol: string, z: number, charge: number]
  > = [
    ["oxide", "O2-", 8, -2],
    ["fluoride", "F-", 9, -1],
    ["sodium", "Na+", 11, 1],
    ["magnesium", "Mg2+", 12, 2],
    ["aluminum", "Al3+", 13, 3],
    ["phosphide", "P3-", 15, -3],
    ["sulfide", "S2-", 16, -2],
    ["chloride", "Cl-", 17, -1],
    ["potassium", "K+", 19, 1],
    ["calcium", "Ca2+", 20, 2],
  ];
  ions.forEach(([name, symbol, z, charge], idx) => {
    const electrons = z - charge;
    items.push(
      buildNumericScience({
        slug: `science-atomic-electrons-${idx + 1}`,
        skillCode: skills.atomic,
        prompt: `How many electrons does a ${name} ion (${symbol}, atomic number ${z}) contain?`,
        value: electrons,
        explanation: `A neutral atom has ${z} electrons. Subtracting the ion charge (${charge}) gives ${z} - (${charge}) = ${electrons} electrons.`,
        expression: [z, charge, "subtract"],
      }),
    );
  });

  // 2. Stoichiometry / molar mass calculations (30 numeric items)
  const molarMassCases: ReadonlyArray<
    readonly [compound: string, molarMass: number, moles: number]
  > = [
    ["water (H2O)", 18, 2],
    ["water (H2O)", 18, 3],
    ["water (H2O)", 18, 5],
    ["carbon dioxide (CO2)", 44, 2],
    ["carbon dioxide (CO2)", 44, 4],
    ["carbon dioxide (CO2)", 44, 5],
    ["glucose (C6H12O6)", 180, 0.5],
    ["glucose (C6H12O6)", 180, 2],
    ["sodium chloride (NaCl)", 58.5, 2],
    ["sodium chloride (NaCl)", 58.5, 4],
    ["ammonia (NH3)", 17, 3],
    ["ammonia (NH3)", 17, 6],
    ["methane (CH4)", 16, 4],
    ["methane (CH4)", 16, 5],
    ["calcium carbonate (CaCO3)", 100, 1.5],
    ["calcium carbonate (CaCO3)", 100, 3],
    ["sodium hydroxide (NaOH)", 40, 2.5],
    ["sodium hydroxide (NaOH)", 40, 4],
    ["potassium chloride (KCl)", 74.5, 2],
    ["magnesium oxide (MgO)", 40, 3],
  ];
  molarMassCases.forEach(([compound, molarMass, moles], idx) => {
    const mass = Number((molarMass * moles).toFixed(4));
    items.push(
      buildNumericScience({
        slug: `science-reaction-mass-${idx + 1}`,
        skillCode: skills.reaction,
        prompt: `The molar mass of ${compound} is ${molarMass} g/mol. What is the mass in grams of ${moles} moles of ${compound}?`,
        value: mass,
        tolerance: 0.01,
        unit: "g",
        acceptedUnits: ["grams"],
        explanation: `Mass = moles × molar mass = ${moles} mol × ${molarMass} g/mol = ${mass} g.`,
        expression: [moles, molarMass, "multiply"],
      }),
    );
  });

  // 10 stoichiometry mole-ratio items (2H2 + O2 -> 2H2O, N2 + 3H2 -> 2NH3)
  [2, 4, 6, 8, 10].forEach((o2Moles, idx) => {
    const h2oMoles = o2Moles * 2;
    items.push(
      buildNumericScience({
        slug: `science-reaction-ratio-water-${idx + 1}`,
        skillCode: skills.reaction,
        prompt: `In the balanced reaction 2 H2 + O2 -> 2 H2O, how many moles of H2O form when ${o2Moles} moles of O2 react completely with excess H2?`,
        value: h2oMoles,
        explanation: `The molar ratio is 2 mol H2O per 1 mol O2, so ${o2Moles} × 2 = ${h2oMoles} moles of H2O.`,
        expression: [o2Moles, 2, "multiply"],
      }),
    );
  });
  [2, 3, 4, 5, 7].forEach((n2Moles, idx) => {
    const h2Moles = n2Moles * 3;
    items.push(
      buildNumericScience({
        slug: `science-reaction-ratio-ammonia-${idx + 1}`,
        skillCode: skills.reaction,
        prompt: `In the balanced reaction N2 + 3 H2 -> 2 NH3, how many moles of H2 are needed to react completely with ${n2Moles} moles of N2?`,
        value: h2Moles,
        explanation: `The stoichiometric ratio requires 3 mol H2 per 1 mol N2: ${n2Moles} × 3 = ${h2Moles} moles of H2.`,
        expression: [n2Moles, 3, "multiply"],
      }),
    );
  });

  // 3. Solutions, dilution, pH/pOH, and density (50 numeric items)
  const molarityPairs: ReadonlyArray<readonly [moles: number, liters: number]> =
    [
      [1, 2],
      [3, 2],
      [4, 2],
      [5, 2],
      [6, 3],
      [9, 3],
      [8, 4],
      [10, 4],
      [6, 5],
      [15, 5],
      [12, 4],
      [14, 7],
      [18, 6],
      [20, 5],
      [1.5, 0.5],
    ];
  molarityPairs.forEach(([moles, liters], idx) => {
    const molarity = Number((moles / liters).toFixed(4));
    items.push(
      buildNumericScience({
        slug: `science-solution-molarity-${idx + 1}`,
        skillCode: skills.solution,
        prompt: `A lab technician dissolves ${moles} moles of solute in water to make ${liters} L of solution. What is the molarity (M) of the solution?`,
        value: molarity,
        tolerance: 0.01,
        unit: "M",
        acceptedUnits: ["mol/L"],
        explanation: `Molarity = moles of solute / liters of solution = ${moles} / ${liters} = ${molarity} M.`,
        expression: [moles, liters, "divide"],
      }),
    );
  });

  const dilutionCases: ReadonlyArray<
    readonly [m1: number, m2: number, v2: number]
  > = [
    [6, 2, 300],
    [6, 1, 600],
    [4, 1, 400],
    [4, 2, 250],
    [5, 1, 500],
    [10, 2, 500],
    [10, 4, 250],
    [8, 2, 400],
    [8, 4, 100],
    [12, 3, 200],
    [12, 4, 150],
    [3, 1, 900],
    [2, 0.5, 400],
    [5, 2, 200],
    [9, 3, 150],
  ];
  dilutionCases.forEach(([m1, m2, v2], idx) => {
    const v1 = Number(((m2 * v2) / m1).toFixed(4));
    items.push(
      buildNumericScience({
        slug: `science-solution-dilution-${idx + 1}`,
        skillCode: skills.solution,
        prompt: `Using M1V1 = M2V2, how many milliliters (mL) of ${m1} M stock solution are needed to prepare ${v2} mL of ${m2} M solution?`,
        value: v1,
        tolerance: 0.01,
        unit: "mL",
        explanation: `V1 = (M2 × V2) / M1 = (${m2} × ${v2}) / ${m1} = ${v1} mL.`,
        expression: [m2, v2, "multiply", m1, "divide"],
      }),
    );
  });

  [1, 2, 3, 4, 5, 6, 8, 9, 10, 12].forEach((ph, idx) => {
    const poh = 14 - ph;
    items.push(
      buildNumericScience({
        slug: `science-solution-poh-${idx + 1}`,
        skillCode: skills.solution,
        prompt: `An aqueous solution at 25°C has a pH of ${ph}. What is its pOH?`,
        value: poh,
        explanation: `At 25°C, pH + pOH = 14, so pOH = 14 - ${ph} = ${poh}.`,
        expression: [14, ph, "subtract"],
      }),
    );
  });

  const densityCases: ReadonlyArray<readonly [mass: number, volume: number]> = [
    [27, 10],
    [54, 20],
    [39.5, 5],
    [136, 10],
    [89, 10],
    [45, 15],
    [72, 12],
    [96, 8],
    [105, 15],
    [64, 16],
  ];
  densityCases.forEach(([mass, volume], idx) => {
    const density = Number((mass / volume).toFixed(4));
    items.push(
      buildNumericScience({
        slug: `science-solution-density-${idx + 1}`,
        skillCode: skills.solution,
        prompt: `A liquid sample has a mass of ${mass} g and occupies a volume of ${volume} mL. What is its density in g/mL?`,
        value: density,
        tolerance: 0.01,
        unit: "g/mL",
        explanation: `Density = mass / volume = ${mass} g / ${volume} mL = ${density} g/mL.`,
        expression: [mass, volume, "divide"],
      }),
    );
  });

  // 4. Genetics & heredity (25 items: Punnett proportions + DNA base percentages)
  [40, 80, 100, 120, 160, 200, 240, 280, 320, 400].forEach((offspring, idx) => {
    const recessiveCount = offspring / 4;
    items.push(
      buildNumericScience({
        slug: `science-genetics-punnett-recessive-${idx + 1}`,
        skillCode: skills.genetics,
        prompt: `In a monohybrid cross between two heterozygous tall pea plants (Tt × Tt), ${offspring} offspring are produced. Approximately how many offspring are expected to have the homozygous recessive genotype (tt)?`,
        value: recessiveCount,
        explanation: `A Tt × Tt cross yields genotypes 1 TT : 2 Tt : 1 tt (25% tt). One-fourth of ${offspring} is ${recessiveCount}.`,
        expression: [offspring, 4, "divide"],
      }),
    );
  });

  [12, 15, 18, 20, 22, 24, 26, 28, 30, 32, 34, 35, 36, 38, 40].forEach(
    (adeninePct, idx) => {
      const cytosinePct = 50 - adeninePct;
      items.push(
        buildNumericScience({
          slug: `science-genetics-chargaff-${idx + 1}`,
          skillCode: skills.genetics,
          prompt: `In a double-stranded DNA sample, adenine makes up ${adeninePct}% of the bases. What percentage of the bases are cytosine?`,
          value: cytosinePct,
          unit: "%",
          explanation: `Because A = T and G = C in double-stranded DNA, A + C = 50%. Thus cytosine = 50% - ${adeninePct}% = ${cytosinePct}%.`,
          expression: [50, adeninePct, "subtract"],
        }),
      );
    },
  );

  // 5. Cell biology (20 numeric items: mitotic divisions & chromosome counts)
  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].forEach((cycles, idx) => {
    const cells = 2 ** cycles;
    const expr: RpnExpression =
      cycles === 1
        ? [2]
        : [
            2,
            ...Array.from(
              { length: cycles - 1 },
              () => [2, "multiply"] as const,
            ).flat(),
          ];
    items.push(
      buildNumericScience({
        slug: `science-cell-mitosis-count-${idx + 1}`,
        skillCode: skills.cell,
        prompt: `A single somatic cell undergoes ${cycles} complete rounds of mitotic cell division with no cell death. How many cells are present at the end of ${cycles} round${cycles === 1 ? "" : "s"}?`,
        value: cells,
        explanation: `Each mitotic round doubles the cell count: 2^${cycles} = ${cells} cells.`,
        expression: expr,
      }),
    );
  });

  [8, 12, 16, 20, 24, 28, 36, 40, 46, 48].forEach((diploid, idx) => {
    const haploid = diploid / 2;
    items.push(
      buildNumericScience({
        slug: `science-cell-meiosis-haploid-${idx + 1}`,
        skillCode: skills.cell,
        prompt: `An organism has a diploid chromosome number of 2n = ${diploid}. How many chromosomes are present in each healthy gamete produced by meiosis?`,
        value: haploid,
        explanation: `Meiosis halves the diploid chromosome count (n = 2n / 2): ${diploid} / 2 = ${haploid} chromosomes per gamete.`,
        expression: [diploid, 2, "divide"],
      }),
    );
  });

  // 6. Experimental design (25 choice items with data tables)
  const designTrials: ReadonlyArray<
    readonly [
      key: string,
      subject: string,
      variable: string,
      unit: string,
      controlVal: number,
      testVal: number,
      measure: string,
      controlMeasure: number,
      testMeasure: number,
    ]
  > = [
    [
      "yeast-sugar",
      "yeast fermentation",
      "sucrose concentration",
      "%",
      0,
      5,
      "CO2 volume (mL)",
      2,
      28,
    ],
    [
      "enzyme-ph",
      "amylase starch digestion",
      "buffer pH",
      "pH",
      2,
      7,
      "maltose formed (mg)",
      1,
      34,
    ],
    [
      "plant-nitrogen",
      "seedling shoot growth",
      "nitrate fertilizer",
      "mg/L",
      0,
      50,
      "height gain (cm)",
      4,
      11,
    ],
    [
      "catalyst-manganese",
      "peroxide breakdown",
      "MnO2 catalyst mass",
      "g",
      0,
      1,
      "O2 rate (mL/min)",
      0.5,
      42,
    ],
    [
      "antibiotic-disk",
      "bacterial lawn inhibition",
      "disk concentration",
      "µg",
      0,
      30,
      "clear zone (mm)",
      0,
      19,
    ],
    [
      "saline-elodea",
      "Elodea plasmolysis",
      "NaCl concentration",
      "%",
      0,
      10,
      "plasmolyzed cells (%)",
      0,
      88,
    ],
    [
      "light-oxygen",
      "aquatic plant photosynthesis",
      "light distance",
      "cm",
      50,
      10,
      "bubbles per minute",
      6,
      38,
    ],
    [
      "temp-diffusion",
      "dye diffusion in agar",
      "water bath temp",
      "°C",
      5,
      45,
      "ring diameter (mm)",
      4,
      17,
    ],
    [
      "pepsin-acid",
      "albumin digestion",
      "HCl solution",
      "mM",
      0,
      100,
      "digested protein (%)",
      2,
      76,
    ],
    [
      "soil-drainage",
      "soil percolation",
      "sand fraction",
      "%",
      10,
      70,
      "water drained in 60 s (mL)",
      14,
      62,
    ],
    [
      "insulation-cup",
      "heat retention",
      "foam sleeve thickness",
      "mm",
      0,
      12,
      "temp drop in 15 min (°C)",
      18,
      5,
    ],
    [
      "electrolyte-bulb",
      "solution conductivity",
      "dissolved KCl",
      "g/L",
      0,
      20,
      "current (mA)",
      0,
      145,
    ],
    [
      "uv-yeast",
      "yeast colony survival",
      "UV exposure time",
      "s",
      0,
      60,
      "surviving colonies",
      120,
      14,
    ],
    [
      "surface-dissolve",
      "tablet dissolution",
      "particle form",
      "state",
      1,
      2,
      "time to dissolve (s)",
      84,
      19,
    ],
    [
      "salt-boiling",
      "aqueous boiling point",
      "NaCl added",
      "mol/kg",
      0,
      2,
      "boiling temp (°C)",
      100,
      102,
    ],
  ];
  designTrials.forEach(
    (
      [
        key,
        subject,
        variable,
        unit,
        controlVal,
        testVal,
        measure,
        controlMeasure,
        testMeasure,
      ],
      idx,
    ) => {
      const tableStim = table(
        `Controlled ${subject} trial summary`,
        ["Group", `${variable} (${unit})`, measure],
        [
          ["Control group", controlVal, controlMeasure],
          ["Experimental group", testVal, testMeasure],
        ],
      );
      items.push(
        buildChoiceScience(
          `science-design-iv-${key}`,
          skills.design,
          `In the ${subject} table, which factor represents the independent variable manipulated by the researcher?`,
          `${variable.charAt(0).toUpperCase() + variable.slice(1)}`,
          `The researcher intentionally varied ${variable} (${controlVal} vs ${testVal} ${unit}) to observe its effect on ${measure}.`,
          [
            [
              measure,
              `${measure} is the measured dependent outcome, not the manipulated input.`,
            ],
            [
              "Identical container size kept across both groups",
              "Keeping container size constant is a controlled variable.",
            ],
            [
              "The laboratory clock used to time the trial",
              "Timing equipment is an apparatus tool, not the tested experimental variable.",
            ],
          ],
          idx,
          tableStim,
        ),
      );
      if (idx < 10) {
        items.push(
          buildChoiceScience(
            `science-design-dv-${key}`,
            skills.design,
            `In the same ${subject} investigation, which measurement is the dependent variable?`,
            measure,
            `The dependent variable is the observed response (${measure}), which changed from ${controlMeasure} to ${testMeasure}.`,
            [
              [
                `${variable.charAt(0).toUpperCase() + variable.slice(1)}`,
                `${variable} is the independent variable adjusted by the researcher.`,
              ],
              [
                "Matching ambient room lighting",
                "Room lighting was held constant as a control condition.",
              ],
              [
                "Use of a baseline control label",
                "Group labels identify treatments rather than measuring a response.",
              ],
            ],
            idx + 1,
            tableStim,
          ),
        );
      }
    },
  );

  // 7. Scientific data & conversions (30 numeric items: magnification + Kelvin)
  const magPairs: ReadonlyArray<readonly [ocular: number, objective: number]> =
    [
      [10, 4],
      [10, 10],
      [10, 40],
      [10, 100],
      [15, 4],
      [15, 10],
      [15, 40],
      [15, 60],
      [15, 100],
      [5, 10],
      [5, 40],
      [20, 10],
      [20, 40],
      [12, 10],
      [12, 40],
    ];
  magPairs.forEach(([ocular, objective], idx) => {
    const total = ocular * objective;
    items.push(
      buildNumericScience({
        slug: `science-data-magnification-${idx + 1}`,
        skillCode: skills.data,
        prompt: `A compound light microscope uses a ${ocular}× ocular lens paired with a ${objective}× objective lens. What is the total magnification (×)?`,
        value: total,
        explanation: `Total magnification = ocular × objective = ${ocular} × ${objective} = ${total}×.`,
        expression: [ocular, objective, "multiply"],
      }),
    );
  });

  [0, 10, 20, 25, 37, 45, 50, 65, 75, 80, 90, 100, 120, 150, -40].forEach(
    (celsius, idx) => {
      const kelvin = Number((celsius + 273.15).toFixed(2));
      items.push(
        buildNumericScience({
          slug: `science-data-kelvin-${idx + 1}`,
          skillCode: skills.data,
          prompt: `A temperature probe records ${celsius}°C. Convert this temperature to Kelvin (using K = °C + 273.15).`,
          value: kelvin,
          tolerance: 0.01,
          unit: "K",
          explanation: `K = ${celsius} + 273.15 = ${kelvin} K.`,
          expression: [celsius, 273.15, "add"],
        }),
      );
    },
  );

  return items;
}

export function generateScienceVariants(): ScienceVariant[] {
  const conceptual = concepts.map(
    ([key, skill, prompt, answer, explanation, distractors, stimulus], idx) =>
      buildChoiceScience(
        `science-concept-${key}`,
        skills[skill],
        prompt,
        answer,
        explanation,
        distractors,
        idx,
        stimulus,
      ),
  );
  return [...conceptual, ...quantitativeScienceVariants()];
}
