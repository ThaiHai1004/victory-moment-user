import { Box, FormControl, FormHelperText, InputLabel, Typography } from "@mui/material";
import { FC, ReactNode } from "react";

type FormItemProps = {
  children: ReactNode;
  label: string;
  hideLabel?: boolean;
  errorMessage?: string;
  className?: string;
  required?: boolean;
};
const FormItem: FC<FormItemProps> = ({ children, label, hideLabel, errorMessage, required }) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.stopPropagation();
      e.preventDefault();
    }
  };

  return (
    <Box onKeyDown={handleKeyDown} sx={{ mb: 2 }}>
      {!hideLabel && (
        <div className="d-flex align-items-center">
          <Typography variant="subtitle2" sx={{ fontWeight: "600", color: "#777E90", pb: 1 }}>
            {label} {required && <span className="text-danger">*</span>}
          </Typography>
        </div>
      )}
      {children}
      {typeof errorMessage === "string" && errorMessage !== "" && (
        <FormHelperText sx={{ display: "block", color: "#dc3545" }}>{errorMessage}</FormHelperText>
      )}
    </Box>
  );
};

export default FormItem;
