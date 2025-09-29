"use client";

import NxInput from "@/components/common/NxInput";
import CloseIcon from "@mui/icons-material/Close";
import PhotoCamera from "@mui/icons-material/PhotoCamera";
import { Box, Button, CircularProgress, DialogActions, IconButton, Typography, useTheme } from "@mui/material";
import { useFormik } from "formik";
import { ChangeEvent, useState } from "react";
import * as Yup from "yup";
import NxModal from "@/components/common/NxModal";
import { useTranslations } from "next-intl";
import { COLOR_PRIMARY } from "@/utils/theme";
import { AuthUser } from "@/store/types";

interface VerifyAwardProps {
  profile: AuthUser | null;
  open: boolean;
  onClose: () => void;
  onConfirm?: (data: { firstName: string; lastName: string; phone: string; photos: File[] }) => void;
}

export default function VerifyAwardDialog({ open, onClose, onConfirm, profile }: VerifyAwardProps) {
  const t = useTranslations("PersonalSetting");
  const [photos, setPhotos] = useState<File[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const theme = useTheme();

  const formik = useFormik({
    initialValues: {
      firstName: profile?.firstName || "",
      lastName: profile?.lastName || "",
      phone: profile?.phoneNumber || "",
    },
    validationSchema: Yup.object({
      firstName: Yup.string().required("First name is required"),
      lastName: Yup.string().required("Last name is required"),
      // phone: Yup.string()
      //   .required("Phone is required")
      //   .matches(/^[0-9]+$/, "Phone must be numbers"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        setIsLoading(true);
        await onConfirm?.({ ...values, photos });
      } finally {
        setSubmitting(false); // reset lại
        setIsLoading(false);
      }
    },
  });

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    setPhotos([...photos, ...Array.from(e.target.files)]);
  };

  const handleRemovePhoto = (index: number) => {
    const newPhotos = [...photos];
    newPhotos.splice(index, 1);
    setPhotos(newPhotos);
  };

  return (
    <NxModal
      open={open}
      onClose={onClose}
      onConfirm={formik.submitForm}
      loading={formik.isSubmitting}
      title="Verify the award"
      confirmText="Confirm"
      cancelText="Skip"
      titleSx={{ fontWeight: "600", fontSize: 20, lineHeight: "28px", textAlign: "center" }}
      sx={{
        "& .MuiPaper-root": { maxWidth: "400px !important" },
        [theme.breakpoints.down("sm")]: { maxHeight: "600px" },
      }}
      childrenAction={
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button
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
            disabled={isLoading}
            onClick={formik.submitForm}
          >
            {isLoading ? <CircularProgress size={28} sx={{ color: "white" }} /> : "Confirm"}
          </Button>
        </DialogActions>
      }
    >
      <Typography variant="subtitle2" sx={{ pb: 2 }}>
        Please enter information in the form below:
      </Typography>
      <form onSubmit={formik.handleSubmit}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <NxInput formik={formik} required name="firstName" label="First name" />
          <NxInput formik={formik} required name="lastName" label="Last name" />
          <NxInput formik={formik} required name="phone" label="Phone number" />

          {/* photos */}
          <Box>
            <Typography variant="subtitle2" fontWeight={500} gutterBottom>
              Photos {<span className="text-danger">*</span>}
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
              <Typography variant="subtitle2" className="text-muted" sx={{ pb: 2 }}>
                The photo can be of the award itself, you with the award, or a screenshot of the confirmation email.
              </Typography>
            </Box>
          </Box>
        </Box>
      </form>
    </NxModal>
  );
}
