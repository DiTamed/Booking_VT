import React from "react";

const ScheduleCard = ({ title, date, username, phone, branch, time, department, service }) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    return d.toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const formatTime = (timeStr) => {
    if (!timeStr) return "";
    // Nếu là ISO string thì lấy giờ từ đó
    if (timeStr.includes("T")) {
      const d = new Date(timeStr);
      return d.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
    }
    // Nếu là "08:00:00" thì cắt bỏ giây
    return timeStr.slice(0, 5);
  };

  return (
    <div className="p-4 rounded-[10px] shadow-lg border border-[#EBEDEF] bg-white">
      <div className="flex flex-row justify-between items-center">
        <span className="text-[15px] font-semibold">{title}</span>
        <span className="text-[15px] font-semibold text-[#00C4B7]">
          {formatDate(date)}
        </span>
      </div>
      <div className="h-[1px] bg-[#EBEDEF] mt-2"></div>
      <div className="mt-2">
        <div className="flex justify-between p-2 text-[13px] text-[#676767] font-normal">
          {/* Cột trái - Label */}
          <div className="space-y-[18px]">
            <p>Họ và tên</p>
            <p>Số điện thoại</p>
            <p>Chi nhánh</p>
            <p>Thời gian khám</p>
            <p>Khoa</p>
            <p>Dịch vụ</p>
          </div>

          {/* Cột phải - Value */}
          <div className="space-y-[18px] text-right text-black font-medium">
            <p>{username}</p>
            <p>{phone}</p>
            <p>{branch}</p>
            <p>{formatTime(time)}</p>
            <p>{department}</p>
            <p>{service}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleCard;