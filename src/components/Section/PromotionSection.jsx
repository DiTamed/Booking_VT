import React from "react";
import { useNavigate } from "react-router-dom";
import ServiceCard from "../card/SevriceCard";

const PromotionSection = ({ title, services, onViewAll }) => {
  const navigate = useNavigate();

  const handleClick = () =>{
    navigate("/booking")
  }
  return (
    <div className="w-full px-4 mb-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <h2 className="text-[17px] font-medium">{title}</h2>
        </div>
        <button
          className="text-[12px] text-[#0F777D] font-normal hover:underline"
          onClick={onViewAll}
        >
          Xem tất cả
        </button>
      </div>

      {/* Services scroll */}
      <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            image={service.image}
            title={service.title}
            onBooking={() => handleClick()}
          />
        ))}
      </div>
    </div>
  );
};

export default PromotionSection;
