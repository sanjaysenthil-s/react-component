import { twMerge } from "tailwind-merge";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  title: string;
  onClick: () => void;
  className?: string;
}

export default function Button(props: ButtonProps) {
  return (
    <button
      className={twMerge(
        ` bg-blue-500 text-white p-2 border border-transparent rounded-2xl cursor-pointer ${props.className}`,
      )}
      onClick={props.onClick}
    >
      {props.title}
    </button>
  );
}
