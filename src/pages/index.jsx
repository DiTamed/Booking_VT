import React from "react";
import { useSetAtom } from "jotai";
import { useNavigate } from "react-router-dom";
import BannerHome from "../components/banners/Bannerhome";
import ButtonPrimary from "../components/buttons/ButtonPrimary";
import { icon } from "../assets/assets";
import PostSection from "../components/Section/PostSection";
import { blogSectionsConfig, selectedBlogIdAtom } from "../Atom/BlogAtom";
import PromotionSection from "../components/Section/PromotionSection";
import { promotionData, hotDealsData } from "../data/promotionData";

function HomePage() {
  const navigate = useNavigate();
  const setSelectedBlogId = useSetAtom(selectedBlogIdAtom);
  const handleViewAll = (blogId) => {
    setSelectedBlogId(blogId); // lưu blogId vào atom
    navigate("/blog/all"); // chuyển trang
  };

  const menuItems = [
    {
      icon: icon.ic_booking,
      title: "Đặt lịch",
      subtitle: "Khám bệnh",
      path: "/booking",
    },
    {
      icon: icon.ic_survey,
      title: "Khảo sát",
      subtitle: "Đánh giá",
      path: "/survey",
    },
    {
      icon: icon.ic_history,
      title: "Lịch sử",
      subtitle: "Hồ sơ",
      path: "/schedule",
    },
    {
      icon: icon.ic_category,
      title: "Danh mục",
      subtitle: "Thông tin",
      path: "/category/kham-tong-quat",
    },
  ];

  return (
    <div className="bg-white dark:bg-black pb-20">
      <BannerHome />

      <div className="flex flex-col space-y-6 pt-6">
        {/* Button Grid */}
        <div className="grid grid-cols-2 gap-4 px-4 w-full">
          {menuItems.map((item, index) => (
            <ButtonPrimary
              key={index}
              icon={item.icon}
              subtitle={item.subtitle}
              onClick={() => navigate(item.path)}
            >
              {item.title}
            </ButtonPrimary>
          ))}
        </div>

        {/* Promotions - Ưu đãi đặc biệt */}
        <PromotionSection
          title={promotionData.title}
          services={promotionData.services}
          onViewAll={() => handleViewAll(promotionData.id)}
        />

        {/* Hot Deals */}
        <PromotionSection
          title={hotDealsData.title}
          services={hotDealsData.services}
          onViewAll={() => handleViewAll(hotDealsData.id)}
        />

        {/* Post Sections */}
        <div className="w-full flex flex-col space-y-2">
          {blogSectionsConfig.map((section) => (
            <PostSection
              key={section.id}
              blogId={section.id}
              title={section.title}
              onViewAll={() => handleViewAll(section.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default HomePage;
