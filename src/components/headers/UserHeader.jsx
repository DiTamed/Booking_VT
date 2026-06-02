import React from "react";
import { useAtomValue } from "jotai";
import { userAtom } from "../../Atom/UserAtom";
import { assets } from "../../assets/assets";

const UserHeader = () => {
  const user = useAtomValue(userAtom);

  return (
    <div className="flex flex-row w-full py-4 px-6 pt-9 bg-[#E6F9F7] items-center">
      <div>
        <img
          src={user?.avatar || assets.avatar}
          alt="avatar"
          className="w-[40px] h-[40px] rounded-full mr-2 object-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = assets.avatar;
          }}
        />
      </div>
      <div className="flex flex-col items-left">
        <span className="text-[16px] text-[#009287] font-medium">
          Xin chào,
        </span>
        {user ? (
          <span className="text-[20px] text-[#101D20] font-bold">
            {user.name || "Khách"}
          </span>
        ) : (
          <div className="h-6 w-32 bg-gray-200 animate-pulse rounded mt-1" />
        )}
      </div>
    </div>
  );
};

export default UserHeader;
