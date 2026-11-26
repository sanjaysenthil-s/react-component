import { Star } from "lucide-react";
import Heading from "./shared/Heading";
import { useState } from "react";

type ArticleProps = {
  no: number;
  onBookmark: (id: number) => void;
  isBookmark: boolean;
};
const Articles = ({ no, isBookmark, onBookmark }: ArticleProps) => {
  return (
    <>
      <div className="flex flex-row justify-between mt-2 gap-y-2 p-2 border border-gray-400 rounded">
        <div>
          <h3 className="font-bold">Articles-{no}</h3>
          <p>This is the content of article {no}</p>
        </div>
        <button onClick={() => onBookmark(no)} className="cursor-pointer">
          <Star fill={isBookmark ? "#b08a54" : "none"} strokeWidth="1px" />
        </button>
      </div>
    </>
  );
};

const listOfArticles = Array.from({ length: 25 }, (_, i) => i + 1);

export default function PaginatedBookmarkList() {
  const [currentPage, setCurrentPage] = useState(1);
  const [bookmarkId, setBookmarkId] = useState<number[]>([]);
  const [showBookMark, setShowBookmark] = useState(false);
  const itemsPerPage = 5;
  const startIndex = (currentPage - 1) * itemsPerPage;

  const filteredArticles = showBookMark
    ? listOfArticles.filter((id) => bookmarkId.includes(id))
    : listOfArticles;

  const totalPages = Math.ceil(filteredArticles.length / itemsPerPage);
  const currentItems = filteredArticles.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const handlePage = (i: number) => {
    setCurrentPage((prev) => prev + i);
  };

  const handleBookmark = (id: number) => {
    setBookmarkId((prev) => {
      if (prev.includes(id)) {
        return prev.filter((prevId) => prevId !== id);
      }
      return [...prev, id];
    });
  };

  const handleFilter = () => {
    setShowBookmark((prev) => !prev);
    setCurrentPage(1);
  };
  return (
    <div className="flex flex-col items-center gap-y-2">
      <Heading title="Paginated Bookmark List" />
      <div className="border border-gray-200 shadow-md p-5 w-full">
        <div className=" flex justify-end">
          <input
            type="checkbox"
            className="border border-gray-200 mr-2"
            id="bookmark"
            checked={showBookMark}
            onChange={handleFilter}
          />
          <label htmlFor="bookmark">Show only bookmarked</label>
        </div>

        {currentItems.length === 0 ? (
          <p>No Articles to Display</p>
        ) : (
          currentItems.map((item) => (
            <Articles
              no={item}
              isBookmark={bookmarkId.includes(item)}
              onBookmark={handleBookmark}
            />
          ))
        )}
      </div>
      <div className="flex flex-row justify-between w-full">
        <button
          disabled={currentPage === 1}
          onClick={() => handlePage(-1)}
          className="cursor-pointer"
        >
          Prev
        </button>
        <p>
          Page {currentPage} of {totalPages}
        </p>
        <button
          disabled={currentPage === totalPages}
          onClick={() => handlePage(+1)}
          className="cursor-pointer"
        >
          Next
        </button>
      </div>
    </div>
  );
}
