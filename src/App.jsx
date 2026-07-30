import { useState } from "react";
import GameContainer from "./Components/GameContainer";
import ScoreBoard from "./Components/ScoreBoard";
import backgroundImage from "./assets/wp10765765-pokemon-season-1-wallpapers.jpg";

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
    <div
      className="app"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        width: "100vw",
        height: "100vh",
      }}
    >
      <ScoreBoard className="scoreBoard" score={score} bestScore={bestScore} />
      <GameContainer addScore={addScore} resetScore={resetScore} />
    </div>
  );
}

export default App;
