import { useState } from "react";

export default function useToggle(): [boolean, () => void] {
  const [value, setValue] = useState<boolean>(false);
  const toggle = () => setValue((prev) => !prev);
  return [value, toggle];
}
