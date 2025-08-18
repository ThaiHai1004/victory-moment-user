"use client";

import { CameraAlt as CameraIcon, Save as SaveIcon } from "@mui/icons-material";
import {
  Avatar,
  Button,
  Card,
  CardContent,
  CardMedia,
  IconButton,
  TextField,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { Field, Form, Formik } from "formik";
import React from "react";
import * as Yup from "yup";

// Styled components
const StyledCard = styled(Card)(() => ({
  maxWidth: 400,
  margin: "auto",
  borderRadius: 16,
  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
  overflow: "visible",
}));

const StyledCardMedia = styled(CardMedia)({
  height: 150,
  borderTopLeftRadius: 16,
  borderTopRightRadius: 16,
  position: "relative",
  background: "linear-gradient(45deg, #4b6cb7, #182848)",
});

const AvatarContainer = styled("div")(({ theme }) => ({
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  backgroundColor: "#fff",
  border: `4px solid ${theme.palette.background.paper}`,
  borderRadius: "50%",
}));

const UploadButton = styled(IconButton)(({ theme }) => ({
  position: "absolute",
  top: "70%",
  left: "50%",
  transform: "translateX(-50%)",
  backgroundColor: theme.palette.grey[100],
  "&:hover": {
    backgroundColor: theme.palette.grey[300],
  },
  padding: theme.spacing(0.5),
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: 8,
    "& fieldset": {
      borderColor: theme.palette.grey[300],
    },
    "&:hover fieldset": {
      borderColor: theme.palette.grey[400],
    },
    "&.Mui-focused fieldset": {
      borderColor: theme.palette.primary.main,
    },
  },
  marginBottom: theme.spacing(2),
}));

const SaveButton = styled(Button)(({ theme }) => ({
  marginTop: theme.spacing(2),
  backgroundColor: "#000",
  color: "#fff",
  textTransform: "none",
  padding: theme.spacing(1, 3),
  "&:hover": {
    backgroundColor: "#333",
  },
  borderRadius: 8,
}));

// Validation schema
const validationSchema = Yup.object({
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phoneNumber: Yup.string()
    .matches(/^[0-9]{10}$/, "Phone number must be 10 digits")
    .required("Phone number is required"),
});

const ProfileManage: React.FC = () => {
  const initialValues = {
    firstName: "Bo",
    lastName: "Hug",
    email: "demo@gmail.com",
    phoneNumber: "084287123",
  };

  const handleSubmit = (values: typeof initialValues) => {
    console.log("Form values:", values);
    // Thêm logic lưu dữ liệu (API call, etc.) tại đây
  };

  return (
    <StyledCard>
      <StyledCardMedia>
        <AvatarContainer>
          <Avatar
            alt="User Avatar"
            src="https://via.placeholder.com/100?text=Avatar"
            sx={{ width: 100, height: 100 }}
          />
        </AvatarContainer>
        <UploadButton color="primary">
          <CameraIcon />
          <input type="file" hidden />
        </UploadButton>
      </StyledCardMedia>
      <CardContent sx={{ pt: 6, textAlign: "center", px: 2 }}>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched }) => (
            <Form>
              <Field
                as={StyledTextField}
                name="firstName"
                label="First name"
                variant="outlined"
                fullWidth
                error={touched.firstName && !!errors.firstName}
                helperText={touched.firstName && errors.firstName}
              />
              <Field
                as={StyledTextField}
                name="lastName"
                label="Last name"
                variant="outlined"
                fullWidth
                error={touched.lastName && !!errors.lastName}
                helperText={touched.lastName && errors.lastName}
              />
              <Field
                as={StyledTextField}
                name="email"
                label="Email"
                variant="outlined"
                fullWidth
                error={touched.email && !!errors.email}
                helperText={touched.email && errors.email}
              />
              <Field
                as={StyledTextField}
                name="phoneNumber"
                label="Phone number"
                variant="outlined"
                fullWidth
                error={touched.phoneNumber && !!errors.phoneNumber}
                helperText={touched.phoneNumber && errors.phoneNumber}
              />
              <SaveButton
                type="submit"
                variant="contained"
                startIcon={<SaveIcon />}
              >
                Save
              </SaveButton>
            </Form>
          )}
        </Formik>
      </CardContent>
    </StyledCard>
  );
};

export default ProfileManage;
