import { Eye, EyeOff } from "lucide-react";
import Heading from "./shared/Heading";
import { useState } from "react";

export default function TogglePassword() {
  const [hasShown, setHasSown] = useState<boolean>(false);
  const handleToShowPassword = () => setHasSown((prev) => !prev);
  return (
    <div className="flex flex-col items-center">
      <Heading title="Toggle Password" />
      <div className="flex flex-row justify-center items-center">
        <input
          className="w-64 border border-gray-300 bg-white px-3 py-1 rounded"
          type={hasShown ? "text" : "password"}
        />
        <span
          className="relative right-6 cursor-pointer"
          onClick={handleToShowPassword}
        >
          {!hasShown ? (
            <EyeOff size={16} color="gray" />
          ) : (
            <Eye size={16} color="gray" />
          )}
        </span>
      </div>
      <p className="text-sm text-gray-400 mr-38 mt-2">
        Password {hasShown ? "Visible" : "Hidden"}
      </p>
    </div>
  );
}
