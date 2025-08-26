"use client";

import NxDialog from "@/components/common/NxDialog";
import NxInput from "@/components/common/NxInput";
import CloseIcon from "@mui/icons-material/Close";
import PhotoCamera from "@mui/icons-material/PhotoCamera";
import { Box, Button, IconButton, Typography } from "@mui/material";
import { useFormik } from "formik";
import { ChangeEvent, useState } from "react";
import * as Yup from "yup";

interface VerifyAwardProps {
  open: boolean;
  onClose: () => void;
  onConfirm?: (data: { firstName: string; lastName: string; phone: string; photos: File[] }) => void;
}

export default function VerifyAwardDialog({ open, onClose, onConfirm }: VerifyAwardProps) {
  const [photos, setPhotos] = useState<File[]>([]);

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      phone: "",
    },
    validationSchema: Yup.object({
      // firstName: Yup.string().required("First name is required"),
      // lastName: Yup.string().required("Last name is required"),
      // phone: Yup.string()
      //   .required("Phone is required")
      //   .matches(/^[0-9]+$/, "Phone must be numbers"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        await onConfirm?.({ ...values, photos });
      } finally {
        setSubmitting(false); // reset lại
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
    <NxDialog
      open={open}
      onClose={onClose}
      onConfirm={formik.submitForm}
      loading={formik.isSubmitting}
      title="Verify the award"
      confirmText="Confirm"
      cancelText="Skip"
    >
      <form onSubmit={formik.handleSubmit}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <NxInput formik={formik} name="firstName" label="First name" />
          <NxInput formik={formik} name="lastName" label="Last name" />
          <NxInput formik={formik} name="phone" label="Phone number" />

          {/* photos */}
          <Box>
            <Typography variant="subtitle2" fontWeight={500} gutterBottom>
              Photos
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
                  color: "text.secondary",
                }}
              >
                <PhotoCamera fontSize="large" />
                <input type="file" hidden multiple accept="image/*" onChange={handlePhotoUpload} />
              </Button>
            </Box>
          </Box>
        </Box>
      </form>
    </NxDialog>
  );
}
