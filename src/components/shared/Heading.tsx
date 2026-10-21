import { twMerge } from "tailwind-merge";

export default function Heading({
  title,
  className,
}: {
  title: string;
  className?: string;
}): React.ReactElement {
  return (
    <h2
      className={twMerge(
        `text-3xl font-bold text-center text-amber-600 mb-5 ${className}`,
      )}
    >
      {title}
    </h2>
  );
}
