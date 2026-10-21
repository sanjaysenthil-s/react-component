import { twMerge } from "tailwind-merge";

interface LabelInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  title: string;
  id?: string;
}

export default function LabelInput(props: LabelInputProps) {
  return (
    <div className="flex flex-row items-center justify-center gap-3">
      <label htmlFor={props.id}>{props.title}</label>
      <input
        className={twMerge(
          ` border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 ${props.className}`,
        )}
        value={props.value}
        onChange={props.onChange}
        id={props.id}
      />
    </div>
  );
}
