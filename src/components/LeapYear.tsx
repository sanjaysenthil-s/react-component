import { useState } from "react";
import Button from "./shared/Button";
import Heading from "./shared/Heading";

export default function LeapYear() {
  const [val, setVal] = useState<string>("");
  const [msg, setMsg] = useState<string>("");
  const handleYearCheck = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVal(e.target.value);
  };
  const handleCheck = () => {
    const year = Number(val.trim());
    if (val.trim() === "" || !Number.isFinite(year)) {
      setMsg("Please Enter a Year");
    } else if (year % 4 === 0) {
      setMsg(`${year} is a Leap year`);
    } else {
      setMsg(`${year} is not a Leap year`);
    }
  };
  return (
    <div className="flex flex-col items-center gap-y-3">
      <Heading title="Leap Year Checker" />
      <input
        id="yearCheck"
        className=" border-2 border-gray-400 rounded  px-4 py-2"
        placeholder="Enter a Year"
        type="number"
        value={val}
        onChange={handleYearCheck}
      />
      <Button
        title="Check"
        onClick={handleCheck}
        className="px-2 py-1 rounded"
      />
      {msg.length > 0 && (
        <p className="border border-transparent bg-violet-400 text-white px-3 py-1 rounded-xl">
          {msg}
        </p>
      )}
    </div>
  );
}
