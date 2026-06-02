import React, { useState, useEffect } from "react";
import { icon } from "../../assets/assets";

const SelectForm = ({
  label,
  placeholder,
  className,
  required = false,
  options = [],
  value = "",
  onChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState("");

  // Cập nhật selectedValue khi value prop thay đổi
  useEffect(() => {
    if (value) {
      const selectedOption = options.find((opt) => opt.value === value);
      if (selectedOption) {
        setSelectedValue(selectedOption.label);
      }
    }
  }, [value, options]);

  const handleSelect = (option) => {
    setSelectedValue(option.label);
    if (onChange) {
      onChange(option.value);
    }
    setIsOpen(false);
  };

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
          <span className={selectedValue ? "text-[#141415]" : "text-gray-400"}>
            {selectedValue || placeholder}
          </span>
          <img src={icon.ic_chevron_down} alt="dropdown" className="w-5 h-5" />
        </button>
      </div>

      {/* Bottom Dialog */}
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
                <img src={icon.ic_close} alt="close" className="w-6 h-6" />
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleSelect(option)}
                  className={`w-full px-4 py-3 rounded-lg text-left ${
                    value === option.value
                      ? "bg-[#00B6B5] text-white"
                      : "bg-[#F4F5F6] text-[#141415] dark:bg-gray-800 dark:text-white"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SelectForm;
