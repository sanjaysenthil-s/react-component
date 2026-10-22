import { useState } from "react";
import Button from "./shared/Button";
import Heading from "./shared/Heading";

export default function AcronymGenerator() {
  const [data, setData] = useState<string>("");
  const [result, setResult] = useState<string>("");
  const handleGenerate = () => {
    const getAcronym = data
      .split(" ")
      .map((text) => text.slice(0, 1))
      .join("")
      .toUpperCase();
    setResult(getAcronym);
    setData("");
  };
  return (
    <div className="flex flex-col items-center gap-y-2">
      <Heading title="Acronym Generator" />
      <p>
        An acronym is formed by taking the first letter of each word in a phrase
        and converting them to uppercase.
      </p>
      <div className="flex flex-row gap-x-2">
        <input
          type="text"
          placeholder="Enter a phrase"
          value={data}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setData(e.target.value)
          }
          className="border border-gray-400 px-2"
        />
        <Button
          title="generate"
          onClick={handleGenerate}
          className="py-1 rounded bg-transparent border border-gray-400 text-black"
        />
      </div>
      <p className="mr-64">
        Result: <span className="font-bold">{result}</span>
      </p>
    </div>
  );
}
