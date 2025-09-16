"use client";

import theme from "@/utils/theme";
import { Box, Button, Grid, Stack, styled, TextField, Typography } from "@mui/material";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const StyledVerificationTitle = styled(Typography)(() => ({
  fontWeight: 600,
  fontSize: "24px",
  lineHeight: "32px",
  letterSpacing: 0,
  textAlign: "center",
  color: "#141718",
  "@media (max-width:600px)": {
    fontSize: "20px",
  },
}));

const StyledVerificationDesc = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "14px",
  lineHeight: "24px",
  letterSpacing: 0,
  textAlign: "center",
  color: "#777E90",
}));

const StyledCodeInput = styled(TextField)(({ theme }) => ({
  width: "56px",
  height: "56px",
  "& .MuiInputBase-input": {
    textAlign: "center",
    fontSize: "22px",
    height: "56px",
    boxSizing: "border-box",
    padding: "16px",
    "&::-webkit-outer-spin-button, &::-webkit-inner-spin-button": {
      WebkitAppearance: "none",
      margin: 0,
    },
    MozAppearance: "textfield",
  },
  "& .MuiOutlinedInput-root": {
    borderRadius: "8px",
  },
  "& .MuiOutlinedInput-notchedOutline": {
    border: "1px solid #D9DBE9",
  },
  "@media (max-width:600px)": {
    width: "44px",
    height: "44px",
    "& .MuiInputBase-input": {
      fontSize: "18px",
      height: "44px",
      padding: "10px",
    },
  },
}));

const StyledResendText = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "14px",
  lineHeight: "24px",
  letterSpacing: 0,
  color: "#141718",
  textAlign: "center",
}));

const StyledSendAgainButton = styled(Button)(() => ({
  color: "#0065FF",
  textTransform: "none",
  fontWeight: 600,
  fontSize: "14px",
  lineHeight: "20px",
  letterSpacing: 0,
  padding: 0,
  minWidth: "unset",
}));

type IProps = {
  phoneValue: string;
  handleVerifyOTP: (value: string) => void;
};

const VerificationCode = ({ handleVerifyOTP, phoneValue }: IProps) => {
  const [code, setCode] = useState<string[]>(Array(6).fill(""));
  const [timer, setTimer] = useState<number>(39);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const countdown = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(countdown);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, index: number) => {
    const value = e.target.value;
    if (/^\d*$/.test(value)) {
      const newCode = [...code];
      newCode[index] = value.slice(-1);
      setCode(newCode);
      if (newCode.every((it) => it !== "")) {
        handleVerifyOTP(newCode.join(""));
        return;
      }

      // Auto focus next input
      if (value && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const resendCode = () => {
    setTimer(39);
    setCode(Array(6).fill(""));
    inputRefs.current[0]?.focus();
  };

  return (
    <Box
      sx={{
        height: "100vh",
        px: 2,
        bgcolor: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
      }}
    >
      {/* Language Toggle */}
      {/* <Stack
        direction="row"
        spacing={1}
        sx={{ position: "absolute", top: 16, left: 16 }}
      >
        <Button size="small" variant="outlined">
          EN
        </Button>
        <Button size="small" variant="outlined">
          VN
        </Button>
      </Stack> */}

      <Stack spacing={4} alignItems="center">
        {/* Image */}
        <Image
          src="/images/verification-illustration.svg"
          alt="Verify"
          width={200}
          height={200}
          style={{ objectFit: "contain" }}
        />

        {/* Texts */}
        <Stack spacing={1} alignItems="center">
          <StyledVerificationTitle>Verification code</StyledVerificationTitle>
          <StyledVerificationDesc>
            Please enter the code just sent to your <br />
            phone number <strong>{phoneValue}</strong>
          </StyledVerificationDesc>
        </Stack>

        {/* Code Input */}
        {/* <Grid container spacing={1} justifyContent="center">
          {code.map((digit, index) => (
            <Grid key={index}>
              <TextField
                inputRef={(el) => (inputRefs.current[index] = el)}
                value={digit}
                onChange={(e) => handleChange(e, index)}
                sx={{
                  width: { xs: 40, sm: 48 },
                  height: { xs: 40, sm: 48 },
                  "& .MuiInputBase-input": {
                    textAlign: "center",
                    fontSize: 22,
                    height: "100%",
                    boxSizing: "border-box",
                  },
                }}
                inputProps={{
                  maxLength: 1,
                  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => handleKeyDown(e, index),
                }}
              />
            </Grid>
          ))}
        </Grid> */}
        <Grid container spacing={1} justifyContent="center">
          {code.map((digit, index) => (
            <Grid key={index}>
              <StyledCodeInput
                type="number"
                inputRef={(el) => (inputRefs.current[index] = el)}
                value={digit}
                onChange={(e) => handleChange(e, index)}
                inputProps={{
                  maxLength: 1,
                  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => handleKeyDown(e, index),
                }}
              />
            </Grid>
          ))}
        </Grid>

        {/* Timer */}
        <Typography variant="body2" color="text.secondary">
          00:{String(timer).padStart(2, "0")}
        </Typography>

        {/* Resend */}
        <StyledResendText>
          Didn’t get the code?{" "}
          <StyledSendAgainButton variant="text" size="small" onClick={resendCode}>
            <strong>Send again</strong>
          </StyledSendAgainButton>
        </StyledResendText>
      </Stack>
    </Box>
  );
};

export default VerificationCode;
