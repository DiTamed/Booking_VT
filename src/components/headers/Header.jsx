import React from "react";
import { useLocation } from "react-router-dom";
import PrimaryHeader from "./PrimaryHeader";
import SearchHeader from "./SearchHeader";
import TitleHeader from "./TitleHeader";
import UserHeader from "./UserHeader";

const Header = () => {
  const location = useLocation();

  // Cấu hình header cho từng route
  const getHeaderType = () => {
    switch (location.pathname) {
      case "/":
        return "primary"; // Header với tên app + search
      case "/explore":
        return "title"; // Header với title + back button
      case "/schedule":
        return "title"; // Header với title + back button
      case "/profile":
        return "user"; // Header với thông tin user
      case "/booking":
        return "title"; // Header với title
      case "/booking-form":
        return "title"; // Header với title
      case "/blog/all":
        return "title"; // Header với title
      case "/blog/article":
        return "title"; // Header với title
      case "/survey":
        return "title"; // Header với title + back button
      case "/category":
        return "search"; // Header chỉ có search
      default:
        return "primary";
    }
  };

  // Cấu hình props cho từng loại header
  const getHeaderProps = () => {
    switch (location.pathname) {
      case "/schedule":
        return { title: "Lịch khám của tôi", showBack: true };
      case "/booking":
        return { title: "Đặt lịch khám", showBack: true };
      case "/booking-form":
        return { title: "Đặt lịch khám", showBack: true };
      case "/explore":
        return { title: "Tất cả dịch vụ", showBack: true };
      case "/survey":
        return { title: "Khảo sát", showBack: true };
      case "/category":
        return { placeholder: "Tìm kiếm danh mục..." };
       case "/blog/all":
        return { title: "Tất cả bài viết", showBack: true };
         case "/blog/article":
        return { title: "Tin tức", showBack: true };
      default:
        return {};
    }
  };

  const headerType = getHeaderType();
  const headerProps = getHeaderProps();

  // Render header tương ứng
  const renderHeader = () => {
    switch (headerType) {
      case "primary":
        return <PrimaryHeader />;
      case "search":
        return <SearchHeader {...headerProps} />;
      case "title":
        return <TitleHeader {...headerProps} />;
      case "user":
        return <UserHeader />;
      default:
        return <PrimaryHeader />;
    }
  };

  return renderHeader();
};

export default Header;
