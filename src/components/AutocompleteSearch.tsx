import React, { useEffect, useRef, useState } from "react";
import Heading from "./shared/Heading";

const fetchData = async (input: string) => {
  const getadata = await fetch(
    `https://dummyjson.com/products/search?q=${input}`,
  );
  const data = await getadata.json();
  return data;
};

interface Result {
  products: { title: string }[];
}

export default function AutocompleteSearch() {
  const [value, setValue] = useState<string>("");
  const [result, setResult] = useState<Result>({ products: [] });
  const containerRef = useRef<HTMLDivElement>(null);
  const [showSugestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        //!contains() means the clicked element is outside your container.
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      return document.removeEventListener("mousedown", handleClickOutside);
    };
  });

  useEffect(() => {
    const timer = setTimeout(async () => {
      const result = await fetchData(value);
      setResult(result);
      setShowSuggestions(true);
    }, 1000);
    return () => {
      clearTimeout(timer);
    };
  }, [value]);

  const handleSearch = (value: string) => {
    setValue(value);
    setShowSuggestions(false);
  };

  const handleClear = () => {
    setValue("");
    setResult({ products: [] });
    setShowSuggestions(false);
  };
  return (
    <>
      <Heading title="Autocomplete Search" />
      <div className="flex flex-col items-center" ref={containerRef}>
        <div>
          <input
            type="text"
            className="border-2 border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={value}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setValue(e.target.value)
            }
          />
          <button
            className="ml-2 border-2 border-gray-200 p-2 rounded-md bg-black text-white cursor-pointer"
            onClick={handleClear}
          >
            clear
          </button>
        </div>

        {showSugestions &&
          value.length > 0 &&
          (result?.products?.length > 0 ? (
            result?.products.map((el, i) => (
              <p key={i} onClick={() => handleSearch(el.title)}>
                {el.title}
              </p>
            ))
          ) : (
            <p className="mt-2">No data found</p>
          ))}
      </div>
    </>
  );
}
