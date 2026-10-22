// import { useState } from "react";
import useToggle from "@/hooks/useToggele";
import Heading from "./shared/Heading";
import { Switch } from "./ui/switch";

export default function DarkModeToggle() {
  // const [isDark, setIsDark] = useState<boolean>(false);
  const [value, toggle] = useToggle();
  return (
    <>
      <Heading title="Dark Mode Toggle" />
      <Switch
        checked={value}
        onCheckedChange={toggle}
        // style={{ width: "40px", height: "20px" }}
        className="size-20"
      />
    </>
  );
}
