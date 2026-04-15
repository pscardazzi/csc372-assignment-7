function ScoreDisplay({ scores }) {
  return (
    <div className="score-display">
      <h2>Score</h2>
      <p>You: {scores.player}</p>
      <p>Computer: {scores.computer}</p>
    </div>
  );
}
export default ScoreDisplay