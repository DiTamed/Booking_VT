import React from "react";

const ServiceCard = ({ image, title, onBooking }) => {
  return (
    <div
      className="bg-white rounded-lg shadow-md flex-shrink-0 overflow-hidden"
      style={{ width: "150px" }}
    >
      {/* Image với discount badge */}
      <div className="relative">
        <img
          src={image}
          alt={title}
          className="w-full h-40 object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-[15px] font-semibold line-clamp-2 mb-4">
          {title}
        </h3>

        {/* Button */}
        <button
          onClick={onBooking}
          className="w-full bg-[#00B6B5] text-white py-2 rounded-lg font-medium hover:bg-[#009a99] transition-colors"
        >
          Đặt lịch ngay
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;