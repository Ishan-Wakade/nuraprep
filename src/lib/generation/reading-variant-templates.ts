import type { QuestionContent } from "@/lib/questions/contracts";

type Passage = readonly [
  slug: string,
  title: string,
  genre: string,
  opening: string,
  report: string,
  review: string,
  vocabulary: readonly [
    quote: string,
    meaning: string,
    wrong: string,
    wrong: string,
    wrong: string,
  ],
  focus: string,
  action: string,
  finding: string,
  limitation: string,
  nextStep: string,
];

const passages: readonly Passage[] = [
  [
    "check-in-cards",
    "The Morning Queue",
    "Clinical operations",
    "At the Alder Street clinic, the waiting room filled fastest just as the doors opened. A line formed at the front desk because each arrival had to answer several routine questions aloud. A receptionist proposed a more discreet check-in, where the people waiting nearby would hear fewer personal details.",
    "Before opening on Monday, the receptionist set out cards with the routine questions printed in large type. Staff collected each card face down and directed its writer to the next desk. Over the first week, fewer people had to step away from the line to talk privately with a receptionist.",
    "The clinic's accessibility coordinator observed one shift. The card trial included only people who read the language on the card. She asked staff to offer an equivalent confidential conversation and record whether it worked as smoothly as the card.",
    [
      "discreet",
      "careful to protect privacy",
      "unusually fast",
      "easy to overlook",
      "written in large letters",
    ],
    "use written cards to make check-in conversations more private",
    "set out cards printed with the routine questions",
    "fewer people left the line for a private conversation",
    "only readers of the card's language participated",
    "observe a confidential spoken alternative",
  ],
  [
    "painted-marker",
    "Marks on the Quay",
    "Environmental field notes",
    "To build a record of wave splash, a harbor apprentice painted narrow lines on spare blocks rather than on the quay itself. The pigment was soluble, so a splash could carry it away when water ran over a line. Each block sat on a different step along the water's edge.",
    "She photographed the fresh lines before putting the blocks in place. After a day of steady wind, she recovered the blocks and matched them to the photos by step number. The paint had washed away on the three lowest blocks while the upper lines remained legible.",
    "The harbor guide cautioned that the wind had blown from one direction all day and that a different wind might spray other steps. He suggested repeating the comparison during an equally windy day with the wind coming from across the channel.",
    [
      "soluble",
      "able to dissolve in water",
      "able to glow in darkness",
      "unlikely to wash off",
      "applied in an even layer",
    ],
    "use fading paint to record where wave splash reached",
    "photograph the fresh lines before putting out the blocks",
    "the paint washed away on the three lowest blocks",
    "the wind held the same direction all day",
    "repeat the comparison with wind from across the channel",
  ],
  [
    "tool-drawer",
    "The Borrowed Trowel",
    "Community report",
    "At a shared garden, even experienced volunteers opened several drawers before finding a trowel. The coordinator watched two workdays and found that returning tools was the larger problem. A first-time visitor could pick a drawer that seemed plausible, yet different visitors made different guesses.",
    "The coordinator traced each tool on a card and stuck the card to the front of its proper drawer. Volunteers began to match the tool in their hand to its outline before putting it away. At closing on Saturday the committee found only two items in the wrong drawers, compared with eleven the previous Saturday.",
    "A volunteer noted that the second Saturday happened to have a smaller group. She proposed running another workday with a group roughly the same size as the first, so fewer opportunities to misplace tools could be ruled out as an explanation.",
    [
      "plausible",
      "reasonable at first glance",
      "sealed against moisture",
      "approved by the coordinator",
      "difficult to reach",
    ],
    "use outlines to help volunteers return tools to their drawers",
    "trace tools on cards and attach the cards to the drawers",
    "two items were misplaced compared with eleven the previous Saturday",
    "the second group had fewer volunteers",
    "check the drawers after a workday with a group comparable to the first",
  ],
  [
    "therapy-icons",
    "The Appointment Slip",
    "Clinical operations",
    "A rehabilitation desk handed each visitor directions with a room number and a small colored square. Door plaques used the same colors, but under the hallway lights two squares looked similar. A designer wanted to give visitors redundant clues so that matching only one clue was enough to confirm a room.",
    "She added a different shape to each square and to the corresponding door plaque. During the trial, desk staff kept the room numbers and offered the new slips to visitors on one floor. Fewer visitors came back to the desk to ask whether they had found the right door.",
    "A building liaison noticed that the trial floor had a short hallway and every plaque faced the elevators. She suggested checking an L-shaped floor where visitors would have to pass some doors before seeing their own.",
    [
      "redundant",
      "providing a backup for information given elsewhere",
      "changing from day to day",
      "hard to distinguish under the lights",
      "replacing the room numbers",
    ],
    "add matching shapes to make clinic rooms easier to identify",
    "add a distinct shape to each square and matching plaque",
    "fewer visitors returned to verify a door",
    "the trial floor had a short hallway with plaques facing the elevators",
    "test the slips on an L-shaped floor",
  ],
  [
    "seed-folders",
    "Burrs on the Path",
    "Ecology field notes",
    "A nature club wanted to compare the kinds of burrs that stuck to hikers' socks along two trails. In a preliminary walk, the members dropped every burr into a common envelope. When they opened it in the classroom, the samples were commingled and no one could tell which trail had supplied a particular burr.",
    "Before the next walk, two members labeled folders with the trail names. Each walker dropped items only into the folder labeled for the route just taken. The club found that the jagged burrs in its collection came from the stream path, while the round burrs came from the field path.",
    "The park educator pointed out that the club had sampled only the hikers who wore thick socks. She recommended comparing another set of walkers with thin socks before treating the folders as a complete record of what clings during a walk.",
    [
      "commingled",
      "mixed together",
      "worn away by walking",
      "recorded in order",
      "pressed into a new shape",
    ],
    "keep burrs from different trails separate for comparison",
    "label folders with the trail names",
    "jagged burrs came from the stream path and round burrs from the field path",
    "the walkers sampled wore thick socks",
    "compare walkers wearing thin socks",
  ],
  [
    "escapement-audio",
    "A Clock in the Reading Room",
    "Museum exhibit notes",
    "A museum planned to explain a mechanical clock without removing its protective cover. The cover kept hands away from the parts but made the clock's cadence difficult to hear. A visitor could watch the wheel move and still miss the regular beat that helped explain the mechanism.",
    "The exhibit writer recorded the sound from close to the clock before the room opened. A short section of the recording then played through a listening station next to the display. In exit interviews, several visitors who used the station mentioned the recurring tick when describing what they had learned.",
    "The gallery host observed that the interviews took place on a quiet weekday. She proposed checking the station on a busy afternoon to see whether a full room made the recording difficult to hear.",
    [
      "cadence",
      "recurring rhythm",
      "replacement part",
      "opening in a cover",
      "series of written instructions",
    ],
    "use a recording to make the clock's rhythm audible",
    "make a close recording of the clock before opening",
    "several station users mentioned the recurring tick",
    "interviews took place on a quiet weekday",
    "check whether visitors can hear the station on a busy afternoon",
  ],
  [
    "linen-carts",
    "A Route Around the Corner",
    "Clinical operations",
    "A hospital service corridor narrowed just outside the linen room. Staff hauling supplies regularly waited for returning carts to pass. The shift supervisor mapped an alternate route through a nearby connecting hall so the two streams of carts could circulate separately.",
    "She posted a route map at the linen room and asked staff to return empty carts by the connecting hall. During the morning trial, both loaded and empty carts reached the linen area without either queue extending past the corner.",
    "The evening supervisor pointed out that the connecting hall was used for meal carts later in the day. He recommended observing the hallway during dinner delivery before making the alternate route a standing rule.",
    [
      "circulate",
      "move along routes through a space",
      "receive printed instructions",
      "wait until a space is empty",
      "carry supplies rather than return empty",
    ],
    "test whether separating cart routes eases congestion",
    "post a map that directs returning carts through the connecting hall",
    "neither morning cart queue extended past the corner",
    "the hall is used by meal carts later in the day",
    "observe the connecting hall during dinner delivery",
  ],
  [
    "tile-shade",
    "The Planter Outside Room Four",
    "Scientific field notes",
    "A facilities team wanted to find a cooler surface for the bottom of a sunny planter. One worker suggested covering the dark base with pale tiles because the pale finish might reflect more light. The team used removable trays so the trial would leave the planter intact.",
    "The worker placed a tray of pale tile on one side and a tray of dark tile on the other, then waited until afternoon to check both surfaces. The pale surface felt cooler, and a surface thermometer confirmed a lower reading there.",
    "The groundskeeper noticed that the pale tray was closer to a low wall that cast a narrow shadow. To separate the effects of location and color, she proposed switching the trays' positions and checking them at the same time the next day.",
    [
      "reflect",
      "send light back from a surface",
      "hold moisture in soil",
      "absorb heat through the base",
      "differ in height from the wall",
    ],
    "compare pale and dark tile as surfaces for a sunny planter",
    "place the two removable trays on opposite sides",
    "the pale tile had a lower afternoon surface temperature",
    "the pale tray was closer to a wall casting shade",
    "switch the trays and measure at the same time the next day",
  ],
  [
    "skill-board",
    "An Hour at the Repair Table",
    "Community report",
    "A neighborhood repair event invited visitors to learn small fixes while they waited for help with larger projects. By midmorning every volunteer was busy, but some had long queues for simple jobs while others had open workspaces. The organizer wanted to redistribute requests among people who could handle them.",
    "She wrote each volunteer's available skills on a board at the door, where a greeter could point each visitor to an appropriate chair. Visitors who needed a loose handle tightened no longer waited in the same line as visitors with sewing projects. Near noon the organizer counted fewer people standing in the entryway.",
    "A greeter noted that the first visitors had arrived all at once, whereas arrivals near noon were spread out. He suggested comparing the entry queues during equally busy arrival periods at two future events.",
    [
      "redistribute",
      "divide differently among the volunteers",
      "complete earlier than expected",
      "put into written order",
      "send visitors away",
    ],
    "direct repair requests to available volunteers with the right skills",
    "put a volunteer skills board at the entrance",
    "fewer people were standing in the entryway near noon",
    "arrivals had become more spread out by noon",
    "compare queues during similarly busy arrival periods",
  ],
  [
    "carton-cells",
    "Packing the Reference Shelves",
    "Library project notes",
    "While painters worked in the library, aides moved several shelves of reference books into cartons. The librarian expected to reinstall the books in order and wanted to preserve their sequence during packing. A list of titles seemed unnecessary if a record could identify where each carton fit.",
    "The aides began at the left end of the top shelf and numbered each carton as they filled it. They tucked a card in every carton with the number and the first title inside. When a painter moved three cartons to clear a doorway, an aide used the cards to restore their position in the row.",
    "Another aide pointed out that all the cartons in the trial came from the same room. She proposed adding a room code before both sides of the building sent cartons to the same storage area.",
    [
      "sequence",
      "the order of books",
      "a catalog price",
      "the width of a shelf",
      "the state of a carton",
    ],
    "preserve shelf order by numbering cartons and recording first titles",
    "begin at the left end of the top shelf and number cartons as they fill",
    "the cards helped restore three displaced cartons to their places",
    "all trial cartons came from one room",
    "add a room code before combining cartons in storage",
  ],
  [
    "water-watch",
    "The Bottle Board",
    "Campus field notes",
    "On a campus with several refill stations, a custodian wanted to know which one drew the most use during study breaks. Talking to a few students yielded an impression but no comparable record. He decided to tally every refill he saw within blocks of equal duration.",
    "He recruited two student helpers and printed slips with identical columns for each observer. The observers began recording together when the library chimes sounded. The station outside the art studio had more recorded refills than either of the other two stations.",
    "The studio monitor noted that the count happened just after a large class ended at the studio. She proposed another observation on a day when several classrooms elsewhere on campus would be dismissing at the start of the count.",
    [
      "tally",
      "count systematically",
      "assign seats",
      "time an individual refill",
      "ask for preferences",
    ],
    "compare use of refill stations with simultaneous counts",
    "print identical counting slips for the observers",
    "the station outside the art studio had the most recorded refills",
    "a large studio class had just ended",
    "count again during dismissals elsewhere on campus",
  ],
  [
    "low-shelf",
    "The Forms at West Window",
    "Clinical operations",
    "The reception area at a community clinic stored clipboards in slots behind a narrow window. A staff member had to pass each form through the window, even when the form involved no personal information. The office manager sketched a rack with unobstructed access from the waiting room.",
    "The manager mounted the rack next to a bench, stocked it with blank forms, and left private records behind the desk. On a day when staff recorded requests, fewer visitors approached the window solely to collect a blank form.",
    "The volunteer who stocked the rack noted that the bench was empty on the observation day. She suggested watching a crowded session, when visitors sitting on the bench might accidentally block the approach to the rack.",
    [
      "unobstructed",
      "clear of barriers",
      "visible only to staff",
      "restocked every morning",
      "intended for private records",
    ],
    "offer blank forms at a rack that visitors can reach themselves",
    "mount a rack next to the bench and stock it with blank forms",
    "fewer visitors approached the window just for a blank form",
    "the bench was empty on the observation day",
    "check access at a crowded session",
  ],
  [
    "shell-casts",
    "Patterns in the Sand",
    "Natural history notes",
    "Students making clay impressions of shells found that some of their casts showed shallow lines and others showed deep ridges. Their instructor suspected that pressure during pressing changed the result. She set aside one shell to hold its texture constant across the comparison.",
    "The students rolled two pads to the same thickness and pressed the reserved shell into both, first lightly and then firmly. After lifting the shell, they could see fine ridges in the firm impression that had barely registered in the other pad.",
    "The studio technician observed that both pads came from the same freshly opened bag. A drier piece of clay might respond differently to the same pressure. He suggested repeating both presses with clay kept out in the air for an afternoon.",
    [
      "constant",
      "unchanged throughout the comparison",
      "deeper than before",
      "available in several patterns",
      "recorded after the test",
    ],
    "test how pressing force changes impressions of one shell",
    "roll two pads of equal thickness and press lightly and firmly",
    "fine ridges were more visible after a firm press",
    "both pads came from one freshly opened bag",
    "repeat both presses with clay exposed to air for an afternoon",
  ],
  [
    "map-margin",
    "A Fold in the Map",
    "Visitor services notes",
    "Visitors at a riverside park often opened the whole trail map at a junction, where its edges caught the wind. The guide saw walkers hunting for landmarks already visible from where they stood. She planned a compact map for that particular junction with only the nearby routes and landmarks.",
    "The guide drew the two bridge approaches and a large pump house on a half-page insert. She placed copies on the kiosk beside the full maps. A ranger watched visitors consult the insert and saw fewer of them turn back after taking the approach to the closed bridge.",
    "The kiosk attendant noted that the trial took place after the park installed a temporary arrow at the closed approach. He recommended another observation at a junction where all other signs remained the same before and during the test.",
    [
      "compact",
      "small enough to handle easily",
      "more detailed than the full map",
      "closed to foot traffic",
      "printed on heavier paper",
    ],
    "help visitors choose a route with a small map of one junction",
    "make an insert with the bridge approaches and pump house",
    "fewer visitors turned back after starting toward the closed bridge",
    "a temporary arrow had also been installed",
    "observe another junction where the other signs stay the same",
  ],
  [
    "sample-tray",
    "Labels for the Class Mineral Set",
    "Earth science notes",
    "In a school mineral cabinet, labels sat in front of specimens on a single shelf. Borrowing one specimen often shifted the nearby labels, and the next class could not tell which label belonged to which rock. An instructor proposed a visible identifier on each specimen's tray.",
    "She assigned a number to every specimen and put the same number on the tray and on the class record. She removed two trays and set them on different tables. A student used the numbers to locate the right entries without having to know the shelves where the specimens started.",
    "The lab assistant said that students also took individual rocks out of the trays for exercises. He suggested a separate trial with removable tags attached to specimens to see whether they could still be matched with their records off the trays.",
    [
      "identifier",
      "a mark that distinguishes one item from others",
      "a protective tray liner",
      "a list of class assignments",
      "a natural feature of a rock",
    ],
    "link trays to mineral records using matching numbers",
    "assign each specimen a number and put it on the tray and record",
    "a student matched displaced trays to the correct entries",
    "students sometimes remove the specimens from the trays",
    "try attaching removable tags to the specimens",
  ],
  [
    "care-team-names",
    "The Team Board",
    "Clinical operations",
    "At a teaching simulation center, trainees compared several approaches to displaying staff responsibilities. One instructor disliked a schedule with only initials because it left visitors guessing who could answer logistical questions. She proposed listing each person's role along with the name.",
    "The instructor put a sample board in the simulated waiting room and asked participants where they would go for a parking validation. Participants using the board with roles more often selected the staff member responsible for visitor services.",
    "The facilitator said that all participants in the trial read the board while standing next to it. She recommended another practice round with people reading from the seats at the back of the room to see whether they could still use the role labels.",
    [
      "logistical",
      "related to practical arrangements",
      "requiring a medical diagnosis",
      "written only with initials",
      "occurring after a shift ends",
    ],
    "test whether role labels help visitors identify the right staff member",
    "put a board with roles in the simulated waiting room",
    "more participants chose the visitor services staff member",
    "participants stood immediately beside the board",
    "test the labels with readers seated at the back of the room",
  ],
  [
    "paper-arch",
    "The Bridge and the Page",
    "Engineering classroom notes",
    "Two students were building paper bridges across a gap between desks. A flat sheet drooped when they rested a washer in the middle. One student suggested making several folds along the length to stiffen the span without adding any paper.",
    "They took two identical sheets, left one flat, and folded the other into ridges. They set each sheet across the same gap and added identical washers one at a time in the center. The folded sheet supported more washers before it bent enough to touch the tabletop.",
    "The teacher observed that the test loads were always balanced in the middle. A load near an edge might twist the folds first. She asked for a second comparison with the washers placed the same distance off center on both sheets.",
    [
      "span",
      "the part stretching across the gap",
      "the amount of paper removed",
      "the weight of one washer",
      "the tabletop under the desks",
    ],
    "compare how a flat and a folded sheet support a centered load",
    "fold one sheet into ridges and leave an identical one flat",
    "the folded sheet supported more washers before touching the tabletop",
    "the washers were always added in the center",
    "compare both designs with equally off-center loads",
  ],
  [
    "banner-by-date",
    "The Market Message",
    "Community report",
    "A market manager wanted customers to notice the date of a special opening. The old banner showed a drawing of the stalls across its center, with the date in a small line below. A sign painter proposed making the date prominent by putting it at eye level in larger letters.",
    "The painter produced a mock-up with the same drawing and words but moved the date to the center. At a planning session, volunteers viewed each version briefly. More viewers could report the date immediately after seeing the centered version.",
    "A vendor noticed that the centered version was always shown second. Seeing the first version may have taught the viewers where to look for a date. The vendor proposed alternating the presentation order in a new group.",
    [
      "prominent",
      "easy to notice",
      "open on a special day",
      "printed under a drawing",
      "announced by a vendor",
    ],
    "test whether centering and enlarging a date makes it easier to notice",
    "make a mock-up that moves the date to the center",
    "more viewers recalled the date after seeing the new mock-up",
    "the centered version was always shown second",
    "alternate which version is shown first in a new group",
  ],
  [
    "sound-panels",
    "The Empty Rehearsal Room",
    "Acoustics notes",
    "A choir director could hear syllables linger after a singer finished a phrase in an empty rehearsal room. The returning sound blurred the beginning of the next phrase. She borrowed several felt panels to see whether they might dampen the lingering sound.",
    "An assistant held a speaker in a marked spot and played a short click at the same volume in two trials. With the panels resting against the rear wall, the recording showed a shorter tail of returning sound than it did when the wall was bare.",
    "A member of the choir noted that the singers normally stood in rows across the room. Bodies and clothing might change the sound even before panels were added. He proposed repeating the paired tests with the choir in its usual positions.",
    [
      "dampen",
      "make less strong",
      "record at higher volume",
      "move to another room",
      "create a new pitch",
    ],
    "test whether adding felt panels reduces lingering sound",
    "use a fixed speaker position and volume for both trials",
    "the returning sound ended sooner with the panels",
    "the choir was absent during the comparison",
    "repeat both tests with the choir in its usual positions",
  ],
  [
    "wristband-font",
    "Reading Across the Desk",
    "Clinical simulation notes",
    "A clinical skills lab used mock wristbands during a record-matching exercise. Some trainees brought the sample band right up to their eyes because several letters looked alike at arm's length. The coordinator prepared a more legible design to test during the next training session.",
    "She printed two sets with the same fictional identifiers and sizes. One set used a typeface with visibly different shapes for lookalike letters. In a timed exercise, trainees using that set made fewer matching errors than those using the old design.",
    "A lab tutor observed that the mock bands were laid flat. A typeface that was clear on the table might still be hard to distinguish when a character curved partly out of view. The tutor suggested repeating the exercise with bands around model wrists.",
    [
      "legible",
      "easy to read",
      "matched to a real patient",
      "large enough to wrap",
      "intended for more than one trainee",
    ],
    "compare letter designs for reading mock wristband identifiers",
    "print identical sample identifiers using two different typefaces",
    "the set with more distinct letters produced fewer errors",
    "the mock bands were flat during the exercise",
    "repeat the matching task with bands around model wrists",
  ],
  [
    "yard-stakes",
    "Rain by the Ball Field",
    "Earth science notes",
    "After a rain, a school caretaker kept finding bare streaks in the same patch of a sloped yard. She marked a few spots to track whether soil had shifted downslope. A student suggested placing a shallow tray at the base to check what the moving water carried away.",
    "They placed the tray below the streaks and marked its position with two stakes. The next afternoon, a layer of gritty sediment covered the base of the tray. A second tray set on flat ground across the yard contained water with only a few visible grains.",
    "The science teacher noted that the two trays sat at different distances from the playing field, where worn patches supplied loose dirt. He recommended comparing a flat and a sloped section equally far from that field before judging the influence of slope alone.",
    [
      "sediment",
      "solid material that settles from water",
      "water that evaporates from soil",
      "a mark left by a stake",
      "grass growing across a bare patch",
    ],
    "use catch trays to compare material moved by rain",
    "set a tray below the bare streaks and mark its location",
    "the slope tray held a layer of grit while the flat tray held few grains",
    "the trays were different distances from a source of loose dirt",
    "test level and sloped areas equally far from the field",
  ],
  [
    "echoed-alert",
    "A Screen in the Common Room",
    "Accessibility report",
    "The volunteer desk at a recreation center announced room changes through an overhead speaker. A group leader said that talk in the common room sometimes muffled the announcement. A site manager wanted a display that could supplement the spoken messages during busy hours.",
    "She placed a screen across from the entry and entered the same room change when the desk volunteer announced it. That evening, the dance group arrived at the updated room without asking the desk to repeat the announcement.",
    "The building assistant said the dance group had also been sent a message by its instructor. He suggested recording how groups without a separate message found their rooms after seeing the screen.",
    [
      "supplement",
      "provide extra support for",
      "replace entirely",
      "make louder",
      "announce later",
    ],
    "provide a written display alongside spoken room changes",
    "put a screen near the entry and display the announced room change",
    "the dance group went to the new room without asking for a repeat",
    "the instructor also sent the group a message",
    "observe groups that received no separate message",
  ],
  [
    "river-lines",
    "A Cleaner River Drawing",
    "Mapmaking notes",
    "A volunteer atlas included a small drawing of the town's river and its tributaries. The draft used equally heavy lines for all channels, so a reader had trouble following the main river where lines met. The cartographer proposed making the line widths correspond to channel size.",
    "She prepared a second drawing with a thicker line for the main river. During drop-in hours she asked visitors to point to where the main channel left the town. More people pointed to the correct location on the second drawing.",
    "A library aide observed that the second drawing also had a small north arrow added in the corner. She suggested comparing two drawings that shared the same arrow so it would be easier to tell what the line thickness contributed.",
    [
      "correspond",
      "match or represent",
      "meet at a right angle",
      "continue beyond the town",
      "replace the north arrow",
    ],
    "use different line widths to make the main river easier to follow",
    "make a drawing with a thicker main river line",
    "more viewers located where the main river left town",
    "the second drawing also added a north arrow",
    "compare two maps containing the same north arrow",
  ],
  [
    "plant-counts",
    "The Low Branches",
    "Ecology field notes",
    "A park volunteer counted early flower buds on two shrubs growing beside a path. The path bent behind a fence, so her view of one shrub was partial. An educator suggested marking which limbs could be seen from the path to avoid mistaking a limited view for a low bud count.",
    "On a return visit the volunteer recorded only buds on the marked limbs. A colleague then stood on the other side of the fence and noted several additional buds on branches hidden from the path. Combining the notes yielded a larger count for the fenced shrub.",
    "The garden curator observed that two branch tips could be seen from both positions. She proposed diagramming those tips before the next count, so the two observers could check that they had not counted the same buds twice.",
    [
      "partial",
      "covering only part of the shrub",
      "showing an early stage of flowering",
      "leaning toward the path",
      "made jointly by two people",
    ],
    "check how viewing position affects a count of flower buds",
    "mark and then count the limbs visible from the path",
    "the other viewpoint revealed buds on branches hidden from the path",
    "two branch tips were visible from both positions",
    "diagram shared branch tips to guard against counting buds twice",
  ],
  [
    "receipt-bin",
    "Closing the Studio",
    "Community workshop notes",
    "An art studio kept separate records for materials used by visitors and materials used for group demonstrations. Staff placed supply receipts in a common tray and sorted them after closing. When a receipt listed paint for both uses, the closer could not reconstruct the intended division.",
    "The studio manager supplied colored slips so staff could annotate the receipt while they could still ask the purchaser about the supplies. After a week, the bookkeeper reported fewer receipts that needed a follow-up conversation to classify the costs.",
    "The studio's program coordinator said the trial week included only individual purchases. She wanted to repeat the trial during a workshop week with combined orders for demonstrations and hands-on work.",
    [
      "annotate",
      "add explanatory notes to",
      "reprint in another format",
      "discard after closing",
      "include in the price of admission",
    ],
    "add information at purchase time to help staff classify expenses",
    "give staff slips for adding notes to receipts",
    "the bookkeeper needed fewer follow-up conversations",
    "the trial week included only individual purchases",
    "repeat the trial during a workshop week with combined orders",
  ],
];

export type ReadingVariant = {
  slug: string;
  skillCode:
    | "READING.MAIN_IDEA"
    | "READING.SUPPORTING_DETAILS"
    | "READING.SEQUENCE_SUMMARY"
    | "READING.TEXT_STRUCTURE"
    | "READING.TONE_PURPOSE"
    | "READING.VOCAB_CONTEXT"
    | "READING.INFERENCE_CONCLUSIONS"
    | "READING.EVALUATING_ARGUMENTS"
    | "READING.MULTIPLE_SOURCES";
  content: QuestionContent;
};

type ChoiceSeed = readonly [content: string, rationale: string];

function buildReadingItem({
  slug,
  skillCode,
  prompt,
  passage,
  highlightedQuote,
  correct,
  explanation,
  distractors,
  rotation,
}: {
  slug: string;
  skillCode: ReadingVariant["skillCode"];
  prompt: string;
  passage: Passage;
  highlightedQuote?: { paragraphId: "p1" | "p2" | "p3"; quote: string };
  correct: string;
  explanation: string;
  distractors: readonly [ChoiceSeed, ChoiceSeed, ChoiceSeed];
  rotation: number;
}): ReadingVariant {
  const [, title, genre, opening, report, review] = passage;
  const slots: Array<{ content: string; rationale: string | null }> = [
    { content: correct, rationale: null },
    ...distractors.map(([content, rationale]) => ({ content, rationale })),
  ];
  const offset = rotation % 4;
  const rotated = slots.map((_, index) => slots[(index + offset) % 4]!);
  const ids = ["a", "b", "c", "d"] as const;
  const choices = rotated.map((entry, index) => ({
    id: ids[index]!,
    content: entry.content,
  }));
  const correctIndex = rotated.findIndex((entry) => entry.rationale === null);
  const distractorRationales: Record<string, string> = {};
  rotated.forEach((entry, index) => {
    if (entry.rationale !== null) {
      distractorRationales[ids[index]!] = entry.rationale;
    }
  });

  return {
    slug,
    skillCode,
    content: {
      questionType: "SINGLE_CHOICE",
      prompt,
      stimulus: {
        type: "passage",
        title,
        genre,
        paragraphs: [
          { id: "p1", label: "1", text: opening },
          { id: "p2", label: "2", text: report },
          { id: "p3", label: "3", text: review },
        ],
        ...(highlightedQuote ? { highlightedSpans: [highlightedQuote] } : {}),
      },
      choices,
      answerSpec: { type: "single_choice", choiceId: ids[correctIndex]! },
      explanation,
      distractorRationales,
    },
  };
}

export function generateReadingVariants(): ReadingVariant[] {
  const items: ReadingVariant[] = [];

  passages.forEach((passage, index) => {
    const [
      slugBase,
      title,
      genre,
      opening,
      report,
      ,
      vocabulary,
      focus,
      action,
      finding,
      limitation,
      nextStep,
    ] = passage;
    const prev = passages[(index + passages.length - 1) % passages.length]!;
    const next = passages[(index + 1) % passages.length]!;

    const quoteParagraph: "p1" | "p2" | "p3" = opening.includes(vocabulary[0])
      ? "p1"
      : report.includes(vocabulary[0])
        ? "p2"
        : "p3";

    // 1. MAIN_IDEA
    items.push(
      buildReadingItem({
        slug: `reading-${slugBase}-main-idea`,
        skillCode: "READING.MAIN_IDEA",
        prompt: `In "${title}", which statement best expresses the central focus of the passage?`,
        passage,
        correct: `A trial to ${focus}, followed by a review identifying a condition to test next.`,
        explanation: `Paragraph 1 introduces the goal to ${focus}, Paragraph 2 reports the initial trial, and Paragraph 3 explains the follow-up check.`,
        distractors: [
          [
            `A permanent rule adopted after ${finding}, requiring no further review.`,
            "Paragraph 3 specifically identifies a limitation and recommends another check before drawing final conclusions.",
          ],
          [
            `A comparison unrelated to "${title}" aimed to ${prev[7]}.`,
            `That goal belongs to a different setting (${prev[1]}), not "${title}".`,
          ],
          [
            `A theoretical critique claiming it is impossible to ${focus}.`,
            "The passage describes an actual field trial and a constructive follow-up rather than claiming the effort is impossible.",
          ],
        ],
        rotation: index,
      }),
    );

    // 2. SUPPORTING_DETAILS
    items.push(
      buildReadingItem({
        slug: `reading-${slugBase}-supporting-details`,
        skillCode: "READING.SUPPORTING_DETAILS",
        prompt: `According to "${title}", what specific outcome was observed during the trial described in Paragraph 2?`,
        passage,
        correct: capitalize(finding) + ".",
        explanation: `Paragraph 2 explicitly reports that ${finding}.`,
        distractors: [
          [
            capitalize(limitation) + " prevented the trial from starting.",
            `Paragraph 3 mentions ${limitation} as a point for follow-up, not something that stopped Paragraph 2's trial.`,
          ],
          [
            capitalize(nextStep) + " was already completed in Paragraph 2.",
            `Paragraph 3 proposes to ${nextStep} in a future check; it had not happened yet.`,
          ],
          [
            capitalize(next[9]) + ".",
            `That outcome comes from "${next[1]}", not "${title}".`,
          ],
        ],
        rotation: index + 1,
      }),
    );

    // 3. SEQUENCE_SUMMARY
    items.push(
      buildReadingItem({
        slug: `reading-${slugBase}-sequence-summary`,
        skillCode: "READING.SEQUENCE_SUMMARY",
        prompt: `Which sequence accurately traces the order of events in "${title}"?`,
        passage,
        correct: `Identify the issue, ${action}, observe that ${finding}, and propose to ${nextStep}.`,
        explanation: `The passage moves chronologically from the initial issue (Paragraph 1), through the trial action and outcome (Paragraph 2), to the reviewer's follow-up recommendation (Paragraph 3).`,
        distractors: [
          [
            `Propose to ${nextStep}, observe that ${finding}, and only then ${action}.`,
            "The follow-up recommendation is made only after reviewing the trial action and outcome.",
          ],
          [
            `Observe that ${finding} before anyone attempted to ${action}.`,
            "The recorded finding was an outcome of carrying out the trial action.",
          ],
          [
            `Identify ${limitation} first and decide not to ${action}.`,
            "The team carried out the trial first; the limitation was raised afterward during review.",
          ],
        ],
        rotation: index + 2,
      }),
    );

    // 4. TEXT_STRUCTURE
    items.push(
      buildReadingItem({
        slug: `reading-${slugBase}-text-structure`,
        skillCode: "READING.TEXT_STRUCTURE",
        prompt: `How is Paragraph 3 organized in relation to Paragraphs 1 and 2 of "${title}"?`,
        passage,
        correct:
          "It introduces a limitation in the initial trial and recommends a controlled follow-up check.",
        explanation: `After Paragraph 1 poses the problem and Paragraph 2 tests an intervention, Paragraph 3 notes ${limitation} and proposes to ${nextStep}.`,
        distractors: [
          [
            "It repeats the chronological narrative of Paragraph 2 using technical terminology.",
            "Paragraph 3 shifts from reporting what happened to critiquing a confounding factor.",
          ],
          [
            "It abandons the original problem and introduces an unrelated policy history.",
            "Paragraph 3 stays directly focused on refining the same comparison.",
          ],
          [
            "It lists numerical budget figures to justify shutting down the project.",
            "No budget figures or shutdown decision appear in Paragraph 3.",
          ],
        ],
        rotation: index + 3,
      }),
    );

    // 5. TONE_PURPOSE
    items.push(
      buildReadingItem({
        slug: `reading-${slugBase}-tone-purpose`,
        skillCode: "READING.TONE_PURPOSE",
        prompt: `Which description best captures the author's tone and purpose in "${title}" (${genre})?`,
        passage,
        correct:
          "Measured and analytical: documenting an initial observation and explaining why further testing is needed.",
        explanation: `The passage presents observable actions, outcomes, and caveats (${limitation}) without exaggeration or emotional persuasion.`,
        distractors: [
          [
            "Urgent and promotional: urging readers to adopt the change immediately without reservations.",
            "The author highlights a limitation and a recommended follow-up rather than promoting unconditional adoption.",
          ],
          [
            "Dismissive and sarcastic: mocking the staff who ran the initial comparison.",
            "The reviewer offers a constructive methodological suggestion rather than mockery.",
          ],
          [
            "Purely fictional and suspenseful: building mystery around an unsolved disappearance.",
            `These are practical ${genre.toLocaleLowerCase("en-US")} notes centered on testing a concrete change.`,
          ],
        ],
        rotation: index,
      }),
    );

    // 6. VOCAB_CONTEXT
    items.push(
      buildReadingItem({
        slug: `reading-${slugBase}-vocab-context`,
        skillCode: "READING.VOCAB_CONTEXT",
        prompt: `In "${title}", what does the highlighted word "${vocabulary[0]}" most nearly mean as used in the passage?`,
        passage,
        highlightedQuote: {
          paragraphId: quoteParagraph,
          quote: vocabulary[0],
        },
        correct: vocabulary[1],
        explanation: `In context, "${vocabulary[0]}" means "${vocabulary[1]}", which fits the surrounding description of the trial.`,
        distractors: [
          [
            vocabulary[2],
            `Substituting "${vocabulary[2]}" contradicts the context around "${vocabulary[0]}".`,
          ],
          [
            vocabulary[3],
            `"${vocabulary[3]}" does not match how "${vocabulary[0]}" functions in that sentence.`,
          ],
          [
            vocabulary[4],
            `"${vocabulary[4]}" misreads the surrounding clues for "${vocabulary[0]}".`,
          ],
        ],
        rotation: index + 1,
      }),
    );

    // 7. INFERENCE_CONCLUSIONS
    items.push(
      buildReadingItem({
        slug: `reading-${slugBase}-inference`,
        skillCode: "READING.INFERENCE_CONCLUSIONS",
        prompt: `Based on "${title}", why would the reviewer hesitate to rely solely on Paragraph 2's outcome?`,
        passage,
        correct: `Because ${limitation}, which could also account for part of the observed difference.`,
        explanation: `Paragraph 3 points out that ${limitation}, creating an alternative factor that the follow-up test is designed to isolate.`,
        distractors: [
          [
            `Because the team forgot to ${action} before recording the result.`,
            `Paragraph 2 explicitly notes that they did ${action}.`,
          ],
          [
            "Because no difference was observed between the two conditions in Paragraph 2.",
            `Paragraph 2 did record a difference: ${finding}.`,
          ],
          [
            `Because the reviewer preferred the unrelated outcome from "${prev[1]}".`,
            "The reviewer's caution is grounded in the specific conditions of this trial, not an unrelated report.",
          ],
        ],
        rotation: index + 2,
      }),
    );

    // 8. EVALUATING_ARGUMENTS
    items.push(
      buildReadingItem({
        slug: `reading-${slugBase}-evaluating-arguments`,
        skillCode: "READING.EVALUATING_ARGUMENTS",
        prompt: `How does the reviewer's proposal to ${nextStep} strengthen the evidence in "${title}"?`,
        passage,
        correct: `It directly tests whether the result still holds once ${limitation} is addressed.`,
        explanation: `By proposing to ${nextStep}, the reviewer isolates the effect of the intervention from the limitation observed in the first trial (${limitation}).`,
        distractors: [
          [
            `It confirms that ${limitation} had zero possible influence without collecting new data.`,
            "The proposal calls for gathering new observations rather than assuming away the limitation.",
          ],
          [
            "It replaces all objective counts with informal opinions from bystanders.",
            "The follow-up retains systematic comparison under fairer conditions.",
          ],
          [
            `It changes the goal of the project from trying to ${focus} to eliminating the activity altogether.`,
            `The follow-up keeps the core goal to ${focus} while improving test validity.`,
          ],
        ],
        rotation: index + 3,
      }),
    );

    // 9. MULTIPLE_SOURCES
    items.push(
      buildReadingItem({
        slug: `reading-${slugBase}-multiple-sources`,
        skillCode: "READING.MULTIPLE_SOURCES",
        prompt: `Comparing Paragraph 2 (Trial Record) and Paragraph 3 (Reviewer Follow-Up) in "${title}", which synthesis is most accurate?`,
        passage,
        correct: `Paragraph 2 provides encouraging preliminary evidence (${finding}), while Paragraph 3 qualifies it by noting ${limitation} and proposing to ${nextStep}.`,
        explanation:
          "Combining both paragraphs shows that the initial result is promising under the trial's conditions, yet requires a controlled follow-up before generalizing.",
        distractors: [
          [
            "Paragraph 3 proves that Paragraph 2 fabricated its observations.",
            "Paragraph 3 accepts what happened in Paragraph 2 while noting a condition that limits generalization.",
          ],
          [
            "Paragraphs 2 and 3 disagree about what action the team took during the trial.",
            `Both paragraphs refer to the same action (${action}); Paragraph 3 focuses on an unchecked condition.`,
          ],
          [
            `Both paragraphs conclude that no further work is needed to ${focus}.`,
            `Paragraph 3 explicitly recommends that staff ${nextStep}.`,
          ],
        ],
        rotation: index + 1,
      }),
    );
  });

  return items;
}

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
