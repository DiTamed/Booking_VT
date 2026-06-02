import React from "react";

const FormInput = ({
  label,
  type = "text",
  placeholder,
  className,
  required = false,
  rows = 4,
  value,
  onChange,
}) => {
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label className="text-base text-[#141415] dark:text-white font-bold">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {type === "textarea" ? (
        <textarea
          placeholder={placeholder}
          required={required}
          rows={rows}
          value={value}
          onChange={onChange}
          className="w-full px-4 py-2 rounded-lg bg-[#F4F5F6] resize-none"
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          required={required}
          min={type === "date" ? today : undefined}
          value={value}
          onChange={onChange}
          className="w-full px-4 py-2 rounded-lg bg-[#F4F5F6]"
        />
      )}
    </div>
  );
};

export default FormInput;
