import react from "react";
import { useNavigate } from "zmp-ui";
import SearchInput from "../inputs/SearchInput";
import { icon } from "../../assets/assets";
const SearchHeader = ({ placeholder }) => {
  const navigate = useNavigate();
  return (
    <div className="w-full bg-[#E6F9F7] flex items-center py-4 px-6 pt-9 gap-2">
      <button onClick={() => navigate("/")}>
        <img
          src={icon.ic_home_line}
          alt="home line icon"
          className="w-[25px] h-[22px]"
        />
      </button>
      <SearchInput className="w-[75%]" placeholder={placeholder} />
    </div>
  );
};
export default SearchHeader;
