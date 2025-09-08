import { Avatar, Box, IconButton, styled, Typography } from "@mui/material";
import backgroundPersonal from "../../../../public/images/background-personal.jpg";
import { LocalPhoneOutlined, MailOutline, BorderColorOutlined } from "@mui/icons-material";

const BackgroundContainer = styled(Box)({
  backgroundImage: `url(${backgroundPersonal.src})`,
  backgroundPosition: "center",
  backgroundSize: "cover",
  padding: "40px 20px",
  borderRadius: "20px",
});

const ContainerProfileCard = styled(Box)(({ theme }) => ({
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

const InfoRow = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1.5),
  marginTop: theme.spacing(1),
}));

const EditButton = styled(IconButton)(({ theme }) => ({
  position: "absolute",
  top: 16,
  right: 16,
  color: "#fff",
  backgroundColor: "rgba(255, 255, 255, 0.2)",
  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },
}));

interface ProfileCardProps {
    onEdit?: () => void;
}


const ProfileCard = ({ onEdit }: ProfileCardProps) => {
  return (
    <BackgroundContainer>
      <Typography variant="h6" textAlign="center" color="white">
        Profile
      </Typography>
      <ContainerProfileCard>
        <ProfileAvatar src="https://i.pravatar.cc/150?img=32" alt="Diễm" />
        <EditButton onClick={onEdit}>
          <BorderColorOutlined fontSize="small" />
        </EditButton>
        <Typography variant="h5" fontWeight="bold">
          Diễm
        </Typography>
        <InfoRow>
          <MailOutline />
          <Typography variant="body1">Diemle@gmail.com</Typography>
        </InfoRow>
        <InfoRow>
          <LocalPhoneOutlined />
          <Typography variant="body1">0942 289 999</Typography>
        </InfoRow>
      </ContainerProfileCard>
    </BackgroundContainer>
  );
};

export default ProfileCard;
