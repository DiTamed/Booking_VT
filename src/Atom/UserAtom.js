import { atom } from "jotai";
import { authUser, updateUser } from "../services/services";
import { icon } from "../assets/assets";
export const userAtom = atom(null);

// Atom/UserAtom.js
export const initUserAtom = atom(null, async (get, set) => {
  try {
    const { getUserInfo } = await import("zmp-sdk/apis");
    const res = await getUserInfo({});
    const zaloUser = res?.userInfo;


    if (!zaloUser || !zaloUser.id) {
      throw new Error("No Zalo user");
    }

    const body = {
      zalo_id: zaloUser.id,
      phone: zaloUser.phoneNumber ?? "",
      name: zaloUser.name ?? "",
      avatar: zaloUser.avatar ?? "",
    };

    const authRes = await authUser(body);

    if (authRes?.success) {
      set(userAtom, authRes.data);
    } else {
      throw new Error("Auth failed"); // 👈 fallback về mock nếu API lỗi
    }
  } catch (err) {
    console.warn("Dùng mock user:", err.message);
    set(userAtom, {
      id: "temp-user-id",
      name: "Nguyễn Văn A",
      phone: "0369231746",
      avatar: icon.ic_avatar,
    });
  }
});
