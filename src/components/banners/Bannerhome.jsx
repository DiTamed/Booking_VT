import React, { useState, useEffect } from "react";
import { useAtomValue } from "jotai";
import { assets } from "../../assets/assets";
import { userAtom } from "../../Atom/UserAtom";

const BannerHome = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const user = useAtomValue(userAtom);

  const banners = [
    { id: 1, image: assets.banner1, alt: "Chăm sóc sức khỏe toàn diện" },
    { id: 2, image: assets.banner2, alt: "Đội ngũ bác sĩ chuyên nghiệp" },
    { id: 3, image: assets.banner3, alt: "Thiết bị hiện đại" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [banners.length]);

  const handleTouchStart = (e) => setTouchStart(e.targetTouches[0].clientX);
  const handleTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX);
  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 75)
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    if (touchStart - touchEnd < -75)
      setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  return (
    <div className="w-full ">
      {/* User info */}
      <div className="flex items-center gap-3 px-4 pt-4 pb-2">
        {/* Avatar */}
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white flex-shrink-0">
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt="avatar"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-white/30 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
              </svg>
            </div>
          )}
        </div>

        {/* Greeting */}
        <div className="flex-1">
          {user ? (
            <>
              <p className="text-[#00D4C8] text-[11px]">Xin chào</p>
              <p className="text-[#00D4C8] font-semibold text-[14px] leading-tight">
                {user.name || "Khách"}
              </p>
            </>
          ) : (
            <>
              <div className="h-3 w-16 bg-white/30 animate-pulse rounded mb-1" />
              <div className="h-4 w-24 bg-white/30 animate-pulse rounded" />
            </>
          )}
        </div>

        {/* Phone */}
        {user?.phone && (
          <div className="bg-white/20 px-3 py-1 rounded-full">
            <p className="text-white text-[11px] font-medium">{user.phone}</p>
          </div>
        )}
      </div>

      {/* Banner slider */}
      <div
        className="relative w-full overflow-hidden"
        style={{ height: "180px" }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="relative h-full flex items-center justify-center px-4">
          {banners.map((banner, index) => {
            const isActive = index === currentSlide;
            const offset = index - currentSlide;
            return (
              <div
                key={banner.id}
                className={`absolute transition-all duration-500 ease-in-out rounded-lg shadow-md overflow-hidden ${
                  isActive ? "w-full z-10" : "w-[90%] z-0"
                }`}
                style={{
                  height: "160px",
                  transform: `translateX(${offset * 100}%) scale(${isActive ? 1 : 0.9})`,
                  opacity: isActive ? 1 : 0.5,
                }}
              >
                <img
                  src={banner.image}
                  alt={banner.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            );
          })}
        </div>

        {/* Dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide ? "bg-white w-6" : "bg-white/50 w-2"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BannerHome;
