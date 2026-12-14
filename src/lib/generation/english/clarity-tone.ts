import { direct, type Exercise } from "./exercise";

const toneItems: Exercise[] = [
  direct(
    "basicTone",
    "How should the records office state this deadline as a direct instruction?\n\nStaff are required to submit the form by noon.",
    "Submit the form by noon.",
    "Noon is the exact deadline.",
    [
      "Submit the completed form before noon.",
      "Before noon excludes submissions made exactly at noon.",
    ],
    [
      "Collect the form from staff by noon.",
      "Collect instructs someone to receive the form rather than submit it.",
    ],
    [
      "Submit the form at noon.",
      "At noon changes a deadline into a specific submission time.",
    ],
  ),
  direct(
    "register",
    "The traffic notice needs an expected endpoint. Which shorter sentence keeps it?\n\nThe road closure will remain in effect until Monday morning.",
    "The road will remain closed until Monday morning.",
    "Monday morning gives the closure's expected endpoint.",
    [
      "The road will close on Monday morning.",
      "Monday morning is the expected endpoint, not the beginning.",
    ],
    [
      "The road will remain closed through Monday.",
      "Through Monday extends the restriction beyond the stated endpoint.",
    ],
    [
      "The road will reopen by Monday morning.",
      "By introduces the possibility of reopening earlier.",
    ],
  ),
  direct(
    "formalTone",
    "Which update keeps the booking in progress and removes unnecessary words?\n\nThe group is presently in the process of reserving Room 4.",
    "The group is reserving Room 4.",
    "“Is reserving” preserves the action in progress, while the completed-action and intent choices do not.",
    [
      "The group has reserved Room 4.",
      "Has reserved reports a completed booking.",
    ],
    [
      "The group plans to reserve Room 4.",
      "Plans to describes intent without showing that booking has begun.",
    ],
    [
      "The group is holding Room 4 for a reservation.",
      "Holding a space is different from making a reservation for it.",
    ],
  ),
  direct(
    "formalTone",
    "Rewrite the maintenance note with a direct causal connector. Which revision preserves the account?\n\nDue to the fact that the valve leaked, the crew closed the line.",
    "Because the valve leaked, the crew closed the line.",
    "Because retains the reason for the closure.",
    [
      "The valve leaked because the crew closed the line.",
      "This reverses the cause, making the closure the reason the valve leaked.",
    ],
    [
      "The valve leaked after the crew closed the line.",
      "After reverses the order and removes the causal relationship.",
    ],
    [
      "The valve leaked, but the crew closed the line.",
      "But frames the closure as a contrast rather than a response to the leak.",
    ],
  ),
  direct(
    "formalTone",
    "Which wording tells archive visitors that the maps are available without charge or conditions?\n\nPlease be advised that maps are available at no cost.",
    "Maps are available at no cost.",
    "At no cost retains the price information.",
    [
      "Maps are included with admission.",
      "This ties availability to admission, which the notice does not mention.",
    ],
    [
      "Maps can be borrowed at no cost.",
      "Borrowed creates a return obligation absent from the notice.",
    ],
    [
      "Maps are free upon request.",
      "Upon request adds a prerequisite absent from the notice.",
    ],
  ),
  direct(
    "formalTone",
    "Which revision removes the wordy phrase “It is possible that” while keeping the uncertainty of the change?\n\nIt is possible that the session may be rescheduled.",
    "The session may be rescheduled.",
    "May preserves the uncertainty of the change.",
    [
      "The session has been rescheduled.",
      "Has been reports that the change already occurred.",
    ],
    [
      "The session must be rescheduled.",
      "Must turns a possibility into a requirement.",
    ],
    [
      "The session will probably be rescheduled.",
      "Probably adds a stronger estimate of likelihood than the update gives.",
    ],
  ),
  direct(
    "formalTone",
    "Which exhibit log entry records the curator’s decision without suggesting the inspection took place?\n\nThe curator made the decision to inspect the display.",
    "The curator decided to inspect the display.",
    "Decided preserves the difference between deciding and completing the inspection.",
    [
      "The curator chose a date for the inspection.",
      "No inspection date was selected in the original account.",
    ],
    [
      "The curator considered inspecting the display.",
      "Considered reports deliberation rather than a decision.",
    ],
    [
      "The curator arranged for the display to be inspected.",
      "Arranged suggests preparations or delegation beyond the decision described.",
    ],
  ),
  direct(
    "basicTone",
    "How should the delivery record give the exact time the parcels arrived?\n\nThe parcels were delivered at a time of 9 a.m.",
    "The parcels were delivered at 9 a.m.",
    "At 9 a.m. states when the delivery happened.",
    [
      "The parcels were due at 9 a.m.",
      "Due reports a scheduled time rather than an arrival.",
    ],
    [
      "The parcels were dispatched at 9 a.m.",
      "Dispatched refers to departure rather than delivery.",
    ],
    [
      "The parcels were delivered by 9 a.m.",
      "By gives an upper limit and permits earlier delivery.",
    ],
  ),
  direct(
    "register",
    "Select the concise sentence that reports the survey’s response count.\n\nA total number of 18 participants returned the survey.",
    "Eighteen participants returned the survey.",
    "Returned specifies the action taken by those counted.",
    [
      "Eighteen participants received the survey.",
      "Receiving the survey reports distribution to participants, not any response.",
    ],
    [
      "Eighteen surveys were sent to participants.",
      "This describes distribution rather than returns.",
    ],
    [
      "Eighteen participants agreed to return the survey.",
      "Agreement is a commitment to return it, regardless of whether they did.",
    ],
  ),
  direct(
    "formalTone",
    "How can the library describe the available extension without suggesting it has already been granted?\n\nThe book can be renewed for an additional period of two weeks.",
    "The book can be renewed for two more weeks.",
    "Can be renewed describes what is available without claiming renewal has occurred.",
    [
      "The book can be renewed within two weeks.",
      "Within two weeks gives a window for requesting renewal rather than a length of extension.",
    ],
    [
      "The book must be renewed for two weeks.",
      "Must turns an available option into a requirement.",
    ],
    [
      "The book’s renewal lasts up to two weeks.",
      "Up to implies that the extension may be shorter.",
    ],
  ),
  direct(
    "register",
    "A workshop is accepting registrations now and has been doing so. Which update says this most efficiently?\n\nAt this point in time, registration is still open.",
    "Registration remains open.",
    "Remains open preserves the current status.",
    [
      "Registration opens shortly.",
      "The future tense implies registrations cannot yet be made.",
    ],
    [
      "Registration has reopened.",
      "Reopened indicates a prior closure, which is not reported.",
    ],
    ["Registration closes soon.", "Soon adds an unsupported deadline."],
  ),
  direct(
    "formalTone",
    "Which line belongs in minutes that document the committee’s agreement without claiming it has acted on it?\n\nThe committee came to an agreement to review the plan in June.",
    "The committee agreed to review the plan in June.",
    "Agreed to review preserves the distinction between the decision and the future review.",
    [
      "The committee discussed the plan in June.",
      "This places a discussion in June rather than an agreed review.",
    ],
    [
      "The committee approved the plan for June.",
      "This implies an approval beyond the agreement to review.",
    ],
    [
      "The committee proposed reviewing the plan in June.",
      "Proposed describes a suggestion and does not establish agreement.",
    ],
  ),
  direct(
    "formalTone",
    "Which verb best replaces the wordy construction in this training note without changing what the instructor did?\n\nThe instructor gave an explanation of the check-in procedure.",
    "The instructor explained the check-in procedure.",
    "Explained names the same action directly.",
    [
      "The instructor demonstrated the check-in procedure.",
      "Demonstrated indicates the steps were shown in practice, while the note only says they were explained.",
    ],
    [
      "The instructor introduced the check-in procedure.",
      "Introduced can mean the instructor established the procedure or mentioned it without explaining it.",
    ],
    [
      "The instructor reviewed the check-in procedure.",
      "Reviewed can describe looking over existing instructions rather than explaining them.",
    ],
  ),
  direct(
    "register",
    "What direct instruction preserves both limits of this parking restriction?\n\nParking on the east side is not permitted during resurfacing.",
    "Do not park on the east side during resurfacing.",
    "The instruction limits the restriction to the east side and the resurfacing period.",
    [
      "Do not park on either side during resurfacing.",
      "Either side expands the restriction beyond the east side.",
    ],
    [
      "Avoid the east side during resurfacing, if possible.",
      "If possible makes the prohibition sound optional.",
    ],
    [
      "Do not park on the east side after resurfacing.",
      "After shifts the restriction to the wrong period.",
    ],
  ),
  direct(
    "basicTone",
    "The records team wants to keep its stated purpose while shortening the introductory phrase. Which revision does both?\n\nIn order to preserve the original files, the team saved separate copies.",
    "To preserve the original files, the team saved separate copies.",
    "The shortened introductory phrase retains the purpose of saving copies.",
    [
      "To preserve the copies, the team saved the original files.",
      "This reverses what was protected and what was saved.",
    ],
    [
      "The team saved copies to replace the original files.",
      "Replacing originals conflicts with preserving them.",
    ],
    [
      "The team saved separate copies of the original files.",
      "This describes what was copied but drops the purpose of keeping the originals intact.",
    ],
  ),
  direct(
    "register",
    "Which inventory entry states the delivered quantity without unnecessary wording?\n\nThe shipment contained a quantity of 24 trays.",
    "The shipment contained 24 trays.",
    "Contained reports the delivered count.",
    [
      "The order was for 24 trays.",
      "The number requested need not match the number delivered.",
    ],
    [
      "The shipment could hold 24 trays.",
      "Capacity does not establish how many trays actually arrived.",
    ],
    [
      "Staff unpacked 24 trays from the shipment.",
      "Unpacking is an additional action not reported in the original.",
    ],
  ),
  direct(
    "register",
    "How should the inspection summary state that the panels still need work?\n\nThere are three ceiling panels that require replacement.",
    "Three ceiling panels need replacement.",
    "Need replacement describes pending work.",
    [
      "Three ceiling panels are being replaced.",
      "Are being replaced indicates that work is underway.",
    ],
    [
      "Three ceiling panels should be inspected for replacement.",
      "This makes replacement contingent on another inspection.",
    ],
    [
      "The crew will replace three ceiling panels tomorrow.",
      "The original identifies work needed without assigning a crew or date.",
    ],
  ),
  direct(
    "formalTone",
    "How can the test report remove the redundant phrase while preserving exact equality?\n\nThe readings were identical to one another.",
    "The readings were identical.",
    "Identical means exactly the same.",
    [
      "The readings were nearly identical.",
      "Nearly permits a difference where the original reports none.",
    ],
    [
      "The readings were equally reliable.",
      "This compares measurement quality, not values.",
    ],
    [
      "The readings matched within tolerance.",
      "Within tolerance allows small differences.",
    ],
  ),
  direct(
    "register",
    "Which sentence simplifies the description of the future response while retaining the specified contact method?\n\nThe coordinator will provide a response by email.",
    "The coordinator will respond by email.",
    "Will respond preserves the future action and its channel.",
    [
      "The coordinator may respond by email.",
      "May makes an assured response sound uncertain.",
    ],
    [
      "The coordinator will send an email update.",
      "An update need not be a response to the recipient.",
    ],
    [
      "The coordinator responded by email.",
      "Past tense places the response before the notice.",
    ],
  ),
  direct(
    "register",
    "What does the diagram show? Choose the clearest caption that stays within the original claim.\n\nThe diagram illustrates where the filter is located.",
    "The diagram shows the filter’s location.",
    "Location preserves the limited information the diagram provides.",
    [
      "The diagram shows the filter’s shape.",
      "Shape is not part of the original claim, so this caption adds an unsupported detail.",
    ],
    [
      "The diagram shows how to install the filter.",
      "Installation steps go beyond showing a location.",
    ],
    [
      "The diagram identifies why the filter is needed.",
      "A location does not explain the filter’s purpose.",
    ],
  ),
  direct(
    "basicTone",
    "Which outage summary gives elapsed time rather than a clock reading or estimate?\n\nThe outage lasted for a time period of two hours.",
    "The outage lasted two hours.",
    "Two hours expresses duration.",
    [
      "The outage ended at two o’clock.",
      "This is an endpoint rather than an elapsed time.",
    ],
    [
      "The outage lasted about two hours.",
      "About introduces uncertainty absent from the record.",
    ],
    [
      "The outage lasted at least two hours.",
      "At least sets a lower limit, without preserving the recorded duration.",
    ],
  ),
  direct(
    "basicTone",
    "How can the revision policy use a familiar connector and still make clear when to rename the draft?\n\nPrior to making changes, save the draft under a new name.",
    "Before making changes, save the draft under a new name.",
    "Before retains the required order.",
    [
      "As you make changes, save the draft under a new name.",
      "As permits changing the draft and renaming it at the same time.",
    ],
    [
      "After making changes, save the draft under a new name.",
      "After reverses the order in the policy.",
    ],
    [
      "Before making changes, save the draft under its current name.",
      "This preserves the order but drops the requirement for a distinct filename.",
    ],
  ),
  direct(
    "formalTone",
    "Which progress report trims the wordy verb phrase while retaining the completion milestone?\n\nThe crew did in fact complete the repair by Friday.",
    "The crew completed the repair by Friday.",
    "Completed by Friday preserves the milestone and its deadline.",
    [
      "The crew planned to finish the repair by Friday.",
      "A plan does not establish the result.",
    ],
    [
      "The crew completed the repair on Friday.",
      "On Friday supplies a specific completion date absent from by Friday.",
    ],
    [
      "The crew was ready to repair the equipment by Friday.",
      "Being ready to start falls short of finishing the repair.",
    ],
  ),
  direct(
    "register",
    "Which sentence states the study’s purpose directly without claiming that it reached a conclusion?\n\nThe study has the purpose of comparing the two materials.",
    "The study compares the two materials.",
    "Compares preserves the stated aim without claiming a recommendation.",
    [
      "The study ranks the two materials.",
      "Ranking implies an order the study description never reports.",
    ],
    [
      "The study tests the two materials independently.",
      "Independent testing does not state the intended comparison.",
    ],
    [
      "The study determines which material is superior.",
      "Determines claims a judgment beyond the stated purpose of comparing.",
    ],
  ),
  direct(
    "register",
    "The gallery wants a shorter invitation line. Which wording keeps the event and time intact?\n\nThe reception will take place on Thursday evening.",
    "The reception is Thursday evening.",
    "Thursday evening preserves the expected time.",
    [
      "The reception continues until Thursday evening.",
      "Continues until indicates that an event has already begun and names its endpoint.",
    ],
    [
      "The exhibition opens Thursday evening.",
      "The exhibition’s opening may differ from the timing of its reception.",
    ],
    [
      "The reception ends Thursday evening.",
      "The original schedules the event without specifying when it ends.",
    ],
  ),
  direct(
    "formalTone",
    "Which handbook rewrite keeps the rule mandatory for every shift and makes it more concise?\n\nAll volunteers must wear a visible identification badge at all times during their shifts.",
    "Volunteers must keep their identification badges visible throughout their shifts.",
    "Must and throughout retain the required duration and strength of the rule.",
    [
      "Volunteers should display their identification badges throughout their shifts.",
      "Should weakens the requirement.",
    ],
    [
      "Volunteers must carry their identification badges throughout their shifts.",
      "Carrying a badge does not ensure it can be seen.",
    ],
    [
      "Volunteers must show their identification badges at the start of each shift.",
      "The rule requires visibility for more than the start of the shift.",
    ],
  ),
  direct(
    "register",
    "Select a direct mailroom instruction that preserves the parcel type and identifies the bin.\n\nPlease make sure to place outgoing parcels in the marked bin.",
    "Place outgoing parcels in the marked bin.",
    "Outgoing identifies exactly which parcels belong in the bin.",
    [
      "Place all parcels in the marked outgoing bin.",
      "All parcels includes incoming parcels.",
    ],
    [
      "Place outgoing parcels in any open bin.",
      "The original specifies the marked bin.",
    ],
    [
      "Set outgoing parcels beside the marked bin.",
      "Beside changes the placement required by the instruction.",
    ],
  ),
  direct(
    "register",
    "Which revision preserves the comparison in the memo without repeating measurement?\n\nThe second measurement was lower in value than the first measurement.",
    "The second measurement was lower than the first.",
    "Lower than the first retains the measured comparison.",
    [
      "The second measurement was low.",
      "Low gives an absolute description without the first measurement as a benchmark.",
    ],
    [
      "The second reading was equal to the first.",
      "The original reports that the second measurement was lower, not equal to the first.",
    ],
    [
      "The first measurement was lower than the second.",
      "The comparison runs in the opposite direction.",
    ],
  ),
];

export function toneExercises(): Exercise[] {
  return toneItems;
}

export const toneExercisesExtension = [
  direct(
    "basicTone",
    "Which phrase can replace the highlighted wording in a brief update?\n\nRegistration is closed |at this point in time| pending a schedule change.",
    "now",
    "Now expresses the present in one word.",
    ["then", "Then refers to a specified time elsewhere."],
    ["soon", "Soon places the event in the future."],
    ["once", "Once can refer to a past occasion."],
  ),
  direct(
    "basicTone",
    "Which replacement removes all redundancy from the highlighted staff instruction?\n\nPlease |plan ahead in advance| for the inventory check.",
    "plan",
    "Planning already implies looking ahead.",
    ["plan in advance", "In advance repeats the future orientation."],
    ["preplan ahead", "Ahead duplicates the prefix and the verb."],
    ["plan beforehand", "Beforehand repeats an idea inherent in plan."],
  ),
  direct(
    "basicTone",
    "Which adjective can replace the student’s idiom in a course evaluation?\n\nI found the survey |a piece of cake| once I understood the rating scale.",
    "easy",
    "The idiom describes low difficulty.",
    ["short", "Duration and difficulty are different."],
    ["useful", "Ease says nothing about usefulness."],
    ["familiar", "A new task can also be easy."],
  ),
  direct(
    "formalTone",
    "How should the laboratory report revise the sentence to identify the actor in active voice?\n\nThe slides were labeled by Chen.",
    "Chen labeled the slides.",
    "Chen performs the action expressed by labeled.",
    ["The slides received labels.", "This drops Chen from the account."],
    [
      "Chen had the slides labeled.",
      "This can mean someone else did the labeling.",
    ],
    ["The slides were labeled.", "The passive form omits the actor."],
  ),
  direct(
    "precision",
    "Which audit statement limits the finding to what the reviewer observed?\n\nA reviewer found blank entries in 6 of 80 files.",
    "Six of the 80 files contained blanks.",
    "The count and the unit of observation are preserved.",
    [
      "Six staff members left entries blank.",
      "A file count cannot identify how many people wrote entries.",
    ],
    [
      "Six of 80 entries were incomplete.",
      "The denominator counts files, not entries.",
    ],
    [
      "Six files lacked the required signatures.",
      "No particular field was identified.",
    ],
  ),
  direct(
    "register",
    "Which instruction belongs in a formal appointment letter and keeps the original request?\n\nGive us a buzz if you’re running late.",
    "Please call if you are running late.",
    "The wording states the action and condition politely.",
    [
      "Ring us up if you get held up.",
      "Both phrasal expressions are conversational.",
    ],
    [
      "Call after missing your appointment.",
      "The timing changes from a delay to a missed visit.",
    ],
    [
      "Please write if you are running late.",
      "Writing changes the requested contact method.",
    ],
  ),
  direct(
    "precision",
    "Which note records both details without assuming causation?\n\nA patient says the bus route changed and reports missing two visits.",
    "The patient reported a route change and two missed visits.",
    "Reported attributes both facts without asserting a connection.",
    [
      "A route change caused the patient to miss two visits.",
      "Caused asserts an unverified link.",
    ],
    [
      "The patient blamed two missed visits on the bus.",
      "Blamed attributes an explanation the patient did not give.",
    ],
    [
      "Two bus cancellations prevented the patient from attending.",
      "A route change need not mean any bus was canceled.",
    ],
  ),
  direct(
    "formalTone",
    "How can the bulletin clarify the statement if Rosa was at reception?\n\nWhen Maya called Rosa, she was at reception.",
    "Rosa was at reception when Maya called her.",
    "The main clause places Rosa at the specified location.",
    [
      "Maya called Rosa from the reception desk.",
      "From locates the caller instead.",
    ],
    [
      "Maya was at reception when she called Rosa.",
      "This explicitly places Maya there.",
    ],
    [
      "At reception, Maya made a call to Rosa.",
      "The opening phrase modifies Maya’s action.",
    ],
  ),
  direct(
    "precision",
    "Which headline avoids extending the survey’s finding beyond the sample?\n\nOf 50 respondents, 34 preferred email.",
    "Most respondents preferred email",
    "More than half of those surveyed chose email.",
    [
      "Most patients prefer email",
      "Patients outside the sample were never counted.",
    ],
    [
      "Email improved survey participation",
      "The survey measured preference, not participation changes.",
    ],
    [
      "Email earned unanimous support",
      "Sixteen respondents did not select that option.",
    ],
  ),
  direct(
    "register",
    "Which replacement suits official minutes and keeps the timing unspecified?\n\nThe meeting got kicked down the road.",
    "The meeting was postponed.",
    "Postponed indicates a delay without giving a date.",
    ["The meeting was canceled.", "Cancellation removes the planned event."],
    [
      "The meeting was pushed way back.",
      "Way back is informal and adds a degree of delay.",
    ],
    [
      "The meeting resumes next Tuesday.",
      "This supplies an unsupported date and suggests a pause.",
    ],
  ),
  direct(
    "formalTone",
    "Which instruction communicates the policy most directly?\n\nA policy requires both a badge and a key for entry.",
    "Bring both your badge and your key.",
    "Both makes the joint requirement explicit.",
    ["Bring your badge or your key.", "Or permits either item alone."],
    [
      "A badge and a key are recommended.",
      "Recommended weakens the requirement.",
    ],
    [
      "Bring a badge and, if available, a key.",
      "The qualification makes the key optional.",
    ],
  ),
  direct(
    "precision",
    "Which entry records the observation without assigning a motive or emotion?\n\nAn observer saw a visitor check the clock four times.",
    "The visitor looked at the clock four times.",
    "The statement records a visible action and its frequency.",
    [
      "The visitor anxiously watched the clock.",
      "Anxiety is an interpretation of the action.",
    ],
    [
      "The visitor wanted the session to end.",
      "A desire to leave cannot be observed directly.",
    ],
    [
      "The visitor checked how late the clinician was.",
      "This assumes a delay and a reason for looking.",
    ],
  ),
  direct(
    "formalTone",
    "Which revision replaces the abstract noun with a precise active verb?\n\nThe distribution of forms was carried out by aides.",
    "Aides distributed the forms.",
    "Distributed directly expresses what the aides did.",
    [
      "Aides arranged for form distribution.",
      "Arranging distribution need not involve handing out forms.",
    ],
    ["Forms were distributed by aides.", "The verb remains passive."],
    [
      "Aides handled the distribution of forms.",
      "Distribution remains a noun.",
    ],
  ),
  direct(
    "precision",
    "Which sentence reports the timing without attributing the decline to either change?\n\nWait times fell after a kiosk opened, but staffing also increased.",
    "Waits fell after the kiosk opened and staffing increased.",
    "After establishes sequence while leaving cause open.",
    [
      "The new kiosk and added staff shortened waits.",
      "Shortened attributes the effect to both changes.",
    ],
    [
      "Added staff reduced waits despite the new kiosk.",
      "Despite implies that the kiosk hindered progress.",
    ],
    [
      "The kiosk reduced waits more than extra staff did.",
      "The comparison requires separate estimates of the two effects.",
    ],
  ),
  direct(
    "register",
    "Which direction gives visitors the same destination in plain language?\n\nProceed to the adjacent suite.",
    "Go to the suite next door.",
    "Next door locates the adjoining suite clearly.",
    ["Walk to the suite upstairs.", "Upstairs specifies a different floor."],
    [
      "Proceed to the contiguous unit.",
      "Contiguous is less familiar than adjacent.",
    ],
    ["Go to any nearby suite.", "Nearby allows several destinations."],
  ),
];
