import { useEffect, useRef, useState } from "react";
import Button from "./shared/Button";
import Heading from "./shared/Heading";

const formatTime = (totalSeconds: number) => {
  const convertedToMinutes = Math.floor(totalSeconds / 1000);
  const hours = Math.floor(convertedToMinutes / 3600);
  const minutes = Math.floor((convertedToMinutes % 3600) / 60);
  const seconds = Math.floor(convertedToMinutes % 60);
  const milliSeconds = totalSeconds % 1000;

  return [
    String(hours).padStart(2, "0"),
    String(minutes).padStart(2, "0"),
    String(seconds).padStart(2, "0"),
    String(milliSeconds).padStart(3, "0"),
  ].join(":");
};

export default function Stopwatch() {
  const [timer, setTimer] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const startRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isRunning) {
      return;
    }
    const timer = setInterval(() => {
      setTimer(Date.now() - startRef.current);
    }, 100);
    return () => clearInterval(timer);
  }, [isRunning]);

  // useEffect(() => {
  //   if (!isRunning) {
  //     return;
  //   }
  //   const timer = setInterval(() => {
  //     setTimer((prev) => prev + 10);
  //   }, 1000);
  //   return () => clearInterval(timer);
  // }, [isRunning]);

  const handleReStart = () => {
    startRef.current = null;
    setIsRunning(false);
    setTimer(0);
  };

  const handleStart = () => {
    startRef.current = Date.now() - timer;
    setIsRunning(true);
  };
  const handleStop = () => {
    if (startRef.current !== null) {
      setTimer(Date.now() - startRef.current);
    }
    setIsRunning(false);
  };

  return (
    <div className="flex flex-col items-center gap-y-3">
      <Heading title="Stopwatch" />
      <p className="p-2 text-[24px]">{formatTime(timer)}</p>
      <div className="flex flex-row justify-center items-center gap-x-2">
        <Button
          title="start"
          onClick={handleStart}
          className="px-3 rounded-md"
        />
        <Button title="stop" onClick={handleStop} className="px-3 rounded-md" />
        <Button
          title="restart"
          onClick={handleReStart}
          className="px-3 rounded-md"
        />
      </div>
    </div>
  );
}
