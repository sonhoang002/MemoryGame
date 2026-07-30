import { useState } from "react";
import ImageConnectionApi from "./ImageConnectionApi";
import { pokemonAPIList } from "./RequiredAPI";

export default function GameContainer({ addScore, resetScore }) {
  const [checkList, setCheckList] = useState([]);
  const [divList, setDivList] = useState(pokemonAPIList);

  function shuffleArray(array) {
    const shuffledArray = [...array];

    for (let i = shuffledArray.length - 1; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1));
      [shuffledArray[i], shuffledArray[j]] = [
        shuffledArray[j],
        shuffledArray[i],
      ];
    }

    return shuffledArray;
  }

  function checkScore(clickedId) {
    if (checkList.includes(clickedId)) {
      resetScore();
      setCheckList([]);
    } else {
      addScore();
      setCheckList((currentList) => [...currentList, clickedId]);
    }

    setDivList((currentList) => shuffleArray(currentList));
  }

  return (
    <div className="gameContainer">
      {divList.map((divComponent) => (
        <div
          className="gameCard"
          key={divComponent.id}
          style={{ backgroundColor: divComponent.backgroundColor }}
          onClick={() => checkScore(divComponent.id)}
        >
          <ImageConnectionApi id={divComponent.id}></ImageConnectionApi>
        </div>
      ))}
    </div>
  );
}
