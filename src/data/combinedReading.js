import { getCardInterpretation } from "./meanings.js";

const THREADS = {
  change: "adapting to change",
  choice: "making a clear choice",
  effort: "where you put your energy",
  attention: "paying closer attention",
  support: "finding and offering support",
  limits: "personal limits",
  stability: "building something sustainable",
  conflict: "handling tension",
};

const PAST_CONNECTIONS = {
  change: {
    choice: (past, present) => `Looking back at ${past} can clarify what you want now. Consider ${present} in light of what that experience taught you.`,
    stability: (past, present) => `Look at what ${past} taught you about what holds up under pressure. That may help you decide what you want from ${present} now.`,
  },
  conflict: {
    choice: (past, present) => `An earlier experience with ${past} may explain why some options feel easier to consider than others. Keep that in mind as you think about ${present}.`,
    support: (past, present) => `What you learned from ${past} can affect how much trust you bring to ${present}. Give yourself room to see what has changed between then and now.`,
  },
  effort: {
    attention: (past, present) => `Take a cue from what happened when you put energy into ${past}. It may help you notice what has been easy to miss about ${present}.`,
    limits: (past, present) => `Look at what it took to follow through on ${past}. That experience can help you decide how much room you have for ${present} now.`,
  },
  limits: {
    attention: (past, present) => `What you learned about ${past} can help you give ${present} some attention today, at a pace that works for you.`,
    effort: (past, present) => `Let what you learned about ${past} set the pace as you consider ${present}. A first step can be sized to the energy you actually have.`,
  },
  support: {
    choice: (past, present) => `Think back to what ${past} helped you see. You can bring that perspective to ${present} and decide what needs to be said now.`,
    limits: (past, present) => `Think about what ${past} involved on both sides. It can help you recognize where ${present} is asking for a clearer boundary or a fairer share today.`,
  },
};

const FUTURE_CONNECTIONS = {
  attention: {
    effort: "A short experiment can show whether what you are noticing deserves more time.",
    limits: "Giving that insight room may mean doing less somewhere else.",
  },
  change: {
    stability: "Look for one practical thing you can rely on while the bigger picture is still shifting.",
    support: "Another person may see options that are hard to spot in the middle of a change.",
  },
  choice: {
    attention: "A closer look may reveal a detail that changes which option makes sense.",
    effort: "Once the choice is clearer, use what you know to make one concrete move.",
    limits: "What you can realistically take on belongs in the decision.",
    support: "A conversation can help you test whether the answer you have in mind fits what you need.",
  },
  conflict: {
    attention: "Make room to notice what the disagreement is bringing up before you respond.",
    limits: "Choose how much of the tension is yours to resolve.",
    support: "Consider what makes it possible for the people involved to work together again.",
  },
  effort: {
    attention: "Take a moment to see what your effort has changed before deciding where to put more of it.",
    stability: "Use the momentum to set up something you can sustain on an ordinary day.",
  },
  limits: {
    change: "A modest adjustment can keep an old demand from taking over again.",
    support: "Some of the pressure may ease when the work is shared more explicitly.",
  },
  stability: {
    change: "The structure you already have may give you enough footing to try a limited change.",
  },
  support: {
    attention: "Notice how people are responding before you decide what the situation needs from you.",
    limits: "Protect the time or energy that makes it possible to keep showing up.",
  },
};

function connectPastToPresent(past, present) {
  if (past.thread === present.thread) {
    return `Both the past and present touch on ${THREADS[present.thread]}. Consider how your experience of ${past.theme} informs the way you approach ${present.theme} now.`;
  }

  const connect = PAST_CONNECTIONS[past.thread]?.[present.thread];
  if (connect) return connect(past.theme, present.theme);

  return `Think back to ${past.theme}. Consider what that experience brings into focus about ${present.theme} today.`;
}

export function getCombinedReading(cards) {
  const [past, present, future] = cards.map(getCardInterpretation);
  const carryover = connectPastToPresent(past, present);
  const nextConnection = present.thread === future.thread
    ? `There is a chance to put what you are learning about ${THREADS[present.thread]} into practice.`
    : FUTURE_CONNECTIONS[present.thread]?.[future.thread];
  const nextStep = `You could ${future.nextStep}.`;
  const interpretation = [carryover, nextConnection, nextStep].filter(Boolean).join(" ");
  const reflection = `How could ${future.theme} change the way you see ${present.theme}?`;

  return { interpretation, reflection };
}

const DAILY_LENSES = {
  change: "Revisit one ordinary part of your routine later today and see what has shifted since morning.",
  choice: "Pay attention to a small decision you usually make on autopilot. Give yourself a moment to hear your reasons.",
  effort: "Notice which part of a task gets your best energy today and what helps you begin.",
  attention: "Spend a little longer with a moment you would usually hurry through. See which detail stays with you.",
  support: "During one exchange today, notice who offers help, who receives it, and how that feels.",
  limits: "Catch the moment just before you agree to something. Give your available time and energy a say.",
  stability: "Notice a small thing you rely on today and the work that keeps it dependable.",
  conflict: "If a difference of opinion comes up, give each person time to describe what is at stake for them.",
};

export function getDailyReading([card]) {
  const focus = getCardInterpretation(card);
  return {
    interpretation: `Your focus today is ${focus.theme}. ${DAILY_LENSES[focus.thread]}`,
    reflection: `What might change if you made time to ${focus.nextStep}?`,
  };
}

export function getSituationReading(cards) {
  const [situation, challenge, advice] = cards.map(getCardInterpretation);
  const obstacle = situation.thread === challenge.thread
    ? `The challenge brings up another side of ${THREADS[situation.thread]} through ${challenge.theme}.`
    : `Consider where ${challenge.theme} makes that situation harder to navigate.`;
  return {
    interpretation: `Start by considering ${situation.theme}. ${obstacle} One way to meet the challenge is to ${advice.nextStep}.`,
    reflection: `How might ${advice.theme} help you work through ${challenge.theme}?`,
  };
}

export function getTwoPathsReading(cards) {
  const [choice, pathA, pathB, priority, step] = cards.map(getCardInterpretation);
  const overlap = pathA.thread === pathB.thread
    ? ` Both paths bring up ${THREADS[pathA.thread]}, even if it takes a different form on each.`
    : "";
  return {
    interpretation: `Start by thinking about ${choice.theme}. On Path A, pay attention to ${pathA.theme}. On Path B, consider ${pathB.theme}.${overlap} Weigh both options in light of ${priority.theme}. Before you commit, you could ${step.nextStep}.`,
    reflection: `On which path would it be easier to ${priority.nextStep}, and why?`,
  };
}

const FAMILY_LENSES = {
  "Major Arcana": "Read those positions as turning points. Which part of this experience might still matter to you a year from now?",
  Wands: "Trace where an idea gathers energy and where someone has to put that energy to work.",
  Cups: "Follow the feelings between those positions. Notice who expresses a need and who has room to respond.",
  Swords: "Look for a thought that carries from one position to the next. What happens to it when someone puts it into words?",
  Pentacles: "Read those positions in practical terms. Look for what changes hands or takes time, care, or resources to sustain.",
};

export function getReadingPattern(cards, positions) {
  const groups = {};
  cards.forEach((card, index) => {
    const family = card.suit ?? "Major Arcana";
    (groups[family] ??= []).push(positions[index].label);
  });

  const [family, runnerUp] = Object.keys(groups).sort((a, b) => groups[b].length - groups[a].length);
  const places = groups[family];
  if (!places || places.length < 2 || places.length === groups[runnerUp]?.length) return null;

  const link = family === "Major Arcana" ? "Major Arcana cards link" : `The suit of ${family} links`;
  return `${link} ${new Intl.ListFormat("en").format(places)}. ${FAMILY_LENSES[family]}`;
}
