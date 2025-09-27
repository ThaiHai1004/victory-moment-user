"use client";
import CloseIcon from "@mui/icons-material/Close";
import { Box, Button, CircularProgress, Dialog, DialogActions, DialogContent, IconButton, keyframes, Typography, useMediaQuery } from "@mui/material";
import { useState } from "react";
import NxModal from "@/components/common/NxModal";
import { useTranslations } from "next-intl";
import theme, { COLOR_BLACK, COLOR_BORDER, COLOR_PRIMARY } from "@/utils/theme";
import TextareaAutosize from '@mui/material/TextareaAutosize';
import Loading from "@/components/common/Loading";


const BounceText = ({ text, sx = {} }: { text: string; sx?: any }) => {
  const bounceLetterAnimation = keyframes`
    0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
    40% { transform: translateY(-12px); }
    60% { transform: translateY(-6px); }
  `;

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', ...sx }}>
      {text.split('').map((char, index) => (
        <Typography
          key={index}
          component="span"
          sx={{
            display: 'inline-block',
            animation: `${bounceLetterAnimation} 3s infinite`,
            animationDelay: `${index * 0.1}s`,
            fontSize: 20,
            fontWeight: 600,
            color: COLOR_PRIMARY,
            letterSpacing: char === ' ' ? '8px' : '1px',
            minWidth: char === ' ' ? '8px' : 'auto',
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </Typography>
      ))}
    </Box>
  );
};
interface WriteAIDialogProps {
  open: boolean;
  onClose: () => void;
  onApply: (prompt: string) => Promise<void>;
}

export default function WriteAIDialog({
  open,
  onClose,
  onApply,
}: WriteAIDialogProps) {
  const t = useTranslations("common");
  const tAward = useTranslations("AwardCongratulationsPage");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [aiText, setAiText] = useState<string>("");

  const handleApply = async () => {
    if (!aiText.trim()) return;

    setIsLoading(true);
    try {
      await onApply(aiText);
    } catch (error) {
      console.error("AI generation failed:", error);
    } finally {
      setTimeout(() => {
        setIsLoading(false);
        onClose();
      }, 1000);
      // setIsLoading(false);
    }
  };

  if (isMobile) {
    return (
      <Dialog
        open={open}
        onClose={isLoading ? () => { } : onClose}
        maxWidth="sm"
        sx={{
          "& .MuiDialog-paper": {
            backgroundColor: "#fff",
            display: "flex",
            flexDirection: "column",
            borderRadius: "16px",
            margin: "16px",
            maxWidth: "calc(100vw - 32px)",
            width: "100%",
            maxHeight: "80vh",
            minHeight: "60vh",
          },
          "& .MuiBackdrop-root": {
            backgroundColor: "rgba(0, 0, 0, 0.5)",
          }
        }}
      >
        <Box sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          p: 1,
          borderBottom: "1px solid #F4F5F6",
          flexShrink: 0
        }}>
          <IconButton onClick={onClose} sx={{ p: 1 }} disabled={isLoading}>
            <CloseIcon />
          </IconButton>
          <Typography variant="h6" sx={{
            fontWeight: 600,
            fontSize: 18,
            lineHeight: "24px",
            color: COLOR_BLACK
          }}>
            {tAward("description")}
          </Typography>
          <Box sx={{ width: 40 }} />
        </Box>

        {/* Content */}
        <DialogContent sx={{
          flex: 1,
          p: 2,
          overflow: "auto",
          backgroundColor: "#fff",
          display: "flex",
          flexDirection: "column"
        }}>
          {isLoading ? (
            <Box sx={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "rgba(255, 255, 255, 0.98)",
              zIndex: 1000,
            }}>
              <Box sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 2,
                maxWidth: "280px",
                textAlign: "center",
              }}>
                <Loading size={45} />
                <Box>
                  <BounceText
                    text={tAward("AI_generation")}
                    sx={{
                      fontSize: 14,
                      fontWeight: 500,
                      mb: 0.5,
                    }}
                  />
                </Box>
              </Box>
            </Box>
          ) : null}
          <TextareaAutosize
            aria-label="ai description"
            placeholder={tAward("placeholder_description")}
            minRows={8}
            value={aiText}
            onChange={(e) => setAiText(e.target.value)}
            style={{
              width: "100%",
              border: `1px solid ${COLOR_BORDER}`,
              borderRadius: "8px",
              padding: "12px 16px",
              fontSize: "16px",
              lineHeight: "24px",
              fontFamily: 'inherit',
              color: COLOR_BLACK,
              resize: "vertical",
              boxSizing: "border-box",
              backgroundColor: "white",
              flex: 1,
              minHeight: "200px",
            }}
          />
        </DialogContent>

        {/* Actions */}
        <DialogActions sx={{
          p: 2,
          gap: 1.5,
          borderTop: "1px solid #F4F5F6",
          backgroundColor: "#fff",
          flexShrink: 0
        }}>
          <Button
            disabled={isLoading}
            variant="contained"
            sx={{
              borderRadius: "50px",
              textTransform: "none",
              px: 4,
              py: "12px",
              fontWeight: 600,
              fontSize: "16px",
              lineHeight: "24px",
              backgroundColor: COLOR_PRIMARY,
              color: "white",
              flex: 1,
              "&:hover": {
                backgroundColor: COLOR_PRIMARY,
                opacity: 0.9
              }
            }}
            onClick={handleApply}
          >
            {isLoading ? <CircularProgress size={20} sx={{ color: "white" }} /> : t("apply")}
          </Button>
        </DialogActions>
      </Dialog >
    );
  }

  // Desktop version 
  return (
    <NxModal
      title={tAward("description")}
      open={open}
      onClose={isLoading ? () => { } : onClose}
      loading={isLoading}
      confirmText="Confirm"
      cancelText="Skip"
      titleSx={{ fontWeight: "600", fontSize: 20, lineHeight: "28px", textAlign: "center" }}
      sx={{
        "& .MuiPaper-root": { maxWidth: "460px !important" },
        "& .MuiDialogContent-root": { padding: "0px 24px !important" },
      }}
      childrenAction={
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button
            disabled={isLoading}
            variant="outlined"
            sx={{
              borderRadius: "50px",
              textTransform: "none",
              px: 4,
              py: "12px",
              fontWeight: 600,
              fontSize: "16px",
              lineHeight: "24px",
              color: "white",
              backgroundColor: COLOR_PRIMARY,
              flex: 1
            }}
            onClick={handleApply}
          >
            {isLoading ? <CircularProgress size={20} sx={{ color: "white" }} /> : t("apply")}
          </Button>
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
          <Box sx={{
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
            gap: 2
          }}>
            <Loading size={60} />
            <BounceText
              text={tAward("AI_generation")}
              sx={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: "80px",
              }}
            />
          </Box>
        )}
        <Box sx={{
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
          gap: 2
        }}>
          <Loading size={60} />
          <BounceText
            text={tAward("AI_generation")}
            sx={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: "80px",
            }}
          />
        </Box>
        <TextareaAutosize
          aria-label="ai description"
          placeholder={tAward("placeholder_description")}
          minRows={10}
          maxRows={15}
          value={aiText}
          onChange={(e) => { setAiText(e.target.value); }}
          style={{
            marginTop: "16px",
            width: "100%",
            border: `1px solid ${COLOR_BORDER}`,
            borderRadius: "8px",
            padding: "12px 16px",
            fontSize: "16px",
            lineHeight: "24px",
            fontFamily: 'inherit',
            color: COLOR_BLACK,
            resize: "vertical",
            boxSizing: "border-box",
            backgroundColor: "white",
          }}
        />
      </Box>
    </NxModal>
  );
}