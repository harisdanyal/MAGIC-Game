import React, { useState } from "react";
import "./index.css";

export default function NumberTrickApp() {
  const [guessedNumber, setGuessedNumber] = useState("");
  const [multiply, setMultiply] = useState(3);
  const [add, setAdd] = useState(50);
  const [divide, setDivide] = useState(3);
  const [showNumber, setShowNumber] = useState(false);
  const [result, setResult] = useState(null);

  const handleCalculate = () => {
    const num = Number(guessedNumber);
    if (!num || num < 1 || num > 100) {
      alert("Please enter a valid number between 1 and 100!");
      return;
    }
    const final = ((num * multiply + add) / divide) - num;
    setResult(final.toFixed(2));
  };

  const handleReset = () => {
    setGuessedNumber("");
    setResult(null);
  };

  const handleRandom = () => {
    const randomNum = Math.floor(Math.random() * 100) + 1;
    setGuessedNumber(randomNum);
    setResult(null);
  };

  return (
    <div className="app-container">
      <h1 className="title">🎩 Magic Number Trick</h1>
      <p className="subtitle">Follow the steps and be amazed!</p>

      <div className="input-group">
        <label>Your Secret Number (1–100)</label>
        <input
          type={showNumber ? "number" : "password"}
          value={guessedNumber}
          onChange={(e) =>
            setGuessedNumber(Math.min(100, Math.max(1, Number(e.target.value))))
          }
          placeholder="Enter your secret number"
          min={1}
          max={100}
        />
        <button onClick={() => setShowNumber(!showNumber)}>
          {showNumber ? "Hide" : "Reveal"}
        </button>
      </div>

      {showNumber && guessedNumber && (
        <p className="reveal-text">Your secret number: {guessedNumber}</p>
      )}

      <div className="controls">
        <div>
          <label>Multiply By:</label>
          <input
            type="number"
            value={multiply}
            onChange={(e) =>
              setMultiply(Math.min(100, Math.max(1, Number(e.target.value))))
            }
            min={1}
            max={100}
          />
        </div>
        <div>
          <label>Add:</label>
          <input
            type="number"
            value={add}
            onChange={(e) =>
              setAdd(Math.min(100, Math.max(1, Number(e.target.value))))
            }
            min={1}
            max={100}
          />
        </div>
        <div>
          <label>Divide By:</label>
          <input
            type="number"
            value={divide}
            onChange={(e) =>
              setDivide(Math.min(100, Math.max(1, Number(e.target.value))))
            }
            min={1}
            max={100}
          />
        </div>
      </div>

      <div className="buttons">
        <button onClick={handleCalculate}>Calculate</button>
        <button onClick={handleRandom}>Random</button>
        <button onClick={handleReset}>Reset</button>
      </div>

      {result !== null && (
        <div className="result-box">
          <h3>🎯 Final Result</h3>
          <p>The final magic number is: <strong>{result}</strong></p>
        </div>
      )}

      <footer>
        <p>✨ TAA DAA..... Real Magic Happend ✨</p>
      </footer>
    </div>
  );
}
