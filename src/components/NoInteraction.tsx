import React, { useEffect, useState } from "react";
import Heading from "./shared/Heading";

export default function NoInteraction() {
  const [input, setInput] = useState<string>("");
  const [msg, setMsg] = useState<string>("");
  // const timerRef = useRef<number | null>(null);
  useEffect(() => {
    let timer: number;
    const logoutTimer = () => {
      timer = setTimeout(() => {
        setMsg("logout");
      }, 60 * 1000);
    };
    const reset = () => {
      clearTimeout(timer);
      setMsg("Login");
      logoutTimer();
    };
    const events = ["click", "mousemove", "keydown", "scroll"];
    events.forEach((event) => {
      document.addEventListener(event, reset);
    });
    reset();
    // clearTimeout(timer);
    return () =>
      events.forEach((event) => {
        document.removeEventListener(event, reset);
      });
  }, []);

  return (
    <div>
      <Heading title="User Interaction" />
      <input
        type="text"
        value={input}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setInput(e.target.value)
        }
        className="border border-gray-200 px-2 py-1.5"
      />
      <p>
        {input} {msg}
      </p>
    </div>
  );
}
