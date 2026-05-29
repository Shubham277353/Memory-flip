import { useEffect, useState } from "react";
import "../style/displayList.css";

export default function DisplayList({ list }) {
  const [charList, setCharList] = useState([...list]);
  const [selectedChars, setSelectedChars] = useState([]);
  const [score, setScore] = useState(0);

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
    shuffle();
  }, []);

  function handleDuplicate() {
    setScore(0);
    setSelectedChars([]);
  }

  function handleClick(selectedId) {
    if (selectedChars.includes(selectedId)) {
      handleDuplicate();
    } else {
      setScore(score + 1);
      const newSelectedChar = [...selectedChars, selectedId];
      setSelectedChars(newSelectedChar);
      shuffle();
      console.log(selectedChars);
    }
  }

  return (
    <div className="main-container">
      <header>
        <h1>DBZ Memory Card Game</h1>
        <h1>Score: {score}</h1>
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
  );
}
