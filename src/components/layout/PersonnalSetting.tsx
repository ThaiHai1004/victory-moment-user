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
import { Avatar, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Divider, IconButton, List, ListItem, ListItemIcon, ListItemText, Typography } from "@mui/material";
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
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import EditImageIcon from "../icon/EditImageIcon";
import GalleryRoundIcon from "../icon/GalleryRoundIcon"
import NxDialog from "../common/NxDialog";

const PersonalSettingContainer = styled("div")(({ theme }) => ({
  position: "relative",
  width: "500px",
  [theme.breakpoints.down("sm")]: {
    width: "100%",
  },
}));

const Image = styled("div")(({ theme }) => ({
  width: "500px",
  height: "250px",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
  backgroundImage: `url(${backgroundPersonal.src})`,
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
const ImageContainer = styled(Box)({
  position: 'relative',
});

const EditImgButton = styled(IconButton)({
  position: 'absolute',
  top: '16px',
  right: '16px',
  backgroundColor: 'rgba(255, 255, 255, 0.2)',
  backdropFilter: 'blur(4px)',
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
});
const ProfileAvatar = styled(Avatar)(({ theme }) => ({
  width: 80,
  height: 80,
  border: "3px solid white",
  margin: "0 auto",
}));

export default function PersonalSetting() {
  const t = useTranslations("common.bar");
  const tChangeWallpaper = useTranslations("common.change_wallpaper");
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
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [openEditDialogImg, setOpenEditDialogImg] = useState(false);
  const [selectedWallpaper, setSelectedWallpaper] = useState(1);
  const [wallpaperFile, setWallpaperFile] = useState<File | null>(null);

  const handleEdit = () => {
    // setIsEditing(true);
    setOpenEditDialog(true);
  };
  const handleCancel = () => {
    setIsEditing(false);
  };
  const handleCloseDialog = () => {
    setOpenEditDialog(false);
  };
  const handleEditImg = () => {
    setOpenEditDialogImg(true);
  };
  const handleOnConfirm = () => {
    console.log("Apply wallpaper:", selectedWallpaper, wallpaperFile);
    setOpenEditDialogImg(false);
  }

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
<<<<<<< HEAD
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
        {/* Hiển thị cho màn hình desktop (md trở lên) */}
        <Box sx={{ display: { xs: "none", md: "block" } }}>
          <ImageContainer>
            <Image />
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
        {/* <Box sx={{ display: { xs: "block", md: "none" } }}>
          {isEditing ? (
            <>
              <FormHeader sx={{ p: 2 }}>
                <Typography fontWeight="600" fontSize={20}>
                  Personal info
                </Typography>
              </FormHeader>
              <UserFormContainer>
                <Box sx={{ px: 2 }}>
                  <ProfileAvatar
                    src={avatarData.preview || defaultValues?.avatarUrl || avatarDefault.src}
                    alt="avatar"
                  />
                  <UserForm
                    defaultValues={defaultValues}
                    setAvatarData={setAvatarData}
                    onFinish={onSubmit}
                    loading={loading}
                  />
                </Box>
              </UserFormContainer>
            </>
          ) : (
            <>
              <ProfileCard onEdit={handleEdit} defaultValues={defaultValues} />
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
                </List>
              </Box>
            </>
          )}
        </Box> */}
=======
>>>>>>> f512778a6d2ffe00fb1537c3a3d352a97102a5fa
        <Box sx={{ display: { xs: "block", md: "none" } }}>
          <ProfileCard onEdit={handleEdit} defaultValues={defaultValues} onEditImage={handleEditImg} />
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
            </List>
          </Box>

          {/* Dialog để chỉnh sửa */}
          <Dialog
            open={openEditDialog}
            onClose={handleCloseDialog}
            fullScreen
            sx={{
              '& .MuiDialog-paper': {
                backgroundColor: '#fff',
              }
            }}
          >
            <DialogTitle sx={{ p: 0, borderBottom: '1px solid #f0f0f0' }}>
              <Box sx={{
                display: 'grid',
                gridTemplateColumns: '40px 1fr 40px',
                alignItems: 'center',
                p: 2
              }}>
                <IconButton onClick={handleCloseDialog}>
                  <ArrowBackIosIcon />
                </IconButton>
                <Typography
                  variant="h6"
                  sx={{
                    textAlign: 'center',
                    fontWeight: 500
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
                      handleCloseDialog(); // Đóng dialog sau khi lưu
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
          onClose={() => setOpenEditDialogImg(false)}
          title={tChangeWallpaper("title")}
          confirmText="Apply"
          closeText="Cancel"
          onConfim={handleOnConfirm}
          slotProps={{
            dialogContent: {
              sx: { pt: 0, pb: 1 }
            }
          }}
        >
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2, textAlign: 'left' }}>
            {tChangeWallpaper("description")}
          </Typography>

          <Box sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 1.5,
            mb: 2
          }}>
            <Box
              onClick={() => setSelectedWallpaper(1)}
              sx={{
                position: 'relative',
                height: '80px',
                borderRadius: '8px',
                overflow: 'hidden',
                border: selectedWallpaper === 1 ? '2px solid #BB2649' : '2px solid transparent',
                cursor: 'pointer',
              }}
            >
              <img
                src={backgroundPersonal.src}
                alt="Wallpaper 1"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              {selectedWallpaper === 1 && (
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: '30px',
                    right: '52px',
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: '#BB2649',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Box component="span" sx={{ color: 'white', fontSize: '14px' }}>✓</Box>
                </Box>
              )}
            </Box>

            <Box
              onClick={() => setSelectedWallpaper(2)}
              sx={{
                position: 'relative',
                height: '80px',
                borderRadius: '8px',
                overflow: 'hidden',
                border: selectedWallpaper === 2 ? '2px solid #BB2649' : '2px solid transparent',
                cursor: 'pointer',
              }}
            >
              <img
                src="/images/wallpaper-2.jpg"
                alt="Wallpaper 2"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              {selectedWallpaper === 2 && (
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: '30px',
                    right: '52px',
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: '#BB2649',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Box component="span" sx={{ color: 'white', fontSize: '14px' }}>✓</Box>
                </Box>
              )}
            </Box>
            <Box
              component="label"
              htmlFor="upload-wallpaper"
              sx={{
                height: '80px',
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
                accept="image/*"
                style={{ display: 'none' }}
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    setWallpaperFile(e.target.files[0]);
                    setSelectedWallpaper(3);
                  }
                }}
              />
            </Box>
          </Box>
        </NxDialog>
        {/* <Box sx={{ display: { xs: "block", md: "none" } }}>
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
<<<<<<< HEAD
        </Box> */}
=======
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
>>>>>>> f512778a6d2ffe00fb1537c3a3d352a97102a5fa
      </PersonalSettingContainer>
    </Box>
  );
}
