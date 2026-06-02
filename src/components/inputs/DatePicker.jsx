import React, { useState, useEffect } from "react";
import { icon } from "../../assets/assets";

const DatePicker = ({
  label,
  placeholder = "Chọn ngày",
  className,
  required = false,
  value = "",
  onChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(value);

  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();
  const currentDay = today.getDate();

  const [displayMonth, setDisplayMonth] = useState(currentMonth);
  const [displayYear, setDisplayYear] = useState(currentYear);

  // Sync selectedDate với value prop
  useEffect(() => {
    if (value) {
      setSelectedDate(value);
    }
  }, [value]);

  // Reset về tháng hiện tại khi mở dialog
  useEffect(() => {
    if (isOpen) {
      setDisplayMonth(currentMonth);
      setDisplayYear(currentYear);
    }
  }, [isOpen]);

  const daysInMonth = new Date(displayYear, displayMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(displayYear, displayMonth, 1).getDay();

  const monthNames = [
    "Tháng 1",
    "Tháng 2",
    "Tháng 3",
    "Tháng 4",
    "Tháng 5",
    "Tháng 6",
    "Tháng 7",
    "Tháng 8",
    "Tháng 9",
    "Tháng 10",
    "Tháng 11",
    "Tháng 12",
  ];

  const handleDateSelect = (day) => {
    const formattedDate = `${day.toString().padStart(2, "0")}/${(displayMonth + 1).toString().padStart(2, "0")}/${displayYear}`;
    setSelectedDate(formattedDate);
    if (onChange) {
      onChange(formattedDate);
    }
    setIsOpen(false);
  };

  const previousMonth = () => {
    if (displayMonth === 0) {
      setDisplayMonth(11);
      setDisplayYear(displayYear - 1);
    } else {
      setDisplayMonth(displayMonth - 1);
    }
  };

  const nextMonth = () => {
    if (displayMonth === 11) {
      setDisplayMonth(0);
      setDisplayYear(displayYear + 1);
    } else {
      setDisplayMonth(displayMonth + 1);
    }
  };

  const isPastDate = (day) => {
    const date = new Date(displayYear, displayMonth, day);
    const todayMidnight = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
    );
    return date < todayMidnight;
  };

  const isSunday = (day) => {
    const date = new Date(displayYear, displayMonth, day);
    return date.getDay() === 0; // 0 = Chủ nhật
  };

  const isToday = (day) => {
    return (
      day === currentDay &&
      displayMonth === currentMonth &&
      displayYear === currentYear
    );
  };

  const days = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(<div key={`empty-${i}`} className="p-2"></div>);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const isDisabled = isPastDate(day) || isSunday(day);
    const isTodayDate = isToday(day);

    days.push(
      <button
        key={day}
        type="button"
        onClick={() => !isDisabled && handleDateSelect(day)}
        disabled={isDisabled}
        className={`p-2 rounded-lg font-medium ${
          isDisabled
            ? "text-gray-300 cursor-not-allowed"
            : isTodayDate
              ? "bg-[#00B6B5] text-white"
              : "text-[#141415] dark:text-white hover:bg-[#00B6B5] hover:text-white"
        }`}
      >
        {day}
      </button>,
    );
  }

  return (
    <>
      <div className={`flex flex-col gap-1 ${className}`}>
        <label className="text-base text-[#141415] dark:text-white font-bold">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="w-full px-4 py-2 rounded-lg bg-[#F4F5F6] text-left flex justify-between items-center"
        >
          <span className={selectedDate ? "text-[#141415]" : "text-gray-400"}>
            {selectedDate || placeholder}
          </span>
          <svg
            className="w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </button>
      </div>

      {/* Calendar Dialog */}
      {isOpen && (
        <div
          className="fixed pb-16 inset-0 bg-black bg-opacity-50 z-50 flex items-end"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="w-full bg-white dark:bg-gray-900 rounded-t-2xl p-4 max-h-[70vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-[#141415] dark:text-white">
                {label}
              </h3>
              <button onClick={() => setIsOpen(false)}>
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Month/Year Navigation */}
            <div className="flex justify-between items-center mb-4">
              <button type="button" onClick={previousMonth} className="p-2">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <span className="text-base font-semibold text-[#141415] dark:text-white">
                {monthNames[displayMonth]} {displayYear}
              </span>
              <button type="button" onClick={nextMonth} className="p-2">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>

            {/* Days of Week */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {["CN", "T2", "T3", "T4", "T5", "T6", "T7"].map((day) => (
                <div
                  key={day}
                  className="text-center text-sm font-semibold text-gray-500"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Days */}
            <div className="grid grid-cols-7 gap-1">{days}</div>
          </div>
        </div>
      )}
    </>
  );
};

export default DatePicker;
