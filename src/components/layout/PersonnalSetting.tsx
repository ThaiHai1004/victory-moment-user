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
import { Box, Button, List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
import { styled } from "@mui/material/styles";
import { omit } from "radash";
import React, { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import avatarDefault from "../../../public/images/avatar-default.svg";
import backgroundPersonal from "../../../public/images/background-personal.jpg";
import "./styles.css";
import ProfileIcon from "../icon/ProfileIcon";
import {
  ROUTER_SETTING_LANGUAGE,
  ROUTER_SETTING_NOTIFICATION,
  ROUTER_SETTING_PERSONAL,
  ROUTER_SETTING_POLICY,
} from "@/types/models/path";
import TranslateIcon from "../icon/TranslateIcon";
import PolicyIcon from "../icon/PolicyIcon";
import NotificationIcon from "../icon/NotificationIcon";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import ProfileCard from "@/features/settings/components/ProfileCard";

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
    height: "150px",
    backgroundSize: "cover",
  },
}));

const UserFormContainer = styled("div")(({ theme }) => ({
  paddingBottom: "10px",
  [theme.breakpoints.down("sm")]: {
    padding: "10px 14px",
  },
}));

export default function PersonalSetting() {
  const t = useTranslations("common.bar");
  const profile = useSelector((state: RootState) => state.authUser.current);
  const [avatarData, setAvatarData] = useState<IAvatarData>({
    file: null,
    preview: "",
  });
  const router = useRouter();
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [selectedSubItem, setSelectedSubItem] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const { getGraphQLErrorMessage } = useError();
  const [generatedSignedUrl] = useGeneratedSignedUrlMutation();
  const [updateMeMutation] = useUpdateMeMutation();
  const { catchError } = useError();
  const { uploadFile } = useUploadFile();

  const [isEditing, setIsEditing] = useState(false);

  const handleEdit = () => {
    setIsEditing(true);
  };
  const handleCancel = () => {
    setIsEditing(false);
  };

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

  const subItems = [
    {
      id: "personal",
      label: t("personal"),
      icon: <ProfileIcon></ProfileIcon>,
      link: ROUTER_SETTING_PERSONAL,
    },
    {
      id: "language",
      label: t("language"),
      icon: <TranslateIcon></TranslateIcon>,
      link: ROUTER_SETTING_LANGUAGE,
    },
    {
      id: "terms",
      label: t("terms"),
      icon: <PolicyIcon></PolicyIcon>,
      link: ROUTER_SETTING_POLICY,
    },
    {
      id: "notification",
      label: t("notification"),
      icon: <NotificationIcon></NotificationIcon>,
      link: ROUTER_SETTING_NOTIFICATION,
    },
  ];
  return (
    <Box sx={{ backgroundColor: "#fff", display: "flex", justifyContent: "center" }}>
      <PersonalSettingContainer>
        {/* <Box sx={{ display: { xs: "block", md: "none" } }}>
          <ProfileCard />
        </Box>
        <Box sx={{ display: { xs: "none", md: "block" } }}>
          <Image />
          <img
            src={avatarData.preview || defaultValues?.avatarUrl || avatarDefault.src}
            width={110}
            height={110}
            className="avatar-img"
            alt="avatar-default"
          />
        </Box>
        <Box sx={{ display: { xs: "none", md: "block" } }}>
          <UserFormContainer>
            <UserForm
              defaultValues={defaultValues}
              setAvatarData={setAvatarData}
              onFinish={onSubmit}
              loading={loading}
            />
          </UserFormContainer>
        </Box> */}
        <Box sx={{ display: { xs: "block", md: "none" } }}>
          {isEditing ? (
            <UserFormContainer>
              <UserForm
                defaultValues={defaultValues}
                setAvatarData={setAvatarData}
                onFinish={onSubmit}
                loading={loading}
              />
              <Button fullWidth variant="outlined" onClick={handleCancel} sx={{ mt: 2 }}>
                Cancel
              </Button>
            </UserFormContainer>
          ) : (
            <>
              <ProfileCard onEdit={handleEdit} />
              <List>
                {subItems.map((subItem) => (
                  <ListItem
                    key={subItem.id}
                    disablePadding
                    sx={{
                      p: 1,
                      pl: 3,
                      mb: 1,
                      borderRadius: 6,
                      transition: "background-color 0.3s ease",
                      backgroundColor: selectedItem === subItem.id ? "#E3F2FD" : "transparent",
                      "&:hover": {
                        backgroundColor: selectedItem === subItem.id ? "#BBDEFB" : "#F4F5F6",
                      },
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 36, justifyContent: "center" }}>
                      {subItem.icon && React.cloneElement(subItem.icon)}
                    </ListItemIcon>
                    <ListItemText
                      primary={subItem.label}
                      onClick={() => {
                        setSelectedItem(selectedItem);
                        setSelectedSubItem(subItem.id);

                        subItem.link && router.push(subItem.link);
                      }}
                      sx={{
                        cursor: "pointer",
                        pl: 2,
                        "& .MuiTypography-root": {
                          fontWeight: selectedSubItem === subItem.id ? 600 : 400,
                        },
                      }}
                    />
                  </ListItem>
                ))}
              </List>
            </>
          )}
        </Box>

       {/* <List sx={{ display: { sm: "block", md: "none" } }}>
          {subItems.map((subItem) => (
            <ListItem
              key={subItem.id}
              disablePadding
              sx={{
                p: 1,
                pl: 3,
                mb: 1,
                borderRadius: 6,
                transition: "background-color 0.3s ease",
                backgroundColor: selectedItem === subItem.id ? "#E3F2FD" : "transparent",
                "&:hover": {
                  backgroundColor: selectedItem === subItem.id ? "#BBDEFB" : "#F4F5F6",
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 36, justifyContent: "center" }}>
                {subItem.icon && React.cloneElement(subItem.icon)}
              </ListItemIcon>
              <ListItemText
                primary={subItem.label}
                onClick={() => {
                  setSelectedItem(selectedItem);
                  setSelectedSubItem(subItem.id);

                  subItem.link && router.push(subItem.link);
                }}
                sx={{
                  cursor: "pointer",
                  pl: 2,
                  "& .MuiTypography-root": {
                    fontWeight: selectedSubItem === subItem.id ? 600 : 400,
                  },
                }}
              />
            </ListItem>
          ))}
        </List> */}
      </PersonalSettingContainer>
    </Box>
  );
}
