import { useState } from "react";
import { checkPasswordStrength } from "../utils/helper";
import Heading from "./shared/Heading";

function PasswordStrengthChecker() {
  const [password, setPassword] = useState<string>("");
  const [strength, setStrength] = useState<string>("");
  const handleCheckPasswordStrngth = () => {
    const value = checkPasswordStrength(password);
    setStrength(value);
  };
  const handlePassword = (e: React.ChangeEvent<HTMLInputElement>) =>
    setPassword(e.target.value);
  return (
    <div className="flex flex-col items-center justify-center ">
      <Heading title="Password Strength Checker" />
      <div className="flex flex-row items-center justify-center gap-4">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          placeholder="Enter your Password"
          className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={password}
          onChange={handlePassword}
        />
        <button
          className="border-2 border-gray-300 rounded-md cursor-pointer p-2"
          type="button"
          onClick={handleCheckPasswordStrngth}
        >
          Check Strength
        </button>
      </div>
      <div className="mt-4">
        {strength && (
          <p role="status" aria-live="polite">
            Strength: <span className="font-bold">{strength}</span>
          </p>
        )}
      </div>
    </div>
  );
}

export default PasswordStrengthChecker;
