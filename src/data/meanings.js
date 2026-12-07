// Each orientation has a meaning, a reflection theme, a thread, and a possible next step.
const CARD_MEANINGS = {
  "The Fool": {
    imagery: "The traveler looks up at the sky while a small dog bounds beside the cliff edge. Follow their two lines of attention to find both the invitation and the risk in a beginning.",
    upright: [
      "A new experience invites curiosity before you have all the answers. Sitting in on one class can tell you more about a new interest than trying to plan the whole course.",
      "taking a first step into the unknown", "change",
      "try one unfamiliar thing without committing to the whole path",
    ],
    reversed: [
      "Uncertainty can lead to rushing in or holding back. Consider which risk deserves a closer look. If the choice feels all-or-nothing, look for a part you could try and still take back.",
      "the risk of taking a leap too soon", "choice",
      "identify the part of the leap you can test before you commit",
    ],
  },
  "The Magician": {
    imagery: "A cup, a sword, a wand, and a pentacle lie within reach on the table. The raised wand draws the eye back to a practical question about which tool to pick up first.",
    upright: [
      "Your skills and resources can turn an intention into something tangible. Think of a project that stalled while you were waiting for one more thing. The first version may already be within reach.",
      "putting the tools you already have to use", "effort",
      "use a skill you already have on one concrete part of the task",
    ],
    reversed: [
      "Scattered effort can hide a skill you could put to better use. Several unfinished projects may be competing for the same hour of attention. Finishing one can show you what those tools can do together.",
      "an ability you have been underusing", "effort",
      "choose one underused skill and give it your full attention",
    ],
  },
  "The High Priestess": {
    imagery: "The Priestess sits between a dark pillar and a light one, with a scroll partly covered in her lap. There is something here you can learn by waiting for a fuller view.",
    upright: [
      "A quiet pause can help you notice what your first impression missed. Notice which detail of a conversation comes back to you later, once the pressure to answer has passed.",
      "listening to a quiet intuition", "attention",
      "take a quiet moment to write down what you keep sensing",
    ],
    reversed: [
      "Outside opinions may be drowning out what you already sense. Try recalling how you described the situation before anyone offered advice. A detail that dropped out of your account may deserve another look.",
      "separating your intuition from other people's expectations", "choice",
      "write down your own first answer before asking for another opinion",
    ],
  },
  "The Empress": {
    imagery: "Wheat grows at the foot of a cushioned seat. The harvest connects the Empress's ease with the steady care that made such abundance possible.",
    upright: [
      "Care and creative attention give something the conditions it needs to grow. A regular afternoon at the worktable or an unhurried meal together can be the condition that lets growth happen.",
      "making room for something to grow", "support",
      "give one idea or relationship the time it needs to grow",
    ],
    reversed: [
      "Giving all your energy away can leave little for your own needs or creative work. An untouched notebook or a lunch you keep skipping can show exactly where your own share of care has gone missing.",
      "the cost of caring for everyone else first", "limits",
      "set aside a little of the care you usually give away for yourself",
    ],
  },
  "The Emperor": {
    imagery: "Ram heads decorate a stone throne, and armor shows beneath the Emperor's robe. Consider what that much protection makes possible and what it makes difficult to reach.",
    upright: [
      "A clear boundary or dependable structure can make an uncertain situation easier to navigate. Agreeing on who makes a decision, and when, can give everyone else enough certainty to do their part.",
      "a boundary that gives you stability", "stability",
      "choose one boundary or routine that would make the situation easier to navigate",
    ],
    reversed: [
      "A useful structure can become rigid when control matters more than the people it serves. Notice what happens when someone asks for an exception. Their reason can reveal a need the original rule never anticipated.",
      "the pressure to keep everything under control", "limits",
      "relax one rule whose cost now outweighs its purpose",
    ],
  },
  "The Hierophant": {
    imagery: "Two listeners kneel before a teacher with crossed keys at his feet. The keys invite a question about who gives access to knowledge and how it gets passed on.",
    upright: [
      "A trusted teacher, tradition, or community can offer a framework worth trying. Ask what problem a familiar practice originally solved. Knowing its purpose makes it easier to decide how to use it.",
      "advice from a tradition or mentor", "support",
      "ask someone you respect how they learned to handle a similar situation",
    ],
    reversed: [
      "A rule you inherited may need to be reconsidered in light of what you value now. If a rule is hard to defend in your own words, that hesitation can be the beginning of a more personal standard.",
      "an inherited rule you are ready to question", "choice",
      "name an inherited rule and decide whether it still serves you",
    ],
  },
  "The Lovers": {
    imagery: "Two figures stand in the open beneath a winged figure, a tree behind each of them. Their separate places in the landscape leave room for two people to choose a commitment freely.",
    upright: [
      "A meaningful choice becomes clearer when your commitments reflect your values. Imagine explaining the choice to someone who knows you well. Notice which reason you would feel proud to say aloud.",
      "a commitment that reflects what you value", "choice",
      "name the value you want this choice to reflect",
    ],
    reversed: [
      "A gap between what you value and what you agree to can strain a choice or relationship. Listen for the promise that sounds easy in conversation and feels heavy afterward. That change of feeling deserves a hearing.",
      "a compromise that feels out of step with your values", "conflict",
      "say which compromise no longer fits the values you want to live by",
    ],
  },
  "The Chariot": {
    imagery: "A black sphinx and a white sphinx rest in front of the chariot. Getting anywhere with this pair calls for finding a direction both can move in.",
    upright: [
      "Progress takes focus when competing priorities pull in different directions. Two worthwhile aims can still need an order. Choosing which gets the next hour can give both a clearer place.",
      "choosing a direction amid competing demands", "effort",
      "choose one priority and give it a clear window of time",
    ],
    reversed: [
      "Pushing harder may scatter your energy when the destination itself is unclear. An empty stretch in the calendar can feel like lost momentum. It may give you time to ask where all the motion is taking you.",
      "the urge to push ahead without a clear direction", "choice",
      "name your destination before putting more energy into the journey",
    ],
  },
  "Strength": {
    imagery: "A woman rests her hands on a lion's jaws. The closeness of that gesture asks what becomes possible when a powerful feeling receives patient attention.",
    upright: [
      "Patience and gentleness can steady an impulse that force would only intensify. In a tense exchange, staying curious for one more sentence can change what the other person feels able to say.",
      "responding to a strong feeling with patience", "limits",
      "give yourself time to respond to a strong feeling with patience",
    ],
    reversed: [
      "Self-doubt or exhaustion can make it harder to respond with the care you would normally offer. A reaction that surprises you may say as much about a demanding week as it does about the moment itself.",
      "self-doubt or exhaustion", "limits",
      "set one expectation at a level you can meet with the energy you have",
    ],
  },
  "The Hermit": {
    imagery: "A lantern lights a small patch of a snowy summit. Its reach suggests that seeing the next few steps can be enough to keep going.",
    upright: [
      "Time away from other voices can bring a question of your own into focus. A question you keep editing to suit an audience can sound quite different when you write it down for yourself.",
      "choosing solitude to hear yourself think", "attention",
      "take a short period alone to hear your own answer more clearly",
    ],
    reversed: [
      "Distance can stop feeling restorative when it keeps you from support or connection. If time alone keeps bringing you back to the same argument, a conversation with a trusted listener may give it a new direction.",
      "the point where solitude begins to feel like isolation", "support",
      "reach out to one person whose company usually feels restorative",
    ],
  },
  "Wheel of Fortune": {
    imagery: "Figures rise and descend around the rim of a wheel while a sphinx sits at its crest. Trace the circle and a position that looks permanent becomes one moment in a cycle.",
    upright: [
      "Circumstances change, and a turn outside your control can open a new possibility. When a plan changes, take a fresh inventory. Something that was out of reach under the old conditions may now be possible.",
      "a change in circumstances you couldn't plan for", "change",
      "notice which option has opened up because the circumstances shifted",
    ],
    reversed: [
      "A setback may reveal a pattern you keep meeting in a different form. Notice what usually happens just before the familiar setback. That earlier moment may offer more room to intervene.",
      "a recurring pattern you would like to interrupt", "change",
      "identify the earliest point where you could interrupt a familiar pattern",
    ],
  },
  "Justice": {
    imagery: "Justice holds a level pair of scales in one hand and an upright sword in the other. The image sets the work of weighing a decision beside the responsibility of acting on it.",
    upright: [
      "A fair decision asks you to weigh the facts and take responsibility for its effects. Try applying the same standard from each person's seat. A fact that seemed minor from yours may carry real weight from theirs.",
      "taking responsibility for the consequences of a choice", "choice",
      "write down who is affected and what the fairest criteria would be",
    ],
    reversed: [
      "Look for a double standard or a part of the story that has been left out. Who had a chance to explain their side, and whose account is being filled in by somebody else?",
      "a double standard that deserves another look", "conflict",
      "look for a perspective that was missing when the decision was made",
    ],
  },
  "The Hanged Man": {
    imagery: "A figure hangs by one foot with a halo around a calm face. The body is suspended, yet the expression leaves open the possibility that something is happening during the pause.",
    upright: [
      "A deliberate pause can reveal an option that effort alone hasn't uncovered. A stalled discussion can look different if you take the other person's starting assumption seriously for a moment.",
      "pausing long enough to see a different option", "attention",
      "pause long enough to describe the problem from a different viewpoint",
    ],
    reversed: [
      "Waiting may have become a way to postpone an uncomfortable decision. Ask what new information the wait is likely to bring. A clear answer can help you decide how long the pause is useful.",
      "a delay that has outlasted its purpose", "choice",
      "set a time to revisit the decision you have been postponing",
    ],
  },
  "Death": {
    imagery: "A white rose is carried on a black banner, and the sun is visible between two distant towers. The far horizon gives the scene a life beyond the ending in the foreground.",
    upright: [
      "An ending can make room for a new phase once you acknowledge what has run its course. Marking a last meeting or putting away the tools from a finished project can give an ordinary ending the acknowledgment it needs.",
      "letting a chapter of your life end", "change",
      "name one thing you can retire to make space for what comes next",
    ],
    reversed: [
      "Holding tightly to an old role or routine can make an ongoing change harder to accept. There may be one part of the old arrangement you genuinely want to keep. Naming it can make the rest easier to release.",
      "a familiar role that no longer fits", "change",
      "let go of one part of an old role that has already run its course",
    ],
  },
  "Temperance": {
    imagery: "An angel pours water between two cups with one foot on land and one in the pool. Keeping the stream steady looks like a series of small adjustments.",
    upright: [
      "Small adjustments can bring competing needs into a balance you can sustain. Try changing the mix in one place, perhaps the length of a work session or the space between commitments, and see how it feels.",
      "finding a sustainable balance between competing needs", "stability",
      "make a small adjustment you could sustain for a week",
    ],
    reversed: [
      "Swinging between extremes may be a sign that something needs a gentler pace. Look at the transition between a burst of effort and the crash afterward. A smaller commitment at the start may change the whole cycle.",
      "a habit of swinging between extremes", "limits",
      "choose a more sustainable middle pace for one demanding commitment",
    ],
  },
  "The Devil": {
    imagery: "Two figures wear loose chains attached to the same pedestal. Look at the space in those loops while considering what keeps a familiar attachment in place.",
    upright: [
      "A familiar attachment can narrow your choices, even when it offers comfort. Pay attention to the bargain inside a habit. What does it offer immediately, and what does it ask of you later?",
      "a familiar attachment that makes your choices feel smaller", "limits",
      "notice when a familiar source of comfort starts narrowing your choices",
    ],
    reversed: [
      "Naming a hold something has on you can help you see where you have room to choose. Remember a recent occasion when the habit had less pull. Something about that setting may be worth recreating.",
      "recognizing a habit you have room to change", "change",
      "try changing one small part of the habit you want to loosen",
    ],
  },
  "The Tower": {
    imagery: "Lightning knocks the crown from a tower and opens the building to the sky. Notice which part gives way first and what the breach lets you see about the structure.",
    upright: [
      "A disruption can expose the assumptions that were holding an unstable situation together. When the original plan falls apart, notice which people, skills, or agreements still hold up. Those can give rebuilding a starting point.",
      "an upheaval that exposed a hidden problem", "change",
      "separate what the disruption revealed from what you actually need to rebuild",
    ],
    reversed: [
      "Anticipating a disruption can make it tempting to leave a fragile arrangement untouched. A small recurring failure may already be telling you what needs repair. Giving it a name can make a difficult conversation more specific.",
      "a fragile arrangement you are reluctant to disturb", "stability",
      "identify one fragile part of the arrangement you can address while you have room",
    ],
  },
  "The Star": {
    imagery: "A kneeling figure pours one pitcher into a pool and another onto the bank. One stream rejoins a source and the other feeds the ground nearby.",
    upright: [
      "A modest source of hope can help you rebuild after a difficult stretch. A modest plan you feel like making again can be a sign that your sense of possibility is returning.",
      "a small source of hope after a setback", "change",
      "put a little time into one thing that makes recovery feel possible",
    ],
    reversed: [
      "Discouragement may be making quiet signs of progress hard to see. Compare one ordinary task with how it felt a little while ago. A difference in effort can be easier to see than a change in mood.",
      "a small sign of progress you might be overlooking", "attention",
      "record one small sign of progress that discouragement nearly hid",
    ],
  },
  "The Moon": {
    imagery: "A path winds between two towers while two animals face the moon and a crayfish emerges from the water. You can see where the path begins even as its far end disappears.",
    upright: [
      "When the picture is incomplete, fear and intuition can be difficult to tell apart. Try describing the event as a bystander might have seen it, then name the meaning you added. The gap can tell you what to ask next.",
      "making sense of uncertainty before you act", "attention",
      "separate what you know from what you fear before you act",
    ],
    reversed: [
      "A fear may lose some of its power as its source comes into clearer view. Once a vague dread has a name, it becomes possible to ask a smaller question about what actually happened.",
      "a fear that changes when you can name it", "attention",
      "put a name to the fear and notice what feels clearer once you do",
    ],
  },
  "The Sun": {
    imagery: "A child rides a white horse in front of a wall topped with sunflowers. The open arms and bright light give enjoyment an unusually unguarded face.",
    upright: [
      "Clarity and uncomplicated enjoyment can give you energy worth noticing. Notice what you willingly return to when you have a free hour. Enjoyment can tell you something about where you feel most yourself.",
      "a source of simple enjoyment", "attention",
      "make time for something you enjoy without needing it to accomplish anything",
    ],
    reversed: [
      "Pressure to feel cheerful can make it harder to notice what genuinely lifts your mood. Look for the scale of pleasure that fits today. A song you want to hear again can be enough.",
      "making space for joy without forcing it", "limits",
      "leave space for something pleasant without making cheerfulness a requirement",
    ],
  },
  "Judgement": {
    imagery: "Figures lift their arms toward a trumpet sounding overhead. The distance between hearing the call and reaching up to answer it is where a choice enters the picture.",
    upright: [
      "A clear look at earlier decisions can help you choose what to answer for and what to begin again. Think of one earlier choice you understand differently now. What responsibility or opportunity becomes visible from this distance?",
      "learning from an earlier decision", "choice",
      "write down what an earlier choice taught you and what you would do differently",
    ],
    reversed: [
      "An unforgiving inner critic can drown out the lesson an honest review might offer. Listen to the words you use to describe a mistake. A specific account of what happened leaves more room to make things right.",
      "the difference between accountability and self-criticism", "attention",
      "describe what you learned from a mistake as plainly as you would to a friend",
    ],
  },
  "The World": {
    imagery: "A dancer holds two batons inside an oval wreath. The closed shape marks a completion, while the dancer is still moving within it.",
    upright: [
      "A completed cycle gives you a chance to recognize what you have learned and bring it forward. Consider what you can now do with ease that once took all your attention. That change is part of what you have completed.",
      "acknowledging what you have completed", "change",
      "name something you have completed and one lesson you want to take forward",
    ],
    reversed: [
      "One loose end may be keeping a finished chapter from feeling complete. The work itself may be done while a thank-you, a handover, or a moment of recognition is still due.",
      "a loose end that keeps a chapter open", "stability",
      "choose one loose end that would make the chapter feel closed",
    ],
  },
  "Ace of Wands": {
    imagery: "A hand extends a leafy staff from a cloud. The new leaves give the invitation a living quality, like the first growth on an idea that still needs tending.",
    upright: [
      "A spark of enthusiasm is worth trying out while the idea still feels alive. A rough sketch or a first rehearsal gives the idea something to push against while the excitement is fresh.",
      "an idea you are excited to try", "effort",
      "take a short first pass at the idea while it still excites you",
    ],
    reversed: [
      "A new idea may need rest, time, or a smaller first experiment before it catches. Notice whether the resistance comes from the idea itself or from the size of the undertaking you have attached to it.",
      "a creative idea that has been slow to catch", "effort",
      "shrink the first experiment until the idea feels approachable",
    ],
  },
  "Two of Wands": {
    imagery: "A figure holds a globe on a high terrace, with one staff in hand and another fixed to the wall. From a secure place, the whole horizon fits in one palm.",
    upright: [
      "From a secure starting point, you can decide how far you want to venture. Try putting the next step of each route on your calendar. Distance looks different once you can see what the journey involves.",
      "planning beyond what already feels familiar", "choice",
      "compare the familiar route with one option that takes you a little further",
    ],
    reversed: [
      "A comfortable plan may feel safe while keeping a meaningful possibility out of reach. What looks like a preference for the familiar may also be a practical need for information about the alternative.",
      "the pull of a familiar plan", "choice",
      "look at what the safer plan would also keep out of reach",
    ],
  },
  "Three of Wands": {
    imagery: "Three staffs frame a figure watching ships on the water below. There is time between sending something out and discovering what comes back.",
    upright: [
      "An effort you have already set in motion can teach you where to look next. The first reply to an invitation or the first person to use your work can tell you where there is real interest.",
      "waiting to see where an early effort leads", "effort",
      "look at what your early effort has revealed before choosing where to expand",
    ],
    reversed: [
      "A delay may invite you to shorten your horizon and act on what is within reach. While you wait for an answer, look for a part of the plan that can usefully move without it.",
      "adjusting a plan when progress is delayed", "effort",
      "choose a piece of the delayed plan you can still move forward today",
    ],
  },
  "Four of Wands": {
    imagery: "A garland stretches between four staffs and two people raise bouquets beyond it. The open space under the flowers makes the celebration look like a place you can enter.",
    upright: [
      "A shared milestone deserves a moment of celebration and belonging. Let everyone involved say what the occasion means to them. The same milestone can hold several different achievements.",
      "celebrating a milestone with people who helped you reach it", "support",
      "mark the milestone with someone who helped you reach it",
    ],
    reversed: [
      "A celebration or homecoming may feel unsettled if the sense of belonging is missing. Think about who can enter the gathering easily and who would have to ask to be included.",
      "what would make a place feel more welcoming", "support",
      "ask what would make the gathering or shared space feel more welcoming",
    ],
  },
  "Five of Wands": {
    imagery: "Five people lift their staffs at different angles. Follow any one staff and you can see how easily a single person's effort becomes tangled with everyone else's.",
    upright: [
      "Competing ideas can sharpen a plan when everyone has room to be heard. Give each proposal a small trial. Seeing them in action can reveal what a lively argument has been circling around.",
      "learning from a disagreement", "conflict",
      "give a competing idea enough room to show what it could improve",
    ],
    reversed: [
      "A quarrel can keep taking energy after it has stopped yielding anything useful. Notice when everyone starts repeating their opening point. A break or a more specific question may offer a way out.",
      "stepping back from an unproductive quarrel", "limits",
      "step away from one exchange that has stopped being productive",
    ],
  },
  "Six of Wands": {
    imagery: "A rider wears a wreath and carries another on a staff. The people walking alongside give this moment of recognition an audience and a history of shared effort.",
    upright: [
      "Recognition can mark real progress and remind you who helped make it possible. A compliment can tell you which part of your effort reached somebody. Ask what they noticed and enjoy hearing the answer.",
      "receiving recognition for work you care about", "support",
      "share a win with someone whose help made it possible",
    ],
    reversed: [
      "A lack of applause can prompt you to choose your own measure of success. Think of a piece of work you would still be glad to have done if nobody had seen it.",
      "a measure of success that doesn't depend on approval", "attention",
      "choose a measure of progress that does not depend on being praised",
    ],
  },
  "Seven of Wands": {
    imagery: "One figure holds the high ground as six staffs rise from below. The stance invites you to identify the particular ground worth the effort of defending.",
    upright: [
      "A position you care about may need a clear and deliberate defense. If several people are pressing you at once, name the one principle behind your answer. You can come back to it as the conversation changes.",
      "standing up for something you care about", "conflict",
      "state the position you want to defend in one clear sentence",
    ],
    reversed: [
      "Defending every boundary at once can leave little energy for the one that matters most. Some disagreements can end with two people still seeing things differently. Consider where that would be an acceptable outcome.",
      "choosing which battles deserve your effort", "limits",
      "pick the one boundary that deserves your energy today",
    ],
  },
  "Eight of Wands": {
    imagery: "Eight staffs cross an open sky on nearly parallel paths. With no one in the frame to steer them, their direction already carries much of the story.",
    upright: [
      "When messages and opportunities arrive quickly, a timely response can carry things forward. One clear reply can unlock several things at once. Notice who or what is waiting on information only you can give.",
      "timing your response", "effort",
      "answer the message or opportunity that would actually move things forward",
    ],
    reversed: [
      "Crossed messages or a rushed decision can complicate something that needs a moment of coordination. Two people can move quickly in different directions after hearing the same message. Comparing their understanding now can save a second journey.",
      "slowing down enough to clear up a misunderstanding", "choice",
      "check that everyone understood the plan before moving faster",
    ],
  },
  "Nine of Wands": {
    imagery: "A bandaged figure leans on one staff and keeps watch beside eight more. The same staff serves as a tool for defense and a support to rest against.",
    upright: [
      "Experience can help you protect your remaining energy while you finish what is close to done. An old difficulty may have taught you a useful precaution. Keep the precaution that helps with the work actually in front of you.",
      "saving enough energy to see something through", "limits",
      "budget your remaining energy for the work that is closest to done",
    ],
    reversed: [
      "Expecting another setback can keep you braced long after the situation has changed. Check whether the condition that once required such vigilance is still present. The answer may be different in one corner of your life.",
      "lowering your guard where it is safe to do so", "attention",
      "look for one place where you can lower your guard without exposing yourself to harm",
    ],
  },
  "Ten of Wands": {
    imagery: "A person bends around a bundle of ten staffs on the way toward a town. The load fills so much of the view that it becomes hard to see the destination.",
    upright: [
      "A worthwhile commitment can still become too heavy to carry on your own. Others may see the result without seeing the errands, reminders, and small decisions it takes to produce it.",
      "a responsibility you could share", "limits",
      "ask someone to take on one specific part of a heavy responsibility",
    ],
    reversed: [
      "Setting down an obligation can make space for the work you actually need to finish. An honest handover can include the information the next person needs. That makes it easier to let the task really leave your hands.",
      "an obligation you could set down", "limits",
      "set down one obligation that is crowding out the work you need to finish",
    ],
  },
  "Page of Wands": {
    imagery: "The Page studies the tips of a tall, sprouting staff in a sparse landscape. A little evidence of growth is enough to hold the Page's whole attention.",
    upright: [
      "Curiosity can be enough reason to try something before you know where it will lead. Pay attention to the question that makes you want to find out more, even if the answer has no immediate use.",
      "following an interest without needing a plan for it", "effort",
      "give a curiosity an afternoon without asking it to become a plan",
    ],
    reversed: [
      "Chasing the next interesting idea can keep you from discovering what the current one could become. The quiet stretch after a promising start can be a chance to discover whether you enjoy the work itself.",
      "staying with an idea after the initial excitement fades", "effort",
      "return to one promising idea and see what comes after the initial excitement",
    ],
  },
  "Knight of Wands": {
    imagery: "A horse rears beneath a rider with a raised staff and a streaming plume. The pair have plenty of energy, and the next landing will give that energy a direction.",
    upright: [
      "Energy and daring can get you moving. Give that momentum a destination you want to reach. A clearly bounded task can put a burst of confidence to good use. Choose something you can carry through while the energy is there.",
      "putting bold energy behind a deliberate choice", "effort",
      "give your enthusiasm one clear task before starting something else",
    ],
    reversed: [
      "A quick start can create extra work if enthusiasm sends you in several directions at once. Check which promises from an earlier burst of enthusiasm are still waiting for time on your calendar.",
      "the difference between acting boldly and acting impulsively", "limits",
      "pause before a quick commitment and decide where the energy belongs",
    ],
  },
  "Queen of Wands": {
    imagery: "The Queen holds a sunflower and a leafy staff, with a black cat at her feet. Her attention faces outward while the cat keeps its own watch.",
    upright: [
      "Owning what excites you can give others permission to show up with confidence too. Showing someone the part of a project you genuinely love gives them a way into the work while it is still taking shape.",
      "letting people see what genuinely excites you", "effort",
      "share one interest openly and see what it invites from others",
    ],
    reversed: [
      "Comparing yourself to others can make it harder to follow the interests that feel like your own. Think of something you enjoyed before you began to measure how well other people did it. What held your attention then?",
      "creative confidence that doesn't depend on comparison", "attention",
      "spend a little time on the work you would choose without comparing yourself to anyone",
    ],
  },
  "King of Wands": {
    imagery: "A leafy staff stands beside the seated King and a small salamander rests at his feet. Even in a formal seat of authority there is something alive to pay attention to.",
    upright: [
      "A clear vision can rally people when you give them room to shape how it happens. Describe the outcome clearly enough that somebody else can invent a route to it you would never have thought of.",
      "sharing a vision without controlling every detail", "support",
      "share the goal and let someone else choose how to tackle their part",
    ],
    reversed: [
      "A strong vision can turn into impatience when other people need time to find their role. Someone who asks for detail may already share the goal. Find out what they need in order to act on it.",
      "impatience with people who need time to find their role", "support",
      "ask what time or context someone needs before you ask them to move faster",
    ],
  },
  "Ace of Cups": {
    imagery: "Water spills from a cup held above a pool. Follow the streams from the rim to the surface below and notice how one feeling can ripple into its surroundings.",
    upright: [
      "A new feeling or connection can be met with curiosity before you decide what it means. Notice which small exchange leaves you wanting to keep the conversation going. A connection can begin at that scale.",
      "opening up to a new feeling", "attention",
      "give a new feeling a name and some time before deciding what it means",
    ],
    reversed: [
      "A feeling you have held back may need a private or safer place to be expressed. You may find the words more easily in a letter you can choose whether to send.",
      "finding a safe place for a feeling you have held back", "limits",
      "give the feeling a private place to be expressed at your own pace",
    ],
  },
  "Two of Cups": {
    imagery: "Two people face one another, each with a cup of their own. The exchange depends on both people reaching across the space between them.",
    upright: [
      "Mutual attention and honest exchange can deepen a connection between equals. Look for the moment when each person has a chance to give an answer that surprises the other.",
      "a connection where care goes both ways", "support",
      "make time for an exchange where both people get to speak and be heard",
    ],
    reversed: [
      "A mismatch in effort or expectations may need to be named before a bond can feel mutual again. Compare what each person thought they had agreed to. Two sincere versions of the same conversation can differ.",
      "an unspoken imbalance in a relationship", "conflict",
      "name one difference in effort or expectations that has gone unspoken",
    ],
  },
  "Three of Cups": {
    imagery: "Three people raise their cups in a circle with a harvest at their feet. The eye moves from one raised arm to the next, giving each person a place in the celebration.",
    upright: [
      "Friendship and shared celebration can make an ordinary moment feel sustaining. There can be real nourishment in letting good news be witnessed, even when the occasion is small.",
      "being supported by friends or community", "support",
      "make one simple plan with people who help you feel supported",
    ],
    reversed: [
      "A group you enjoy may be asking for more social energy than you have to give right now. A shorter visit or some time with one friend may preserve the part of the gathering you actually enjoy.",
      "choosing how much social energy you can give", "limits",
      "choose a social commitment that fits your energy this week",
    ],
  },
  "Four of Cups": {
    imagery: "A seated figure folds their arms beside three cups while a fourth arrives from a cloud. From that posture, even a nearby offer could be easy to miss.",
    upright: [
      "Disinterest may be asking for rest, or for a closer look at an offer you have overlooked. Return to an invitation after a little space and notice whether your answer changes. Either answer tells you something about what you need.",
      "an opportunity you might have dismissed too quickly", "attention",
      "give an overlooked invitation a second look after you have had a chance to rest",
    ],
    reversed: [
      "After time withdrawn, a small invitation may feel worth accepting again. Look for a manageable way back into contact, such as answering one message or stopping by briefly.",
      "reconnecting after a period of withdrawal", "change",
      "accept one small invitation that feels manageable now",
    ],
  },
  "Five of Cups": {
    imagery: "A cloaked figure looks down at three spilled cups. Two cups still stand behind them, giving the viewer a glimpse of something the figure has yet to turn toward.",
    upright: [
      "Disappointment deserves attention alongside the support or possibilities that remain. Give the particular loss a name. Specific words can make it easier for someone close to you to understand what you miss.",
      "making room for both loss and what remains", "attention",
      "name what disappointed you and notice one source of support that remains",
    ],
    reversed: [
      "Making peace with a disappointment can free attention for something still available to you. Remembering something with affection and enjoying what is here today can happen in the same afternoon.",
      "a source of support that remains after a loss", "change",
      "put a little attention toward something still available after the loss",
    ],
  },
  "Six of Cups": {
    imagery: "In a courtyard, a taller child offers a smaller one a cup filled with flowers. The small scale of the gesture makes the memory of kindness feel quite specific.",
    upright: [
      "A memory or familiar kindness can remind you of something you still need. Think about the detail that made the gesture matter. It may have been being remembered, included, or given time.",
      "a small kindness you remember from earlier in life", "attention",
      "bring one small kindness from an earlier time into the life you have now",
    ],
    reversed: [
      "A fond memory can become limiting if you judge every new experience against it. Ask what you loved about the earlier experience. That quality may be available in a present-day form you haven't recognized yet.",
      "an old memory that colors a current choice", "change",
      "give one new experience room to differ from a memory you cherish",
    ],
  },
  "Seven of Cups": {
    imagery: "Seven cups hold wonderfully different things inside a bank of cloud. Each image is vivid, yet the figure below has still to find out what any one of them would involve.",
    upright: [
      "Several possibilities can look appealing from a distance. Looking closely can reveal which one is real for you. Pick one possibility and picture an ordinary Tuesday spent living it. See what still appeals when the novelty wears off.",
      "distinguishing a real option from an appealing fantasy", "choice",
      "check what pursuing one appealing option would actually ask of you",
    ],
    reversed: [
      "Narrowing your options can free energy for a choice you can actually make. Setting an option aside for a week can free up enough attention to learn something real about another one.",
      "choosing one possibility to pursue", "choice",
      "set a few options aside and give one realistic possibility a trial",
    ],
  },
  "Eight of Cups": {
    imagery: "A traveler with a staff heads toward the hills, leaving eight carefully arranged cups. Walking away can carry the weight of all the work that went into filling them.",
    upright: [
      "It can be time to leave something you have invested in when it no longer meets an important need. Consider which part of your investment still matters to you. You may be able to take that lesson with you when you go.",
      "walking away from something that once mattered", "change",
      "name the need that no longer feels met and explore one way to meet it elsewhere",
    ],
    reversed: [
      "Staying and leaving can both feel costly when the familiar has stopped sustaining you. Naming one thing that would have to change for you to stay can make the decision less abstract.",
      "the cost of staying in a familiar situation", "choice",
      "write down what it costs you to stay and what it would cost to leave",
    ],
  },
  "Nine of Cups": {
    imagery: "Nine cups form a neat display behind a seated figure with folded arms. The display is easy to count, while the person's sense of satisfaction takes a closer look.",
    upright: [
      "Pause long enough to enjoy what you hoped for or worked to create. Choose one detail of the experience you would like to remember before moving on to the next goal.",
      "allowing yourself to enjoy what has gone well", "attention",
      "pause long enough to enjoy one thing you worked to create",
    ],
    reversed: [
      "Getting what you wanted can reveal a different need underneath the original wish. Think back to what you imagined the achievement would feel like. That expectation can help you name what is still missing.",
      "the need behind an unfulfilling goal", "choice",
      "name the need underneath the outcome you hoped for",
    ],
  },
  "Ten of Cups": {
    imagery: "A rainbow of cups arcs above adults raising their arms and children dancing. The picture of happiness overhead has a counterpart in what the people are doing together.",
    upright: [
      "A shared sense of home grows from the ways people care for one another in everyday life. Notice the small repeated gesture that helps a group feel like home, and who usually makes it happen.",
      "an everyday practice that helps people feel at home", "support",
      "repeat one ordinary act of care that helps your people feel at home",
    ],
    reversed: [
      "An ideal picture of home or family can obscure what the people involved actually need. An occasion can look complete from the outside while someone quietly feels left out. Making space for their version can change the gathering.",
      "an expectation about home or family that deserves another look", "support",
      "ask someone what would help them feel at home in practice",
    ],
  },
  "Page of Cups": {
    imagery: "A fish peeks out of the Page's cup and the Page turns to look at it. An interruption becomes an encounter because someone is curious enough to look back.",
    upright: [
      "A small gesture, dream, or unexpected feeling can invite a more imaginative response. A playful reply to an unexpected invitation can open a conversation neither person could have planned.",
      "a feeling that caught you by surprise", "attention",
      "give an unexpected feeling a low-pressure way to be explored",
    ],
    reversed: [
      "Fear of being judged can keep a tender feeling or idea from being shared. Choose a listener who has handled unfinished ideas kindly before. Their response can give you room to hear your own.",
      "an idea or feeling you want to share carefully", "support",
      "share a tender idea with someone who has earned your trust",
    ],
  },
  "Knight of Cups": {
    imagery: "A rider carries a cup upright as the horse approaches a stream. Keeping the cup level gives the journey a measured pace and the gesture a sense of care.",
    upright: [
      "An invitation or heartfelt gesture can give a feeling a clear direction. The form of the gesture matters. Consider what the person receiving the invitation would be glad to receive.",
      "acting deliberately on something you feel strongly about", "effort",
      "turn a feeling you care about into one deliberate gesture",
    ],
    reversed: [
      "A compelling gesture may need steady follow-through to live up to what it promises. Think about the day after the promise. What would the other person be able to count on then?",
      "whether a promise is supported by actions", "stability",
      "check whether there is a concrete action behind the promise",
    ],
  },
  "Queen of Cups": {
    imagery: "At the water's edge, the Queen studies an ornate, closed cup. Its contents are hidden, giving attentive listening a place alongside respect for what stays private.",
    upright: [
      "Attentive listening can hold another person's feelings while leaving room for your own. A pause before offering advice can give the other person time to say what they most want you to hear.",
      "listening with care while keeping track of your own feelings", "support",
      "listen to someone while taking a moment to check in with your own feelings",
    ],
    reversed: [
      "Taking on another person's emotions can make your own needs harder to recognize. After a difficult conversation, name the feeling you arrived with and the one you are leaving with. They may have different sources.",
      "a boundary that would protect your emotional energy", "limits",
      "choose a boundary that leaves some emotional energy for yourself",
    ],
  },
  "King of Cups": {
    imagery: "The King's throne sits amid waves with a ship visible in the distance. Water moves all around the seated figure, who still has a steady hand on the cup.",
    upright: [
      "A steady response can honor a strong feeling while giving you time to choose what to do. Putting a feeling into words can give another person a way to understand your response, even when you decide to act slowly.",
      "staying steady while a strong feeling passes through", "attention",
      "give a strong feeling time to pass through before choosing a response",
    ],
    reversed: [
      "Keeping every emotion contained can turn composure into distance or pressure. If people have to guess what matters to you, one honest sentence can make your quietness easier to understand.",
      "acknowledging a feeling before deciding how to respond", "attention",
      "acknowledge one feeling before deciding what to do with it",
    ],
  },
  "Ace of Swords": {
    imagery: "A hand holds a single sword beneath a crown, with a jagged ridge in the distance. The straight line of the blade gives the eye a clear point to follow.",
    upright: [
      "A clear thought or honest conversation can help you name the issue at the center of a situation. Try putting the question at the top of a page. The words you choose can reveal what the discussion has actually been about.",
      "a new insight into the real issue", "choice",
      "put the central issue into one clear sentence you could share",
    ],
    reversed: [
      "Confusion may call for a better question before you settle on an answer. Separate the thing you observed from the explanation you gave it. Another explanation may fit the same facts.",
      "checking the assumptions behind a conclusion", "choice",
      "ask what would need to be true for your conclusion to hold",
    ],
  },
  "Two of Swords": {
    imagery: "A blindfolded figure balances two swords across their chest beside the sea. Holding that position takes effort, even though from a distance it looks perfectly still.",
    upright: [
      "A decision can stay suspended while two options feel equally difficult to face. Give each option a hearing of its own. Notice whether the same fear is shaping both arguments.",
      "a decision you have been putting off", "choice",
      "give each option a fair look and name what makes it hard to face",
    ],
    reversed: [
      "Putting a decision off can become more costly than choosing with imperfect information. Identify one fact that could genuinely change your answer. That gives the next conversation or bit of research a purpose.",
      "a choice that has become harder to postpone", "choice",
      "set a deadline for a decision you can make with the information available",
    ],
  },
  "Three of Swords": {
    imagery: "Three blades pierce a bright heart against a rainy sky. With the surrounding story stripped away, the hurt itself gets the viewer's full attention.",
    upright: [
      "Naming a painful truth can give hurt the attention it needs. An accurate sentence about what hurt can open a different conversation from the one you have been replaying.",
      "a painful truth that needed to be spoken", "conflict",
      "put a painful truth into words in a setting where you can handle it gently",
    ],
    reversed: [
      "Healing can begin with a small release of a story you have been repeating about the hurt. A small sign of movement may be the first time you tell the story and discover something new to say.",
      "a painful story you are beginning to let go of", "change",
      "notice one part of the story about the hurt you no longer need to carry",
    ],
  },
  "Four of Swords": {
    imagery: "A carved figure lies with hands folded beneath a stained-glass window. Three swords hang above and one lies below, giving the scene of rest a deliberate boundary.",
    upright: [
      "Rest can give your mind time to settle before you return to a demanding situation. If possible, give the break a beginning and an end. A defined pause can make it easier to put the unfinished question down.",
      "taking a deliberate break after a demanding stretch", "limits",
      "set aside a deliberate interval for rest before returning to the decision",
    ],
    reversed: [
      "Restlessness may signal that you are recovering slowly or that a period of retreat is ready to end. A modest return to one familiar activity can show you how much energy is available today.",
      "finding the right pace for returning after a break", "limits",
      "choose the smallest useful task for your return",
    ],
  },
  "Five of Swords": {
    imagery: "One person gathers swords as two others walk toward the water. Looking from the collected blades to the departing figures changes how you might measure what was gained.",
    upright: [
      "Getting the last word can carry a cost for trust that outlasts the argument. Imagine meeting the same person again tomorrow. What would you want to have preserved between you by then?",
      "a disagreement where winning came at a cost", "conflict",
      "notice what it would cost the relationship to keep pushing for the last word",
    ],
    reversed: [
      "There may be a way to step out of a conflict or acknowledge harm without reopening every point. A repair can start with naming one thing you wish you had handled differently and giving the other person time to answer.",
      "a conflict you would rather resolve than prolong", "conflict",
      "take one step toward repair without reopening the whole argument",
    ],
  },
  "Six of Swords": {
    imagery: "A ferryman guides passengers across the water with six swords standing in the boat. Even a crossing toward calmer conditions has to make room for what travels along.",
    upright: [
      "Moving toward calmer ground can help even if you bring some of the old worries with you. A change in setting can give a difficult conversation some distance. Notice which concerns grow quieter during the crossing.",
      "a transition away from a difficult situation", "change",
      "choose a manageable step toward calmer conditions",
    ],
    reversed: [
      "A change of scenery may help only so far if an unresolved concern keeps traveling with you. Think about the issue you would still want to address even if your surroundings changed tomorrow.",
      "an unresolved concern you keep carrying forward", "change",
      "name a concern that needs attention alongside the change of scenery",
    ],
  },
  "Seven of Swords": {
    imagery: "A figure carries five swords away from a camp and glances back at the two left behind. Follow that glance to consider who else has a stake in a private decision.",
    upright: [
      "A discreet strategy can help you act independently. Consider who may be affected by what you keep to yourself. Privacy may give an idea time to develop. Consider when someone else's ability to choose depends on knowing what you plan.",
      "a decision about what to keep private", "choice",
      "decide what needs to stay private and what another person should know",
    ],
    reversed: [
      "Keeping something hidden can take more energy than addressing it directly. A carefully chosen conversation can relieve the effort of keeping several versions of a story straight.",
      "something that would be easier to carry if it were out in the open", "conflict",
      "consider who needs to hear what has been difficult to say",
    ],
  },
  "Eight of Swords": {
    imagery: "A bound, blindfolded figure stands among swords on wet ground. From outside the scene you can see gaps in the blades that would be difficult to sense from within.",
    upright: [
      "Some of what feels impossible may come from assumptions you haven't had a chance to test. Try describing the obstacle to someone standing outside it. Listen for the point at which your description turns into a prediction.",
      "a limit you have assumed without testing", "choice",
      "test one assumption that has been making your options feel smaller",
    ],
    reversed: [
      "Questioning an old constraint can uncover one practical move you were overlooking. An old rule may have had a real purpose once. Finding out who or what still requires it can uncover a choice.",
      "an option that becomes visible when you question an old rule", "change",
      "try the first option that appears when you question the old rule",
    ],
  },
  "Nine of Swords": {
    imagery: "A person sits up in bed with their face in their hands and nine blades above them. The small, familiar room gives a long night of worrying a recognizable setting.",
    upright: [
      "A worry can feel more convincing after you have been turning it over alone for a long time. Notice which part keeps repeating without supplying new information. Giving it a sentence of its own may make it easier to examine.",
      "a worry that grows when you keep it to yourself", "attention",
      "get a persistent worry out of your head and onto paper",
    ],
    reversed: [
      "Writing down or sharing a persistent worry can help you see its size more clearly. Choose one particular worry to share. Being specific can help a listener understand the kind of company you need.",
      "putting a persistent worry into words", "support",
      "share one specific worry with someone who can listen without rushing you",
    ],
  },
  "Ten of Swords": {
    imagery: "Ten swords mark a stark ending in the foreground, and a band of light runs along the horizon. Both the shock of the scene and the passage of time are visible.",
    upright: [
      "Recognizing that something has ended can give you space to stop trying to rescue it. Think about the effort still going into a chapter that has closed. Some of that effort may now belong to the person who went through it.",
      "an ending you need time to acknowledge", "change",
      "let one attempt to rescue what has ended come to a close",
    ],
    reversed: [
      "After a difficult ending, recovery can start with an ordinary step that is within reach. The first sign of room to move may be very ordinary, like having enough attention for tomorrow's plans.",
      "the first manageable step after a difficult ending", "change",
      "choose one ordinary task that would make the next day easier",
    ],
  },
  "Page of Swords": {
    imagery: "The Page holds a sword aloft and looks to one side as clouds blow past. The turned head leaves room to take in new information before the next move.",
    upright: [
      "A sharp question can reveal more than a quick opinion when you are willing to listen to the answer. Follow up on the detail that surprises you. A person's explanation can change the question you thought you were asking.",
      "a question you would like to ask before forming an opinion", "attention",
      "ask one honest question and give the answer your full attention",
    ],
    reversed: [
      "Speculation can get ahead of the facts when there is pressure to respond quickly. Before passing on a striking claim, ask where it came from and what part anyone actually witnessed.",
      "a claim you could verify before passing it along", "choice",
      "verify the part of the claim you would be most likely to repeat",
    ],
  },
  "Knight of Swords": {
    imagery: "Horse, rider, and raised blade all surge ahead beneath windblown clouds. The single direction of that charge gives conviction a shape and leaves little room for a turn.",
    upright: [
      "Decisive action can cut through delay when the goal and its consequences are clear. A short statement of the goal can help other people keep up with a quick decision and contribute where it counts.",
      "acting quickly after you have checked what is at stake", "effort",
      "take the decisive step once you can name who and what it affects",
    ],
    reversed: [
      "Speed can turn determination into avoidable friction when other people need time or context. Give someone affected by the plan a chance to finish their sentence. They may know about a consequence you haven't had time to consider.",
      "a moment when slowing down could make you more effective", "limits",
      "give the people affected enough time or context to respond",
    ],
  },
  "Queen of Swords": {
    imagery: "One hand holds a sword upright while the other extends an open palm. The two gestures put a clear boundary and an invitation to speak in the same picture.",
    upright: [
      "Clear language and firm boundaries can make a difficult exchange fairer for everyone. A direct statement about what you can offer gives the other person something clear to respond to.",
      "stating a boundary clearly and with care", "choice",
      "put the boundary into language that is both clear and fair",
    ],
    reversed: [
      "A sharp reply can protect you in the moment while making an honest conversation harder later. Consider which part of the message you would still want heard after the sting of the exchange has faded.",
      "saying something difficult without making it harsher than necessary", "conflict",
      "choose a way to say the difficult part without adding unnecessary blame",
    ],
  },
  "King of Swords": {
    imagery: "The King faces the viewer directly with a sword in hand. That face-to-face posture invites you to imagine explaining the reasoning behind a decision to someone it affects.",
    upright: [
      "A reasoned decision can hold up under scrutiny when you make the criteria clear. Set out the standard before comparing the options. Someone who disagrees can then show you exactly where their reasoning differs.",
      "a decision you can explain with clear reasons", "choice",
      "share the reasoning and criteria behind the decision",
    ],
    reversed: [
      "Reasoning can become selective when it serves a conclusion you have already chosen. Name one piece of evidence that would make you reconsider. Being able to describe it leaves the question open to a fair hearing.",
      "looking for evidence that could change your mind", "attention",
      "look for one piece of evidence that could change your mind",
    ],
  },
  "Ace of Pentacles": {
    imagery: "A hand offers a single pentacle above a garden path that leads through an arch. The gift is already within reach, and the path suggests somewhere to take it.",
    upright: [
      "A practical opportunity can become more substantial if you take one concrete step to develop it. Look for the first tangible thing you can work with, such as a place to meet, a free afternoon, or material for a sample.",
      "a modest opportunity you can build on", "stability",
      "take one practical step that makes the opportunity easier to develop",
    ],
    reversed: [
      "A promising offer may need workable terms, resources, or timing before you take it on. Ask what it would take to use the offer on an ordinary week. A missing detail may matter as much as the offer itself.",
      "checking whether an opportunity is practical right now", "stability",
      "check which resource or term must be in place for the offer to work",
    ],
  },
  "Two of Pentacles": {
    imagery: "A looping ribbon joins two coins in a juggler's hands as ships rise and fall behind them. Keeping both coins moving calls for a rhythm that can adjust with the waves.",
    upright: [
      "Flexibility can help you juggle commitments while conditions keep changing. Deciding which task can move by a day may help you keep faith with both commitments.",
      "adjusting how you balance everyday commitments", "stability",
      "reorder one commitment to fit the conditions you have today",
    ],
    reversed: [
      "Keeping too many obligations moving can be a signal to set one down, even temporarily. Write down the work of switching between tasks as well as the tasks themselves. That hidden cost may explain the strain.",
      "one commitment you could pause to make room for another", "limits",
      "pause one obligation to give another the attention it needs",
    ],
  },
  "Three of Pentacles": {
    imagery: "A worker on a bench turns toward two people beneath a carved arch. Step back from the stonework and you can see a conversation taking place inside the work itself.",
    upright: [
      "A shared project improves when different skills meet clear feedback and a common goal. Ask each person to describe what a finished piece would need to do. Their different answers can improve the design.",
      "working with someone who brings different skills", "support",
      "ask someone with a different skill or perspective to help you test one practical step",
    ],
    reversed: [
      "Unclear roles or expectations can make skilled people work at cross purposes. Two well-made pieces can still fail to fit together. Comparing expectations at the point where the work changes hands can reveal the problem.",
      "a role that needs to be clarified in a shared project", "support",
      "agree on one role or expectation before the group does more work",
    ],
  },
  "Four of Pentacles": {
    imagery: "A seated figure hugs a coin, balances one on a crown, and pins two more underfoot. Holding them all securely leaves little freedom to move.",
    upright: [
      "Protecting what you have can offer stability. Notice what it costs to keep a tight grip. Consider what your reserve is meant to make possible. A clear purpose helps you decide how tightly it needs to be held.",
      "the balance between security and flexibility", "stability",
      "check what you gain and what you give up by holding on tightly",
    ],
    reversed: [
      "A resource you have been protecting may now be more useful if you spend, share, or release it. Think of a tool kept safe on a shelf. Who or what might benefit if it went back into use?",
      "a resource you could afford to loosen your grip on", "change",
      "release or share a small part of a resource you have been guarding",
    ],
  },
  "Five of Pentacles": {
    imagery: "Two travelers pass a lit window in falling snow. The distance between the light and the people outside gives a concrete shape to the difficulty of reaching support.",
    upright: [
      "A difficult stretch can make available support hard to see or hard to ask for. Even finding out whom to ask can take energy. A specific introduction can make an offer of help easier to reach.",
      "reaching for support during a difficult stretch", "limits",
      "name one practical kind of support it would help to ask for",
    ],
    reversed: [
      "Accepting a practical offer can begin to ease a situation you have been carrying alone. Receiving one concrete piece of help can give you enough breathing room to work out what you need next.",
      "a practical offer of help", "support",
      "accept a specific offer of help with something you have been carrying alone",
    ],
  },
  "Six of Pentacles": {
    imagery: "A standing figure offers coins to one outstretched hand while holding scales. Notice who gets to weigh the gift and who has to wait for it.",
    upright: [
      "Giving and receiving can strengthen a relationship when the terms respect both people. A useful offer leaves room for the other person to say what would actually help, including asking for something different.",
      "help that leaves the recipient room to choose", "support",
      "ask what kind of help would let the other person keep a say in the outcome",
    ],
    reversed: [
      "Generosity can create pressure if it comes with an unspoken debt or expectation. Picture the moment the recipient wants to say no. How easy would that be under the terms of the offer?",
      "an unspoken condition attached to help", "conflict",
      "name a condition that may be hiding inside an offer of help",
    ],
  },
  "Seven of Pentacles": {
    imagery: "A gardener rests on a tool beside a plant laden with pentacles. This pause offers a chance to look closely at what the work has actually produced.",
    upright: [
      "Pausing to assess slow progress can help you decide whether to keep tending it. Look at a sign of progress you can actually observe, such as what now takes less effort or survives between sessions.",
      "deciding if a slow investment still deserves your time", "stability",
      "check what the time you invested has produced so far",
    ],
    reversed: [
      "Time already spent can make it hard to recognize when a method needs to change. If you were starting from where you are today, would you choose to spend the next hour the same way?",
      "a method you keep using because you have already invested in it", "choice",
      "compare the cost of the current method with a small trial of a new one",
    ],
  },
  "Eight of Pentacles": {
    imagery: "A craftsperson works on one pentacle with several finished pieces displayed nearby. The row lets you see how many individual attempts stand behind a practiced skill.",
    upright: [
      "Paying close attention to a small part of your practice can improve the whole craft over time. Choose one detail to compare across your next few attempts. It is easier to see improvement when you know where to look.",
      "a skill you could improve through deliberate practice", "effort",
      "practice one part of the skill and pay attention to what improves",
    ],
    reversed: [
      "Repetition can become mechanical when you lose sight of the skill you meant to develop. A fresh example or a second pair of eyes can show what your usual routine keeps letting you overlook.",
      "a routine that needs a clearer purpose", "effort",
      "choose a concrete skill to develop the next time you repeat the routine",
    ],
  },
  "Nine of Pentacles": {
    imagery: "A figure in a vineyard carries a hooded bird on a gloved hand. Both the thriving vines and the quiet handling of the bird suggest care practiced over time.",
    upright: [
      "Enjoying the independence you have earned can help you recognize what made it possible. Take time to use something your earlier work made possible. Enjoying it can give that work a meaning beyond accumulation.",
      "enjoying the results of your own effort", "stability",
      "make time to enjoy something your own effort made possible",
    ],
    reversed: [
      "The push to appear self-sufficient can obscure the support or rest that would make life more sustainable. Consider a task you always do alone. Sharing it once may show you a form of independence with more room for rest.",
      "the pressure to prove you can manage everything yourself", "support",
      "let someone share a task you have been managing alone",
    ],
  },
  "Ten of Pentacles": {
    imagery: "An elder, a child, adults, and dogs share the space around an archway. The scene widens the idea of resources to include what passes between generations in daily life.",
    upright: [
      "Long-term security can come from the knowledge, resources, and care people pass to one another. Ask who taught you a practical skill you now take for granted. Passing it along can be part of what you leave behind.",
      "something valuable you have inherited or could pass on", "stability",
      "preserve a skill or resource that could make life easier for someone after you",
    ],
    reversed: [
      "Inherited expectations about success or security may be hard to fit around the life you want. Trace one expectation back to the conditions it was meant for. Your own circumstances may call for a different arrangement.",
      "an inherited expectation about what security should look like", "choice",
      "define security in terms that fit the life you actually want",
    ],
  },
  "Page of Pentacles": {
    imagery: "The Page lifts a pentacle to eye level in an open field. Giving one tangible object that much attention is a good image for the beginning of an apprenticeship.",
    upright: [
      "A specific practice session or modest experiment can make an ambition feel more real. Choose a first exercise whose result you can look at or hold in your hands. It gives your next question somewhere specific to begin.",
      "turning an ambition into a small learning goal", "effort",
      "turn one ambition into a practice session you can put on the calendar",
    ],
    reversed: [
      "A plan can remain abstract if the first task is too large or poorly defined. Describe what you would need on the table for ten minutes of practice. That list can turn a distant plan into a starting point.",
      "giving an unfinished plan a manageable first task", "effort",
      "break the unfinished plan into a task you can start today",
    ],
  },
  "Knight of Pentacles": {
    imagery: "A knight holds a pentacle on a still horse beside furrowed fields. The rows behind them show what a repeated, unhurried effort can leave in the ground.",
    upright: [
      "A steady routine can carry an important commitment through periods when motivation is low. A promise tied to an ordinary habit, like checking in after a weekly errand, can be surprisingly dependable.",
      "a routine that helps you keep a promise", "stability",
      "choose a routine you can keep on a low-energy day",
    ],
    reversed: [
      "A dependable routine can become inertia when it keeps you from trying a needed adjustment. Change one detail and compare the result. A useful adjustment can preserve what you value about the rest of the routine.",
      "a routine you have outgrown", "change",
      "change one part of the routine and see what happens",
    ],
  },
  "Queen of Pentacles": {
    imagery: "The Queen cradles a pentacle in her lap in a garden, with a rabbit near her feet. The careful hold makes tending a resource look like a personal act of care.",
    upright: [
      "Practical care can give you and the people around you a more comfortable place to stand. A prepared meal, a ride, or an uncluttered place to work can answer a need someone has found hard to put into words.",
      "a tangible act of care that makes daily life easier", "support",
      "do one tangible thing that would make daily life easier for someone",
    ],
    reversed: [
      "The work of keeping things running may need to be shared when it crowds out your own basic needs. Name the planning behind one household task along with the task itself. Both parts take time that someone can help carry.",
      "sharing the practical work of looking after others", "limits",
      "ask someone to share one task that has been crowding out your own needs",
    ],
  },
  "King of Pentacles": {
    imagery: "Vines surround the King's throne and a castle rises behind it. The cultivated ground beside the stone walls brings the ongoing work of maintaining security into view.",
    upright: [
      "Resources built over time can support others when you manage them with a long view. Look for something you can put into circulation, such as experience, equipment, or a dependable meeting place. Its usefulness can extend beyond its owner.",
      "using something you have built to support a lasting goal", "stability",
      "put one resource you already have behind a goal that will last",
    ],
    reversed: [
      "Preserving comfort or status can become costly if it leaves you unwilling to make a necessary change. Ask what the current arrangement costs to maintain in time and attention. Those costs belong beside its comforts when you weigh a change.",
      "a form of security that may be keeping you stuck", "change",
      "see what a small change would cost before ruling it out to protect your comfort",
    ],
  },
};

export function getCardInterpretation(card) {
  const orientation = card.reversed ? "reversed" : "upright";
  const entry = CARD_MEANINGS[card.name];
  const [meaning, theme, thread, nextStep] = entry[orientation];
  return { meaning, theme, thread, nextStep, imagery: entry.imagery };
}
