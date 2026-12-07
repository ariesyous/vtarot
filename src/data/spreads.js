import { getCombinedReading, getDailyReading, getSituationReading, getTwoPathsReading } from "./combinedReading.js";

export const spreads = [
  {
    id: "timeline",
    name: "Past, present, future",
    description: "A three-card reading for your past, present, and future.",
    read: getCombinedReading,
    positions: [
      {
        label: "Past",
        interpret: theme => `Think of an earlier experience with ${theme}. What did it teach you to expect, and does that expectation still fit?`,
      },
      {
        label: "Present",
        interpret: theme => `Look for ${theme} in a decision or conversation you are having now. Which detail of that moment does the card bring into focus?`,
      },
      {
        label: "Future",
        interpret: theme => `Imagine encountering ${theme} a little further down your current path. What could you do now to shape how that plays out?`,
      },
    ],
  },
  {
    id: "daily",
    name: "Daily card",
    description: "One card to carry into your day and revisit this evening.",
    read: getDailyReading,
    positions: [
      {
        label: "Today's focus",
        interpret: theme => `Think about ${theme} as you go through the day. Where do you first recognize it in a conversation, a task, or a quiet moment?`,
      },
    ],
  },
  {
    id: "situation",
    name: "Situation, challenge, advice",
    description: "Bring a situation to mind. Explore what makes it difficult and how you might respond.",
    read: getSituationReading,
    positions: [
      {
        label: "Situation",
        interpret: theme => `Think about ${theme} as you describe a recent event at the heart of the situation. Which part of your description now stands out?`,
      },
      {
        label: "Challenge",
        interpret: theme => `Explore the difficult side of ${theme}. Where do you feel its cost in time, energy, or a conversation you have been putting off?`,
      },
      {
        label: "Advice",
        interpret: theme => `Consider ${theme} as one way to meet the challenge. What could you do differently the next time the situation comes up?`,
      },
    ],
  },
  {
    id: "two-paths",
    name: "Two paths",
    description: "Give two options a name in your mind, one for Path A and one for Path B. Explore what each asks of you.",
    read: getTwoPathsReading,
    positions: [
      {
        label: "The choice",
        interpret: theme => `Consider ${theme} before comparing your options. What does it tell you about why the decision matters now?`,
      },
      {
        label: "Path A",
        interpret: theme => `Imagine an ordinary week with your first option. How might ${theme} affect what it feels like to live with that choice?`,
      },
      {
        label: "Path B",
        interpret: theme => `Picture an ordinary week living with the second option. Where might you encounter ${theme}, and how would you respond?`,
      },
      {
        label: "Priority",
        interpret: theme => `Use ${theme} to name something you want to protect whichever path you take. What would keeping it look like in practice?`,
      },
      {
        label: "Next step",
        interpret: theme => `Let ${theme} suggest something small enough to try before committing. What could you learn from the result?`,
      },
    ],
  },
];
