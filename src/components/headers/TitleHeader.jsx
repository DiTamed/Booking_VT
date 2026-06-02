import React from "react";
import { useNavigate } from "zmp-ui";
import { icon } from "../../assets/assets";
const TitleHeader = ({ title }) => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1);
  };
  return (
    <div className="flex items-center w-full py-4 px-6 pt-9 bg-[#0F777D] ">
      <button onClick={handleBack}>
        {" "}
        <img src={icon.ic_back} alt="back icon" />
      </button>
      <span className="text-white text-[18px] ml-2 font-semibold">{`${title}`}</span>
    </div>
  );
};
export default TitleHeader;
