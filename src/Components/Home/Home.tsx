import React, { useState, useEffect } from "react";
import Style from "./Home.module.scss";

const TimedProgressBar = () => {
  const [inputValue, setInputValue] = useState<any>("");
  const [progress, setProgress] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let timer: any;
    if (isRunning && progress < 100) {
      const intervalTime = (Number(inputValue) * 1000) / 100;

      timer = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 100 : prev + 1));
      }, intervalTime);
    } else {
      setIsRunning(false);
      clearInterval(timer);
    }
    return () => clearInterval(timer);
  }, [isRunning, progress, inputValue]);

  const handleStart = () => {
    if (inputValue > 0) {
      setProgress(0);
      setIsRunning(true);
    }
  };

  return (
    <div className={Style.mainContainer}>
      <div className={Style.flexContainer}>
        <h1 className={Style.title}>Time 1.5</h1>
        <div className={Style.container}>
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter seconds"
            className={Style.inputContainer}
          />
          <button
            onClick={handleStart}
            disabled={isRunning}
            className={Style.buttonContainer}
          >
            Start
          </button>
        </div>
        <div className={Style.progressContainer}>
          <div
            style={{
              width: `${progress}%`,
              height: "100%",
              backgroundColor: "blue",
              transition: "width 0.1s linear",
              borderRadius: "10",
            }}
            className={Style.progress}
          />
          <p>{progress}% Complete</p>
        </div>
      </div>
    </div>
  );
};

export default TimedProgressBar;
