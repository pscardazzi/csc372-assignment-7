//ResultDisplay.jsx

//returns a div with a heading to say who is the victor (or a tie has occured)
function ResultDisplay({ result }) {
  return (
    <div className="result-display">
      <h2>{result}</h2>
    </div>
  );
}

export default ResultDisplay