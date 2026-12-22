import { useMemo, useState } from "react";
import Heading from "./shared/Heading";
import { PinItems } from "@/utils/const";

interface PinnedItems {
  id: number;
  text: string;
  pinned: boolean;
}

export default function PinnedItems() {
  const [items, setItems] = useState<PinnedItems[]>(PinItems);

  const sortItems = useMemo(() => {
    return items.toSorted((a, b) => Number(b.pinned) - Number(a.pinned));
  }, [items]);

  const handlepinned = (id: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, pinned: !item.pinned } : item,
      ),
    );
  };

  return (
    <div className="flex flex-col items-center">
      <Heading title="Pin Items To Top" />
      <div className="bg-blue-100 p-8 rounded-md">
        {sortItems.map((item) => (
          <div
            key={item.id}
            className={`${item.pinned ? "bg-green-700" : "bg-white"} flex flex-row justify-start gap-2  p-3 mb-2 rounded-md`}
          >
            <input
              type="checkbox"
              className="border border-gray-700"
              onChange={() => handlepinned(item.id)}
              checked={item.pinned}
            />
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
