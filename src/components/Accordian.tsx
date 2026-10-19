import { ChevronDown, ChevronUp } from "lucide-react";
import Heading from "./shared/Heading";
import { useState } from "react";
import { AccordianInputs } from "../utils/const";

interface AccordianChildProps {
  title: string;
  info: string;
  isOpen: boolean;
  onClick: () => void;
}

const AccordianChild = (props: AccordianChildProps) => {
  return (
    <div className="flex flex-col items-start justify-center gap-4 p-2 mb-2 border-2 border-gray-200 bg-gray-100 rounded-xl">
      <div className="flex flex-row items-center justify-between w-2xl ">
        <h2 className=" text-xl font-extrabold ">{props.title}</h2>
        <button
          type="button"
          onClick={props.onClick}
          className="cursor-pointer"
        >
          {props.isOpen ? (
            <ChevronUp size={24} strokeWidth={3} />
          ) : (
            <ChevronDown size={24} strokeWidth={3} />
          )}
        </button>
      </div>
      {props.isOpen && <p>{props.info}</p>}
    </div>
  );
};
export default function Accordian() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleAccordian = (i: number) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  };
  return (
    <div>
      <Heading title="Accordian" />
      <div className=" w-3xl p-5 border border-gray-200 bg-gray-50 rounded-xl ml-72">
        {AccordianInputs.map((item, i) => (
          <AccordianChild
            title={item.title}
            info={item.info}
            key={i}
            isOpen={openIndex === i}
            onClick={() => handleAccordian(i)}
          />
        ))}
      </div>
    </div>
  );
}
