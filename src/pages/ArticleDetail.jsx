// pages/ArticleDetailPage.jsx
import React, { Suspense } from "react";
import { useAtomValue } from "jotai";
import { useNavigate } from "react-router-dom";
import { articleDetailAtom } from "../Atom/BlogAtom";

const ArticleContent = () => {
  const article = useAtomValue(articleDetailAtom);

  if (!article)
    return (
      <div className="flex justify-center py-20 text-gray-400 text-sm">
        Không tìm thấy bài viết
      </div>
    );

  return (
    <div className="px-4 pb-10">
      {/* Ảnh đại diện */}
      {article.image?.src && (
        <img
          src={article.image.src}
          alt={article.title}
          className="w-full rounded-lg mb-4"
          style={{ maxHeight: "220px", objectFit: "cover" }}
        />
      )}

      {/* Tiêu đề */}
      <h1 className="text-[18px] font-bold text-gray-800 mb-2">
        {article.title}
      </h1>

      {/* Meta: tác giả + ngày */}
      <div className="flex items-center gap-2 text-[12px] text-gray-400 mb-4">
        <span>{article.author}</span>
        <span>•</span>
        <span>
          {new Date(article.published_at).toLocaleDateString("vi-VN")}
        </span>
      </div>

      <div className="w-full h-px bg-gray-100 mb-4" />

      {/* Nội dung HTML */}
      <div
        className="prose prose-sm max-w-none text-gray-700 text-[14px] leading-relaxed"
        dangerouslySetInnerHTML={{ __html: article.body_html }}
      />
    </div>
  );
};

const ArticleSkeleton = () => (
  <div className="px-4 pt-2 animate-pulse">
    <div className="w-full h-48 bg-gray-200 rounded-lg mb-4" />
    <div className="h-5 bg-gray-200 rounded w-3/4 mb-2" />
    <div className="h-5 bg-gray-200 rounded w-1/2 mb-4" />
    <div className="space-y-2">
      {Array.from({ length: 6 }).map((_, idx) => (
        <div key={idx} className="h-4 bg-gray-200 rounded w-full" />
      ))}
    </div>
  </div>
);

const ArticleDetailPage = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-screen pb-20">
    

      <div className="pt-4">
        <Suspense fallback={<ArticleSkeleton />}>
          <ArticleContent />
        </Suspense>
      </div>
    </div>
  );
};

export default ArticleDetailPage;
