import React from "react";
import { Suspense } from "react";
import { useAtomValue, useSetAtom } from "jotai";
import { useNavigate } from "react-router-dom";
import CardPost from "../card/CardPost";
import {
  blogArticlesFamily,
  selectedArticleAtom,
  blogSectionsConfig,
} from "../../Atom/BlogAtom";

const PostList = ({ blogId }) => {
  const post = useAtomValue(blogArticlesFamily(blogId));
  const setSelectedArticle = useSetAtom(selectedArticleAtom);
  const navigate = useNavigate();

  const handleDetail = (post) => {
    const section = blogSectionsConfig.find((s) => s.id === blogId);
    setSelectedArticle({
      blogId: blogId,
      articleId: post.id,
      site: section?.site ?? "site1",
    });
    navigate("blog/article");
  };
  return (
    <div className="flex gap-3 overflow-x-auto scrollbar-hide">
      {post.map((post) => (
        <CardPost
          key={post.id}
          image={post.image}
          title={post.title}
          onDetail={() => handleDetail(post)}
        />
      ))}
    </div>
  );
};
const PostListSkeleton = () => (
  <div className="flex gap-3 overflow-x-auto scrollbar-hide">
    {[1, 2, 3].map(
      (
        _idx, // 👈 đổi tên biến
      ) => (
        <div
          key={_idx}
          className="bg-gray-200 animate-pulse rounded-lg flex-shrink-0"
          style={{ width: "147px", height: "231px" }}
        />
      ),
    )}
  </div>
);
const PostSection = ({ blogId, title, onViewAll }) => {
  return (
    <div className="w-full px-4 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-[17px] font-medium">{title}</h2>
        <button
          className="text-[12px] text-[#0F777D] font-normal hover:underline"
          onClick={onViewAll}
        >
          Xem tất cả
        </button>
      </div>
      <Suspense fallback={<PostListSkeleton />}>
        <PostList blogId={blogId} />
      </Suspense>
    </div>
  );
};
export default PostSection;
