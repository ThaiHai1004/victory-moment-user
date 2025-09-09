import { Skeleton, styled, Theme, Typography } from "@mui/material";
import cupBg from "../../../public/images/Badge.svg";
import Image from "next/image";

export const GoldenRing = styled("div")(({ theme }: { theme: Theme }) => ({
  width: 52,
  height: 52,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "absolute",
  top: 28,
  left: 34,
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
  backgroundImage: `url(${cupBg.src})`,
  [theme.breakpoints.down("sm")]: {
    width: 35,
    height: 35,
    top: 12,
    left: 26,
  },
}));

export const ImageBg = styled("img")(({ theme }) => ({
  display: "block",
  width: "100%",
  height: "108px",
  margin: "12px 0px",
  objectFit: "fill",
  borderRadius: "24px",
  [theme.breakpoints.down("sm")]: {
    height: "60px",
    backgroundSize: "contain",
    marginBottom: "0px",
  },
}));

export const ImageCup = styled(Image)(({ theme }) => ({
  [theme.breakpoints.down("sm")]: {
    height: 18,
    width: 18,
  },
}));

export const TextAwardName = styled(Typography)(({ theme }) => ({
  fontWeight: 500,
  position: "absolute",
  top: 42,
  left: 105,
  [theme.breakpoints.down("sm")]: {
    top: 18,
    left: 72,
  },
}));

export const Container = styled(Skeleton)(({ theme }) => ({
  width: "100%",
  height: "125px",
  marginTop: "0px",
  borderRadius: "35px",
  [theme.breakpoints.down("sm")]: {
    height: "70px",
    marginTop: "5px",
  },
}));

export const FilterContainer = styled("div")(({ theme }) => ({
  display: "flex",
  gap: 6,
  [theme.breakpoints.down("sm")]: {
    display: "flex",
    gap: 8,
    overflowX: "auto",
    overflow: "auto",
  },
}));

export const HomeContainer = styled("div")(({ theme }) => ({
  width: "40%",
  display: "block",
  marginLeft: "auto",
  marginRight: "auto",
  padding: "14px 0px",
  backgroundColor: "#fff",
  [theme.breakpoints.down("sm")]: {
    width: "-webkit-fill-available",
    padding: "0px 12px",
  },
}));

export const HomeLayoutContainer = styled("div")(({ theme }) => ({
  width: "40%",
  display: "block",
  marginLeft: "auto",
  marginRight: "auto",
  padding: "14px 0px",
  backgroundColor: "#FFFFFF",
  [theme.breakpoints.down("sm")]: {
    width: "-webkit-fill-available",
    padding: "0px 12px",
  },
}));

export const PostContainer = styled("div")(({}) => ({
  width: "100%",
  marginBottom: "12px",
  paddingBottom: "12px",
  borderBottom: "1px solid #F4F5F6",
}));

export const PostHeader = styled("div")(({ theme }) => ({
  width: "100%",
  display: "flex",
  justifyContent: "space-between",
}));

export const PostBody = styled("div")(({ theme }) => ({
  width: "100%",
  marginTop: "12px",
  marginBottom: "12px",
}));

export const PostContainerLoading = styled("div")(() => ({
  width: "100%",
  marginBottom: "12px",
  paddingBottom: "12px",
  borderBottom: "1px solid #F4F5F6",
}));

export const PostHeaderLoading = styled("div")(() => ({
  width: "100%",
  display: "flex",
  justifyContent: "space-between",
}));

export const PostBodyLoading = styled("div")(() => ({
  width: "100%",
  marginTop: "12px",
  marginBottom: "12px",
}));


export const PostPreviewContainer = styled("div")(({ theme }) => ({
  position: "relative",
  width: "60%",
  [theme.breakpoints.down("sm")]: {
    width: "100%",
    padding: "10px 14px",
  },
}));

export const PostPreviewActions = styled("div")(({ theme }) => ({
  width: "95%",
  display: "flex",
  justifyContent: "center",
  gap: 20,
  padding: "10px 14px",
  [theme.breakpoints.down("sm")]: {
    display: "flex",
    justifyContent: "space-between",
    gap: 2,
    padding: "10px 14px",
  },
}));

