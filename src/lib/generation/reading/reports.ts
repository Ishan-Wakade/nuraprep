import type { Book } from "./types";

export const reports: Book[] = [
  {
    slug: "the-cooling-room-clock",
    title: "The Cooling Room’s Clock",
    genre: "Public health field report",
    paragraphs: [
      "The city of Melvern opened a cooling room in its central library last July. Staff recorded 42 entries on the first Friday of the pilot and 19 on Saturday. A council aide interpreted the drop as evidence that weekend hours could be reduced, but the public health team wanted to know how people were reaching the room.",
      "The team laid the library clock beside the bus schedule. On Friday, buses stopped nearby until an hour before the room closed. On Saturday, the last bus left before the room’s final three hours. A voluntary exit questionnaire asked which hours visitors could use, but it was distributed only after people had reached the building.",
      "The entry count is provisional as a guide to weekend demand. It describes activity under the hours and routes actually available. Before making a permanent schedule, the team proposed posting the room’s hours and offering a later Saturday bus for two weekends. A matched comparison would record entries by hour and note differences in weather.",
      "Transit dispatch memo. A later bus could stop at the library at 6 p.m. and 7 p.m. on two Saturdays. The dispatcher asked the library to remain open until at least 7:30 p.m. so each trip would arrive during open hours.",
    ],
    questions: {
      MAIN_IDEA: [
        "DEVELOPING",
        "What conclusion belongs in the executive summary of the cooling room report?",
        "Saturday entry counts may reflect limited bus service.",
        "The comparison shows a plausible barrier to reaching the room on Saturdays.",
        [
          "Weekend entry counts establish how many residents need the room.",
          "The figures measure visits under the current arrangement.",
        ],
        [
          "Weekday room hours should be reduced to match the bus schedule.",
          "The report proposes a Saturday transportation test.",
        ],
        [
          "Library visitors prefer weekday service because of the room’s location.",
          "No preference about the location was measured.",
        ],
      ],
      SUPPORTING_DETAILS: [
        "DEVELOPING",
        "Who actually received the library’s exit questionnaire?",
        "People who had already reached the library",
        "Paragraph two says the questionnaire was distributed only after people had reached the building, so it went to visitors who had already arrived.",
        [
          "Passengers waiting for the last Saturday bus",
          "No survey of passengers is described.",
        ],
        [
          "Residents who called the council office",
          "The aide interpreted the counts but did not survey callers.",
        ],
        [
          "Anyone who considered visiting that weekend",
          "The survey was limited to people who entered.",
        ],
      ],
      SEQUENCE_SUMMARY: [
        "PROFICIENT",
        "Which action comes between arranging the test service and comparing its results with the existing schedule?",
        "Record room entries during the test weekends.",
        "The comparison requires entry counts from the test weekends, to set against the pilot counts.",
        [
          "Make the Saturday service permanent.",
          "The permanent schedule is decided after the comparison, not between those steps.",
        ],
        [
          "Shorten the Friday opening hours.",
          "Nothing in the passage proposes changing Friday hours; the test adds a later Saturday bus and posts the room's hours.",
        ],
        [
          "Rank the exit surveys by length.",
          "Survey length is irrelevant to the comparison.",
        ],
      ],
      TEXT_STRUCTURE: [
        "DEVELOPING",
        "How does the bus schedule in Paragraph 2 change the direction of the report?",
        "It offers another explanation for the counts.",
        "Bus availability could influence how many people arrive.",
        [
          "It replaces the entry count with a revised total.",
          "No count is recalculated in Paragraph 2.",
        ],
        [
          "It supplies a timeline of the room’s construction.",
          "The schedule concerns access during open hours.",
        ],
        [
          "It lists the steps required to hire a driver.",
          "Staffing is absent from the schedule discussion.",
        ],
      ],
      TONE_PURPOSE: [
        "DEVELOPING",
        "What stance does the report take toward immediate reductions in Saturday hours?",
        "Cautious about acting on limited evidence",
        "The team proposes a test before settling the hours.",
        [
          "Confident that the room is underused",
          "That was the aide’s interpretation.",
        ],
        [
          "Resigned to losing the weekend service",
          "The team is actively proposing a Saturday improvement.",
        ],
        [
          "Enthusiastic about expanding hours citywide",
          "The trial concerns one library and two weekends.",
        ],
        "Before making a permanent schedule",
      ],
      VOCAB_CONTEXT: [
        "FOUNDATIONAL",
        "Which meaning of “provisional” best fits the team’s assessment?",
        "Subject to change with more evidence",
        "A pilot could alter how the team interprets current entries.",
        [
          "Secret until officials release it",
          "The report gives the actual counts.",
        ],
        [
          "Limited to a particular geographic area",
          "The quality of the information is the issue.",
        ],
        [
          "Rounded to the nearest whole number",
          "No rounding procedure is mentioned.",
        ],
        "provisional",
      ],
      INFERENCE_CONCLUSIONS: [
        "PROFICIENT",
        "Which resident’s experience could be absent from the exit survey for the reason the report identifies?",
        "A resident who needed a bus after the final Saturday departure",
        "Someone unable to reach the library could not receive the survey.",
        [
          "A resident who waited in the room before leaving Saturday",
          "The survey was available to people who reached the room.",
        ],
        [
          "A Friday visitor who stayed until closing",
          "Closing time does not remove a visitor from the target group.",
        ],
        [
          "A Saturday visitor who answered only some questions",
          "Partial responses involve a different limitation.",
        ],
      ],
      EVALUATING_ARGUMENTS: [
        "ADVANCED",
        "A member says low Saturday attendance proves residents prefer to stay home. Which finding, if observed, would most directly weaken that claim?",
        "Evening entries rise when later buses run under similar weather.",
        "A rise when transit access improves under similar weather supports an explanation involving transportation.",
        [
          "The library uses the same visitor sign-in sheet on Friday and Saturday.",
          "Identical sign-in sheets do not challenge the member's claim about why residents stayed away.",
        ],
        [
          "A visitor reports that the library has more seating than a neighboring site.",
          "A seating comparison does not show why people stayed home.",
        ],
        [
          "The room sees more Saturday visitors before noon than around midday.",
          "Time-of-day counts alone do not show whether limited transit access, rather than preference, kept people away.",
        ],
      ],
      MULTIPLE_SOURCES: [
        "ADVANCED",
        "Which paired change uses the dispatch memo to carry out the proposed evening access test?",
        "Run both later buses and keep the room open through 7:30 p.m.",
        "The room must still accept visitors at both memo times.",
        [
          "Run both later buses and close the room at 6:30 p.m.",
          "The 7 p.m. trip would still arrive after closing.",
        ],
        [
          "Keep the room open until 7:30 p.m. and retain the old last bus.",
          "This changes room hours without testing later bus access.",
        ],
        [
          "Run an extra weekday trip and keep both weekend schedules as they are.",
          "The field team proposed a Saturday test.",
        ],
      ],
    },
  },
  {
    slug: "appointment-reminders-pilot",
    title: "Who Received the Reminder?",
    genre: "County program evaluation",
    paragraphs: [
      "Two county offices tried to reduce missed vaccination appointments by sending reminders the day before each visit. East Office sent a text to the telephone number on file. Mill Office sent the same text, then offered one telephone call whenever its system marked the text undeliverable. The county tracked attendance for four weeks.",
      "East Office delivered 126 of 170 texts and logged 111 arrivals. Mill Office delivered 125 of 168 texts and logged 127 arrivals. Mill staff recorded each call attempt on paper. They did not record whether a successful call reached the person holding the appointment or another member of the household.",
      "The difference in attendance warrants a second look. Mill had also extended its evening hours during the pilot, so the attendance totals do not isolate the effect of calling. The report recommends recording which appointments were attended by time of day and linking each follow-up call to its original appointment.",
      "Mill front desk note. The evening hours were available to all patients who booked at Mill, including those whose texts were delivered. Booking staff did not know a reminder’s delivery status when they offered appointments.",
    ],
    questions: {
      MAIN_IDEA: [
        "PROFICIENT",
        "Which statement captures the report’s overall assessment of telephone follow-ups?",
        "Mill’s higher attendance merits a more controlled comparison.",
        "Two simultaneous changes make attribution uncertain.",
        [
          "Calling after failed texts guarantees that more patients attend.",
          "The data cannot establish a guarantee or isolate the effect.",
        ],
        [
          "Both offices should cancel evening appointments during future outreach.",
          "The recommendation concerns tracking and analysis.",
        ],
        [
          "The two offices can compare attendance only after abandoning texts.",
          "Both offices used texts as the initial method.",
        ],
      ],
      SUPPORTING_DETAILS: [
        "DEVELOPING",
        "What triggered Mill’s staff to try a telephone call?",
        "A delivery failure flagged by the text system",
        "Mill attempted a call when a text was marked undeliverable.",
        [
          "A request made by a family member at booking",
          "The policy was triggered automatically by a delivery result.",
        ],
        [
          "An appointment booked near the end of the day",
          "Evening visits were subject to the same delivery rule.",
        ],
        [
          "An appointment missed earlier in the month",
          "The follow-up concerns the upcoming visit.",
        ],
      ],
      SEQUENCE_SUMMARY: [
        "DEVELOPING",
        "Place Mill’s first two outreach actions in order after the appointment is booked.",
        "Send a text, then call if its delivery fails.",
        "The call is contingent on the result of the text.",
        [
          "Call the household, then text if nobody answers.",
          "The sequence and fallback method are reversed.",
        ],
        [
          "Send a text, then place every appointment on hold.",
          "Failed texts trigger calls without a booking hold.",
        ],
        [
          "Call the household, then offer an evening appointment.",
          "Booking precedes both reminder steps.",
        ],
      ],
      TEXT_STRUCTURE: [
        "PROFICIENT",
        "What function does the final sentence of Paragraph 2 serve?",
        "It identifies a gap in what Mill documented.",
        "The office recorded attempts but cannot identify all recipients.",
        [
          "It explains how Mill selected its evening hours.",
          "Evening hours are introduced later.",
        ],
        [
          "It states a reason East abandoned telephone calls.",
          "East’s practice is described without saying it abandoned calls.",
        ],
        [
          "It summarizes Mill’s four-week attendance rate.",
          "The sentence concerns call recipients and contains no rate.",
        ],
      ],
      TONE_PURPOSE: [
        "PROFICIENT",
        "Why did the writer describe the attendance difference as warranting “a second look”?",
        "To encourage investigation while leaving the cause open",
        "The next sentences identify a competing explanation and propose further tracking.",
        [
          "To announce that the pilot numbers were entered improperly",
          "No error in the counts is reported.",
        ],
        [
          "To urge immediate expansion of Mill’s calling system",
          "The writer calls for more evidence first.",
        ],
        [
          "To praise Mill staff for filling evening appointments",
          "The focus is what the difference can establish.",
        ],
        "warrants a second look",
      ],
      VOCAB_CONTEXT: [
        "DEVELOPING",
        "Replace “isolate” in the third paragraph with the closest meaning.",
        "Separate",
        "The comparison cannot separate the effects of calls and evening hours.",
        ["Conceal", "The issue is interpretation, not hiding the effect."],
        [
          "Estimate",
          "The totals count arrivals directly rather than estimating an effect from a sample.",
        ],
        [
          "Repeat",
          "Repetition is different from separating overlapping influences.",
        ],
        "isolate",
      ],
      INFERENCE_CONCLUSIONS: [
        "ADVANCED",
        "What could Mill know about a completed call from the existing paper log alone?",
        "That staff tried to call, without knowing who answered",
        "The log contains attempts without distinguishing who answered.",
        [
          "That the person who answered attended the appointment",
          "No link to attendance is described.",
        ],
        [
          "That the appointment was booked during evening hours",
          "The report recommends linking calls to appointments and times.",
        ],
        [
          "That East sent a reminder to the same household",
          "Mill’s log does not record East’s outreach.",
        ],
      ],
      EVALUATING_ARGUMENTS: [
        "PROFICIENT",
        "Which study design best tests the claim that calling after undelivered texts increases attendance?",
        "Randomly assign failed-text appointments to call or no call within the same hours.",
        "A shared schedule and random assignment help separate the call effect.",
        [
          "Compare the first and last week at Mill after changing its evening hours again.",
          "A schedule change still provides another explanation.",
        ],
        [
          "Survey Mill staff about whether people sound grateful during calls.",
          "Satisfaction among people who answer cannot establish attendance effects.",
        ],
        [
          "Compare all delivered texts at East with all failed texts at Mill.",
          "Office and initial delivery status both differ across groups.",
        ],
      ],
      MULTIPLE_SOURCES: [
        "PROFICIENT",
        "Taken together, what do the evaluation and front desk note show about Mill’s evening hours?",
        "They were an office-wide change that could affect attendance independently of calls.",
        "The hours could benefit people regardless of reminder outcome.",
        [
          "They were a follow-up offered specifically to households with failed texts.",
          "The front desk note says booking staff did not know a reminder's delivery status when they offered appointments.",
        ],
        [
          "They were introduced after the four-week evaluation ended.",
          "The evaluation places the extension during the pilot.",
        ],
        [
          "They had no possible effect on people who received the text.",
          "Patients whose texts were delivered could book evening visits.",
        ],
      ],
    },
  },
  {
    slug: "mobile-van-route-memo",
    title: "Three Wednesdays With One Van",
    genre: "Comparative planning memo",
    paragraphs: [
      "The mobile enrollment van has one traveling clerk and one driver. For the next three Wednesdays, the county wants a plan that both offers evening service and guarantees at least one wheelchair-accessible stop each week. The van can use one site per Wednesday because its equipment must be unloaded and checked before the first appointment.",
      "Site survey. North Market offers an accessible loading ramp and indoor waiting space from 10 a.m. to 2 p.m. Cedar Hall has an accessible entrance and a sheltered queue from 4 p.m. to 8 p.m. River Lot is free from 4 p.m. to 8 p.m., but the raised curb at its only public entrance has no ramp.",
      "The planner favors a contiguous session, meaning a single block that appointment staff can describe in one line. Two short shifts at the same address would split the booking list and complicate arrival instructions. Still, the planner calls an accessible route a condition of service and treats an indoor waiting area as desirable but optional.",
      "Facilities email. Cedar Hall is booked for a rehearsal on the middle Wednesday. A youth group can move that rehearsal if it receives at least one week’s notice. North Market and River Lot report no changes to their stated hours.",
    ],
    questions: {
      MAIN_IDEA: [
        "DEVELOPING",
        "What decision organizes the planning memo?",
        "Finding a weekly site with evening hours and wheelchair access",
        "The county uses both requirements to evaluate site schedules.",
        [
          "Selecting a route that minimizes travel between two sites per day",
          "The van can use only one site each Wednesday.",
        ],
        [
          "Choosing which stop has the cheapest indoor waiting area",
          "Indoor waiting is desirable but optional, and cost is unreported.",
        ],
        [
          "Deciding whether the driver can work without a clerk",
          "Staffing is given as a constraint, not debated.",
        ],
      ],
      SUPPORTING_DETAILS: [
        "FOUNDATIONAL",
        "What amenity does North Market offer that Cedar Hall’s survey entry does not mention?",
        "Indoor waiting space",
        "Cedar lists a sheltered queue, which need not be indoors.",
        [
          "A sheltered place to line up",
          "Cedar explicitly offers a sheltered queue.",
        ],
        [
          "An entrance suitable for wheelchair users",
          "Both sites offer accessible entry.",
        ],
        ["Space for service after 4 p.m.", "North closes at 2 p.m."],
      ],
      SEQUENCE_SUMMARY: [
        "DEVELOPING",
        "Before the van can hold its first appointment at a Wednesday stop, what has to happen on site?",
        "Unload and check the equipment.",
        "The memo makes both tasks prerequisites to opening.",
        [
          "Divide the day into two shifts.",
          "The planner prefers a continuous block.",
        ],
        ["Close the sheltered line.", "The sheltered queue is a site feature."],
        [
          "Count visitors from the previous week.",
          "The memo describes no such requirement.",
        ],
      ],
      TEXT_STRUCTURE: [
        "PROFICIENT",
        "What role does the site survey play in the argument for a schedule?",
        "It supplies site attributes to compare against the county’s requirements.",
        "Its hours and entrances allow comparisons using the same criteria.",
        [
          "It ranks sites using last month’s appointment totals.",
          "The survey provides no attendance data.",
        ],
        [
          "It narrates the planning decisions in the order they occurred.",
          "The entries present site attributes side by side.",
        ],
        [
          "It overrides the memo with an alternate set of requirements.",
          "The survey reports features and does not set policy.",
        ],
      ],
      TONE_PURPOSE: [
        "DEVELOPING",
        "What distinction is the planner making with “a condition of service”?",
        "Access must be provided even if another amenity is omitted.",
        "The wording sets access apart from the optional indoor area.",
        [
          "Access is desirable when the van can make an extra stop.",
          "The memo makes access mandatory even with one stop.",
        ],
        [
          "Opening hours may be decided by whoever hires the clerk.",
          "The phrase is about wheelchair access, not staff authority.",
        ],
        [
          "Every site must have identical waiting areas.",
          "The planner expressly treats indoor waiting as optional.",
        ],
        "a condition of service",
      ],
      VOCAB_CONTEXT: [
        "FOUNDATIONAL",
        "What change would make a four-hour booking period cease to be “contiguous”?",
        "Closing appointments for an hour between two booking blocks",
        "A break separates the blocks into distinct sessions.",
        [
          "Moving the full booking period one hour earlier",
          "The period remains one uninterrupted block.",
        ],
        [
          "Using the same block on two Wednesdays",
          "Each day can still contain one continuous session.",
        ],
        [
          "Opening all slots through a single booking phone line",
          "The booking method leaves the time block intact.",
        ],
        "contiguous",
      ],
      INFERENCE_CONCLUSIONS: [
        "DEVELOPING",
        "The planner rejects River Lot even though it has the right hours. Which priority explains that decision?",
        "An accessible route outweighs the convenience of an evening slot.",
        "The memo requires both and River’s only entrance has a barrier.",
        [
          "An indoor waiting area outweighs any other site amenity.",
          "The memo treats indoor waiting as optional.",
        ],
        [
          "A site with only one entrance requires too many staff.",
          "There is no staffing rule about the number of entrances.",
        ],
        [
          "A location with no rehearsal conflicts is too difficult to reserve.",
          "The rehearsal is at Cedar, and a free site is not disqualified on that basis.",
        ],
      ],
      EVALUATING_ARGUMENTS: [
        "PROFICIENT",
        "Which additional fact would most strengthen the case that Cedar Hall’s unbroken four-hour block reduces arrival confusion?",
        "Single-block clients needed fewer arrival-time corrections.",
        "The comparison measures the type of confusion the planner predicts.",
        [
          "A few Cedar visitors chose to arrive before the building opened.",
          "Early arrivals alone reveal nothing about split versus continuous hours.",
        ],
        [
          "The clerk prefers Cedar’s waiting area to North Market’s.",
          "That preference concerns a site feature and no arrival outcomes.",
        ],
        [
          "River Lot can send two reminder messages per client.",
          "A messaging capability does not establish an effect of session structure.",
        ],
      ],
      MULTIPLE_SOURCES: [
        "PROFICIENT",
        "What action reconciles the site survey with the facilities email while keeping the same qualifying site each week?",
        "Request the rehearsal move at least one week in advance.",
        "Cedar meets both county criteria and the email provides a way to remove the conflict.",
        [
          "Use Cedar Hall twice and make the middle stop at North Market.",
          "North Market provides access but closes before evening.",
        ],
        [
          "Book River Lot on the middle Wednesday and Cedar on the other two.",
          "River’s only entrance remains inaccessible.",
        ],
        [
          "Split the middle Wednesday between Cedar Hall and North Market.",
          "The plan allows one site on each Wednesday and the clash still needs resolution.",
        ],
      ],
    },
  },
  {
    slug: "refill-station-audit",
    title: "A Map of Working Fountains",
    genre: "Public health monitoring report",
    paragraphs: [
      "On the school district’s public map, a blue dot indicates a drinking fountain. The map was used to prepare for an outdoor student event, but the survey crew found that a blue dot could represent anything from a working fountain to one disconnected for repairs. The crew counted only fountains that produced water and could be reached through an unlocked public entrance.",
      "The crew visited each school once before lunch, then returned to sites where staff reported that access varied by hour. At Brenner School, a fountain behind the gym worked during the morning visit. At the afternoon return, the gym entrance was locked. The crew recorded morning access and asked staff to confirm the exact window.",
      "A static map is adequate for locating the equipment. Weekend visitors, however, also need its hours and status. Survey staff suggest adding a dated status line beside each dot and publishing the main office number for visitors to report discrepancies.",
      "Event notice draft. Saturday participants can use the gym fountain at Brenner throughout the event. Volunteers will direct walkers from the sidewalk to the gym door.",
    ],
    questions: {
      MAIN_IDEA: [
        "DEVELOPING",
        "Which lesson generalizes from the school fountain survey?",
        "A fountain’s location tells little about public access hours.",
        "The crew found both operating and building-access barriers.",
        [
          "Schools should move fountains from gyms to outdoor sidewalks.",
          "The crew proposes recording access details, with no relocation plan.",
        ],
        [
          "Older maps list fountains more accurately than newer ones.",
          "The report does not compare map editions.",
        ],
        [
          "Event volunteers can determine service hours by distributing a route map.",
          "Routing does not settle building access or operating status.",
        ],
      ],
      SUPPORTING_DETAILS: [
        "DEVELOPING",
        "Why did the crew make afternoon visits to selected schools?",
        "Staff reported that access changed with time of day.",
        "Such reports triggered a return visit.",
        [
          "Every initial check found a fountain out of service.",
          "The gym fountain worked in the morning.",
        ],
        [
          "The crew had to finish mapping the district’s sidewalks.",
          "Its task concerned fountain availability.",
        ],
        [
          "The event organizers had already unlocked every gym.",
          "The return found Brenner’s entrance locked.",
        ],
      ],
      SEQUENCE_SUMMARY: [
        "FOUNDATIONAL",
        "Which label records both observations at Brenner without claiming more than the crew knew?",
        "Working in the morning, with access restricted later that day",
        "The observations show morning operation and an afternoon access barrier.",
        [
          "Closed all day, with repairs scheduled during the next week",
          "The fountain worked during the morning and repairs were unreported.",
        ],
        [
          "Open to visitors in the afternoon, with water pressure unconfirmed",
          "The crew found the exterior gym entry locked in the afternoon.",
        ],
        [
          "Open whenever the gym is needed, with no public restrictions",
          "A locked entrance shows the crew cannot promise unrestricted access.",
        ],
      ],
      TEXT_STRUCTURE: [
        "FOUNDATIONAL",
        "How do the two observations at Brenner relate to the recommendation in the next paragraph?",
        "They illustrate why the map needs details about access.",
        "The same fountain was accessible at one time and behind a locked door at another.",
        [
          "They explain why the district removed broken water lines.",
          "There is no report of work on the gym’s water line.",
        ],
        [
          "They provide the opening steps of a district-wide repair procedure.",
          "The crew observed service and asked for hour details.",
        ],
        [
          "They show why visitors need a new walking route to the gym.",
          "The issue was a locked door, not navigation to the building.",
        ],
      ],
      TONE_PURPOSE: [
        "DEVELOPING",
        "What does the writer accomplish by saying the map is “adequate for locating the equipment”?",
        "Credits a narrow use before explaining why visitors need more detail.",
        "The next sentence contrasts geographic location with usable hours and status.",
        [
          "Claims the map fulfills all requirements for the Saturday event.",
          "The writer explicitly identifies information weekend visitors need.",
        ],
        [
          "Reassures readers that repairs have already been completed.",
          "The passage gives no evidence that every marked fountain works.",
        ],
        [
          "Assigns blame to the volunteers who plan to distribute the map.",
          "The phrase addresses the map’s function, not responsibility.",
        ],
        "adequate for locating the equipment",
      ],
      VOCAB_CONTEXT: [
        "DEVELOPING",
        "Which situation is a “discrepancy” a visitor could report through the office number?",
        "A fountain marked working that fails to produce water",
        "The condition observed conflicts with its published status.",
        [
          "A working fountain used by a larger group than expected",
          "Heavy use does not contradict a status line about operation.",
        ],
        [
          "A second visit to a fountain that remains available",
          "Repeated access agrees with a working status.",
        ],
        [
          "A request to add another fountain near the entrance",
          "A request for new equipment does not report a mismatch.",
        ],
        "discrepancies",
      ],
      INFERENCE_CONCLUSIONS: [
        "PROFICIENT",
        "A working fountain stands behind a door locked to the public. How would the crew classify it during that visit?",
        "Outside the count of accessible working fountains",
        "The crew required both operation and an unlocked public route.",
        [
          "Included because it produces water for authorized staff",
          "Operation alone fails the crew’s stated definition.",
        ],
        [
          "Included after adding an explanation of its location",
          "An address does not satisfy the access requirement.",
        ],
        [
          "Outside the count only if missing its marker on the map",
          "The crew checked physical conditions, regardless of the marker.",
        ],
      ],
      EVALUATING_ARGUMENTS: [
        "PROFICIENT",
        "What evidence would best test whether dated labels help visitors find usable fountains?",
        "Compare how often visitors find working, open fountains with each map version.",
        "This measures successful access under both types of map.",
        [
          "Compare the redesign’s printing cost with the original map’s printing cost.",
          "Cost cannot show whether visitors obtain better information.",
        ],
        [
          "Ask volunteers how many fountain icons they can recall after reading.",
          "Recall may improve without improving actual access.",
        ],
        [
          "Count all fountains disconnected for repairs across the district.",
          "That documents infrastructure status but does not compare map performance.",
        ],
      ],
      MULTIPLE_SOURCES: [
        "ADVANCED",
        "What should an editor verify before publishing the Brenner promise in the event notice?",
        "That the gym opens and the fountain works on Saturday",
        "The draft promises Saturday access, which the recorded visits do not cover.",
        [
          "That the event route can fit on a one-page flyer",
          "Page length does not support the fountain claim.",
        ],
        [
          "That the survey crew visited the school before lunch",
          "The recorded morning visit alone cannot establish Saturday conditions.",
        ],
        [
          "That there is one fountain on the opposite side of the gym",
          "The notice specifically promises access to the mapped fountain.",
        ],
      ],
    },
  },
  {
    slug: "stories-from-the-dental-bus",
    title: "What the Dental Bus Counts",
    genre: "Public health data brief",
    paragraphs: [
      "The annual report for the Fairburn dental bus lists 340 appointments and 290 completed visits. The director asked whether the report could also say that 290 children had been served. An analyst opened the visit log and found that several children appeared multiple times, including once for an exam and again for follow-up work.",
      "A visit is the unit counted when the board asks how much clinical time the bus used. The analyst proposed a separate count by participant identifier to answer questions about reach. Because each child keeps the same identifier, three completed visits can be credited to one participant for reach, while all three remain in the workload report.",
      "The analyst drafted two panels. The first shows completed visits by month, so readers can see how work was spread across the year. The second shows the number of distinct children seen at least once during the full year. Adding the separate monthly counts of distinct children would inflate the annual total whenever a child returned in another month.",
      "Budget committee email. Next year’s report must show whether the bus met its goal of serving 200 different children. The committee will also examine the number of completed visits to decide whether to fund another day of staffing.",
    ],
    questions: {
      MAIN_IDEA: [
        "PROFICIENT",
        "Which heading states the central point of the dental bus brief?",
        "Workload and reach require separate counts",
        "Completed encounters measure activity while distinct children measure reach.",
        [
          "Missed appointments explain the bus’s busiest months",
          "The passage does not identify causes of monthly differences.",
        ],
        [
          "The bus needs another day of operating time",
          "The committee will examine staffing needs, but no decision has been made.",
        ],
        [
          "Follow-up visits should be scheduled in a different year",
          "The report explains how to count return visits, not how to schedule them.",
        ],
      ],
      SUPPORTING_DETAILS: [
        "PROFICIENT",
        "Which record field enables the analyst to recognize repeat visits by a child?",
        "The child’s permanent participant ID",
        "The same identifier links encounters to one child.",
        [
          "The label for each service performed",
          "A procedure label can apply to many different children.",
        ],
        [
          "The month of the appointment",
          "Children may attend in multiple months.",
        ],
        [
          "The clinical time allocated to the visit",
          "A visit’s length does not identify its participant.",
        ],
      ],
      SEQUENCE_SUMMARY: [
        "DEVELOPING",
        "Which summary preserves the distinction in the analyst’s plan?",
        "Chart visits by month and count each child once across the year.",
        "This maintains monthly workload detail and annual reach.",
        [
          "Chart every scheduled appointment and count all children separately each month.",
          "The first panel uses completed visits and the second covers the full year.",
        ],
        [
          "Chart distinct children by month and use that chart as the workload total.",
          "Monthly unique participants do not capture visits by returning children.",
        ],
        [
          "Chart annual visits and report one child for each completed encounter.",
          "This repeats the very overcount the analyst set out to prevent.",
        ],
      ],
      TEXT_STRUCTURE: [
        "PROFICIENT",
        "How does the passage move from the director’s question to its response?",
        "It identifies a counting problem and develops two measures for two uses.",
        "Repeated visits lead to parallel measures of workload and reach.",
        [
          "It lays out competing policies and votes on which one to adopt.",
          "No formal adoption or vote is described.",
        ],
        [
          "It traces the route of the bus from month to month.",
          "Months are reporting periods, and stops are not listed.",
        ],
        [
          "It compares bus reports from two fiscal years.",
          "The director and analyst discuss one year’s records.",
        ],
      ],
      TONE_PURPOSE: [
        "ADVANCED",
        "What does “would inflate the annual total” convey about the writer’s position?",
        "The writer warns that summing monthly counts of distinct children would count returning children twice.",
        "A child attending in two months would be counted twice.",
        [
          "The writer accuses the committee of deliberate deception.",
          "The phrase identifies a method error and assigns no motive.",
        ],
        [
          "The writer celebrates an expected increase in services.",
          "The higher count would reflect duplication, independent of service growth.",
        ],
        [
          "The writer argues that the bus wasted time on follow-ups.",
          "Repeat visits contribute legitimately to workload.",
        ],
        "would inflate the annual total",
      ],
      VOCAB_CONTEXT: [
        "DEVELOPING",
        "What does “reach” refer to in the proposed participant count?",
        "How many different children used the service",
        "Each identifier contributes once to this measure.",
        [
          "How far the bus traveled between stops",
          "The passage measures people rather than distance.",
        ],
        [
          "How often the dentist completed planned work",
          "Visit volume belongs in the workload report.",
        ],
        [
          "How many appointments were offered each month",
          "Appointment availability differs from the participants actually served.",
        ],
        "reach",
      ],
      INFERENCE_CONCLUSIONS: [
        "PROFICIENT",
        "If eight children each complete exactly two visits during the year, how do their records contribute to the two panels?",
        "They add 16 completed visits and eight children.",
        "The first panel counts both visits and the second counts each participant once.",
        [
          "They add eight completed visits and 16 children.",
          "This reverses the visit and participant counts.",
        ],
        [
          "They add 16 completed visits and 16 children.",
          "Counting visits as children duplicates each participant.",
        ],
        [
          "They add eight completed visits and eight children.",
          "This removes legitimate return encounters from workload.",
        ],
      ],
      EVALUATING_ARGUMENTS: [
        "ADVANCED",
        "Which audit would best determine whether the published annual reach was overstated by duplicate identifiers?",
        "Check whether different identifiers in the log refer to the same child.",
        "Multiple identifiers for one child would survive the distinct-identifier count.",
        [
          "Check which completed visits used the most clinical time.",
          "Duration affects workload planning, not whether two identifiers represent one child.",
        ],
        [
          "Compare appointment totals for the busiest and quietest months.",
          "Volume patterns cannot establish identity duplication.",
        ],
        [
          "Count how many children received both an exam and follow-up under one identifier.",
          "The proposed method already combines visits sharing one identifier.",
        ],
      ],
      MULTIPLE_SOURCES: [
        "ADVANCED",
        "Which evidence aligns with both questions in the committee’s email?",
        "Compare distinct children with 200 and review completed visits for staffing.",
        "Each committee question has its own measure in the analyst’s plan.",
        [
          "Compare completed visits with 200 and review distinct children for staffing.",
          "This assigns the two measures to the opposite questions.",
        ],
        [
          "Compare scheduled appointments with 200 and use completed visits to check reach.",
          "Scheduled appointments establish neither unique children nor completed service.",
        ],
        [
          "Compare distinct children with 290 and use scheduled appointments to check staffing.",
          "The committee set a 200-child target and requested completed visit volume.",
        ],
      ],
    },
  },
  {
    slug: "crossing-counts",
    title: "Two Sides of Ash Street",
    genre: "Pedestrian safety observation report",
    paragraphs: [
      "The school travel committee counted people using two crossings on Ash Street. At Brook Lane, the crossing has a refuge island, a paved space where people can wait between lanes. Oak Avenue has a signal and an uninterrupted crossing. Volunteers were asked to tally anyone who stepped off either curb within the marked crossing.",
      "Observation record, Tuesday from 7:30 to 8:15 a.m. Brook Lane recorded 64 crossings and Oak Avenue recorded 41. Brook Lane also had a volunteer stationed at each curb. Oak Avenue had a single volunteer on the east curb, where parked delivery vehicles blocked the view of the opposite approach for several minutes.",
      "The totals describe reported crossings during one morning period. If delivery vans still block the far approach, the team recommends a separate post on that side so both directions are visible.",
      "Parent council newsletter draft. Brook Lane is used more often than Oak Avenue. Our count establishes which crossing families choose, so future staffing decisions can be made from Tuesday’s totals.",
    ],
    questions: {
      MAIN_IDEA: [
        "PROFICIENT",
        "Which summary stays within what the Ash Street observations support?",
        "Brook’s higher count is hard to interpret because views differed.",
        "The report documents totals and acknowledges a difference in what volunteers could see.",
        [
          "Brook is the preferred crossing because its island makes families feel safer.",
          "The report did not survey crossing preferences or motives.",
        ],
        [
          "Oak is probably used more frequently because it has a signal.",
          "The signal does not establish the actual volume.",
        ],
        [
          "Both crossings need new features because the data show unsafe behavior.",
          "The volunteers counted crossings and did not evaluate behavior or design.",
        ],
      ],
      SUPPORTING_DETAILS: [
        "PROFICIENT",
        "What interfered with the Oak Avenue volunteer’s observation?",
        "Parked delivery vehicles obscured the approach from the other side.",
        "This is the specific obstruction in the observation record.",
        [
          "The signal faced away from the volunteer’s assigned curb.",
          "Signal placement did not obstruct the view described.",
        ],
        [
          "The refuge island prevented a view of pedestrians at either curb.",
          "Only Brook had an island, and neither Brook observer reported that problem.",
        ],
        [
          "Morning shadows covered the boundaries of the crossing.",
          "Lighting is not recorded as a difficulty.",
        ],
      ],
      SEQUENCE_SUMMARY: [
        "DEVELOPING",
        "Which short entry accurately summarizes the collection method and a limitation?",
        "Volunteers counted marked-crossing users, with Oak partly obscured.",
        "The instruction described marked-crossing users and the records mention a blocked approach.",
        [
          "Volunteers counted all people on the street, with Brook partly obscured.",
          "The tally was restricted to crossing users and Oak’s view was obstructed.",
        ],
        [
          "Volunteers counted schoolchildren only, with both directions visible at Oak.",
          "The instruction included anyone, and one approach was blocked.",
        ],
        [
          "Volunteers counted returning walkers only, with both curbs staffed at Oak.",
          "Both curbs were covered at Brook and no return rule was given.",
        ],
      ],
      TEXT_STRUCTURE: [
        "PROFICIENT",
        "Why is the observation record placed before the recommendations?",
        "It provides both the counts and the conditions that shape follow-up.",
        "The figures and viewing barrier explain why the next round needs better coverage.",
        [
          "It refutes an account of an accident introduced in Paragraph 1.",
          "The opening gives site features and the tally rule without reporting an accident.",
        ],
        [
          "It introduces the history of each intersection before the timeline continues.",
          "The account focuses on the same morning and a future round.",
        ],
        [
          "It announces staffing assignments made after the study.",
          "Its staffing details describe observers who were already in place.",
        ],
      ],
      TONE_PURPOSE: [
        "PROFICIENT",
        "What effect does the phrase “reported crossings” have on the writer’s claim?",
        "It limits the total to crossings that observers recorded.",
        "The wording leaves room for crossings that the observers missed.",
        [
          "It implies that volunteers invented the higher count.",
          "The passage identifies possible omissions and alleges no invention.",
        ],
        [
          "It instructs readers to report future incidents to volunteers.",
          "The phrase describes the recorded tally rather than giving an instruction.",
        ],
        [
          "It gives the totals the force of a permanent city policy.",
          "The wording only describes one morning’s observations.",
        ],
        "reported crossings",
      ],
      VOCAB_CONTEXT: [
        "DEVELOPING",
        "What can someone do on the “refuge island” described in the first paragraph?",
        "Wait between traffic lanes while crossing",
        "The text defines it as a paved waiting area between lanes.",
        [
          "Wait on the curb before stepping into traffic",
          "The island is between lanes rather than on the approach curb.",
        ],
        [
          "Stop a delivery van outside the travel lane",
          "The space is described for people crossing on foot.",
        ],
        [
          "Follow a detour to the other intersection",
          "It is part of the current crossing rather than a route to Oak.",
        ],
        "refuge island",
      ],
      INFERENCE_CONCLUSIONS: [
        "PROFICIENT",
        "How could the visibility problem affect the recorded difference between the sites?",
        "Oak’s number might understate its actual use and exaggerate Brook’s lead.",
        "The blocked view may have hidden Oak crossers who would narrow the gap.",
        [
          "Oak’s number must include every Brook crosser twice.",
          "The sites use separate volunteers and there is no reason for duplication.",
        ],
        [
          "Brook’s number might omit people obscured by delivery vehicles at Oak.",
          "A barrier at Oak does not hide users at Brook.",
        ],
        [
          "Both totals must be corrected by adding the same number.",
          "Only one site had the stated obstruction, and the number missed is unknown.",
        ],
      ],
      EVALUATING_ARGUMENTS: [
        "ADVANCED",
        "Which new evidence would best support a claim about typical morning crossing volume?",
        "Several matched mornings with full views in both directions at both sites",
        "Repeated observations with equivalent coverage address variability and the measurement gap.",
        [
          "A single photograph of both crossings five minutes before classes start",
          "A snapshot cannot establish typical total volume.",
        ],
        [
          "A week of comments about the convenience of each crossing",
          "Opinions about convenience do not measure how many people cross.",
        ],
        [
          "A precise survey of the paved distance between the two sites",
          "Distance is measurable but cannot establish morning counts.",
        ],
      ],
      MULTIPLE_SOURCES: [
        "PROFICIENT",
        "How should the newsletter’s staffing recommendation change in light of the observation report?",
        "Gather comparable counts before assigning staff.",
        "The report documents a visibility problem and recommends a stronger comparison.",
        [
          "Add 23 to Oak’s tally to compensate for the obscured approach.",
          "The observed gap provides no estimate of the number missed.",
        ],
        [
          "State that families choose Brook because it has an island.",
          "The report records users without collecting family preferences or motives.",
        ],
        [
          "Declare the crossings equally busy unless residents prove otherwise.",
          "Measurement uncertainty does not establish equal use.",
        ],
      ],
    },
  },
  {
    slug: "language-on-the-air",
    title: "A Notice Spoken Twice",
    genre: "Community communications comparison",
    paragraphs: [
      "When the Westbank wellness fair moved from the stadium to the recreation center, its organizers had one afternoon to notify people. The community radio station offered two thirty-second slots. Organizers wrote an announcement in English and a separate announcement in Somali. Each gave the new address and the same start time.",
      "The station aired the Somali message at 3:20 p.m. and the English message at 4:50 p.m. It could verify exactly when each recording went out, but it could only estimate audience size during each time slot. The following day, greeters asked visitors how they learned about the location change.",
      "About a third of surveyed visitors cited the radio, and most of those recalled an English announcement. The organizer called the count suggestive and resisted using it to drop either message. People who did not reach the fair were absent from the survey, and the language versions never shared a broadcast time.",
      "Station producer’s memo. For a similar event next month, the station could alternate which language runs first across four weekdays. The station could also offer both recordings online and tally each recording’s plays separately.",
    ],
    questions: {
      MAIN_IDEA: [
        "DEVELOPING",
        "Which statement should lead a short account of the organizers’ findings?",
        "Radio informed some attendees, but language impact is unclear.",
        "The two recordings aired at different times (3:20 and 4:50 p.m.), and the attendee-only sample limits comparisons.",
        [
          "The fair moved because radio reached too few nearby listeners.",
          "The venue change prompted the publicity rather than resulting from it.",
        ],
        [
          "The radio results show that online announcements are unnecessary.",
          "Online recordings are presented as a future option.",
        ],
        [
          "Listeners selected the language of the announcement broadcast at each time.",
          "The station scheduled the versions, and listeners did not choose the order.",
        ],
      ],
      SUPPORTING_DETAILS: [
        "FOUNDATIONAL",
        "What could the station verify directly about each recording?",
        "The time at which it aired",
        "Paragraph 2 distinguishes verified transmission times from estimated audience sizes.",
        [
          "The number of people who understood the entire message",
          "No comprehension test was given to listeners.",
        ],
        [
          "The percentage of listeners who went to the fair",
          "The attendee survey does not establish a rate among listeners.",
        ],
        [
          "The primary language of every household that heard it",
          "The station could only estimate slot audience sizes.",
        ],
      ],
      SEQUENCE_SUMMARY: [
        "DEVELOPING",
        "When did greeters ask about the source of the address update?",
        "The day after the broadcasts, as visitors attended the fair",
        "The passage places the greeter survey on the following day.",
        [
          "Before the radio producer scheduled the announcements",
          "The recordings aired before surveying began.",
        ],
        [
          "Between the two broadcasts, as people called the station",
          "The survey was held at the fair the next day.",
        ],
        [
          "After the producer began alternating slots the following month",
          "Alternating slots was an option for a later event.",
        ],
      ],
      TEXT_STRUCTURE: [
        "DEVELOPING",
        "Why does Paragraph 3 turn from the result to features of the survey and schedule?",
        "To qualify what can be concluded from the result",
        "Who answered and when the recordings aired limit interpretation.",
        [
          "To show that the survey found more people at the stadium",
          "The passage gives no location-by-location survey count.",
        ],
        [
          "To explain how the English announcement was translated",
          "The translation process is not the paragraph’s subject.",
        ],
        [
          "To give readers instructions for listening to the recordings",
          "The paragraph interprets findings and provides no listening instructions.",
        ],
      ],
      TONE_PURPOSE: [
        "FOUNDATIONAL",
        "What attitude toward cutting a language version does “resisted using it to drop either message” express?",
        "Reluctance to make the cut on the available evidence",
        "The organizer accepts the count as informative but insufficient for that decision.",
        [
          "Indifference to which groups received the update",
          "Keeping both recordings under uncertainty is an active choice.",
        ],
        [
          "Certainty that both recordings reached identical audiences",
          "The organizer does not assert an exact tie.",
        ],
        [
          "Frustration that the event’s start time had changed",
          "The start time was the same in both versions.",
        ],
        "resisted using it to drop either message",
      ],
      VOCAB_CONTEXT: [
        "DEVELOPING",
        "Which substitute for “suggestive” fits the organizer’s judgment?",
        "Indicative but inconclusive",
        "The survey points toward a result among respondents and has important limits.",
        [
          "So predictable that it can be ignored",
          "The report treats the count as informative enough to discuss.",
        ],
        [
          "Worded to influence the person answering",
          "The adjective describes the result, and the text does not allege leading questions.",
        ],
        [
          "Based entirely on firsthand recordings",
          "The count comes from recollections reported at the fair.",
        ],
        "suggestive",
      ],
      INFERENCE_CONCLUSIONS: [
        "DEVELOPING",
        "A resident heard neither recording and went to the stadium. What makes that experience hard to detect in the tally described?",
        "The greeters surveyed only people who made it to the fair.",
        "Missing the event took the resident outside the survey group.",
        [
          "The station counted plays on both online recordings.",
          "The recordings were offered as a future option.",
        ],
        [
          "The person needed to recall the broadcast time to answer.",
          "No question about broadcast time is described.",
        ],
        [
          "The survey counted only visitors who remembered English.",
          "Visitors were asked how they heard, and some recalled other sources.",
        ],
      ],
      EVALUATING_ARGUMENTS: [
        "FOUNDATIONAL",
        "What evidence would most directly challenge the claim that language alone caused the English recording to be recalled more often?",
        "Recall counts from a repeat in which each language airs once in each time slot.",
        "Crossing language with time separates the effect of language from the effect of broadcast time.",
        [
          "A listener writes that the English and Somali recordings used the same address.",
          "Shared content does not show what caused different recall counts.",
        ],
        [
          "The station confirms both recordings fill their allotted slots.",
          "Equal running times leave the slot and audience differences unresolved.",
        ],
        [
          "The recreation center reports more parking spaces than the stadium.",
          "Parking does not directly address differences between the recordings.",
        ],
      ],
      MULTIPLE_SOURCES: [
        "DEVELOPING",
        "Which plan uses the producer’s memo to address the airtime issue identified in the report?",
        "Rotate the two versions through both slots so each gets early and late exposure.",
        "Alternation prevents either language from always occupying one slot.",
        [
          "Post the two recordings online while always airing Somali first.",
          "Separate online plays leave the on-air language and time linked.",
        ],
        [
          "Air the English recording later each day and add an online transcript.",
          "A transcript does not separate language from broadcast slot.",
        ],
        [
          "Ask visitors which recording they heard before scheduling the first broadcast.",
          "A survey alone cannot balance when the versions air.",
        ],
      ],
    },
  },
  {
    slug: "soil-garden-notice",
    title: "The Garden Sample Map",
    genre: "Comparative environmental health memo",
    paragraphs: [
      "The Harrow garden board sent soil from six locations for laboratory testing. It wanted to replace a single check beside the entrance with a map of findings from the beds and footpaths. Volunteers marked their sampling locations before digging so the lab results could later be matched to exact spots.",
      "The laboratory sheet separated the raised beds from the strip beside the former fence. Sample values in the four beds were close together. Of the two fence-strip samples, one was similar to the bed values and the other was appreciably higher. The lab asked for additional, closely spaced samples near the higher reading to see how far that result extended.",
      "The board decided to mark the higher-reading fence location on its internal map and delay drawing a boundary around it. A point tells staff where the crew collected soil. A boundary would imply that staff knew where the raised readings began and ended.",
      "Volunteer sketch. A rectangle surrounds both fence-strip sampling locations. Its caption reads, “Area under review.” Each raised bed is labeled individually, and the sketch shows no mark beyond the old fence.",
    ],
    questions: {
      MAIN_IDEA: [
        "FOUNDATIONAL",
        "What reporting principle comes out of the garden board’s discussion?",
        "Show where the team measured before claiming how much ground a result represents.",
        "A single elevated reading identifies a point and leaves its extent undetermined.",
        [
          "Combine all the readings before making decisions about any part of the garden.",
          "An overall average would discard the location differences that prompted the map.",
        ],
        [
          "Label each raised bed with a warning based on the fence result.",
          "The higher reading came from one fence-strip location.",
        ],
        [
          "Check only the most visible part of a large site to improve consistency.",
          "The sampling plan was designed to cover more than the entrance.",
        ],
      ],
      SUPPORTING_DETAILS: [
        "FOUNDATIONAL",
        "Where did the lab request more closely spaced samples?",
        "Around the higher fence-strip result",
        "The lab wanted to assess the extent of that specific reading.",
        [
          "Along the entrances to all four beds",
          "The bed values were similar and no such request is given.",
        ],
        [
          "Beside the entrance surveyed in the earlier check",
          "The entrance check motivated broader sampling but is not the proposed follow-up site.",
        ],
        [
          "Beyond all areas marked on the volunteer sketch",
          "Follow-up is centered on the measured high point, not an unbounded area.",
        ],
      ],
      SEQUENCE_SUMMARY: [
        "FOUNDATIONAL",
        "Which ordered record correctly traces the board’s work to date?",
        "Mark six collection points, match the lab readings, then put the higher point on the map.",
        "The collection locations were marked first, and the lab result led to a point marker.",
        [
          "Draw the affected boundary, match the readings, then collect the six samples.",
          "The board postponed drawing the boundary until extent can be assessed.",
        ],
        [
          "Test just the entrance, draw the affected boundary, then mark the four beds.",
          "The new survey included six samples and did not define a boundary.",
        ],
        [
          "Collect from the fence line, remove its two results, then test the bed locations.",
          "The lab used both fence-strip results in the comparison.",
        ],
      ],
      TEXT_STRUCTURE: [
        "DEVELOPING",
        "Why does the writer define both a point and a boundary in Paragraph 3?",
        "To contrast a sample site with an extent that has not been established.",
        "A point marks a sample site while a boundary claims knowledge of extent.",
        [
          "To explain why digging outside the sketch is prohibited.",
          "The board describes map conventions without imposing a digging rule.",
        ],
        [
          "To list the two soil preparation methods the lab compared.",
          "Points and boundaries are marks, not laboratory methods.",
        ],
        [
          "To trace how the old fence changed positions over time.",
          "The text gives no history of fence relocation.",
        ],
      ],
      TONE_PURPOSE: [
        "DEVELOPING",
        "What attitude does “delay drawing a boundary around it” convey about the board’s approach?",
        "Care with a conclusion that would exceed the measurements",
        "The board wants evidence about the edge before drawing it.",
        [
          "Disbelief that the lab found a high reading",
          "The board marks the higher result as measured.",
        ],
        [
          "Optimism that all future readings will match the beds",
          "No prediction about future readings accompanies the decision.",
        ],
        [
          "Impatience with the time needed to publish a sketch",
          "The board accepts a delay to improve the accuracy of the map.",
        ],
        "delay drawing a boundary around it",
      ],
      VOCAB_CONTEXT: [
        "FOUNDATIONAL",
        "In the laboratory comparison, what does “appreciably” say about how much one value differed?",
        "It differed by an amount the lab considered noticeable.",
        "The adverb intensifies how much higher the one value was.",
        [
          "It fell within the same narrow range as all the rest.",
          "The sentence distinguishes that sample from the similar readings.",
        ],
        [
          "It became more useful because volunteers praised it.",
          "The judgment concerns the measurement difference rather than approval.",
        ],
        [
          "It exceeded the others only after the lab corrected a mistake.",
          "No correction is reported in the comparison.",
        ],
        "appreciably",
      ],
      INFERENCE_CONCLUSIONS: [
        "FOUNDATIONAL",
        "If nearby follow-up samples differ across short distances, what reason would the board have to retain point markers?",
        "The variation would make it important to show where each reading was taken.",
        "A point preserves local variation without claiming a continuous area.",
        [
          "The lab sheet would no longer distinguish between beds and paths.",
          "The follow-up pattern does not erase the location labels.",
        ],
        [
          "The board would be required to discard the first elevated result.",
          "More evidence about variability does not nullify an existing measurement.",
        ],
        [
          "The new results would prove that every unsampled location is similar.",
          "Short-range differences weaken such a generalization.",
        ],
      ],
      EVALUATING_ARGUMENTS: [
        "DEVELOPING",
        "Which evidence would make a proposed boundary around the higher readings more defensible?",
        "Samples on all sides locating the shift to lower values",
        "Measurements around the area would provide evidence of the transition.",
        [
          "Another measurement from the center of a raised bed across the site",
          "A distant value does not locate the boundary around the high point.",
        ],
        [
          "A second test of the same soil already taken beside the fence",
          "A repeat can support the reading but leaves its geographic extent unknown.",
        ],
        [
          "A wider sketch displaying all the garden’s entrances and footpaths",
          "Map detail is no substitute for measurements at the possible edges.",
        ],
      ],
      MULTIPLE_SOURCES: [
        "DEVELOPING",
        "What revision would align the volunteer sketch with the board’s decision?",
        "Replace the rectangle with a marker at the single higher sampling point.",
        "One point communicates what was measured without implying an established area.",
        [
          "Keep the rectangle but remove the labels on all four raised beds.",
          "Removing unrelated labels does not correct the unsupported boundary.",
        ],
        [
          "Shade both fence locations and label them “confirmed higher values.”",
          "One fence-strip result was similar to the bed values.",
        ],
        [
          "Extend the rectangle past the fence to allow for untested soil.",
          "Expanding the shape increases the area claimed without supporting samples.",
        ],
      ],
    },
  },
];
