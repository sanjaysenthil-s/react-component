import { useState } from "react";
import Heading from "./shared/Heading";

export default function Slugify() {
  const [input, setInput] = useState<string>("");
  const slugifyValue =
    input.trim().length > 0 && input.trim().replaceAll(" ", "-");
  return (
    <div className="flex flex-col items-center gap-y-3">
      <Heading title="Sligify a String" />
      <input
        className="border px-2 py-1"
        type="text"
        value={input}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setInput(e.target.value)
        }
        placeholder="type Your text here"
      />
      {slugifyValue && <p>{slugifyValue}</p>}
    </div>
  );
}
