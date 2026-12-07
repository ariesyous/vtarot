import React from "react";
import "./Controls.css";

const countNames = { 1: "one", 3: "three", 5: "five" };

function Controls({ hasCards, cardCount, drawButtonRef, onDraw, onRevealAll, onReset }) {
  return (
    <div className="controls">
      {hasCards ? (
        <>
          <p className="reading-instruction">
            {cardCount === 1 ? "Turn the card over when you’re ready." : "Choose a card to turn it over."}
          </p>
          <button className="btn btn-primary" type="button" onClick={onRevealAll}>
            {cardCount === 1 ? "Reveal card" : "Reveal all"}
          </button>
          <button className="btn btn-text" type="button" onClick={onReset}>
            Start over
          </button>
        </>
      ) : (
        <button className="btn btn-primary" type="button" ref={drawButtonRef} onClick={onDraw}>
          Draw {countNames[cardCount] ?? cardCount} {cardCount === 1 ? "card" : "cards"}
        </button>
      )}
    </div>
  );
}

export default Controls;
