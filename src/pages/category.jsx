import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CategoryTab from "../components/tabs/CategoryTab";
import { categoryData } from "../data/categoryData";
import { serviceContent } from "../data/serviceContent";

const CategoryPage = () => {
  const navigate = useNavigate();
  const { categoryType } = useParams();

  const [activeCategory, setActiveCategory] = useState(
    categoryType || "kham-tong-quat",
  );
  const [fadeIn, setFadeIn] = useState(true);

  // Chỉ update khi URL thay đổi từ bên ngoài (ví dụ từ ExplorePage)
  useEffect(() => {
    if (categoryType) {
      setFadeIn(false);
      setTimeout(() => {
        setActiveCategory(categoryType);
        setFadeIn(true);
      }, 150);
    }
  }, [categoryType]);

  const labelToPath = (label) => {
    const pathMap = {
      "Khám tổng quát": "kham-tong-quat",
      "Xét nghiệm": "xet-nghiem",
      "Khám sức khỏe": "kham-suc-khoe",
      "Nha khoa": "nha-khoa",
      "Phụ - sản": "phu-san",
      "Dịch vụ": "dich-vu",
      "Dành cho trẻ em": "tre-em",
    };
    return pathMap[label] || "kham-tong-quat";
  };

  // CHỈ thay đổi state, KHÔNG navigate
  const handleCategoryClick = (label) => {
    const path = labelToPath(label);
    if (path === activeCategory) return;
    
    // Fade out -> change content -> fade in
    setFadeIn(false);
    setTimeout(() => {
      setActiveCategory(path);
      setFadeIn(true);
    }, 150);
  };

  const currentContent =
    serviceContent[activeCategory] || serviceContent["kham-tong-quat"];

  const handleContact = (service) => {
    console.log("Liên hệ về dịch vụ:", service.name);
    navigate("/booking");
  };

  return (
    <div className="pb-20 bg-white dark:bg-black">
      {/* Category Tabs - Giữ nguyên hoàn toàn */}
      <div className="flex overflow-x-auto gap-3 px-4 py-4 border-b scrollbar-hide bg-white dark:bg-black">
        {categoryData.map((category) => {
          const path = labelToPath(category.label);
          return (
            <CategoryTab
              key={category.id}
              icon={category.icon}
              label={category.label}
              isActive={activeCategory === path}
              onClick={() => handleCategoryClick(category.label)}
            />
          );
        })}
      </div>

      {/* Content - Với fade animation */}
      <div 
        className={`p-4 transition-opacity duration-300 ${
          fadeIn ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <h2 className="text-xl font-bold mb-4">{currentContent.title}</h2>

        <div className="grid grid-cols-2 gap-4">
          {currentContent.services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <img
                src={service.image}
                alt={service.name}
                className="w-full h-32 object-cover"
              />
              <div className="p-3">
                <h3 className="text-sm font-semibold mb-3 line-clamp-2 h-10">
                  {service.name}
                </h3>
                <button
                  onClick={() => handleContact(service)}
                  className="w-full bg-[#00B6B5] text-white py-2 rounded-lg text-sm font-medium hover:bg-[#009a99] transition-colors"
                >
                  Liên hệ
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;