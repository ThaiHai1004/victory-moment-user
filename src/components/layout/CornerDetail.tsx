"use client";

import { useClaimAward } from "@/features/award/hooks/useClaimAward";
import useError from "@/hooks/useError";
import { ClaimStatus } from "@/types/models/claim";
import { Close as CloseIcon, EmojiEvents as TrophyIcon } from "@mui/icons-material";
import { alpha, Box, Chip, Container, IconButton, Paper, styled, Theme, Tooltip, Typography } from "@mui/material";
import { useLocale } from "next-intl";
import Image from "next/image";
import { useMemo, useState } from "react";

// Define interface for rewardData prop
interface RewardData {
  id?: string;
  year: string;
  title: string;
  status: string;
  cupImage: string;
  backgroundImage: string;
}

// Define props interface for AwardDetail
interface AwardDetailProps {
  onClose?: () => void;
  rewardData?: RewardData;
  id?: string;
}

// Styled Components
const MainContainer = styled(Box)(({ theme }: { theme: Theme }) => ({
  backgroundImage: `url(${"/images/corner-bg.jpg"})`,
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: theme.spacing(3),
  position: "relative",
  overflow: "hidden",
  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(2),
  },
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1),
    minHeight: "100vh",
  },
}));

const StyledContainer = styled(Container)(({ theme }: { theme: Theme }) => ({
  position: "relative",
  zIndex: 1,
  maxWidth: "800px !important",
  [theme.breakpoints.down("lg")]: {
    maxWidth: "600px !important",
  },
  [theme.breakpoints.down("md")]: {
    maxWidth: "500px !important",
  },
  [theme.breakpoints.down("sm")]: {
    maxWidth: "100% !important",
    padding: 0,
  },
}));

const GlassCard = styled(Paper)(({ theme }: { theme: Theme }) => ({
  backgroundColor: "transparent",
  backdropFilter: "blur(3px)",
  border: `1px solid #FFFFFF`,
  borderRadius: "32px",
  overflow: "hidden",
  position: "relative",
  boxShadow: `0px 2px 8px 0px #0000000A`,
  [theme.breakpoints.down("md")]: {
    borderRadius: "24px",
  },
  [theme.breakpoints.down("sm")]: {
    borderRadius: "16px",
    margin: theme.spacing(1),
  },
}));

const CloseButton = styled(IconButton)(({ theme }: { theme: Theme }) => ({
  position: "absolute",
  top: 24,
  right: 24,
  zIndex: 10,
  width: 48,
  height: 48,
  backgroundColor: alpha("#000000", 0.4),
  backdropFilter: "blur(10px)",
  color: "rgba(255, 255, 255, 0.7)",
  border: `1px solid ${alpha("#ffffff", 0.1)}`,
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor: alpha("#000000", 0.6),
    color: "white",
    transform: "scale(1.05)",
  },
  [theme.breakpoints.down("sm")]: {
    top: 16,
    right: 16,
    width: 40,
    height: 40,
  },
}));

const ContentBox = styled(Box)(({ theme }: { theme: Theme }) => ({
  padding: theme.spacing(8),
  textAlign: "center",
  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(6),
  },
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(4),
  },
}));

const TrophyContainer = styled(Box)(({ theme }: { theme: Theme }) => ({
  position: "relative",
  display: "flex",
  justifyContent: "center",
  marginBottom: theme.spacing(6),
  [theme.breakpoints.down("sm")]: {
    marginBottom: theme.spacing(4),
  },
}));

const GoldenRing = styled(Paper)(({ theme }: { theme: Theme }) => ({
  width: 320,
  height: 320,
  borderRadius: "50%",
  background: "linear-gradient(135deg, #ffd700 0%, #ffb700 30%, #ffa000 70%, #ff8f00 100%)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
  boxShadow: `
    0 0 60px rgba(255, 215, 0, 0.4),
    0 0 120px rgba(255, 215, 0, 0.2),
    inset 0 4px 20px rgba(255, 255, 255, 0.3),
    inset 0 -4px 20px rgba(0, 0, 0, 0.2)
  `,
  "&::before": {
    content: '""',
    position: "absolute",
    inset: 12,
    borderRadius: "50%",
    background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1a1a1a 100%)",
    boxShadow: "inset 0 0 30px rgba(0, 0, 0, 0.5)",
  },
  [theme.breakpoints.down("md")]: {
    width: 280,
    height: 280,
  },
  [theme.breakpoints.down("sm")]: {
    width: 240,
    height: 240,
    "&::before": {
      inset: 8,
    },
  },
}));

const TrophyImageBox = styled(Box)(({ theme }: { theme: Theme }) => ({
  position: "relative",
  zIndex: 1,
  width: 220,
  height: 220,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  [theme.breakpoints.down("md")]: {
    width: 180,
    height: 180,
  },
  [theme.breakpoints.down("sm")]: {
    width: 160,
    height: 160,
  },
}));

const YearText = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: "#bb2649",
  backgroundColor: "#F8E9ED",
  width: "fit-content",
  display: "block",
  marginLeft: "auto",
  marginRight: "auto",
  fontWeight: "bold",
  padding: "8px 28px",
  borderRadius: "24px",
  marginBottom: theme.spacing(1),
  textShadow: "0 0 20px rgba(255, 215, 0, 0.5)",
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.2rem",
  },
}));

const TitleText = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: "#141718",
  fontWeight: "bold",
  marginBottom: theme.spacing(3),
  lineHeight: 1.2,
  [theme.breakpoints.down("md")]: {
    fontSize: "2rem",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.5rem",
    marginBottom: theme.spacing(2),
  },
}));

const StatusBox = styled(Box)(({ theme }: { theme: Theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: theme.spacing(5),
  gap: 8,
  [theme.breakpoints.down("sm")]: {
    marginBottom: theme.spacing(4),
  },
}));

const StatusText = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: "#141718",
  fontWeight: 600,
  fontSize: "1.1rem",
  [theme.breakpoints.down("sm")]: {
    fontSize: "1rem",
  },
}));

export default function CornerDetail({ onClose, id = "" }: AwardDetailProps) {
  const currentLocale = useLocale();
  const [imageError, setImageError] = useState<boolean>(false);

  const { data: claimAwardData } = useClaimAward({
    awardId: id,
  });

  const getClaimStatus = useMemo(() => {
    const isVi = currentLocale === "vi" ? true : false;

    return isVi
      ? claimAwardData?.awards_by_pk?.receivers[0].claimStatus?.name.vi
      : claimAwardData?.awards_by_pk?.receivers[0].claimStatus?.name.en;
  }, [claimAwardData?.awards_by_pk]);

  const { catchError, getGraphQLErrorMessage } = useError();

  return (
    <MainContainer>
      <StyledContainer>
        <GlassCard elevation={0}>
          <CloseButton onClick={onClose}>
            <CloseIcon />
          </CloseButton>

          <ContentBox>
            <TrophyContainer>
              <GoldenRing elevation={0}>
                <TrophyImageBox>
                  {claimAwardData?.awards_by_pk?.imageUrl && !imageError ? (
                    <Image
                      src={claimAwardData?.awards_by_pk?.imageUrl ?? "/images/cup.png"}
                      alt="Trophy"
                      width={200}
                      height={200}
                      style={{
                        objectFit: "contain",
                        filter: "drop-shadow(0 15px 30px rgba(255, 215, 0, 0.4))",
                      }}
                      onError={() => setImageError(true)}
                      priority
                    />
                  ) : (
                    <TrophyIcon
                      sx={{
                        fontSize: { xs: 100, sm: 120, md: 140 },
                        color: "#ffd700",
                        filter: "drop-shadow(0 15px 30px rgba(255, 215, 0, 0.4))",
                      }}
                    />
                  )}
                </TrophyImageBox>
              </GoldenRing>
            </TrophyContainer>

            <YearText variant="h6">{"2025"}</YearText>

            <TitleText variant="h3">{claimAwardData?.awards_by_pk?.name}</TitleText>

            <StatusBox>
              <img
                src={`${
                  Boolean(claimAwardData?.awards_by_pk?.receivers[0].receiver.avatarUrl)
                    ? claimAwardData?.awards_by_pk?.receivers[0].receiver.avatarUrl
                    : "/images/avatar-default.png"
                }`}
                width={32}
                height={32}
                style={{ borderRadius: "50%" }}
                alt="avatar-default"
              />
              <StatusText>{claimAwardData?.awards_by_pk?.receivers[0].receiver.displayName}</StatusText>
              <Tooltip title={getClaimStatus} placement="top">
                {claimAwardData?.awards_by_pk?.receivers[0].claimStatusId === ClaimStatus.Claimed ? (
                  <img src="/icons/claimed.svg" width={20} height={20} className="avatar-img" alt="icon-verify" />
                ) : (
                  <img src="/icons/unclaimed.svg" width={20} height={20} className="avatar-img" alt="icon-un-verify" />
                )}
              </Tooltip>
            </StatusBox>
          </ContentBox>
        </GlassCard>
      </StyledContainer>
    </MainContainer>
  );
}
