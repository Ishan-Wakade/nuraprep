import {
  direct,
  exercise,
  withGuidance,
  type Exercise,
  type Clause,
} from "./exercise";

const parallelRows: readonly (readonly [
  string,
  string,
  string,
  string,
  string,
])[] = [
  [
    "a bike inspection",
    "the mechanic",
    "check the brakes",
    "oil the chain",
    "tighten the seat",
  ],
  [
    "an archive transfer",
    "the assistant",
    "number the boxes",
    "record the dates",
    "lock the cabinet",
  ],
  [
    "a stage setup",
    "the coordinator",
    "place the chairs",
    "test the microphones",
    "open the doors",
  ],
  [
    "a seed display",
    "the gardener",
    "fill the trays",
    "label the samples",
    "water the seeds",
  ],
  [
    "a shuttle departure",
    "the driver",
    "count the riders",
    "close the doors",
    "check the mirrors",
  ],
  [
    "a ceramics workshop",
    "the tutor",
    "prepare the clay",
    "cover the benches",
    "collect the tools",
  ],
  [
    "a printing job",
    "the clerk",
    "load the paper",
    "align the tray",
    "run a test page",
  ],
];

const modifierRows: readonly Clause[] = [
  [
    "a leaking roof",
    "Inspecting the attic",
    "the caretaker found a wet patch above the landing",
  ],
  [
    "an old photograph",
    "Looking through the album",
    "the archivist noticed a date on the back of a print",
  ],
  [
    "a missing book",
    "Checking the return bin",
    "the librarian found the book under a stack of newspapers",
  ],
  [
    "a power outage",
    "Walking through the hall",
    "the electrician spotted a dark exit sign",
  ],
  [
    "a cracked tile",
    "Sweeping the entrance",
    "the custodian uncovered a crack by the mat",
  ],
  [
    "a draft map",
    "Reviewing the draft",
    "the designer found two streets with the same label",
  ],
  [
    "a noisy cart",
    "Testing the cart on the ramp",
    "the mechanic traced the noise to a rear wheel",
  ],
];
const fragmentRows: readonly (readonly [string, string, string, string])[] = [
  [
    "a torn window shade",
    "the shade tore",
    "the custodian removed it",
    "Because",
  ],
  [
    "a shelf adjustment",
    "the shelf was too low",
    "the carpenter raised it",
    "Because",
  ],
  [
    "a late delivery",
    "the shipment arrived",
    "the clerk checked the invoice",
    "When",
  ],
  [
    "a room cleanup",
    "the last class ended",
    "the volunteers swept the floor",
    "After",
  ],
  [
    "a reading booth",
    "the booth was small",
    "two readers could sit inside",
    "Although",
  ],
  [
    "a drawer repair",
    "the latch was loose",
    "the carpenter tightened the screws",
    "Because",
  ],
  ["a night rehearsal", "the director arrived", "the rehearsal began", "When"],
];
const coordinationRows: readonly (readonly [string, string, string, string])[] =
  [
    [
      "a repaired clock",
      "The clock looked old",
      "it kept accurate time",
      "but",
    ],
    [
      "an updated map",
      "The print was small",
      "every street name was legible",
      "but",
    ],
    [
      "a weatherproof box",
      "Rain reached the porch",
      "the supplies stayed dry",
      "but",
    ],
    [
      "a budget meeting",
      "The figures did not reconcile",
      "the board delayed the vote",
      "so",
    ],
    [
      "a receipt paper check",
      "The register needed more paper",
      "the clerk loaded a fresh roll",
      "so",
    ],
    [
      "a labeling error",
      "Two labels were reversed",
      "the assistant corrected the display",
      "so",
    ],
    [
      "an outdoor lesson",
      "The group could study the tree indoors from photographs",
      "it could examine the tree outside",
      "or",
    ],
  ];

export function sentenceExercises(): Exercise[] {
  return [
    ...parallelRows.map(([topic, actor, first, second, third]) => {
      const [verb, ...rest] = third.split(" ");
      const participle =
        verb === "run" ? "running" : `${verb.replace(/e$/, "")}ing`;
      const gerund = `${participle} ${rest.join(" ")}`;
      return exercise(
        topic,
        "Which revision makes all three actions grammatically parallel?",
        `Before opening, ${actor} must |${first}, ${second}, and ${gerund}|.`,
        `${first}, ${second}, and ${third}`,
        `All three actions follow must, so each begins with a plain verb form, as in “${first}.”`,
        [
          [
            `${first}, ${second}, and ${gerund}`,
            "The last action switches to an -ing form while the first two use plain verbs.",
          ],
          [
            `to ${first}, ${second}, and ${third}`,
            "The modal must takes a plain verb with no to.",
          ],
          [
            `${first}, ${second}, and to ${third}`,
            "Adding to before the third action breaks the pattern shared by the first two verbs.",
          ],
        ],
      );
    }),
    ...modifierRows.map(([topic, modifier, clause]) => {
      const action = modifier.charAt(0).toLowerCase() + modifier.slice(1);
      return exercise(
        topic,
        "Which revision attaches the opening action to the person who performed it?",
        `|${modifier}, a discovery was made|.`,
        `${modifier}, ${clause}`,
        "The person performing the action in the introductory modifier appears immediately after the comma.",
        [
          [
            `${modifier}, a discovery was made`,
            "The words after the modifier describe a discovery instead of naming the person performing the opening action.",
          ],
          [
            `${modifier}, it was clear that ${clause}`,
            "The placeholder subject it still leaves the opening action unattached to the person doing it.",
          ],
          [
            `While ${action}, there was a discovery`,
            "There was does not name an actor for the introductory modifier.",
          ],
        ],
      );
    }),
    ...fragmentRows.map(([topic, first, second, conjunction]) =>
      exercise(
        topic,
        "Which revision turns the underlined fragments and statements into one complete sentence?",
        `|${conjunction} ${first}. ${second}|.`,
        `${conjunction} ${first}, ${second}`,
        `“${conjunction} ${first}” is a dependent clause and needs the following independent clause to complete the sentence.`,
        [
          [
            `${conjunction} ${first}. ${second}`,
            "The opening words form a dependent clause and cannot stand alone before a period.",
          ],
          [
            `${conjunction} ${first}; ${second}`,
            "A semicolon cannot join the opening dependent clause to the complete sentence.",
          ],
          [
            `${conjunction} ${first}, because ${second}`,
            "Adding because leaves two dependent clauses and no independent clause.",
          ],
        ],
      ),
    ),
    ...coordinationRows.map(([topic, first, second, connector]) =>
      exercise(
        topic,
        "Which revision repairs the run-on while preserving the relationship between the ideas?",
        `|${first} ${second}|.`,
        `${first}, ${connector} ${second}`,
        `Both parts are independent clauses. The conjunction “${connector}” shows their intended relationship, and the comma signals the boundary.`,
        [
          [`${first}, ${second}`, "A comma by itself produces a comma splice."],
          [
            `${first} ${second}`,
            "The independent clauses have no boundary in this version.",
          ],
          [
            `${first}; ${connector === "so" ? "nevertheless" : connector === "or" ? "therefore" : "similarly"}, ${second}`,
            "This transition signals a different relationship from the one between the original ideas.",
          ],
        ],
      ),
    ),
  ];
}

function classify(
  prompt: string,
  sentence: string,
  correct: string,
  explanation: string,
  details: [string, string, string, string],
): Exercise {
  const types = ["Simple", "Compound", "Complex", "Compound-complex"];
  const alternatives = types.flatMap((type, index) =>
    type === correct ? [] : [[type, details[index]] as const],
  );
  return direct(
    "classify",
    `${prompt}\n\n${sentence}`,
    correct,
    explanation,
    alternatives[0],
    alternatives[1],
    alternatives[2],
  );
}

export const sentenceExercisesExtension = [
  classify(
    "The equipment log gives two actions to one technician. How should the editor classify the complete sentence?",
    "The technician |tagged the cart and checked the wheels| before opening.",
    "Simple",
    "A single subject has two coordinated verbs inside one independent clause.",
    [
      "",
      "Checked the wheels has no separate stated subject.",
      "Before opening is a phrase without its own subject and finite verb.",
      "The sentence has only one independent clause and no dependent clause.",
    ],
  ),
  classify(
    "How should the editor classify the sentence in this notice about a relocated lecture?",
    "The lecture moved upstairs, |and the elevator stayed open| after six.",
    "Compound",
    "The sentence joins two independent clauses with and.",
    [
      "And joins two complete clauses, each with a subject and verb.",
      "",
      "After six is a prepositional phrase.",
      "There are two independent clauses but no dependent clause.",
    ],
  ),
  classify(
    "Classify the sentence in which the revised schedule depends on the training session ending.",
    "Once the training session ends, |the new schedule will take effect| the following day.",
    "Complex",
    "Once introduces a dependent clause followed by one independent clause.",
    [
      "The introductory condition has its own subject and finite verb.",
      "The once clause cannot stand on its own.",
      "",
      "The sentence contains only one independent clause.",
    ],
  ),
  classify(
    "What is the sentence type of this account of the shuttle's arrival?",
    "When the shuttle arrived, the guard opened the gate, |and the visitors crossed the yard| in pairs.",
    "Compound-complex",
    "The introductory when clause is dependent, and the guard and visitor clauses can each stand alone.",
    [
      "The sentence has several clauses with their own subjects and verbs.",
      "The when clause adds a dependent clause.",
      "The two complete main clauses make this more than a complex sentence.",
      "",
    ],
  ),
  classify(
    "How should the editor classify the gallery sentence in the display label?",
    "The small gallery |displays masks from several regions| during the summer.",
    "Simple",
    "Displays is the only finite verb and gallery is its subject.",
    [
      "",
      "No conjunction joins independent clauses.",
      "The phrases describing the masks and the season have no finite verb.",
      "The label contains only one clause.",
    ],
  ),
  classify(
    "Identify how the curator combines the description of light and the condition for viewing the print.",
    "The colors are difficult to distinguish |unless a lamp shines| directly on the print.",
    "Complex",
    "One independent clause connects to a dependent condition introduced by unless.",
    [
      "Lamp shines has a finite verb and its own subject.",
      "The clause beginning with unless depends on the rest of the sentence.",
      "",
      "There is only one independent clause.",
    ],
  ),
  direct(
    "modifier",
    "The observer both approached the tank and noticed the valve. Which revision makes the observer the actor in both parts?\n\nWhile approaching the tank, |a loose valve was noticed| near the base.",
    "While approaching the tank, the observer noticed a loose valve near the base.",
    "The subject is the observer, who both approaches the tank and notices the valve.",
    [
      "While approaching the tank, the loose valve became visible to the observer.",
      "It makes the loose valve the subject, which would have to approach the tank.",
    ],
    [
      "While approaching the tank, it was possible to see a loose valve near the base.",
      "The placeholder it supplies no actor for approaching.",
    ],
    [
      "While the valve approached the tank, the observer noticed its loose base.",
      "This changes both what moved and what was loose.",
    ],
  ),
  withGuidance(
    direct(
      "modifier",
      "Only the photos taken on Monday should be cataloged. Which rewrite makes the timing refer to the photos?\n\nThe archivist will catalog |the photos on Monday| for the anniversary exhibit.",
      "For the anniversary exhibit, the archivist will catalog the photos taken on Monday.",
      "Taken on Monday directly modifies the photos and limits the cataloging to that set.",
      [
        "On Monday, the archivist will catalog the photos for the anniversary exhibit.",
        "Moving the phrase to the front attaches Monday to cataloging.",
      ],
      [
        "The archivist will catalog the photos for Monday's anniversary exhibit.",
        "This says the exhibit is on Monday.",
      ],
      [
        "For the anniversary exhibit on Monday, the archivist will catalog the photos.",
        "Monday again dates the exhibit rather than the taking of the photos.",
      ],
    ),
    {
      question:
        "Which noun should the phrase on Monday limit: the cataloging or the photos?",
      hint: "Identify the noun the timing phrase is meant to describe, then check whether each choice keeps the phrase attached to that noun.",
      reflectionPrompt:
        "How does moving a modifying phrase change which noun it limits?",
    },
  ),
  direct(
    "parallel",
    "What phrase completes the report's list of three responsibilities in parallel form?\n\nFiling specimens, entering accession numbers, and |to reconcile| inventory are daily responsibilities.",
    "reconciling",
    "Reconciling follows the same -ing pattern as filing and entering.",
    [
      "to reconcile",
      "This infinitive breaks the pattern established by the first two items.",
    ],
    ["reconciles", "The finite verb does not name an activity in the list."],
    [
      "reconciled",
      "The past form does not function as a parallel name for an ongoing responsibility.",
    ],
  ),
  withGuidance(
    direct(
      "parallel",
      "Use a parallel series of three qualities to describe the survey. Which replacement completes the sentence?\n\nThe new questions are brief, specific, and |can be answered easily| by volunteers.",
      "easy to answer",
      "Easy is an adjective like brief and specific, and to answer completes its meaning.",
      [
        "answered easily",
        "This participial expression says the questions have been or are being answered, rather than describing their ease.",
      ],
      [
        "can be answered easily",
        "This is a finite predicate and does not match the adjective series.",
      ],
      [
        "will answer easily",
        "This implies that the questions themselves perform the answering.",
      ],
    ),
    {
      hint: "Check whether each item in the list has the same grammatical form, and identify the form that brief and specific share.",
    },
  ),
  direct(
    "clause",
    "Which ending turns the note about missing labels into a complete sentence?\n\nAlthough the shipment arrived intact|_____|",
    ", three boxes lacked labels.",
    "The independent clause completes the concession introduced by although.",
    [
      ", with no visible damage.",
      "The added prepositional phrase leaves the although clause dependent.",
    ],
    [
      " and appeared ready to unpack.",
      "The added verb still belongs to the dependent although clause.",
    ],
    [
      ", despite the long journey.",
      "The despite phrase adds detail without supplying an independent clause.",
    ],
  ),
  direct(
    "clause",
    "Choose the revision that supplies a main clause for this observation about the entrance.\n\n|Because the entrance faced west| during the afternoon inspection.",
    "Because the entrance faced west, the glare obscured the sign during the afternoon inspection.",
    "The glare obscured the sign can stand independently and completes the thought.",
    [
      "Because the entrance faced west and the glare obscured the sign during the afternoon inspection.",
      "Both subjects and verbs remain inside the because clause.",
    ],
    [
      "Because the entrance faced west, with glare on the sign during the afternoon inspection.",
      "The with phrase contains no independent clause.",
    ],
    [
      "Because the entrance faced west, causing glare on the sign during the afternoon inspection.",
      "Causing introduces a participial phrase rather than an independent clause.",
    ],
  ),
  classify(
    "The librarian's note includes an action and an obstacle. How is its sentence structured?",
    "Although all the copies were borrowed, |the librarian took names, and a volunteer called other branches| before closing.",
    "Compound-complex",
    "Although starts a dependent clause, and the librarian and volunteer each head an independent clause.",
    [
      "The sentence has three subject–verb pairs.",
      "This choice omits the dependent clause introduced by although.",
      "This choice accounts for only one independent clause.",
      "",
    ],
  ),
  classify(
    "Classify the revised sentence about two recordings. Pay attention to the words after but.",
    "The scout found the first recording |but misplaced the second| during the move.",
    "Simple",
    "The same subject performs found and misplaced in one independent clause.",
    [
      "",
      "The words after but do not have their own subject.",
      "During the move is a phrase rather than a dependent clause.",
      "The predicate has two verbs but the sentence contains only one clause.",
    ],
  ),
  direct(
    "intro",
    "Which opening word turns the rain statement into a dependent clause?\n\n|_____| the rain stopped, the crew reopened the courtyard.",
    "After",
    "After makes the first clause depend on the crew's main action for completion.",
    [
      "Then",
      "Then is an adverb and leaves the two independent clauses joined by a comma alone.",
    ],
    ["Indeed", "Indeed emphasizes a statement and does not make it dependent."],
    [
      "Still",
      "Still can mark contrast but does not subordinate the first clause.",
    ],
  ),
];
