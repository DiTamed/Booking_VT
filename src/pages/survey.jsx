import React from "react";

const SurveyPage = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6">
      {/* Icon */}
      <div className="w-24 h-24 rounded-full bg-[#E6F9F7] flex items-center justify-center mb-6">
        <svg
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#00B6B5"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
          <rect x="9" y="3" width="6" height="4" rx="1" />
          <path d="M9 12h6" />
          <path d="M9 16h4" />
        </svg>
      </div>

      {/* Text */}
      <h1 className="text-[22px] font-bold text-[#141415] mb-2">
        Sắp ra mắt
      </h1>
      <p className="text-sm text-gray-400 text-center leading-relaxed max-w-[260px]">
        Tính năng khảo sát đánh giá đang được phát triển. Vui lòng quay lại
        sau!
      </p>

      {/* Decorative dots */}
      <div className="flex gap-2 mt-8">
        <div className="w-2 h-2 rounded-full bg-[#00B6B5]" />
        <div className="w-2 h-2 rounded-full bg-[#00B6B5] opacity-50" />
        <div className="w-2 h-2 rounded-full bg-[#00B6B5] opacity-25" />
      </div>
    </div>
  );
};

export default SurveyPage;