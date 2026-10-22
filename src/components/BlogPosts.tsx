import { blogpostdata, type BlogPost } from "../utils/blogpostsData";
import Heading from "./shared/Heading";

const BlogPostCard = (props: BlogPost) => {
  return (
    <div className="flex flex-col p-3 gap-y-3 bg-gray-50 border border-gray-300 rounded-xl shadow-2xl w-1/3">
      <h2 className="font-extrabold text-lg">{props.title}</h2>
      <p>{props.body}</p>
      <div className="flex flex-row gap-x-4 text-blue-800">
        {props.tags.map((item, i) => (
          <span key={i}>#{item}</span>
        ))}
      </div>

      <p className="text-sm text-gray-500">
        👍 {props.reactions.likes} | 👎 {props.reactions.dislikes} | 👁️{" "}
        {props.views}
      </p>
    </div>
  );
};

export default function BlogPosts() {
  return (
    <div>
      <Heading title="Blog Posts" />
      <div className="flex flex-col items-center gap-y-3">
        {blogpostdata.map((item) => (
          <BlogPostCard
            key={item.id}
            title={item.title}
            body={item.body}
            tags={item.tags}
            reactions={item.reactions}
            views={item.views}
          />
        ))}
      </div>
    </div>
  );
}
