import EditImageIcon from "@/components/icon/EditImageIcon";
import { IUserForm } from "@/types/models/user";
import { LocalPhoneOutlined, MailOutline } from "@mui/icons-material";
import EditIcon from "@mui/icons-material/Edit";
import { Box, Typography } from "@mui/material";
import {
  BackgroundContainer,
  ContainerProfileCard,
  EditButton,
  EditImgButton,
  InfoRow,
  MobileHeader,
  ProfileAvatar,
} from "../components.style";
import { useTranslations } from "next-intl";

interface ProfileCardProps {
  onEdit?: () => void;
  defaultValues?: IUserForm;
  onEditImage?: () => void;
}

const ProfileCard = ({ onEdit, defaultValues, onEditImage }: ProfileCardProps) => {
  const translate = useTranslations("PersonalSetting.titleProfilePage");
  return (
    <BackgroundContainer>
      <MobileHeader>
        <Box sx={{ width: 40, height: 40 }}></Box>
        <Typography textAlign="center" color="white" fontWeight={600} fontSize={20} sx={{ flexGrow: 1 }}>
          {translate("profile")}
        </Typography>
        <EditImgButton onClick={onEditImage} sx={{ color: "white", width: 40, height: 40 }}>
          <EditImageIcon />
        </EditImgButton>
      </MobileHeader>
      <ContainerProfileCard>
        <ProfileAvatar src={defaultValues?.avatarUrl} alt={defaultValues?.displayName} />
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
            {defaultValues?.phoneNumber}
          </Typography>
        </InfoRow>
      </ContainerProfileCard>
    </BackgroundContainer>
  );
};

export default ProfileCard;
