# DBZ Memory Card Game

A memory card game built with React using Dragon Ball Z characters.

The goal is simple: click on a character only once. After every click, the cards shuffle. If you click the same character twice, the game ends.

## Live Demo

[Live Demo](https://dbz-memory-game-shubham.vercel.app/)

## How to Play

* Click a character card to score a point.
* After each click, all cards shuffle.
* Keep selecting characters you haven't clicked before.
* Clicking the same character twice ends the game.

## Features

* Fetches character data from the Dragon Ball API
* Cards shuffle after every click
* Tracks current score and high score
* High score is saved using LocalStorage
* Loading state while data is being fetched
* Responsive design for mobile and desktop

## What I Learned

### Fisher-Yates Shuffle

I used the Fisher-Yates algorithm to shuffle the cards randomly after every click.

### React State Management

This project helped me practice working with state and updating arrays without mutating them directly.

### useEffect

I used `useEffect` for fetching data from the API and handling side effects.

## Built With

* React
* JavaScript
* CSS
* Vite
* Dragon Ball API
* LocalStorage

## Installation

Clone the repository:

```bash
git clone https://github.com/Shubham277353/dbz-memory-game.git
```

Move into the project folder:

```bash
cd memory-game
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local server shown in the terminal.

## Future Improvements

* Add difficulty levels
* Add more characters
* Add sound effects
* Add animations

## License

This project was created as part of The Odin Project.
