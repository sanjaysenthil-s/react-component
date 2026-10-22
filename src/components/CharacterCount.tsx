import { useState } from "react";
import Heading from "./shared/Heading";
import LabelInput from "./shared/LabelInput";

export default function CharacterCount() {
  const [maxLen, setMaxLen] = useState<string>("50");
  const [char, setChar] = useState<number>(0);
  const [warning, setWarning] = useState<string>("");

  const handleMaxLen = (e: React.ChangeEvent<HTMLInputElement>) => {
    const len = Number(e.target.value.trim());
    if (!Number.isFinite(len) || len <= 0) {
      setWarning("please enter a valid number");
      setMaxLen(e.target.value);
      return;
    }
    setWarning("");
    setMaxLen(e.target.value);
  };

  const handleCharCount = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const textLen = e.target.value.length;
    const maxReach = Math.floor((Number(maxLen) * 90) / 100);
    if (textLen === maxReach) {
      setWarning("You are close to limit");
    } else if (textLen > Number(maxLen)) {
      const limitExceed = `Limit exceeded by ${textLen - Number(maxLen)} characters`;
      setWarning(limitExceed);
    } else {
      setWarning("");
    }
    setChar(textLen);
  };
  return (
    <div className="flex flex-col items-center gap-y-2">
      <Heading title="Character Count" />
      <p>Track your input length with live character warnings.</p>
      <LabelInput
        title="Max length"
        type="number"
        className="w-10 rounded p-0"
        onChange={handleMaxLen}
      />
      <textarea
        placeholder="Start Typing"
        className="border px-1  border-gray-400 rounded"
        cols={30}
        rows={4}
        onChange={handleCharCount}
      />
      <p>
        {char}/{maxLen}
      </p>
      {warning.length > 0 && <p>{warning}</p>}
    </div>
  );
}
