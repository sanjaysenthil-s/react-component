import { Star } from "lucide-react";
import Heading from "./shared/Heading";
import { useState } from "react";

const starArr = Array.from({ length: 5 }, (_, i) => i);

export default function StarRating() {
  const [rating, setRating] = useState<number | null>(null);
  return (
    <div className="flex flex-col items-center gap-y-3">
      <Heading title="Star Rating" />
      <div className="flex flex-row gap-x-1 cursor-pointer">
        {starArr.map((_, i) => (
          <Star
            key={i}
            fill={
              typeof rating === "number" && i <= rating ? "yellow" : "lightgrey"
            }
            size={48}
            onClick={() => setRating(i)}
          />
        ))}
      </div>

      <p>
        Current Rating{" "}
        <span className="font-bold">
          {typeof rating === "number" ? rating + 1 : 0}
        </span>
      </p>
      <button
        className="bg-blue-400 p-1 rounded-md cursor-pointer"
        onClick={() => setRating(null)}
      >
        Reset Rating
      </button>
    </div>
  );
}
