import React from "react";
import SearchInput from "../inputs/SearchInput";

const PrimaryHeader = () => {
  return (
    <div className="w-full py-4 px-6 pt-9 bg-[#E6F9F7] text-[#009287] text-[15px]">
      <span>
        <span className="text-[17px] font-semibold">Vạn Thành Healthcare </span>
        | Chào bạn
      </span>
      <div className="flex items-center justify-center w-full">
        <SearchInput className="mt-3 w-full" />
      </div>
    </div>
  );
};

export default PrimaryHeader;
