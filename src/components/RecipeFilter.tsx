import { useState } from "react";
import { recipesData, Recipieratings } from "../utils/const";
import type { RecipeDataProps } from "../utils/props";
import Button from "./shared/Button";
import Heading from "./shared/Heading";

export default function RecepieFilter() {
  const [data, setData] = useState<RecipeDataProps[]>(recipesData);
  const [cart, setCart] = useState<RecipeDataProps[]>([]);
  const handleCart = (item: RecipeDataProps) => {
    setCart((prev) => [...prev, item]);
  };

  const handleFilterRecipie = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = Number(e.target.value.slice(0, -1));
    setData(() =>
      recipesData.filter((item: RecipeDataProps) => item.rating > value),
    );
  };
  return (
    <>
      <Heading title="🍽️ Recipie Explorer" />
      <div className="flex flex-row items-center justify-between w-7xl p-5">
        <div>
          <label htmlFor="filter">Filter by Rating:</label>
          <select
            id="filter"
            className="ml-1 border border-gray-400 w-15 text-base cursor-po"
            onChange={handleFilterRecipie}
          >
            {Recipieratings.map((item: string, i) => (
              <option value={item} key={i}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <p className="text-lg font-bold">🛒 CartItems:{cart.length}</p>
      </div>
      <div className="flex  flex-wrap gap-5">
        {data.map((item: RecipeDataProps) => (
          <div
            className="flex flex-col items-center justify-center w-64 p-3 bg-white border border-gray-200 gap-2 rounded-2xl shadow-2xl "
            key={item.name}
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-56 h-32 rounded-2xl object-cover"
            />
            <h2 className="font-bold my-2">{item.name}</h2>
            <p>{`🍴 Cuisine: ${item.cuisine}`}</p>
            <p>{`⭐️ Rating:${item.rating} (${item.reviewCount})`}</p>
            <Button
              type="button"
              title="Add to Cart"
              onClick={() => handleCart(item)}
              className="bg-green-600 rounded-xl shadow-2xl"
            />
          </div>
        ))}
      </div>
    </>
  );
}
