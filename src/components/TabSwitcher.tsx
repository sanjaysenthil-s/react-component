import { useState } from "react";
import Button from "./shared/Button";
import Heading from "./shared/Heading";

const tabDetails = [
  {
    name: "Home",
    content: "Welcome to the Home tab ! ",
  },
  {
    name: "Profile",
    content: "This is your Profile.",
  },
  {
    name: "Settings",
    content: "Adjust tour settings here.",
  },
];
export default function TabSwitcher() {
  const [tabIndex, setTabIndex] = useState<number>(0);
  return (
    <div className="flex flex-col items-center gap-y-3">
      <Heading title="Tab Switcher" />
      <div className="flex flex-row justify-center gap-x-3">
        {tabDetails.map((item, i) => (
          <>
            <Button
              title={item.name}
              key={i}
              onClick={() => setTabIndex(i)}
              className={`${tabIndex === i ? "bg-teal-700 font-bold" : "bg-white text-black"}" border-2 border-teal-950 px-3 py-1.5 rounded-md shadow-xl"`}
            />
          </>
        ))}
      </div>

      <div className="size-96 border border-transparent bg-white rounded">
        <p className="mt-40 ml-25 font-semibold">
          {tabDetails[tabIndex].content}
        </p>
      </div>
    </div>
  );
}
