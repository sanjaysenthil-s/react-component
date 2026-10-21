import { useState } from "react";
import Heading from "./shared/Heading";
import LabelInput from "./shared/LabelInput";

interface FormInputData {
  name: string;
  email: string;
  message: string;
}

export default function ContactForm() {
  const [inputData, setInputData] = useState<FormInputData>({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const handleOnChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setInputData({
      ...inputData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    console.log(inputData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setInputData({
        name: "",
        email: "",
        message: "",
      });
    }, 2000);
  };
  return (
    <div>
      <Heading title="Contact Form" />
      {!isSubmitted && (
        <form
          className="flex flex-col justify-center items-center gap-4"
          onSubmit={handleSubmit}
        >
          <LabelInput
            title="Name:"
            id="name"
            type="text"
            onChange={handleOnChange}
            required
          />
          <LabelInput
            title="Email:"
            type="email"
            id="email"
            required
            onChange={handleOnChange}
          />

          <div className="flex flex-row justify-center items-center">
            <label htmlFor="message">Message:</label>
            <textarea
              id="message"
              className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 ml-2"
              required
              value={inputData.message}
              onChange={handleOnChange}
            />
          </div>
          <button
            type="submit"
            className="border-transparent border bg-black text-white px-3 py-1 rounded cursor-pointer"
          >
            Submit
          </button>
        </form>
      )}
      {isSubmitted && (
        <p className="font-extrabold text-center">Thank you, User !!</p>
      )}
    </div>
  );
}
