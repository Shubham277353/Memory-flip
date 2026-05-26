import { useEffect, useState } from "react";

export default function DisplayList({ list }) {
  const [charList, setCharList] = useState([...list]);

  useEffect(() => {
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
    shuffle();
  },[]);



  return (
    <div>
      {charList.map((item) => {
        return (
          <div className="character-cards" key={item.id}>
            <img
              src={`${item.image}`}
              alt="dragon ball cartoon characte images."
            />
          </div>
        );
      })}
    </div>
  );
}
