import { useState } from "react";
import Button from "./shared/Button";
import Heading from "./shared/Heading";
import { colorNameToHex } from "@/utils/colordata";

export default function ColorExplorer() {
  const [input, setInput] = useState<string>("");
  const [hasSearched, setHasSearched] = useState<boolean>(false);
  const [color, setColor] = useState({
    name: "",
    hex: "",
    valid: false,
  });
  const handleSearch = () => {
    setHasSearched(true);
    const hexValue = colorNameToHex(input.toLowerCase());
    if (!hexValue) {
      setColor({
        ...color,
        valid: false,
      });
      return;
    }
    setColor({
      name: input,
      hex: hexValue,
      valid: true,
    });
  };
  return (
    <div className="flex flex-col items-center">
      <Heading title="Color Explorer" />
      <div className="flex flex-row gap-x-4 items-center">
        <input
          className="border-2 border-gray-300 w-64 px-3 py-1.5 rounded bg-gray-100"
          type="text"
          placeholder="Type a color name e.g lavender"
          value={input}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setInput(e.target.value)
          }
        />
        <Button
          className="border-2 bg-gray-100 border-gray-300 px-4 py-2 shadow-xl rounded"
          title="🔍"
          onClick={handleSearch}
        />
      </div>
      {color.valid && (
        <div className="flex flex-col items-center mt-8 gap-y-3">
          <div className="border border-transparent bg-white p-10 rounded-xl shadow-xl">
            <div
              className="size-42 border-3 border-gray-300 rounded-[50%]"
              style={{ backgroundColor: color.hex }}
            ></div>
          </div>

          <p>
            Name: <span className="font-extrabold">{color.name}</span>{" "}
          </p>
          <p>
            Hex: <span className="font-extrabold">{color.hex}</span>
          </p>
        </div>
      )}
      {hasSearched && !color.valid && (
        <p className="mt-5 text-amber-900 font-semibold">
          Sorry, I couldn't recogonize that color.
        </p>
      )}
    </div>
  );
}
