import type {
  QuestionStimulus,
  RpnExpression,
} from "@/lib/questions/contracts";
import {
  skills,
  buildChoiceScience,
  teach,
  table,
  type Skill,
  type Coaching,
} from "./shared";
function buildNumericScience({
  coaching,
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
  coaching: Coaching;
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
}) {
  return teach(
    {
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
    },
    coaching,
  );
}

export function quantitativeScienceVariants() {
  const items: ReturnType<typeof teach>[] = [];

  // 1. Atomic structure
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
  ];
  elements.forEach(([name, symbol, z, mass], idx) => {
    const neutrons = mass - z;
    items.push(
      buildNumericScience({
        coaching: [
          "F",
          "Which particles make up the total nuclear count?",
          "Atomic number counts only the positively charged particles in the nucleus.",
          "How would adding one neutral nuclear particle change the isotope?",
        ],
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
    const article = /^[aeiou]/i.test(name) ? "an" : "a";
    items.push(
      buildNumericScience({
        coaching: [
          "D",
          "Does the stated charge indicate an excess or a deficit of negative particles?",
          "Start from the neutral count and account for the sign of the charge.",
          "Why is the atomic number unchanged by ion formation?",
        ],
        slug: `science-atomic-electrons-${idx + 1}`,
        skillCode: skills.atomic,
        prompt: `How many electrons does ${article} ${name} ion (${symbol}, atomic number ${z}) contain?`,
        value: electrons,
        explanation: `A neutral atom has ${z} electrons. Subtracting the ion charge (${charge}) gives ${z} - (${charge}) = ${electrons} electrons.`,
        expression: [z, charge, "subtract"],
      }),
    );
  });

  // 2. Stoichiometry / molar mass calculations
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
  ];
  molarMassCases.forEach(([compound, molarMass, moles], idx) => {
    const mass = Number((molarMass * moles).toFixed(4));
    items.push(
      buildNumericScience({
        coaching: [
          "D",
          "Which unit should cancel when you combine the given quantities?",
          "A molar mass describes grams for each mole present.",
          "How would you reverse this conversion given a sample mass?",
        ],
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
        coaching: [
          "D",
          "Which coefficients connect the limiting gas to the product?",
          "Scale the balanced equation by the number of oxygen units consumed.",
          "How would a shortage of the other gas affect the yield?",
        ],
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
        coaching: [
          "D",
          "Which two coefficients describe the reactants rather than the product?",
          "Compare molecular amounts using coefficients outside the formulas.",
          "How many product units accompany one complete reaction unit?",
        ],
        slug: `science-reaction-ratio-ammonia-${idx + 1}`,
        skillCode: skills.reaction,
        prompt: `In the balanced reaction N2 + 3 H2 -> 2 NH3, how many moles of H2 are needed to react completely with ${n2Moles} moles of N2?`,
        value: h2Moles,
        explanation: `The stoichiometric ratio requires 3 mol H2 per 1 mol N2: ${n2Moles} × 3 = ${h2Moles} moles of H2.`,
        expression: [n2Moles, 3, "multiply"],
      }),
    );
  });

  // 3. Solutions, dilution, pH/pOH, and density
  const molarityPairs: ReadonlyArray<readonly [moles: number, liters: number]> =
    [
      [1, 2],
      [3, 2],
      [4, 2],
      [5, 2],
      [6, 3],
    ];
  molarityPairs.forEach(([moles, liters], idx) => {
    const molarity = Number((moles / liters).toFixed(4));
    items.push(
      buildNumericScience({
        coaching: [
          "D",
          "How much solute corresponds to a single liter?",
          "Use the final volume of the entire mixture as the volume basis.",
          "What happens if the volume doubles at constant solute amount?",
        ],
        slug: `science-solution-molarity-${idx + 1}`,
        skillCode: skills.solution,
        prompt: `A lab technician dissolves ${moles} mole${moles === 1 ? "" : "s"} of solute in water to make ${liters} L of solution. What is the molarity (M) of the solution?`,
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
  ];
  dilutionCases.forEach(([m1, m2, v2], idx) => {
    const v1 = Number(((m2 * v2) / m1).toFixed(4));
    items.push(
      buildNumericScience({
        coaching: [
          "P",
          "Which quantity of solute stays fixed when water is added?",
          "Equate the two concentration-volume products before isolating the stock volume.",
          "How can you check that the stock volume is physically reasonable?",
        ],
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

  [1, 3, 6, 9, 12].forEach((ph, idx) => {
    const poh = 14 - ph;
    items.push(
      buildNumericScience({
        coaching: [
          "F",
          "What constant connects the two acidity scales at this temperature?",
          "In dilute water at this temperature the two logarithmic measures sum to fourteen.",
          "Why does a decrease on one scale imply an increase on the other?",
        ],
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
  ];
  densityCases.forEach(([mass, volume], idx) => {
    const density = Number((mass / volume).toFixed(4));
    items.push(
      buildNumericScience({
        coaching: [
          "D",
          "What do the units of the requested property mean?",
          "Express the measured mass per single unit of volume.",
          "How would a larger sample of this same liquid compare at the same temperature?",
        ],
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

  // 4. Genetics & heredity (Punnett proportions + DNA base percentages)
  [40, 80, 100, 120, 160, 200, 240, 280, 320, 400].forEach((offspring, idx) => {
    const recessiveCount = offspring / 4;
    items.push(
      buildNumericScience({
        coaching: [
          "P",
          "Which allele must each parent contribute to produce the requested genotype?",
          "Multiply the two independent transmission probabilities and scale by the number of offspring.",
          "Why might an observed count differ from this expectation?",
        ],
        slug: `science-genetics-punnett-recessive-${idx + 1}`,
        skillCode: skills.genetics,
        prompt: `In a monohybrid cross between two heterozygous tall pea plants (Tt × Tt), ${offspring} offspring are produced. Approximately how many offspring are expected to have the homozygous recessive genotype (tt)?`,
        value: recessiveCount,
        explanation: `A Tt × Tt cross yields genotypes 1 TT : 2 Tt : 1 tt (25% tt). One-fourth of ${offspring} is ${recessiveCount}.`,
        expression: [offspring, 4, "divide"],
      }),
    );
  });

  [12, 15, 18, 20, 22, 24, 26, 28, 30].forEach((adeninePct, idx) => {
    const cytosinePct = 50 - adeninePct;
    items.push(
      buildNumericScience({
        coaching: [
          "P",
          "Which base must occur as often as the one given?",
          "Remove both members of the known pair from the total and split the remainder equally.",
          "Would this reasoning hold for an isolated single strand?",
        ],
        slug: `science-genetics-chargaff-${idx + 1}`,
        skillCode: skills.genetics,
        prompt: `In a double-stranded DNA sample, adenine makes up ${adeninePct}% of the bases. What percentage of the bases are cytosine?`,
        value: cytosinePct,
        unit: "%",
        explanation: `Chargaff's rules give A = T and G = C in double-stranded DNA, so A + G = 50% of the bases. Since G = C, cytosine = 50% - ${adeninePct}% = ${cytosinePct}%.`,
        expression: [50, adeninePct, "subtract"],
      }),
    );
  });

  // 5. Cell biology (mitotic divisions & chromosome counts)
  [1, 2, 3, 4, 5, 6, 7].forEach((cycles, idx) => {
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
        coaching: [
          "P",
          "How many of the cells present at the start of each round divide?",
          "Each round multiplies the entire current population by the same factor.",
          "What would change if only one daughter continued to divide?",
        ],
        slug: `science-cell-mitosis-count-${idx + 1}`,
        skillCode: skills.cell,
        prompt: `A culture starts with one somatic cell. Every cell divides once per round by mitosis and cytokinesis, with no cell death. How many cells are present at the end of ${cycles} round${cycles === 1 ? "" : "s"}?`,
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
        coaching: [
          "F",
          "How many chromosome sets does a gamete contribute at fertilization?",
          "Paired homologs segregate so each gamete receives one member of each pair.",
          "How does fusion of gametes restore the original count?",
        ],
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
      "antibiotic mass per disk",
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
      "particle diameter",
      "mm",
      5,
      1,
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
      "boiling temperature (°C)",
      100,
      102,
    ],
  ];
  const capitalize = (text: string) =>
    text.charAt(0).toUpperCase() + text.slice(1);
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
      const variableLabel = capitalize(variable);
      const measureLabel = capitalize(measure);
      const variableHeader =
        unit === "pH" ? variableLabel : `${variableLabel} (${unit})`;
      const comparisonSummary =
        unit === "pH"
          ? `pH ${controlVal} vs pH ${testVal}`
          : `${controlVal} vs ${testVal} ${unit}`;
      const [firstGroupLabel, secondGroupLabel] =
        controlVal === 0
          ? ["Control group", "Experimental group"]
          : ["Group A", "Group B"];
      const tableStim = table(
        `Controlled ${subject} trial summary`,
        ["Group", variableHeader, measureLabel],
        [
          [firstGroupLabel, controlVal, controlMeasure],
          [secondGroupLabel, testVal, testMeasure],
        ],
      );
      items.push(
        teach(
          buildChoiceScience(
            `science-design-iv-${key}`,
            skills.design,
            `In the ${subject} table, which factor represents the independent variable manipulated by the researcher?`,
            variableLabel,
            `The researcher intentionally varied ${variable} (${comparisonSummary}) to observe its effect on ${measure}.`,
            [
              [
                measureLabel,
                `${measureLabel} is the measured dependent outcome, not the manipulated input.`,
              ],
              [
                "Container dimensions",
                "Keeping container size constant is a controlled variable.",
              ],
              [
                "Clock resolution",
                "Timing equipment is an apparatus tool, not the tested experimental variable.",
              ],
            ],
            idx,
            tableStim,
          ),
          [
            "D",
            `What would you set differently before observing the ${subject} response?`,
            "Compare the assigned conditions across rows before examining the results.",
            `How could you add a third level of the tested factor to this ${subject} trial while holding all other conditions constant?`,
          ],
        ),
      );
      if (idx < 10) {
        items.push(
          teach(
            buildChoiceScience(
              `science-design-dv-${key}`,
              skills.design,
              `In the ${subject} investigation, which measurement is the dependent variable?`,
              measureLabel,
              `The dependent variable is the observed response (${measure}), which changed from ${controlMeasure} to ${testMeasure}.`,
              [
                [
                  variableLabel,
                  `${variableLabel} is the independent variable adjusted by the researcher.`,
                ],
                [
                  "Number of replicate samples",
                  "Sample count describes the design, not the measured response.",
                ],
                [
                  "Container capacity",
                  "Capacity describes the apparatus, not the outcome.",
                ],
              ],
              idx + 1,
              tableStim,
            ),
            [
              "D",
              `What result must be recorded after setting the ${subject} conditions?`,
              "Distinguish an observed response from a condition specified in the protocol.",
              "How could you improve the reliability of the measurements recorded in this trial?",
            ],
          ),
        );
      }
    },
  );

  // 7. Scientific data & conversions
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
    ];
  magPairs.forEach(([ocular, objective], idx) => {
    const total = ocular * objective;
    items.push(
      buildNumericScience({
        coaching: [
          "F",
          "How does the second lens affect the image already enlarged by the first?",
          "Successive lenses scale the previous image by their respective factors.",
          "Why does increasing magnification alone fail to guarantee finer detail?",
        ],
        slug: `science-data-magnification-${idx + 1}`,
        skillCode: skills.data,
        prompt: `A compound light microscope uses a ${ocular}× ocular lens paired with a ${objective}× objective lens. What is the total magnification (×)?`,
        value: total,
        explanation: `Total magnification = ocular × objective = ${ocular} × ${objective} = ${total}×.`,
        expression: [ocular, objective, "multiply"],
      }),
    );
  });

  [0, 10, 20, 25, 37, 45, 50, 65, 75, -40].forEach((celsius, idx) => {
    const kelvin = Number((celsius + 273.15).toFixed(2));
    items.push(
      buildNumericScience({
        coaching: [
          "F",
          "Do these temperature scales differ in step size or starting point?",
          "The scales have equal increments with a fixed offset between their zeros.",
          "How would you express a temperature change of ten Celsius degrees in kelvins?",
        ],
        slug: `science-data-kelvin-${idx + 1}`,
        skillCode: skills.data,
        prompt: `A temperature probe records ${celsius}°C. Convert this temperature to kelvins.`,
        value: kelvin,
        tolerance: 0.01,
        unit: "K",
        explanation: `K = ${celsius} + 273.15 = ${kelvin} K.`,
        expression: [celsius, 273.15, "add"],
      }),
    );
  });

  return items;
}
