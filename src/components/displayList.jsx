import { useState } from "react";

export default function DisplayList({ list }) {
  if (list.length === 0) {
    return <h1>No characters found! The array is empty.</h1>;
  }
  const dragonballList = list;

  return (
    <div>
      {dragonballList.map((item) => {
        return (
          <div className="character-cards" key>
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
