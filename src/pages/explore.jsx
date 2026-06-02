import React from "react";
import { useNavigate } from "react-router-dom";
import { categoryIcon } from "../assets/assets";

const ExplorePage = () => {
  const navigate = useNavigate();

  const categories = [
    {
      id: 1,
      icon: categoryIcon.ic_kham_tong_quat,
      label: "Khám tổng quát",
      type: "kham-tong-quat",
    },
    {
      id: 2,
      icon: categoryIcon.ic_xet_nghiem,
      label: "Xét nghiệm",
      type: "xet-nghiem",
    },
    {
      id: 3,
      icon: categoryIcon.ic_kham_suc_khoe,
      label: "Khám sức khỏe",
      type: "kham-suc-khoe",
    },
    {
      id: 4,
      icon: categoryIcon.ic_nha_khoa,
      label: "Nha khoa",
      type: "nha-khoa",
    },
    {
      id: 5,
      icon: categoryIcon.ic_phu_san,
      label: "Phụ - sản",
      type: "phu-san",
    },
    {
      id: 6,
      icon: categoryIcon.ic_dich_vu,
      label: "Dịch vụ",
      type: "dich-vu",
    },
    {
      id: 7,
      icon: categoryIcon.ic_kid,
      label: "Dành cho trẻ em",
      type: "tre-em",
    },
  ];

  const handleCategoryClick = (type) => {
    navigate(`/category/${type}`);
  };

  return (
    <div className="pb-20 bg-white dark:bg-black">
      <div className="px-4 py-4 gap-4 flex flex-row items-center">
        <div className="w-[5px] h-[21px] bg-[#1DBD8F] rounded-full"></div>
        <span className="text-[20px] font-medium">Tất cả dịch vụ</span>
      </div>

      {/* Grid explore */}
      <div className="grid grid-cols-4 gap-4 px-4">
        {categories.map((category) => (
          <div
            key={category.id}
            onClick={() => handleCategoryClick(category.type)}
            className="flex flex-col items-center justify-center gap-2 p-3 cursor-pointer hover:bg-gray-50 rounded-lg transition-colors active:scale-95"
          >
            <div className="w-12 h-12 flex items-center justify-center">
              <img
                src={category.icon}
                alt={category.label}
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-xs text-center font-medium text-gray-700 line-clamp-2">
              {category.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExplorePage;
