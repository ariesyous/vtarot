import React from "react";
import { getCardInterpretation } from "../data/meanings";
import { getReadingPattern } from "../data/combinedReading";

function CardMeaning({ card, position }) {
  const { meaning, imagery, theme, nextStep } = getCardInterpretation(card);

  return (
    <details className="card-meaning">
      <summary>
        <span className="meaning-label">
          {position.label} <span className="meaning-orientation">· {card.reversed ? "Reversed" : "Upright"}</span>
        </span>
        <span className="meaning-name">{card.name}</span>
      </summary>
      <div className="meaning-content">
        <p className="card-family">
          {card.type === "major" ? `Major Arcana · Card ${card.value}` : `Minor Arcana · ${card.suit}`}
        </p>
        <p>{meaning}</p>
        <figure className="artwork-note">
          <img src={card.image} alt="" loading="lazy" className={card.reversed ? "card-artwork-reversed" : undefined} />
          <figcaption><strong>In the artwork</strong>{imagery}</figcaption>
        </figure>
        <dl>
          <dt>In this position</dt>
          <dd>{position.interpret(theme)}</dd>
          <dt>Try this</dt>
          <dd>{`You could ${nextStep}.`}</dd>
        </dl>
      </div>
    </details>
  );
}

function ReadingSummary({ cards, spread, isComplete, headingRef, onStartReading, onChangeSpread }) {
  if (!cards.some(card => card.revealed)) return null;

  const reading = isComplete ? spread.read(cards) : null;
  const pattern = isComplete ? getReadingPattern(cards, spread.positions) : null;
  const DetailsHeading = isComplete ? "h3" : "h2";

  return (
    <section className="reading-summary" aria-labelledby={reading ? "reading-heading" : "card-meanings-heading"}>
      {reading && (
        <>
          <h2 id="reading-heading" ref={headingRef} tabIndex={-1}>Your reading</h2>
          <div className="combined-reading">
            <p>{reading.interpretation}</p>
            {pattern && <p className="reading-pattern"><strong>Across the spread</strong>{pattern}</p>}
            <p className="reading-reflection"><strong>Reflect</strong>{reading.reflection}</p>
          </div>
        </>
      )}

      <div className="reading-details">
        <DetailsHeading className="details-heading" id="card-meanings-heading">
          {spread.positions.length === 1 ? "Card meaning" : "Card meanings"}
        </DetailsHeading>
        {cards.map((card, index) => card.revealed && (
          <CardMeaning key={card.id} card={card} position={spread.positions[index]} />
        ))}
      </div>

      {reading && (
        <div className="controls">
          <button className="btn btn-primary" type="button" onClick={onStartReading}>Start a new reading</button>
          <button className="btn btn-text" type="button" onClick={onChangeSpread}>Change spread</button>
        </div>
      )}
    </section>
  );
}

export default ReadingSummary;
