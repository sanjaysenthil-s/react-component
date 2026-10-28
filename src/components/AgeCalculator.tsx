import { useState } from "react";
import Button from "./shared/Button";
import Heading from "./shared/Heading";

const calcAge = (startDate: Date) => {
  const today = new Date();

  let years = today.getFullYear() - startDate.getFullYear();
  let months = today.getMonth() - startDate.getMonth();
  let days = today.getDay() - startDate.getDay();

  if (days < 0) {
    months--;
    const prevMonths = new Date(
      today.getFullYear(),
      today.getMonth(),
      0,
    ).getDate();
    days += prevMonths;
  }
  if (months < 0) {
    years--;
    months += 12;
  }
  return { years, months, days };
};

export default function AgeCalculator() {
  const [birthDate, setBirthDate] = useState<string>("");
  const [result, setResult] = useState<string>("");

  const handleCalculateAge = () => {
    const { years, months, days } = calcAge(new Date(birthDate));
    setResult(`${years} years ${months} months ${days} days`);
  };
  return (
    <div className="flex flex-col items-center gap-y-3">
      <Heading title="Age Calculator" />
      <input
        type="date"
        className="border border-gray-300 px-3 py-1 rounded"
        value={birthDate}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setBirthDate(e.target.value)
        }
      />
      <Button
        title="Calculate Age"
        onClick={handleCalculateAge}
        className="px-8 py-1 rounded-xl"
      />
      {result.length > 0 && (
        <p className="text-green-600 font-bold text-lg">{result}</p>
      )}
    </div>
  );
}
