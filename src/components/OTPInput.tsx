import React, { useEffect, useRef, useState } from "react";
import Heading from "./shared/Heading";

const OTP_INPUT = 5;
export default function OTPInput() {
  const [otpInput, setOtpInput] = useState<string[]>(
    new Array(OTP_INPUT).fill(""),
  );
  const inputRef = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRef.current[0]?.focus();
  }, []);
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    ind: number,
  ) => {
    const value = e.target.value;
    if (Number(isNaN(Number(value)))) {
      return;
    }
    const newVal = value.trim();
    setOtpInput((prev) => {
      const update = [...prev];
      update[ind] = newVal.slice(-1);
      return update;
    });
    if (newVal) {
      inputRef.current[ind + 1]?.focus();
    }
  };
  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    i: number,
  ) => {
    if (e.key === "Backspace") {
      if (!e.currentTarget.value) {
        inputRef.current[i - 1]?.focus();
      }
    }
  };
  return (
    <div>
      <Heading title="OTP INPUT" />
      <div className="flex flex-row justify-center">
        {otpInput.map((_, i) => (
          <input
            type="text"
            ref={(input) => {
              inputRef.current[i] = input;
            }}
            key={i}
            value={otpInput[i]}
            onChange={(e) => handleInputChange(e, i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            className="border border-gray-700 w-12 h-12 ml-2 text-center"
          />
        ))}
      </div>
    </div>
  );
}
