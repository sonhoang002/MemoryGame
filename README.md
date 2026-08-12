# Pokémon Memory Game

A React memory game that tests how long you can keep choosing a different Pokémon. After every selection, the cards shuffle—clicking the same Pokémon twice resets the current score.

## How to play

1. Select any Pokémon card to earn a point.
2. Remember every Pokémon you have already selected.
3. Choose a different card after the board shuffles.
4. Keep going for as long as possible. Selecting a duplicate resets the current score, while the best score is preserved.

## Features

- Ten Pokémon cards loaded from [PokéAPI](https://pokeapi.co/)
- Fisher–Yates shuffle after every selection
- Current-score and best-score tracking
- Pokémon response caching with `localStorage`
- Responsive card layout with a themed background

## Built with

- React 19
- Vite
- PokéAPI
- CSS

## Getting started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm

### Installation

```bash
git clone git@github.com:sonhoang002/MemoryGame.git
cd MemoryGame
npm install
npm run dev
```

Open the local URL shown by Vite in your browser. An internet connection is required the first time each Pokémon image is loaded; afterward, the API responses are read from browser storage.

## Available scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## Project structure

```text
src/
├── Components/
│   ├── GameContainer.jsx
│   ├── ImageConnectionApi.jsx
│   ├── RequiredAPI.jsx
│   └── ScoreBoard.jsx
├── assets/
├── App.jsx
├── index.css
└── main.jsx
```
