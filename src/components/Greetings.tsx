import { useEffect, useState } from "react";
import Heading from "./shared/Heading";

export default function Greetings() {
  const [timer, setTimer] = useState<string>("");
  const [greet, setGreet] = useState<string>("");
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimer(now.toLocaleTimeString());
      const currentHour = now.getHours();
      if (currentHour >= 5 || currentHour <= 12) {
        setGreet("Good Morning! ☀️");
      } else if (currentHour >= 12 || currentHour <= 17) {
        setGreet("Good AfterNoon! 🌤️");
      } else if (currentHour >= 17 || currentHour <= 21) {
        setGreet("Good Evening! 🌆");
      } else {
        setGreet("Good Night! 🌙✨");
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center gap-y-3">
      <Heading title="Dynamic Greetings" />
      <div className="flex flex-col items-center gap-y-3 font-extrabold">
        <h2>{greet}</h2>
        <h2 className="border border-gray-300 rounded shadow bg-white px-2 py-1">
          {timer}
        </h2>
      </div>
    </div>
  );
}
