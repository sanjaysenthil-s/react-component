import { useEffect, useState } from "react";
import Button from "./shared/Button";
import Heading from "./shared/Heading";

export default function BackToTop() {
  const [showBtn, setShowBtn] = useState<boolean>(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBtn(true);
      } else {
        setShowBtn(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <div>
      <Heading title="Back To Top" />
      <div>
        {Array.from({ length: 50 }, (_, i) => (
          <p>This is line no:{i + 1}</p>
        ))}
      </div>
      {showBtn && (
        <Button
          title="Back to Top"
          className="fixed bottom-6 right-6"
          onClick={handleScrollToTop}
        />
      )}
    </div>
  );
}
