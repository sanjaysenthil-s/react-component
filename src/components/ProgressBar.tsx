import { useState } from "react";
import Heading from "./shared/Heading";
import Button from "./shared/Button";

export default function ProgressBar() {
  const [progress, setProgress] = useState<number>(0);
  return (
    <div>
      <Heading title="Progress Bar" />
      <div className="w-full h-10 bg-gray-300 border-2 border-transparent rounded-full overflow-hidden">
        <div
          style={{
            width: `${progress}%`,
            height: `${progress === 0 ? "0%" : "100%"}`,
          }}
          className={`${progress < 40 ? "bg-red-600" : progress < 79 ? "bg-orange-500" : "bg-green-500"} rounded-full  transition-all duration-300 text-end pr-2 pt-1`}
        >
          {progress}%
        </div>
      </div>
      <div className="flex flex-row justify-center gap-5 mt-5">
        <Button
          type="button"
          title="+10"
          onClick={() => setProgress((prev) => Math.min(100, prev + 10))}
        />
        <Button
          type="button"
          title="-10"
          onClick={() => setProgress((prev) => Math.max(0, prev - 10))}
        />
      </div>
    </div>
  );
}
