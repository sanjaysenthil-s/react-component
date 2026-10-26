import { useState } from "react";
import Button from "./shared/Button";
import Heading from "./shared/Heading";
import usePrevious from "@/hooks/usePrevious";

export default function Counter() {
  const [count, setCount] = useState<number>(0);
  const prevCount = usePrevious(count);
  return (
    <div className="flex flex-col items-center gap-y-3">
      <Heading title="Previous Count" />
      <h3>Current Count: {count}</h3>
      <h3>Previous Count: {prevCount}</h3>
      <div className="flex flex-row gap-x-2">
        <Button
          title="Decrement"
          onClick={() => setCount((prev) => prev - 1)}
        />
        <Button title="Reset" onClick={() => setCount(0)} />
        <Button
          title="Increment"
          onClick={() => setCount((prev) => prev + 1)}
        />
      </div>
    </div>
  );
}
