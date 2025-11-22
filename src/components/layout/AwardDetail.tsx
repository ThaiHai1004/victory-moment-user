"use client";

import { GetAwardDetailQuery, RequestClaimAwardInput } from "@/data-access/generated/controller-types";
import awardSlice from "@/features/award/awardSlice";
import ProcessAwardDialog from "@/features/award/components/ProcessAwardDialog";
import ReadyAwardDialog from "@/features/award/components/ReadyAwardDialog";
import VerifyAwardDialog from "@/features/award/components/VerifyAwardDialog";
import {
  useClaimAwardMutation,
  useGetAwardByPkQuery,
  useRequestClaimAwardMutation,
} from "@/features/award/hooks/model";
import { useGeneratedSignedUrlMutation } from "@/features/settings/hooks/model";
import { withMutation } from "@/graphql/graphql-utils";
import useError from "@/hooks/useError";
import useUploadMultipleFiles from "@/hooks/useUploadFiles";
import { RootState } from "@/store/store";
import { ClaimStatus } from "@/types/models/claim";
import { ROUTER_HOME, ROUTER_LOGIN, ROUTER_SCAN } from "@/types/models/path";
import { COLOR_BLACK, COLOR_WHITE } from "@/utils/theme";
import { Close as CloseIcon } from "@mui/icons-material";
import {
  alpha,
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  IconButton,
  Paper,
  styled,
  Theme,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import Loading from "../common/Loading";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import AwardPendingDialog from "@/features/corner/components/AwardPendingDialog";
import { BProgress } from "@bprogress/core";
import ClaimedIcon from "../icon/ClaimedIcon";
import UnClaimedIcon from "../icon/UnClaimedIcon";
import ClockIcon from "../icon/ClockIcon";
import { useGuestDialog } from "@/hooks/useGuestDialog";
import NxDialog from "../common/NxDialog";
import NoteIcon from "../icon/NoteIcon";
import { compressMainImage } from "@/hooks/useOptimizedUploadPage";
import AwardNotFoundDialog from "./AwardNotFoundDialog";
import NxButton from "../common/NxButton";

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
  // height: "100vh",
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
  overflow: "hidden",
  paddingBottom: "12px",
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
  maxWidth: "468px",
  margin: "0 auto",
  // [theme.breakpoints.down("md")]: {
  //   borderRadius: "24px",
  // },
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
  color: "#1B2A33",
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

// const ContentBox = styled("div")(({ theme }: { theme: Theme }) => ({
//   maxWidth: "468px",
//   textAlign: "center",
//   [theme.breakpoints.down("md")]: {
//     padding: theme.spacing(6),
//   },
//   [theme.breakpoints.down("sm")]: {
//     padding: theme.spacing(2),
//     paddingTop: "0px !important",
//   },
// }));
const ContentBox = styled("div")(({ theme }: { theme: Theme }) => ({
  maxWidth: "468px",
  textAlign: "center",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  // padding: theme.spacing(4),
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
  width: "100%",
  maxWidth: "388px",
  justifyContent: "center",
  marginTop: theme.spacing(4),
  marginBottom: theme.spacing(4),
  [theme.breakpoints.down("sm")]: {
    marginBottom: theme.spacing(0),
    maxWidth: "327px",
  },
}));

const GoldenRing = styled(Paper)(({ theme }: { theme: Theme }) => ({
  width: 388,
  height: 388,
  borderRadius: "50%",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
  // backgroundImage: `url('/images/badge.png')`,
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
    width: 360,
    height: 360,
  },
  [theme.breakpoints.down("sm")]: {
    width: 320,
    height: 320,
    "&::before": {
      inset: 8,
    },
  },
}));

// const TrophyImageBox = styled("div")(({ theme }: { theme: Theme }) => ({
//   position: "relative",
//   zIndex: 1,
//   width: 312,
//   height: 312,
//   display: "flex",
//   alignItems: "center",
//   justifyContent: "center",
//   [theme.breakpoints.down("md")]: {
//     width: 180,
//     height: 180,
//   },
//   [theme.breakpoints.down("sm")]: {
//     width: "160px !important",
//     height: "160px !important",
//   },
// }));
const TrophyImageBox = styled("div")(({ theme }: { theme: Theme }) => ({
  position: "absolute", // Thay đổi từ relative thành absolute
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  zIndex: 1,
  width: 312,
  height: 312,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  // [theme.breakpoints.down("md")]: {
  //   width: 300,
  //   height: 300,
  // },
  [theme.breakpoints.down("sm")]: {
    width: "270px !important",
    height: "270px !important",
  },
}));

// const ImageCup = styled(Image)(({ theme }: { theme: Theme }) => ({
//   width: 123,
//   height: 260,
//   [theme.breakpoints.down("md")]: {
//     width: 180,
//     height: 180,
//   },
//   [theme.breakpoints.down("sm")]: {
//     width: "155px !important",
//     height: "155px !important",
//   },
// }));
const ImageCup = styled(Image)(({ theme }: { theme: Theme }) => ({
  width: "auto",
  // height: "75%",
  // maxWidth: "70%",
  // maxHeight: "75%",
  height: "100%",
  maxWidth: "100%",
  maxHeight: "100%",
  objectFit: "contain",
  [theme.breakpoints.down("md")]: {
    // height: "70%",
    // maxWidth: "70%",
    // maxHeight: "70%",
    height: "100%",
    maxWidth: "100%",
    maxHeight: "100%",
  },
  [theme.breakpoints.down("sm")]: {
    // height: "60%",
    // maxWidth: "60%",
    // maxHeight: "60%",
    height: "100%",
    maxWidth: "100%",
    maxHeight: "100%",
  },
}));

// const InfoCard = styled("div")(({ theme }: { theme: Theme }) => ({
//   borderRadius: "16px",
//   backgroundColor: "rgba(255, 255, 255, 0.6)",
//   border: "1px solid rgba(255, 255, 255, 1)",
//   boxShadow: " 0px 2px 8px 0px #0000000A",
//   display: "grid",
//   placeItems: "center",
//   padding: "34px 20px",
// }));
const InfoCard = styled("div")(({ theme }: { theme: Theme }) => ({
  borderRadius: "16px",
  width: "100%",
  maxWidth: "388px",
  backgroundColor: "rgba(255, 255, 255, 0.6)",
  border: "1px solid rgba(255, 255, 255, 1)",
  boxShadow: " 0px 2px 8px 0px #0000000A",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: "12px",
  padding: "32px 20px",
  marginBottom: theme.spacing(5),
  [theme.breakpoints.down("sm")]: {
    maxWidth: "327px",
    padding: "16px 0px",
  },
}));

// const YearText = styled(Typography)(({ theme }: { theme: Theme }) => ({
//   color: "#bb2649",
//   backgroundColor: "#F8E9ED",
//   width: "fit-content",
//   display: "block",
//   marginLeft: "auto",
//   marginRight: "auto",
//   fontWeight: "600",
//   padding: "6px 16px",
//   borderRadius: "24px",
//   marginBottom: theme.spacing(3),
//   textShadow: "0 0 20px rgba(255, 215, 0, 0.5)",
//   fontSize: "14px",
//   lineHeight: "20px",
//   [theme.breakpoints.down("sm")]: {
//     fontSize: "1.2rem",
//   },
// }));
const YearText = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: "#bb2649",
  backgroundColor: "#F8E9ED",
  width: "fit-content",
  display: "block",
  margin: "0 auto",
  fontWeight: "600",
  padding: "6px 16px",
  borderRadius: "24px",
  // marginBottom: theme.spacing(3),
  textShadow: "0 0 20px rgba(255, 215, 0, 0.5)",
  fontSize: "14px",
  lineHeight: "20px",
  textAlign: "center",
  // [theme.breakpoints.down("sm")]: {
  //   fontSize: "1.2rem",
  // },
}));

// const TitleText = styled(Typography)(({ theme }: { theme: Theme }) => ({
//   color: COLOR_BLACK,
//   fontWeight: "700",
//   fontSize: "20px",
//   lineHeight: "28px",
//   textAlign: "center",
//   marginBottom: theme.spacing(3),
//   [theme.breakpoints.down("md")]: {
//     fontSize: "2rem",
//   },
//   [theme.breakpoints.down("sm")]: {
//     fontSize: "1.5rem",
//     marginBottom: theme.spacing(2),
//   },
// }));
const TitleText = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: COLOR_BLACK,
  fontWeight: "700",
  fontSize: "20px",
  lineHeight: "28px",
  textAlign: "center",
  fontFamily: "'Inter', sans-serif",
  // marginBottom: theme.spacing(3),
  width: "100%",
  [theme.breakpoints.down("sm")]: {
    width: "85%",
  },
}));

// const StatusBox = styled("div")(({ theme }: { theme: Theme }) => ({
//   display: "flex",
//   alignItems: "center",
//   justifyContent: "center",
//   [theme.breakpoints.down("sm")]: {
//     marginBottom: theme.spacing(4),
//   },
// }));
const StatusBox = styled(Box)(({ theme }: { theme: Theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  // [theme.breakpoints.down("sm")]: {
  //   marginBottom: theme.spacing(4),
  // },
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

const StatusMultipleBox = styled(Box)(({ theme }: { theme: Theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  [theme.breakpoints.down("sm")]: {},
}));

const StatusMultipleText = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: "#141718",
  fontWeight: 600,
  fontSize: "16px",
  [theme.breakpoints.down("sm")]: {},
}));

const ClaimButton = styled(Button)(({ theme }: { theme: Theme }) => ({
  // background: "linear-gradient(135deg, #dc004e 0%, #b8003d 100%)",
  background: "#BB2649",
  color: "white",
  fontWeight: "600",
  fontSize: "16px",
  lineHeight: "24px",
  marginTop: "60px",
  padding: theme.spacing(1.8, 6),
  borderRadius: "99px",
  textTransform: "none",
  minHeight: "60px",
  maxWidth: "388px",
  width: "100%",
  // boxShadow: "0 8px 30px rgba(220, 0, 78, 0.3)",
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
    // fontSize: "1.1rem",
    // padding: theme.spacing(2, 4),
    minHeight: "56px",
  },
  [theme.breakpoints.down("sm")]: {
    padding: "14px 12px",
    minHeight: "40px",
    maxWidth: "327px",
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
  const tGuestLogin = useTranslations("common.popup_login_guest");
  const theme = useTheme();
  const profile = useSelector((state: RootState) => state.authUser.current);
  const currentLocale = useLocale();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [imageError, setImageError] = useState<boolean>(false);
  const [isShowVerifyDialog, setIsShowVerifyDialog] = useState<boolean>(false);
  const [isShowProcessDialog, setIsShowProcessDialog] = useState<boolean>(false);
  const [isShowReadyDialog, setIsShowReadyDialog] = useState<boolean>(false);
  const router = useRouter();
  const dispatch = useDispatch();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [isClaimed, setIsClaimed] = useState<boolean>(false);
  const [isShowPendingDialog, setIsShowPendingDialog] = useState<boolean>(false);
  const [isShowNotFoundDialog, setIsShowNotFoundDialog] = useState<boolean>(false);
  const [openImage, setOpenImage] = useState(false);

  const { requireLogin, GuestDialogProps } = useGuestDialog();

  // const { data: claimAwardData } = useClaimAward({
  //   awardId: id,
  // });

  const { data: claimAwardData, loading: loadingAward } = useGetAwardByPkQuery({
    variables: {
      id,
    },
    fetchPolicy: "cache-and-network",
    onCompleted(result) {
      if (!Boolean(result.awards_by_pk)) {
        setIsShowNotFoundDialog(true);

        return;
      }

      const idsClaimed = (result.awards_by_pk?.receivers || []).map((it) => it.receiverId);
      if (idsClaimed.includes(profile?.id || "")) {
        setIsClaimed(true);
      }
      if ((result.awards_by_pk?.receivers || []).length > 0) {
        // setIsShowPendingDialog(true);
      }
    },
  });

  const [requestClaimAwardMutation] = useRequestClaimAwardMutation();
  const [claimAwardMutation, { loading: claimAwardMutationLoading }] = useClaimAwardMutation();
  const [generatedSignedUrl] = useGeneratedSignedUrlMutation();
  const { uploadFiles } = useUploadMultipleFiles();
  const { catchError, getGraphQLErrorMessage } = useError();

  const getClaimStatus = useMemo(() => {
    const isVi = currentLocale === "vi" ? true : false;

    return isVi
      ? claimAwardData?.awards_by_pk?.receivers?.[0]?.claimStatus?.name?.vi
      : claimAwardData?.awards_by_pk?.receivers?.[0]?.claimStatus?.name?.en;
  }, [claimAwardData?.awards_by_pk]);

  const handleClaimReward = async () => {
    setIsShowVerifyDialog(true);
  };

  const handleProcess = async () => {
    // if (!profile) {
    //   BProgress.start();
    //   router.push(ROUTER_LOGIN);

    //   return;
    // }
    if (claimAwardData?.awards_by_pk?.receivers?.length) {
      setIsShowReadyDialog(true);

      return;
    }
    setIsShowProcessDialog(true);
  };

  const handleClose = () => {
    BProgress.start();
    // router.push(ROUTER_HOME);
    router.back();
  };

  const handleOpenImage = () => {
    if (!claimAwardData?.awards_by_pk?.imageUrl) return;
    setOpenImage(true);
  };

  const handleLater = async () => {
    await withMutation(claimAwardMutation)({
      variables: {
        form: {
          awardId: id,
        },
      },
    })
      .then(async (result) => {
        toast.success(result.claimAward.message);
        setIsShowVerifyDialog(false);
        BProgress.start();
        router.push(`/award/${id}/award-congratulations`);
      })
      .catch((err) => {
        toast.error(getGraphQLErrorMessage(err));
      });
  };

  const handleRequestClaimAward = async (data: {
    firstName: string;
    lastName: string;
    phone: string;
    photos: File[];
  }) => {
    setIsLoading(true);
    const form: RequestClaimAwardInput = {
      awardId: id,
      firstName: data.firstName,
      lastName: data.lastName,
      phoneNumber: data.phone,
      photos: data.photos,
      reUp: false,
    };

    // const tempFileImages = data.photos.filter((item) => typeof item !== "string");
    // let uploadedImageUrls: string[] = [];
    // let fileUploadImg: {
    //   name: string;
    //   url: string;
    // }[] = [];
    // const allFilesToUpload: string[] = [];
    // if (tempFileImages.length !== 0) {
    //   const fileArray = Array.from(tempFileImages) as File[];
    //   const processedFiles = await Promise.all(
    //     fileArray.map(async (file) => {
    //       const [fullSize] = await Promise.all([compressMainImage(file)]);
    //       return { fullSize, name: file.name };
    //     }),
    //   );
    //   processedFiles.forEach(({ name }) => {
    //     allFilesToUpload.push(`award/${name}`);
    //   });
    //   const results = await withMutation(generatedSignedUrl)({
    //     variables: {
    //       // data: { objects: tempFileImages.map((file) => `award/${file.name}`) },
    //       data: { objects: allFilesToUpload },
    //     },
    //   });

    //   if (results.generateSignedUrl?.urls?.length) {
    //     const uploadPromises = results.generateSignedUrl.urls.map(async (urlObj, index) => {
    //       const download_url = urlObj?.download;
    //       const selectedImage = processedFiles[index]?.fullSize;

    //       return uploadFiles(download_url!, [selectedImage as File])
    //         .then((result) => {
    //           return result[0];
    //         })
    //         .catch((err) => {
    //           setIsLoading(false);
    //           toast.error(catchError(err));

    //           return;
    //         });
    //     });
    //     uploadedImageUrls = (await Promise.all(uploadPromises)).filter(Boolean) as string[];
    //     fileUploadImg = uploadedImageUrls.map((url, index) => ({
    //       url: url,
    //       // name: tempFileImages[index]?.name || `file_${index}`,
    //       // mimeType: tempFileImages[index]?.type || "image/png",
    //       // size: tempFileImages[index]?.size || 0,
    //       name: processedFiles[index]?.name || `file_${index}`,
    //       mimeType: processedFiles[index]?.fullSize.type || "image/png",
    //       size: processedFiles[index]?.fullSize.size || 0,
    //     }));
    const tempFileImages = data.photos.filter((item) => typeof item !== "string");
    let uploadedImageUrls: string[] = [];
    let fileUploadImg: {
      name: string;
      url: string;
    }[] = [];
    toast.success("start");
    if (tempFileImages.length !== 0) {
      toast.success(`start 0`);
      let results;
      try {
        results = await withMutation(generatedSignedUrl)({
          variables: {
            data: {
              objects: tempFileImages.map((file) => `award/${file?.name || "test_image"}`),
            },
          },
        });

        toast.error("up");
      } catch (err) {
        toast.error("no up");
        toast.error(getGraphQLErrorMessage(err as any));
        return;
      }

      toast.success("start 1");

      if (results.generateSignedUrl?.urls?.length) {
        toast.success("start 2");
        const uploadPromises = results.generateSignedUrl.urls.map(async (urlObj, index) => {
          const download_url = urlObj?.download;
          const selectedImage = tempFileImages[index];

          return uploadFiles(download_url!, [selectedImage as File])
            .then((result) => {
              return result[0];
            })
            .catch((err) => {
              setIsLoading(false);
              router.push(`/test`);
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
          })
            .then(async (result) => {
              toast.success("success");
              setIsLoading(false);
            })
            .catch((err) => {
              toast.error(getGraphQLErrorMessage(err));
              setIsLoading(false);
              router.push(`/testsubmit`);
            });
          setIsLoading(false);
          // dispatch(awardSlice.actions.setAward(claimAwardData as GetAwardDetailQuery));
          BProgress.start();
          router.push(`/award/${id}/award-congratulations`);
        } catch (err) {
          toast.error(getGraphQLErrorMessage(err as any));
          setIsLoading(false);
        }
      }
    }
  };

  return (
    <MainContainer>
      <NxButton
        variant="outlined"
        sx={{
          position: "absolute",
          top: 16,
          right: 16,
          textTransform: "none",
          color: "black",
          padding: "6px 20px",
          lineHeight: "20px",
          height: "32px",
          zIndex: 10,
          borderColor: "#E0E2E5",

          minHeight: "32px",
          fontSize: "14px",
          backgroundColor: COLOR_WHITE,
          [theme.breakpoints.down("sm")]: {
            width: "32px",
            height: "32px",
            minWidth: "32px",
            minHeight: "32px",
            borderRadius: "50%",
            padding: "6px",
          },
        }}
        onClick={handleClose}
      >
        {isMobile ? <CloseIcon /> : t("close")}
      </NxButton>
      <StyledContainer>
        {loadingAward ? (
          <Loading></Loading>
        ) : (
          <GlassCard elevation={0}>
            <ContentBox>
              {/* <ClaimChip label="Claim reward" /> */}
              <TrophyContainer>
                <GoldenRing elevation={0}>
                  <TrophyImageBox>
                    {claimAwardData?.awards_by_pk?.imageUrl && (
                      <ImageCup
                        src={claimAwardData?.awards_by_pk?.imageUrl ?? "/images/bg_removal.svg"}
                        alt="Trophy"
                        width={200}
                        height={200}
                        style={{
                          objectFit: "contain",
                          cursor: "pointer",
                        }}
                        // onError={() => setImageError(true)}
                        priority={true}
                        onClick={handleOpenImage}
                      />
                    )}
                  </TrophyImageBox>
                </GoldenRing>
              </TrophyContainer>

              <InfoCard>
                <YearText variant="h6">{claimAwardData?.awards_by_pk?.order?.year || "--"}</YearText>

                <TitleText variant="h6">{claimAwardData?.awards_by_pk?.name}</TitleText>

                {Boolean(claimAwardData?.awards_by_pk?.receivers?.length) && (
                  <Typography
                    variant="subtitle2"
                    sx={{
                      textAlign: "center",
                      fontSize: "14px",
                      fontWeight: "400",
                      color: "#4E5466",
                      marginTop: "4px",
                      "@media (max-width:390px)": {
                        marginTop: "2px",
                      },
                      "@media (max-width:600px)": {
                        marginTop: "-2px",
                      },
                    }}
                  >
                    {t("claimed_by")}
                  </Typography>
                )}

                {claimAwardData?.awards_by_pk?.receivers?.length ? (
                  claimAwardData?.awards_by_pk?.receivers.map((item, index) => (
                    <StatusMultipleBox key={`claim_${index}`}>
                      <img
                        src={`${
                          Boolean(item?.receiver?.avatarUrl) ? item?.receiver?.avatarUrl : "/images/avatar-default.svg"
                        }`}
                        width={24}
                        height={24}
                        style={{ borderRadius: "50%" }}
                        alt="avatar-default"
                      />
                      <StatusMultipleText>{item?.receiver?.displayName}</StatusMultipleText>
                      <Tooltip title={getClaimStatus} placement="top">
                        {item?.claimStatusId === ClaimStatus.Verified ? (
                          <ClaimedIcon></ClaimedIcon>
                        ) : (
                          <UnClaimedIcon></UnClaimedIcon>
                        )}
                      </Tooltip>
                    </StatusMultipleBox>
                  ))
                ) : (
                  <StatusBox>
                    <ClockIcon />
                    <StatusText>{t("unclaimed")}</StatusText>
                  </StatusBox>
                )}
              </InfoCard>

              <ClaimButton
                variant="contained"
                fullWidth
                // onClick={handleProcess}
                onClick={() => requireLogin(handleProcess)}
                disabled={isLoading || isClaimed || claimAwardMutationLoading}
              >
                {isLoading || claimAwardMutationLoading ? (
                  <CircularProgress size={28} sx={{ color: "white" }} />
                ) : (
                  t("claim_reward")
                )}
              </ClaimButton>
            </ContentBox>
          </GlassCard>
        )}
        <Lightbox
          open={openImage}
          close={() => setOpenImage(false)}
          slides={[
            {
              src: claimAwardData?.awards_by_pk?.imageUrl || "",
              alt: "image 1",
              width: 3840,
              height: 2560,
            },
          ]}
          styles={{
            container: { background: "#E0E2E5" },
          }}
        />
        <VerifyAwardDialog
          profile={profile}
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
          loading={claimAwardMutationLoading}
        />
        <ReadyAwardDialog
          open={isShowReadyDialog}
          onCancel={handleClose}
          onConfirm={() => {
            setIsShowReadyDialog(false);
            handleClaimReward();
          }}
          onClose={() => {
            setIsShowReadyDialog(false);
          }}
        />
        <AwardPendingDialog
          open={isShowPendingDialog}
          onClose={() => {
            setIsShowPendingDialog(false);
          }}
        />
        <AwardNotFoundDialog
          open={isShowNotFoundDialog}
          onClose={() => {
            BProgress.start();
            router.push(ROUTER_SCAN);
          }}
        />
        <NxDialog
          {...GuestDialogProps}
          icon={<NoteIcon active={false} width={50} height={50} />}
          title={tGuestLogin("title")}
          confirmText={tGuestLogin("confirmText")}
          closeText={tGuestLogin("closeText")}
        >
          <Typography>{tGuestLogin("description")}</Typography>
        </NxDialog>
      </StyledContainer>
    </MainContainer>
  );
}
