import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Heading from "./shared/Heading";

type Images = {
  src: string;
  alt: string;
};

const images: Images[] = [
  {
    src: "https://do6gp1uxl3luu.cloudfront.net/question-webp/image-carousel1.jpg",
    alt: "nature",
  },
  {
    src: "https://do6gp1uxl3luu.cloudfront.net/question-webp/image-carousel2.jpg",
    alt: "Beach",
  },
  {
    src: "https://do6gp1uxl3luu.cloudfront.net/question-webp/image-carousel3.jpg",
    alt: "Yak",
  },
  {
    src: "https://do6gp1uxl3luu.cloudfront.net/question-webp/image-carousel4.jpg",
    alt: "Hay",
  },
  {
    src: "https://do6gp1uxl3luu.cloudfront.net/question-webp/image-carousel5.jpg",
    alt: "Plants",
  },
  {
    src: "https://do6gp1uxl3luu.cloudfront.net/question-webp/image-carousel6.jpg",
    alt: "Building",
  },
];

export default function ImageCarousel() {
  const [imgIndex, setImageIndex] = useState<number>(0);

  const handkeMove = (direction: number) => {
    setImageIndex((prev: number) =>
      Math.max(0, Math.min(images.length - 1, prev + direction)),
    );
  };

  if (images.length === 0) {
    return <p>No images Available !!</p>;
  }

  return (
    <>
      <Heading title="Image Carousel" />
      <div className="mt-5 flex flex-row justify-center">
        <button className="px-2 cursor-pointer" onClick={() => handkeMove(-1)}>
          <ChevronLeft />
        </button>
        <div>
          <img src={images[imgIndex].src} alt={images[imgIndex].alt} />
        </div>
        <button className="px-2 cursor-pointer" onClick={() => handkeMove(+1)}>
          <ChevronRight />
        </button>
      </div>
      <div className="mt-3 flex flex-row justify-center gap-x-2">
        {images.map((_, i) => (
          <button
            key={i}
            className={`${imgIndex === i ? "border-green-400" : "border-gray-400"} border-6  rounded cursor-pointer`}
            onClick={() => setImageIndex(i)}
          />
        ))}
      </div>
    </>
  );
}
