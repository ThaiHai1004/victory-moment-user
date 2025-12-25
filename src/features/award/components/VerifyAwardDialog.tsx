"use client";

import NxInput from "@/components/common/NxInput";
import NxModal from "@/components/common/NxModal";
import { AuthUser } from "@/store/types";
import { COLOR_BLACK, COLOR_PRIMARY } from "@/utils/theme";
import CloseIcon from "@mui/icons-material/Close";
import PhotoCamera from "@mui/icons-material/PhotoCamera";
import {
  Box,
  Button,
  CircularProgress,
  DialogActions,
  IconButton,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useFormik } from "formik";
import { useTranslations } from "next-intl";
import { ChangeEvent, useState } from "react";
import * as Yup from "yup";
import NxButton from "@/components/common/NxButton";
import Image from "next/image";
import { convertPhoneNumber } from "@/utils/formatter";

const TitleWithIcon = ({ t }: { t: any }) => {
  const theme = useTheme();
  const [openTooltip, setOpenTooltip] = useState<boolean>(false);
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const tooltipContent = (
    <Box sx={{ p: 1, fontSize: 14, fontWeight: 400 }}>
      <Typography variant="h6" fontWeight={700} sx={{ mb: 1, fontSize: 14 }}>
        {t("tooltip_info.title")}
      </Typography>
      <Typography variant="body2" sx={{ mb: 1 }}>
        {t("tooltip_info.description")}
      </Typography>
      <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
        {t("tooltip_info.after")}
      </Typography>
      <Typography variant="body2" sx={{ mb: 0.5 }}>
        {t("tooltip_info.description_steps.step1")}
      </Typography>
      <Typography variant="body2">{t("tooltip_info.description_steps.step2")}</Typography>
    </Box>
  );

  const handleTooltipToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setOpenTooltip(!openTooltip);
  };

  const handleTooltipClose = () => {
    setOpenTooltip(false);
  };

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1, justifyContent: "center" }}>
      <Typography
        sx={{
          fontWeight: 600,
          fontSize: 20,
          lineHeight: "28px",
          color: COLOR_BLACK,
        }}
      >
        {t("title")}
      </Typography>
      <Tooltip
        title={tooltipContent}
        arrow
        placement="bottom"
        open={isMobile ? openTooltip : undefined}
        onClose={handleTooltipClose}
        disableHoverListener={isMobile}
        disableTouchListener={isMobile}
        slotProps={{
          popper: {
            modifiers: [
              {
                name: "offset",
                options: {
                  offset: [-150, -8],
                },
              },
            ],
            sx: {
              "& .MuiTooltip-popper": {
                margin: "0 !important",
              },
            },
          },
          tooltip: {
            sx: {
              bgcolor: "common.white",
              color: "rgba(0, 0, 0, 0.87)",
              boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.15)",
              maxWidth: 350,
              p: 2,
              borderRadius: 2,
              m: 0,
            },
          },
          arrow: {
            sx: {
              color: "common.white",
              fontSize: "16px",
            },
          },
        }}
      >
        <Box sx={{ cursor: "pointer", display: "flex", alignItems: "center" }} onClick={handleTooltipToggle}>
          <Image src="/images/NoteAuthAward.png" alt="" width={24} height={24} />
        </Box>
      </Tooltip>
      {openTooltip && isMobile && (
        <Box
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 1200,
          }}
          onClick={handleTooltipClose}
        />
      )}
    </Box>
  );
};

interface VerifyAwardProps {
  profile: AuthUser | null;
  open: boolean;
  onClose: () => void;
  onConfirm?: (data: { firstName: string; lastName: string; phone: string; photos: File[] }) => void;
}

export default function VerifyAwardDialog({ open, onClose, onConfirm, profile }: VerifyAwardProps) {
  const t = useTranslations("AwardPage.dialog_verify");
  const tError = useTranslations("AwardPage.dialog_verify.error");

  const [photos, setPhotos] = useState<File[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [photoTouched, setPhotoTouched] = useState<boolean>(false);
  const theme = useTheme();

  const formik = useFormik({
    initialValues: {
      firstName: profile?.firstName || "",
      lastName: profile?.lastName || "",
      phone: convertPhoneNumber(profile?.phoneNumber || ""),
    },
    validationSchema: Yup.object({
      firstName: Yup.string().required(tError("first_name_required")),
      lastName: Yup.string().required(tError("last_name_required")),
      phone: Yup.string()
        .required(tError("phone_number_required"))
        .test("valid-phone", tError("phone_number_invalid"), (value) => {
          if (!value || value.trim() === "") return false;
          return /^([1-9]\d{8}|0\d{9})$/.test(value);
        }),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      setPhotoTouched(true);
      try {
        setIsLoading(true);
        const phone = convertPhoneNumber(values.phone);
        await onConfirm?.({ ...values, phone, photos });
      } finally {
        setSubmitting(false); // reset lại
        setIsLoading(false);
      }
    },
  });

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    setPhotoTouched(true);
    if (!e.target.files) return;
    setPhotos([...photos, ...Array.from(e.target.files)]);
  };

  const handleRemovePhoto = (index: number) => {
    setPhotoTouched(true);
    const newPhotos = [...photos];
    newPhotos.splice(index, 1);
    setPhotos(newPhotos);
  };

  return (
    <>
      <NxModal
        open={open}
        onClose={onClose}
        onConfirm={formik.submitForm}
        loading={formik.isSubmitting}
        titleComponent={<TitleWithIcon t={t} />}
        confirmText={t("confirm")}
        titleSx={{ fontWeight: "600", fontSize: 20, lineHeight: "28px", textAlign: "center" }}
        sx={{
          "& .MuiPaper-root": { maxWidth: "400px !important" },
          // [theme.breakpoints.down("sm")]: { maxHeight: "520px" },
        }}
        childrenAction={
          <DialogActions sx={{ px: 3, py: 2 }}>
            {/* <Button
            sx={{
              background: "linear-gradient(135deg, #dc004e 0%, #b8003d 100%)",
              color: "white",
              fontWeight: "bold",
              textTransform: "capitalize",
              borderRadius: "99px",
              padding: "14px 0px",
              "@media (max-width:390px)": {
                padding: "10px 0px",
              },
            }}
            variant="contained"
            size="large"
            fullWidth
            disabled={isLoading || !formik.isValid || !formik.dirty}
            onClick={formik.submitForm}
          >
            {isLoading ? <CircularProgress size={28} sx={{ color: "white" }} /> : t("confirm")}
          </Button> */}
            <NxButton
              loading={isLoading}
              disabled={isLoading || !formik.isValid || photos.length === 0}
              variant="primary"
              fullWidth
              type="submit"
              size="large"
              nxColor="#FFFFFF"
              nxBackgroundColor="#BB2649"
              sx={{ padding: "12px 24px", lineHeight: "24px" }}
              onClick={formik.submitForm}
            >
              {isLoading ? <CircularProgress size={28} sx={{ color: "white" }} /> : t("confirm")}
            </NxButton>
          </DialogActions>
        }
      >
        <Typography variant="subtitle2" sx={{ pb: 2 }}>
          {t("description")}
        </Typography>
        <form onSubmit={formik.handleSubmit}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <NxInput formik={formik} required name="firstName" label={t("first_name")} />
            <NxInput formik={formik} required name="lastName" label={t("last_name")} />
            <NxInput
              formik={formik}
              required
              name="phone"
              label={t("phone_number")}
              prefix="+84"
              inputProps={{ inputMode: "numeric", pattern: "[0-9]*" }}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                const value = e.target.value.replace(/[^\d]/g, "");
                formik.setFieldValue("phone", value);
              }}
            />

            {/* photos */}
            <Box>
              <Typography variant="subtitle2" fontWeight={500} gutterBottom>
                {t("photos")} {<span className="text-danger">*</span>}
              </Typography>
              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                {photos.map((photo, index) => (
                  <Box
                    key={index}
                    sx={{
                      position: "relative",
                      width: 120,
                      height: 120,
                      borderRadius: 3,
                      overflow: "hidden",
                      border: "1px solid #ccc",
                    }}
                  >
                    <img
                      src={URL.createObjectURL(photo)}
                      alt={`photo-${index}`}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                    <IconButton
                      size="small"
                      onClick={() => handleRemovePhoto(index)}
                      sx={{
                        position: "absolute",
                        top: 4,
                        right: 4,
                        backgroundColor: "rgba(255,255,255,0.8)",
                      }}
                    >
                      <CloseIcon fontSize="small" />
                    </IconButton>
                  </Box>
                ))}

                <Button
                  variant="outlined"
                  component="label"
                  sx={{
                    width: 120,
                    height: 120,
                    borderRadius: 3,
                    borderStyle: "dashed",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    color: COLOR_PRIMARY,
                    borderColor: COLOR_PRIMARY,
                  }}
                >
                  <PhotoCamera fontSize="large" />
                  <input type="file" hidden multiple accept="image/*" onChange={handlePhotoUpload} />
                </Button>
                {photos.length === 0 && photoTouched && (
                  <Typography color="error" variant="caption" sx={{ mt: 1 }}>
                    {tError("photo_required")}
                  </Typography>
                )}
                <Typography variant="subtitle2" className="text-muted" sx={{ pb: 2 }}>
                  {t("description_photo")}
                </Typography>
              </Box>
            </Box>
          </Box>
        </form>
      </NxModal>
    </>
  );
}
