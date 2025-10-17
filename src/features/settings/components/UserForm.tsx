import FormItem from "@/components/common/FormItem";
import NxButton from "@/components/common/NxButton";
import UploadAvatar from "@/components/common/UploadAvatar";
import { IAvatarData, IUserFormSubmit } from "@/types/models/user";
import { Box } from "@mui/material";
import { useFormik } from "formik";
import { useTranslations } from "next-intl";
import * as Yup from "yup";
import { userFormDefaultValues } from "../utils";
import EditInterestIcon from "@/components/icon/EditInterestIcon";
import { useState } from "react";
import NxModal from "@/components/common/NxModal";
import {
  BorderInput,
  StyledAvatarBox,
  StyledForm,
  StyledInputBase,
  StyledInterestListBox,
  StyledModalActionBox,
  StyledTitleModal,
} from "./components.style";
import { validateEmail, validateNotOnlySpaces } from "@/utils/formatter";

type IUserForm = {
  defaultValues?: IUserFormSubmit;
  setAvatarData?: (values: IAvatarData) => void;
  onFinish: (values: IUserFormSubmit) => void;
  loading: boolean;
  onUploadAvatar?: (file: File) => Promise<void>;
};

const interestsList = [
  { icon: "⚽", name: "Football" },
  { icon: "🏃‍♂️", name: "Running" },
  { icon: "💪", name: "Gym" },
  { icon: "⛳", name: "Golf" },
  { icon: "🎵", name: "Music" },
];

const UserForm = ({ defaultValues, onFinish, loading, setAvatarData, onUploadAvatar }: IUserForm) => {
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
    enableReinitialize: true,
    validationSchema: Yup.object({
      firstName: Yup.string()
        .required("First name is required")
        .test("not-only-spaces", "First name cannot contain only spaces", (value) => {
          if (!value || value.trim().length === 0) return false;
          return validateNotOnlySpaces(value, true);
        }),
      lastName: Yup.string()
        .required("Last name is required")
        .test("not-only-spaces", "Last name cannot contain only spaces", (value) => {
          if (!value || value.trim().length === 0) return false;
          return validateNotOnlySpaces(value, true);
        }),
      email: Yup.string()
        .required("Email is required")
        .test("not-empty", "Email is required", (value) => {
          return !!value && value.trim().length > 0;
        })
        .test("valid-email", "Email is not in correct format", validateEmail),
      displayName: Yup.string().test("not-only-spaces", "Display name cannot contain only spaces", (value) => {
        return validateNotOnlySpaces(value);
      }),
      phoneNumber: Yup.string()
        .nullable()
        .test(
          "valid-phone",
          "Phone number must be 9 digits (not starting with 0) or 10 digits (starting with 0)",
          (value) => {
            if (!value || value.trim() === "") return true;
            return /^([1-9]\d{8}|0\d{9})$/.test(value);
          },
        ),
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
          <UploadAvatar loading={loading} onChange={handleChangeAvatar} onUploadAvatar={onUploadAvatar} />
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
              onBlur={() => validation.setFieldTouched("firstName", true)}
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
              onBlur={() => validation.setFieldTouched("lastName", true)}
              placeholder={t("placeholder.lastName")}
              inputProps={{ inputMode: "text" }}
            />
          </BorderInput>
        </FormItem>

        <FormItem
          label={t("label.displayName")}
          errorMessage={validation.touched.displayName ? validation.errors.displayName : ""}
        >
          <BorderInput>
            <StyledInputBase
              value={validation.values.displayName}
              onChange={(e) => validation.setFieldValue("displayName", e.target.value)}
              onBlur={() => validation.setFieldTouched("displayName", true)}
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
              onBlur={() => validation.setFieldTouched("email", true)}
              placeholder={t("placeholder.email")}
              inputProps={{ inputMode: "text" }}
            />
          </BorderInput>
        </FormItem>

        <FormItem
          label={t("label.phoneNumber")}
          errorMessage={validation.touched.phoneNumber ? validation.errors.phoneNumber : ""}
        >
          <BorderInput sx={{ display: "flex", alignItems: "center" }}>
            <Box sx={{ minWidth: 40, fontWeight: 500, color: "#888", borderRight: "2px solid #eee", fontSize: "14px" }}>
              +84
            </Box>
            <StyledInputBase
              value={validation.values.phoneNumber}
              onChange={(e) => {
                const value = e.target.value;
                const filteredValue = value.replace(/[^\d]/g, "");
                validation.setFieldValue("phoneNumber", filteredValue);
              }}
              onBlur={() => validation.setFieldTouched("phoneNumber", true)}
              placeholder={t("placeholder.phoneNumber")}
              inputProps={{ inputMode: "numeric" }}
              sx={{ paddingLeft: "8px" }}
            />
          </BorderInput>
        </FormItem>
        {/* <FormItem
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
        </FormItem> */}

        <NxButton
          loading={loading}
          disabled={loading || !validation.isValid || !validation.dirty}
          variant="primary"
          fullWidth
          type="submit"
          size="large"
          nxColor="#FFFFFF"
          nxBackgroundColor="#BB2649"
          sx={{ padding: "12px 24px", lineHeight: "24px" }}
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
