import React, { useState, Suspense } from "react";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { useNavigate } from "react-router-dom";
import { icon } from "../../assets/assets";
import {
  searchQueryAtom,
  searchSubmittedAtom,
  searchResultsAtom,
  selectedArticleAtom,
} from "../../Atom/BlogAtom";

const SearchResults = ({ onClose }) => {
  const results = useAtomValue(searchResultsAtom);
  const setSelectedArticle = useSetAtom(selectedArticleAtom);
  const navigate = useNavigate();

  if (results.length === 0) {
    return (
      <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-lg border border-gray-100 z-50 p-4 text-sm text-gray-400 text-center">
        Không tìm thấy bài viết nào
      </div>
    );
  }

  const handleSelect = (item) => {
    setSelectedArticle({
      blogId: item.blogId,
      articleId: item.id,
      site: item.site ?? "site1",
    });
    onClose();
    navigate("/blog/article");
  };

  return (
    <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-lg border border-gray-100 z-50 max-h-72 overflow-y-auto">
      {results.map((item) => (
        <button
          key={item.id}
          onMouseDown={(e) => {
            e.preventDefault();
            handleSelect(item);
          }}
          className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 border-b border-gray-50 last:border-0 text-left"
        >
          {item.image && (
            <img
              src={item.image}
              alt={item.title}
              className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
            />
          )}
          <span className="text-sm text-[#141415] font-medium line-clamp-2">
            {item.title}
          </span>
        </button>
      ))}
    </div>
  );
};

const SearchResultsSkeleton = () => (
  <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-lg border border-gray-100 z-50 p-3 space-y-2">
    {[1, 2, 3].map((i) => (
      <div key={i} className="flex items-center gap-3">
        <div className="w-12 h-12 bg-gray-200 animate-pulse rounded-lg flex-shrink-0" />
        <div className="flex-1 h-4 bg-gray-200 animate-pulse rounded" />
      </div>
    ))}
  </div>
);

const SearchInput = ({ className, placeholder = "Tìm kiếm tin tức..." }) => {
  const [query, setQuery] = useAtom(searchQueryAtom);
  const setSubmitted = useSetAtom(searchSubmittedAtom);
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    setSubmitted(value); // 👈 realtime: gõ đến đâu search đến đó
  };

  const handleClear = () => {
    setQuery("");
    setSubmitted("");
    setIsFocused(false);
  };

  const showResults = isFocused && query.trim().length > 0;

  return (
    <div className={`w-full items-center bg-[#E6F9F7] relative ${className}`}>
      <div className="relative">
        <img
          src={icon.ic_search}
          alt="search icon"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
        />
        <input
          type="text"
          value={query}
          placeholder={placeholder}
          className="w-full px-4 py-2 pl-10 pr-10 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#009287]"
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        {query && (
          <button
            onMouseDown={(e) => {
              e.preventDefault();
              handleClear();
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        )}
      </div>

      {showResults && (
        <Suspense fallback={<SearchResultsSkeleton />}>
          <SearchResults onClose={handleClear} />
        </Suspense>
      )}
    </div>
  );
};

export default SearchInput;