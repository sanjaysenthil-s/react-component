import { ArrowLeft, ArrowRight } from "lucide-react";
import Heading from "./shared/Heading";
import { useState } from "react";

interface ItemData {
  id: number;
  item: string;
}

const listOfItems: ItemData[] = [
  { id: 1, item: "item-A" },
  { id: 2, item: "item-B" },
  { id: 3, item: "item-C" },
  { id: 4, item: "item-D" },
];
export default function TransferList() {
  const [availableItems, setAvailableItems] = useState<ItemData[]>(listOfItems);
  const [selectedItems, setSelectedItems] = useState<ItemData[]>([]);
  const [isAvailable, setIsAvailable] = useState<number[]>([]);
  const [isSelected, setIsSelected] = useState<number[]>([]);

  const handleToMoveSelected = () => {
    const itemsToMove = availableItems.filter((val) =>
      isAvailable.includes(val.id),
    );
    setSelectedItems([...selectedItems, ...itemsToMove]);
    setAvailableItems((prev) =>
      prev.filter((val) => !isAvailable.includes(val.id)),
    );
    setIsAvailable([]);
  };

  const handleToMoveAvailable = () => {
    const itemsToMove = selectedItems.filter((val) =>
      isSelected.includes(val.id),
    );
    setAvailableItems([...availableItems, ...itemsToMove]);
    setSelectedItems((prev) =>
      prev.filter((val) => !isSelected.includes(val.id)),
    );

    setIsSelected([]);
  };
  return (
    <div className="flex flex-col items-center gap-y-2">
      <Heading title="Transfer List" />
      <div className="flex flex-row justify-center gap-x-4">
        <div>
          <h2 className="font-semibold text-[24px]">Available</h2>
          {availableItems.map((val) => (
            <div
              key={val.id}
              className="flex flex-row gap-x-1"
              onClick={() =>
                setIsAvailable((prev) =>
                  !prev.includes(val.id)
                    ? [...prev, val.id]
                    : prev.filter((id) => id !== val.id),
                )
              }
            >
              <input type="checkbox" checked={isAvailable?.includes(val.id)} />
              <p>{val.item}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-col items-center gap-y-1">
          <button
            className="border border-gray-200 p-2 cursor-pointer"
            onClick={handleToMoveSelected}
          >
            <ArrowRight />
          </button>
          <button
            className="border border-gray-200 p-2 cursor-pointer"
            onClick={handleToMoveAvailable}
          >
            <ArrowLeft />
          </button>
        </div>
        <div>
          <h2 className="font-semibold text-[24px]">Selected</h2>
          {selectedItems.map((val) => (
            <div
              key={val.id}
              className="flex flex-row gap-x-1"
              onClick={() =>
                setIsSelected((prev) =>
                  !prev.includes(val.id)
                    ? [...prev, val.id]
                    : prev.filter((id) => id !== val.id),
                )
              }
            >
              <input type="checkbox" checked={isSelected.includes(val.id)} />
              <p>{val.item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
