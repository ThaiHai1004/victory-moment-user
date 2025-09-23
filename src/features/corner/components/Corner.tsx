"use client";

import Loading from "@/components/common/Loading";
import { Awards } from "@/data-access/generated/controller-types";
import { useGetInfoUserByPkQuery } from "@/features/auth/hooks/model";
import useError from "@/hooks/useError";
import { RootState } from "@/store/store";
import { Box, Typography, useMediaQuery } from "@mui/material";
import { styled, useTheme } from "@mui/material/styles";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useMemo } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import CupImage from "../../../../public/images/cup.png";
import { useGetPersonalAwardQuery } from "../hooks/model";
import CornerGrid from "./CornerGrid";

const CornerContainer = styled("div")(({ theme }) => ({
  width: "55%",
  display: "block",
  marginLeft: "auto",
  marginRight: "auto",
  padding: "14px 0px",
  [theme.breakpoints.down("sm")]: {
    width: "-webkit-fill-available",
    padding: "0px 24px",
  },
}));

const ImageEmpty = styled("img")(({ theme }) => ({
  width: "60%",
  height: "60%",
  display: "block",
  marginLeft: "auto",
  marginRight: "auto",
  paddingTop: "24px",
  [theme.breakpoints.down("sm")]: {},
}));

export default function Corner() {
  const t = useTranslations("CornerPage");
  const { id } = useParams();
  const theme = useTheme();
  const currentLocale = useLocale();
  const { getGraphQLErrorMessage } = useError();
  const profile = useSelector((state: RootState) => state.authUser.current);
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const idForCorner = useMemo<string>(() => (id ? (id as string) : profile?.id || ""), [id, profile]);

  const { data, loading, error } = useGetPersonalAwardQuery({
    variables: {
      where: {
        receivers: {
          receiverId: { _eq: idForCorner },
        },
      },
      receiverId: idForCorner,
      orderBy: {
        createdAt: "desc",
      },
    },
    fetchPolicy: "cache-and-network",
  });

  const { data: dataUser } = useGetInfoUserByPkQuery({
    variables: {
      id: id as string,
    },
    fetchPolicy: "cache-and-network",
    skip: !Boolean(id),
  });

  const getTitle = () => {
    const isVi = currentLocale === "vi" ? true : false;
    const name =
      dataUser?.users_by_pk?.displayName ||
      `${dataUser?.users_by_pk?.firstName || "-"} ${dataUser?.users_by_pk?.lastName || "-"}`;

    return isVi ? `${t("title_other")} ${name}` : `${name}${t("title_other")}`;
  };

  if (error) {
    toast.error(getGraphQLErrorMessage(error));
  }

  return (
    <Box sx={{ backgroundColor: "#fff", height: "100%" }}>
      {loading ? (
        <Box sx={{ height: "100vh", display: "flex", alignItems: "center" }}>
          <Loading />
        </Box>
      ) : (
        <CornerContainer>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              mt: 1,
              "@media (max-width:600px)": {
                mt: 1,
              },
              // mb: { xs: 1, md: 1, lg: 1, xl: 1 },
              mb: 2,
              backgroundColor: "#fff",
            }}
          >
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                lineHeight: 1,
                fontSize: "40px",
                "@media (max-width:390px)": {
                  fontSize: "36px",
                  lineHeight: "44px",
                },
                "@media (max-width:600px)": {
                  fontSize: "36px",
                  lineHeight: "44px",
                },
                mr: 3,
                wordBreak: "break-word",
              }}
            >
              {Boolean(id) ? getTitle() : t("title")}
            </Typography>
            {!Boolean(id) && <Image src={CupImage.src} width={80} height={80} alt="cup-image" />}
          </Box>
          {data?.awards?.length ? (
            <CornerGrid data={(data?.awards || []) as Awards[]} idUser={id as string} />
          ) : (
            <Box>
              <ImageEmpty src="/images/corner_empty.svg" alt="empty" />
              <p className="text-muted fs-medium data--content text-center m-0">{t("empty_text")}</p>
            </Box>
          )}
        </CornerContainer>
      )}
    </Box>
  );
}
