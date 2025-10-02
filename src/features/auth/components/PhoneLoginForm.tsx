"use client";

import { PhoneNumberInput } from "@/components/common/PhoneNumberInput";
import { END_POINT_REQUEST_OTP } from "@/types/auth/api";
import { Box, Typography } from "@mui/material";
import { useFormik } from "formik";
import { toast } from "react-toastify";
import * as Yup from "yup";
import NxButton from "../../../components/common/NxButton";

type IProps = {
  handleSetOtp: () => void;
  setLoading: (value: boolean) => void;
  setPhone: (value: string) => void;
};

export default function PhoneLoginForm({ handleSetOtp, setLoading, setPhone }: IProps) {
  const formik = useFormik({
    initialValues: {
      prefix: "+84",
      phone: "",
    },
    validationSchema: Yup.object({
      phone: Yup.string()
        .required("Phone is required")
        .matches(/^(84)?[0-9]{9,10}$/, "Phone number must be valid Vietnamese phone number"),
    }),
    onSubmit: async (values) => {
      try {
        setLoading(true);

        let phoneNumber = values.phone;
        if (phoneNumber.startsWith("84")) {
          phoneNumber = phoneNumber.substring(2);
        }

        const result = await fetch(END_POINT_REQUEST_OTP, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            platform: "web",
          },
          body: JSON.stringify({ phoneNumber }),
        });

        setLoading(false);
        const data = await result.json();
        if (result.status === 200) {
          toast.success(data.message);
          setPhone(phoneNumber);
          handleSetOtp();

          return;
        }
        toast.error(data.message);
      } catch (error) {
        setLoading(false);
        toast.error((error as Error).message);
        console.error((error as Error).message);
      }
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <Box display="flex">
        <PhoneNumberInput
          prefix={formik.values.prefix}
          phone={formik.values.phone}
          onPrefixChange={(value) => formik.setFieldValue("prefix", value)}
          onPhoneChange={(value) => formik.setFieldValue("phone", value)}
        />
      </Box>
      {(formik.submitCount > 0 || formik.isSubmitting) && formik.errors.phone && (
        <Typography variant="body2" color="error" sx={{ mt: 1 }}>
          {formik.errors.phone}
        </Typography>
      )}
      <NxButton
        variant="primary"
        fullWidth
        type="submit"
        size="large"
        nxColor="white"
        nxBackgroundColor="#BB2649"
        sx={{ padding: "12px 24px", lineHeight: "24px", fontSize: "16px", fontWeight: 600, mt: 2 }}
      >
        Login
      </NxButton>
    </form>
  );
}
