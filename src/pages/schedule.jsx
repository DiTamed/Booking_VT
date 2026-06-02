import React, { Suspense, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import {
  scheduleAtom,
  userPhoneAtom,
  scheduleRefreshAtom,
} from "../Atom/BookingAtom";
import { userAtom } from "../Atom/UserAtom";
import ScheduleCard from "../components/card/ScheduleCard";

const ScheduleList = () => {
  const [schedules] = useAtom(scheduleAtom);
  const navigate = useNavigate();

  if (schedules.length === 0) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center gap-6 min-h-[60vh]">
        <p className="text-lg text-gray-600 font-medium">
          Hiện tại bạn chưa có lịch khám nào
        </p>
        <button
          className="px-6 py-3 bg-gradient-to-r from-[#00BEAD] to-[#00C4B4] text-white font-semibold rounded-lg hover:opacity-90 transition-opacity shadow-md"
          onClick={() => navigate("/booking")}
        >
          Đặt lịch khám ngay
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {schedules.map((item) => (
        <ScheduleCard
          key={item.id}
          title={item.clinic_type === "NHA_KHOA" ? "Nha Khoa" : "Đa Khoa"}
          date={item.booking_date}
          username={item.patient_name}
          phone={item.patient_phone}
          branch={item.clinic_name ?? item.clinic_id}
          time={item.booking_time}
          department={item.specialty_name ?? "Nha Khoa"}
          service={item.service_name}
        />
      ))}
    </div>
  );
};

const ScheduleSkeleton = () => (
  <div className="space-y-4">
    {[1, 2, 3].map((i) => (
      <div key={i} className="h-48 bg-gray-200 animate-pulse rounded-xl" />
    ))}
  </div>
);

const SchedulePage = () => {
  const user = useAtomValue(userAtom); // 👈 lấy từ userAtom
  const setPhone = useSetAtom(userPhoneAtom);
  const setRefresh = useSetAtom(scheduleRefreshAtom);

  useEffect(() => {
    if (user?.phone) {
      setPhone(user.phone); // 👈 dùng phone từ userAtom
      setRefresh((prev) => prev + 1);
    }
  }, [user?.phone]); // 👈 chạy lại khi user thay đổi

  return (
    <div className="p-4 min-h-[70vh] flex flex-col">
      <Suspense fallback={<ScheduleSkeleton />}>
        <ScheduleList />
      </Suspense>
    </div>
  );
};

export default SchedulePage;