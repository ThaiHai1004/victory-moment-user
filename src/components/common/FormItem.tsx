import { Box, FormControl, FormHelperText, InputLabel, styled, Typography } from "@mui/material";
import { FC, ReactNode } from "react";

type FormItemProps = {
  children: ReactNode;
  label: string;
  hideLabel?: boolean;
  errorMessage?: string;
  className?: string;
  required?: boolean;
  labelExtra?: ReactNode;
};

const StyledLabelWrapper = styled('div')({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between', 
  marginBottom: '8px',
});

const StyledLabel = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  fontSize: 12,
  lineHeight: "16px",
  color: "#777E90",
  paddingBottom: theme.spacing(1),
}));

const RequiredMark = styled("span")({
  color: "#DE2C00",
  fontWeight: 600,
  fontSize: 12,
  lineHeight: "16px",
  letterSpacing: 0,
});

const FormItem: FC<FormItemProps> = ({ children, label, hideLabel, errorMessage, required, labelExtra }) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.stopPropagation();
      e.preventDefault();
    }
  };

  return (
    <Box onKeyDown={handleKeyDown} sx={{ mb: 3 }}>
      {!hideLabel && (
        <StyledLabelWrapper>
          <StyledLabel>
            {label} {required && <RequiredMark>*</RequiredMark>}
          </StyledLabel>
          {labelExtra && <div className="label-extra">{labelExtra}</div>}
        </StyledLabelWrapper>
      )}
      {children}
      {typeof errorMessage === "string" && errorMessage !== "" && (
        <FormHelperText sx={{ display: "block", color: "#dc3545" }}>{errorMessage}</FormHelperText>
      )}
    </Box>
  );
};

export default FormItem;
