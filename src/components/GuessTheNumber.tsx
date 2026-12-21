import { useRef, useState } from "react";
import Button from "./shared/Button";
import Heading from "./shared/Heading";
import { guessTheNumberFeedback } from "../utils/const";

const generateRandomNum = () => Math.floor(Math.random() * 100 + 1);

export default function GuessTheNumber() {
  const [data, setData] = useState<string>("");
  const [randomNumber, setRandomNumber] = useState(generateRandomNum);
  const [feedback, setFeedback] = useState<string>("");
  const attemptRef = useRef<number>(0);
  const handleGuesstheNumber = () => {
    const guessNum = Number(data);
    if (
      data.trim() === "" ||
      !Number.isFinite(guessNum) ||
      guessNum < 1 ||
      guessNum > 100
    ) {
      setFeedback(guessTheNumberFeedback.invalid);
      return;
    }
    const attempt = ++attemptRef.current;
    if (guessNum > randomNumber) {
      setFeedback(guessTheNumberFeedback.greater);
    } else if (guessNum < randomNumber) {
      setFeedback(guessTheNumberFeedback.lesser);
    } else {
      setFeedback(guessTheNumberFeedback.correct(attempt));
    }
  };
  const handleResetGame = () => {
    setRandomNumber(generateRandomNum);
    setData("");
    setFeedback("");
    attemptRef.current = 0;
  };
  return (
    <div>
      <Heading title="Guess the Number" />
      <div className="w-1/2 flex flex-col items-center justify-center gap-y-3 relative left-80">
        <input
          type="number"
          className="w-2/3 border border-gray-300 rounded px-3 py-1.5"
          placeholder="Enter a number between 1 and 100"
          value={data}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setData(e.target.value)
          }
        />
        <div className="flex flex-row gap-4">
          <Button title="Check Guess" onClick={handleGuesstheNumber} />
          <Button title="Reset Game" onClick={handleResetGame} />
        </div>
        {feedback.length > 0 && <p>{feedback}</p>}
      </div>
    </div>
  );
}
