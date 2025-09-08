import FormItem from "@/components/common/FormItem";
import NxButton from "@/components/common/NxButton";
import UploadAvatar from "@/components/common/UploadAvatar";
import { IAvatarData, IUserFormSubmit } from "@/types/models/user";
import { Box, InputBase } from "@mui/material";
import { styled, useTheme } from "@mui/material/styles";
import { useFormik } from "formik";
import { useTranslations } from "next-intl";
import * as Yup from "yup";
import { userFormDefaultValues } from "../utils";

const BorderInput = styled(Box)(() => ({
  border: "1px solid #ccc",
  borderRadius: "999px",
  display: "flex",
  alignItems: "center",
  padding: "6px 12px",
}));

type IUserForm = {
  defaultValues?: IUserFormSubmit;
  setAvatarData?: (values: IAvatarData) => void;
  onFinish: (values: IUserFormSubmit) => void;
  loading: boolean;
};

const UserForm = ({ defaultValues, onFinish, loading, setAvatarData }: IUserForm) => {
  const t = useTranslations("PersonalSetting");
  const theme = useTheme();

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
    <form
      onSubmit={(e) => {
        e.preventDefault();
        validation.handleSubmit();

        return false;
      }}
    >
      <Box
        sx={{
          textAlign: "center",
          mt: {
            xs: 2,
            lg: 8,
          },
          mb: {
            xs: 1,
            lg: 4,
          },
        }}
      >
        <UploadAvatar loading={loading} onChange={handleChangeAvatar} />
      </Box>
      <FormItem
        label={t("label.firstName")}
        required
        errorMessage={validation.touched.firstName ? validation.errors.firstName : ""}
      >
        <BorderInput>
          <InputBase
            value={validation.values.firstName}
            onChange={(e) => validation.setFieldValue("firstName", e.target.value)}
            placeholder={t("placeholder.firstName")}
            inputProps={{ inputMode: "text" }}
            sx={{ flex: 1, pl: 2, pr: 2 }}
          />
        </BorderInput>
      </FormItem>

      <FormItem
        label={t("label.lastName")}
        required
        errorMessage={validation.touched.lastName ? validation.errors.lastName : ""}
      >
        <BorderInput>
          <InputBase
            value={validation.values.lastName}
            onChange={(e) => validation.setFieldValue("lastName", e.target.value)}
            placeholder={t("placeholder.lastName")}
            inputProps={{ inputMode: "text" }}
            sx={{ flex: 1, pl: 2, pr: 2 }}
          />
        </BorderInput>
      </FormItem>

      <FormItem label={t("label.displayName")}>
        <BorderInput>
          <InputBase
            value={validation.values.displayName}
            onChange={(e) => validation.setFieldValue("displayName", e.target.value)}
            placeholder={t("placeholder.displayName")}
            inputProps={{ inputMode: "text" }}
            sx={{ flex: 1, pl: 2, pr: 2 }}
          />
        </BorderInput>
      </FormItem>

      <FormItem
        label={t("label.email")}
        required
        errorMessage={validation.touched.email ? validation.errors.email : ""}
      >
        <BorderInput>
          <InputBase
            value={validation.values.email}
            onChange={(e) => validation.setFieldValue("email", e.target.value)}
            placeholder={t("placeholder.email")}
            inputProps={{ inputMode: "text" }}
            sx={{ flex: 1, pl: 2, pr: 2 }}
          />
        </BorderInput>
      </FormItem>

      <FormItem
        label={t("label.phoneNumber")}
        required
        errorMessage={validation.touched.phoneNumber ? validation.errors.phoneNumber : ""}
      >
        <BorderInput>
          <InputBase
            disabled
            value={validation.values.phoneNumber}
            onChange={(e) => validation.setFieldValue("phoneNumber", e.target.value)}
            placeholder={t("placeholder.phoneNumber")}
            inputProps={{ inputMode: "numeric" }}
            sx={{ flex: 1, pl: 2, pr: 2 }}
          />
        </BorderInput>
      </FormItem>

      <NxButton
        loading={loading}
        disabled={loading}
        variant="primary"
        fullWidth
        type="submit"
        size="large"
        // sx={{ py: 1.5, fontSize: "1rem" }}
        nxColor="white"
        nxBackgroundColor="#BB2649"
      >
        Save
      </NxButton>
    </form>
  );
};

export default UserForm;
