import {
  direct,
  exercise,
  withGuidance,
  type Exercise,
  type Clause,
} from "./exercise";

const clausePairs: readonly Clause[] = [
  [
    "a flooded path",
    "The river covered the lower path",
    "a ranger closed the gate",
  ],
  [
    "a survey deadline",
    "The survey closed at noon",
    "the analyst exported the responses at one",
  ],
  [
    "a broken latch",
    "The latch failed during the inspection",
    "a technician tagged the storage box",
  ],
  [
    "a windy rehearsal",
    "The wind toppled the music stand",
    "the conductor moved the rehearsal indoors",
  ],
  [
    "an empty dispenser",
    "The dispenser ran out of labels",
    "the clerk opened a spare roll",
  ],
  [
    "a distant bus stop",
    "The closest stop was three blocks away",
    "the guide marked the walking route",
  ],
  [
    "a faulty projector",
    "The projector stopped working",
    "a student read the notes aloud",
  ],
];

const lists: readonly Clause[] = [
  [
    "a repair kit",
    "The repair kit held three tools",
    "a wrench, a file, and a mallet",
  ],
  [
    "a planting station",
    "The gardener set out three supplies",
    "a trowel, a tray, and a scoop",
  ],
  ["a rain shelter", "The shelter requires two materials", "canvas and rope"],
  [
    "a drawing lesson",
    "The instructor assigned two subjects",
    "a pine cone and a leaf",
  ],
  ["a supply shelf", "The shelf holds three sizes", "small, medium, and large"],
  [
    "a school fair",
    "The organizers asked for three items",
    "a pencil, a ruler, and a clipboard",
  ],
  [
    "a travel display",
    "The exhibit features two objects",
    "a compass and a map",
  ],
];

const possessorPairs: readonly (readonly [
  topic: string,
  owner: string,
  object: string,
])[] = [
  ["shared keys", "caretakers", "keys"],
  ["shared shelves", "archivists", "shelves"],
  ["shared lockers", "inspectors", "lockers"],
  ["shared stools", "painters", "stools"],
  ["shared badges", "guides", "badges"],
  ["shared charts", "analysts", "charts"],
  ["shared carts", "custodians", "carts"],
];

const introductoryClauses: readonly Clause[] = [
  [
    "a shuttle arrival",
    "When the last shuttle arrived",
    "the attendant counted the passengers",
  ],
  [
    "a drill announcement",
    "Before the supervisor began the drill",
    "the receptionist checked the intercom",
  ],
  [
    "a trail inspection",
    "After the crew removed the branch",
    "the ranger reopened the trail",
  ],
  [
    "an evening performance",
    "Although the curtain rose late",
    "the audience stayed seated",
  ],
  [
    "a circuit demonstration",
    "Once the teacher connected the switch",
    "the indicator came on",
  ],
  [
    "a damaged form",
    "Because the form had a torn corner",
    "the clerk copied it",
  ],
  [
    "a garden opening",
    "As soon as the gate opened",
    "the visitors formed a line",
  ],
];

export function punctuationExercises(): Exercise[] {
  return [
    ...clausePairs.map(([topic, first, second]) =>
      exercise(
        topic,
        "Which revision joins the underlined independent clauses without adding words?",
        `|${first}, ${second}|.`,
        `${first}; ${second}`,
        "A semicolon can connect two closely related independent clauses.",
        [
          [
            `${first}, ${second}`,
            "A comma alone between independent clauses creates a comma splice.",
          ],
          [
            `${first} ${second}`,
            "Both clauses can stand alone, so putting them together without punctuation creates a fused sentence.",
          ],
          [
            `${first}. ${second}`,
            "A period would require the next sentence to start with a capital letter.",
          ],
        ],
      ),
    ),
    ...lists.map(([topic, first, second]) =>
      exercise(
        topic,
        "Which revision uses the standard punctuation mark to introduce the list?",
        `|${first}; ${second}|.`,
        `${first}: ${second}`,
        "The lead-in is a complete clause, so a colon may introduce the list that explains it.",
        [
          [
            `${first}; ${second}`,
            "The words after the semicolon form a list and have no verb to make them a complete clause.",
          ],
          [
            `${first}. ${second}`,
            "The list would be left as a fragment after a period.",
          ],
          [
            `${first} ${second}`,
            "The completed lead-in and the list need an explicit punctuation boundary.",
          ],
        ],
      ),
    ),
    ...possessorPairs.map(([topic, owner, object]) =>
      exercise(
        `the note about ${topic}`,
        "Which revision shows that several people jointly own the listed items?",
        `The |${owner} ${object}| were moved before the audit.`,
        `${owner}’ ${object}`,
        `Because “${owner}” is already plural and ends in s, place the possessive apostrophe after that s.`,
        [
          [
            `${owner} ${object}`,
            "This leaves the relationship between the owners and the items unmarked.",
          ],
          [
            `${owner.slice(0, -1)}’s ${object}`,
            "The apostrophe before s marks a single owner.",
          ],
          [
            `${owner}’s ${object}`,
            "A regular plural that already ends in s takes an apostrophe alone.",
          ],
        ],
      ),
    ),
    ...introductoryClauses.map(([topic, first, second]) =>
      exercise(
        topic,
        "Which replacement correctly marks the end of the introductory dependent clause?",
        `|${first} ${second}|.`,
        `${first}, ${second}`,
        "Use a comma after an introductory dependent clause before the independent clause begins.",
        [
          [
            `${first} ${second}`,
            "This omits the comma that signals the boundary after the introductory dependent clause.",
          ],
          [
            `${first}; ${second}`,
            "The lead-in is dependent, so it cannot stand on one side of a semicolon.",
          ],
          [
            `${first}. ${second}`,
            "A period would leave the opening dependent clause as a sentence fragment.",
          ],
        ],
      ),
    ),
  ];
}

export const punctuationExercisesExtension = [
  direct(
    "clause",
    "Which replacement correctly joins the two independent clauses into one sentence?\n\nThe reader jammed|, therefore|, the aide entered the badge numbers by hand.",
    "; therefore",
    "A semicolon joins the independent clauses, and the existing comma sets off therefore.",
    [
      ", therefore",
      "A comma alone creates a splice because therefore is a conjunctive adverb.",
    ],
    [" therefore", "The clauses would run together without a boundary."],
    [
      "; and therefore,",
      "The added comma produces two adjacent commas at the boundary of the replacement.",
    ],
  ),
  direct(
    "clause",
    "Keep the two events in one sentence with no added words. How should the fused sentence in the lab log be repaired?\n\nThe timer sounded| the| technician lifted the lid.",
    "; the",
    "A semicolon separates independent clauses while keeping them in one sentence.",
    [", the", "A comma alone creates a comma splice."],
    [". The", "A period would split the two events into separate sentences."],
    [" the", "Leaving out punctuation fuses the complete clauses."],
  ),
  direct(
    "restrictive",
    "The memo concerns only aides who work at night. Which replacement preserves that limitation?\n\nThe aides|, who work at night,| receive a separate schedule.",
    " who work at night",
    "Without commas, the relative clause restricts the group to aides who work at night.",
    [
      ", who work at night,",
      "The paired commas present night work as extra information about all the aides.",
    ],
    [
      ", who work at night",
      "A single opening comma does not correctly set off a nonrestrictive clause.",
    ],
    [
      " who work at night,",
      "The closing comma alone separates the subject phrase from receive.",
    ],
  ),
  direct(
    "restrictive",
    "The writer is adding background about a clinic already identified by name. How should the Elm Clinic sentence punctuate the extra information?\n\nElm Clinic| which opened in 1984| serves two neighborhoods.",
    ", which opened in 1984,",
    "Paired commas set off an opening date that supplies additional information about the named clinic.",
    [
      " which opened in 1984",
      "This form presents the date as necessary to identify the clinic.",
    ],
    [
      ", which opened in 1984",
      "The additional description has an opening comma but no closing comma.",
    ],
    [
      " which opened in 1984,",
      "A final comma alone interrupts the subject and its predicate.",
    ],
  ),
  direct(
    "colon",
    "Which replacement correctly punctuates the sentence before the list of supplies?\n\nThe cart includes|:| towels, labels, and extra pens.",
    "No punctuation",
    "The list is the direct object of includes, so no punctuation separates the verb from the list.",
    [
      "A colon",
      "The words “The cart includes” are an incomplete lead-in, so a colon cannot introduce the list.",
    ],
    [
      "A semicolon",
      "Neither side of the proposed semicolon constitutes a complete sentence.",
    ],
    ["A comma", "A lone comma would separate the verb from its direct object."],
  ),
  direct(
    "colon",
    "Which mark correctly separates the two parts of the route notice?\n\nThe route has one change|;| the last stop moves to Linden Avenue.",
    "A colon",
    "A colon conventionally introduces an explanation promised by a complete lead-in.",
    [
      "An apostrophe",
      "An apostrophe marks possession or omitted letters, neither of which is needed here.",
    ],
    [
      "A slash",
      "A slash commonly shows alternatives or compact units rather than introducing an explanation.",
    ],
    ["A comma", "A lone comma would splice two independent clauses."],
  ),
  direct(
    "compound",
    "How should the newsletter write the modifier immediately before workshop?\n\nStaff may sign up for a |two hour| workshop on report writing.",
    "two-hour",
    "Two-hour functions as a single compound adjective before workshop.",
    [
      "two hours",
      "The plural noun phrase works as a duration after the verb and not as this prenominal modifier.",
    ],
    [
      "two-hours",
      "Pluralizing the noun inside a hyphenated compound modifier is incorrect; the noun stays singular, as in two-hour.",
    ],
    [
      "two hour",
      "Standard form joins the words of this attributive measurement with a hyphen.",
    ],
  ),
  direct(
    "compound",
    "Choose the form that describes how the instructions were written.\n\nThe volunteers followed the |clearly-worded| instructions on the storage bins.",
    "clearly worded",
    "An -ly adverb such as clearly modifies worded directly, so no hyphen joins them.",
    [
      "clearly-worded",
      "The -ly ending already shows that clearly modifies worded.",
    ],
    [
      "clear worded",
      "Clear is an adjective and cannot express how the instructions were worded here.",
    ],
    [
      "clear-worded",
      "A hyphen does not turn clear into the adverb required by this construction.",
    ],
  ),
  direct(
    "apostrophe",
    "Several children share the table in the activity room. Which form shows who uses it?\n\nThe staff cleaned the |childrens| table after lunch.",
    "children's",
    "Children is an irregular plural that takes apostrophe-s in the possessive.",
    ["child's", "This marks possession by a single child."],
    [
      "childrens'",
      "Children is already plural and does not take an added s before the apostrophe.",
    ],
    [
      "childrens",
      "This spelling neither forms the correct plural nor marks possession.",
    ],
  ),
  withGuidance(
    direct(
      "apostrophe",
      "Which form of the highlighted word correctly completes the sentence about the building?\n\nBoth |entrance's| open onto Bay Street.",
      "entrances",
      "A regular plural needs an s without an apostrophe.",
      [
        "entrance's",
        "This could represent a singular possessive or contraction.",
      ],
      [
        "entrances'",
        "This marks plural possession, which the sentence does not express.",
      ],
      ["entrance", "The singular noun conflicts with both."],
    ),
    {
      question: "How many entrances does the sentence describe?",
      hint: "Decide whether the noun is a simple plural or shows possession before adding any apostrophe.",
      reflectionPrompt:
        "When does a plural noun take an s without an apostrophe?",
    },
  ),
  direct(
    "compound",
    "Which form correctly writes the compound modifier before display?\n\nThe class looked at a |two dimensional| display before comparing it with the model.",
    "two-dimensional",
    "The hyphen groups two and dimensional as one modifier of display.",
    [
      "two dimensional",
      "Leaving the terms open fails to show the compound modifier explicitly.",
    ],
    [
      "two-dimensions",
      "Dimensions is a plural noun and cannot modify display; the compound adjective uses the singular form dimensional.",
    ],
    [
      "two dimensions",
      "The plural noun phrase cannot serve as this attributive adjective as written.",
    ],
  ),
  direct(
    "restrictive",
    "How should the notice punctuate the condition that identifies which classrooms will be inspected?\n\nClassrooms| that have ceiling leaks,| will be inspected first.",
    " that have ceiling leaks",
    "The condition defines the subset of classrooms and belongs next to the noun without commas.",
    [
      ", that have ceiling leaks,",
      "The commas mark incidental information, which conflicts with the intended subset and with this use of that.",
    ],
    [
      "; that have ceiling leaks",
      "A semicolon cannot separate a relative clause from its antecedent.",
    ],
    [
      " that have ceiling leaks,",
      "The unwanted comma separates the full subject phrase from will be inspected.",
    ],
  ),
  direct(
    "clause",
    "Which correction uses a coordinating conjunction to connect the two independent observations?\n\nThe paper log is complete|, the| digital log still has gaps.",
    ", but the",
    "A comma plus but joins the two independent clauses and signals contrast.",
    [
      "; the",
      "The semicolon joins the clauses but omits the requested coordinating conjunction.",
    ],
    [
      " but, the",
      "The comma belongs before the conjunction joining the two clauses.",
    ],
    [", the", "A lone comma joins the clauses incorrectly."],
  ),
  direct(
    "intro",
    "Choose the punctuation that marks the boundary after the opening condition in this reminder.\n\nIf the front door is locked|_____| use the entrance beside the loading dock.",
    "A comma",
    "If introduces a dependent clause, and a comma separates this opening clause from the imperative.",
    ["A semicolon", "The opening condition cannot stand alone."],
    ["A period", "A period leaves an introductory fragment."],
    ["An apostrophe", "Nothing is possessive or contracted at this boundary."],
  ),
  direct(
    "clause",
    "Which boundary correctly punctuates the sentence about unavailable equipment and keeps the word nevertheless?\n\nThe equipment was unavailable|, nevertheless,| the class finished the demonstration.",
    "; nevertheless,",
    "A semicolon separates the independent clauses and a comma follows the conjunctive adverb.",
    [
      ", nevertheless;",
      "The semicolon falls after the adverb, separating it from the clause it introduces.",
    ],
    [
      ", nevertheless,",
      "The commas leave an independent clause on each side without a valid join.",
    ],
    [
      " nevertheless,",
      "The first independent clause has no punctuation boundary.",
    ],
  ),
];
