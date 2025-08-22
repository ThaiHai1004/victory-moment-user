"use client";

import { Box, InputBase, Typography, alpha } from "@mui/material";
import { FormikProps } from "formik";

interface NxInputProps<T> {
  formik: FormikProps<T>;
  name: keyof T & string;
  label: string;
  type?: string;
}

export default function NxInput<T>({ formik, name, label, type = "text" }: NxInputProps<T>) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
      <Typography variant="subtitle2" sx={{ fontWeight: 500 }}>
        {label}
      </Typography>
      <InputBase
        name={name}
        type={type}
        value={(formik.values as any)[name]}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        fullWidth
        sx={{
          px: 2,
          py: 1.2,
          borderRadius: "50px",
          border: "1px solid",
          borderColor: (theme) => alpha(theme.palette.grey[400], 0.8),
          fontSize: 15,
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
