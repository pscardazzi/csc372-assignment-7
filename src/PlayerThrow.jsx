//PlayerThrow.jsx
//Display and handle the player's options
function PlayerThrow({ onSelect }) {
    //returns a div with the three images, calling onSelect when they are clicked
  return (
    <div className="player-throw">
      <h3>Choose your hand:</h3>
      <img src="/images/rock.PNG" alt="rock" onClick={() => onSelect("rock")} />
      <img src="/images/paper.PNG" alt="paper" onClick={() => onSelect("paper")} />
      <img src="/images/scissors.PNG" alt="scissors" onClick={() => onSelect("scissors")} />
    </div>
  );
}

export default PlayerThrow