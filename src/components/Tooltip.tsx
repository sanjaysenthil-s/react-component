import { useState } from "react";
import { tooltipIcons } from "../utils/const";
import Heading from "./shared/Heading";

export default function Tooltip() {
  const [isHovered, setIsHovered] = useState<number | null>(null);
  return (
    <div>
      <Heading title="Tooltip" />
      <div className="mt-10 flex flex-row items-center justify-center gap-x-6">
        {tooltipIcons.map((item, i) => {
          return (
            <div
              key={i}
              className="cursor-pointer"
              onMouseEnter={() => setIsHovered(i)}
              onMouseLeave={() => setIsHovered(null)}
            >
              <span>{item.emoji}</span>
              {isHovered === i && (
                <span className="fixed top-60 border border-transparent bg-black text-white px-2 rounded">
                  {item.label}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
