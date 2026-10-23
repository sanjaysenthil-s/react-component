import { useState } from "react";
import Button from "./shared/Button";
import Heading from "./shared/Heading";

export default function GetWeekDay() {
  const [date, setDate] = useState<string>("");
  const [day, setDay] = useState<string>("");

  const handleFindDay = () => {
    const weekday = new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      weekday: "long",
    });
    setDay(weekday);
  };

  const handleGetDate = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDate(e.target.value);
    setDay("");
  };
  return (
    <div className="flex flex-col items-center gap-y-3">
      <Heading title="Get Weekday" />
      <input
        type="date"
        value={date}
        onChange={handleGetDate}
        className="border border-gray-300 w-1/6 px-4 py-1.5 rounded-xl bg-white shadow-2xl"
      />
      <Button
        title="Find Day"
        onClick={handleFindDay}
        className="px-6 py-1.5 rounded-xl"
      />
      {day.length > 0 && (
        <p className="font-semibold px-4 py-2 border border-transparent bg-sky-200 rounded-2xl shadow-2xl">{`The date falls on ${day} !`}</p>
      )}
    </div>
  );
}
