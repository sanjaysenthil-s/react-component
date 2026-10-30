import { useEffect, useRef, useState } from "react";
import Heading from "./shared/Heading";

export default function ResizableSplitPanel() {
  const [width, setWidth] = useState<number>(200);
  const isDragging = useRef<boolean>(false);
  const dragStartX = useRef<number>(0);
  const dragStartWidth = useRef<number>(0);

  useEffect(() => {
    const handleDrag = (e: MouseEvent) => {
      if (!isDragging.current) {
        return;
      }
      const deltaX = e.clientX - dragStartX.current;
      const newWidth = dragStartWidth.current + deltaX;
      setWidth(newWidth);
    };
    const handleStopDrag = () => {
      isDragging.current = false;
    };

    window.addEventListener("mousemove", handleDrag);
    window.addEventListener("mouseup", handleStopDrag);
    return () => {
      window.removeEventListener("mousemove", handleDrag);
      window.removeEventListener("mousemove", handleStopDrag);
    };
  }, []);

  const handleStartDrag = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    dragStartX.current = e.clientX;
    dragStartWidth.current = width;
    isDragging.current = true;
  };
  return (
    <div className="flex flex-col items-center gap-y-2">
      <Heading title="Resizable Split Panel" />
      <div className="flex flex-row border border-gray-300 w-xl h-80">
        <div
          className="min-w-25 bg-gray-200 "
          style={{ width: `${width}px` }}
        ></div>
        <div
          className="w-1 cursor-col-resize bg-gray-500"
          onMouseDown={handleStartDrag}
        ></div>
        <div className="flex-1 bg-violet-200"> </div>
      </div>
    </div>
  );
}
