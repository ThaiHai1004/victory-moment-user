import React from "react";

interface InputRoundedProps {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
}

export const InputRounded: React.FC<InputRoundedProps> = ({
  label,
  placeholder = "",
  value,
  onChange,
  disabled = false,
}) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      <label
        style={{
          fontWeight: 600,
          color: "#6B7280",
          fontSize: "14px",
        }}
      >
        {label}
      </label>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        style={{
          padding: "12px 20px",
          borderRadius: "9999px",
          border: "1px solid #E5E7EB",
          outline: "none",
          fontSize: "16px",
          color: "#374151",
        }}
      />
    </div>
  );
};
