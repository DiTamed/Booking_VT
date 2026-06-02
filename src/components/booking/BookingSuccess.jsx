import React from "react";
import { icon } from "../../assets/assets";
const BookingSuccessCard = ({
  name = "Nguyễn Văn A",
  clinic = "Nha Khoa Văn Thành - CN Biên Hòa 1",
  department = "Nha khoa",
  appointmentTime = "Thứ 4 - 11.02.2026 - 10:00",
  serviceType = "Khám bệnh / Khám tân đầu",
  onViewSchedule,
}) => {
  return (
    <div className="bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 flex flex-col items-center">
        {/* Success Icon */}
        <div className="w-20 h-20 bg-[#00B6B5] rounded-full flex items-center justify-center mb-4 relative">
          <svg
            className="w-10 h-10 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M5 13l4 4L19 7"
            />
          </svg>
          {/* Decorative elements */}
          <div className="absolute -top-2 -right-2 w-4 h-4 bg-[#00B6B5] rounded-full opacity-50"></div>
          <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-[#00B6B5] rounded-full opacity-50"></div>
        </div>

        {/* Success Title */}
        <h2 className="text-xl font-bold text-[#141415] dark:text-white mb-8">
          Đặt lịch thành công
        </h2>

        {/* Information List */}
        <div className="w-full space-y-4 mb-8">
          {/* Tên */}
          <div className="flex justify-between items-start">
            <span className="text-sm text-[#767A7F] dark:text-gray-400">
              Tên
            </span>
            <span className="text-sm text-[#141415] dark:text-white font-medium text-right max-w-[60%]">
              {name}
            </span>
          </div>

          {/* Khu vực bệnh viện */}
          <div className="flex justify-between items-start">
            <span className="text-sm text-[#767A7F] dark:text-gray-400">
              Phòng khám
            </span>
            <span className="text-sm text-[#141415] dark:text-white font-medium text-right max-w-[60%]">
              {clinic}
            </span>
          </div>

          {/* Khoa */}
          <div className="flex justify-between items-start">
            <span className="text-sm text-[#767A7F] dark:text-gray-400">
              Khoa
            </span>
            <span className="text-sm text-[#141415] dark:text-white font-medium text-right max-w-[60%]">
              {department}
            </span>
          </div>

          {/* Thời gian khám bệnh */}
          <div className="flex justify-between items-start">
            <span className="text-sm text-[#767A7F] dark:text-gray-400">
              Thời gian khám bệnh
            </span>
            <span className="text-sm text-[#141415] dark:text-white font-medium text-right max-w-[60%]">
              {appointmentTime}
            </span>
          </div>

          {/* Loại khám bệnh */}
          <div className="flex justify-between items-start">
            <span className="text-sm text-[#767A7F] dark:text-gray-400">
              Dịch vụ
            </span>
            <span className="text-sm text-[#141415] dark:text-white font-medium text-right max-w-[60%]">
              {serviceType}
            </span>
          </div>
        </div>

        {/* Button */}
        <button
          onClick={onViewSchedule}
          className="w-full bg-[#00B6B5] text-white font-semibold py-3 rounded-full hover:bg-[#00A5A4] transition-colors"
        >
          Xem lịch hẹn của tôi
        </button>
      </div>
    </div>
  );
};

export default BookingSuccessCard;
