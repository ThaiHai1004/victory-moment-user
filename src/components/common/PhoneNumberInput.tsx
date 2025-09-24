import { InputBase, MenuItem, Select, SelectChangeEvent, styled } from "@mui/material";
import Image from "next/image";
import React from "react";

interface PhoneNumberInputProps {
  prefix: string;
  phone: string;
  onPrefixChange: (value: string) => void;
  onPhoneChange: (value: string) => void;
}

const phonePrefixes = [
  { code: "+84", flag: "/images/vn-flag.svg" },
  // { code: "+1", flag: "/images/en-flag.svg" },
];

const BorderBox = styled("div")(() => ({
  border: "1px solid #ccc",
  borderRadius: "999px",
  display: "flex",
  alignItems: "center",
  padding: "6px 12px",
  width: "100%",
}));

const Divider = styled("div")(() => ({
  width: "1px",
  backgroundColor: "#ccc",
  height: "24px",
  margin: "0 8px",
}));

export const PhoneNumberInput: React.FC<PhoneNumberInputProps> = ({ prefix, phone, onPrefixChange, onPhoneChange }) => {
  const handlePrefixChange = (event: SelectChangeEvent<string>) => {
    onPrefixChange(event.target.value);
  };

  const handlePhoneChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const numericValue = event.target.value.replace(/\D/g, "");
    onPhoneChange(numericValue);
  };

  return (
    <BorderBox>
      <Select
        value={prefix}
        onChange={handlePrefixChange}
        variant="standard"
        disableUnderline
        disabled
        IconComponent={() => null}
        sx={{
          display: "flex",
          alignItems: "center",
          minWidth: 80,
          "& .MuiSelect-select": {
            display: "flex",
            alignItems: "center",
            gap: "6px",
            paddingY: "2px",
            paddingX: 0,
          },
        }}
      >
        {phonePrefixes.map((item) => (
          <MenuItem key={item.code} value={item.code}>
            <Image src={item.flag} alt={item.code} width={24} height={24} />
            {item.code}
          </MenuItem>
        ))}
      </Select>

      <Divider />

      <InputBase
        value={phone}
        onChange={handlePhoneChange}
        placeholder="Input your phone numbers"
        inputProps={{ inputMode: "numeric" }}
        sx={{ flex: 1 }}
      />
    </BorderBox>
  );
};
