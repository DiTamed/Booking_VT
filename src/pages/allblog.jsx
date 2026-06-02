// pages/AllBlogPage.jsx
import React, { Suspense, useEffect } from "react";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { useNavigate } from "react-router-dom";
import {
  selectedBlogIdAtom,
  allArticlesAtom,
  blogSectionsConfig,
  blogRefreshAtom,
  selectedArticleAtom,
} from "../Atom/BlogAtom";
import CardPost from "../components/card/CardPost";

const BlogGrid = () => {
  const articles = useAtomValue(allArticlesAtom);
  const selectedBlogId = useAtomValue(selectedBlogIdAtom);
  const setSelectedArticle = useSetAtom(selectedArticleAtom);
  const navigate = useNavigate();

  const handleDetail = (post) => {
    const section = blogSectionsConfig.find((s) => s.id === selectedBlogId);
    setSelectedArticle({
      blogId: selectedBlogId,
      articleId: post.id,
      site: section?.site ?? "site1",
    });
    navigate("/blog/article");
  };

  if (articles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-400">
        <span className="text-sm">Không có bài viết nào</span>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 px-4">
      {articles.map((post) => (
        <CardPost
          key={post.id}
          image={post.image}
          title={post.title}
          style={{ width: "100%", height: "231px" }}
          onDetail={() => handleDetail(post)}
        />
      ))}
    </div>
  );
};

const BlogGridSkeleton = () => (
  <div className="grid grid-cols-2 gap-3 px-4">
    {Array.from({ length: 6 }).map((_, idx) => (
      <div
        key={idx}
        className="bg-gray-200 animate-pulse rounded-lg"
        style={{ width: "100%", height: "231px" }}
      />
    ))}
  </div>
);

const AllBlogPage = () => {
  const navigate = useNavigate();
  const [selectedBlogId, setSelectedBlogId] = useAtom(selectedBlogIdAtom);
  const setRefresh = useSetAtom(blogRefreshAtom);

  useEffect(() => {
    setRefresh((prev) => prev + 1);
  }, [selectedBlogId]);

  const currentSection = blogSectionsConfig.find(
    (s) => s.id === selectedBlogId,
  );

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Filter tabs */}
      <div className="flex gap-2 px-4 py-3 overflow-x-auto scrollbar-hide border-b">
        {blogSectionsConfig.map((section) => (
          <button
            key={section.id}
            onClick={() => setSelectedBlogId(section.id)}
            className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              selectedBlogId === section.id
                ? "bg-[#00B6B5] text-white"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {section.title}
          </button>
        ))}
      </div>

      {/* Grid bài viết */}
      <div className="pt-4">
        <Suspense fallback={<BlogGridSkeleton />}>
          <BlogGrid />
        </Suspense>
      </div>
    </div>
  );
};

export default AllBlogPage;
