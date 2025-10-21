"use client";

import { setProfileCookieOnServer } from "@/app/actions";
import authSlice from "@/features/auth/authSlice";
import ProfileCard from "@/features/settings/components/ProfileCard";
import UserForm from "@/features/settings/components/UserForm";
import WallpaperEditor from "@/features/settings/components/WallpaperEditor";
import {
  useDeleteMeMutation,
  useDeletePersonalUserMutation,
  useGeneratedSignedUrlMutation,
  useUpdateMeMutation,
} from "@/features/settings/hooks/model";
import { setUserDataDefault } from "@/features/settings/utils";
import { withMutation } from "@/graphql/graphql-utils";
import useError from "@/hooks/useError";
import useUploadFile from "@/hooks/useUploadFile";
import { RootState } from "@/store/store";
import { AuthUser } from "@/store/types";
import {
  ROUTER_SETTING_LANGUAGE,
  ROUTER_SETTING_NOTIFICATION,
  ROUTER_SETTING_PERSONAL,
  ROUTER_SETTING_POLICY,
} from "@/types/models/path";
import { IAvatarData, IUserFormSubmit } from "@/types/models/user";
import { handleLogout } from "@/utils/logout";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import {
  Avatar,
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { omit } from "radash";
import React, { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import avatarDefault from "../../../public/images/avatar-default.svg";
import backgroundPersonal from "../../../public/images/background-personal.jpg";
import NxDialog from "../common/NxDialog";
import EditImageIcon from "../icon/EditImageIcon";
import LogoutIcon from "../icon/LogoutIcon";
import NotificationIcon from "../icon/NotificationIcon";
import PolicyIcon from "../icon/PolicyIcon";
import ProfileIcon from "../icon/ProfileIcon";
import TranslateIcon from "../icon/TranslateIcon";
import WarningIcon from "../icon/WarningIcon";
import "./styles.css";
import { BProgress } from "@bprogress/core";
import { compressMainImage } from "@/hooks/useOptimizedUploadPage";
import DeleteAccountIcon from "../icon/DeleteAccountIcon";
import DeleteAccountDialog from "../common/DeleteAccountDialog";
import Loading from "../common/Loading";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { COLOR_BACKGROUND_LIGHT } from "@/utils/theme";

interface ImageProps {
  src: string;
}

interface DataSend {
  email: string;
  firstName: string;
  lastName: string;
  displayName?: string;
  wallpaperUrl?: string;
  avatarUrl?: string;
  phoneNumber?: string | null;
}

const PersonalSettingContainer = styled("div")(({ theme }) => ({
  position: "relative",
  width: "472px",
  [theme.breakpoints.down("md")]: {
    width: "100%",
  },
}));

const Image = styled("div")<ImageProps>(({ theme, src }) => ({
  width: "472px",
  height: "236px",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
  backgroundImage: `url(${src})`,
  borderRadius: "24px",
  [theme.breakpoints.down("sm")]: {
    width: "100%",
    height: "150px",
    backgroundSize: "cover",
  },
}));

const UserFormContainer = styled("div")(({ theme }) => ({
  marginTop: "80px",
  paddingBottom: "10px",
  [theme.breakpoints.down("sm")]: {
    padding: "10px 14px",
    marginTop: "10px",
  },
}));
const ImageContainer = styled("div")({
  position: "relative",
});

const EditImgButton = styled(IconButton)({
  position: "absolute",
  top: "16px",
  right: "16px",
  backgroundColor: "#0000004D",
  backdropFilter: "blur(4px)",
  "&:hover": {
    backgroundColor: "#5050504d",
  },
});
const ProfileAvatar = styled(Avatar)(({ theme }) => ({
  width: 80,
  height: 80,
  border: "3px solid white",
  margin: "0 auto",
}));

const LoadingOverlay = styled(Box)({
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 9999,
});

export default function PersonalSetting() {
  const tConfirmLogout = useTranslations("common.confirm_logout");
  const t = useTranslations("common.bar");
  const profile = useSelector((state: RootState) => state.authUser.current);

  const [avatarData, setAvatarData] = useState<IAvatarData>({
    file: null,
    preview: "",
  });
  const [wallpaperData, setWallpaperData] = useState<IAvatarData>({
    file: null,
    preview: "",
  });
  const dispatch = useDispatch();
  const router = useRouter();
  const [isLogoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [selectedSubItem, setSelectedSubItem] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const { getGraphQLErrorMessage } = useError();
  const [generatedSignedUrl] = useGeneratedSignedUrlMutation();
  const [updateMeMutation] = useUpdateMeMutation();
  const { catchError } = useError();
  const { uploadFile } = useUploadFile();
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [openEditDialogImg, setOpenEditDialogImg] = useState(false);
  const [openDelete, setOpenDelete] = useState<boolean>(false);
  const [openAvatarLightBox, setOpenAvatarLightBox] = useState<boolean>(false);
  const [openWallpaperLightBox, setOpenWallpaperLightBox] = useState<boolean>(false);

  const [deleteMutation, { loading: deleteLoading }] = useDeleteMeMutation({
    onError: (err) => {
      toast.error(catchError(err));
    },
    onCompleted: async (result) => {
      toast.success(result.deleteMe.message);
      setOpenDelete(false);
      await handleLogout({
        dispatch,
        router,
        profile,
      });
    },
  });

  const handleDeleteAccount = () => {
    if (!profile?.id) {
      return;
    }
    void deleteMutation({
      variables: {},
    });
  };

  const defaultValues = useMemo<IUserFormSubmit | undefined>(() => {
    if (profile) {
      const userData = setUserDataDefault(profile) as IUserFormSubmit;
      if (userData.phoneNumber && userData.phoneNumber.startsWith("+84")) {
        userData.phoneNumber = userData.phoneNumber.slice(3);
      }
      if (userData.phoneNumber && userData.phoneNumber.length === 10 && userData.phoneNumber.startsWith("0")) {
        userData.phoneNumber = userData.phoneNumber.slice(1);
      }
      return userData;
    }
  }, [profile]);

  const generateUrlAndUpload = async (imgData: IAvatarData) => {
    let urlAvatar: string = "";
    const allFilesToUpload: string[] = [];
    if (imgData.file) {
      const fileArray = Array.from([imgData.file]) as File[];
      const processedFiles = await Promise.all(
        fileArray.map(async (file) => {
          const [fullSize] = await Promise.all([compressMainImage(file, 2, 0.9)]);
          return { fullSize, name: file.name };
        }),
      );
      processedFiles.forEach(({ name }) => {
        allFilesToUpload.push(`user/${name}`);
      });
      const results = await withMutation(generatedSignedUrl)({
        variables: {
          // data: { objects: [`user/${imgData.file.name}`] },
          data: { objects: allFilesToUpload },
        },
      });

      if (results.generateSignedUrl?.urls?.[0]) {
        const download_url = results.generateSignedUrl.urls[0].download;
        await uploadFile(download_url!, processedFiles[0].fullSize)
          .then((result) => {
            urlAvatar = result ?? "";
          })
          .catch((err) => {
            toast.error(catchError(err));
            return;
          });
      }
    }
    return urlAvatar;
  };

  const handleUploadAvatar = async (file: File) => {
    setLoading(true);
    try {
      const urlAvatar = await generateUrlAndUpload({ file, preview: "" });

      if (!urlAvatar) {
        throw new Error("Failed to upload avatar");
      }

      const result = await withMutation(updateMeMutation)({
        variables: {
          form: {
            avatarUrl: urlAvatar,
          },
        },
      });

      toast.success(result.updateMe.message);

      setAvatarData({ file: null, preview: urlAvatar });
      await setProfileCookieOnServer({
        ...profile,
        avatarUrl: urlAvatar,
      });
      dispatch(
        authSlice.actions.setProfile({
          ...profile,
          avatarUrl: urlAvatar,
        } as AuthUser),
      );
    } catch (err) {
      toast.error(getGraphQLErrorMessage(err as any));
    } finally {
      setLoading(false);
    }
  };

  const handleOnConfirmWallpaper = async (selectedWallpaperData: IAvatarData) => {
    setLoading(true);
    let wallpaperUrl = defaultValues?.wallpaperUrl;

    if (selectedWallpaperData.file) {
      wallpaperUrl = await generateUrlAndUpload(selectedWallpaperData);
    } else if (selectedWallpaperData.preview) {
      wallpaperUrl = selectedWallpaperData.preview;
    }

    const dataSend = {
      ...(wallpaperUrl ? { wallpaperUrl } : {}),
    };

    await withMutation(updateMeMutation)({
      variables: {
        form: dataSend,
      },
    })
      .then(async (result) => {
        toast.success(result.updateMe.message);
        setWallpaperData({ file: null, preview: wallpaperUrl ?? "" });
        await setProfileCookieOnServer({
          ...profile,
          ...dataSend,
        });
        dispatch(
          authSlice.actions.setProfile({
            ...profile,
            ...dataSend,
          } as AuthUser),
        );
      })
      .catch((err) => {
        toast.error(getGraphQLErrorMessage(err));
      });
    setOpenEditDialogImg(false);
    setLoading(false);
  };

  const onSubmit = async (values: IUserFormSubmit) => {
    setLoading(true);
    try {
      const dataSend: DataSend = {
        ...omit(values, ["avatarUrl", "wallpaperUrl"]),
        phoneNumber: values.phoneNumber?.trim() || null,
      };
      if (dataSend.phoneNumber === defaultValues?.phoneNumber) {
        delete dataSend.phoneNumber;
      }
      if (dataSend.phoneNumber && dataSend.phoneNumber.length === 9 && !dataSend.phoneNumber.startsWith("0")) {
        dataSend.phoneNumber = "0" + dataSend.phoneNumber;
      }
      if (avatarData.file) {
        const urlAvatar = await generateUrlAndUpload(avatarData);
        if (urlAvatar) {
          dataSend.avatarUrl = urlAvatar;
        }
      }

      const result = await withMutation(updateMeMutation)({
        variables: {
          form: dataSend,
        },
      });

      toast.success(result.updateMe.message);
      setAvatarData({ ...avatarData, file: null });
      await setProfileCookieOnServer({
        ...profile,
        ...dataSend,
      });
      dispatch(
        authSlice.actions.setProfile({
          ...profile,
          ...dataSend,
        } as AuthUser),
      );
    } catch (err) {
      toast.error(getGraphQLErrorMessage(err as any));
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmLogout = async () => {
    setLogoutDialogOpen(false);
    await handleLogout({
      dispatch,
      router,
      profile,
    });
  };

  const handleEdit = () => {
    setOpenEditDialog(true);
  };

  const handleEditImg = () => {
    setOpenEditDialogImg(true);
  };

  const handleCloseDialog = () => {
    setOpenEditDialog(false);
  };

  const subItems = [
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
      icon: <NotificationIcon svgProps={{ iconWidth: 20, iconHeight: 20 }} iconColor="#777E90" />,
      link: ROUTER_SETTING_NOTIFICATION,
    },
  ];
  return (
    <Box sx={{ backgroundColor: "#fff", display: "flex", justifyContent: "center" }}>
      {loading && (
        <LoadingOverlay>
          <Loading />
        </LoadingOverlay>
      )}
      <PersonalSettingContainer>
        {/* Hiển thị cho màn hình desktop (md trở lên) */}
        <Box sx={{ display: { xs: "none", md: "block" }, marginTop: "2px" }}>
          <ImageContainer>
            <Image
              src={wallpaperData.preview || defaultValues?.wallpaperUrl || backgroundPersonal.src}
              onClick={() => setOpenWallpaperLightBox(true)}
              sx={{ cursor: "pointer" }}
            />
            <EditImgButton onClick={handleEditImg} sx={{ color: "white" }}>
              <EditImageIcon />
            </EditImgButton>
            <img
              src={avatarData.preview || defaultValues?.avatarUrl || avatarDefault.src}
              width={112}
              height={112}
              className="avatar-img"
              alt="avatar-default"
              onClick={() => setOpenAvatarLightBox(true)}
              style={{ cursor: "pointer" }}
            />
          </ImageContainer>

          <UserFormContainer>
            <UserForm
              defaultValues={defaultValues}
              setAvatarData={setAvatarData}
              onFinish={onSubmit}
              loading={loading}
              onUploadAvatar={handleUploadAvatar}
            />
          </UserFormContainer>
        </Box>

        {/* Hiển thị cho màn hình mobile (xs đến sm) */}
        <Box sx={{ display: { xs: "block", md: "none" } }}>
          <ProfileCard
            onEdit={handleEdit}
            defaultValues={defaultValues}
            onEditImage={handleEditImg}
            src={wallpaperData.preview || defaultValues?.wallpaperUrl || backgroundPersonal.src}
            onAvatarClick={() => setOpenAvatarLightBox(true)}
            onWallpaperClick={() => setOpenWallpaperLightBox(true)}
          />
          <Box
            sx={{
              mt: "-20px",
              backgroundColor: "#fff",
              borderTopLeftRadius: 16,
              borderTopRightRadius: 16,
              boxShadow: "0px -4px 10px rgba(0, 0, 0, 0.05)",
              position: "relative",
              zIndex: 2,
            }}
          >
            <List>
              {subItems.map((subItem) => (
                <React.Fragment key={subItem.id}>
                  <ListItem
                    key={subItem.id}
                    disablePadding
                    sx={{
                      alignItems: "center",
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
                        BProgress.start();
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
                  <Box sx={{ borderBottom: "1px solid #F4F5F6", my: 1, mx: 3 }} />
                </React.Fragment>
              ))}
              <ListItem
                sx={{
                  alignItems: "center",
                  p: 1,
                  pl: 3.8,
                  mb: 1,
                  borderRadius: 6,
                  transition: "background-color 0.3s ease",
                  cursor: "pointer",
                }}
                onClick={() => setOpenDelete(true)}
              >
                <DeleteAccountIcon sx={{ paddingRight: 2, marginLeft: 1 }} />
                <ListItemText sx={{ color: "error.main", pl: 2.5 }}>{t("delete_account")}</ListItemText>
              </ListItem>
              <ListItem
                sx={{
                  alignItems: "center",
                  p: 1,
                  pl: 3,
                  mb: 1,
                  borderRadius: 6,
                  transition: "background-color 0.3s ease",
                  cursor: "pointer",
                }}
                onClick={() => setLogoutDialogOpen(true)}
              >
                <LogoutIcon sx={{ paddingRight: 2, marginLeft: 1 }} />
                <ListItemText sx={{ color: "error.main" }}>{t("logout")}</ListItemText>
              </ListItem>
            </List>
          </Box>

          <Dialog
            open={openEditDialog}
            onClose={handleCloseDialog}
            fullScreen
            sx={{
              "& .MuiDialog-paper": {
                backgroundColor: "#fff",
                borderRadius: "0px !important",
              },
            }}
          >
            <DialogTitle sx={{ p: 0, borderBottom: "1px solid #f0f0f0" }}>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "40px 1fr 40px",
                  alignItems: "center",
                  p: 2,
                }}
              >
                <IconButton onClick={handleCloseDialog}>
                  <ArrowBackIosIcon />
                </IconButton>
                <Typography
                  variant="h6"
                  sx={{
                    textAlign: "center",
                    fontWeight: 500,
                  }}
                >
                  {t("personal")}
                </Typography>
                <Box></Box>
              </Box>
            </DialogTitle>
            <DialogContent sx={{ p: 0 }}>
              <UserFormContainer>
                <Box sx={{ px: 2, py: 2 }}>
                  <ProfileAvatar
                    src={avatarData.preview || defaultValues?.avatarUrl || avatarDefault.src}
                    alt="avatar"
                    onClick={() => setOpenAvatarLightBox(true)}
                    sx={{ cursor: "pointer" }}
                  />
                  <UserForm
                    defaultValues={defaultValues}
                    setAvatarData={setAvatarData}
                    onFinish={(values) => {
                      onSubmit(values);
                      handleCloseDialog();
                    }}
                    loading={loading}
                    onUploadAvatar={handleUploadAvatar}
                  />
                </Box>
              </UserFormContainer>
            </DialogContent>
          </Dialog>
        </Box>

        {/* Wallpaper Editor Component */}
        <WallpaperEditor
          open={openEditDialogImg}
          onClose={() => setOpenEditDialogImg(false)}
          onConfirm={handleOnConfirmWallpaper}
          defaultWallpaper={defaultValues?.wallpaperUrl}
          loading={loading}
        />
      </PersonalSettingContainer>

      <Lightbox
        open={openWallpaperLightBox}
        close={() => setOpenWallpaperLightBox(false)}
        slides={[{ src: wallpaperData.preview || defaultValues?.wallpaperUrl || backgroundPersonal.src }]}
        styles={{
          container: {
            background: COLOR_BACKGROUND_LIGHT,
          },
        }}
        carousel={{ finite: true }}
        controller={{ closeOnBackdropClick: true }}
        render={{
          buttonPrev: () => null,
          buttonNext: () => null,
        }}
      />

      <Lightbox
        open={openAvatarLightBox}
        close={() => setOpenAvatarLightBox(false)}
        slides={[{ src: avatarData.preview || defaultValues?.avatarUrl || avatarDefault.src }]}
        styles={{
          container: {
            background: COLOR_BACKGROUND_LIGHT,
          },
        }}
        carousel={{ finite: true }}
        controller={{ closeOnBackdropClick: true }}
        render={{
          buttonPrev: () => null,
          buttonNext: () => null,
        }}
      />
      <NxDialog
        open={isLogoutDialogOpen}
        onClose={() => setLogoutDialogOpen(false)}
        onConfirm={handleConfirmLogout}
        icon={<WarningIcon active={false} width={80} height={80} />}
        title={tConfirmLogout("title")}
        confirmText={tConfirmLogout("logout")}
        closeText={tConfirmLogout("cancel")}
      >
        <Typography>{tConfirmLogout("description")}</Typography>
      </NxDialog>
      <DeleteAccountDialog
        open={openDelete}
        loading={deleteLoading}
        onConfirm={handleDeleteAccount}
        onCancel={() => {
          setOpenDelete(false);
        }}
      />
    </Box>
  );
}
