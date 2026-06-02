import React from "react";
import { useNavigate,useLocation } from "zmp-ui";
import { icon } from "../../assets/assets";

const BottomNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    {
      id: "home",
      label: "Trang chủ",
      icon: icon.ic_home,
      iconActive: icon.ic_home_active,
      path: "/",
    },
    {
      id: "explore",
      label: "Khám phá",
      icon: icon.ic_explore,
      iconActive: icon.ic_explore_active,
      path: "/explore",
    },
    {
      id: "booking",
      label: "",
      icon: icon.ic_add,
      isCenter: true,
      path: "/booking",
    },
    {
      id: "schedule",
      label: "Lịch khám",
      icon: icon.ic_schedule,
      iconActive: icon.ic_schedule_active,
      path: "/schedule",
    },
    {
      id: "profile",
      label: "Cá nhân",
      icon: icon.ic_profile,
      iconActive: icon.ic_profile_active,
      path: "/profile",
    },
  ];

  const handleNavClick = (item) => {
    navigate(item.path);
  };

  // Check if current path matches nav item path
  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
      <div className="flex items-end justify-around h-16 px-2 relative pb-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavClick(item)}
            className={`flex flex-col items-center justify-center flex-1 ${
              item.isCenter ? "relative -top-6" : ""
            }`}
          >
            {item.isCenter ? (
              <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#00B4C4] to-[#00BEAD] flex items-center justify-center shadow-lg">
                <img src={item.icon} alt="add" className="w-7 h-7" />
              </div>
            ) : (
              <>
                <img
                  src={isActive(item.path) ? item.iconActive : item.icon}
                  alt={item.label}
                  className="w-6 h-6 mb-1"
                />
                <span
                  className={`text-xs ${
                    isActive(item.path)
                      ? "text-[#009287] font-semibold"
                      : "text-gray-500"
                  }`}
                >
                  {item.label}
                </span>
              </>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default BottomNavigation;