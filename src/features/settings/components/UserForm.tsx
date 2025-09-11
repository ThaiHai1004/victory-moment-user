import FormItem from "@/components/common/FormItem";
import NxButton from "@/components/common/NxButton";
import UploadAvatar from "@/components/common/UploadAvatar";
import { IAvatarData, IUserFormSubmit } from "@/types/models/user";
import { Box, InputBase, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useFormik } from "formik";
import { useTranslations } from "next-intl";
import * as Yup from "yup";
import { userFormDefaultValues } from "../utils";
import { Edit } from "@mui/icons-material";
import EditInterestIcon from "@/components/icon/EditInterestIcon";
import { useState } from "react";
import NxModal from "@/components/common/NxModal";

const StyledForm = styled("form")(({ theme }) => ({
  marginTop: "100px",
  [theme.breakpoints.down("sm")]: {
    marginTop: "10px",
    marginBottom: "100px",
  },
}));

const BorderInput = styled("div")(() => ({
  border: "1px solid #E0E2E5",
  borderRadius: "999px",
  display: "flex",
  alignItems: "center",
  padding: "12px 20px",
}));

const StyledAvatarBox = styled(Box)(({ theme }) => ({
  textAlign: "center",
  [theme.breakpoints.down("sm")]: {},
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  flex: 1,
  lineHeight: "24px",
  "& .MuiInputBase-input": {
    color: "#141718",
    fontSize: "14px",
    lineHeight: "24px",
    paddingTop: 0,
    paddingBottom: 0,
  },
}));

type IUserForm = {
  defaultValues?: IUserFormSubmit;
  setAvatarData?: (values: IAvatarData) => void;
  onFinish: (values: IUserFormSubmit) => void;
  loading: boolean;
};

const StyledInterestListBox = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(1.5),
  flexWrap: "wrap",
  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(1),
  },
}));

const StyledTitleModal = styled(Typography)(({ theme }) => ({
  fontWeight: 400,
  fontSize: 14,
  lineHeight: "24px",
  color: "#141718",
  letterSpacing: "0px",
  marginBottom: theme.spacing(1),
}));

const StyledModalActionBox = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  padding: "24px",
  gap: theme.spacing(2),
}));

const interestsList = [
  { icon: "⚽", name: "Football" },
  { icon: "🏃‍♂️", name: "Running" },
  { icon: "💪", name: "Gym" },
  { icon: "⛳", name: "Golf" },
  { icon: "🎵", name: "Music" },
];

const UserForm = ({ defaultValues, onFinish, loading, setAvatarData }: IUserForm) => {
  const t = useTranslations("PersonalSetting");
  const [openInterest, setOpenInterest] = useState(false);

  const handleOpenInterest = () => {
    setOpenInterest(true);
  };
  const handleCloseInterest = () => {
    setOpenInterest(false);
  };

  const onSubmit = (values: IUserFormSubmit) => {
    onFinish(values);
  };

  const validation = useFormik({
    initialValues: userFormDefaultValues(defaultValues),
    validationSchema: Yup.object({
      firstName: Yup.string().required("First name is required"),
      lastName: Yup.string().required("Last name is required"),
      email: Yup.string().required("Email is required").email("Email is not in correct format"),
      // phoneNumber: Yup.string().required("Phone is required"),
    }),
    onSubmit,
  });

  const handleChangeAvatar = (file: File, preview: string) => {
    typeof setAvatarData === "function" && setAvatarData({ file, preview });
  };

  return (
    <>
      <StyledForm
        onSubmit={(e) => {
          e.preventDefault();
          validation.handleSubmit();

          return false;
        }}
      >
        <StyledAvatarBox>
          <UploadAvatar loading={loading} onChange={handleChangeAvatar} />
        </StyledAvatarBox>
        <FormItem
          label={t("label.firstName")}
          required
          errorMessage={validation.touched.firstName ? validation.errors.firstName : ""}
        >
          <BorderInput>
            <StyledInputBase
              value={validation.values.firstName}
              onChange={(e) => validation.setFieldValue("firstName", e.target.value)}
              placeholder={t("placeholder.firstName")}
              inputProps={{ inputMode: "text" }}
            />
          </BorderInput>
        </FormItem>

        <FormItem
          label={t("label.lastName")}
          required
          errorMessage={validation.touched.lastName ? validation.errors.lastName : ""}
        >
          <BorderInput>
            <StyledInputBase
              value={validation.values.lastName}
              onChange={(e) => validation.setFieldValue("lastName", e.target.value)}
              placeholder={t("placeholder.lastName")}
              inputProps={{ inputMode: "text" }}
            />
          </BorderInput>
        </FormItem>

        <FormItem label={t("label.displayName")}>
          <BorderInput>
            <StyledInputBase
              value={validation.values.displayName}
              onChange={(e) => validation.setFieldValue("displayName", e.target.value)}
              placeholder={t("placeholder.displayName")}
              inputProps={{ inputMode: "text" }}
            />
          </BorderInput>
        </FormItem>

        <FormItem
          label={t("label.email")}
          required
          errorMessage={validation.touched.email ? validation.errors.email : ""}
        >
          <BorderInput>
            <StyledInputBase
              value={validation.values.email}
              onChange={(e) => validation.setFieldValue("email", e.target.value)}
              placeholder={t("placeholder.email")}
              inputProps={{ inputMode: "text" }}
            />
          </BorderInput>
        </FormItem>

        <FormItem
          label={t("label.phoneNumber")}
          required
          errorMessage={validation.touched.phoneNumber ? validation.errors.phoneNumber : ""}
        >
          <BorderInput>
            <StyledInputBase
              disabled
              value={validation.values.phoneNumber}
              onChange={(e) => validation.setFieldValue("phoneNumber", e.target.value)}
              placeholder={t("placeholder.phoneNumber")}
              inputProps={{ inputMode: "numeric" }}
              sx={{
                "& .MuiInputBase-input": {
                  color: "#777E90",
                },
              }}
            />
          </BorderInput>
        </FormItem>
        <FormItem
          label={t("label.interests")}
          labelExtra={<EditInterestIcon onClick={handleOpenInterest} onClose={handleCloseInterest} />}
        >
          <StyledInterestListBox>
            {interestsList.map((item) => (
              <NxButton key={item.name} variant="interest" startIcon={<span>{item.icon}</span>}>
                {item.name}
              </NxButton>
            ))}
          </StyledInterestListBox>
        </FormItem>

        <NxButton
          loading={loading}
          disabled={loading}
          variant="primary"
          fullWidth
          type="submit"
          size="large"
          nxColor="#FFFFFF"
          nxBackgroundColor="#BB2649"
          sx={{ mt: "20px", padding: "14px 24px" }}
        >
          {t("button.save")}
        </NxButton>
      </StyledForm>
      <NxModal
        open={openInterest}
        title={t("label.interests")}
        centerTitle={true}
        onClose={handleCloseInterest}
        onConfirm={handleCloseInterest}
        childrenAction={
          <StyledModalActionBox>
            <NxButton
              onClick={handleCloseInterest}
              variant="outlined"
              fullWidth
              nxColor="#141718"
              sx={{
                padding: "14px 24px",
                "@media (max-width:600px)": {
                  padding: "8px 16px",
                },
              }}
            >
              {t("interestsModal.cancel")}
            </NxButton>
            <NxButton
              onClick={handleCloseInterest}
              variant="primary"
              fullWidth
              sx={{
                padding: "14px 24px",
                "@media (max-width:600px)": {
                  padding: "8px 16px",
                },
              }}
              nxColor="#FFFFFF"
              nxBackgroundColor="#BB2649"
            >
              {t("interestsModal.save")}
            </NxButton>
          </StyledModalActionBox>
        }
      >
        <Box>
          <StyledTitleModal>{t("interestsModal.description")}</StyledTitleModal>
          <StyledInterestListBox>
            {interestsList.map((item) => (
              <NxButton key={item.name} variant="interest" startIcon={<span>{item.icon}</span>}>
                {item.name}
              </NxButton>
            ))}
          </StyledInterestListBox>
        </Box>
      </NxModal>
    </>
  );
};

export default UserForm;
