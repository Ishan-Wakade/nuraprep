import { direct, exercise, type Exercise } from "./exercise";

const precisionStyleRows: readonly (readonly [
  topic: string,
  sentence: string,
  correct: string,
  w1: string,
  w2: string,
  w3: string,
  explanation: string,
])[] = [
  [
    "a nursing log",
    "The nurse |measured| the patient's temperature carefully before recording it.",
    "carefully measured",
    "measured careful",
    "measuring careful",
    "was careful measure",
    "Wait: use adverb vs adjective clarity!",
  ],
  [
    "a lab comparison",
    "Of the two buffer solutions, Sample B reacted |more rapidly| than Sample A.",
    "more rapidly",
    "most rapidly",
    "more rapid",
    "most rapid",
    "Compare two items using the comparative adverb 'more rapidly'.",
  ],
  [
    "a multi-trial yield report",
    "Among all four trials, Trial 3 produced the |highest| yield.",
    "highest",
    "higher",
    "most high",
    "more higher",
    "Compare three or more items using the superlative 'highest'.",
  ],
  [
    "a medication check",
    "The technician calibrated the scale |accurately| before weighing the powder.",
    "accurately",
    "accurate",
    "more accurate",
    "most accurate",
    "An adverb ('accurately') modifies the verb 'calibrated'.",
  ],
  [
    "a shift note",
    "By the time the courier arrived, the lab team |had prepared| every specimen.",
    "had prepared",
    "has prepared",
    "was prepare",
    "will prepared",
    "Past perfect ('had prepared') shows an action completed before another past event ('arrived').",
  ],
  [
    "a recovery note",
    "Yesterday afternoon, the patient |lay| down to rest after physical therapy.",
    "lay",
    "laid",
    "lain",
    "lying",
    "'Lay' is the simple past tense of 'lie' (to recline, taking no direct object).",
  ],
  [
    "a supply setup",
    "The assistant |laid| the sterile forceps gently on the drape.",
    "laid",
    "lay",
    "lain",
    "lading",
    "'Laid' is the past tense of 'lay' (to place an object down).",
  ],
  [
    "a reading room",
    "Neither the centrifuge nor the incubators |were| disturbed during the power test.",
    "were",
    "was",
    "is",
    "has been",
    "With 'neither ... nor', the verb agrees with the nearer noun ('incubators', plural).",
  ],
  [
    "a triage desk",
    "The number of walk-in visits |has| increased since the clinic extended evening hours.",
    "has",
    "have",
    "were",
    "are",
    "'The number of ...' takes a singular verb ('has').",
  ],
  [
    "a survey summary",
    "A large number of students |have| requested evening anatomy review sessions.",
    "have",
    "has",
    "was",
    "is",
    "'A number of ...' takes a plural verb ('have').",
  ],
  [
    "a safety check",
    "The supervisor asked Maria and |me| to verify the refrigeration logs.",
    "me",
    "I",
    "myself",
    "we",
    "Use the objective pronoun 'me' as the object of the verb 'asked'.",
  ],
  [
    "a clinic report",
    "Between you and |me|, the new intake checklist saves five minutes per patient.",
    "me",
    "I",
    "myself",
    "we",
    "Use the objective pronoun 'me' after the preposition 'between'.",
  ],
  [
    "a student essay",
    "The clinical instructor |who| led the simulation answered every question.",
    "who",
    "whom",
    "which",
    "whose",
    "'Who' serves as the subject of the clause 'who led the simulation'.",
  ],
  [
    "a lab inquiry",
    "To |whom| should the technician send the calibration certificate?",
    "whom",
    "who",
    "whose",
    "which",
    "'Whom' serves as the object of the preposition 'to'.",
  ],
  [
    "a dosage note",
    "If a nurse |were| uncertain about an order, she would call the prescriber immediately.",
    "were",
    "was",
    "is",
    "be",
    "Use the subjunctive 'were' for hypothetical conditional statements.",
  ],
  [
    "a schedule note",
    "Each patient in the study |receives| a printed summary at discharge.",
    "receives",
    "receive",
    "are receiving",
    "have received",
    "'Each' is singular and requires the singular verb 'receives'.",
  ],
  [
    "a lab guide",
    "The measurements collected over three weeks |suggest| a steady improvement.",
    "suggest",
    "suggests",
    "was suggesting",
    "is suggest",
    "The plural subject 'measurements' requires the plural verb 'suggest'.",
  ],
  [
    "a chart entry",
    "The patient felt |well| enough to walk down the corridor unassisted.",
    "well",
    "goodly",
    "bestly",
    "more good",
    "'Well' as an adjective describes satisfactory health.",
  ],
  [
    "an odor observation log",
    "The unknown liquid smelled |foul| as soon as the stopper was lifted.",
    "foul",
    "foully",
    "more foully",
    "foulest",
    "Linking verbs of perception like 'smelled' take an adjective ('foul'), not an adverb.",
  ],
  [
    "a pharmacy note",
    "There are |fewer| tablets remaining in Bottle B than in Bottle A.",
    "fewer",
    "less",
    "lesser",
    "fewest",
    "Use 'fewer' for countable plural nouns like 'tablets'.",
  ],
  [
    "a liquid inventory record",
    "Bottle B contains |less| saline solution than Bottle A.",
    "less",
    "fewer",
    "fewest",
    "many",
    "Use 'less' for uncountable mass quantities like 'saline solution'.",
  ],
  [
    "a weekly resident audit",
    "Since Tuesday, the resident |has completed| twelve chart audits.",
    "has completed",
    "completed",
    "had complete",
    "was completing",
    "Use present perfect ('has completed') for an action continuing from a past time ('since Tuesday') to the present.",
  ],
  [
    "a seminar note",
    "The committee |is| revising the emergency evacuation poster this week.",
    "is",
    "are",
    "were",
    "be",
    "A collective noun acting as a single unit ('the committee') takes a singular verb ('is').",
  ],
  [
    "a lab instruction",
    "Please ensure that every pipette is returned |to its| rack after rinsing.",
    "to its",
    "to it's",
    "to their",
    "to they're",
    "'Its' is the singular possessive pronoun matching 'every pipette'.",
  ],
  [
    "a field note",
    "Neither of the thermometers |is| calibrated for subzero readings.",
    "is",
    "are",
    "were",
    "have been",
    "'Neither' is singular and requires 'is'.",
  ],
  [
    "a clinic policy",
    "Everyone on the morning shift must badge |his or her| ID at the pharmacy door.",
    "his or her",
    "him or she",
    "there",
    "it's",
    "A singular possessive determiner ('his or her') is required before the noun 'ID' to match 'everyone'.",
  ],
  [
    "a training log",
    "By next Friday, the cohort |will have finished| all four anatomy modules.",
    "will have finished",
    "has finished",
    "had finished",
    "finishing",
    "Future perfect ('will have finished') marks completion before a stated future deadline ('by next Friday').",
  ],
  [
    "an optical cleaning record",
    "The microscope slides looked |clearer| after the objective lens was cleaned.",
    "clearer",
    "more clearer",
    "clearly",
    "clearest",
    "Use the single comparative adjective 'clearer' after linking verb 'looked' comparing two states.",
  ],
];

const cleanPrecisionRows = precisionStyleRows.map((row) => {
  if (row[0] === "a nursing log") {
    return [
      "a nursing log",
      "The technician |measured careful| before recording the mass.",
      "measured carefully",
      "measured careful",
      "careful measured",
      "measuring careful",
      "Use the adverb 'carefully' to modify the verb 'measured'.",
    ] as const;
  }
  if (row[0] === "a lab guide") {
    return [
      "a lab guide",
      "The measurements collected over three weeks |suggests| steady improvement.",
      "suggest",
      "suggests",
      "was suggesting",
      "is suggesting",
      "The plural subject 'measurements' requires the plural verb 'suggest'.",
    ] as const;
  }
  return row;
});

export function precisionStyleExercises(): Exercise[] {
  return cleanPrecisionRows.map(
    ([topic, sentence, correct, w1, w2, w3, explanation]) => {
      const markedSentence = sentence.includes("|") ? sentence : sentence;
      // Ensure the sentence displays a flawed or target span matching |...|
      const normalizedSentence =
        markedSentence.split("|")[1] === correct
          ? markedSentence.replace(`|${correct}|`, `|${w1}|`)
          : markedSentence;
      return exercise(
        topic,
        "Which option correctly revises the underlined expression for standard English usage?",
        normalizedSentence,
        correct,
        explanation,
        [
          [
            w1,
            `“${w1}” does not follow standard grammar or usage here. ${explanation}`,
          ],
          [w2, `“${w2}” is incorrect in this grammatical context.`],
          [w3, `“${w3}” violates standard English syntax or word choice.`],
        ],
      );
    },
  );
}

export const precisionStyleExercisesExtension: Exercise[] = [
  direct(
    "mood",
    "Which verb belongs in the formal committee policy recommending an action?\n\nThe ethics committee recommends that every researcher |_____| informed consent before collecting baseline labs.",
    "obtain",
    "Mandative subjunctive after 'recommends that' takes the base verb 'obtain' regardless of the singular subject.",
    [
      "obtains",
      "'Obtains' uses the indicative rather than the formal subjunctive base form required after 'recommends that'.",
    ],
    [
      "obtained",
      "Past indicative describes a completed past event rather than a standing policy requirement.",
    ],
    ["obtaining", "A participle lacks a finite verb for the 'that' clause."],
  ),
  direct(
    "mood",
    "Which verb expresses a hypothetical counterfactual condition in the clinical instructor's comment?\n\nIf the clinic |_____| an evening triage desk, daytime waiting times would drop sharply.",
    "opened",
    "Counterfactual conditionals in past-subjunctive style use 'opened' to pair with 'would drop'.",
    [
      "opens",
      "Present indicative pairs with 'will drop', whereas the main clause uses hypothetical 'would drop'.",
    ],
    [
      "will open",
      "Future indicative should not appear inside an 'if' condition clause paired with 'would drop'.",
    ],
    [
      "has opened",
      "Present perfect describes an accomplished fact rather than an imagined scenario.",
    ],
  ),
  direct(
    "mood",
    "Which verb matches standard subjunctive usage for a hypothetical condition contrary to present fact?\n\nIf Dr. Nair |_____| on call tonight, she would review the telemetry strip right away.",
    "were",
    "Contrary-to-fact 'if' clauses in formal English require 'were' across all singular and plural subjects.",
    [
      "was",
      "Informal conversation uses 'was', but formal standard English prefers subjunctive 'were' for counterfactual conditions.",
    ],
    [
      "is",
      "Indicative 'is' states a current possibility and clashes with conditional 'would review'.",
    ],
    [
      "will be",
      "Future indicative fits neither formal condition syntax nor the past counterfactual pattern.",
    ],
  ),
  direct(
    "comparison",
    "Which modifier accurately compares discrete countable forms in the admissions update?\n\nThis semester saw |_____| incomplete immunization packets than last fall.",
    "fewer",
    "Countable plural nouns ('packets') require 'fewer' rather than 'less'.",
    [
      "less",
      "'Less' modifies uncountable mass nouns such as water, time, or pressure.",
    ],
    [
      "more few",
      "Standard English forms the comparative of 'few' with '-er' ('fewer'), not 'more'.",
    ],
    [
      "lesser",
      "'Lesser' refers to smaller degree or importance rather than countable packet numbers.",
    ],
  ),
  direct(
    "comparison",
    "Which modifier correctly completes the measurement note about physical distance?\n\nThe ambulatory patient walked |_____| along the corridor today than during yesterday's session.",
    "farther",
    "'Farther' specifies measurable physical distance, whereas 'further' refers to figurative extent or additional degree.",
    [
      "more far",
      "Standard comparative form is irregular ('farther' / 'further'), never 'more far'.",
    ],
    [
      "farthest",
      "Comparing two specific days calls for the comparative degree rather than the superlative 'farthest'.",
    ],
    [
      "fartherly",
      "'Fartherly' is nonstandard in modern academic and clinical prose.",
    ],
  ),
  direct(
    "adverb",
    "Which word correctly completes the post-shift note using a linking verb followed by a predicate state?\n\nAfter standing for twelve hours, Maya felt |_____| about canceling her evening study group.",
    "bad",
    "Sensory and linking verbs like 'felt' (when expressing emotional state rather than tactile touch) take the predicate adjective 'bad'.",
    [
      "badly",
      "'Badly' is an adverb modifying how someone performs a physical action rather than an internal feeling.",
    ],
    [
      "worse bad",
      "Combining comparative 'worse' with positive 'bad' is ungrammatical.",
    ],
    ["worstly", "'Worstly' is not a standard English word."],
  ),
  direct(
    "adverb",
    "Which form correctly modifies the action verb 'performed' in the lab evaluation?\n\nEven on an unfamiliar centrifuge, the trainee performed |_____| under time pressure.",
    "well",
    "'Well' functions as the adverb modifying how the action 'performed' occurred.",
    [
      "good",
      "'Good' is an adjective and should not modify the action verb 'performed' in formal writing.",
    ],
    [
      "goodly",
      "'Goodly' is an archaic adjective meaning sizable, not an adverb of manner.",
    ],
    [
      "more good",
      "The standard comparative adverb is 'better', never 'more good'.",
    ],
  ),
  direct(
    "time",
    "Which tense accurately places the sterilization step before the clinic doors opened?\n\nBy the time the first patient arrived at 8:00 a.m., the technician |_____| every tray in the autoclave.",
    "had sterilized",
    "Past perfect ('had sterilized') marks an action completed prior to a second past event ('arrived').",
    [
      "has sterilized",
      "Present perfect anchors to the present moment rather than an 8:00 a.m. past cutoff.",
    ],
    [
      "will sterilize",
      "Future tense conflicts with the past arrival verb 'arrived'.",
    ],
    ["sterilizes", "Present tense mismatches the completed morning timeline."],
  ),
  direct(
    "time",
    "Which past participle correctly follows 'had' in the facility winter log?\n\nBecause standing condensation inside the unheated supply shed had |_____| overnight, staff inspected the valves at dawn.",
    "frozen",
    "The irregular verb 'freeze' takes the past participle 'frozen' after auxiliary 'had'.",
    [
      "froze",
      "'Froze' is the simple past tense and cannot follow auxiliary 'had' in standard English.",
    ],
    [
      "freezed",
      "'Freeze' is irregular; 'freezed' is a nonstandard regularization.",
    ],
    [
      "freezing",
      "Combining 'had' with 'freezing' forms an incomplete progressive without 'been'.",
    ],
  ),
  direct(
    "usage",
    "Which irregular verb form correctly describes resting calmly on the examination table?\n\nThe postoperative patient had |_____| quietly for twenty minutes before vitals were rechecked.",
    "lain",
    "Intransitive 'lie' (to recline) forms past participle 'lain' after 'had', whereas 'laid' requires a direct object.",
    [
      "laid",
      "'Laid' is the past participle of transitive 'lay' (to set something down) and requires an object.",
    ],
    ["lied", "'Lied' means told an untruth rather than reclined."],
    [
      "laying",
      "'Laying' is transitive and lacks the 'been' needed for a progressive verb phrase.",
    ],
  ),
  direct(
    "comparison",
    "Which preposition fits a comparison dividing grant funds across three rural clinics?\n\nThe state health grant was divided equally |_____| the three county clinics.",
    "among",
    "Standard formal usage chooses 'among' when distributing or relating three or more collective items as a group, and 'between' for two items or one-to-one links.",
    [
      "between",
      "'Between' normally links two entities or pairwise relationships rather than sharing across three clinics together.",
    ],
    [
      "within",
      "'Within' indicates interior location rather than equal distribution across recipients.",
    ],
    ["along", "'Along' denotes physical proximity beside a line or path."],
  ),
  direct(
    "time",
    "Which irregular past participle follows 'had' in the fluid-intake log?\n\nBefore noon, the dehydration patient had |_____| two full liters of oral rehydration solution.",
    "drunk",
    "'Drink' takes past participle 'drunk' after auxiliary 'had', whereas 'drank' is simple past.",
    ["drank", "'Drank' functions as simple past without auxiliary 'had'."],
    ["drinked", "'Drink' is an irregular verb; 'drinked' is nonstandard."],
    ["drinking", "'Had drinking' is ungrammatical without 'been'."],
  ),
  direct(
    "comparison",
    "Which adjective form avoids an improper double comparison in the triage policy summary?\n\nElectronic alerts proved |_____| at catching duplicate prescriptions than paper sticky notes.",
    "more effective",
    "Multisyllabic adjectives like 'effective' take 'more', never both 'more' and '-er'.",
    [
      "most effective",
      "The sentence explicitly compares two methods ('than paper sticky notes'), calling for comparative 'more', not superlative 'most'.",
    ],
    [
      "effectiver",
      "'Effective' takes 'more', not the inflectional '-er' suffix.",
    ],
    [
      "more effectively",
      "After linking verb 'proved', a predicate adjective ('effective') is needed rather than an adverb.",
    ],
  ),
];
