import React from "react";
import Card from "./Card";
import "./Spread.css";

function Spread({ spread, cards, onReveal, firstCardRef }) {
  const { name, positions } = spread;
  return (
    <ol className="spread" data-count={positions.length} role="list" aria-label={`${name} spread`}>
      {positions.map((position, index) => (
        <Card
          key={position.label}
          position={position.label}
          card={cards[index]}
          onReveal={onReveal}
          buttonRef={index === 0 ? firstCardRef : undefined}
        />
      ))}
    </ol>
  );
}

export default Spread;
