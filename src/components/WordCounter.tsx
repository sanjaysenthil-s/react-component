import { useState } from "react";
import Heading from "./shared/Heading";

export default function WordCounter() {
  const [input, setInput] = useState<string>("");
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setInput(value);
  };
  const cleanedWords = input
    .trim()
    .replace(/[^a-zA-Z\s]/g, "")
    .toLowerCase()
    .split(/\s+/);
  const wordFreq: Record<string, number> = {};
  cleanedWords.forEach(
    (word) => (wordFreq[word] = wordFreq[word] ? wordFreq[word] + 1 : 1),
  );

  return (
    <div className="flex flex-col items-center">
      <Heading title="Word Counter" />
      <textarea
        className="border-2 border-gray-200"
        onChange={handleChange}
        value={input}
      />
      <h3 className="font-bold py-2">Word Frequencies</h3>
      {input.length > 0 &&
        Object.entries(wordFreq).map(([word, count]) => (
          <p key={word}>
            <span className="font-semibold">{word}</span> count:{count}
          </p>
        ))}
    </div>
  );
}
