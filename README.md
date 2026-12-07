# Lumina Tarot

A beautiful, minimal frontend-only tarot web application built with React and Vite. Designed to be lightweight and statically deployable to GitHub Pages.

## Features
- Full 78-card Tarot Deck (Major and Minor Arcana)
- Four spreads to choose from
  - Past, present, future (three cards)
  - Daily card (one card)
  - Situation, challenge, advice (three cards)
  - Two paths (five cards)
- Keyboard-accessible reveals, one card at a time or all at once
- Support for reversed cards
- Expandable meanings as each card turns over, with artwork notes, position-specific interpretations, and practical next steps
- A combined reading and reflection for the selected spread, including connections between cards that share a suit or Major Arcana when a pattern emerges
- Responsive layout and reduced-motion support

## Project Structure
- `src/components/Card.jsx`: Face-down/face-up card component with 3D flip animation.
- `src/components/Spread.jsx` lays out the selected spread.
- `src/components/Controls.jsx`: Draw, reveal all, and start over.
- `src/data/deck.js`: Data generation for the 78 tarot cards.
- `src/data/meanings.js` holds each card's artwork notes, upright and reversed meanings, themes, and suggested actions.
- `src/data/spreads.js` defines each draw, its positions, and how to read each position.
- `src/data/combinedReading.js` connects the cards in each spread and identifies recurring suits or Major Arcana.
- `src/App.jsx`: Shuffle, reading state, and the completed reading.

## Setup and Development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start development server:
   ```bash
   npm run dev
   ```

## Deployment to GitHub Pages
1. Build the project:
   ```bash
   npm run build
   ```
2. The output will be in the `dist` folder.
3. You can use the `gh-pages` package to deploy:
   ```bash
   npx gh-pages -d dist
   ```
   Or simply push the project to GitHub and configure GitHub Actions / Pages to serve from the `dist` folder or root based on your repository setup. (The `vite.config.js` is already set to use relative paths).
