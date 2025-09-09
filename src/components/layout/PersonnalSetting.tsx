"use client";

import { setProfileCookieOnServer } from "@/app/actions";
import ProfileCard from "@/features/settings/components/ProfileCard";
import UserForm from "@/features/settings/components/UserForm";
import { useGeneratedSignedUrlMutation, useUpdateMeMutation } from "@/features/settings/hooks/model";
import { setUserDataDefault } from "@/features/settings/utils";
import { withMutation } from "@/graphql/graphql-utils";
import useError from "@/hooks/useError";
import useUploadFile from "@/hooks/useUploadFile";
import { RootState } from "@/store/store";
<<<<<<< HEAD
import { IAvatarData, IUserFormSubmit } from "@/types/models/user";
import { Avatar, Box, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, Divider, IconButton, List, ListItem, ListItemIcon, ListItemText, Slider, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { omit } from "radash";
import React, { ChangeEvent, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import avatarDefault from "../../../public/images/avatar-default.svg";
import backgroundPersonal from "../../../public/images/background-personal.jpg";
import "./styles.css";
import ProfileIcon from "../icon/ProfileIcon";
=======
>>>>>>> main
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
import GalleryRoundIcon from "../icon/GalleryRoundIcon";
<<<<<<< HEAD
import NxDialog from "../common/NxDialog";
import Cropper from 'react-easy-crop';
=======
>>>>>>> main
import LogoutIcon from "../icon/LogoutIcon";
import NotificationIcon from "../icon/NotificationIcon";
import PolicyIcon from "../icon/PolicyIcon";
import ProfileIcon from "../icon/ProfileIcon";
import TranslateIcon from "../icon/TranslateIcon";
import WarningIcon from "../icon/WarningIcon";
import "./styles.css";

const PersonalSettingContainer = styled("div")(({ theme }) => ({
  position: "relative",
  width: "500px",
  [theme.breakpoints.down("sm")]: {
    width: "100%",
  },
}));

interface ImageProps {
  src: string;
}
const Image = styled("div")<ImageProps>(({ theme, src }) => ({
  width: "500px",
  height: "250px",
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
  paddingBottom: "10px",
  [theme.breakpoints.down("sm")]: {
    padding: "10px 14px",
  },
}));
const ImageContainer = styled("div")({
  position: "relative",
});

const EditImgButton = styled(IconButton)({
  position: "absolute",
  top: "16px",
  right: "16px",
  backgroundColor: "rgba(255, 255, 255, 0.2)",
  backdropFilter: "blur(4px)",
  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },
});
const ProfileAvatar = styled(Avatar)(({ theme }) => ({
  width: 80,
  height: 80,
  border: "3px solid white",
  margin: "0 auto",
}));

export default function PersonalSetting() {
  const tConfirmLogout = useTranslations("common.confirm_logout");
  const t = useTranslations("common.bar");
  const tChangeWallpaper = useTranslations("common.change_wallpaper");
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

  const [isEditing, setIsEditing] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [openEditDialogImg, setOpenEditDialogImg] = useState(false);
  const [scaleDialogImg, setScaleDialogImg] = useState(false);
  const [selectedWallpaper, setSelectedWallpaper] = useState({
    index: 1,
    url: backgroundPersonal.src
  });
  const [wallpaperFile, setWallpaperFile] = useState<File | String>();
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [wallpaperUrls, setWallpaperUrls] = useState<string[]>([]);

  useEffect(() => {
    const configurations = JSON.parse(localStorage.getItem("configurations") ?? "[]");
    const wallpaperConfig = configurations.find((item: any) => item.key === "default_wallpaper");
    if (wallpaperConfig && wallpaperConfig.value) {
      try {
        setWallpaperUrls(JSON.parse(wallpaperConfig.value));
      } catch {
        setWallpaperUrls([]);
      }
    }
  }, []);

  const handleCancel = () => {
    setOpenEditDialogImg(false);
    setScaleDialogImg(false);
    setSelectedWallpaper({ index: 1, url: backgroundPersonal.src });
    setWallpaperFile(undefined);
    setWallpaperData({ file: null, preview: "" });
  };
  const handleCloseDialog = () => {
    setOpenEditDialog(false);
  };
  const handleEditImg = () => {
    setOpenEditDialogImg(true);
  };


  const defaultValues = useMemo<IUserFormSubmit | undefined>(() => {
    if (profile) {
      return setUserDataDefault(profile) as IUserFormSubmit;
    }
  }, [profile]);
  const generateUrlAndUpload = async (imgData: IAvatarData) => {
    let urlAvatar: string = "";
    if (imgData.file) {
      const results = await withMutation(generatedSignedUrl)({
        variables: {
          data: { objects: [`user/${imgData.file.name}`] },
        },
      });

      if (results.generateSignedUrl?.urls?.[0]) {
        const download_url = results.generateSignedUrl.urls[0].download;
        await uploadFile(download_url!, imgData.file!)
          .then((result) => {
            urlAvatar = result ?? "";
            // console.log("result", result);
          })
          .catch((err) => {
            toast.error(catchError(err));
            return;
          });
      }
    }
    return urlAvatar;
  }
  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSelectedWallpaper({ index: 0, url: "" });
    if (!event.target.files) {
      return;
    }
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.onload = (e: ProgressEvent<FileReader>) => {
      setWallpaperFile(file);
      setWallpaperData({ file: file, preview: window.URL.createObjectURL(file) });
    };
    reader.readAsDataURL(file);
    setScaleDialogImg(true);
  };

  const handleOnConfirm = async () => {
    setLoading(true);
    let wallpaperUrl = defaultValues?.wallpaperUrl;

    if (selectedWallpaper.index === 1 || selectedWallpaper.index === 2) {
      wallpaperUrl = selectedWallpaper.url;
    }
    else if (wallpaperData.file) {
      wallpaperUrl = await generateUrlAndUpload(wallpaperData);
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
          dataSend,
        });
        setLoading(false);
      })
      .catch((err) => {
        toast.error(getGraphQLErrorMessage(err));
        setLoading(false);
      });
    setOpenEditDialogImg(false);
    setScaleDialogImg(false);
    setSelectedWallpaper({ index: 1, url: backgroundPersonal.src });
    setWallpaperFile(undefined);
    setLoading(false);
  }


  const onSubmit = async (values: IUserFormSubmit) => {
    setLoading(true);
    const urlAvatar = await generateUrlAndUpload(avatarData);
    if (urlAvatar) {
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
    }
    // let urlAvatar: string = "";
    // if (avatarData.file) {
    //   const results = await withMutation(generatedSignedUrl)({
    //     variables: {
    //       data: { objects: [`user/${avatarData.file.name}`] },
    //     },
    //   });

    //   if (results.generateSignedUrl?.urls?.[0]) {
    //     const download_url = results.generateSignedUrl.urls[0].download;
    //     await uploadFile(download_url!, avatarData.file!)
    //       .then((result) => {
    //         urlAvatar = result ?? "";
    //         console.log("result", result);
    //       })
    //       .catch((err) => {
    //         toast.error(catchError(err));

    //         return;
    //       });
    //   }
    // }
    // const dataSend = {
    //   ...omit(values, ["avatarUrl", "phoneNumber"]),
    //   ...(urlAvatar || values.avatarUrl
    //     ? {
    //       avatarUrl: urlAvatar || values.avatarUrl,
    //     }
    //     : {}),
    // };
    // await withMutation(updateMeMutation)({
    //   variables: {
    //     form: dataSend,
    //   },
    // })
    //   .then(async (result) => {
    //     toast.success(result.updateMe.message);
    //     setAvatarData({ ...avatarData, file: null });
    //     await setProfileCookieOnServer({
    //       ...profile,
    //       dataSend,
    //     });
    //     setLoading(false);
    //   })
    //   .catch((err) => {
    //     toast.error(getGraphQLErrorMessage(err));
    //     setLoading(false);
    //   });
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
  }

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
        {/* Hiển thị cho màn hình desktop (md trở lên) */}
        <Box sx={{ display: { xs: "none", md: "block" } }}>
          <ImageContainer>
            <Image src={wallpaperData.preview || defaultValues?.wallpaperUrl || backgroundPersonal.src} />
            <EditImgButton onClick={handleEditImg} sx={{ color: 'white' }}>
              <EditImageIcon />
            </EditImgButton>
          </ImageContainer>
          <img
            src={avatarData.preview || defaultValues?.avatarUrl || avatarDefault.src}
            width={110}
            height={110}
            className="avatar-img"
            alt="avatar-default"
          />
          <UserFormContainer>
            <UserForm
              defaultValues={defaultValues}
              setAvatarData={setAvatarData}
              onFinish={onSubmit}
              loading={loading}
            />
          </UserFormContainer>
        </Box>

        {/* Hiển thị cho màn hình mobile (xs đến sm) */}
        <Box sx={{ display: { xs: "block", md: "none" } }}>
          <ProfileCard onEdit={handleEdit} defaultValues={defaultValues} onEditImage={handleEditImg} src={wallpaperData.preview || defaultValues?.wallpaperUrl || backgroundPersonal.src} />
          <Box sx={{
            mt: "-20px",
            backgroundColor: '#fff',
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
            boxShadow: '0px -4px 10px rgba(0, 0, 0, 0.05)',
            position: 'relative',
            zIndex: 2,
          }}>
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
                  pl: 3,
                  mb: 1,
                  borderRadius: 6,
                  transition: "background-color 0.3s ease",
                  cursor: "pointer",
                }}
                onClick={() => setLogoutDialogOpen(true)}
              >
                <LogoutIcon sx={{ paddingRight: 2, marginLeft: 1 }} />
                <ListItemText sx={{ color: "error.main" }}>Log out</ListItemText>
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
                  Personal info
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
                  />
                  <UserForm
                    defaultValues={defaultValues}
                    setAvatarData={setAvatarData}
                    onFinish={(values) => {
                      onSubmit(values);
                      handleCloseDialog();
                    }}
                    loading={loading}
                  />
                </Box>
              </UserFormContainer>
            </DialogContent>
          </Dialog>
        </Box>
        <NxDialog
          open={openEditDialogImg}
          onClose={handleCancel}
          title={tChangeWallpaper("title")}
          confirmText="Apply"
          closeText="Cancel"
          loading={loading}
          onConfim={handleOnConfirm}
          slotProps={{
            dialogContent: {
              sx: { pt: 0, pb: 1 },
            },
          }}
          isModelWallpaper={true}
        >
          {loading ? (
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", py: 3 }}>
              <CircularProgress />
            </Box>
          ) :
            !scaleDialogImg ? (<Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}><Typography variant="body2" color="text.secondary" sx={{ mb: 2, textAlign: 'left' }}>
              {tChangeWallpaper("description")}
            </Typography>

              <Box sx={{
                display: 'flex',
                gap: 2,
                mb: 2
              }}>
                <Box
                  onClick={() => setSelectedWallpaper({ index: 1, url: wallpaperUrls[0] })}
                  sx={{
                    position: 'relative',
                    width: '96px',
                    height: '96px',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    border: selectedWallpaper.index === 1 ? '2px solid #BB2649' : '2px solid transparent',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={wallpaperUrls[0] || backgroundPersonal.src}
                    alt="Wallpaper 1"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  {selectedWallpaper.index === 1 && (
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        pointerEvents: 'none',
                      }}
                    >
                      <Box
                        sx={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          backgroundColor: '#BB2649',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Box component="span" sx={{ color: 'white', fontSize: '18px' }}>✓</Box>
                      </Box>
                    </Box>
                  )}
                </Box>

                <Box
                  onClick={() => setSelectedWallpaper({ index: 2, url: wallpaperUrls[1] })}
                  sx={{
                    position: 'relative',
                    width: '96px',
                    height: '96px',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    border: selectedWallpaper.index === 2 ? '2px solid #BB2649' : '2px solid transparent',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={wallpaperUrls[1] || "/images/wallpaper-2.jpg"}
                    alt="Wallpaper 2"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  {selectedWallpaper.index === 2 && (
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        pointerEvents: 'none',
                      }}
                    >
                      <Box
                        sx={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          backgroundColor: '#BB2649',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Box component="span" sx={{ color: 'white', fontSize: '18px' }}>✓</Box>
                      </Box>
                    </Box>
                  )}
                </Box>
                <Box
                  component="label"
                  htmlFor="upload-wallpaper"
                  sx={{
                    height: '96px',
                    width: '96px',
                    borderRadius: '8px',
                    border: '1px solid #E0E2E5',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    backgroundColor: '#FFFFFF'
                  }}
                >
                  <GalleryRoundIcon sx={{ fontSize: 32, mb: 1 }} />
                  <Typography variant="caption" color="text.secondary">
                    Upload photo
                  </Typography>
                  <input
                    id="upload-wallpaper"
                    type="file"
                    accept="image/png, image/gif, image/jpeg"
                    style={{ display: 'none' }}
                    onChange={handleImageChange}
                  />
                </Box>
              </Box>
            </Box>) : (
              <>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {tChangeWallpaper("description_scale")}
                </Typography>
                <Box sx={{ width: '100%', height: 300, position: 'relative', mb: 2 }}>
                  <Cropper
                    image={wallpaperData.preview}
                    crop={crop}
                    zoom={zoom}
                    aspect={1}
                    cropShape="rect"
                    showGrid={false}
                    onCropChange={setCrop}
                    onZoomChange={setZoom}
                  />
                </Box>
                <Box sx={{ px: 2, mb: 2 }}>
                  <Slider
                    min={1}
                    max={3}
                    step={0.01}
                    value={zoom}
                    onChange={(_, value) => setZoom(value as number)}
                  />
                </Box>
              </>
            )}
        </NxDialog>
      </PersonalSettingContainer>
      <NxDialog
        open={isLogoutDialogOpen}
        onClose={() => setLogoutDialogOpen(false)}
        onConfim={handleConfirmLogout}
        icon={<WarningIcon active={false} width={80} height={80} />}
        title={tConfirmLogout("title")}
        confirmText={tConfirmLogout("logout")}
        closeText={tConfirmLogout("cancel")}
      >
        <Typography>{tConfirmLogout("description")}</Typography>
      </NxDialog>
    </Box>
  );
}
