import React from "react";

const ButtonPrimary = ({
  children,
  subtitle,
  onClick,
  className,
  icon,
  iconClassName,
}) => {
  return (
    <button
      onClick={onClick}
      className={`bg-white shadow-md rounded-2xl p-2 flex items-center gap-3 hover:shadow-lg transition-shadow ${className}`}
    >
      {icon && (
        <div
          className={`bg-gradient-to-r from-[#00B4C4] to-[#00BEAD] rounded-2xl p-4 flex items-center justify-center ${iconClassName}`}
        >
          <img src={icon} alt="icon" className="w-8 h-8" />
        </div>
      )}
      <div className="flex flex-col items-start text-left">
        <span className="text-[#333333] font-medium text-[15px]">
          {children}
        </span>
        {subtitle && (
          <span className="text-[#999999] text-[12px] mt-0.5">{subtitle}</span>
        )}
      </div>
    </button>
  );
};

export default ButtonPrimary;
