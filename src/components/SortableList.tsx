import { useState } from "react";
import Heading from "./shared/Heading";

const SortableList = () => {
  const [value, setValue] = useState<string>("");
  const [items, setItems] = useState<string[]>([]);
  const handleAddItems = () => {
    if (value.trim().length === 0) {
      return;
    } else {
      setItems([...items, value]);
      setValue("");
    }
  };
  const handleAscending = () => {
    setItems((prev) => prev.toSorted());
  };
  const handleDescending = () => {
    setItems((prev) => prev.toSorted((a, b) => b.localeCompare(a)));
  };

  return (
    <div className="flex flex-col items-center w-full">
      <Heading title="Sortable List" />
      <input
        type="text"
        placeholder="Add a new item"
        className="border-2 border-gray-400 px-2 py-1 rounded-md w-72"
        value={value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setValue(e.target.value)
        }
      />
      <button
        onClick={handleAddItems}
        className="bg-blue-400 rounded-md p-1 cursor-pointer m-2"
      >
        Add Item
      </button>
      {items.length > 0 && (
        <div className="bg-gray-200 w-96 p-3 rounded-md">
          {items.map((el: string, i) => (
            <p key={i}>{el}</p>
          ))}
        </div>
      )}
      <div className="flex gap-x-4 mt-2">
        <button
          onClick={handleAscending}
          className="bg-blue-400 rounded-md p-1 cursor-pointer"
        >
          Sort Ascending
        </button>
        <button
          onClick={handleDescending}
          className="bg-blue-400 rounded-md p-1 cursor-pointer"
        >
          Sort Descending
        </button>
      </div>
    </div>
  );
};

export default SortableList;
