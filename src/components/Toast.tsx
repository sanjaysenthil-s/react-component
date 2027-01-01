import { useState } from "react";
import Heading from "./shared/Heading";

interface ToastContainer {
  id: number;
  msg: string;
  color: string;
}
interface ContainerProps {
  msg: string;
  toast: ToastContainer[];
  handleShowMsg: () => void;
}
const Container = ({ msg, toast, handleShowMsg }: ContainerProps) => {
  return (
    <>
      <div>
        <button
          className="border border-gray-200 px-2 py-1 bg-gray-400 rounded cursor-pointer"
          onClick={handleShowMsg}
        >
          {`show ${msg}`}
        </button>
      </div>
      <div className="fixed top-5 left-72 z-50 flex flex-col gap-2">
        {toast.length > 0 &&
          toast.map((item) => (
            <p
              key={item.id}
              className={`border bg-${item.color}-500 px-2 py-1 rounded text-white w-80`}
            >
              {`${item.msg} Message`}
            </p>
          ))}
      </div>
    </>
  );
};
export default function Toast() {
  const [toast, setToast] = useState<ToastContainer[]>([]);

  const handleShowMsg = (msg: string, color: string) => {
    const id = Date.now();
    setToast((prev) => [...prev, { id, msg, color }]);
    setTimeout(() => {
      setToast((prev) => prev.filter((item) => item.id !== id));
    }, 10 * 1000);
  };
  return (
    <div>
      <Heading title="Reusable Toast" />
      <div className="flex flex-row justify-center gap-3">
        <Container
          msg="Success"
          toast={toast}
          handleShowMsg={() => handleShowMsg("Success", "green")}
        />
        <Container
          msg="Error"
          toast={toast}
          handleShowMsg={() => handleShowMsg("error", "red")}
        />
      </div>
    </div>
  );
}
