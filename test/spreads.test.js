import assert from "node:assert/strict";
import test from "node:test";
import { getReadingPattern } from "../src/data/combinedReading.js";
import { deck } from "../src/data/deck.js";
import { getCardInterpretation } from "../src/data/meanings.js";
import { spreads } from "../src/data/spreads.js";

const card = name => deck.find(entry => entry.name === name);
const spread = id => spreads.find(entry => entry.id === id);

test("every card has its own artwork note and guidance for either orientation", () => {
  const artwork = new Set();
  for (const entry of deck) {
    const upright = getCardInterpretation(entry);
    const reversed = getCardInterpretation({ ...entry, reversed: true });
    assert.ok(upright.imagery.trim(), entry.name);
    assert.equal(upright.imagery, reversed.imagery);
    assert.notEqual(upright.meaning, reversed.meaning);
    assert.notEqual(upright.nextStep, reversed.nextStep);
    artwork.add(upright.imagery);
  }
  assert.equal(artwork.size, deck.length);
});

test("the daily reading takes its focus and reflection from its only card", () => {
  const daily = spread("daily");
  const entry = { ...card("The Star"), reversed: true };
  const { theme, nextStep } = getCardInterpretation(entry);
  const { interpretation, reflection } = daily.read([entry]);
  assert.ok(interpretation.includes(theme));
  assert.ok(reflection.includes(nextStep));
  assert.ok(daily.positions[0].interpret(theme).includes(theme));
});

test("the two three-card spreads give the same draw different roles and readings", () => {
  const cards = [card("The Tower"), card("Two of Cups"), card("Eight of Pentacles")];
  const timeline = spread("timeline");
  const situation = spread("situation");
  const reading = situation.read(cards);
  const [start, challenge, advice] = cards.map(getCardInterpretation);
  assert.ok(reading.interpretation.includes(start.theme));
  assert.ok(reading.interpretation.includes(challenge.theme));
  assert.ok(reading.interpretation.includes(advice.nextStep));
  assert.notEqual(reading.interpretation, timeline.read(cards).interpretation);
  assert.notEqual(situation.positions[1].interpret(challenge.theme), timeline.positions[1].interpret(challenge.theme));
});

test("the five-card choice keeps both paths, the priority, and the next step distinct", () => {
  const twoPaths = spread("two-paths");
  const cards = [card("Justice"), card("The Hermit"), card("The Sun"), card("Strength"), card("The Fool")];
  const [choice, first, second, priority, step] = cards.map(getCardInterpretation);
  const { interpretation, reflection } = twoPaths.read(cards);
  const swapped = twoPaths.read([cards[0], cards[2], cards[1], cards[3], cards[4]]);
  assert.ok(interpretation.includes(choice.theme));
  assert.ok(interpretation.includes(first.theme) && interpretation.includes(second.theme));
  assert.ok(interpretation.indexOf(first.theme) < interpretation.indexOf(second.theme));
  assert.ok(swapped.interpretation.indexOf(second.theme) < swapped.interpretation.indexOf(first.theme));
  assert.ok(interpretation.includes(priority.theme));
  assert.ok(reflection.includes(priority.nextStep));
  assert.ok(interpretation.includes(step.nextStep));
});

test("reversing any position changes both its guidance and the spread interpretation", () => {
  for (const layout of spreads) {
    const cards = deck.slice(0, layout.positions.length);
    const upright = layout.read(cards);
    for (const [index, position] of layout.positions.entries()) {
      const flipped = cards.map((entry, i) => i === index ? { ...entry, reversed: true } : entry);
      const label = `${layout.name}, ${position.label}`;
      assert.notEqual(layout.read(flipped).interpretation, upright.interpretation, label);
      const uprightTheme = getCardInterpretation(cards[index]).theme;
      const reversedTheme = getCardInterpretation(flipped[index]).theme;
      assert.notEqual(position.interpret(uprightTheme), position.interpret(reversedTheme), label);
    }
  }
});

test("a pattern names the linked positions only when a family has a clear recurrence", () => {
  const timeline = spread("timeline").positions;
  const cups = [card("Two of Cups"), card("The Star"), card("Ace of Cups")];
  assert.match(getReadingPattern(cups, timeline), /suit of Cups links Past and Future/);
  assert.match(getReadingPattern([card("Strength"), ...cups.slice(1)], timeline), /Major Arcana cards link Past and Present/);
  assert.equal(getReadingPattern([card("Justice")], spread("daily").positions), null);
  assert.equal(getReadingPattern([card("Justice"), card("Two of Cups"), card("Ace of Wands")], timeline), null);
  const tie = [...cups, card("The Sun"), card("Ace of Wands")];
  assert.equal(getReadingPattern(tie, spread("two-paths").positions), null);
});
