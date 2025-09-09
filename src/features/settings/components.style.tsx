import { Avatar, IconButton, styled } from "@mui/material";
import backgroundPersonal from "../../../public/images/background-personal.jpg";

export const MobileHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: "24px",
}));


export const BackgroundContainer = styled("div")({
  backgroundImage: `url(${backgroundPersonal.src})`,
  backgroundPosition: "center",
  backgroundSize: "cover",
  padding: "40px 20px",
  // borderRadius: "20px",
});

export const ContainerProfileCard = styled("div")(({ theme }) => ({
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

export const ProfileAvatar = styled(Avatar)(({ theme }) => ({
  width: 80,
  height: 80,
  position: "absolute",
  top: -40,
  left: 24,
  border: `2px solid ${theme.palette.background.paper}`,
}));

export const InfoRow = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1.5),
  marginTop: theme.spacing(1),
}));

export const EditImgButton = styled(IconButton)(({ theme }) => ({
  color: "#fff",
  backgroundColor: "rgba(255, 255, 255, 0.2)",
  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },
}));

export const EditButton = styled(IconButton)(({ theme }) => ({
  position: "absolute",
  top: 16,
  right: 16,
  color: "#fff",
  // backgroundColor: "rgba(255, 255, 255, 0.2)",
  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },
}));


export const BorderInput = styled("div")(() => ({
  border: "1px solid #ccc",
  borderRadius: "999px",
  display: "flex",
  alignItems: "center",
  padding: "6px 12px",
}));
