import { useEffect, useState } from "react";
import Heading from "./shared/Heading";
import { X } from "lucide-react";

export default function ChipsInput() {
  const [inputValue, setInputValue] = useState<string>("");
  const [chips, setChips] = useState<string[]>(() => {
    const storedChips = localStorage.getItem("chips");
    return storedChips ? JSON.parse(storedChips) : [];
  });
  useEffect(() => {
    localStorage.setItem("chips", JSON.stringify(chips));
  }, [chips]);
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };
  const handleChipsInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      setChips([...chips, inputValue]);
      setInputValue("");
    }
  };
  const handleDeleteChips = (index: number) => {
    setChips(chips.filter((_, i) => i !== index));
  };
  return (
    <>
      <Heading title="Chips Input" />
      <div className="flex flex-col items-center justify-center">
        <input
          type="text"
          placeholder="Type a chip & press tag"
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleChipsInput}
          className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className="flex flex-row items-center justify-center mt-5">
        {chips.length > 0 &&
          chips.map((chip, i) => (
            <>
              <span key={i} className=" bg-gray-200 py-1 px-3 rounded-md ml-4">
                {chip}
              </span>
              <button
                type="button"
                className="mb-3 cursor-pointer"
                onClick={() => handleDeleteChips(i)}
              >
                <X size={16} color="red" />
              </button>
            </>
          ))}
      </div>
    </>
  );
}
