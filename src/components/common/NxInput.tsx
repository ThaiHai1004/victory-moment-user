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
}: NxInputProps<T>) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
      <Typography variant="subtitle2" sx={{ fontWeight: bold ? 600 : 500, color: labelColor }}>
        {label} {required && <span className="text-danger">*</span>}
      </Typography>
      <InputBase
        name={name}
        type={type}
        value={(formik.values as any)[name]}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        disabled={disabled}
        fullWidth
        placeholder={placeholder}
        sx={{
          px: 2,
          py: 0.9,
          borderRadius: "50px",
          border: "1px solid",
          borderColor: (theme) => alpha(theme.palette.grey[400], 0.8),
          fontSize: 15,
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
