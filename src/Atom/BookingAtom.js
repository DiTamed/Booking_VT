import { atom } from "jotai";
import {
  getBranches,
  getSpecialties,
  getAvailableSlots,
  submitBooking,
  lookupBookings,
} from "../services/services";

export const clinicTypeAtom = atom("NHA_KHOA");

export const branchesAtom = atom(async (get) => {
  const clinicType = get(clinicTypeAtom);
  const res = await getBranches(clinicType);
  return (res?.data ?? res?.branches ?? []).map((b) => ({
    value: b.id,
    label: b.name,
  }));
});

export const specialtiesAtom = atom(async (get) => {
  const res = await getSpecialties();
  return (res?.data ?? res?.specialties ?? []).map((s) => ({
    value: s.id,
    label: s.name,
  }));
});
export const bookingFormAtom = atom({
  patient_name: "",
  patient_phone: "",
  clinic_id: "",
  clinic_label: "",
  specialty_id: "",
  specialty_label: "",
  service_name: "",
  booking_date: "",
  booking_time: "",
  has_insurance: false,
  insurance_name: "",
});

export const slotQueryAtom = atom({ clinicId: null, date: null });

export const availableSlotsAtom = atom(async (get) => {
  const { clinicId, date } = get(slotQueryAtom);
  if (!clinicId || !date) return { morning: [], afternoon: [] };

  try {
    const res = await getAvailableSlots(clinicId, date);
    return res?.data ?? { morning: [], afternoon: [] };
  } catch (err) {
    console.error("Lỗi lấy slot:", err);
    return { morning: [], afternoon: [] };
  }
});

export const bookingResultAtom = atom(null);

export const userPhoneAtom = atom("");

export const scheduleRefreshAtom = atom(0);

export const scheduleAtom = atom(async (get) => {
  const phone = get(userPhoneAtom);
  get(scheduleRefreshAtom);
  if (!phone) return [];
  const res = await lookupBookings(phone);
  return res?.data ?? res?.bookings ?? [];
});
