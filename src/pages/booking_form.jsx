import React, { Suspense, useEffect, useTransition } from "react";
import { useNavigate } from "react-router-dom";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { useSnackbar } from "zmp-ui";
import {
  clinicTypeAtom,
  bookingFormAtom,
  branchesAtom,
  specialtiesAtom,
  slotQueryAtom,
  availableSlotsAtom,
  bookingResultAtom,
  scheduleRefreshAtom,
} from "../Atom/BookingAtom";
import { submitBooking } from "../services/services";
import FormInput from "../components/inputs/FormInput";
import SelectForm from "../components/inputs/SelectInput";
import DatePicker from "../components/inputs/DatePicker";
import BookingSuccessCard from "../components/booking/BookingSuccess";

// ── Slot Picker ──────────────────────────────────────────────
const SlotPicker = ({ selectedTime, onSelect }) => {
  const slots = useAtomValue(availableSlotsAtom);
  const morning = slots?.morning ?? [];
  const afternoon = slots?.afternoon ?? [];

  if (morning.length === 0 && afternoon.length === 0) {
    return (
      <div className="text-sm text-gray-400 mt-2 w-full">
        Chọn chi nhánh và ngày để xem khung giờ còn trống
      </div>
    );
  }

  const renderSlots = (list) =>
    list.map((slot) => {
      const isAvailable = slot.is_available === true && slot.booked_slots < slot.max_slots;
      const isSelected = selectedTime === slot.time;

      return (
        <button
          key={slot.time}
          type="button"
          disabled={!isAvailable}
          onClick={() => isAvailable && onSelect(slot.time)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors
            ${isSelected ? "bg-[#00B6B5] text-white border-[#00B6B5]" : ""}
            ${isAvailable && !isSelected ? "bg-white text-[#141415] border-gray-300 hover:border-[#00B6B5]" : ""}
            ${!isAvailable ? "bg-gray-100 text-red-400 border-gray-200 cursor-not-allowed line-through" : ""}
          `}
        >
          {slot.time.slice(0, 5)}
        </button>
      );
    });

  return (
    <div className="w-full mt-4">
      <p className="text-base font-semibold text-[#141415] mb-3">
        Chọn giờ khám <span className="text-red-500">*</span>
      </p>
      {morning.length > 0 && (
        <div className="mb-3">
          <p className="text-sm text-gray-500 mb-2">Buổi sáng</p>
          <div className="flex flex-wrap gap-2">{renderSlots(morning)}</div>
        </div>
      )}
      {afternoon.length > 0 && (
        <div>
          <p className="text-sm text-gray-500 mb-2">Buổi chiều</p>
          <div className="flex flex-wrap gap-2">{renderSlots(afternoon)}</div>
        </div>
      )}
    </div>
  );
};

const SlotPickerSkeleton = () => (
  <div className="flex flex-wrap gap-2 mt-4">
    {Array.from({ length: 6 }).map((_, i) => (
      <div key={i} className="w-16 h-8 bg-gray-200 animate-pulse rounded-full" />
    ))}
  </div>
);

// ── Branches Select ──────────────────────────────────────────
const BranchesSelect = ({ value, onChange }) => {
  const branches = useAtomValue(branchesAtom);
  return (
    <SelectForm
      label="Chi nhánh Anh/Chị muốn đến khám"
      placeholder="Chọn chi nhánh"
      options={branches}
      className="w-full mt-4"
      required
      value={value}
      onChange={onChange}
    />
  );
};

// ── Specialties Select ───────────────────────────────────────
const SpecialtiesSelect = ({ value, onChange }) => {
  const specialties = useAtomValue(specialtiesAtom);
  return (
    <SelectForm
      label="Khoa khám bệnh"
      placeholder="Chọn khoa khám bệnh"
      options={specialties}
      className="w-full mt-4"
      required
      value={value}
      onChange={onChange}
    />
  );
};

// ── Main Form ────────────────────────────────────────────────
const BookingFormPage = () => {
  const navigate = useNavigate();
  const { openSnackbar } = useSnackbar();
  const [isPending, startTransition] = useTransition();
  const clinicType = useAtomValue(clinicTypeAtom);
  const [form, setForm] = useAtom(bookingFormAtom);
  const setSlotQuery = useSetAtom(slotQueryAtom);
  const [bookingResult, setBookingResult] = useAtom(bookingResultAtom);
  const setScheduleRefresh = useSetAtom(scheduleRefreshAtom);

  const isNhaKhoa = clinicType === "NHA_KHOA";

  const showMessage = (text, type = "error") => {
    openSnackbar({ text, type, duration: 3000 });
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  useEffect(() => {
    if (form.clinic_id && form.booking_date) {
      startTransition(() => {
        setSlotQuery({ clinicId: form.clinic_id, date: form.booking_date });
      });
    }
  }, [form.clinic_id, form.booking_date]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const required = [
      "patient_name", "patient_phone", "clinic_id",
      "service_name", "booking_date", "booking_time",
    ];
    if (!isNhaKhoa) required.push("specialty_id");
    if (required.some((f) => !form[f])) {
      showMessage("Vui lòng điền đủ thông tin bắt buộc!");
      return;
    }

    const body = {
      user_id: "temp-user-id",
      patient_name: form.patient_name,
      patient_phone: form.patient_phone,
      clinic_id: form.clinic_id,
      service_name: form.service_name,
      booking_date: form.booking_date.split("/").reverse().join("-"),
      booking_time: form.booking_time.length === 5
        ? form.booking_time + ":00"
        : form.booking_time,
      has_insurance: form.has_insurance,
      ...(form.insurance_name && { insurance_name: form.insurance_name }),
      ...(!isNhaKhoa && { specialty_id: form.specialty_id }),
    };

    try {
      const res = await submitBooking(body);
      if (res?.success || res?.data) {
        showMessage("Đặt lịch thành công!", "success");
        setBookingResult(form);
        setScheduleRefresh((prev) => prev + 1);
      } else {
        showMessage(res?.message ?? "Đặt lịch thất bại, vui lòng thử lại!");
      }
    } catch {
      showMessage("Đã hết khung giờ trống, mời bạn chọn khung giờ khác!");
    }
  };

  if (bookingResult) {
    return (
      <BookingSuccessCard
        name={bookingResult.patient_name}
        clinic={bookingResult.clinic_label}
        department={bookingResult.specialty_label || (isNhaKhoa ? "Nha Khoa" : "Đa Khoa")}
        appointmentTime={`${bookingResult.booking_date} - ${bookingResult.booking_time}`}
        serviceType={bookingResult.service_name}
        onViewSchedule={() => {
          setBookingResult(null);
          navigate("/schedule");
        }}
      />
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 bg-white dark:bg-black flex flex-col items-center"
    >
      {isPending && (
        <p className="text-sm text-[#00B6B5] w-full mb-1">Đang tải...</p>
      )}

      <FormInput
        label="Họ và tên"
        placeholder="Nhập họ và tên"
        className="w-full mt-4"
        required
        value={form.patient_name}
        onChange={(e) => handleChange("patient_name", e.target.value)}
      />
      <FormInput
        label="Số điện thoại"
        placeholder="Nhập số điện thoại"
        className="w-full mt-4"
        required
        value={form.patient_phone}
        onChange={(e) => handleChange("patient_phone", e.target.value)}
      />

      <Suspense fallback={<div className="w-full mt-4 h-12 bg-gray-100 animate-pulse rounded-lg" />}>
        <BranchesSelect
          value={form.clinic_id}
          onChange={(value, label) => {
            startTransition(() => {
              handleChange("clinic_id", value);
              handleChange("clinic_label", label);
              handleChange("booking_time", "");
            });
          }}
        />
      </Suspense>

      {!isNhaKhoa && (
        <Suspense fallback={<div className="w-full mt-4 h-12 bg-gray-100 animate-pulse rounded-lg" />}>
          <SpecialtiesSelect
            value={form.specialty_id}
            onChange={(value, label) => {
              startTransition(() => {
                handleChange("specialty_id", value);
                handleChange("specialty_label", label);
              });
            }}
          />
        </Suspense>
      )}

      <FormInput
        label="Dịch vụ Anh/Chị cần thực hiện"
        placeholder="Nhập dịch vụ cần thực hiện"
        type="textarea"
        rows={3}
        className="w-full mt-4"
        required
        value={form.service_name}
        onChange={(e) => handleChange("service_name", e.target.value)}
      />

      <DatePicker
        label="Ngày khám"
        placeholder="Chọn ngày khám"
        className="w-full mt-4"
        required
        value={form.booking_date}
        onChange={(value) => {
          startTransition(() => {
            handleChange("booking_date", value);
            handleChange("booking_time", "");
          });
        }}
      />

      <Suspense fallback={<SlotPickerSkeleton />}>
        <SlotPicker
          selectedTime={form.booking_time}
          onSelect={(time) => handleChange("booking_time", time)}
        />
      </Suspense>

      <div className="w-full mt-4 flex items-center gap-2">
        <input
          type="checkbox"
          id="has_insurance"
          checked={form.has_insurance}
          onChange={(e) => handleChange("has_insurance", e.target.checked)}
          className="w-4 h-4 accent-[#00B6B5]"
        />
        <label htmlFor="has_insurance" className="text-sm text-[#141415]">
          Có bảo hiểm bảo lãnh
        </label>
      </div>

      {form.has_insurance && (
        <FormInput
          label="Tên bảo hiểm"
          placeholder="Nhập tên bảo hiểm"
          className="w-full mt-4"
          value={form.insurance_name}
          onChange={(e) => handleChange("insurance_name", e.target.value)}
        />
      )}

      <button
        type="submit"
        className="bg-gradient-to-r from-[#00B4C4] to-[#00BEAD] text-base text-white px-20 py-4 rounded-full mt-6 mb-6 hover:opacity-90 transition-opacity"
      >
        Đặt lịch khám
      </button>
    </form>
  );
};

export default BookingFormPage;