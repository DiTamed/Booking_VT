import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSetAtom } from "jotai";
import { clinicTypeAtom, bookingFormAtom } from "../Atom/BookingAtom";
import { icon } from "../assets/assets";

const BookingPage = () => {
  const navigate = useNavigate();
  const setClinicType = useSetAtom(clinicTypeAtom);
  const setBookingForm = useSetAtom(bookingFormAtom);
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (type) => {
    setClinicType(type);
    // Reset form khi đổi loại
    setBookingForm({
      patient_name: "",
      patient_phone: "",
      clinic_id: "",
      clinic_label: "",
      specialty_id: "",
      specialty_label: "",
      service_name: "",
      booking_date: "",
      booking_time: "",
      booking_time_label: "",
      has_insurance: false,
      insurance_name: "",
    });
    navigate("/booking-form");
  };

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="p-4 bg-white dark:bg-black items-center flex flex-col">
      <div className="w-full flex flex-row justify-center items-center gap-6">
        <div className="flex flex-col justify-center items-center px-8 py-4 border rounded-lg">
          <div className="w-[56px] h-[56px] items-center bg-[#F5F9FC] rounded-full flex justify-center">
            <img src={icon.ic_nhakhoa} alt="booking icon" />
          </div>
          <p className="mt-2 text-lg text-[#141415] font-semibold">Nha Khoa</p>
          <div className="mt-2 w-full h-[1px] bg-[#EBF4FF]"></div>
          <button
            onClick={() => handleSelect("NHA_KHOA")}
            className="mt-2 px-8 py-2 bg-white text-[#00B6B5] text-sm font-medium border rounded-full hover:bg-[#00C1B0] hover:text-white "
          >
            Đặt lịch
          </button>
        </div>
        <div className="flex flex-col justify-center items-center px-8 py-4 border rounded-lg">
          <div className="w-[56px] h-[56px] items-center bg-[#F5F9FC] rounded-full flex justify-center">
            <img src={icon.ic_dakhoa} alt="booking icon" />
          </div>
          <p className="mt-2 text-lg text-[#141415] font-semibold">Đa Khoa</p>
          <div className="mt-2 w-full h-[1px] bg-[#EBF4FF]"></div>
          <button
            onClick={() => handleSelect("DA_KHOA")}
            className="mt-2 px-8 py-2 bg-white text-[#00B6B5] text-sm font-medium border rounded-full hover:bg-[#00C1B0] hover:text-white "
          >
            Đặt lịch
          </button>
        </div>
      </div>
      <p className="w-[85%] mt-4 text-center text-base font-normal text-[#767A7F]">
        Vui lòng chọn đối tượng đặt lịch phù hợp để thông tin đặt lịch chính xác
      </p>
      <div className="mt-2 w-full h-[1px] bg-[#EBF4FF]"></div>

      <div className="w-full">
        <button
          onClick={toggleAccordion}
          className="w-full flex flex-row p-2 justify-between items-center"
        >
          <p className="mt-4 text-center text-base font-semibold text-[#141415] dark:text-white">
            Hướng dẫn đặt lịch
          </p>
          <img
            src={isOpen ? icon.ic_chevron_up : icon.ic_chevron_down}
            alt="toggle"
            className="w-6 h-6 ml-2 mt-4"
          />
        </button>

        {isOpen && (
          <div className="p-4 bg-[#EBF4FF] dark:bg-gray-900 rounded-lg mt-2">
            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-[#141415] dark:text-white">
                  1. Nhập họ tên đầy đủ của người đi khám.
                </p>
                <p className="text-sm text-[#767A7F] dark:text-gray-400 mt-1">
                  Người dùng chỉ được đăng ký theo số điện thoại đăng ký Zalo
                </p>
                <p className="text-sm text-[#767A7F] dark:text-gray-400">
                  Trường hợp nhập số điện thoại khác sẽ báo lỗi
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-[#141415] dark:text-white">
                  2. Nhập số điện thoại liên hệ để phòng khám xác nhận lịch hẹn.
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-[#141415] dark:text-white">
                  3. Chọn chi nhánh/phòng khám phù hợp trong danh sách
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-[#141415] dark:text-white">
                  4. Nhập rõ dịch vụ cần khám/điều trị.
                </p>
                <p className="text-sm text-[#767A7F] dark:text-gray-400 mt-1">
                  Ví dụ: Nhổ răng khôn, niềng răng, tẩy trắng răng, khám tổng
                  quát, xét nghiệm...
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-[#141415] dark:text-white">
                  5. Chọn khung giờ, ngày đặt lịch phù hợp (nếu có nhu cầu).
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-[#141415] dark:text-white">
                  6. Nhập tên bảo hiểm (nếu có).
                </p>
                <p className="text-sm text-[#767A7F] dark:text-gray-400 mt-1">
                  Nếu không sử dụng bảo hiểm, có thể để trống.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingPage;
