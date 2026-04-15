//App.jsx
//Importing all necessities
import { useState } from "react";
import PlayerThrow from "./PlayerThrow";
import ComputerThrow from "./ComputerThrow";
import ResultDisplay from "./ResultDisplay";
import ScoreDisplay from "./ScoreBoard";
import "./App.css";

const choices = ["rock", "paper", "scissors"];

function App() {
  //Storage for all the necessary values
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState("");
  const [isShuffling, setIsShuffling] = useState(false);
  const [scores, setScores] = useState({ player: 0, computer: 0 });

  //Once the player made a choice, set player choice accordingly and starts ComputerThrow's shuffling
  const handlePlayerThrow = (choice) => {
    setPlayerChoice(choice);
    setIsShuffling(true);

    /* Does ComputerThrow's suffling animation for 1.5 seconds, then locks in computer's choice, 
    sets isShuffling to false to make the animation stop, and calls determineWinner with player and computer's choices.
    */
    setTimeout(() => {
      const comp = choices[Math.floor(Math.random() * 3)];
      setComputerChoice(comp);
      setIsShuffling(false);
      setResult(determineWinner(choice, comp));
    }, 1500);
  };

  //Determines the winner. 
  const determineWinner = (p, c) => {
    if (p === c) return "It's a tie!"; //Returns tie if both params are the same
    /* If the player chose rock against scissors, paper against rock, or scissors against paper,
    return win message, and add 1 to player's previous score.
    Otherwise, retuns a 'computer wins' message, and adds 1 to the computer's previous score.
    */
    if (
      (p === "rock" && c === "scissors") ||
      (p === "paper" && c === "rock") ||
      (p === "scissors" && c === "paper")
    ) {
      setScores(prev => ({ ...prev, player: prev.player + 1 }));
      return "You win!";
    }
    setScores(prev => ({ ...prev, computer: prev.computer + 1 }));
    return "Computer wins!";
  };

  /* Returns a div with PlayerThrow, ComputerThrow, ResultDisplay, and ScoreDisplay.
    PlayerThrow calls handlePlayerThrow upon being selected.
  */
  return (
    <div className="app">
      <h1>Rock Paper Scissors</h1>

      <PlayerThrow onSelect={handlePlayerThrow} />

      <ComputerThrow
        choice={computerChoice}
        isShuffling={isShuffling}
      />

      <ResultDisplay result={result} />
      <ScoreDisplay scores={scores} />
    </div>
  );
}

export default App
