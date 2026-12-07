import React, { useEffect, useRef, useState } from "react";
import { deck } from "./data/deck";
import { spreads } from "./data/spreads";
import Spread from "./components/Spread";
import Controls from "./components/Controls";
import ReadingSummary from "./components/ReadingSummary";
import "./App.css";

function drawReading(count) {
  const shuffledDeck = [...deck];
  for (let i = shuffledDeck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledDeck[i], shuffledDeck[j]] = [shuffledDeck[j], shuffledDeck[i]];
  }

  return shuffledDeck.slice(0, count).map(card => ({
    ...card,
    reversed: Math.random() < 0.5,
    revealed: false,
  }));
}

function App() {
  const [spread, setSpread] = useState(spreads[0]);
  const [cards, setCards] = useState([]);
  const resetTarget = useRef(null);
  const spreadPicker = useRef(null);
  const drawButton = useRef(null);
  const firstCard = useRef(null);
  const readingHeading = useRef(null);
  const hasCards = cards.length > 0;
  const isComplete = cards.length === spread.positions.length && cards.every(card => card.revealed);

  useEffect(() => {
    if (isComplete) {
      readingHeading.current?.focus();
    } else if (hasCards) {
      firstCard.current?.focus();
    } else if (resetTarget.current) {
      const target = resetTarget.current === "spread" ? spreadPicker : drawButton;
      target.current?.focus();
      resetTarget.current = null;
    }
  }, [hasCards, isComplete]);

  function startReading() {
    setCards(drawReading(spread.positions.length));
  }

  function resetReading(target) {
    resetTarget.current = target;
    setCards([]);
  }

  function revealCard(id) {
    setCards(current => current.map(card =>
      card.id === id && !card.revealed ? { ...card, revealed: true } : card
    ));
  }

  function revealAll() {
    setCards(current => current.map(card =>
      card.revealed ? card : { ...card, revealed: true }
    ));
  }

  return (
    <main className="app">
      <header className="header">
        <h1>Lumina Tarot</h1>
        {hasCards ? (
          <p className="current-spread">{spread.name}</p>
        ) : (
          <div className="spread-picker">
            <label htmlFor="spread-choice">Choose a spread</label>
            <select
              id="spread-choice"
              ref={spreadPicker}
              value={spread.id}
              aria-describedby="spread-description"
              onChange={event => setSpread(spreads.find(option => option.id === event.target.value))}
            >
              {spreads.map(option => (
                <option key={option.id} value={option.id}>
                  {option.name} · {option.positions.length} {option.positions.length === 1 ? "card" : "cards"}
                </option>
              ))}
            </select>
          </div>
        )}
        <p className="spread-description" id="spread-description">{spread.description}</p>
      </header>

      <section className="reading-table" aria-label="Tarot reading">
        <Spread
          spread={spread}
          cards={cards}
          onReveal={revealCard}
          firstCardRef={firstCard}
        />

        {!isComplete && (
          <Controls
            hasCards={hasCards}
            cardCount={spread.positions.length}
            drawButtonRef={drawButton}
            onDraw={startReading}
            onRevealAll={revealAll}
            onReset={() => resetReading("draw")}
          />
        )}
        <ReadingSummary
          cards={cards}
          spread={spread}
          isComplete={isComplete}
          headingRef={readingHeading}
          onStartReading={startReading}
          onChangeSpread={() => resetReading("spread")}
        />
      </section>
    </main>
  );
}

export default App;
