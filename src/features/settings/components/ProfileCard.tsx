import EditImageIcon from "@/components/icon/EditImageIcon";
import { IUserForm } from "@/types/models/user";
import { ArrowBack, LocalPhoneOutlined, MailOutline } from "@mui/icons-material";
import EditIcon from "@mui/icons-material/Edit";
import { Avatar, Box, IconButton, styled, Typography } from "@mui/material";
import backgroundPersonal from "../../../../public/images/background-personal.jpg";
import { useTranslations } from "next-intl";
import ArrowBackIcon from "@/components/icon/ArrowBackIcon";
import { useRouter } from "next/navigation";
import { BProgress } from "@bprogress/core";

interface BackgroundContainerProps {
  src?: string;
}
const BackgroundContainer = styled("div")<BackgroundContainerProps>(({ src }) => ({
  backgroundImage: `url(${src})`,
  backgroundPosition: "center",
  backgroundSize: "cover",
  padding: "40px 20px",
  // borderRadius: "20px",
}));

const ContainerProfileCard = styled("div")(({ theme }) => ({
  position: "relative",
  padding: "60px 24px 24px 24px",
  borderRadius: "20px",
  backdropFilter: "blur(15px)",
  border: "1px solid rgba(255, 255, 255, 0.3)",
  color: "#fff",
  backgroundPosition: "center",
  backgroundColor: "#0000004D",
  boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
  marginTop: theme.spacing(10),
}));

const ProfileAvatar = styled(Avatar)(({ theme }) => ({
  width: 80,
  height: 80,
  position: "absolute",
  top: -40,
  left: 24,
  border: `2px solid ${theme.palette.background.paper}`,
}));

const InfoRow = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1.5),
  marginTop: theme.spacing(1),
}));

const EditImgButton = styled(IconButton)(({ theme }) => ({
  color: "#fff",
  backgroundColor: "rgba(255, 255, 255, 0.2)",
  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },
}));
const EditButton = styled(IconButton)(({ theme }) => ({
  position: "absolute",
  top: 16,
  right: 16,
  color: "#fff",
  // backgroundColor: "rgba(255, 255, 255, 0.2)",
  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },
}));

interface ProfileCardProps {
  onEdit?: () => void;
  defaultValues?: IUserForm;
  onEditImage?: () => void;
  src?: string;
  onAvatarClick?: () => void;
  onWallpaperClick?: () => void;
}
const MobileHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: "24px",
}));

const ProfileCard = ({ onEdit, defaultValues, onEditImage, src, onAvatarClick, onWallpaperClick }: ProfileCardProps) => {
  const t = useTranslations("common.bar");
  const router = useRouter();

  return (
    <BackgroundContainer src={src} onClick={onWallpaperClick}>
      <MobileHeader>
        <EditImgButton
          onClick={(e) => {
            e.stopPropagation();
            BProgress.start();
            router.push("/");
          }}
          sx={{ color: "white", width: 32, height: 32, backgroundColor: "#0000004D" }}
        >
          <ArrowBackIcon width={24} height={24} />
        </EditImgButton>
        <Typography textAlign="center" color="white" fontWeight={600} fontSize={20} sx={{ flexGrow: 1 }}>
          {t("personal")}
        </Typography>
        <EditImgButton
          onClick={(e)=>{
            e.stopPropagation();
            onEditImage?.();
          }}
          sx={{ color: "white", width: 32, height: 32, backgroundColor: "#0000004D" }}
        >
          <EditImageIcon />
        </EditImgButton>
      </MobileHeader>
      <ContainerProfileCard onClick={e=>e.stopPropagation()}>
        <ProfileAvatar src={defaultValues?.avatarUrl} alt={defaultValues?.displayName}
          onClick={onAvatarClick}
          sx={{cursor: onAvatarClick ? "pointer" : "default"}} 
        />
        <EditButton onClick={onEdit}>
          <EditIcon fontSize="small" sx={{ color: "white" }} />
        </EditButton>
        <Typography variant="h5" sx={{ fontWeight: 600, mb: 0.5 }}>
          {defaultValues?.displayName}
        </Typography>
        <InfoRow>
          <MailOutline />
          <Typography variant="body1" sx={{ opacity: 0.9 }}>
            {defaultValues?.email}
          </Typography>
        </InfoRow>
        <InfoRow>
          <LocalPhoneOutlined />
          <Typography variant="body1" sx={{ opacity: 0.9 }}>
            +84{defaultValues?.phoneNumber}
          </Typography>
        </InfoRow>
      </ContainerProfileCard>
    </BackgroundContainer>
  );
};

export default ProfileCard;
