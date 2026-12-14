import type { Book } from "./types";

export const clinical: Book[] = [
  {
    slug: "shift-report-ownership",
    title: "Who Has the Next Call?",
    genre: "Nursing quality brief",
    paragraphs: [
      "During an evening shift review, a nurse educator listened to two reports about pending test results. In both reports the outgoing nurse named the test. In neither did the speaker say who would check for the result. By midnight one result had appeared, yet each of two nurses thought the other was watching for it.",
      "The educator added a brief exchange to the local handoff script. The outgoing nurse names each unresolved task and proposes an owner. The incoming nurse repeats the task and its owner aloud. If either part is unclear, the pair resolves the discrepancy before the outgoing nurse closes the report. The educator calls the exchange a receipt for responsibility.",
      "The first review found fewer ambiguous assignments on observed handoffs. A subsequent review will include weekend shifts, when temporary staff are more common. The team cautions that its observations measure whether an owner is named aloud. They do not show whether that person later completes the task.",
      "Separate chart audit. The auditor checked three follow-up tasks with confirmed owners from the previous evening. All three were still marked open the next morning.",
    ],
    questions: {
      MAIN_IDEA: [
        "DEVELOPING",
        "What central point does the incident illustrate about shift reports?",
        "Confirm who owns each unfinished task.",
        "The missed handoff link is responsibility for checking, even though both reports name the test.",
        [
          "Test results need a fixed release time.",
          "Release timing did not cause the confusion described.",
        ],
        [
          "Outgoing staff should finish all pending work.",
          "The new exchange provides a way to transfer incomplete work.",
        ],
        [
          "Nurses should report only unresolved tasks.",
          "The brief adds an exchange for open tasks without narrowing all report content.",
        ],
      ],
      SUPPORTING_DETAILS: [
        "FOUNDATIONAL",
        "What will the review team add during its next round of observations?",
        "Weekend handoffs",
        "The third paragraph specifically identifies weekend shifts.",
        [
          "Midnight laboratory rounds",
          "Midnight is when the result was available in the example, not a planned observation period.",
        ],
        [
          "Daytime staffing meetings",
          "The review concerns handoffs, not staffing meetings.",
        ],
        [
          "Patient discharge calls",
          "The brief describes staff exchanges at shift change.",
        ],
      ],
      SEQUENCE_SUMMARY: [
        "FOUNDATIONAL",
        "A nurse proposes an owner for an outstanding result. What should happen immediately afterward under the new script?",
        "The incoming nurse repeats the task and owner.",
        "The repeat comes directly after the outgoing nurse's proposal.",
        [
          "The outgoing nurse files a completed-task note.",
          "The result remains outstanding at this stage.",
        ],
        [
          "The incoming nurse closes the report.",
          "The pair must confirm or clarify the assignment first.",
        ],
        [
          "The educator compares weekend staffing levels.",
          "The staffing observation is part of a later review.",
        ],
      ],
      TEXT_STRUCTURE: [
        "DEVELOPING",
        "Why does the report open with a single missed assignment before describing the revised script?",
        "The incident gives a concrete reason for the change.",
        "Readers first see what can go wrong when responsibility remains implicit.",
        [
          "The incident establishes a timeline for the review.",
          "The story explains the problem and gives no review timetable.",
        ],
        [
          "The incident compares two ways of giving a report.",
          "Both original reports omit the same thing.",
        ],
        [
          "The incident proves the revised script works.",
          "The script had yet to be introduced in the opening incident.",
        ],
      ],
      TONE_PURPOSE: [
        "PROFICIENT",
        "What does the phrase 'receipt for responsibility' help the educator convey?",
        "The reply acknowledges that an assignment was received.",
        "A receipt confirms a transfer, just as the repeat confirms who owns the work.",
        [
          "The reply records the financial cost of a delayed result.",
          "The comparison concerns ownership of work and has no financial element.",
        ],
        [
          "The reply verifies that the result is already available.",
          "The task may still be pending when the reply is given.",
        ],
        [
          "The reply shows that a chart entry has been signed.",
          "The brief describes spoken confirmation without mentioning a chart signature.",
        ],
        "receipt for responsibility",
      ],
      VOCAB_CONTEXT: [
        "FOUNDATIONAL",
        "When the pair resolves a 'discrepancy,' what are they resolving?",
        "A difference between their understandings",
        "The pair checks whether both nurses understood the same task and owner.",
        [
          "A delay in the delivery of a test result",
          "The exchange occurs regardless of when results appear.",
        ],
        [
          "A gap in the number of scheduled shifts",
          "Staffing beyond the exchange is irrelevant to the clarification.",
        ],
        [
          "A complaint about the type of test ordered",
          "The exchange deals with responsibility for follow-up, not the choice of test.",
        ],
        "discrepancy",
      ],
      INFERENCE_CONCLUSIONS: [
        "PROFICIENT",
        "If a subsequent weekend sample found a higher proportion of ambiguous assignments than the initial sample, what could the team reasonably conclude from that difference alone?",
        "Clarity was lower in the observed weekend handoffs.",
        "The comparison supports a statement about the handoffs observed.",
        [
          "Temporary staff caused every ambiguous assignment.",
          "The sample difference alone cannot identify its cause.",
        ],
        [
          "Weekend nurses completed fewer of their tasks.",
          "The observations do not track completion.",
        ],
        [
          "The earlier reports never identified an owner.",
          "A higher weekend rate is compatible with some earlier reports being clear.",
        ],
      ],
      EVALUATING_ARGUMENTS: [
        "ADVANCED",
        "Which addition would best test whether the script improves follow-through as well as communication?",
        "Compare documented task completion before and after the script.",
        "Completion records address the outcome omitted by the spoken-assignment review.",
        [
          "Count how often educators observe a handoff.",
          "Observation counts show review activity, not whether work gets finished.",
        ],
        [
          "Record how many words each nurse speaks.",
          "Report length reveals little about whether an assigned action occurs.",
        ],
        [
          "Survey nurses about how easy the script is to remember.",
          "Ease of recall measures usability rather than actual task completion.",
        ],
      ],
      MULTIPLE_SOURCES: [
        "PROFICIENT",
        "How does the separate chart audit qualify the finding of clearer assignments?",
        "It distinguishes naming an owner from finishing the task.",
        "The brief counts clear assignments, whereas the chart audit tracks whether specific tasks remain open.",
        [
          "It overturns the finding of clearer assignments.",
          "Open tasks can have clearly assigned owners.",
        ],
        [
          "It shows the owners were never named aloud.",
          "The audit explicitly describes their ownership as confirmed.",
        ],
        [
          "It verifies that most tasks ended before midnight.",
          "Three open tasks and no denominator cannot establish a completion rate.",
        ],
      ],
    },
  },
  {
    slug: "reconciling-home-list",
    title: "The Two Lists on the Desk",
    genre: "Clinical practice narrative",
    paragraphs: [
      "When Mina arrived for an elective stay, her electronic home-medication list looked tidy. Her daughter unfolded a second list from the kitchen, where someone had crossed out one entry and penciled in a different schedule beside another. The admission nurse asked who wrote each change and when it happened. An unchecked entry, she said, could be stale even if the screen displayed it neatly.",
      "The nurse entered the family's account in a separate verification field. She marked the two entries that differed and sent a query to the pharmacist. As the pharmacist spoke with the prescribing office, the nurse kept the chart list visible. Erasing the older entries would make it harder for the team to see exactly which changes needed confirmation.",
      "The prescriber later confirmed one change and clarified that the other applied only during a short course that had ended. The nurse then recorded both decisions and explained them to Mina. At the next staff meeting, the unit discussed the case as a lesson in preserving the source of each reported change.",
      "Dispensing record available on admission. The pharmacy log shows a recent refill for the entry with the crossed-out mark. The log gives the date of pickup and the name of the pharmacy.",
    ],
    questions: {
      MAIN_IDEA: [
        "PROFICIENT",
        "Which title change best captures the point of Mina's story?",
        "Checking Where Medication Changes Come From",
        "The story follows changes from conflicting lists through confirmation.",
        [
          "Learning to Read a Kitchen Schedule",
          "The kitchen list is a source of information rather than the entire focus.",
        ],
        [
          "Keeping All Medication Schedules the Same",
          "The verification process can confirm a change in a schedule.",
        ],
        [
          "Moving Admission Notes Off Paper",
          "The story values relevant evidence from both paper and electronic sources.",
        ],
      ],
      SUPPORTING_DETAILS: [
        "DEVELOPING",
        "What did the prescribing office clarify about one of the differences?",
        "It applied during a course that had ended.",
        "The third paragraph specifies that one change was temporary.",
        [
          "It was written after the admission began.",
          "No such timing is given for the family's note.",
        ],
        [
          "It belonged to a different family member.",
          "Both lists are presented as records about Mina.",
        ],
        [
          "It had already been verified by the daughter.",
          "The daughter supplies the list and the office verifies the change.",
        ],
      ],
      SEQUENCE_SUMMARY: [
        "DEVELOPING",
        "Which note belongs immediately after the verification field was updated in a timeline of the admission?",
        "The nurse flagged both entries for pharmacy review.",
        "The narrative gives both actions immediately after recording the family's account.",
        [
          "The nurse explained the final decisions to Mina.",
          "The explanation came after the prescribing office replied.",
        ],
        [
          "The daughter unfolded her handwritten list.",
          "The family produced the list before the nurse entered the account.",
        ],
        [
          "The staff discussed the case together.",
          "The case discussion occurred later at a meeting.",
        ],
      ],
      TEXT_STRUCTURE: [
        "PROFICIENT",
        "What shift occurs between the second and third paragraphs of the story?",
        "The account moves from investigating conflicts to documenting decisions.",
        "The differences are identified and researched in paragraph two, then resolved in paragraph three.",
        [
          "The account moves from introducing staff to describing their training.",
          "Staff roles appear in the process, but no training sequence is described.",
        ],
        [
          "The account moves from explaining the decisions to giving counterexamples.",
          "No counterexamples follow the decision.",
        ],
        [
          "The account moves from a patient complaint to a comparison of policies.",
          "Mina does not make a complaint, and the passage does not compare policies.",
        ],
      ],
      TONE_PURPOSE: [
        "PROFICIENT",
        "Why describe the electronic list as looking 'tidy' when Mina arrives?",
        "It can look current while containing old information.",
        "The opening contrasts orderly presentation with uncertain accuracy.",
        [
          "Its layout lets the nurse identify a missing entry.",
          "The differences emerge from comparing sources, regardless of visual order.",
        ],
        [
          "Its neatness signals that the doctor checked it recently.",
          "The text warns that its contents may be stale.",
        ],
        [
          "Its appearance makes the handwritten list more current.",
          "Presentation cannot establish which source contains newer information.",
        ],
        "looked tidy",
      ],
      VOCAB_CONTEXT: [
        "DEVELOPING",
        "Replace 'stale' with the phrase that best retains its meaning in the admission nurse's warning.",
        "No longer current",
        "The nurse means an unchecked entry may fail to reflect a later change.",
        ["Hard to read", "The screen displays the entry neatly."],
        [
          "Likely to repeat",
          "The concern is the age and accuracy of information, not repetition.",
        ],
        [
          "Written by hand",
          "The warning refers specifically to an entry displayed on a screen.",
        ],
        "stale",
      ],
      INFERENCE_CONCLUSIONS: [
        "DEVELOPING",
        "Why might it matter to keep the chart list visible even if one kitchen note proves to be correct?",
        "Staff need a reference for what changed.",
        "The older list preserves the baseline for comparing reports.",
        [
          "Staff need to treat all older entries as final.",
          "The purpose of comparison is to verify whether the entries still apply.",
        ],
        [
          "Mina needs to copy duplicate schedules at home.",
          "The story concludes with one clarified account, not parallel instructions.",
        ],
        [
          "The pharmacist needs to check whose handwriting appears in the chart.",
          "The visible list is electronic and serves as a record of existing entries.",
        ],
      ],
      EVALUATING_ARGUMENTS: [
        "ADVANCED",
        "Which proposed staff policy draws a conclusion the narrative gives reason to question?",
        "Use whichever home-medication list was written most recently.",
        "A recent entry can reflect short-term directions whose applicability must still be verified.",
        [
          "Store the source of each reported change.",
          "The staff meeting explicitly emphasizes preserving sources.",
        ],
        [
          "Mark differences before checking their status.",
          "Flagging differences is part of the nurse's workflow.",
        ],
        [
          "Tell the patient how conflicting entries were resolved.",
          "The nurse models this practice after the clarification.",
        ],
      ],
      MULTIPLE_SOURCES: [
        "PROFICIENT",
        "What do the handwritten deletion and the dispensing record indicate together, before the prescribing office replies?",
        "The sources conflict and the entry needs verification.",
        "A refill and a household deletion describe different events and do not settle current directions.",
        [
          "The family has already confirmed the prescription ended.",
          "The source of the mark is still being investigated.",
        ],
        [
          "The pharmacy has established how often Mina takes it.",
          "A refill records dispensing, with no evidence of a person's current routine.",
        ],
        [
          "The older chart entry should be removed at admission.",
          "The narrative favors keeping the prior list available during the query.",
        ],
      ],
    },
  },
  {
    slug: "pressure-injury-checklist",
    title: "What a Checkmark Can Tell Us",
    genre: "Nursing committee minutes",
    paragraphs: [
      "The skin-care committee reviewed a ward checklist with one column for each element of its prevention bundle. A completed row meant the assigned nurse had recorded all applicable elements for that shift. During the meeting, staff used the term bundle to mean a group of practices carried out together.",
      "Some reviewers wanted to remove the columns and leave one box marked bundle complete. They said the shorter form would take less time at change of shift. Others preferred the columns because a blank under the equipment check and a blank under the patient-position entry prompt very different follow-up conversations.",
      "The charge nurse summarized both points before suggesting a compact layout with the columns still visible. Two volunteers then agreed to try the revision on sample charts and time how long it took to review them. The committee reserved a decision until the next meeting.",
      "Next meeting agenda excerpt. Review results from sample charts. Check whether staff can still identify individual missing entries on the revised form.",
    ],
    questions: {
      MAIN_IDEA: [
        "DEVELOPING",
        "Which issue brings the competing views at the committee meeting together?",
        "Shortening a checklist while making omissions visible",
        "Both sides address the form's efficiency and ability to show missing entries.",
        [
          "Deciding which patients need extra equipment",
          "The equipment column serves as an example of specific entries.",
        ],
        [
          "Scheduling time for prevention training",
          "The timing proposal is a test of form review, not a training schedule.",
        ],
        [
          "Assigning the bundle to a single nurse",
          "No proposal changes who performs or records the work.",
        ],
      ],
      SUPPORTING_DETAILS: [
        "FOUNDATIONAL",
        "What did the reviewers who favored one box hope to save?",
        "Time at shift change",
        "They explicitly argued that fewer fields would shorten the work at shift change.",
        [
          "Space on the patient ward",
          "The layout affects a form, not room availability.",
        ],
        [
          "Money spent buying equipment",
          "No equipment purchases were discussed.",
        ],
        [
          "Time spent scheduling committee meetings",
          "The minutes connect their change to the shift workflow.",
        ],
      ],
      SEQUENCE_SUMMARY: [
        "FOUNDATIONAL",
        "Which description accurately tracks how the committee handled the disagreement?",
        "Hear both views, propose a compact form, plan a trial",
        "The charge nurse summarizes the views, proposes a layout, and then volunteers agree to test it.",
        [
          "Plan a trial, vote on the form, hear both views",
          "No vote is taken, and the views precede the trial plan.",
        ],
        [
          "Adopt a compact form, hear concerns, distribute equipment",
          "The committee postpones adoption and does not distribute equipment.",
        ],
        [
          "Review trial results, abandon columns, appoint volunteers",
          "The trial is still ahead and the proposed layout keeps the columns.",
        ],
      ],
      TEXT_STRUCTURE: [
        "DEVELOPING",
        "What does the pair of blank-column examples contribute to the second paragraph?",
        "It shows the cost of merging separate fields.",
        "Different blanks can direct staff to different follow-up actions, which one box could obscure.",
        [
          "It lists the only activities included in the bundle.",
          "The minutes give two examples without claiming a complete list.",
        ],
        [
          "It explains how the committee chose the volunteers.",
          "Volunteer involvement is described after the form discussion.",
        ],
        [
          "It demonstrates how long each nurse spends on the form.",
          "The examples describe missing entries, with no time data.",
        ],
      ],
      TONE_PURPOSE: [
        "FOUNDATIONAL",
        "What does the statement that the committee 'reserved a decision' convey about its position?",
        "It is waiting for more information before choosing a form.",
        "The committee expects to consider evidence at its next meeting.",
        [
          "It is satisfied with the current form and plans to keep it.",
          "A revised form is still under consideration.",
        ],
        [
          "It is eager to implement the single-box form immediately.",
          "The compact form would preserve columns and remains under review.",
        ],
        [
          "It has delegated the final decision to the two volunteers.",
          "The volunteers collect data and the committee retains its decision.",
        ],
        "reserved a decision",
      ],
      VOCAB_CONTEXT: [
        "DEVELOPING",
        "What does 'bundle' refer to in these minutes?",
        "Several practices grouped together",
        "The opening paragraph defines the committee's use of the word.",
        [
          "Several pages bound together",
          "The dispute centers on the layout of a checklist.",
        ],
        [
          "A sealed kit of equipment",
          "Equipment is only one subject the checklist tracks.",
        ],
        [
          "A group of nurses assigned together",
          "The bundle consists of activities rather than personnel.",
        ],
        "bundle",
      ],
      INFERENCE_CONCLUSIONS: [
        "DEVELOPING",
        "If the committee adopted one box labeled 'bundle complete,' what would an unchecked box leave uncertain?",
        "Which specific record was missing",
        "The second paragraph contrasts the follow-up needed for two different missing entries.",
        [
          "Which shift the checklist was for",
          "Using one box does not remove a shift identifier.",
        ],
        [
          "Whether the document relates to skin care",
          "The box still describes the prevention bundle in the skin-care checklist.",
        ],
        [
          "How the original volunteers were picked",
          "Volunteer selection is unrelated to what the box can show.",
        ],
      ],
      EVALUATING_ARGUMENTS: [
        "PROFICIENT",
        "What finding would most directly favor the compact form over the existing form?",
        "Staff reviewed it faster and still found missing entries.",
        "The finding addresses speed and the ability to identify gaps.",
        [
          "Volunteers thought the compact form looked less crowded.",
          "Appearance alone establishes neither speed nor accurate identification.",
        ],
        [
          "Staff completed several sample charts with no missing entries.",
          "Fully completed charts cannot show whether omissions remain easy to find.",
        ],
        [
          "The single-box form used a larger font for its heading.",
          "Letter size does not address either concern about the single-box form.",
        ],
      ],
      MULTIPLE_SOURCES: [
        "PROFICIENT",
        "Read the recorded trial plan alongside the next meeting agenda. What does the agenda add to the volunteers' stated timing task?",
        "A test of whether staff can pinpoint omissions",
        "The minutes mention timing a review, and the agenda adds identification of specific gaps.",
        [
          "A comparison of patient outcomes across wards",
          "Neither document proposes collecting patient outcome data.",
        ],
        [
          "A count of staff who favor one large checkbox",
          "The agenda calls for performance checks, not a preference poll.",
        ],
        [
          "A deadline for replacing the original form",
          "The agenda prepares for review and sets no rollout date.",
        ],
      ],
    },
  },
  {
    slug: "fall-alert-desk",
    title: "An Alarm with No Room",
    genre: "Shift observation and internal bulletin",
    paragraphs: [
      "Observation log, North Ward. The station's monitor sounded while the unit clerk was copying a transport slip. Before the clerk could turn toward the screen, a nurse in the next bay called out, 'Which room?' The same chime was used for all monitors. The room number appeared in a small window for ten seconds before the display returned to its usual view.",
      "When the nurse reached the station, the window had disappeared. The clerk opened the alert history and located the room number, a step that took two more menus. The person in the room was already being assisted by another staff member. During discussion, the nurse described the display as fleeting. The chime made the alert audible across the bay, but the room identifier was easy to miss.",
      "Technical bulletin, facilities team. The station monitor can hold the room identifier on the screen until a staff member logs the alert. Longer display time will leave the chime unchanged. To assess the setting before rollout, simulate alerts for rooms at several different distances from the station.",
    ],
    questions: {
      MAIN_IDEA: [
        "PROFICIENT",
        "What problem connects the observation log and the technical bulletin?",
        "Staff can hear alerts but may miss the room number.",
        "The log demonstrates the gap, and the bulletin proposes holding the room number longer.",
        [
          "Staff have trouble hearing the chime from the next bay.",
          "A nurse hears it and asks which room produced it.",
        ],
        [
          "The alert history lists events in the wrong order.",
          "The history is cumbersome to reach, but no ordering error occurs.",
        ],
        [
          "The ward fails to respond to alerts when staff are busy.",
          "A staff member is already assisting the person when the others identify the room.",
        ],
      ],
      SUPPORTING_DETAILS: [
        "FOUNDATIONAL",
        "Where did the clerk recover the room identifier after it vanished?",
        "In the station's alert history",
        "The second paragraph names the history and mentions the two additional menus.",
        [
          "In a transport slip beside the monitor",
          "The clerk was copying a slip when the alert sounded, but it did not give the alert location.",
        ],
        [
          "In a message from the facilities team",
          "The bulletin discusses changing a setting and gives no individual room number.",
        ],
        [
          "In the next nurse's verbal reply",
          "The nurse asks for the room rather than supplying it.",
        ],
      ],
      SEQUENCE_SUMMARY: [
        "DEVELOPING",
        "Which event immediately explains why the clerk resorted to opening two menus?",
        "The temporary room display had disappeared.",
        "The alert history was needed because the monitor had returned to its ordinary display.",
        [
          "Someone had begun assisting the person in the room.",
          "The clerk retrieves the room number before the narrative mentions help.",
        ],
        [
          "A facilities employee proposed a simulation.",
          "The proposal follows the observation and has no role in retrieving that alert.",
        ],
        [
          "The nurse had changed the sound of the chime.",
          "The sound stayed the same for all rooms.",
        ],
      ],
      TEXT_STRUCTURE: [
        "PROFICIENT",
        "How is the passage organized around the two labeled records?",
        "A documented incident is followed by a proposal responsive to it.",
        "The bulletin addresses the room-number problem the observation illustrates.",
        [
          "A set of instructions is followed by reports of its successful use.",
          "The change is proposed for pre-rollout testing, with no outcome yet.",
        ],
        [
          "Accounts of two incidents are arranged from newest to oldest.",
          "The bulletin describes a possible setting and no second incident.",
        ],
        [
          "Two solutions are ranked by the cost of implementation.",
          "The passage proposes a single setting and gives no cost information.",
        ],
      ],
      TONE_PURPOSE: [
        "PROFICIENT",
        "What does the suggestion to simulate alerts 'before rollout' reveal about the facilities team's approach?",
        "They want to test the setting before broader use.",
        "The wording makes ward adoption contingent on an earlier assessment.",
        [
          "They expect the chime to become louder during the test.",
          "The bulletin says the chime will remain the same.",
        ],
        [
          "They have already made the change across the ward.",
          "Simulation is proposed ahead of rollout.",
        ],
        [
          "They favor replacing the current monitors with newer ones.",
          "The bulletin describes a setting available on the existing monitor.",
        ],
        "before rollout",
      ],
      VOCAB_CONTEXT: [
        "FOUNDATIONAL",
        "In the nurse's description, 'fleeting' most nearly means what?",
        "Visible for a short time",
        "The identifier disappears after ten seconds.",
        [
          "Displayed in several locations",
          "The passage mentions one station display.",
        ],
        [
          "Audible from far away",
          "The word describes the visual identifier, separate from the chime.",
        ],
        [
          "Changing size on the screen",
          "Visibility ends quickly, with no claim that the size changes.",
        ],
        "fleeting",
      ],
      INFERENCE_CONCLUSIONS: [
        "PROFICIENT",
        "Which staff member would benefit most directly from the proposed display setting?",
        "A nurse who reaches the station after the window would normally close",
        "The additional visibility helps someone arriving too late for the original window.",
        [
          "A nurse listening from a place where the chime cannot be heard",
          "The setting does not change the chime or its reach.",
        ],
        [
          "A clerk searching for a room after the alert has been logged",
          "The proposed display lasts until someone logs the alert.",
        ],
        [
          "An employee reading the copied transport slip outside the ward",
          "The setting affects the station monitor, not a copied slip.",
        ],
      ],
      EVALUATING_ARGUMENTS: [
        "PROFICIENT",
        "What could a simulation measure to evaluate the change most directly?",
        "How often staff identify the room from the alert alone",
        "The proposed setting aims to keep location visible on the main display.",
        [
          "How far the chime can be heard from each door",
          "The bulletin says the chime will be unchanged.",
        ],
        [
          "How many paper transport slips are copied on the ward",
          "Paperwork volume does not measure the clarity of the room display.",
        ],
        [
          "How many nurses prefer one chime to another",
          "The simulation concerns display persistence rather than selection of a sound.",
        ],
      ],
      MULTIPLE_SOURCES: [
        "ADVANCED",
        "Using both sources, what can a manager say about the room display and the observed assistance?",
        "The room identifier vanished quickly, and someone was already helping.",
        "The log shows the identifier was brief and hard to retrieve, and someone was already helping. The bulletin offers no patient timing data.",
        [
          "The brief display stopped every staff member from responding promptly.",
          "One case where a colleague was already helping does not show that all staff were delayed, and the bulletin reports no timing data.",
        ],
        [
          "The bulletin proves the brief display caused the delay in locating the room.",
          "The bulletin reports no delay and runs no causal test.",
        ],
        [
          "The bulletin shows the proposed setting already sped up assistance.",
          "No trial of the proposed setting is reported.",
        ],
      ],
    },
  },
  {
    slug: "triage-lobby-tickets",
    title: "Why the Tickets Are Numbered",
    genre: "Patient leaflet and reception sign",
    paragraphs: [
      "A numbered ticket keeps your place in our registration line. A receptionist calls each number to check names and contact information. After registration, a triage nurse checks what kind of assessment you need. The order of clinical assessments depends on urgency and can differ from the order in which tickets were called.",
      "At the triage desk your account of what has changed helps the nurse make an initial decision. That decision is provisional. If you notice a change while waiting, let the triage desk know so the nurse can review it. Keep your ticket with you until a member of staff tells you that it can be discarded.",
      "Reception sign. If you step outside after registering, tell the reception desk before leaving the lobby. When you return, take the seat a staff member points out to you. Keep your existing ticket.",
    ],
    questions: {
      MAIN_IDEA: [
        "FOUNDATIONAL",
        "Which misunderstanding does this leaflet chiefly address?",
        "Ticket order and priority for assessment are separate.",
        "The opening explains that ticket numbers govern registration and urgency governs assessment.",
        [
          "Someone must collect and discard all tickets at closing.",
          "Ticket disposal appears only as a secondary instruction.",
        ],
        [
          "Every patient needs a new ticket after leaving a seat.",
          "The included sign explicitly directs visitors to keep the original ticket.",
        ],
        [
          "Contact information changes the urgency of every case.",
          "The receptionist verifies contact details separately from triage.",
        ],
      ],
      SUPPORTING_DETAILS: [
        "DEVELOPING",
        "Which information does the receptionist verify when calling a ticket?",
        "Names and contact information",
        "The first paragraph names both registration details.",
        [
          "Symptoms and assessment priority",
          "The triage nurse handles the initial clinical decision.",
        ],
        [
          "The patient's previous ticket numbers",
          "The leaflet relies on the current registration ticket.",
        ],
        [
          "The seat and door the patient will use",
          "The sign gives separate instructions for seating after a return.",
        ],
      ],
      SEQUENCE_SUMMARY: [
        "PROFICIENT",
        "Which step follows registration in the leaflet's account of a first visit?",
        "The triage nurse assesses what is needed.",
        "The leaflet explicitly places this review after registration.",
        [
          "The receptionist issues a replacement ticket.",
          "There is no stated need for a replacement.",
        ],
        [
          "The patient discards the ticket without asking.",
          "The patient keeps the ticket until staff say it can be discarded.",
        ],
        [
          "The clinical team calls everyone by ticket number.",
          "Clinical assessment is ordered by urgency.",
        ],
      ],
      TEXT_STRUCTURE: [
        "DEVELOPING",
        "How does the opening paragraph help readers distinguish the jobs of two staff members?",
        "It explains the receptionist’s role, then the nurse’s.",
        "The job-specific steps separate administrative order from clinical urgency.",
        [
          "It sorts both staff members' responsibilities by how long they take.",
          "The paragraph gives no time intervals for either role.",
        ],
        [
          "It contrasts their recommendations about stepping outside.",
          "The outing instructions appear on the sign and involve reception.",
        ],
        [
          "It compares their opinions about the usefulness of tickets.",
          "No opinions from either person are included.",
        ],
      ],
      TONE_PURPOSE: [
        "FOUNDATIONAL",
        "Why does the leaflet include the instruction 'let the triage desk know'?",
        "It gives readers a clear action if their situation changes.",
        "The leaflet tells patients to report a change so the nurse can reassess.",
        [
          "It asks readers to review how the ticket system was built.",
          "The instruction concerns a present change, with no system history.",
        ],
        [
          "It encourages patients to decide the order of assessments.",
          "The triage nurse retains responsibility for the decision.",
        ],
        [
          "It asks visitors to justify leaving the building.",
          "The quoted direction concerns a changed condition, not an outing.",
        ],
        "let the triage desk know",
      ],
      VOCAB_CONTEXT: [
        "DEVELOPING",
        "What meaning of 'provisional' fits the triage decision described here?",
        "Subject to later review",
        "The next sentence explains that changes can lead to another review.",
        [
          "Valid for every visitor",
          "The nurse makes a decision using information about an individual patient.",
        ],
        [
          "Entered on the ticket",
          "The ticket identifies a place in the registration line.",
        ],
        [
          "Transferred to the receptionist",
          "The triage desk is the point of contact for reconsideration.",
        ],
        "provisional",
      ],
      INFERENCE_CONCLUSIONS: [
        "FOUNDATIONAL",
        "A visitor registered sooner than another visitor but is assessed later. What would the leaflet lead you to infer?",
        "The other visitor may have had higher clinical priority.",
        "The leaflet makes urgency the basis for clinical order.",
        [
          "The earlier visitor received a replacement ticket.",
          "A replacement is neither described nor required to explain the order.",
        ],
        [
          "The receptionist must have called the numbers out of order.",
          "Registration order and assessment order can differ without any registration mistake.",
        ],
        [
          "The waiting visitor must have left the lobby.",
          "No departure is necessary for triage order to differ from ticket order.",
        ],
      ],
      EVALUATING_ARGUMENTS: [
        "DEVELOPING",
        "What record would best help a supervisor check whether assessments begin in order of urgency?",
        "A record linking triage priorities to assessment start times",
        "Pairing each priority assignment with its assessment start time reveals the actual order.",
        [
          "A list of registration numbers and the printer used",
          "The printer has no bearing on clinical priority.",
        ],
        [
          "A count of discarded tickets by day",
          "The count provides neither each patient's priority nor the order of assessment.",
        ],
        [
          "A transcript of the receptionist's directions to returning visitors",
          "The sign concerns returning and sitting down, separate from clinical assessment order.",
        ],
      ],
      MULTIPLE_SOURCES: [
        "PROFICIENT",
        "A registered visitor steps outside, then returns and notices a change in symptoms. Combining the sign and leaflet, what should the visitor do?",
        "Keep the ticket and report the change to triage.",
        "The sign preserves the ticket on return, and the leaflet directs updates to triage.",
        [
          "Collect another ticket and tell registration about the change.",
          "The sign expressly says to keep the existing ticket, and triage handles the change.",
        ],
        [
          "Discard the existing ticket and wait until called for registration.",
          "The sign retains the ticket and the visitor is already registered.",
        ],
        [
          "Keep the ticket and wait for reception to review the symptoms.",
          "The clinical update belongs at the triage desk.",
        ],
      ],
    },
  },
  {
    slug: "labels-in-transit",
    title: "The Stop Between the Unit and the Lab",
    genre: "Clinical operations case report",
    paragraphs: [
      "A courier brought a specimen carrier to laboratory intake just before the morning collection run ended. The order number on the accompanying slip differed by one digit from the number on the container. The intake employee first moved the carrier to a designated holding area, and then called the unit for clarification. The two identifiers could not be reconciled by looking at the slip alone.",
      "An analyst who reviewed the incident found an extra step in the route. Unit staff generated order slips in their workroom, but carriers paused at a shared collection point while the courier finished another stop. Several separate slips had been set side by side at the collection point. The analyst could establish where the documents had been laid out. She could not reconstruct who paired each sheet with a carrier.",
      "At a review meeting, the analyst proposed testing a different document holder attached to each carrier. She advised against overwriting one number to match the other, describing the mismatch as a signal worth preserving. An attached holder would address one place where a slip might get separated from a carrier.",
      "Courier route card. Collect carriers from Unit A at 7:30 and Unit B at 7:40. Keep papers inside the holder when a carrier has one. Record delivery at laboratory intake, including carriers placed on hold.",
    ],
    questions: {
      MAIN_IDEA: [
        "DEVELOPING",
        "What is the focus of this case report?",
        "A document mismatch exposes a weakness during specimen transport.",
        "The report traces a mismatch and proposes a holder to reduce a separation opportunity.",
        [
          "A courier changes the daily route to make intake faster.",
          "The route card gives a schedule, without changing the route.",
        ],
        [
          "A laboratory replaces its way of creating order numbers.",
          "No replacement numbering method is described.",
        ],
        [
          "A collection team expands its morning hours.",
          "The collection run provides setting and does not change.",
        ],
      ],
      SUPPORTING_DETAILS: [
        "FOUNDATIONAL",
        "Where did the analyst establish that several slips had been laid next to one another?",
        "At the shared collection point",
        "The second paragraph locates the separate slips at the shared stop.",
        [
          "In Unit A's workroom",
          "The workroom generates slips, but no grouping there is reported.",
        ],
        [
          "At laboratory intake",
          "The mismatch was noticed there after transport.",
        ],
        [
          "Inside the analyst's review folder",
          "The analyst examined the route and did not assemble the original slips.",
        ],
      ],
      SEQUENCE_SUMMARY: [
        "FOUNDATIONAL",
        "Which action came first once intake spotted the two different numbers?",
        "Moving the carrier to the designated holding area",
        "The report states that the employee first moved the carrier, then called the unit.",
        [
          "Calling the courier to change the route card",
          "No change to the route card is reported.",
        ],
        [
          "Trying a holder attached to the carrier",
          "The holder was proposed later during review.",
        ],
        [
          "Overwriting the slip's number to match the carrier",
          "The analyst ultimately recommends against overwriting.",
        ],
      ],
      TEXT_STRUCTURE: [
        "PROFICIENT",
        "How does paragraph two change the scope of the report?",
        "It follows the intake incident back through the collection route.",
        "The reader follows the case back to the shared collection point.",
        [
          "It switches from observation to instructions for courier scheduling.",
          "The analyst investigates the process, while the schedule is in the separate route card.",
        ],
        [
          "It replaces the original incident with an unrelated laboratory case.",
          "The route and intake observations concern the same incident.",
        ],
        [
          "It shows the new document holder resolving an actual mismatch.",
          "The holder is proposed afterward and no results are given.",
        ],
      ],
      TONE_PURPOSE: [
        "DEVELOPING",
        "Why call the mismatch 'a signal worth preserving'?",
        "The unresolved difference can help reveal where a failure occurred.",
        "Keeping both original numbers gives reviewers evidence of an existing discrepancy.",
        [
          "The two order numbers can both be used for the same specimen.",
          "The report leaves the correct pairing unresolved.",
        ],
        [
          "The report needs a new code for couriers to learn.",
          "No coding change is proposed.",
        ],
        [
          "The carrier needs a louder alert when reaching the laboratory.",
          "The signal is documentary evidence, rather than a sound.",
        ],
        "a signal worth preserving",
      ],
      VOCAB_CONTEXT: [
        "DEVELOPING",
        "What does it mean to say that the numbers could not be 'reconciled' using the slip alone?",
        "The difference between them could not be resolved.",
        "The employee needed information beyond the one slip to determine the correct link.",
        [
          "The digits could not be read on either item.",
          "Both numbers were legible enough for an employee to spot a one-digit difference.",
        ],
        [
          "The slip could not be printed again in the workroom.",
          "No printing difficulty is described.",
        ],
        [
          "The two items could not be transported to the same room.",
          "Both reached intake together despite the mismatch.",
        ],
        "reconciled",
      ],
      INFERENCE_CONCLUSIONS: [
        "PROFICIENT",
        "Why does the analyst frame the holder as addressing a place where separation 'might' occur?",
        "The review found a vulnerability without locating the error.",
        "The analyst found loose slips together and could not reconstruct the pairing.",
        [
          "The review confirmed that holders were causing most mismatches.",
          "A different attached holder is offered as a proposed improvement.",
        ],
        [
          "The intake employee had already shown the numbers matched.",
          "The intake account establishes that the identifiers differed.",
        ],
        [
          "The analyst found that Unit B no longer uses slips.",
          "The report mentions both units on the route card with no exception for Unit B.",
        ],
      ],
      EVALUATING_ARGUMENTS: [
        "ADVANCED",
        "Which evidence would best determine whether attached holders reduce pairing errors?",
        "Mismatch rates on similar routes with and without attached holders",
        "A comparison using the relevant outcome can test the proposed improvement.",
        [
          "A vote from staff about which holder color is easiest to recognize",
          "Color preference does not measure document pairing.",
        ],
        [
          "A count of all specimens generated by the time the lab opens",
          "Specimen volume by itself cannot establish whether pairing errors decreased.",
        ],
        [
          "A survey of how many employees have read the courier route card",
          "Awareness of the route card cannot establish whether the holder changed the rate of mismatches.",
        ],
      ],
      MULTIPLE_SOURCES: [
        "PROFICIENT",
        "A manager says held carriers should never appear in delivery totals. What does the route card add to the case report that addresses this statement?",
        "It specifically directs couriers to record deliveries that include held carriers.",
        "The opening reports a hold, and the card explicitly states how held deliveries are logged.",
        [
          "It specifies which order number to use when they differ.",
          "The card never instructs the courier to choose a number.",
        ],
        [
          "It gives permission to return every held carrier to Unit A.",
          "The route stops do not assign return instructions.",
        ],
        [
          "It proves that the reported specimen reached intake without delay.",
          "The card gives routine pickup times and no elapsed time for the incident.",
        ],
      ],
    },
  },
  {
    slug: "handoff-across-languages",
    title: "A Pause to Check Meaning",
    genre: "Nursing education reflection",
    paragraphs: [
      "In a staff workshop, Alina presented a role-play about preparing a visitor for follow-up. The clinician spoke in three long stretches. The interpreter then translated each stretch, and the visitor nodded. Asked at the end where to go the following day, the visitor named the building used for today's visit.",
      "The group replayed the scene. This time the clinician gave one instruction at a time and paused for interpretation. Instead of asking if everything was clear, she asked the visitor to describe the plan in their own words. The visitor again named the wrong building. With the misunderstanding now apparent sooner, the clinician showed the building name on the appointment card and asked the visitor to point it out.",
      "Alina described the first question as an invitation to assent. She explained that agreement can be polite even when information is unclear. The revised question gave the clinician another source of feedback, with the visitor's words showing which part of the plan needed attention.",
      "Workshop survey excerpt. Ten participants said short pauses felt awkward at first. Eight marked the building example as the exercise they were most likely to recall.",
    ],
    questions: {
      MAIN_IDEA: [
        "PROFICIENT",
        "Which teaching point would best fit at the top of the workshop notes?",
        "Ask visitors to show how they understood an interpreted plan.",
        "The case illustrates how an explanation or demonstration exposes remaining confusion.",
        [
          "Repeat the full plan more loudly at the end of a visit.",
          "The revision uses shorter stretches and checks understanding, without recommending extra volume.",
        ],
        [
          "Leave all follow-up directions to the interpreter.",
          "The clinician organizes the interaction and checks the plan.",
        ],
        [
          "Use an appointment card in place of an interpreted conversation.",
          "The card supports the conversation after the misunderstanding surfaces.",
        ],
      ],
      SUPPORTING_DETAILS: [
        "DEVELOPING",
        "What did the visitor repeatedly get wrong in the role-play?",
        "The building for the next visit",
        "In both versions the visitor named the wrong building.",
        [
          "The name of the current clinician",
          "No clinician name is part of the appointment details.",
        ],
        [
          "The day when the follow-up occurred",
          "The case identifies the building as the observed confusion.",
        ],
        [
          "The location of the interpreter's office",
          "The visitor is asked about the next appointment location.",
        ],
      ],
      SEQUENCE_SUMMARY: [
        "DEVELOPING",
        "During the replay, what prompted the clinician to show the appointment card?",
        "The visitor named the wrong building.",
        "The open question revealed the incorrect location before the clinician showed the card.",
        [
          "The interpreter declined to translate the instructions.",
          "The interpreter works with each shorter segment, and no refusal occurs.",
        ],
        [
          "The visitor pointed to the correct building immediately.",
          "The clinician first shows the card and then asks the visitor to point.",
        ],
        [
          "The group filled out a workshop survey.",
          "The survey is separate from the replayed encounter.",
        ],
      ],
      TEXT_STRUCTURE: [
        "DEVELOPING",
        "Why does the workshop account retell the encounter with changes the second time?",
        "The replay makes the differences between communication approaches visible.",
        "The two versions hold the setting and misunderstanding in common while changing the prompts and pauses.",
        [
          "The replay shows that the first clinician was replaced for the next appointment.",
          "The scene repeats with a revised approach, rather than a different actual appointment.",
        ],
        [
          "The replay establishes which building hosted the workshop.",
          "Workshop location is irrelevant to the appointment misunderstanding.",
        ],
        [
          "The replay ranks several kinds of appointment cards.",
          "The card is an aid in the second scene and no competing cards are compared.",
        ],
      ],
      TONE_PURPOSE: [
        "PROFICIENT",
        "Why does Alina mention that 'agreement can be polite'?",
        "She wants clinicians to reconsider treating a nod as evidence of understanding.",
        "The opening nod is compatible with the visitor's incorrect interpretation of the location.",
        [
          "She thinks a polite nod is proof of agreement with all care decisions.",
          "Alina cautions that politeness can mask confusion.",
        ],
        [
          "She intends to criticize visitors for showing good manners.",
          "The discussion focuses on how clinicians can ask more revealing questions.",
        ],
        [
          "She argues that interpreters should skip polite parts of a conversation.",
          "The recommendation changes the clinician's prompts, with no omission of speech.",
        ],
        "agreement can be polite",
      ],
      VOCAB_CONTEXT: [
        "FOUNDATIONAL",
        "What is 'assent' in Alina's description of the first question?",
        "An expression of agreement",
        "The next sentence describes polite agreement even in the presence of confusion.",
        [
          "A request for translation",
          "The earlier question invites the visitor to affirm clarity.",
        ],
        [
          "A correction of directions",
          "The visitor agrees without resolving the incorrect location.",
        ],
        [
          "An explanation of a plan",
          "An explanation in the visitor's words is elicited by the revised question.",
        ],
        "assent",
      ],
      INFERENCE_CONCLUSIONS: [
        "PROFICIENT",
        "What does the same incorrect building in both versions suggest about short pauses on their own?",
        "Pauses alone do not guarantee understanding, since misunderstandings may persist.",
        "Even with pauses, the clinician finds the same error by asking for an explanation.",
        [
          "Pauses introduce the location error into the conversation.",
          "The visitor gives the wrong location in the first version before short pauses are used.",
        ],
        [
          "Pauses prevent interpreters from completing their work.",
          "The interpreter still translates each instruction.",
        ],
        [
          "Pauses make visual information such as a card unnecessary.",
          "The card is used after pausing and checking expose the location issue.",
        ],
      ],
      EVALUATING_ARGUMENTS: [
        "DEVELOPING",
        "Which new evidence would best support a claim that the revised conversation improves understanding?",
        "A comparison of how accurately visitors restate follow-up plans after each version",
        "Accurate restatements directly measure understanding of the instructions.",
        [
          "A count of how many participants remembered the workshop room",
          "Recalling a room says little about understanding an interpreted plan.",
        ],
        [
          "A tally of how often staff used the word 'building' in both versions",
          "Word frequency alone cannot show what the visitor understood.",
        ],
        [
          "A record of how many clinicians thought the pauses were awkward",
          "Clinician comfort is a different outcome from visitor understanding.",
        ],
      ],
      MULTIPLE_SOURCES: [
        "PROFICIENT",
        "What can the workshop narrative and survey establish together about the replay?",
        "It exposed a specific mistake and struck some as memorable.",
        "The narrative describes the revealed error and the survey measures reported expectations of recall.",
        [
          "It proved that short pauses felt natural and eliminated the visitor's error.",
          "The survey reports some awkwardness and the replay still reveals the error.",
        ],
        [
          "It prevented mistakes on later visits by all who attended.",
          "Neither source follows staff to later visits.",
        ],
        [
          "It showed that eight visitors found the building on their own.",
          "The eight respondents were workshop participants reporting expected recall.",
        ],
      ],
    },
  },
  {
    slug: "room-ready-board",
    title: "The Meaning of Ready",
    genre: "Operations memo and status legend",
    paragraphs: [
      "Operations memo. The bed coordinator noted three transfers in which a patient arrived while staff were still preparing the room. In each case a green marker showed that environmental services had cleared the space. The same green color had recently been used by the ward team as shorthand for readiness to receive a patient.",
      "The coordinator proposed replacing the dots with written states. Environmental services would clear the space and select Cleaning complete. The ward nurse would then confirm that the assigned room and required equipment matched the transfer record before marking Ready to receive. The coordinator expected the difference in labels to reduce premature movement between units.",
      "The evening administrator asked for a review of why the patients traveled early. Two transport staff said they had interpreted a green marker as permission to travel. The administrator said the view of these staff members was pertinent but noted that the sample included no transport staff from the morning shift.",
      "Draft status legend for the pilot board. Cleaning complete means housekeeping has signed off. Ready to receive means the ward has confirmed the space and equipment. If the label is missing, ask the ward nurse to check the board.",
    ],
    questions: {
      MAIN_IDEA: [
        "DEVELOPING",
        "What change is the bed coordinator seeking through the new labels?",
        "Separate cleaning completion from acceptance of a transfer.",
        "The green status meant both things, and the labels give each stage its own state.",
        [
          "Give the transport staff responsibility for checking equipment.",
          "The proposal assigns the room and equipment check to the ward nurse.",
        ],
        [
          "Reduce how often environmental services cleans a room.",
          "The coordinator is changing the status labels and keeps cleaning as a stage.",
        ],
        [
          "Change how the hospital assigns rooms to patients.",
          "The assignment itself already appears in the transfer record.",
        ],
      ],
      SUPPORTING_DETAILS: [
        "FOUNDATIONAL",
        "Who would select Cleaning complete under the proposal?",
        "Environmental services staff",
        "Paragraph two assigns this state to the team that clears the room.",
        [
          "Members of the transport team",
          "Transport workers use status information when deciding whether to travel.",
        ],
        [
          "The evening administrator",
          "The administrator reviews what happened on the early transfers.",
        ],
        [
          "The ward nurse assigned to receive the patient",
          "The ward nurse selects the later Ready to receive state.",
        ],
      ],
      SEQUENCE_SUMMARY: [
        "FOUNDATIONAL",
        "When would the nurse mark a room Ready to receive?",
        "After matching the room and equipment to the transfer record",
        "The proposal names both checks as prerequisites for this label.",
        [
          "As soon as housekeeping begins clearing the space",
          "Environmental services must first complete and mark its work.",
        ],
        [
          "After transport delivers the patient into the room",
          "The label is intended to guide transport before the move.",
        ],
        [
          "Immediately after changing all green markers to written labels",
          "The board update is separate from the confirmation for a particular transfer.",
        ],
      ],
      TEXT_STRUCTURE: [
        "DEVELOPING",
        "What does the transport staff's account add after the memo's description of the new states?",
        "Evidence about how the old marker was actually interpreted",
        "Two staff members describe reading the color as permission to travel.",
        [
          "An estimate of how much the changes will cost",
          "Neither staff member gives a cost estimate.",
        ],
        [
          "A second proposal for changing the status board",
          "Their contribution describes their reading of the old marker.",
        ],
        [
          "Confirmation that the new labels worked on both shifts",
          "The comments address earlier incidents and represent no morning transport staff.",
        ],
      ],
      TONE_PURPOSE: [
        "FOUNDATIONAL",
        "Why mention that the sample included 'no transport staff from the morning shift'?",
        "To qualify how widely the interview findings can apply",
        "The comments show how two people understood the marker but do not establish the morning staff's view.",
        [
          "To suggest the morning shift was responsible for all early transfers",
          "The absence of morning voices cannot establish their responsibility.",
        ],
        [
          "To argue that only evening workers need to check room status",
          "The board is presented as a common source of transfer information.",
        ],
        [
          "To indicate which shift the board designer chose for the pilot",
          "No pilot schedule is specified in the memo.",
        ],
        "no transport staff from the morning shift",
      ],
      VOCAB_CONTEXT: [
        "DEVELOPING",
        "Which phrase best substitutes for 'pertinent' in the administrator's assessment?",
        "Relevant to the question",
        "The accounts help explain why transport staff may have moved patients early.",
        [
          "Statistically conclusive",
          "Two accounts without morning coverage cannot settle the wider question.",
        ],
        [
          "Difficult to understand",
          "The issue is whether the views cover all shifts, rather than clarity of the comments.",
        ],
        [
          "Already common knowledge",
          "The review seeks and records the individual interpretations as evidence.",
        ],
        "pertinent",
      ],
      INFERENCE_CONCLUSIONS: [
        "DEVELOPING",
        "Why might two different teams have used the same green marker without noticing a conflict at first?",
        "Each may have read the marker according to its own responsibility.",
        "One group knew when cleaning was done, while the ward understood green as preparation for a transfer.",
        [
          "Both teams had received instructions to delay every transfer.",
          "The memo reports no such instruction.",
        ],
        [
          "One team had stopped making notes on the board altogether.",
          "The confusion involves two meanings attached to the same indicator.",
        ],
        [
          "Both groups had agreed that green represented only an equipment check.",
          "The memo identifies two distinct uses, neither limited to equipment alone.",
        ],
      ],
      EVALUATING_ARGUMENTS: [
        "PROFICIENT",
        "What should the administrator track to test the proposal's expected effect?",
        "Whether patients arrive before the ward confirms room readiness",
        "The expected improvement is fewer moves while preparation is unfinished.",
        [
          "How many wards own more than one green marker",
          "Ownership of markers is unrelated to when a particular transfer occurs.",
        ],
        [
          "How often cleaning staff request changes to their break times",
          "Break scheduling does not establish whether transfer timing improved.",
        ],
        [
          "Whether transfers cover a greater total distance through the hospital",
          "Distance measures a different operational issue from premature arrival.",
        ],
      ],
      MULTIPLE_SOURCES: [
        "PROFICIENT",
        "A transporter sees Cleaning complete on the pilot board. What do the memo and status legend indicate about the transfer?",
        "Housekeeping is done and ward confirmation is still needed.",
        "Both sources distinguish clearing the space from checking it against transfer needs.",
        [
          "The ward has confirmed equipment but housekeeping still needs to sign off.",
          "The displayed status certifies housekeeping's work only.",
        ],
        [
          "The board has no current room information and needs to be checked.",
          "The displayed label does give current cleaning information.",
        ],
        [
          "The room is ready because the first confirmation covers both teams.",
          "The legend specifies separate confirmations with different meanings.",
        ],
      ],
    },
  },
];
