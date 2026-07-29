import { useState } from "react";
import GameContainer from "./Components/GameContainer";
import ScoreBoard from "./Components/ScoreBoard";
import ImageConnectionApi from "./Components/ImageConnectionApi";

function App() {
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);

  function addScore() {
    setScore((currentScore) => {
      const newScore = currentScore + 1;

      setBestScore((currentBest) =>
        newScore > currentBest ? newScore : currentBest
      );

      return newScore;
    });
  }

  function resetScore() {
    setScore(0);
  }

  return (
    <div>
      <ScoreBoard score={score} bestScore={bestScore} />
      <GameContainer addScore={addScore} resetScore={resetScore} />
      <ImageConnectionApi></ImageConnectionApi>
    </div>
  );
}

export default App;
