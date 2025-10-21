"use client";
import LanguageSwitcher from "@/components/common/LanguageSwitcher";
import Loading from "@/components/common/Loading";
import NxButton from "@/components/common/NxButton";
import NxModal from "@/components/common/NxModal";
import theme, { COLOR_BLACK, COLOR_BORDER, COLOR_PRIMARY } from "@/utils/theme";
import { Box, CircularProgress, DialogActions, keyframes, styled, Typography, useMediaQuery } from "@mui/material";
import TextareaAutosize from "@mui/material/TextareaAutosize";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";

const StyledTextarea = styled(TextareaAutosize)({
  marginTop: "16px",
  width: "100%",
  border: `1px solid ${COLOR_BORDER}`,
  borderRadius: "8px",
  padding: "12px 16px",
  fontSize: "16px",
  lineHeight: "24px",
  fontFamily: "inherit",
  color: COLOR_BLACK,
  resize: "vertical",
  boxSizing: "border-box",
  backgroundColor: "white",
  "&::placeholder": {
    fontSize: "14px",
    color: "#878FA3",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "14px",
    padding: "10px 12px",
    marginTop: "12px",
  },
});

const LoadingOverlay = styled(Box)({
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "white",
  zIndex: 1000,
  flexDirection: "column",
  gap: 2,
});

const BottomText = styled(Box)({
  position: "absolute",
  left: 0,
  right: 0,
  bottom: "80px",
});

const LanguageContainer = styled(Box)({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  width: "100%",
  marginBottom: "16px",
});

const BounceText = ({ text, sx = {} }: { text: string; sx?: any }) => {
  const bounceLetterAnimation = keyframes`
    0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
    40% { transform: translateY(-6px); }
    60% { transform: translateY(-3px); }
  `;
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const dots = "...";

  return (
    <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", ...sx }}>
      <Typography
        component="span"
        sx={{
          fontSize: isMobile ? 16 : 18,
          fontWeight: 600,
          color: COLOR_PRIMARY,
          letterSpacing: "1px",
        }}
      >
        {text}
      </Typography>
      {dots.split("").map((char, index) => (
        <Typography
          key={index}
          component="span"
          sx={{
            display: "inline-block",
            animation: `${bounceLetterAnimation} 3s infinite`,
            animationDelay: `${index * 0.1}s`,
            fontSize: 20,
            fontWeight: 600,
            color: COLOR_PRIMARY,
            letterSpacing: "1px",
            minWidth: "8px",
          }}
        >
          {char}
        </Typography>
      ))}
    </Box>
  );
};

interface WriteAIDialogProps {
  open: boolean;
  onClose: () => void;
  onApply: (prompt: string, language: string) => Promise<void>;
}

const TitleWithIcon = ({ t }: { t: any }) => (
  <Box sx={{ display: "flex", alignItems: "center", gap: 1, justifyContent: "center" }}>
    <Image src="/images/AI_Chatbot.svg" alt="AI Chatbot" width={24} height={22} />
    <Typography
      sx={{
        fontWeight: 600,
        fontSize: 20,
        lineHeight: "28px",
        color: COLOR_BLACK,
      }}
    >
      {t("write_with_AI")}
    </Typography>
  </Box>
);

export default function WriteAIDialog({ open, onClose, onApply }: WriteAIDialogProps) {
  const t = useTranslations("common");
  const tAward = useTranslations("AwardCongratulationsPage");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [aiText, setAiText] = useState<string>("");
  const [language, setLanguage] = useState<string>("en");
  const [error, setError] = useState<string>("");

  
  
  const handleLanguageChange = (value: boolean) => {
    setLanguage(value ? "vi" : "en");
  };
  
  const handleApply = async () => {
    if (!aiText.trim()){
      setError(tAward("error_empty_prompt"));
      return;
    }
    setError("");
    setIsLoading(true);
    try {
      await onApply(aiText, language);
    } catch (error) {
      console.error("AI generation failed:", error);
    } finally {
      setTimeout(() => {
        setIsLoading(false);
        onClose();
      }, 1000);
    }
  };  

  return (
    <NxModal
      titleComponent={<TitleWithIcon t={t} />}
      open={open}
      onClose={isLoading ? () => {} : onClose}
      loading={isLoading}
      confirmText="Confirm"
      cancelText="Skip"
      titleSx={{ fontWeight: "600", fontSize: 20, lineHeight: "28px", textAlign: "center" }}
      
      sx={{
        "& .MuiDialog-root": {
          alignItems: isMobile ? "flex-end" : "center",
        },
        "& .MuiDialog-container": {
          alignItems: isMobile ? "flex-end !important" : "center !important",
        },
        "& .MuiPaper-root": {
          maxWidth: isMobile ? "100vw !important" : "460px !important",
          margin: isMobile ? "0px !important" : "32px !important",
          width: isMobile ? "100vw !important" : "auto",
          ...(isMobile && {
            borderBottomLeftRadius: "0px !important",
            borderBottomRightRadius: "0px !important",
            borderTopLeftRadius: "16px !important",
            borderTopRightRadius: "16px !important",
            position: "fixed !important",
            bottom: "0px !important",
            left: "0px !important",
            right: "0px !important",
            transition: "transform 1s ease-out !important",
            transform: open ? "translateY(0)" : "translateY(100%)",
          }),
        },
        "& .MuiDialogContent-root": {
          padding: isMobile ? "0px 16px !important" : "0px 24px !important",
        },
        ...(isMobile && {
          "& .MuiBackdrop-root": {
            transition: "opacity 1s ease-out !important",
          },
        }),
      }}
      
      childrenAction={
        <DialogActions sx={{ px: isMobile ? 2 : 3, py: isMobile ? 3 : 2 }}>
          <NxButton
            variant="primary"
            fullWidth
            type="submit"
            size="large"
            nxColor="white"
            nxBackgroundColor="#BB2649"
            sx={{
              padding: "12px 24px",
              lineHeight: "24px",
              fontSize: "16px",
              fontWeight: 600,
              height: "48px",
              minHeight: "48px",
              mt: 2,
              ...(isMobile && {
                fontSize: "14px",
                padding: "10px 20px",
              }),
            }}
            onClick={handleApply}
          >
            {isLoading ? <CircularProgress size={20} sx={{ color: "white" }} /> : tAward("button_generate")}
          </NxButton>
        </DialogActions>
      }
    >
      <Box
        sx={{
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {isLoading && (
          <LoadingOverlay>
            <Loading size={60} />
            <BottomText>
              <BounceText text={tAward("AI_generation")} />
            </BottomText>
          </LoadingOverlay>
        )}

        <Box sx={{ color: "#141718", fontSize: 14, fontWeight: 400, lineHeight: "24px" }}>{tAward("description")}</Box>
        <StyledTextarea
          aria-label="ai description"
          placeholder={tAward("placeholder_description")}
          minRows={isMobile ? 6 : 8}
          maxRows={isMobile ? 8 : 10}
          value={aiText}
          onChange={(e) => {
            setAiText(e.target.value);
            if (error) setError("");
          }}
          style={{
            borderColor: error ? "#d32f2f" : COLOR_BORDER, 
          }}
        />
        {error && (
          <Typography
            sx={{
              color: "#d32f2f",
              fontSize: 12,
              mt: 0.5,
              alignSelf: "flex-start",
            }}
          >
            {error}
          </Typography>
        )}
        <LanguageContainer>
          <Typography variant="body2" sx={{ color: "#141718", fontSize: 14, fontWeight: 400 }}>
            {tAward("output_language")}
          </Typography>
          <LanguageSwitcher
            value={language === "vi"}
            setValue={handleLanguageChange}
            isChange={false}
            loading={false}
          />
        </LanguageContainer>
      </Box>
    </NxModal>
  );
}
