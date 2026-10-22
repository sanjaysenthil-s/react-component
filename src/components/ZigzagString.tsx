import { useState } from "react";
import Button from "./shared/Button";
import Heading from "./shared/Heading";

export default function ZigzagString() {
  const [data, setData] = useState<string>("");
  const [output, setOutput] = useState<string>("");
  const handleInputData = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData(e.target.value);
  };
  const handleZigzag = () => {
    const splitStr = data.trim().split(",");
    const getOddStr = splitStr.map((item, i) => {
      const revArr = [];
      if (i % 2 !== 0) {
        const rev = item.split("").reverse().join("");
        revArr.push(rev);
      } else {
        revArr.push(item);
      }
      return revArr;
    });
    setOutput(getOddStr.join(""));
    setData("");
  };
  return (
    <div className="flex flex-col items-center justify-center bg-white gap-2 p-2 relative left-64 rounded-2xl w-1/2 shadow-2xl">
      <Heading title="Array to Zigzag String" className="text-black" />
      <input
        type="text"
        className=" border-2 border-gray-400 rounded w-1/2 px-4 py-2"
        placeholder="Enter strings like one,two,three"
        value={data}
        onChange={handleInputData}
      />
      <Button
        title="Submit"
        onClick={handleZigzag}
        className="bg-slate-800 px-4 py-1 rounded"
      />
      <p className="text-black text-lg font-bold mr-32">
        {" "}
        output: <span className="text-base font-normal">{output}</span>
      </p>
    </div>
  );
}
