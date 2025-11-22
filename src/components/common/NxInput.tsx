"use client";

import { Box, InputBase, Typography, alpha } from "@mui/material";
import { FormikProps } from "formik";

interface NxInputProps<T> {
  formik: FormikProps<T>;
  name: keyof T & string;
  label: string;
  labelColor?: string;
  type?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  bold?: boolean;
  prefix?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  inputProps?: any
}

export default function NxInput<T>({
  formik,
  name,
  label,
  labelColor,
  type = "text",
  placeholder,
  disabled = false,
  required = false,
  bold = false,
  prefix,
  onChange,
  inputProps
}: NxInputProps<T>) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
      <Typography variant="subtitle2" sx={{ fontWeight: bold ? 600 : 500, color: labelColor, lineHeight: "16px" }}>
        {label} {required && <span className="text-danger">*</span>}
      </Typography>
      <InputBase
        name={name}
        type={type}
        value={(formik.values as any)[name]}
        onChange={(e: any) => {
          const { name, value } = e.target;
          if (onChange) {
            onChange(e);
          } else {
            formik.setFieldValue(name, value);
          }
        }}
        onBlur={() => formik.setFieldTouched(name, true)}
        disabled={disabled}
        fullWidth
        placeholder={placeholder}
        startAdornment={
          prefix && (
            <Box
              sx={{
                mr: 1,
                fontWeight: 500,
                color: "#888",
                fontSize: "14px",
                borderRight: "1px solid",
                paddingRight: "8px",
              }}
            >
              {prefix}
            </Box>
          )
        }
        inputProps={inputProps} 
        sx={{
          px: "20px",
          py: "12px",
          borderRadius: "99px",
          border: "1px solid",
          borderColor: (theme) => alpha(theme.palette.grey[400], 0.8),
          fontSize: 14,
          height: "48px",
          "& .MuiInputBase-input": {
            height: "24px",
            lineHeight: "24px",
            padding: 0,
            boxSizing: "border-box",
          },
          boxSizing: "border-box",
          "&.Mui-disabled": {
            backgroundColor: (theme) => alpha(theme.palette.grey[400], 0.2),
            color: (theme) => theme.palette.text.disabled,
          },
        }}
      />
      {formik.touched[name] && (formik.errors as any)[name] && (
        <Typography variant="caption" color="error">
          {(formik.errors as any)[name]}
        </Typography>
      )}
    </Box>
  );
}
