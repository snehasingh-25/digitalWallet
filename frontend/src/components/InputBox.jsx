import React from "react";

const InputBox = ({ label, onChange, placeholder, type = "text" }) => {
  return (
    <div className="w-full text-left">
      <label className="block text-sm font-semibold text-text-primary mb-2">
        {label}
      </label>
      <input
        type={type}
        onChange={onChange}
        placeholder={placeholder}
        required
        className="
          w-full px-3 py-2 
          bg-surface text-text-primary
          rounded-lg border border-gray-300
          focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary
          transition-all
        "
      />
    </div>
  );
};

export default InputBox;
