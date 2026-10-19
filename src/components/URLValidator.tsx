import { useState } from "react";
import Heading from "./shared/Heading";
import { urlValidation } from "../utils/helper";

export default function URLValidator() {
  const [url, setUrl] = useState<string>("");
  const [isValidUrl, setIsValidUrl] = useState<boolean | null>(null);
  const handleUrlValidation = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const validateURL = urlValidation(value);
    setUrl(value);
    setIsValidUrl(validateURL);
  };
  return (
    <>
      <Heading title="URL Validator" />
      <div className="flex flex-col items-center justify-center">
        <input
          placeholder="Enter a URL"
          type="url"
          className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={url}
          onChange={handleUrlValidation}
        />
        {isValidUrl !== null && (
          <p
            className={`mt-3 ${isValidUrl ? "text-green-600" : "text-red-600"}`}
          >
            {isValidUrl ? "Valid URL" : "Invalid URL"}
          </p>
        )}
      </div>
    </>
  );
}
