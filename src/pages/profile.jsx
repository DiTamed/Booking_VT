import React from "react";
import { useNavigate } from "react-router-dom";
import { openChat } from "zmp-sdk/apis";
import { icon } from "../assets/assets";

const ProfilePage = () => {
  const navigate = useNavigate();

  const hanldeClick = (path) => {
    navigate(path);
  };

  const contactZaloOA = async () => {
    try {
      await openChat({
        type: "oa",
        id: "711654213394771377",
        message: "Xin chào, tôi muốn tư vấn dịch vụ"
      });
    } catch (error) {
      console.error("Lỗi khi mở chat Zalo OA:", error);
    }
  };

  return (
    <div className="p-4 flex flex-col gap-6 bg-white dark:bg-black">
      <button
        onClick={() => hanldeClick("/schedule")}
        className="flex flex-row justify-between items-center p-2 rounded-lg"
      >
        <p className="text-sm text-[#101D20] dark:text-white font-bold">
          Lịch sử khám bệnh
        </p>
        <img src={icon.ic_schedule} alt="arrow right" className="w-6 h-6" />
      </button>

      <button
        onClick={contactZaloOA}
        className="flex flex-row justify-between items-center p-2 rounded-lg">
        <p className="text-sm text-[#101D20] dark:text-white font-bold">
          Liên hệ
        </p>
        <img src={icon.ic_chat_zalo} alt="arrow right" className="w-6 h-6" />
      </button>

      <button className="flex flex-row justify-between items-center p-2 rounded-lg">
        <p className="text-sm text-[#101D20] dark:text-white font-bold">
          Hệ thống phòng khám
        </p>
        <img src={icon.ic_location} alt="arrow right" className="w-6 h-6" />
      </button>
    </div>
  );
};
export default ProfilePage;