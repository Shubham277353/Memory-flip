import { useEffect, useState } from "react";
import "../style/displayList.css";
import Modal from "./modal";

export default function DisplayList({ list }) {
  const [charList, setCharList] = useState([...list]);
  const [selectedChars, setSelectedChars] = useState([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(() => {
    const savedScore = localStorage.getItem("BESTSCORE");
    return savedScore ? Number(savedScore) : 0;
  });
  const [gameStatus, setGameStatus] = useState("playing");

  function shuffle() {
    // Using fisher-yates shuffle algorithm to shuffle this array.
    let shuffled = [...charList];
    let currentIndex = shuffled.length - 1;
    while (currentIndex >= 0) {
      let randIndex = Math.floor(Math.random() * (currentIndex + 1));
      let temp = shuffled[currentIndex];
      shuffled[currentIndex] = shuffled[randIndex];
      shuffled[randIndex] = temp;
      currentIndex--;
    }
    setCharList(shuffled);
  }

  useEffect(() => {
    if (gameStatus === "playing") {
      shuffle();
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function handleRestart() {
    setScore(0);
    setGameStatus("playing");
    setSelectedChars([]);
    shuffle();
  }

  function setNewBestScore(newScore) {
    if (bestScore < newScore) {
      setBestScore(newScore);
    }
  }

  function handleClick(selectedId) {
    if (selectedChars.includes(selectedId)) {
      setGameStatus("lost");
    } else {
      setScore(score + 1);
      const newSelectedChar = [...selectedChars, selectedId];
      setSelectedChars(newSelectedChar);
      shuffle();
      console.log(selectedChars);
      newSelectedChar.length === 20 ? setGameStatus("won") : null;
    }
  }

  return (
    <>
      {console.log(gameStatus)}
      {gameStatus !== "playing" ? (
        <Modal
          score={score}
          status={gameStatus}
          restart={handleRestart}
          bestScore={setNewBestScore}
        />
      ) : null}
      <div className="main-container">
        <header>
          <h1 className="nav-heading">DBZ Memory Card Game</h1>
          <div className="score-wrapper">
            <span className="score">Score: {score}</span>
            <span className="score best">Best Score: {bestScore}</span>
          </div>
        </header>
        <main>
          <div className="card-container">
            {charList.map((item) => {
              return (
                <div
                  onClick={() => handleClick(item.id)}
                  className="character-card"
                  key={item.id}
                >
                  <img
                    src={`${item.image}`}
                    alt="dragon ball cartoon character images."
                  />
                </div>
              );
            })}
          </div>
        </main>
      </div>
    </>
  );
}
