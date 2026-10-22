import { readMoreText } from "@/utils/const";
import Heading from "./shared/Heading";
import Button from "./shared/Button";
import { useState } from "react";

export default function ReadMpreToggle() {
  const [toggle, setToggle] = useState<boolean>(true);

  const showless = readMoreText.split(" ").slice(0, 30).join(" ");

  return (
    <div>
      <Heading title="Read More Toggle" />
      <p>{`${toggle ? showless + " " + "...." : readMoreText}`}</p>
      <Button
        title={`${toggle ? "Read More" : "Read Less"}`}
        className="px-3 py-1 rounded mt-2"
        onClick={() => setToggle((prev) => !prev)}
      />
    </div>
  );
}
