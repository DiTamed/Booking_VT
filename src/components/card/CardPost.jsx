import React from "react";
import { assets } from "../../assets/assets";

const CardPost = ({ image, title, onDetail, style = {} }) => {
  return (
    <div
      className="bg-white rounded-lg shadow-md flex-shrink-0 "
      style={{ width: "150px", height: "231px", ...style }}
    >
      <img
        src={image || assets.default_image}
        alt={title}
        className="w-full rounded-t-lg"
        style={{ height: "148px", objectFit: "cover" }}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = assets.default_image;
        }}
      />
      <div
        className="p-2 flex flex-col"
        style={{ height: "calc(231px - 148px)" }}
      >
        <span className="text-[14px] font-semibold line-clamp-2">{title}</span>
        <button
          onClick={onDetail}
          className="mt-auto bg-[#00B6B5] text-white px-2 py-1 rounded text-xs"
        >
          Xem chi tiết
        </button>
      </div>
    </div>
  );
};

export default CardPost;
