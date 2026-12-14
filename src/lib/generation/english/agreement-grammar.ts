import {
  direct,
  exercise,
  withGuidance,
  type Exercise,
  type Clause,
} from "./exercise";

const agreementSubjects = [
  [
    "a sample tray",
    "One of the trays",
    "fits through the hatch",
    "fit through the hatch",
    "have fit through the hatch",
  ],
  [
    "a station map",
    "The map of all the stations",
    "hangs over the counter",
    "hang over the counter",
    "have hung over the counter",
  ],
  [
    "a garden path",
    "The path between the garden beds",
    "ends at the fountain",
    "end at the fountain",
    "have ended at the fountain",
  ],
  [
    "a visitor log",
    "The log of all the visits",
    "contains the start times",
    "contain the start times",
    "have contained the start times",
  ],
  [
    "a set of field notes",
    "This set of notes",
    "covers the morning session",
    "cover the morning session",
    "have covered the morning session",
  ],
  [
    "a supply cabinet",
    "The cabinet of folding tables",
    "needs a new hinge",
    "need a new hinge",
    "have needed a new hinge",
  ],
  [
    "a field recording",
    "The recording of the interviews",
    "lasts one hour",
    "last one hour",
    "have lasted one hour",
  ],
  [
    "a stack of invoices",
    "The invoices in that stack",
    "contain the correct dates",
    "contains the correct dates",
    "has contained the correct dates",
  ],
  [
    "a garden bench",
    "The bolts under the bench",
    "need tightening",
    "needs tightening",
    "has needed tightening",
  ],
  [
    "a route sketch",
    "The arrows on the sketch",
    "point toward the staircase",
    "points toward the staircase",
    "has pointed toward the staircase",
  ],
  [
    "a set of coats",
    "The coats beside the locker",
    "belong to the helpers",
    "belongs to the helpers",
    "has belonged to the helpers",
  ],
  [
    "a volunteer roster",
    "The names on the roster",
    "appear in alphabetical order",
    "appears in alphabetical order",
    "has appeared in alphabetical order",
  ],
  [
    "a display case",
    "The pins in the case",
    "hold the fabric flat",
    "holds the fabric flat",
    "has held the fabric flat",
  ],
  [
    "a building directory",
    "The room numbers on the directory",
    "match the entries online",
    "matches the entries online",
    "has matched the entries online",
  ],
] as const;
const compoundSubjects: readonly Clause[] = [
  ["the evening routine note", "locking the doors", "switching off the lights"],
  ["the book donation guide", "sorting donated books", "labeling the shelves"],
  ["the daily accounting log", "checking the totals", "entering the dates"],
  ["the morning setup checklist", "raising the blinds", "turning on the lamps"],
  ["the closing procedure memo", "returning the keys", "filing the forms"],
  ["the front-desk checklist", "confirming bookings", "greeting visitors"],
  ["the gallery upkeep note", "dusting the cases", "replacing label cards"],
];
const pronouns: readonly (readonly [
  topic: string,
  antecedent: string,
  predicate: string,
  possessive: "its" | "their",
])[] = [
  ["a folding ladder", "The ladder", "has a label that gives", "its"],
  ["identical trolleys", "The trolleys", "have tags that show", "their"],
  ["a new printer", "The printer", "has a display that shows", "its"],
  ["trial booklets", "The booklets", "have covers that list", "their"],
  ["a sample freezer", "The freezer", "has a gauge that shows", "its"],
  [
    "a set of clipboards",
    "The clipboards",
    "have labels that identify",
    "their",
  ],
  ["a loaned tablet", "The tablet", "has a page that lists", "its"],
];

export function agreementExercises(): Exercise[] {
  return [
    ...agreementSubjects.map(
      ([topic, subject, correct, wrong, auxiliary], index) =>
        exercise(
          topic,
          "Which present-tense revision keeps the verb in agreement with the subject?",
          `${subject} |${wrong}|.`,
          correct,
          `The grammatical subject in “${subject}” is ${index < 7 ? "singular" : "plural"}. Its number determines the present-tense verb form.`,
          [
            [
              wrong,
              "The verb agrees with the nearer noun in the modifying phrase and disagrees with the grammatical subject.",
            ],
            [
              auxiliary,
              "The helping verb disagrees in number with the grammatical subject.",
            ],
            [
              `to ${index < 7 ? wrong : correct}`,
              "An infinitive cannot serve by itself as the finite verb of this sentence.",
            ],
          ],
        ),
    ),
    ...compoundSubjects.map(([topic, first, second]) =>
      exercise(
        topic,
        "Which underlined verb form is correct in this sentence?",
        `Both ${first} and ${second} |is required| every day.`,
        "are required",
        "Two distinct activities joined by both … and form a plural subject.",
        [
          ["is required", "Is takes a singular subject."],
          ["has been required", "Has is singular even when followed by been."],
          [
            "be required",
            "The bare form be does not complete this declarative sentence without another finite verb.",
          ],
        ],
      ),
    ),
    ...pronouns.map(([topic, antecedent, predicate, correct]) => {
      const wrong = correct === "its" ? "their" : "its";
      const wrongNumberRationale =
        correct === "its"
          ? `“Their” is plural and does not agree with the singular subject “${antecedent.toLowerCase()}.”`
          : `“Its” is singular and does not agree with the plural subject “${antecedent.toLowerCase()}.”`;
      const nonPossessiveRationale =
        correct === "its"
          ? "“It” is a personal pronoun with no possessive form and cannot modify “serial identification.”"
          : "“Them” is an object pronoun and cannot modify a noun phrase to show possession.";
      return {
        ...exercise(
          `the note about ${topic}`,
          "Which pronoun correctly completes the sentence?",
          `${antecedent} ${predicate} |${wrong}| serial identification.`,
          correct,
          `“${antecedent}” refers to ${correct === "its" ? "one thing and takes its" : "multiple things and takes their"}.`,
          [
            [wrong, wrongNumberRationale],
            [
              correct === "its" ? "it’s" : "they’re",
              "This contraction combines a subject pronoun with a verb and cannot mark possession.",
            ],
            [correct === "its" ? "it" : "them", nonPossessiveRationale],
          ],
        ),
        strategy: "antecedent" as const,
      };
    }),
  ];
}

export const agreementExercisesExtension = [
  direct(
    "proximity",
    "Which verb correctly completes the sentence?\n\nNeither the vent nor the window seals |_____| any evidence of moisture today.",
    "show",
    "The nearer subject, window seals, is plural and takes show.",
    ["shows", "Shows would agree with the more distant singular vent."],
    ["is showing", "The singular auxiliary is disagrees with seals."],
    ["to show", "An infinitive cannot serve as the sentence's finite verb."],
  ),
  direct(
    "proximity",
    "Choose the present-tense verb that correctly completes this schedule note.\n\nEither the student aides or their supervisor |_____| the tickets each morning.",
    "checks",
    "The singular supervisor is the nearer of the alternatives and takes checks.",
    [
      "check",
      "The form would match student aides, the more distant alternative.",
    ],
    [
      "are checking",
      "The auxiliary are cannot agree with singular supervisor.",
    ],
    [
      "to check",
      "This gives the sentence an infinitive without a finite verb.",
    ],
  ),
  direct(
    "subject",
    "What verb in the lab instructions agrees with each?\n\nEach of the new balance scales |_____| its own storage case.",
    "has",
    "Each is singular and takes has.",
    [
      "have",
      "Have mistakenly agrees with the plural noun scales in the of phrase.",
    ],
    ["are having", "The auxiliary are is plural, while each is singular."],
    ["having", "Having alone cannot act as the main verb."],
  ),
  direct(
    "subject",
    "Choose the verb that correctly completes the sentence in the simple present.\n\nThe review panel |_____| all requests at its weekly meeting.",
    "considers",
    "Panel functions as a singular unit and takes considers in formal American English.",
    [
      "consider",
      "This treats panel as plural even though it acts as one body here.",
    ],
    [
      "have considered",
      "Have is plural and the construction also changes the tense.",
    ],
    ["to consider", "An infinitive leaves the subject without a finite verb."],
  ),
  direct(
    "case",
    "Which pronoun joins Raul as a subject of will meet?\n\nAfter lunch, Raul and |_____| will meet the shipping clerk.",
    "I",
    "The compound subject requires the subject pronoun I.",
    ["me", "Me is an object pronoun."],
    [
      "myself",
      "Myself is reflexive or intensive and cannot replace I as an ordinary subject.",
    ],
    ["mine", "Mine indicates possession."],
  ),
  direct(
    "case",
    "Complete the message with the pronoun that receives sent.\n\nThe registrar sent Alia and |_____| a reminder yesterday.",
    "me",
    "Me is in the objective case because Alia and me together are the indirect object.",
    ["I", "I belongs in a subject position."],
    [
      "myself",
      "A reflexive pronoun would need I to be the sentence's subject.",
    ],
    [
      "mine",
      "Mine shows possession and does not identify the second recipient.",
    ],
  ),
  direct(
    "case",
    "The invitation is written in formal standard English. Which form follows the preposition for?\n\nFor |_____| did the coordinator reserve the front seat?",
    "whom",
    "Whom is the object of the preposition for.",
    [
      "who",
      "Who is the subject form and is unsuitable immediately after a preposition in formal prose.",
    ],
    [
      "whose",
      "Whose indicates possession and leaves the intended person unnamed here.",
    ],
    [
      "which",
      "Which asks for a selection from a specified set, and the invitation names no such set of people.",
    ],
  ),
  withGuidance(
    direct(
      "case",
      "Choose the pronoun that correctly completes the sentence.\n\nWe thanked the guide |_____| explained the diagram.",
      "who",
      "Who is the subject of explained inside the relative clause.",
      [
        "whom",
        "Whom is an object form and leaves explained without a subject.",
      ],
      [
        "whose",
        "Whose marks possession and normally modifies a following noun here.",
      ],
      [
        "which",
        "Which ordinarily refers to things in this construction, while guide names a person.",
      ],
    ),
    {
      hint: "Ask whether the pronoun performs or receives the action of the verb inside the relative clause.",
    },
  ),
  direct(
    "antecedent",
    "The two trays have different identification numbers. What possessive fits the report?\n\nThe trays, despite the new label on one case, retain |_____| original identification numbers.",
    "their",
    "The plural trays are the named possessors, so their is required.",
    ["its", "This could match one case but fails to match the trays."],
    ["they're", "This is a contraction for they are."],
    [
      "theirs",
      "The independent possessive theirs cannot directly modify identification numbers.",
    ],
  ),
  direct(
    "antecedent",
    "The cart owns the handle, and the sentence describes one cart. Which possessive fits?\n\nThe new cart beside the boxes has |_____| handle at the front.",
    "its",
    "Its is the singular possessive that points back to cart.",
    [
      "their",
      "Their could refer to the boxes, which are not the possessor named in the question.",
    ],
    ["it's", "This would expand to it is or it has."],
    ["it", "The object pronoun it does not show possession."],
  ),
  direct(
    "subject",
    "Which verb in the morning report is in simple present and agrees with a fraction of a mass noun?\n\nHalf of the insulation |_____| in the container after each delivery.",
    "remains",
    "With this use of half of, agreement follows the singular mass noun insulation.",
    [
      "remain",
      "Remain would fit a plural substance count expressed by a plural noun.",
    ],
    ["are remaining", "The plural auxiliary are conflicts with the mass noun."],
    ["to remain", "The infinitive fails to supply a finite verb."],
  ),
  direct(
    "subject",
    "Which form reports a growing number of requests in formal standard English?\n\nThe number of requests for large-print forms |_____| doubled since the move.",
    "has",
    "The singular head number takes singular has.",
    [
      "have",
      "This treats the noun requests inside the modifying phrase as the subject.",
    ],
    ["are", "Are cannot form a present-perfect active verb with doubled."],
    [
      "is",
      "Is doubled expresses a state or passive construction, while the sentence reports a change since a past event.",
    ],
  ),
  direct(
    "subject",
    "Choose the simple present verb that agrees with the actual subject in this sign.\n\nThe list of stops for the airport buses |_____| beside the door.",
    "hangs",
    "The singular subject list controls agreement even with the intervening plural buses.",
    ["hang", "Hang agrees with buses rather than the list."],
    ["have hung", "Have is plural and also creates a perfect-tense form."],
    ["hanging", "The participle leaves the sentence without a main verb."],
  ),
  direct(
    "subject",
    "Both charts register changes. What should replace the flawed verb in the caption?\n\nThe chart in the folder and the chart on the wall |shows| the same pattern.",
    "show",
    "Two noun phrases connected by and refer to separate charts and take a plural verb.",
    ["shows", "Shows agrees with a singular chart."],
    ["has shown", "Has is singular even when it helps form the perfect tense."],
    [
      "showing",
      "A participle without an auxiliary does not complete the main clause.",
    ],
  ),
  direct(
    "basicAgreement",
    "Find the word that agrees with the plural volunteers in the attendance note.\n\nThe volunteers at the desk |_____| ready to open the doors.",
    "are",
    "The plural subject volunteers takes are in the present tense.",
    [
      "is",
      "Is is reserved for a singular subject or third-person singular pronoun.",
    ],
    ["am", "Am agrees with the first-person pronoun I."],
    [
      "be",
      "The base form be does not complete this declarative clause by itself.",
    ],
  ),
];
