import { useState } from "react";
import Button from "./shared/Button";
import Heading from "./shared/Heading";
import LabelInput from "./shared/LabelInput";

export default function CopyClipboard() {
  const [text, setText] = useState<string>("");
  const [msg, setMsg] = useState<string>("");
  const [isCopied, setIsCopied] = useState<boolean | null>(null);

  const timeout = () => {
    setTimeout(() => {
      setMsg("");
      setIsCopied(null);
    }, 2000);
  };

  const handleCopyText = () => {
    if (text.length === 0) {
      setMsg("Type SomeValues to Copy");
      setIsCopied(false);
      timeout();
      return;
    }
    navigator.clipboard.writeText(text);
    setMsg(`✔️copied [ ${text} ]`);
    setIsCopied(true);
    timeout();
  };
  return (
    <>
      <Heading title="Copy to Clipboard" />
      <div className="flex flex-col items-center justify-center">
        <p>Click the button to copy the text</p>
        <div className="flex flex-row justify-center gap-3 bg-white shadow-2xl border-2 border-gray-200 p-5 mt-2 rounded">
          <LabelInput
            title="Enter your text:"
            placeholder="Type Something"
            value={text}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setText(e.target.value)
            }
          />
          <Button title="Copy" onClick={handleCopyText} />
        </div>

        {isCopied !== null && (
          <p className={`${isCopied ? "text-green-500" : "text-red-500"} mt-4`}>
            {" "}
            {msg}
          </p>
        )}
      </div>
    </>
  );
}
