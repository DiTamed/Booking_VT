import React from "react";

const CategoryTab = ({ icon, label, isActive, onClick }) => {
  return (
    <div
      className={`flex flex-col items-center justify-center p-4 cursor-pointer rounded-lg transition-all min-w-[90px] flex-shrink-0 relative ${
        isActive 
          ? "bg-[#E0F7F4] text-[#009287]" 
          : "text-gray-500 hover:bg-gray-50"
      }`}
      onClick={onClick}
    >
      <img 
        src={icon} 
        alt={label} 
        className={`w-10 h-10 mb-2 ${isActive ? "opacity-100" : "opacity-60"}`} 
      />
      <span className={`text-xs text-center whitespace-nowrap ${isActive ? "font-semibold" : ""}`}>
        {label}
      </span>
      
      {/* Border dưới khi active */}
      {isActive && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#0F777D] rounded-full"></div>
      )}
    </div>
  );
};

export default CategoryTab;