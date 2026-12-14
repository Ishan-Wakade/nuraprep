import { direct, withGuidance, type Exercise } from "./exercise";

export function contextVocabExercises(): Exercise[] {
  return [
    direct(
      "basicContext",
      "Which replacement for “subside” preserves the sequence in the observation?\n\nThe note describes a fever that climbed before noon. It began to |subside| by midafternoon, and later readings moved closer to the patient's usual temperature.",
      "Gradually decrease",
      "The later readings move back toward the usual temperature after the earlier rise.",
      [
        "Suddenly increase",
        "The rise occurred before the change described as subsiding.",
      ],
      ["Remain unchanged", "Each later reading moved toward the usual level."],
      [
        "Return at intervals",
        "The account describes one stretch of improvement with no second spike.",
      ],
    ),
    direct(
      "subtleContext",
      "What property does the technician recognize by calling the liquid “volatile”?\n\nThe lab technician described the liquid as |volatile| because its level fell in an open vial and remained steady in a capped vial. The vials were kept at the same temperature.",
      "Evaporates readily",
      "Capping the vial keeps vapor from escaping and explains the different liquid levels.",
      [
        "Settles out slowly",
        "Settling would redistribute material inside either vial.",
      ],
      ["Expands when heated", "The temperature was the same for both vials."],
      [
        "Separates into layers",
        "The technician tracks how much liquid remains, with no layers reported.",
      ],
    ),
    direct(
      "subtleContext",
      "What does “prudent” say about the panel’s approach?\n\nThe review panel considered it |prudent| to verify the figures against the original logs. The summary looked complete, but one incorrect date could put a patient in the wrong reporting period.",
      "Careful and sensible",
      "The extra check is a considered response to a specific risk.",
      [
        "Routine and habitual",
        "The sentence gives a reason for the check and never says the panel always does it.",
      ],
      [
        "Quick and decisive",
        "Verifying dates adds a step before issuing the report.",
      ],
      [
        "Doubtful and dismissive",
        "The panel checks a credible summary instead of discarding it.",
      ],
    ),
    direct(
      "subtleContext",
      "Which description captures the engineer’s use of “minute”?\n\nThe gap was so |minute| that it was invisible to the naked eye. Under magnification, the engineer could just make out a separation between two pieces that had looked flush.",
      "Extremely small",
      "Magnification is needed because the gap is nearly invisible.",
      [
        "Recently formed",
        "Visibility gives no information about when the gap formed.",
      ],
      [
        "Precisely measured",
        "The engineer observes a gap but gives no measurement.",
      ],
      [
        "Barely changing",
        "The text describes size, with no observation over time.",
      ],
    ),
    direct(
      "basicContext",
      "The organizers call the roster “indispensable.” What claim are they making?\n\nA reader could reconstruct the turn order from the posted schedule, but the roster was |indispensable| for identifying the people behind the initials. No other record listed the full names.",
      "Essential to the task",
      "The roster is the only source for the names.",
      [
        "Easy to reconstruct",
        "The schedule helps reconstruct the order, while the names require the roster.",
      ],
      [
        "Useful for scheduling",
        "The roster connects initials with names, while the schedule already shows the order.",
      ],
      [
        "Accurate without review",
        "Having the names does not verify the roster's overall accuracy.",
      ],
    ),
    direct(
      "subtleContext",
      "What quality makes the coordinator’s assessment “candid”?\n\nThe coordinator gave a |candid| account of the delays. She named her own oversight first, then described the problems with the schedule and the sign-in process.",
      "Frank and open",
      "Naming her own mistake shows willingness to speak honestly about the cause.",
      [
        "Brief and selective",
        "She identifies several sources of delay rather than giving an abbreviated version.",
      ],
      [
        "Hesitant and tentative",
        "She names identifiable mistakes without hedging.",
      ],
      [
        "Formal and detached",
        "Directly acknowledging her own role shows personal involvement.",
      ],
    ),
    direct(
      "basicContext",
      "What aspect of the sample is measured by “potency”?\n\nThe report says that the sample lost |potency| during storage. The vial held the same amount of liquid, but a standard volume of the stored sample produced a weaker effect in the assay.",
      "Strength of effect",
      "A similar amount produced a weaker response, so its power to produce the effect had fallen.",
      ["Amount of liquid", "The report says the amount stayed the same."],
      [
        "Length of storage",
        "Storage is the period during which the property changed.",
      ],
      [
        "Accuracy of measurement",
        "The assay is a method for assessing the sample, with no evidence of error.",
      ],
    ),
    direct(
      "subtleContext",
      "Why does the reviewer describe the phrase “the left side” as “ambiguous”?\n\nThe location entry was |ambiguous| because it said only “the left side.” The photograph shows the equipment from the front, while the sketch shows it from behind.",
      "Allows different readings",
      "Left can refer to opposite physical sides depending on the observer's viewpoint.",
      [
        "Contains too much detail",
        "The entry gives only one brief description of the location.",
      ],
      [
        "Uses unfamiliar terminology",
        "The wording is ordinary and the point of view creates the problem.",
      ],
      [
        "Contradicts both diagrams",
        "The phrase may fit either view once a perspective is chosen.",
      ],
    ),
    direct(
      "subtleContext",
      "Which verb phrase has the same force as “mitigate” in this passage?\n\nStaff installed curtains to |mitigate| the glare on the check-in screen. The screen remained a little difficult to read at noon, but far fewer visitors asked to move it.",
      "Make less severe",
      "The inconvenience declined and some glare remained.",
      ["Remove completely", "There was still a problem at noon."],
      [
        "Track over time",
        "Tracking over time would monitor the glare; the passage describes staff reducing it, not monitoring it.",
      ],
      [
        "Trace to a source",
        "Tracing to a source would identify where the glare comes from; the passage takes the glare as given and describes only what the curtains do to it.",
      ],
    ),
    direct(
      "subtleContext",
      "How does heat affect a flaw when it “exacerbates” it?\n\nThe lab manual warns that uneven heating can |exacerbate| fine cracks. A piece that seems intact from a distance may split along one of those cracks as it warms.",
      "Makes it worse",
      "Heating can turn an existing crack into a larger break.",
      [
        "Makes it visible",
        "The crack may become visible, but splitting describes a change to the crack itself.",
      ],
      ["Causes it initially", "The fine cracks are already present."],
      ["Makes it stable", "Splitting means the flaw became more severe."],
    ),
    direct(
      "basicContext",
      "What does the supervisor value in a “succinct” handoff?\n\nThe supervisor called the handoff |succinct|. The nurse covered three key updates in a few clear sentences and left background details in the written report for later reference.",
      "Expressed briefly and clearly",
      "The short report includes the essentials in a small number of sentences.",
      [
        "Organized by time",
        "The sequence of events is never given as a criterion.",
      ],
      [
        "Adapted for beginners",
        "Nothing indicates that the receiving nurse is new.",
      ],
      [
        "Spoken without preparation",
        "A concise delivery can be planned in advance.",
      ],
    ),
    direct(
      "basicContext",
      "Which description of the rash is conveyed by “transient”?\n\nThe report describes a |transient| rash. It was visible at the start of the observation, but it faded fully within minutes and remained absent throughout the rest of the visit.",
      "Present only briefly",
      "The rash disappears shortly after it is observed.",
      [
        "Visible only up close",
        "The note describes duration and does not specify how closely staff looked.",
      ],
      [
        "Different in each location",
        "The report gives no comparison by location.",
      ],
      ["Returning at intervals", "The rash remains absent afterward."],
    ),
    direct(
      "subtleContext",
      "What relationship between the studies is expressed by “corroborated”?\n\nA study in the city library found that adding an evening shift increased attendance. An independently run study at a different branch |corroborated| the finding by recording a similar increase.",
      "Supported it with evidence",
      "The separate study finds a similar outcome and strengthens the first result.",
      [
        "Repeated its procedures exactly",
        "Similar outcomes do not establish identical study designs.",
      ],
      [
        "Established its precise size",
        "The second increase is similar, with no indication that it matches exactly.",
      ],
      [
        "Documented its original errors",
        "The later result supports the finding and identifies no calculation mistakes.",
      ],
    ),
    direct(
      "subtleContext",
      "Why is “obsolete” an apt description of the old badge reader in this passage?\n\nThe badge reader still worked on older identification cards but became |obsolete| when the department issued redesigned badges. The supervisor removed it from the front desk because no one could use it with the new cards.",
      "Outdated for current use",
      "The new system replaces the cards the reader can process.",
      [
        "Damaged by frequent use",
        "The old reader still works with the older cards.",
      ],
      [
        "Inaccessible to new employees",
        "The limitation involves card design regardless of who uses one.",
      ],
      [
        "Temporarily out of service",
        "The equipment no longer fits the badge system, with no planned return indicated.",
      ],
    ),
    direct(
      "basicContext",
      "Which phrase would keep the meaning of “alleviate” in this account of the practice sessions?\n\nStaff arranged extra practice sessions to |alleviate| anxiety about the demonstration. Participants said they felt less nervous afterward, although a few still worried about speaking in front of the group.",
      "Lessen the discomfort",
      "Participants report reduced anxiety after the intervention.",
      ["End the discomfort completely", "Some participants are still worried."],
      [
        "Explain the source",
        "The sessions reduce anxiety without determining why each person feels it.",
      ],
      [
        "Conceal the reactions",
        "The participants describe how they feel openly.",
      ],
    ),
    direct(
      "subtleContext",
      "What does “rigorous” indicate about the inspection?\n\nInspectors took a |rigorous| approach to the safety review. They tested each latch twice and repeated the entire sequence whenever one lock produced a different result.",
      "Thorough and exacting",
      "Repeated checks and a strict response to inconsistencies show care and precision.",
      [
        "Fast and routine",
        "Repeated testing demands more attention than a quick once-over.",
      ],
      [
        "Broad and informal",
        "The inspectors follow a consistent testing procedure.",
      ],
      [
        "Selective and unpredictable",
        "Every latch undergoes the same initial testing sequence.",
      ],
    ),
    direct(
      "basicContext",
      "What judgment is conveyed by “favorable” in this description of the feedback?\n\nEarly feedback on the revised orientation was |favorable|. Most attendees thought the examples were easier to follow, although a few wanted a longer practice period.",
      "Positive overall",
      "Most participants see an improvement even though some suggest a change.",
      ["Uniformly positive", "A few participants identify a shortcoming."],
      [
        "Impossible to interpret",
        "The outcome and the area of concern are described plainly.",
      ],
      ["Almost entirely negative", "The positive comments form the majority."],
    ),
    direct(
      "subtleContext",
      "When the writer calls the liner “inert,” what is being described?\n\nThe laboratory report calls the liner |inert| under the test conditions. Even after prolonged contact with the reagent, the liner showed no chemical change, while the control material reacted promptly.",
      "Resistant to chemical reaction",
      "The liner shows no reaction in a test that changes another material.",
      [
        "Able to contain heat",
        "The comparison concerns a chemical reaction, with no temperature effect reported.",
      ],
      [
        "Slower to react than expected",
        "The prolonged contact produces no observed reaction.",
      ],
      [
        "Chemically altered in advance",
        "The text says how the liner behaved during the test and gives no prior treatment.",
      ],
    ),
    direct(
      "subtleContext",
      "Which action does “rescind” describe in this board report?\n\nThe board voted to |rescind| the parking restriction. Beginning Monday, drivers could again park in the marked area with no new limit taking the old one's place.",
      "Officially withdraw it",
      "The restriction ends through a formal vote and no new limit replaces it.",
      [
        "Replace it immediately",
        "The passage specifies that no new limit takes its place.",
      ],
      [
        "Suspend it briefly",
        "There is no indication that the restriction will resume.",
      ],
      ["Enforce it more strictly", "Parking becomes permitted again."],
    ),
    direct(
      "subtleContext",
      "What is the stated purpose of the check that would “preclude” duplicate orders?\n\nThe proposed ordering form would |preclude| duplicate submissions by locking the send button after the first use. An employee would need to open a new form to place another order.",
      "Keep them from occurring",
      "The lock prevents a completed form from being submitted again.",
      [
        "Flag them for later review",
        "The lock operates before a duplicate could be sent.",
      ],
      [
        "Combine them into one record",
        "No second submission is available to combine with the first.",
      ],
      [
        "Remove them from the archive",
        "The archive is outside the scope of the safeguard.",
      ],
    ),
    direct(
      "basicContext",
      "Which property distinguishes the “explicit” directions in the example?\n\nThe first draft told volunteers to arrive “early.” The final draft gave an |explicit| instruction to sign in by 8:15 a.m. at the west entrance before reporting to the coordinator.",
      "Stated clearly and directly",
      "The final draft names the time, place, and next step instead of requiring interpretation.",
      [
        "Delivered privately and individually",
        "The passage says nothing about how each volunteer receives the instruction.",
      ],
      [
        "Given with room to improvise",
        "The wording specifies the place and latest time for sign-in.",
      ],
      [
        "Issued with personal encouragement",
        "The revision clarifies logistics and gives no encouraging message.",
      ],
    ),
    direct(
      "subtleContext",
      "Why does the researcher classify that variation as “benign”?\n\nThe report describes one genetic variation as |benign| because cells carrying it performed their usual functions throughout observation. Other variations in the same study disrupted measurable processes.",
      "Harmless under observation",
      "The cells functioned normally in the observed period.",
      [
        "Unusual across the sample",
        "The sentence gives no estimate of the variation's frequency.",
      ],
      [
        "Inactive in every cell",
        "The finding concerns normal function and does not establish inactivity under all circumstances.",
      ],
      [
        "Helpful to cell growth",
        "Normal function alone gives no evidence of benefit.",
      ],
    ),
    direct(
      "basicContext",
      "What is the “discrepancy” the coordinator flags?\n\nThe check-in sheet listed the session start as 9:10, while the recording began at 9:40. The coordinator flagged the |discrepancy| for review before publishing the timetable.",
      "A conflict between records",
      "The two documented times differ for the same session.",
      [
        "A change during the session",
        "Both records describe the beginning and give no later change.",
      ],
      [
        "A delay in publication",
        "The timetable has not been published, but the flagged issue is the difference in start times.",
      ],
      [
        "A correction on the sheet",
        "The coordinator flags the disagreement without reporting a correction.",
      ],
    ),
    direct(
      "subtleContext",
      "Which action captures how the fan helps “dissipate” heat?\n\nHot air collected above the equipment until the technician switched on a fan. The moving air helped |dissipate| the heat, and the temperature near the equipment fell as warmth spread into the room.",
      "Spread it away",
      "Airflow moves heat out of the area where it had accumulated.",
      [
        "Trap it overhead",
        "Heat accumulated overhead before the fan began moving it.",
      ],
      [
        "Create it gradually",
        "Heat was present before the fan was switched on.",
      ],
      [
        "Measure it remotely",
        "Temperature readings can measure the change, while air movement redistributes heat.",
      ],
    ),
    direct(
      "subtleContext",
      "What does “adhere” require the reviewers to do with the agreed criteria?\n\nThe reviewers agreed to |adhere| to the original criteria even when applying them to a wholly unexpected design. The report used the same five categories for every entry.",
      "Follow them consistently",
      "Applying the same categories to an unusual design shows consistent use of the standards.",
      [
        "Adapt them case by case",
        "The reviewers retain the original categories for each design.",
      ],
      [
        "Explain them publicly",
        "Public explanation is separate from applying the categories.",
      ],
      [
        "Approve them after scoring",
        "The standards were agreed before the reviewers used them.",
      ],
    ),
    direct(
      "basicContext",
      "By calling the total “preliminary,” what does the clerk imply about it?\n\nThe clerk issued a |preliminary| tally while results from two locations were still in transit. An updated total would follow after both locations reported.",
      "Early and subject to change",
      "The missing results can change the total before it is finalized.",
      ["Complete and ready for filing", "Two locations have not yet reported."],
      [
        "Estimated and never verified",
        "The clerk plans to update the tally as more data arrive.",
      ],
      [
        "Old and no longer available",
        "The tally has just been issued and is still available.",
      ],
    ),
    direct(
      "subtleContext",
      "What improvement does “coherent” identify in the editor’s revision?\n\nThe draft originally jumped from results to background and back again. Once the editor grouped related ideas and made the connections explicit, the report read as a |coherent| account of the study.",
      "Unified and logical",
      "Grouping related ideas and showing how they connect lets the reader follow one consistent account.",
      [
        "Shortened and condensed",
        "The editor rearranged ideas and made links clearer, with no stated reduction in length.",
      ],
      ["Rewritten for specialists", "The intended audience does not change."],
      [
        "Checked and error-free",
        "The changes concern organization, without verifying every detail.",
      ],
    ),
    direct(
      "basicContext",
      "Which replacement for “lethargic” fits the observer’s description?\n\nUsually eager to greet visitors, the dog seemed |lethargic| during the afternoon observation. It barely lifted its head and did not get up to follow its caretaker as usual.",
      "Sluggish and low in energy",
      "The dog's limited movement contrasts with its usual eagerness.",
      [
        "Nervous and easily startled",
        "The observer reports inactivity and no signs of fear or startle.",
      ],
      [
        "Alert and highly attentive",
        "The dog responds less actively than usual.",
      ],
      [
        "Restless and unable to settle",
        "The dog remains in place throughout the described activity.",
      ],
    ),
  ];
}

export const contextVocabExercisesExtension = [
  direct(
    "basicContext",
    "What does “sparse” suggest about the entries?\n\nAlthough the ledger had space for hundreds of visits, entries were |sparse|, with only one or two on each page.",
    "Few in number",
    "One or two entries occupy very little available space.",
    ["Difficult to read", "The writer discusses quantity, not handwriting."],
    ["Arranged by date", "No filing sequence is given."],
    ["Repeated by mistake", "The passage describes no duplication."],
  ),
  direct(
    "subtleContext",
    "Which meaning of “qualified” fits this endorsement?\n\nThe author |qualified| her endorsement by adding that the findings applied only to adults.",
    "Limited its scope",
    "Only to adults narrows the endorsement.",
    [
      "Verified its accuracy",
      "The added condition gives no independent verification.",
    ],
    ["Withdrew it entirely", "The endorsement still applies to adults."],
    [
      "Explained her credentials",
      "The qualification concerns the claim, not the writer’s training.",
    ],
  ),
  direct(
    "advancedContext",
    "How does “material” describe the discrepancy in the audit?\n\nA rounding error of one cent was ignored, but the second discrepancy was |material| enough to reverse the apparent surplus.",
    "Significant",
    "Reversing the result makes the difference consequential.",
    ["Tangible", "The issue is a numerical difference rather than an object."],
    ["Intentional", "The effect gives no evidence about motive."],
    ["Predictable", "The auditor makes no prediction."],
  ),
  direct(
    "subtleContext",
    "Which substitute preserves the sense of “temper” in the discussion?\n\nThe small sample should |temper| our enthusiasm, even though the initial responses were encouraging.",
    "Moderate",
    "The limitation calls for less intense enthusiasm.",
    ["Inflame", "Greater intensity runs against the caution."],
    ["Justify", "The small sample gives a reason for restraint."],
    ["Publicize", "The writer discusses degree of confidence, not publicity."],
  ),
  withGuidance(
    direct(
      "advancedContext",
      "What does “sanctioned” mean in this sentence?\n\nAlthough some members objected, the board |sanctioned| the exhibition and released funds for its opening.",
      "Authorized",
      "Funding the opening supports the approval sense of the word.",
      ["Penalized", "The release of funds points away from punishment."],
      ["Attended", "Approval of funds does not place members at the event."],
      [
        "Designed",
        "The board’s decision concerns permission, not planning the displays.",
      ],
    ),
    {
      question:
        "Given that some members objected, what does the board's decision to release funds for the exhibition suggest about its stance toward it?",
      hint: "Identify the board's action toward the exhibition, then choose the paraphrase that names that action.",
    },
  ),
  direct(
    "subtleContext",
    "What does “novel” communicate in this description of the team’s arrangement?\n\nThe team tried a |novel| arrangement of familiar tools, one that no earlier team had described.",
    "New",
    "The arrangement lacks a documented precedent.",
    ["Fictional", "The team actually tried the arrangement."],
    ["Costly", "No expense is mentioned."],
    ["Reliable", "Trying a design does not establish its reliability."],
  ),
  direct(
    "advancedContext",
    "What work does “ostensible” do in this account of a meeting?\n\nThe |ostensible| purpose was to review expenses, yet the chair spent the entire hour soliciting volunteers.",
    "Identifies the apparent purpose",
    "The agenda and the actual discussion differ.",
    [
      "Confirms the hidden purpose",
      "The word introduces the outward explanation.",
    ],
    ["Describes the final decision", "A purpose precedes a decision."],
    ["Praises the chosen agenda", "The contrast expresses no approval."],
  ),
  direct(
    "subtleContext",
    "Which phrase captures “reconcile” in the clerk’s instructions?\n\nBefore closing the books, |reconcile| the receipts with the ledger by tracing each difference to its source.",
    "Bring into agreement",
    "The clerk must account for discrepancies between records.",
    [
      "Arrange by date",
      "Chronology alone would leave discrepancies unresolved.",
    ],
    ["Store in separate files", "Storage does not compare the figures."],
    [
      "Estimate in advance",
      "The receipts already record completed transactions.",
    ],
  ),
  direct(
    "basicContext",
    "Which adjective could replace “audible” in the equipment report?\n\nThe chime was |audible| through the closed door, so even staff in the hall heard it.",
    "Detectable by ear",
    "Heard directly identifies the sense involved.",
    ["Visible from afar", "A sound is being described."],
    ["Activated by touch", "The sentence gives no activation method."],
    ["Repeated at intervals", "No pattern of repetition is stated."],
  ),
  direct(
    "advancedContext",
    "How should a reader interpret “appreciable” in this comparison?\n\nThe instruments detected a slight shift, but there was no |appreciable| difference to observers using only their eyes.",
    "Noticeable",
    "The contrast is between measured change and visible change.",
    ["Desirable", "The observers make no value judgment."],
    ["Permanent", "There is no follow-up over time."],
    ["Deliberate", "The passage does not discuss intention."],
  ),
  direct(
    "subtleContext",
    "Which definition of “reserve” suits the committee’s response?\n\nThe committee greeted the claim with |reserve|, withholding endorsement until an independent review arrived.",
    "Caution",
    "Waiting for verification signals hesitation.",
    ["A supply held back", "Reserve describes an attitude here."],
    ["A prior booking", "No appointment or seat is involved."],
    ["Open resentment", "The delay alone does not establish anger."],
  ),
  direct(
    "subtleContext",
    "What does “defer” mean in the minutes?\n\nWith two members absent, the council voted to |defer| the decision until its June meeting.",
    "Postpone",
    "The decision moves to a later meeting.",
    ["Delegate", "Another decision maker is never named."],
    ["Overturn", "No existing decision is reversed."],
    ["Announce", "June is when the decision will be considered."],
  ),
  direct(
    "advancedContext",
    "Which interpretation of “fairly” fits the author’s concession?\n\nThe two estimates agreed |fairly| well, though a small gap remained even after rounding.",
    "Reasonably",
    "The writer describes degree of agreement while allowing a gap.",
    [
      "Impartially",
      "The estimates are being compared for closeness, not bias.",
    ],
    ["Exactly", "The remaining gap rules out exact agreement."],
    ["Legitimately", "The comparison raises no question of permission."],
  ),
  direct(
    "subtleContext",
    "What does the editor mean by “retain” in this instruction?\n\nShorten the introduction, but |retain| the opening anecdote because the conclusion refers back to it.",
    "Keep",
    "The conclusion depends on the story remaining in place.",
    ["Replace", "A new story could break the reference."],
    [
      "Summarize",
      "A summary would shorten the anecdote rather than keep it intact, so it would not retain it.",
    ],
    [
      "Relocate",
      "Relocating the anecdote moves it out of the opening position the editor asks to keep, so the instruction to retain it would be violated.",
    ],
  ),
  direct(
    "subtleContext",
    "Which meaning of “intermittent” fits the technician’s log?\n\nThe signal was |intermittent| throughout the trip, disappearing in tunnels and returning on open stretches.",
    "Coming and going",
    "Repeated losses and returns establish an interrupted pattern.",
    ["Growing steadily weaker", "The signal returns on open stretches."],
    [
      "Changing in pitch",
      "Pitch describes the tone of a sound, but the sentence describes a signal that repeatedly drops out and returns, not a change in tone.",
    ],
    [
      "Remaining barely detectable",
      "The signal sometimes disappears completely.",
    ],
  ),
];
