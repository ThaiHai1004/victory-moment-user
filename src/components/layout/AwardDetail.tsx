"use client";

import { GetAwardDetailQuery, RequestClaimAwardInput } from "@/data-access/generated/controller-types";
import awardSlice from "@/features/award/awardSlice";
import ProcessAwardDialog from "@/features/award/components/ProcessAwardDialog";
import VerifyAwardDialog from "@/features/award/components/VerifyAwardDialog";
import { useRequestClaimAwardMutation } from "@/features/award/hooks/model";
import { useClaimAward } from "@/features/award/hooks/useClaimAward";
import { useGeneratedSignedUrlMutation } from "@/features/settings/hooks/model";
import { withMutation } from "@/graphql/graphql-utils";
import useError from "@/hooks/useError";
import useUploadMultipleFiles from "@/hooks/useUploadFiles";
import { ROUTER_HOME } from "@/types/models/path";
import { COLOR_BLACK, COLOR_ICON_LAYOUT, COLOR_WHITE } from "@/utils/theme";
import { Close as CloseIcon, EmojiEvents as TrophyIcon } from "@mui/icons-material";
import {
  alpha,
  Button,
  Chip,
  CircularProgress,
  Container,
  IconButton,
  Paper,
  styled,
  Theme,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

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
  rewardData?: RewardData;
  id?: string;
}

// Styled Components
const MainContainer = styled("div")(({ theme }: { theme: Theme }) => ({
  backgroundImage: `url(${"/images/award-bg.png"})`,
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "center",
  width: "100%",
  height: "100vh",
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
  overflow: "hidden",
  [theme.breakpoints.down("sm")]: {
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
  border: `1px solid ${alpha("#ffffff", 0.15)}`,
  borderRadius: "32px",
  overflow: "hidden",
  position: "relative",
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
  width: 120,
  height: 48,
  borderRadius: "24px",
  fontSize: "20px",
  backgroundColor: COLOR_WHITE,
  color: COLOR_ICON_LAYOUT,
  backdropFilter: "blur(10px)",
  border: `1px solid #E0E2E5`,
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

const ContentBox = styled("div")(({ theme }: { theme: Theme }) => ({
  padding: theme.spacing(8),
  textAlign: "center",
  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(6),
  },
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(2),
    paddingTop: "0px !important",
  },
}));

const ClaimChip = styled(Chip)(({ theme }: { theme: Theme }) => ({
  marginBottom: theme.spacing(4),
  background: "linear-gradient(135deg, #ffd700 0%, #ffb700 100%)",
  color: "#1a1a1a",
  fontWeight: "bold",
  fontSize: "1rem",
  padding: theme.spacing(1, 2),
  height: "auto",
  borderRadius: "50px",
  boxShadow: "0 8px 25px rgba(255, 215, 0, 0.25)",
  [theme.breakpoints.down("sm")]: {
    fontSize: "0.9rem",
    marginBottom: theme.spacing(3),
  },
}));

const TrophyContainer = styled("div")(({ theme }: { theme: Theme }) => ({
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
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
  backgroundImage: `url('/images/badge.png')`,
  backgroundColor: "transparent",
  // background: "linear-gradient(135deg, #ffd700 0%, #ffb700 30%, #ffa000 70%, #ff8f00 100%)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
  // boxShadow: `
  //   0 0 60px rgba(255, 215, 0, 0.4),
  //   0 0 120px rgba(255, 215, 0, 0.2),
  //   inset 0 4px 20px rgba(255, 255, 255, 0.3),
  //   inset 0 -4px 20px rgba(0, 0, 0, 0.2)
  // `,
  // "&::before": {
  //   content: '""',
  //   position: "absolute",
  //   inset: 12,
  //   borderRadius: "50%",
  //   background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1a1a1a 100%)",
  //   boxShadow: "inset 0 0 30px rgba(0, 0, 0, 0.5)",
  // },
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

const TrophyImageBox = styled("div")(({ theme }: { theme: Theme }) => ({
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
    width: "160px !important",
    height: "160px !important",
  },
}));

const ImageCup = styled(Image)(({ theme }: { theme: Theme }) => ({
  width: 200,
  height: 200,
  [theme.breakpoints.down("md")]: {
    width: 180,
    height: 180,
  },
  [theme.breakpoints.down("sm")]: {
    width: "155px !important",
    height: "155px !important",
  },
}));

const InfoCard = styled("div")(({ theme }: { theme: Theme }) => ({
  borderRadius: "16px",
  backgroundColor: "rgba(255, 255, 255, 0.6)",
  border: "1px solid rgba(255, 255, 255, 1)",
  boxShadow: " 0px 2px 8px 0px #0000000A",
  display: "grid",
  placeItems: "center",
  padding: "34px 20px",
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
  marginBottom: theme.spacing(3),
  textShadow: "0 0 20px rgba(255, 215, 0, 0.5)",
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.2rem",
  },
}));

const TitleText = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: COLOR_BLACK,
  fontWeight: "bold",
  fontSize: "26px",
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

const StatusBox = styled("div")(({ theme }: { theme: Theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  [theme.breakpoints.down("sm")]: {
    marginBottom: theme.spacing(4),
  },
}));

const StatusText = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: "#353945",
  fontWeight: 500,
  fontSize: "20px",
  marginLeft: 8,
  [theme.breakpoints.down("sm")]: {
    fontSize: "1rem",
  },
}));

const ClaimButton = styled(Button)(({ theme }: { theme: Theme }) => ({
  background: "linear-gradient(135deg, #dc004e 0%, #b8003d 100%)",
  color: "white",
  fontWeight: "bold",
  fontSize: "1.2rem",
  marginTop: "60px",
  padding: theme.spacing(1.8, 6),
  borderRadius: "99px",
  textTransform: "none",
  minHeight: "60px",
  // boxShadow: "0 12px 30px rgba(220, 0, 78, 0.4)",
  transition: "all 0.3s ease",
  "&:hover": {
    background: "linear-gradient(135deg, #b8003d 0%, #dc004e 100%)",
    boxShadow: "0 16px 40px rgba(220, 0, 78, 0.5)",
    transform: "translateY(-3px)",
  },
  "&:disabled": {
    background: "rgba(255, 255, 255, 0.15)",
    color: "rgba(255, 255, 255, 0.4)",
    boxShadow: "none",
  },
  [theme.breakpoints.down("md")]: {
    fontSize: "1.1rem",
    padding: theme.spacing(2, 4),
    minHeight: "56px",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "1rem",
    padding: theme.spacing(2, 3),
    minHeight: "52px",
    borderRadius: "99px",
  },
}));

export default function AwardDetail({
  rewardData = {
    year: "2025",
    title: "VBSP Club Open 6.2025",
    status: "Unclaimed",
    cupImage: "/api/placeholder/300/300",
    backgroundImage: "/api/placeholder/1200/800",
  },
  id = "",
}: AwardDetailProps) {
  const t = useTranslations("common");
  const theme = useTheme();
  const currentLocale = useLocale();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [imageError, setImageError] = useState<boolean>(false);
  const [isShowVerifyDialog, setIsShowVerifyDialog] = useState<boolean>(false);
  const [isShowProcessDialog, setIsShowProcessDialog] = useState<boolean>(false);
  const router = useRouter();
  const dispatch = useDispatch();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const { data: claimAwardData } = useClaimAward({
    awardId: id,
  });

  const [requestClaimAwardMutation, { loading: requestClaimAwardMutationLoading }] = useRequestClaimAwardMutation();
  const [generatedSignedUrl] = useGeneratedSignedUrlMutation();
  const { uploadFiles } = useUploadMultipleFiles();
  const { catchError, getGraphQLErrorMessage } = useError();

  const getClaimStatus = useMemo(() => {
    const isVi = currentLocale === "vi" ? true : false;

    return isVi
      ? claimAwardData?.awards_by_pk?.receivers?.[0]?.claimStatus?.name.vi
      : claimAwardData?.awards_by_pk?.receivers?.[0]?.claimStatus?.name.en;
  }, [claimAwardData?.awards_by_pk]);

  const handleClaimReward = async () => {
    setIsShowVerifyDialog(true);
  };

  const handleProcess = async () => {
    setIsShowProcessDialog(true);
  };

  const handleClose = () => {
    router.push(ROUTER_HOME);
  };

  const handleLater = () => {
    setIsShowVerifyDialog(false);
    router.push(`/award/${id}/award-congratulations`);
  };

  const handleRequestClaimAward = async (data: {
    firstName: string;
    lastName: string;
    phone: string;
    photos: File[];
  }) => {
    const form: RequestClaimAwardInput = {
      awardId: id,
      firstName: data.firstName,
      lastName: data.lastName,
      phoneNumber: data.phone,
      photos: data.photos,
      reUp: false,
    };

    const tempFileImages = data.photos.filter((item) => typeof item !== "string");
    let uploadedImageUrls: string[] = [];
    let fileUploadImg: {
      name: string;
      url: string;
    }[] = [];
    if (tempFileImages.length !== 0) {
      const results = await withMutation(generatedSignedUrl)({
        variables: {
          data: { objects: tempFileImages.map((file) => `award/${file.name}`) },
        },
      });

      if (results.generateSignedUrl?.urls?.length) {
        const uploadPromises = results.generateSignedUrl.urls.map(async (urlObj, index) => {
          const download_url = urlObj?.download;
          const selectedImage = tempFileImages[index];

          return uploadFiles(download_url!, [selectedImage as File])
            .then(() => download_url)
            .catch((err) => {
              toast.error(catchError(err));

              return;
            });
        });
        uploadedImageUrls = (await Promise.all(uploadPromises)).filter(Boolean) as string[];
        fileUploadImg = uploadedImageUrls.map((url, index) => ({
          url: url,
          name: tempFileImages[index]?.name || `file_${index}`,
          mimeType: tempFileImages[index]?.type || "image/png",
          size: tempFileImages[index]?.size || 0,
        }));
        try {
          await withMutation(requestClaimAwardMutation)({
            variables: {
              form: {
                ...form,
                photos: fileUploadImg,
              },
            },
          });
          dispatch(awardSlice.actions.setAward(claimAwardData as GetAwardDetailQuery));
          router.push(`/award/${id}/award-congratulations`);
        } catch (err) {
          toast.error(getGraphQLErrorMessage(err as any));
        }
      }
    }
  };

  return (
    <MainContainer>
      <CloseButton onClick={handleClose}>{isMobile ? <CloseIcon /> : t("close")}</CloseButton>
      <StyledContainer>
        <GlassCard elevation={0}>
          <ContentBox>
            {/* <ClaimChip label="Claim reward" /> */}
            <TrophyContainer>
              <GoldenRing elevation={0}>
                <TrophyImageBox>
                  {claimAwardData?.awards_by_pk?.imageUrl && !imageError ? (
                    <ImageCup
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

            <InfoCard>
              <YearText variant="h6">{"2025"}</YearText>

              <TitleText variant="h3">{claimAwardData?.awards_by_pk?.name}</TitleText>

              <StatusBox>
                <img src="/icons/clock.svg" width={20} height={20} className="avatar-img" alt="icon-clock" />
                <StatusText>{getClaimStatus}</StatusText>
              </StatusBox>
            </InfoCard>

            <ClaimButton variant="contained" size="large" fullWidth onClick={handleProcess} disabled={isLoading}>
              {isLoading ? <CircularProgress size={28} sx={{ color: "white" }} /> : "Claim reward"}
            </ClaimButton>
          </ContentBox>
        </GlassCard>
        <VerifyAwardDialog
          open={isShowVerifyDialog}
          onClose={() => setIsShowVerifyDialog(false)}
          onConfirm={handleRequestClaimAward}
        />
        <ProcessAwardDialog
          open={isShowProcessDialog}
          onLater={handleLater}
          onConfirm={handleClaimReward}
          onClose={() => {
            setIsShowProcessDialog(false);
          }}
        />
      </StyledContainer>
    </MainContainer>
  );
}
