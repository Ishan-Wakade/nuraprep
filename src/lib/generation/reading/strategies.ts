// Each row describes the cognitive task, a first question, a strategy and a transfer prompt.
export const strategies = {
  MAIN_IDEA: [
    "distinguish the central point from a supporting example",
    "What central topic or purpose ties the main paragraphs together?",
    "Give each paragraph a short heading. Look for the choice that covers those headings without adding a new claim.",
    "Which detail seemed central at first but covered only part of the passage?",
  ],
  SUPPORTING_DETAILS: [
    "locate a stated fact and check which conditions apply to it",
    "Which phrase in the question would help you locate the relevant sentence?",
    "Read a sentence on either side of the match. Check who did what and under which conditions.",
    "How did you separate the requested fact from nearby details?",
  ],
  SEQUENCE_SUMMARY: [
    "track the order of events and distinguish prerequisites from outcomes",
    "Where does the sequence begin, and what changes by the end?",
    "Jot down the actions in order. Check for a flashback or a condition that must be met first.",
    "Which time or cause signal helped you put the events in order?",
  ],
  TEXT_STRUCTURE: [
    "connect the arrangement of details to the relationship they illustrate",
    "What job does each section do for the reader?",
    "Label each paragraph or sentence by the job it does for the reader, then check which option describes that role without adding a new claim.",
    "What connection would be harder to see if the sections changed places?",
  ],
  TONE_PURPOSE: [
    "interpret a rhetorical choice using its effect on the audience",
    "What impression does the highlighted wording leave?",
    "Try replacing the excerpt with a neutral paraphrase. Consider what the reader loses.",
    "Which choice of words gave you the strongest clue to the writer’s intent?",
  ],
  VOCAB_CONTEXT: [
    "infer the intended sense of a word from surrounding clues",
    "What does the surrounding sentence describe happening?",
    "Cover the highlighted text and supply your own paraphrase. Read the sentence again with each option.",
    "Which nearby clue ruled out a different sense of the expression?",
  ],
  INFERENCE_CONCLUSIONS: [
    "draw a conclusion while respecting the limits of the evidence",
    "What can you work out from the details the author supplies?",
    "Find a line that supports each part of your conclusion. Check whether a choice requires an unstated assumption.",
    "What further evidence would you need to defend a stronger claim?",
  ],
  EVALUATING_ARGUMENTS: [
    "judge how directly the evidence bears on a claim",
    "What specific claim or question is being tested?",
    "Separate observations from interpretations. Restate the claim in one sentence, then ask what kind of evidence would confirm or refute it.",
    "What observation could change your assessment of the argument?",
  ],
  MULTIPLE_SOURCES: [
    "reconcile evidence from two accounts while preserving their distinct scopes",
    "What does each source contribute independently?",
    "Write one fact from each source side by side. Check that your conclusion fits both, including any differences in timing or scope.",
    "Which part of your conclusion depended on the second source?",
  ],
} as const;
