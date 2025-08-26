"use client";

import { setProfileCookieOnServer } from "@/app/actions";
import UserForm from "@/features/settings/components/UserForm";
import { useGeneratedSignedUrlMutation, useUpdateMeMutation } from "@/features/settings/hooks/model";
import { setUserDataDefault } from "@/features/settings/utils";
import { withMutation } from "@/graphql/graphql-utils";
import useError from "@/hooks/useError";
import useUploadFile from "@/hooks/useUploadFile";
import { RootState } from "@/store/store";
import { IAvatarData, IUserFormSubmit } from "@/types/models/user";
import { Box } from "@mui/material";
import { styled } from "@mui/material/styles";
import { omit } from "radash";
import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import avatarDefault from "../../../public/images/avatar-default.png";
import backgroundPersonal from "../../../public/images/background-personal.svg";
import "./styles.css";

const PersonalSettingContainer = styled("div")(({ theme }) => ({
  position: "relative",
  width: "500px",
  [theme.breakpoints.down("sm")]: {
    width: "100%",
  },
}));

const Image = styled("div")(({ theme }) => ({
  width: "500px",
  height: "210px",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
  backgroundImage: `url(${backgroundPersonal.src})`,
  [theme.breakpoints.down("sm")]: {
    width: "100%",
    backgroundSize: "contain",
  },
}));

const UserFormContainer = styled("div")(({ theme }) => ({
  paddingBottom: "10px",
  [theme.breakpoints.down("sm")]: {
    padding: "10px 14px",
  },
}));

export default function PersonalSetting() {
  const profile = useSelector((state: RootState) => state.authUser.current);
  const [avatarData, setAvatarData] = useState<IAvatarData>({
    file: null,
    preview: "",
  });
  const [loading, setLoading] = useState<boolean>(false);
  const { getGraphQLErrorMessage } = useError();
  const [generatedSignedUrl] = useGeneratedSignedUrlMutation();
  const [updateMeMutation] = useUpdateMeMutation();
  const { catchError } = useError();
  const { uploadFile } = useUploadFile();

  const defaultValues = useMemo<IUserFormSubmit | undefined>(() => {
    if (profile) {
      return setUserDataDefault(profile) as IUserFormSubmit;
    }
  }, [profile]);

  const onSubmit = async (values: IUserFormSubmit) => {
    setLoading(true);
    let urlAvatar: string = "";
    if (avatarData.file) {
      const results = await withMutation(generatedSignedUrl)({
        variables: {
          data: { objects: [`user/${avatarData.file.name}`] },
        },
      });

      if (results.generateSignedUrl?.urls?.[0]) {
        const download_url = results.generateSignedUrl.urls[0].download;
        await uploadFile(download_url!, avatarData.file!)
          .then((result) => {
            urlAvatar = result ?? "";
            console.log("result", result);
          })
          .catch((err) => {
            toast.error(catchError(err));

            return;
          });
      }
    }
    const dataSend = {
      ...omit(values, ["avatarUrl", "phoneNumber"]),
      ...(urlAvatar || values.avatarUrl
        ? {
            avatarUrl: urlAvatar || values.avatarUrl,
          }
        : {}),
    };
    await withMutation(updateMeMutation)({
      variables: {
        form: dataSend,
      },
    })
      .then(async (result) => {
        toast.success(result.updateMe.message);
        setAvatarData({ ...avatarData, file: null });
        await setProfileCookieOnServer({
          ...profile,
          dataSend,
        });
        setLoading(false);
      })
      .catch((err) => {
        toast.error(getGraphQLErrorMessage(err));
        setLoading(false);
      });
  };

  return (
    <Box sx={{ backgroundColor: "#fff", display: "flex", justifyContent: "center" }}>
      <PersonalSettingContainer>
        <Image />
        <img
          src={avatarData.preview || defaultValues?.avatarUrl || avatarDefault.src}
          width={110}
          height={110}
          className="avatar-img"
          alt="avatar-default"
        />
        <UserFormContainer>
          <UserForm defaultValues={defaultValues} setAvatarData={setAvatarData} onFinish={onSubmit} loading={loading} />
        </UserFormContainer>
      </PersonalSettingContainer>
    </Box>
  );
}
