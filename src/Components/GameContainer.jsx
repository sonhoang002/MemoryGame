import { useState } from "react";

export default function GameContainer({ addScore, resetScore }) {
  const [checkList, setCheckList] = useState([]);

  function checkScore(clickedPic) {
    const clickedId = clickedPic.id;

    if (checkList.includes(clickedId)) {
      resetScore();
      setCheckList([]);
    } else {
      addScore();
      setCheckList((currentList) => [...currentList, clickedId]);
    }
  }

  return (
    <div>
      <div id="firstDiv" onClick={(e) => checkScore(e.currentTarget)}>
        1
      </div>
      <div id="secondDiv" onClick={(e) => checkScore(e.currentTarget)}>
        2
      </div>
      <div id="thirdDiv" onClick={(e) => checkScore(e.currentTarget)}>
        3
      </div>
      <div id="fourthDiv" onClick={(e) => checkScore(e.currentTarget)}>
        4
      </div>
    </div>
  );
}
