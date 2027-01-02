import { useState } from "react";
import Heading from "./shared/Heading";
import { defaultFruits } from "@/utils/const";

const sortOptions: string[] = [
  "Default",
  "A-Z(Alphabetical)",
  "Z-A( Reverse Alphabetical)",
  "Length (shortest list)",
];

export default function ListSorter() {
  const [fruits, setFruits] = useState(defaultFruits);

  const handleSort = (value: string) => {
    switch (value) {
      case "A-Z(Alphabetical)":
        setFruits((prev) => prev.toSorted((a, b) => a.localeCompare(b)));
        break;
      case "Z-A( Reverse Alphabetical)":
        setFruits((prev) => prev.toSorted((a, b) => b.localeCompare(a)));
        break;
      case "Length (shortest list)":
        setFruits((prev) => prev.toSorted((a, b) => a.length - b.length));
        break;
      default:
        setFruits(defaultFruits);
        break;
    }
  };
  return (
    <div className="flex flex-col items-center">
      <Heading title="List sorter" />
      <div className="flex flex-col">
        <label htmlFor="label-sort" className="text-lg mb-2">
          sort By:
        </label>
        <select
          id="label-sort"
          className="border-2 border-indigo-500 rounded w-70 px-3 py-1 b"
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
            handleSort(e.target.value)
          }
        >
          {sortOptions.map((val) => (
            <option key={val}>{val}</option>
          ))}
        </select>
      </div>
      <div className="mt-5 border border-gray-300 w-60 text-lg">
        {fruits.map((item) => (
          <p className="border-b p-2" key={item}>
            {item}
          </p>
        ))}
      </div>
    </div>
  );
}
