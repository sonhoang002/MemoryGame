export default function ScoreBoard({ score, bestScore }) {
  // let bestScore = 0;

  // bestScore = bestScore < score ? score : bestScore;
  return (
    <div className="scoreBoard">
      <div className="scoreDiv">Score: {score}</div>
      <div className="bestScoreDiv">Best Score: {bestScore}</div>
    </div>
  );
}
