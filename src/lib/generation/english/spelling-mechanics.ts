import { direct, exercise, withGuidance, type Exercise } from "./exercise";

const spelling: readonly (readonly [
  string,
  string,
  string,
  string,
  string,
  string,
  string,
])[] = [
  [
    "a covered walkway",
    "The architect drew a |sketch| of the covered walkway.",
    "sketch",
    "skecth",
    "scetch",
    "sketsh",
    "The consonant sound at the end of this word is spelled with -tch.",
  ],
  [
    "a document handoff",
    "Use a sealed envelope to |transfer| the documents.",
    "transfer",
    "transfur",
    "transer",
    "transferre",
    "The standard form is transfer, with the prefix trans- and the ending -fer.",
  ],
  [
    "a labeled envelope",
    "Please |address| the envelope to the volunteer coordinator.",
    "address",
    "adress",
    "addres",
    "adddress",
    "Address contains both a double d and a double s.",
  ],
  [
    "a building safety review",
    "The |inspection| begins at the north entrance.",
    "inspection",
    "inspecktion",
    "inspectshun",
    "inspetion",
    "Inspection preserves inspect before the ending -ion.",
  ],
  [
    "a monthly community update",
    "The |newsletter| will include a photo from the cleanup.",
    "newsletter",
    "newslatter",
    "newsleter",
    "newletter",
    "Newsletter is a compound formed from news and letter.",
  ],
  [
    "an elevator repair",
    "The technician will |replace| the damaged elevator button.",
    "replace",
    "replase",
    "replae",
    "repleace",
    "Replace combines the prefix re- with the unchanged word place.",
  ],
  [
    "a building entrance plan",
    "The east entrance is |accessible| by ramp.",
    "accessible",
    "acessible",
    "accessable",
    "accesible",
    "Accessible preserves the spelling of access and takes the ending -ible.",
  ],
  [
    "a schedule conflict",
    "We must |accommodate| two separate orientation groups.",
    "accommodate",
    "acommodate",
    "accomodate",
    "accommadate",
    "Accommodate contains both a double c and a double m.",
  ],
  [
    "a supply order",
    "Our |inventory| shows enough folders for the workshop.",
    "inventory",
    "inventary",
    "inventtory",
    "inventery",
    "Inventory has the base letters invent followed by -ory.",
  ],
  [
    "a garden planning group",
    "The |committee| meets in the greenhouse on Monday.",
    "committee",
    "comittee",
    "commitee",
    "committe",
    "Committee has two m letters, two t letters, and two e letters at the end.",
  ],
  [
    "a library delivery",
    "The library expects to |receive| two boxes of maps.",
    "receive",
    "recieve",
    "receeve",
    "receve",
    "Receive uses the sequence -cei- after the prefix re-.",
  ],
  [
    "an afternoon orientation",
    "Check the revised |schedule| before leaving your desk.",
    "schedule",
    "schedual",
    "scedule",
    "shedule",
    "Schedule begins with sch- and ends in -dule.",
  ],
  [
    "a facilities report",
    "The |maintenance| report lists two recurring problems.",
    "maintenance",
    "maintainance",
    "maintenence",
    "maintnance",
    "The standard spelling changes maintain to the stem mainten- before -ance.",
  ],
  [
    "a table of figures",
    "Pay close attention to the |column| on the right.",
    "column",
    "colum",
    "collumn",
    "colmun",
    "Column ends with -mn, even though the final n is silent.",
  ],
  [
    "a meeting outline",
    "The draft includes a |separate| heading for each proposal.",
    "separate",
    "seperate",
    "seperrate",
    "separrate",
    "Separate has the middle letter sequence -par- with a single r.",
  ],
  [
    "a damaged package",
    "The corner of the box was |noticeably| dented.",
    "noticeably",
    "noticably",
    "noticeabally",
    "noticibly",
    "Noticeably retains the e in notice before the ending -ably.",
  ],
  [
    "a gallery announcement",
    "Visitors may view the photographs during the |exhibition|.",
    "exhibition",
    "exibition",
    "exhabition",
    "exhibbition",
    "Exhibition preserves the spelling of exhibit before -ion.",
  ],
  [
    "a safety checklist",
    "The checklist identifies each |necessary| inspection.",
    "necessary",
    "neccessary",
    "necesary",
    "neccesary",
    "Necessary has one c followed by a double s.",
  ],
  [
    "a payment record",
    "Keep the |receipt| until the account is reconciled.",
    "receipt",
    "reciept",
    "receit",
    "recipt",
    "Receipt contains the sequence -cei- followed by a silent p and a final t.",
  ],
  [
    "a revised estimate",
    "The contractor supplied an |approximate| cost for the new rail.",
    "approximate",
    "aproximate",
    "approximatte",
    "approxcimate",
    "Approximate begins with app- and keeps the sequence -xim-.",
  ],
  [
    "a calendar reminder",
    "The |principal| thanked the students at the assembly.",
    "principal",
    "principle",
    "prinsipal",
    "princapal",
    "Principal names the head of a school. A principle is a rule or belief.",
  ],
  [
    "a borrowed cart",
    "The cart can remain |stationary| while we count the bins.",
    "stationary",
    "stationery",
    "stationarry",
    "stashionary",
    "Stationary means motionless. Stationery refers to paper and other writing supplies.",
  ],
  [
    "a building permit",
    "The updated permit does not |affect| the opening date.",
    "affect",
    "effect",
    "efect",
    "afect",
    "Affect is the verb meaning to influence. Effect as a verb means to bring something about.",
  ],
  [
    "a community fundraiser",
    "The blanket sale raised |more than| last year's book sale.",
    "more than",
    "more then",
    "morre than",
    "mor than",
    "Than introduces a comparison. Then indicates time or sequence.",
  ],
  [
    "a document archive",
    "The clerks placed |their| copies in the archive.",
    "their",
    "there",
    "they’re",
    "thier",
    "Their shows that the copies belong to the clerks.",
  ],
  [
    "a reminder about lockers",
    "The lockers are located |beside| the stage entrance.",
    "beside",
    "besied",
    "besibe",
    "besside",
    "Beside joins be- and side with a single s.",
  ],
  [
    "a room reservation",
    "The manager confirmed that |the suite| is available.",
    "the suite",
    "the sweet",
    "the sute",
    "the sweete",
    "A suite is a set of connected rooms. Sweet describes a taste.",
  ],
  [
    "a folded sign",
    "The volunteer folded the sign along the |crease|.",
    "crease",
    "creese",
    "creace",
    "creas",
    "Crease, the line formed by a fold, uses the vowel sequence -ea- and ends in -se.",
  ],
];

const homophoneDistractorRationales: Record<string, string> = {
  principle:
    "“Principle” is a valid word meaning a rule or belief, not the head of a school.",
  stationery:
    "“Stationery” refers to paper and writing supplies, whereas “stationary” means motionless.",
  effect:
    "“Effect” as a verb means to bring something about, whereas “affect” means to influence.",
  "more then":
    "“Then” indicates time or sequence, whereas “than” is required for a comparison.",
  there: "“There” refers to a place or introduces a clause, not possession.",
  "they’re":
    "“They’re” is a contraction of “they are,” not a possessive determiner.",
  "the sweet":
    "“Sweet” describes a taste or dessert, not a set of connected rooms.",
};

const homophoneCorrectSet = new Set([
  "principal",
  "stationary",
  "affect",
  "more than",
  "their",
  "the suite",
]);

export function spellingExercises(): Exercise[] {
  return spelling.map(
    ([topic, sentence, correct, first, second, third, explanation]) => {
      const isHomophone = homophoneCorrectSet.has(correct);
      const task = isHomophone
        ? "Which option correctly replaces the underlined expression based on the sentence’s meaning?"
        : "Which option gives the correct standard spelling for the underlined expression?";
      const rationale = (attempt: string) =>
        isHomophone && homophoneDistractorRationales[attempt]
          ? homophoneDistractorRationales[attempt]
          : spellingDifference(attempt, correct);
      const item = exercise(
        topic,
        task,
        sentence.replace(`|${correct}|`, `|${first}|`),
        correct,
        explanation,
        [
          [first, rationale(first)],
          [second, rationale(second)],
          [third, rationale(third)],
        ],
      );
      return isHomophone ? { ...item, strategy: "homophone" } : item;
    },
  );
}

function spellingDifference(attempt: string, standard: string): string {
  let start = 0;
  while (
    start < attempt.length &&
    start < standard.length &&
    attempt[start] === standard[start]
  )
    start++;
  let attemptEnd = attempt.length;
  let standardEnd = standard.length;
  while (
    attemptEnd > start &&
    standardEnd > start &&
    attempt[attemptEnd - 1] === standard[standardEnd - 1]
  ) {
    attemptEnd--;
    standardEnd--;
  }
  const present = attempt.slice(start, attemptEnd);
  const expected = standard.slice(start, standardEnd);
  const location =
    start === 0 ? "at the beginning" : `after “${standard.slice(0, start)}”`;
  if (!present) return `This spelling omits “${expected}” ${location}.`;
  if (!expected)
    return `This spelling adds an unnecessary “${present}” ${location}.`;
  return `The standard spelling uses “${expected}” ${location} in place of “${present}”.`;
}

export const spellingExercisesExtension = [
  direct(
    "homophone",
    "Which verb belongs in the blank to show how brighter lights might influence the exit signs?\n\nBrighter lights may |_____| the legibility of the exit signs.",
    "affect",
    "Affect means to influence and fits after the modal may.",
    [
      "effect",
      "As a verb, effect means to bring about, so it would say the lights create legibility itself.",
    ],
    ["defect", "Defect means to abandon an allegiance."],
    [
      "reflect",
      "Reflect means to send back or represent something, which does not express influence here.",
    ],
  ),
  direct(
    "homophone",
    "Which noun names the outcome the survey will measure after the hours change?\n\nThe survey will measure the |_____| of longer hours on evening visits.",
    "effect",
    "Effect is the noun for the result of the change.",
    ["affect", "As a noun, affect refers to a visible display of emotion."],
    [
      "defect",
      "A defect is a flaw or imperfection, which does not describe the neutral result the survey will measure.",
    ],
    [
      "effort",
      "Effort names the work put into the change, while the survey measures the outcome.",
    ],
  ),
  direct(
    "homophone",
    "Complete the interview plan with the verb that means draw out.\n\nThe follow-up questions should |_____| details about when the sound first occurred.",
    "elicit",
    "Elicit means to draw out information or a response.",
    ["illicit", "Illicit is an adjective meaning unlawful."],
    ["elect", "Elect means to choose, often by voting."],
    ["omit", "Omit means to leave out information."],
  ),
  direct(
    "homophone",
    "Which word fits the note about two resources with different strengths?\n\nThe checklist and the illustrated guide |_____| each other by covering different parts of the task.",
    "complement",
    "Complement means to complete or enhance something through a different contribution.",
    ["compliment", "Compliment means to express praise."],
    [
      "complicate",
      "Complicate would indicate the resources made the task harder.",
    ],
    [
      "contradict",
      "Contradict would indicate that the resources made opposing claims.",
    ],
  ),
  direct(
    "homophone",
    "Choose the noun that means a guiding standard in the committee's statement.\n\nThe committee adopted one central |_____| for its work, equal access for every applicant.",
    "principle",
    "A principle is a fundamental rule or standard.",
    [
      "principal",
      "As a noun, principal usually names a person in charge or an original sum of money.",
    ],
    ["participant", "A participant is an individual who takes part."],
    [
      "precedent",
      "A precedent is an earlier example used to guide a decision, and the sentence names a standard.",
    ],
  ),
  direct(
    "homophone",
    "What should the editor write to show that the scale does not move?\n\nThe reading is easier to observe when the scale remains |_____| on the bench.",
    "stationary",
    "Stationary describes something that stays in place.",
    ["stationery", "Stationery refers to paper and other writing materials."],
    ["statutory", "Statutory describes something established by law."],
    ["secondary", "Secondary describes rank or importance."],
  ),
  direct(
    "homophone",
    "The reviewer's note asks the author to name a source. Fill the blank with the corresponding verb.\n\nPlease |_____| the report that supports the attendance estimate.",
    "cite",
    "To cite a report is to identify it as a source.",
    ["site", "To site something means to position it in a place."],
    ["sight", "To sight something means to see or locate it visually."],
    ["suit", "To suit something means to fit it or meet its needs."],
  ),
  direct(
    "homophone",
    "Complete the insurance memo with the verb for providing financial coverage.\n\nThe city will |_____| the van against collision damage.",
    "insure",
    "Insure means to provide protection through an insurance policy.",
    [
      "ensure",
      "Ensure means to make certain of an outcome and does not itself describe coverage.",
    ],
    ["assure", "Assure usually means to give someone confidence or a promise."],
    [
      "secure",
      "Secure means to obtain or protect something, but secure the van against a collision does not specify financial coverage.",
    ],
  ),
  direct(
    "capitals",
    "Which phrase gives the institution's full official name and should have all of its principal words capitalized?\n\nThe |new director| welcomed visitors to the north river science museum before the summer exhibit opened.",
    "north river science museum",
    "Capitalize the principal words of the full institutional name, North River Science Museum.",
    [
      "new director",
      "The job description appears on its own, with no personal name.",
    ],
    [
      "summer exhibit",
      "The words describe the exhibit's season and supply no official exhibit title.",
    ],
    ["welcomed visitors", "The verb and object form an ordinary predicate."],
  ),
  direct(
    "capitals",
    "The first word of the brochure sentence already begins with a capital letter. Which other word needs one?\n\nFamilies can request the |guide| in arabic at the information desk.",
    "arabic",
    "Arabic names a language, so the name is capitalized.",
    ["guide", "Guide is an ordinary reference to a document."],
    ["information", "Information describes what the desk provides."],
    ["desk", "Desk is a common noun in this description."],
  ),
  direct(
    "capitals",
    "Which word names a specialty and should be lowercased in this article?\n\nAcross Oregon, |Doctor Kim| practiced Pediatrics before joining the Jackson Clinic.",
    "Pediatrics",
    "Pediatrics, used as the name of a field of practice, is a common noun.",
    ["Oregon", "Oregon is the name of a state."],
    [
      "Doctor",
      "Doctor is part of a title placed immediately before Kim's name.",
    ],
    ["Jackson", "Jackson belongs to the clinic's proper name."],
  ),
  withGuidance(
    direct(
      "capitals",
      "Which word should lose its capital letter in the vaccine history essay?\n\nIn August, Dr. Vega spoke about |Measles| at Harbor College.",
      "Measles",
      "A common disease name such as measles takes lowercase in the middle of a sentence.",
      ["August", "August is a month name and takes a capital letter."],
      ["Harbor", "Harbor is part of the named college."],
      [
        "College",
        "College is part of the institution's full official name here.",
      ],
    ),
    {
      question:
        "Which kind of word names a general disease or condition rather than a specific person or institution?",
      hint: "Ask whether the term is the formal name of a specific entity or a general common noun.",
      reflectionPrompt:
        "Why are general disease names lowercased while specific months and institutions are capitalized?",
    },
  ),
  direct(
    "spelling",
    "Which spelling completes the subject line about identifying an abnormal heart rhythm?\n\nThe model illustrates one type of |_____| during the final demonstration.",
    "arrhythmia",
    "Arrhythmia begins with arrh- and preserves the sequence -ythm-.",
    ["arrythmia", "The h after the doubled r is missing."],
    ["arhythmia", "This form uses only one r."],
    ["arrhythemia", "The standard -hythmia ending has no e after th."],
  ),
  direct(
    "spelling",
    "How should the editor spell the highlighted verb about fulfilling two access requests?\n\nThe schedule will |acommodate| both requests for an evening appointment.",
    "accommodate",
    "Accommodate uses two c's and two m's.",
    ["acommodate", "The first consonant pair needs a second c."],
    ["accomodate", "The middle consonant pair needs a second m."],
    ["acomodate", "Both the c and the m need to be doubled."],
  ),
  withGuidance(
    direct(
      "advancedContext",
      "Which word means separated into individually countable categories in this methods description?\n\nThe analyst grouped the comments into |_____| categories, assigning each comment to exactly one group.",
      "discrete",
      "Discrete means distinct or separate, as the one-group rule makes clear.",
      [
        "discreet",
        "Discreet means tactful or careful to avoid drawing attention.",
      ],
      [
        "direct",
        "Direct can mean straightforward, but says nothing about whether categories overlap.",
      ],
      [
        "distinctive",
        "Distinctive describes a recognizable characteristic and does not establish separate groups.",
      ],
    ),
    {
      question:
        "What does the one-group rule require about how the categories relate to each other?",
      hint: "Test each choice: does it describe groups that are separate from one another, or a different quality such as tact or straightforwardness?",
      reflectionPrompt:
        "How does the one-group rule eliminate overlapping categories?",
    },
  ),
];
