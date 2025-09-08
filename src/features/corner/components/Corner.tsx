"use client";

import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useTranslations } from "next-intl";
import Image from "next/image";
import CupImage from "../../../../public/images/cup.png";
import CornerGrid from "./CornerGrid";
import { useGetPersonalAwardQuery } from "../hooks/model";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Awards } from "@/data-access/generated/controller-types";
import Loading from "@/components/common/Loading";

const CornerContainer = styled("div")(({ theme }) => ({
  width: "30%",
  display: "block",
  marginLeft: "auto",
  marginRight: "auto",
  padding: "14px 0px",
  [theme.breakpoints.down("sm")]: {
    width: "-webkit-fill-available",
    padding: "0px 12px",
  },
}));

export default function Corner() {
  const t = useTranslations("CornerPage");
  const profile = useSelector((state: RootState) => state.authUser.current);

  const { data, loading, error } = useGetPersonalAwardQuery({
    variables: {
      where: {
        receivers: {
          receiverId: { _eq: profile?.id },
        },
        order: {
          year: { _eq: "2025" },
        },
      },
      receiverId: profile?.id || "",
      orderBy: {
        createdAt: "desc",
      },
    },
    fetchPolicy: "cache-and-network",
  });

  return (
    <Box sx={{ backgroundColor: "#fff" }}>
      {loading ? (
        <Loading loading />
      ) : (
        <CornerContainer>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              mt: { sm: 0, xs: 1 },
              mb: { xs: 2 },
              backgroundColor: "#fff",
            }}
          >
            <Typography
              variant="h4"
              sx={{
                fontWeight: 550,
                lineHeight: 1,
                mr: 3,
                wordBreak: "break-word",
              }}
            >
              {t("title")}
            </Typography>
            <Image src={CupImage.src} width={80} height={80} alt="cup-image" />
          </Box>
          <CornerGrid data={(data?.awards || []) as Awards[]} />
        </CornerContainer>
      )}
    </Box>
  );
}
