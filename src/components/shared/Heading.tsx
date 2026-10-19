export default function Heading({
  title,
}: {
  title: string;
}): React.ReactElement {
  return (
    <h2 className="text-3xl font-bold text-center text-amber-600 mb-5">
      {title}
    </h2>
  );
}
