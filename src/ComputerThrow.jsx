//ComputerThrow.jsx
import { useEffect, useState } from "react";

//setting up a map for the images
const images = {
  rock: "/images/rock.PNG",
  paper: "/images/paper.PNG",
  scissors: "/images/scissors.PNG",
  question: "/images/question-mark.PNG" 
};

//Handles the computer hand throwing.
function ComputerThrow({ choice, isShuffling }) {
//start with question mark image
  const [displayImg, setDisplayImg] = useState(images.question);
//Shuffles the images around every 200 ms with help of the map's keys
  useEffect(() => {
    if (isShuffling) {
      const interval = setInterval(() => {
        const keys = ["rock", "paper", "scissors"];
        const random = keys[Math.floor(Math.random() * keys.length)];
        setDisplayImg(images[random]);
      }, 200);
    //Stops shuffling, then reveals final choice or resets to question mark
      return () => clearInterval(interval);
    } else {
      setDisplayImg(choice ? images[choice] : images.question);
    }
  }, [isShuffling, choice]);
  //gives to App a div with a heading and an img, source chosen by displayImg
  return (
    <div className="computer-throw">
      <h3>Computer:</h3>
      <img src={displayImg} alt="computer choice" />
    </div>
  );
}

export default ComputerThrow