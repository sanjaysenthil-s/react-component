import { useEffect, useRef } from "react";

export default function usePrevious(value: number) {
  const ref = useRef<number | undefined>(undefined);
  useEffect(() => {
    ref.current = value;
  }, [value]);
  // eslint-disable-next-line react-hooks/refs
  return ref.current;
}
