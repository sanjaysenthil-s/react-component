import { useEffect, useState } from "react";
import Button from "./shared/Button";
import Heading from "./shared/Heading";
import LabelInput from "./shared/LabelInput";

export default function Autosave() {
  const [data, setData] = useState<string | null>("");

  useEffect(() => {
    const getSavedData = () => {
      const savedVal = localStorage.getItem("auto-save-input:");
      setData(savedVal);
    };
    getSavedData();
  }, []);

  const handleAutosave = (e: React.ChangeEvent<HTMLInputElement>) => {
    localStorage.setItem("auto-save-input:", e.target.value);
    setData(e.target.value);
  };
  const handleClear = () => {
    setData("");
    localStorage.clear();
  };
  return (
    <>
      <Heading title="Auto Save Input" />
      <div className="flex flex-row items-center justify-center gap-x-3">
        <LabelInput
          title="Name:"
          value={data ?? ""}
          onChange={handleAutosave}
        />
        <Button
          title="clear"
          onClick={handleClear}
          className="bg-transparent text-black border border-gray-300 px-2 py-1 rounded"
        />
      </div>
    </>
  );
}
